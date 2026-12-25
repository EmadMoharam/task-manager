import { useState } from "react";

interface Task {
  id: number;
  name: string;
  descrip: string;
  completed: boolean;
}

interface TasklistProps {
  task: Task;
  onDelete: (id: number) => void;
  onEdit: (id: number, name: string, descrip: string) => void;
  onToggle: (id: number) => void
}

function TaskItem({ task, onDelete, onEdit, onToggle}: TasklistProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(task.name);
  const [editDescrip, setEditDescrip] = useState(task.descrip);

  function handlSave() {
    if (!editName.trim() || !editDescrip.trim()) return;
    onEdit(task.id, editName.trim(), editDescrip.trim());
    setIsEditing(false);
  }

  function handleCancel() {
    setEditName(task.name);
    setEditDescrip(task.descrip);
    setIsEditing(false);
  }

  if (isEditing) {
    return (
      <div className="task-item editing">
        <input
          type="text"
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          placeholder="العنوان..."
        />
        <textarea
          value={editDescrip}
          onChange={(e) => setEditDescrip(e.target.value)}
          placeholder="الوصف..."
        />
        <div className="actions">
          <button onClick={handlSave}>حفظ</button>
          <button onClick={handleCancel}>إلغاء</button>
        </div>
      </div>
    );
  }

  return (
    <div className="task-item">
      
      <p className={task.completed ? 'completed' : ''}>{task.name}</p>
      <p className="task-descrip">{task.descrip}</p>
      <div className="actions">
        <input type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        />
        <button onClick={() => setIsEditing(true)}>تعديل</button>
        <button onClick={() => onDelete(task.id)}>حذف</button>

      </div>
    </div>
  );
}

export default TaskItem;