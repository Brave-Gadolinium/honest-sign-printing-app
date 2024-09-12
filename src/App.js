import React from 'react';
import './App.css';
import SignDisplay from './components/SignDisplay';
import AdminPanel from './components/AdminPanel';

function App() {
    return (
        <div className="App">
            <header className="App-header">
                {/* <h1>Приложение Честного Знака</h1> */}
                <AdminPanel />
                <SignDisplay />
            </header>
        </div>
    );
}

export default App;