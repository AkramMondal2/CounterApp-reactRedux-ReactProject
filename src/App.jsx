import { useState } from "react";
import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import {
  decrement,
  increment,
  incrementByAmount,
} from "./features/counter/CounterSlice";

function App() {
  const [incrementAmoutn, setIncrementAmoutn] = useState(null);
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <>
      <h1>ReduxCounter</h1>
      <h2>count is {count}</h2>

      <input
        value={incrementAmoutn}
        onChange={(e) => {
          setIncrementAmoutn(e.target.value);
        }}
        type="text"
        placeholder="Give Amount to increment"
      />

      <div className="card">
        <button onClick={() => dispatch(increment())}>Increment</button>
        <button
          onClick={() => {
            dispatch(decrement());
          }}
        >
          Decrement
        </button>
        <button
          onClick={() => {
            dispatch(incrementByAmount(incrementAmoutn));
          }}
        >
          IncrementByAmount
        </button>
      </div>
    </>
  );
}

export default App;
