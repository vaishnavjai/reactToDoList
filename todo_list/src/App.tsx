import { useState } from "react"; "This gives our app memory"
function App() {
    //We use an FSM with 2 states
    const [todos, setTodos] = useState([]); //state 1
    const [uInput, setInput] = useState("");
    //Function 1 runs every time we type an alphabet into the box
    const handleInputChange = (event:any) => {
        setInput(event.target.value);
    };
    //Function 2 Runs when "Add" is clicked
    const handleSubmit = () => {
        if (uInput.trim() === "")
            return;
        const newTodos = [...todos, uInput];
        setTodos(newTodos);
        setInput("");
    };
    //Rendering the UI
    return (
        <div className="Container mt-5">
        <h1>To-Do List</h1>
    <div className="input-group mb-3">
        <input
            type="text"
            className="form-control"
            placeholder="Enter a new task..."
            value={uInput}        // Controlled by React State B
            onChange={handleInputChange} // Updates State B on typing
        />
        <button
            className="btn btn-primary"
            onClick={handleSubmit} // Function 2 Trigger
        >
            Add Task
            </button>
    </div>

    <ul className="list-group">
        {todos.map((item, index)=>(
            <li className="list-group-item" key={index}>
        {item}
    </li>
            ))}
    </ul>
    </div>
);
}
export default App;


