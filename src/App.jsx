import AppName from "./components/AppName";

import FirstTodo from "./components/firsttodo";
import Secondtodo from "./components/secondtodo";
import Thirdtodo from "./components/thirdtodo";
import "./App.css";
function App() {
  return (
    <center className="todo-content">
      <AppName />

      <FirstTodo />
      <div class="itemslist">
        <Secondtodo />
        <Thirdtodo />
      </div>
    </center>
  );
}

export default App;
