import React, {useEffect} from 'react';
import {useTypedSelector} from "../hooks/UseTypedSelector.ts";
import {useDispatch} from "react-redux";
import type {AppDispatch} from "../store";
import {fetchTodos} from "../store/action-creators/todo.ts";


const TodoList: React.FC = () => {
  const {todos, loading, error} = useTypedSelector(state => state.todo)
  const dispatch = useDispatch<AppDispatch>()
  useEffect(() => {
    dispatch(fetchTodos(10))
  }, []);
  if (loading){
    return <p>ожидание загрузки...</p>
  }
  if (error){
    alert(error)
  }
  return (
     <div>
       {todos.map(todo => (
          <div style={{display: 'flex', flexDirection: "column", alignItems: 'center',}}>
            <input type="checkbox" checked={todo.completed} />
            <p>{todo.id}</p>
            <p>{todo.title}</p>
          </div>
       ))}
     </div>
  );
};

export default TodoList