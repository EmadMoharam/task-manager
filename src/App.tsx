import './App.css';
import { useState } from 'react';
import InputForm from './TaskForm';
import TaskList from './TaskList';

interface Task {
  id: number;
  name: string;
}

function App() {
  const [tasks, setTask] = useState<Task[]>([])

  function setTaskToTask(text: {name: string}) {
    const newTask: Task = {
      id: Date.now(),
      name: text.name
    }
    setTask((preve) => [...preve, newTask])
  }

  function DeleteTask(id: number) {
    const deleted = tasks.filter((i) => i.id !== id)
    setTask(deleted);
  }
  
  return(
    <div className='app'>
      <h1>CoreDesk</h1>
      <h1>منصة ادارة المهام</h1>
    <InputForm onAdd={setTaskToTask}/>
    <TaskList tasks={tasks}
    onDelete={DeleteTask} />
    </div>
  )
}
export default App;