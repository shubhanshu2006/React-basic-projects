import "./App.css";
import AddTodo from "./components/AddTodo";
import Todos from "./components/Todos";

function App() {
  return (
    <>
      <h1 className="font-bold text-3xl text-center mt-8">Redux Toolkit Todo</h1>
      <AddTodo />
      <Todos />
    </>
  );
}

export default App;
