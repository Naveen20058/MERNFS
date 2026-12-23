
import { useState } from "react";

const App = () => {

  const [fruits, setFruits] = useState([
    "Apple", "Mango", "Banana"
  ]);

  const [fruit, setFruit] = useState("");

  const addFruit = () => {

    if (fruit.trim() === "") return;

    setFruits(prev => [...prev, fruit]);

    setFruit("");

  };

  return (
    <>
      <div>

        <h2>Fruit List</h2>

        <input
          type="text"
          value={fruit}
          placeholder="Enter fruit name"
          onChange={(e) => setFruit(e.target.value)}
        />

        <button onClick={addFruit}>ADD</button>

        {fruits.map((e, i) => (
          <p key={i}>{e}</p>
        ))}

      </div>
    </>
  );

};

export default App;
