import React from 'react'
import { useSelector } from 'react-redux'
import TaskItem from './TaskItem';

const Tasks = () => {
    const { tasks, filter } = useSelector(state => state.tasks);

    const filteredTasks = tasks.filter((task) => {
      if (filter === "completed") return task.completed;
      if (filter === "pending") return !task.completed;
      return true;
    });

  return (
    <div className="task-list">
      {filteredTasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}

export default Tasks