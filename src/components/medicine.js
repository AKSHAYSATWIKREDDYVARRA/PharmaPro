import React, { useState } from 'react';
import '../styles/Medicine.css';

const Medicine = (props) => {
  const [name, setName] = useState(props.initialName);
  const [saved, setSaved] = useState(false);

  const handleSave = () =>
  {
    setSaved("true");
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="medicine-container">
      <h2>Medicine: {name}</h2>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter medicine name"
      />
      <button onClick={handleSave}>save</button>
      {saved && <div className='success-msg'>SAVED SUCCESFULLY</div>}
    </div>
    
  );
};

export default Medicine;
