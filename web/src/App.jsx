import { useState } from "react";
import Header from "./Components/Header/Header";
import WaterButtons from "./Components/WaterButtons/WaterButtons";
import WaterDisplay from "./Components/WaterDisplay/WaterDisplay";

export default function App() {
  const [total, setTotal] = useState(0);

  function handleAdd(amount) {
    setTotal((prev) => prev + amount);
  }

  return (
    <div style={{ padding: "20px" }}>
      <Header />
      <WaterDisplay total={total} />
      <WaterButtons onAdd={handleAdd} />
    </div>
  );
}
