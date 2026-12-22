import React, { useState } from "react";
interface InputTaskProps {
    onAdd: (task: {name: string}) => void;
}
function InputForm({onAdd}: InputTaskProps ) {
   const [name, setName] = useState<string>("");
function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onAdd({name});
    setName("");
}
    return(
        <div>
            <form onSubmit={handleSubmit}>
        <input 
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="add name to th task..."
        />
        <button type="submit"> add</button>
            </form>
        </div>
    )
}
export default InputForm;