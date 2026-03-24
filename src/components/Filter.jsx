// components/Filter.jsx
import { useDispatch } from "react-redux";
import { setFilter } from "../features/tasks/tasksSlice";

export default function Filter() {
  const dispatch = useDispatch();

  return (
    <div className="filter">
      <button onClick={() => dispatch(setFilter("all"))}>All</button>
      <button onClick={() => dispatch(setFilter("completed"))}>
        Completed
      </button>
      <button onClick={() => dispatch(setFilter("pending"))}>Pending</button>
    </div>
  );
}
