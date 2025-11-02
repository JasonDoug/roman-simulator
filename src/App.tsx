import React from 'react';
import './App.css';
import CharacterCreator from './CharacterCreator';
import Chat from './Chat';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Roman Simulator</h1>
      </header>
      <main>
        <CharacterCreator />
        <Chat />
      </main>
    </div>
  );
}

export default App;
