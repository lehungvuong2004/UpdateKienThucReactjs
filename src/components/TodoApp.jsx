import "./todo.css";
import Tododata from "./Tododata";
import Todonew from "./Todonew";
import { useState } from "react";
const toDoApp = () => {
    const generateRandomId = () => {
    return Math.floor(Math.random() * 1000000) + "-" + Date.now();
  };
  const [value, setValue] = useState([
    // { id: 1, title: 'Đi chơi' },
    // { id: 2, title: 'Đi học' },
  ]);

  const name = "Lê Hùng Vương";
  const age = 21;
  const data = {
    address: "Hà Nội",
    phone: "0123456789",
  };

  // Hàm thêm todo mới
  const addNewtodo = (title) => {
    const newTodo = {
      id: generateRandomId(), // tự động tăng id
      title: title,
    };
    setValue([...value, newTodo]);
  };
  const deleteTodo = (id) => {
    const newTodos = value.filter(item => item.id !== id);
    setValue(newTodos);
  };
  return (
       <div className="todo-container">
      <div className="todo-title">Todo-List</div>

      <Todonew addNewtodo={addNewtodo} />

      <Tododata
        // name={name}
        // age={age}
        // data={data}
         deleteTodo={deleteTodo}
        value={value}
      />
    </div>
  )

};

export default toDoApp;