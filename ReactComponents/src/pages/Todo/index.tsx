import {useState,} from "react";
import {ChangeEvent} from "preact/compat";

const INITIAL_TASKS = [
    {title: "Walk the dog"},
    {title: "Water the plants"},
    {title: "Wash the dishes"},
];

export default function App() {
    const [task, setTask] = useState("");
    const [todos, setTodos] = useState<Array<{ title: string }>>(INITIAL_TASKS);

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        setTask(event.currentTarget.value);
    }

    return (
        <div>
            <h1>Todo List</h1>
            <div>
                <input type="text" placeholder="Add your task" value={task} onChange={handleChange}/>
                <div>
                    <button onClick={() => {
                        setTodos([...todos, {title: task}])
                        setTask("")
                    }}>Submit
                    </button>
                </div>
            </div>
            <ul>
                {todos && todos.map((todo, index) =>
                    <li key={todo.title}><
                        span>{todo.title}</span>
                        <button
                            onClick={() => setTodos(todos.filter((_, i) => i !== index))}>
                            Delete
                        </button>
                    </li>)}
            </ul>
        </div>
    );
}
