
import { useState } from "react";

const FruitItem = ({ fruit, index, onUpdate, onDelete }) => {

  const update = () => {
    const newFruit = prompt("Enter new fruit name");

    if (newFruit === null || newFruit.trim() === "") return;

    onUpdate(index, newFruit);
  };

  const remove = () => {
    onDelete(index);
  };

  return (
    <p>
      {fruit}

      <button onClick={update}>UPDATE</button>

      <button onClick={remove}>DELETE</button>
    </p>
  );
};

const App = () => {

  const [fruits, setFruits] = useState([
    "Apple", "Mango", "Banana"
  ]);

  const [fruit, setFruit] = useState("");

  // ADD
  const addFruit = () => {
    if (fruit.trim() === "") return;

    setFruits(prev => [...prev, fruit]);

    setFruit("");
  };

  // UPDATE
  const updateFruit = (index, newFruit) => {
    setFruits(prev =>
      prev.map((e, i) =>
        i === index ? newFruit : e
      )
    );
  };

  // DELETE
  const deleteFruit = (index) => {
    setFruits(prev =>
      prev.filter((e, i) => i !== index)
    );
  };

  return (
    <>
      <div>

        <h2>Fruit Management</h2>

        <input
          type="text"
          placeholder="Enter fruit name"
          value={fruit}
          onChange={e => setFruit(e.target.value)}
        />

        <button onClick={addFruit}>ADD</button>

        <h3>Total Fruits: {fruits.length}</h3>

        {fruits.map((e, i) => (
          <FruitItem
            key={i}
            fruit={e}
            index={i}
            onUpdate={updateFruit}
            onDelete={deleteFruit}
          />
        ))}

      </div>
    </>
  );

};

export default App;
