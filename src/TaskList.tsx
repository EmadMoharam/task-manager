
import TaskItem from "./taskItem";

interface Task {
    id: number;
    name: string;
}

interface TasklistProps {
    tasks: Task[];
    onDelete: (id: number) => void;
}
function TaskList({tasks, onDelete}: TasklistProps) {
    if (tasks.length === 0) {
        return <p> there is not tasks</p> 
    }
     return(
        <div className="task-list">
            { tasks.map(task => (
                <TaskItem 
                key={task.id}
                task={task}
                onDelete={onDelete}
                />
            ))
            }
        </div>
     )
}

export default TaskList;