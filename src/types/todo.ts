 export interface TodoState {
   todos: any[];
   loading: boolean;
   error: null | string
   completed?: boolean
}

export enum TodoActionTypes {
  FETCH_TODOS = 'FETCH_TODOS',
  FETCH_TODOS_SUCCESS = 'FETCH_TODOS_SUCCESS',
  FETCH_TODOS_ERROR = 'FETCH_TODOS_ERROR'
}

interface FetchTodoAction{
  type: TodoActionTypes.FETCH_TODOS
}
interface FetchTodoActionSuccess{
  type: TodoActionTypes.FETCH_TODOS_SUCCESS
  payload : any[]
}
interface FetchTodoActionError{
  type: TodoActionTypes.FETCH_TODOS_ERROR
  payload: string
}

export type TodoAction = FetchTodoAction | FetchTodoActionError |FetchTodoActionSuccess