import React, { useEffect, useState } from 'react';
import '../css/CheckboxStyles.css'; // Подключаем стили для чекбоксов


// Пример данных — бренды с моделями обуви и доступными размерами
const brands = [
    { nameBrand: 'Armbest', models: [
        { id: 1, name: 'Model A1', sizes: [38, 39, 40] },
        { id: 2, name: 'Model B1', sizes: [40, 41, 42] },
        { id: 3, name: 'Model C1', sizes: [37, 38, 39, 40] },
    ]},
    { nameBrand: 'BestShoes', models: [
        { id: 1, name: 'Model A2', sizes: [38, 39, 40] },
        { id: 2, name: 'Model B2', sizes: [40, 41, 42] },
        { id: 3, name: 'Model C2', sizes: [37, 38, 39, 40] },
    ]},
    { nameBrand: 'Best26', models: [
        { id: 1, name: 'Model A3', sizes: [38, 39, 40] },
        { id: 2, name: 'Model B3', sizes: [40, 41, 42] },
        { id: 3, name: 'Model C3', sizes: [37, 38, 39, 40] },
    ]},
    {
        "nameBrand": "OZON",
        "models": [
            { "id": 1, "name": "Model A4", "sizes": [38, 39, 40] },
            { "id": 2, "name": "Model B4", "sizes": [40, 41, 42] },
            { "id": 3, "name": "Model C4", "sizes": [37, 38, 39, 40] },
            { "id": 4, "name": "Model D4", "sizes": [39, 41, 42] },
            { "id": 5, "name": "Model E4", "sizes": [36, 37, 38] },
            { "id": 6, "name": "Model F4", "sizes": [39, 40, 42] },
            { "id": 7, "name": "Model G4", "sizes": [37, 39, 40] },
            { "id": 8, "name": "Model H4", "sizes": [41, 42, 43] },
            { "id": 9, "name": "Model I4", "sizes": [36, 37, 38, 39] },
            { "id": 10, "name": "Model J4", "sizes": [38, 39, 41] },
            { "id": 11, "name": "Model A5", "sizes": [38, 39, 40] },
            { "id": 12, "name": "Model B5", "sizes": [40, 41, 42] },
            { "id": 13, "name": "Model C5", "sizes": [37, 38, 39, 40] },
            { "id": 14, "name": "Model D5", "sizes": [39, 41, 42] },
            { "id": 15, "name": "Model E5", "sizes": [36, 37, 38] },
            { "id": 16, "name": "Model F5", "sizes": [39, 40, 42] },
            { "id": 17, "name": "Model G5", "sizes": [37, 39, 40] },
            { "id": 18, "name": "Model H5", "sizes": [41, 42, 43] },
            { "id": 19, "name": "Model I5", "sizes": [36, 37, 38, 39] },
            { "id": 20, "name": "Model J5", "sizes": [38, 39, 41] },
            { "id": 21, "name": "Model A6", "sizes": [38, 39, 40] },
            { "id": 22, "name": "Model B6", "sizes": [40, 41, 42] },
            { "id": 23, "name": "Model C6", "sizes": [37, 38, 39, 40] },
            { "id": 24, "name": "Model D6", "sizes": [39, 41, 42] },
            { "id": 25, "name": "Model E6", "sizes": [36, 37, 38] },
            { "id": 26, "name": "Model F6", "sizes": [39, 40, 42] },
            { "id": 27, "name": "Model G6", "sizes": [37, 39, 40] },
            { "id": 28, "name": "Model H6", "sizes": [41, 42, 43] },
            { "id": 29, "name": "Model I6", "sizes": [36, 37, 38, 39] },
            { "id": 30, "name": "Model J6", "sizes": [38, 39, 41] },
            { "id": 31, "name": "Model A7", "sizes": [38, 39, 40] },
            { "id": 32, "name": "Model B7", "sizes": [40, 41, 42] },
            { "id": 33, "name": "Model C7", "sizes": [37, 38, 39, 40] },
            { "id": 34, "name": "Model D7", "sizes": [39, 41, 42] },
            { "id": 35, "name": "Model E7", "sizes": [36, 37, 38] },
            { "id": 36, "name": "Model F7", "sizes": [39, 40, 42] },
            { "id": 37, "name": "Model G7", "sizes": [37, 39, 40] },
            { "id": 38, "name": "Model H7", "sizes": [41, 42, 43] },
            { "id": 39, "name": "Model I7", "sizes": [36, 37, 38, 39] },
            { "id": 40, "name": "Model J7", "sizes": [38, 39, 41] },
            { "id": 41, "name": "Model A7", "sizes": [38, 39, 40] },
            { "id": 42, "name": "Model B7", "sizes": [40, 41, 42] },
            { "id": 43, "name": "Model C7", "sizes": [37, 38, 39, 40,37, 38, 39, 40,37, 38, 39, 40,37, 38, 39, 40] },
            { "id": 44, "name": "Model D7", "sizes": [39, 41, 42] },
            { "id": 45, "name": "Model E7", "sizes": [36, 37, 38] },
            { "id": 46, "name": "Model F7", "sizes": [39, 40, 42] },
            { "id": 47, "name": "Model G7", "sizes": [37, 39, 40] },
            { "id": 48, "name": "Model H7", "sizes": [41, 42, 43] },
            { "id": 49, "name": "Model I7", "sizes": [36, 37, 38, 39] },
            { "id": 50, "name": "Model J6", "sizes": [38, 39, 41] },
        ]
    }
    
];

