import React, { useState } from "react";

interface InputTaskProps {
  onAdd: (task: { name: string; descrip: string;}) => void;
}

function InputForm({ onAdd }: InputTaskProps) {
  const [name, setName] = useState<string>("");
  const [descrip, setDescrip] = useState<string>("");


  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onAdd({ name: name.trim(), descrip: descrip.trim() });
    setName("");
    setDescrip("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="عنوان المهمة..."
      />

      <textarea
        value={descrip}
        onChange={(e) => setDescrip(e.target.value)}
        placeholder="اكتب وصف المهمة هنا..."
      />

     
      <button type="submit">إضافة</button>
    </form>
  );
}

export default InputForm;