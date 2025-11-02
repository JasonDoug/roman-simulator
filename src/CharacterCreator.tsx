import React, { useState } from 'react';

const CharacterCreator: React.FC = () => {
  const [name, setName] = useState('');
  const [personality, setPersonality] = useState('');
  const [longTermMemory, setLongTermMemory] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Send a request to the server to create the character
    console.log({ name, personality, longTermMemory });
  };

  return (
    <div>
      <h2>Create a New Character</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label>Personality:</label>
          <textarea
            value={personality}
            onChange={(e) => setPersonality(e.target.value)}
          />
        </div>
        <div>
          <label>Long-Term Memory:</label>
          <textarea
            value={longTermMemory}
            onChange={(e) => setLongTermMemory(e.target.value)}
          />
        </div>
        <button type="submit">Create Character</button>
      </form>
    </div>
  );
};

export default CharacterCreator;
