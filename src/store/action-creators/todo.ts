import type {Dispatch} from "redux";
import {type TodoAction, TodoActionTypes} from "../../types/todo.ts";
import axios from "axios";

export const fetchTodos = (limit: number) => {
  return async (dispatch : Dispatch<TodoAction>) => {
    try {
      dispatch({type: TodoActionTypes.FETCH_TODOS})
      const res = await axios.get('https://jsonplaceholder.typicode.com/todos', {
        params: {
      _limit: limit
        }
      })
      dispatch({type: TodoActionTypes.FETCH_TODOS_SUCCESS, payload: res.data})
    }
    catch (e){
      dispatch({type: TodoActionTypes.FETCH_TODOS_ERROR, payload: 'произошла ошибка'})
    }
  }
}