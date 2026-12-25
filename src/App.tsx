import './App.css';
import { useState } from 'react';
import InputForm from './TaskForm';
import TaskList from './TaskList';

interface Task {
  id: number;
  name: string;
  descrip: string;
  completed: boolean;
}

function App() {
  const [tasks, setTask] = useState<Task[]>([]);

  function setTaskToTask(text: { name: string; descrip: string;}) {
    const newTask: Task = {
      id: Date.now(),
      name: text.name,
      descrip: text.descrip,

    };

    if (!newTask.name.trim() || !newTask.descrip.trim()) return;

    setTask((preve) => [...preve, newTask]);
  }

  function DeleteTask(id: number) {
    setTask(tasks.filter((i) => i.id !== id));
  }

  function handleEdit(id: number, newName: string, newDes: string) {
    setTask((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, name: newName, descrip: newDes } : task
      )
    );
  }


  function handleToggleComplete(id: number) {
    setTask((prev) => prev.map((task) => task.id === id ? {...task, completed: !task.completed} : task))
  }

  return (
    <div className="app">
      <h1>CoreDesk</h1>
      <h1>منصة إدارة المهام</h1>
      <InputForm onAdd={setTaskToTask} />
      <TaskList tasks={tasks} onDelete={DeleteTask} onEdit={handleEdit}  onToggle={handleToggleComplete}/>
    </div>
  );
}

export default App; 