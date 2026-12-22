
interface Task {
    id: number;
    name: string;
}

interface TasklistProps {
    task: Task;
    onDelete: (id: number) => void;
}

function TaskItem({ task, onDelete}: TasklistProps) {
    return(
        <div>
            <p>{task.name}</p>
            <button onClick={() => onDelete(task.id)}> delete</button>

        </div>
    )
}

export default TaskItem;