const SignDisplay = () => {
    const [data, setData] = useState([]); // Состояние для хранения данных
    const [selectedBrand, setSelectedBrand] = useState(null); // Состояние для выбранного бренда
    const [selectedModels, setSelectedModels] = useState([]); // Состояние для выбранных моделей
    const [showSizes, setShowSizes] = useState(false); // Состояние для отображения размеров
    const [showButtonPrint, setshowButtonPrint] = useState(false); // Состояние для отображения размеров

    // Функция для выбора бренда
    const chooseBrand = (brandName) => {
        const brand = brands.find(b => b.nameBrand === brandName);
        if (brand) {
            setSelectedBrand(brand); // Устанавливаем выбранный бренд
            setSelectedModels([]); // Сбрасываем выбранные модели при изменении бренда
            setShowSizes(false); // Скрываем размеры при смене бренда
        }
    };

    // Функция для обработки изменения чекбоксов моделей
    const handleCheckboxChange = (modelId) => {
        setSelectedModels((prevSelected) => 
            prevSelected.includes(modelId)
                ? prevSelected.filter(id => id !== modelId) // Убираем, если уже выбран
                : [...prevSelected, modelId] // Добавляем, если не выбран
        );
    };

    // Функция для отображения размеров
    const handleNextClick = () => {
        setShowSizes(true); // Показываем размеры
    };

    // Функция для отображения размеров
    const buttonPrint = () => {
        setshowButtonPrint(true); // Показываем размеры
    };

    useEffect(() => {
        // Запрос к серверу
        fetch('http://localhost:5000/getkyz')
          .then(response => response.json())
          .then(data => {
            console.log(data); // Выводим данные в консоль
            setData(data); // Сохраняем данные в состояние
          })
          .catch(error => console.error('Ошибка:', error));
      }, []); // Пустой массив зависимостей, чтобы запрос выполнился только один раз при загрузке компонента    

    return (
        <main>
            <h2>Выберите бренд</h2>
            <div className="brand-select">
                {brands.map((brand) => (
                    <button 
                        key={brand.nameBrand} 
                        onClick={() => chooseBrand(brand.nameBrand)} 
                        className={selectedBrand?.nameBrand === brand.nameBrand ? 'active-brand' : ''}
                    >
                        {brand.nameBrand}
                    </button>
                ))}
            </div>

            {selectedBrand && (
                <div>
                    <h3 className='headerForChooseSizeArea'>Выберите модели обуви из бренда {selectedBrand.nameBrand}</h3>
                    <div className='Modelslist'>
                        {selectedBrand.models.map((model) => (
                            <div key={model.id} className="checkbox-item">
                                <input
                                    type="checkbox"
                                    id={`model-${model.id}`}
                                    checked={selectedModels.includes(model.id)}
                                    onChange={() => handleCheckboxChange(model.id)}
                                />
                                <label htmlFor={`model-${model.id}`} className="custom-checkbox">
                                    {model.name}
                                </label>
                            </div>
                        ))}
                    </div>
                    {selectedModels.length > 0 && (
                        <button onClick={handleNextClick} className="next-button">
                            Далее
                        </button>
                    )}

                    {showSizes && (
                        <div>
                            <h3>Доступные размеры для выбранных моделей</h3>
                            {selectedModels.map((modelId) => {
                                const model = selectedBrand.models.find(m => m.id === modelId);
                                return (
                                    <div key={model.id} className="model-grid">
                                        <h4 className="model-name">{model.name}</h4>
                                        <ul className="size-list">
                                            {model.sizes.map((size) => (
                                                <input key={size} type='number' className="size-item" placeholder={size}/>
                                            ))}
                                        </ul>
                                    </div>
                                );
                            })}
                            <button onClick={buttonPrint} className="next-button">
                                Печать
                            </button>
                        </div>
                    )}
                    {data.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </div>
            )}
        </main>
    );
};

export default SignDisplay;