import { useState } from "react";

const Todonew = ({ addNewtodo }) => {
  const [value, setValue] = useState('');

  const handleClick = () => {
    addNewtodo(value);  // gửi giá trị input lên App
   setValue('');
  };

  return (
    <>
      <div className="todo-new">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button onClick={handleClick}>Add</button>
      </div>

      <div>{value}</div>
    </>
  );
};

export default Todonew;
