import { useReducer } from "react";

// Initial state
const initialState = 0;

// Action types
type ActionType =
  | { type: "increment" }
  | { type: "decrement" }
  | { type: "set"; payload: number };

// Reducer function
function counterReducer(state: number, action: ActionType): number {
  switch (action.type) {
    case "increment":
      return state + 1;
    case "decrement":
      return state - 1;
    case "set":
      return action.payload;
    default:
      // Exhaustive check — memastikan semua action type sudah ditangani
      { const exhaustiveCheck: never = action;
      throw new Error(`Unhandled action type: ${exhaustiveCheck}`); }
  }
}

// Komponen utama
const UseReducerComponent = () => {
  const [count, dispatch] = useReducer(counterReducer, initialState);

  return (
    <div>
      <h1>Count: {count}</h1>
      <div className="flex gap-4">
        <button onClick={() => dispatch({ type: "increment" })}>increment</button>
        <button onClick={() => dispatch({ type: "decrement" })}>decrement</button>
        <button onClick={() => dispatch({ type: "set", payload: count * 10 })}>
          multiple by 10
        </button>
      </div>
    </div>
  );
};

export default UseReducerComponent;