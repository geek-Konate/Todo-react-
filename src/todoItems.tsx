import { Trash } from "lucide-react";

type Priority = "Urgente" | "Moyenne" | "Basse"
type Todo = {
  id : number;
  text : string;
  priority : Priority;
}

type Props = {todo : Todo , OnDelete :()=>void , isSelected : boolean , ontoggleTodo :(id:number)=>void}
    


const TodoItem = ({ todo , OnDelete ,isSelected , ontoggleTodo} : Props) => {
  return (
    <li className="p-3">

        <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
                <input type="checkbox"  className="checkbox checkbox-primary checkbox-sm" checked={isSelected} onChange={() => ontoggleTodo(todo.id)}/>
                <span className="text-md font-bold">
                    {todo.text}
                </span>
                <span className= {`badge badge-sm badge-soft  
                    ${todo.priority === "Urgente" ? "badge-error" :todo.priority==="Moyenne" ? "badge-warning" :"badge-success"}
                    `}>
                    {todo.priority}
                </span>
            </div>
            <button onClick={OnDelete} className="btn btn-error btn-soft">
                <Trash className="w-5 h-5"></Trash>
            </button>
        </div>
    </li>
  )
}

export default TodoItem