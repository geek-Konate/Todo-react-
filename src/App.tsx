

 
import { Construction, Type } from "lucide-react";
import { useEffect, useState } from "react";
import TodoItem from "./todoItems";

type Priority = "Urgente" | "Moyenne" | "Basse"
type Todo = {
  id : number;
  text : string;
  priority : Priority;
}

function App() {
  const [input , setInput] = useState<string>("")
  const [priority , setPriority] = useState<Priority>("Moyenne")
  const [filter , setFilter] = useState<Priority |"Tous">("Tous")
  const savedTodo = localStorage.getItem("todos")
  const initializedTodo = savedTodo ? JSON.parse(savedTodo) : []

  const [todos , setTodos] = useState<Todo[]>(initializedTodo)
  useEffect(()=>{

    localStorage.setItem("todos" , JSON.stringify(todos))
  } , [todos])

  function addTodo(){
  if (input.trim()==""){
    return
    } 
    const newTodo : Todo ={
      id : Date.now(),
      text : input.trim(),
      priority : priority,
    }


    const newsTodos = [newTodo , ...todos]
    setTodos(newsTodos)
    setInput("")
    setPriority("Moyenne")
    console.log(newsTodos)
  }

  function onDelete(id:number){
    const newTodo = todos.filter((todo) => todo.id !== id)
    setTodos (newTodo)
  }

  let filteredTodo :Todo[] = []
  if (filter === "Tous"){
    filteredTodo = todos
  } else {filteredTodo = todos.filter((todo)=>todo.priority === filter)}

  const urgentCount = todos.filter((t)=>t.priority=== "Urgente").length
  const medCount = todos.filter((t)=>t.priority=== "Moyenne").length
  const lowCount = todos.filter((t)=>t.priority=== "Basse").length
  const totalCount = todos.length

  const  [SelectedTodos , setSelectedTodos] = useState<Set<number>>(new Set())

  function toogleTodo(id:number){
    const newSelect = new Set(SelectedTodos)
    if(newSelect.has(id)){
      newSelect.delete(id)
    } else{
      newSelect.add(id)
    } setSelectedTodos(newSelect)
  }
  function finishSelected(){
    const newsTodos = todos.filter((todo)=>{
      if (SelectedTodos.has(todo.id)){
        return false
      } else {
        return true
      }
    });
    setTodos(newsTodos)
    setSelectedTodos(new Set())
  }
  
  return (
    
      <div className="flex justify-center ">
        <div className="w-2/3 flex flex-col gap-4 my-50 bg-base-300 p-5 rounded-2xl">
          <div className="flex gap-4">
           <input
            type="text"
             placeholder="Ajouter une tâche" 
             
             className="input w-full" 
             value={input}
              onChange={(e)=> setInput(e.target.value)}/>

           <select className="select w-full" value={priority} onChange={(e)=> setPriority(e.target.value as Priority)}>

            <option value="Urgente">Urgente</option>
            <option value="Moyenne">Moyenne</option>
            <option value="Basse">Basse</option>
           </select>
           <button onClick={addTodo} className="btn btn-primary">
            Ajouter
           </button>
          </div>
          <div className="space-y-2 flex-1 h-fit">
            <div className="flex itmens-center justify-between">
                <div className="flex flex-wrap gap-4">
                <button className={`btn btn-soft ${filter === "Tous"? "btn-primary" : ""}`} onClick={()=>setFilter("Tous")}>Tous ({totalCount})</button>
                <button className={`btn btn-soft ${filter === "Urgente"? "btn-primary" : ""}`} onClick={()=>setFilter("Urgente")}>Urgente ({urgentCount})</button>
                <button className={`btn btn-soft ${filter === "Moyenne"? "btn-primary" : ""}`} onClick={()=>setFilter("Moyenne")}>Moyenne ({medCount})</button>
                <button className={`btn btn-soft ${filter === "Basse"? "btn-primary" : ""}`} onClick={()=>setFilter("Basse")}>Basse ({lowCount})</button>
            </div>
            <button className="btn btn-primary" disabled = {SelectedTodos.size==0} onClick={finishSelected}>
              Supprimer ({SelectedTodos.size})
            </button>
            </div>
            

            

            {filteredTodo.length > 0 ? (
                <ul className="divide-y divide-primary/20">
                  {filteredTodo.map((todo)=>(

                    <li>
                      <TodoItem OnDelete={() => onDelete(todo.id)} todo={todo} isSelected={SelectedTodos.has(todo.id)} ontoggleTodo={toogleTodo}/>
                    </li>
                  ))}
                </ul>
            ) : (<div className="flex justify-center items-center flex-col p-5">
              <div>
                <Construction strokeWidth={1} className="w-50 h-50 text-primary"/>
              </div>
              <p className="text-sm">Aucune Tache</p>
            </div>)}
          </div>
          
        </div>
       
      </div>
      
    
  )
}

export default App
