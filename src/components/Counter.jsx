import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const addCounter = () => {
    setCount(count + 1);
  };

  const subtractCounter = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const resetCounter = () => {
    setCount(0);
  };

  return (
    <div>
      <h2>Hey Counter!</h2>
      <p>
        Este es un básico contador, interactúa con los botones para incrementar
        o decrementar el valor.
      </p>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <button onClick={addCounter}>+</button>
        <p style={{ fontSize: "16px", fontWeight: "bold" }}>
          Valor del contador: {count}
        </p>
        <button onClick={subtractCounter}>-</button>
      </div>
      <button onClick={resetCounter}>Reset</button>
    </div>
  );
}

export default Counter;
