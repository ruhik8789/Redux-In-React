// App.jsx
import AddTask from "./features/tasks/AddTask";
import Tasks from "./features/tasks/Tasks";
import Filter from "./components/Filter";
import "./styles/styles.css";

export default function App() {
  return (
    <div className="app">
      <h1>Task Manager</h1>
      <AddTask />
      <Filter />
      <Tasks />
    </div>
  );
}
