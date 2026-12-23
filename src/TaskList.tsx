import TaskItem from "./taskItem";

interface Task {
  id: number;
  name: string;
  descrip: string;
}

interface TasklistProps {
  tasks: Task[];
  onDelete: (id: number) => void;
  onEdit: (id: number, name: string, descrip: string) => void;
}

function TaskList({ tasks, onDelete, onEdit }: TasklistProps) {
  if (tasks.length === 0) {
    return <p className="empty">لا توجد مهام بعد</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}

export default TaskList;