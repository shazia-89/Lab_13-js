import React from "react";
import { useApi } from "./hooks/useApi";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useDebounce } from "./hooks/useDebounce";

export default function App() {
  const api = useApi();
  const [val, setVal] = useLocalStorage("key", "");
  const d = useDebounce(val);

  return (
    <div>
      <h1>Task 2 - Hooks</h1>
      <input value={val} onChange={(e) => setVal(e.target.value)} />
      <p>Debounced: {d}</p>
    </div>
  );
}
