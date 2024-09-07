import React from 'react';
import './App.css';
import SignDisplay from './components/SignDisplay';

function App() {
    return (
        <div className="App">
            <header className="App-header">
                {/* <h1>Приложение Честного Знака</h1> */}
                <SignDisplay />
            </header>
        </div>
    );
}

export default App;