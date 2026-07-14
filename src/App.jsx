import { useReducer } from "react";

function App() {
  const [state, dispatch] = useReducer(reducer, 0);
  function reducer() { }
  return (
    <div>
      <div>Use Reducer:{state}</div>
      <input type="text"
        value={state}
        onChange={(e) => e.target.value} />
    </div>
  );
}

export default App;