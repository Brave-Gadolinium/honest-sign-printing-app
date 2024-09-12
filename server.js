const express = require('express');
// const { Pool } = require('pg');
const app = express();
const port = 5000;
const cors = require('cors');
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const multer = require('multer');
const path = require('path');

app.use(cors()); // Разрешает все источники

// Настройка multer для загрузки файлов
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Подключение к базам данных
const MainDbForKyz = new sqlite3.Database('./database/honestsigndb.db', sqlite3.OPEN_READWRITE, (err) => {
  if (err) {
      console.error('Ошибка при открытии базы данных', err.message);
  } else {
      console.log(' Успешное подключение к honestsigndb');
  }
});

const saveDataAboutDelivery = new sqlite3.Database('./database/SaveDataAboutDelivery.db', sqlite3.OPEN_READWRITE, (err) => {
  if (err) {
      console.error('Ошибка при открытии базы данных', err.message);
  } else {
      console.log(' Успешное подключение к SaveDataAboutDelivery');
  }
});

// Настройки для подключения к базе данных PostgreSQL
// const pool = new Pool({
//   user: 'postgres',
//   host: 'localhost',
//   database: 'gethonestsign',
//   password: '',
//   port: 5432,
// });

// Маршрут для получения данных
app.get('/api/getkyz', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM your_table');
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
  }
});

// Загрузка нового киза
app.post('/api/uploadNewKyz', upload.single('pdf'), async (req, res) => {
  try {
      if (!req.file) {
          return res.status(400).send({ message: 'No file uploaded.' });
      }

      const fileName = req.file.originalname;
      const fileBuffer = req.file.buffer;
      const brandData = JSON.parse(req.body.brandData);

      // Обработка PDF
      await processPDF(fileBuffer, fileName, brandData);
      
      res.status(200).send({ message: 'File processed successfully.' });
  } catch (err) {
      console.error('Error processing file:', err);
      res.status(500).send({ message: 'Error processing file.' });
  }
});

// KYZ
app.get('/api/kyzSizes', (req, res) => {
  const brand = req.query.brand;
  if (brand != 'Best26'){
      const query = `
          SELECT Size, COUNT(*) as Quantity
          FROM lines
          WHERE 
              (Status = 'Waiting' OR Status = 'Comeback')
              AND brand = ? 
          GROUP BY Size
          ORDER BY Size
      `;

      dbKYZ.all(query, [brand], (err, rows) => {
          if (err) {
              console.error(err); // Логирование ошибки
              res.status(500).json({ error: 'Internal Server Error' }); // Отправка ошибки клиенту
              return;
          }
          res.json(rows);
      });
  } else {
      const query = `
          SELECT Size, Model, COUNT(*) as Quantity
          FROM lines
          WHERE 
              (Status = 'Waiting' OR Status = 'Comeback')
              AND brand = ?
          GROUP BY Size, Model
          ORDER BY Size
      `;

      dbKYZ.all(query, [brand], (err, rows) => {
          if (err) {
              console.error(err); // Логирование ошибки
              res.status(500).json({ error: 'Internal Server Error' }); // Отправка ошибки клиенту
              return;
          }
          res.json(rows);
      });
  }
});

app.get('/api/kyz', (req, res) => {
  const size = req.query.Size;
  const brand = req.query.brand;
  const model = req.query.Model;
  console.log(req.query)
  if (size && brand && model) {
      // Запрос для статуса 'Comeback'
      const comebackPromise = new Promise((resolve, reject) => {
          dbKYZ.all('SELECT line, Model, Size, fullline FROM lines WHERE Size = ? AND brand = ? AND Status = "Comeback" AND Model = ?', [size, brand, model], (err, rows) => {
              if (err) {
                  reject(err);
              } else {
                  console.log(rows)

                  resolve(rows);
              }
          });
      });

      // Запрос для статуса 'Waiting'
      const waitingPromise = new Promise((resolve, reject) => {
          dbKYZ.all('SELECT line, Model, Size, fullline FROM lines WHERE Size = ? AND brand = ? AND Status = "Waiting" AND Model = ?', [size, brand, model], (err, rows) => {
              if (err) {
                  reject(err);
              } else {
                  console.log(rows)
                  resolve(rows);
              }
          });
      });

      // Выполняем оба запроса параллельно
      Promise.all([comebackPromise, waitingPromise])
          .then(results => {
              const [comebackRows, waitingRows] = results;
              const allRows = [...comebackRows, ...waitingRows];
              res.json({ data: allRows });
          })
          .catch(err => {
              res.status(500).json({ error: err.message });
          });
  } else {
      res.status(400).json({ error: 'Size and brand and model parameters are required' });
  }
});

// Получение ЧЗ для финального скачивания документов
app.post('/api/getlineToFinishDocument', (req, res) => {
  const { kyz, size, brand } = req.body;
  // Валидация входных данных
  if (!kyz || !size || !brand) {
      return res.status(400).json({ error: 'Некорректные входные данные' });
  }
  const sql = 'SELECT data FROM lines WHERE line = ? AND size = ? AND brand = ?';
  dbKYZ.get(sql, [kyz, size, brand], (error, result) => {
      if (error) {
          console.error('Ошибка запроса:', error);
          res.status(500).json({ error: 'Ошибка запроса' });
          return;
      }

      if (!result) {
          return res.status(404).json({ error: 'Данные не найдены' });
      }
     
      res.setHeader('Content-Type', 'application/pdf');
      res.send(result.data);
  });
});

