import React from 'react'
import { useDispatch } from 'react-redux'
import { toggleTask, deleteTask } from './tasksSlice';

const TaskItem = ({ task }) => {
    const dispatch = useDispatch();
  return (
    <div className="task-item">
      <span
        className={task.completed ? "completed" : ""}
        onClick={() => dispatch(toggleTask(task.id))}
      >
        {task.title}
      </span>
      <button onClick={() => dispatch(deleteTask(task.id))}>❌</button>
    </div>
  );
}

export default TaskItem
