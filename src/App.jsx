import { useState } from "react";
import "./App.css";
import { useStore } from "./store/Store";
function App() {
  const { count, inc, dec, incn, todos, addTodo } = useStore();
  const handlSubmit = (e) => {
    e.preventDefault();
    addTodo({
      id: new Date().getTime(),
      text: e.target[0].value,
    });
    e.target[0].value = "";
  };
  return (
    <div className="flexx">
      <div className="flex">
        <button className="btn" onClick={inc}>
          Plus
        </button>
        <button onClick={dec} className="btn">
          Minus
        </button>
        <button onClick={() => incn(10)} className="btn">
          incn 10
        </button>
        <span>{count}</span>
      </div>
      <form onSubmit={handlSubmit}>
        <div className="flex">
          <input className="input" type="text" placeholder="Text kirit..." />
          <button className="btn" type="submit">
            add
          </button>
        </div>
      </form>
      <ol>
        {todos.map((todo) => (
          <li key={todo.id}>
            <h1>{todo.text}</h1>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default App;