// Сохранение информации о поставке в базе данных SaveDataAboutDelivery
app.post('/api/SaveDataKyzToDB', (req, res) => {
  const { date, delivery, quantity } = req.body;
  if (typeof delivery !== 'string') {
      return res.status(400).json({ error: 'Delivery must be a string' });
    }    
  const stmt = saveDataAboutDelivery.prepare('INSERT INTO DeliveryData (date, delivery, quantity) VALUES (?, ?, ?)');
  stmt.run(date,delivery,quantity, function(err) {
      if (err) {
          console.error('Ошибка при выполнении запроса', err);
          res.status(500).json({ error: 'Ошибка при выполнении запроса' });
      } else {
          res.status(200).json({ message: 'Data added successfully', id: this.lastID });
      }
  });
  stmt.finalize();
});

// Обновление статуса киза
app.put('/api/kyzUpdatestatus', (req, res) => {
  const { line, dateNow  } = req.body;
  const stmt = dbKYZ.prepare("UPDATE lines SET Status = 'Used', created_at = ? WHERE line = ?");
  stmt.run(dateNow, line, function(err) {
      if (err) {
          console.error('Error during update:', err); 
          res.status(500).json({ message: 'Database error', error: err });
      } else {
          res.json({ message: 'Status updated successfully', changes: this.changes });
      }
  });
  stmt.finalize();
});

// Загрузка нового киза
app.post('/api/uploadNewKyz', upload.single('pdf'), async (req, res) => {
  try {
      if (!req.file) {
          return res.status(400).send({ message: 'No file uploaded.' });
      }

      const fileName = req.file.originalname;
      const fileBuffer = req.file.buffer;
      const brandData = JSON.parse(req.body.brandData);

      // Обработка PDF
      await processPDF(fileBuffer, fileName, brandData);
      
      res.status(200).send({ message: 'File processed successfully.' });
  } catch (err) {
      console.error('Error processing file:', err);
      res.status(500).send({ message: 'Error processing file.' });
  }
});

// Получение списка успешных доставок
app.get('/api/getdeliveryinfo/:id', (req, res) => {
  const deliveryId = req.params.id;
  saveDataAboutDelivery.get('SELECT * FROM DeliveryData WHERE id = ?', [deliveryId], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'Delivery not found' });
    }
    res.status(200).json(row);
  });
});

// Перенос KYZ, которые старше 1 минуты в таблицу DeleteKYZ
const transferAndDeleteOldRecords = () => {
  dbKYZ.serialize(() => {
      // Начало транзакции
      dbKYZ.run("BEGIN TRANSACTION");
      // Подготовка SQL-запроса для вставки данных в таблицу DeleteKYZ
      const insertStmt = `
          INSERT INTO DeleteKYZ (id, line, Status, Size, created_at, brand, data, Model, color, page) 
          SELECT id, line, Status, Size, created_at, brand, data, Model, color, page
          FROM lines 
          WHERE Status = 'Used' AND created_at <= datetime('now', '-3 day')
      `;
      dbKYZ.run(insertStmt, function(err) {
          if (err) {
              console.error('Error during transferring old records:', err);
              dbKYZ.run("ROLLBACK"); // Откат транзакции в случае ошибки
              return;
          }
          // Подготовка SQL-запроса для удаления данных из таблицы lines
          const deleteStmt = `
              DELETE FROM lines 
              WHERE Status = 'Used' AND created_at <= datetime('now', '-3 day')
          `;

          dbKYZ.run(deleteStmt, function(err) {
              if (err) {
                  console.error('Error during deleting old records:', err);
                  dbKYZ.run("ROLLBACK"); // Откат транзакции в случае ошибки
              } else {
                  dbKYZ.run("COMMIT"); // Фиксация транзакции в случае успеха
              }
          });
      });
  });
};

transferAndDeleteOldRecords();

// Обслуживание статических файлов! 
app.use(express.static(path.join(__dirname, 'public')));

// Получить размер
app.get('/api/getWbSizeArmbest', (req, res) => {
  const skus = req.query.skus;
  db.get(`SELECT tech_size FROM product_sizesArmbest WHERE skus = ?`, [skus], (err, row) => {
      if (err) {
          res.status(500).send(err);
      } else if (row) {
          res.json({ tech_size: row.tech_size });
      } else {
          res.status(404).send('Размер не найден');
      }
  });
});
app.get('/api/getWbSizeBest26', (req, res) => {
  const skus = req.query.skus;
  db.get(`SELECT tech_size FROM product_sizesBest26 WHERE skus = ?`, [skus], (err, row) => {
      if (err) {
          res.status(500).send(err);
      } else if (row) {
          res.json({ tech_size: row.tech_size });
      } else {
          res.status(404).send('Размер не найден');
      }
  });
});
app.get('/api/getWbSizeBestShoes', (req, res) => {
  const skus = req.query.skus;
  db.get(`SELECT tech_size FROM product_sizesBestShoes WHERE skus = ?`, [skus], (err, row) => {
      if (err) {
          res.status(500).send(err);
      } else if (row) {
          res.json({ tech_size: row.tech_size });
      } else {
          res.status(404).send('Размер не найден');
      }
  });
});

// Функция для вывода информации о памяти
function printMemoryUsage() {
  const freeMemory = os.freemem();
  console.log(`Свободная память: ${(freeMemory / 1024 / 1024).toFixed(2)} MB`);
}

setInterval(printMemoryUsage, 5000); // Вывод информации каждые 5 секунд

// Запуск сервера
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

// Закрытие подключения к базе данных при завершении работы сервера
process.on('SIGINT', () => {
  db.close((err) => {
      if (err) {
          console.error(err.message);
      }
      console.log('Closed the database connection.');
      process.exit(0);
  });
});