import React, { useState } from 'react';

const AdminPanel = () => {
    const [username, setUsernameAdminPanel] = useState('');
    let [brend] = useState('');
    const [HonestSign, addNewHonestSign] = useState('');
    const [password, setPasswordAdminPanel] = useState('');
    const [error, setError] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        if (username === 'best' && password === 'best') {
            alert('Вход выполнен успешно');
            // Логика перехода в панель администратора
        } else {
            setError('Неправильный логин или пароль');
        }
    };

    const addNewKyz = (e) => {
        e.preventDefault();
        if (brend === 'Armbest') {
            alert('Согласны добавить КИЗ на Armbest');
            // Логика перехода в панель администратора
        } else if (brend === 'BestShoes') {
            alert('Согласны добавить КИЗ на BestShoes');
        } else if (brend === 'Best26') {
            alert('Согласны добавить КИЗ на Best26');
        } else if (brend === 'OZON') {
            alert('Согласны добавить КИЗ на OZON');
        }
    };

    const AddKyzToArmbest = (e) => {
        e.preventDefault();
        brend = 'Armbest'
    };

    const AddKyzToBestShoes = (e) => {
        e.preventDefault();
        brend = 'BestShoes'
    };

    const AddKyzToBest26 = (e) => {
        e.preventDefault();
        brend = 'Best26'
    };

    const AddKyzToOzon = (e) => {
        e.preventDefault();
        brend = 'OZON'
    };

    return(
        <div className=''>
            <button>...</button>
            <section className='AdminPanel'>
                <h2>Вход в панель администратора</h2>
                <form onSubmit={handleLogin}>
                    <div>
                        <label>Логин</label>
                        <input 
                            type="text" 
                            value={username} 
                            onChange={(e) => setUsernameAdminPanel(e.target.value)} 
                        />
                    </div>
                    <div>
                        <label>Пароль</label>
                        <input 
                            type="password" 
                            value={password} 
                            onChange={(e) => setPasswordAdminPanel(e.target.value)} 
                        />
                    </div>
                    {error && <p style={{ color: 'red' }}>{error}</p>}
                    <button type="submit">Войти</button>
                </form>

                <article className=''>
                <h2>Добавление честного знака</h2>
                
                <div className=''>
                    <button onClick={AddKyzToArmbest} className=''>Armbest</button>
                    <button onClick={AddKyzToBestShoes} className=''>BestShoes</button>
                    <button onClick={AddKyzToBest26} className=''>Best26</button>
                    <button onClick={AddKyzToOzon} className=''>OZON</button>
                </div>

                <form onSubmit={addNewKyz}>
                        <input 
                            type="file" 
                            value={HonestSign} 
                            onChange={(e) => addNewHonestSign(e.target.value)} 
                        />
                    {error && <p style={{ color: 'red' }}>{error}</p>}
                    <button type="submit">Добавить</button>
                </form>

                </article>
            </section>
        </div>
    );
}

export default AdminPanel;