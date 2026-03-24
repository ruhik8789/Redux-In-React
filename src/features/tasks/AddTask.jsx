import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "./tasksSlice";


const AddTask = () => {
    const [text, setText] = useState("");
    const dispatch = useDispatch();

    const handleAdd = () => {
        if(text.trim() === "") return;
        dispatch(addTask(text));
        setText("");
    }

  return (
    <div className="add-task">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter task..."
      />
      <button onClick={() => handleAdd()}>Add Task</button>
    </div>
  );
}

export default AddTask