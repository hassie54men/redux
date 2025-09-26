import * as React from "react";
import {useTypedSelector} from "../hooks/UseTypedSelector.ts";
import {useEffect} from "react";
import {useDispatch} from "react-redux";
import {fetchUsers} from "../store/action-creators/user.ts";
import type {AppDispatch} from "../store";

const UserList: React.FC = () => {
  const {users, loading, error} = useTypedSelector(state => state.user)
  const dispatch = useDispatch<AppDispatch>()
  useEffect(() => {
    dispatch(fetchUsers())
  }, []);

  if(loading){
    return <h1>идет загрузка...</h1>
  }
  if(error){
    {error}
  }

  return (
     <div>
       {users.map(user => (
          <div>{user.name}</div>
       ))}
     </div>
  );
};

export default UserList;