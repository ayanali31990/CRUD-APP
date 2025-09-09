import React, { useEffect, useState } from 'react'
import "./user.css";
import { Link } from 'react-router-dom'
import axios from 'axios';
import toast from "react-hot-toast"

const User = () => {

  const [users,setUser] = useState([]);

  useEffect(()=>{
    const fetchData = async()=>{
     const response = await axios.get("http://localhost:8000/api/getall")
     setUser(response.data);
    }
    fetchData();
  },[])

  const deleteUser = async(userId) => {
    await axios.delete(`http://localhost:8000/api/delete/${userId}`)
    .then((response)=>{
      setUser((preUser) => preUser.filter((user)=> user._id !== userId))
      toast.success(response.data.msg, {position:'top-right'})
    })
    .catch((error) =>{
      console.log(error)
    })
 }
  return (
    <div className='userTable'>
        <Link to={"/add"} className='addButton'>Add User</Link>
        <table border={1} cellPadding={10} cellSpacing={0}>
            <thead>
                <tr>
                    <th>S.No.</th>
                    <th>USer name</th>
                    <th>User</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
              {
                users.map((user,index)=>{
                  return(
                  <tr key={user._id}>
              <td>{index+1}</td>
              <td>{user.fname} {user.lname}</td>
              <td>{user.email}</td>
              <td className='actionButton'>
                <button onClick={() => deleteUser(user._id)}>Delete</button>
                <Link to={`/edit/`+user._id}>Edit</Link>
              </td>
              </tr>
                  )
                })
              }
            </tbody>
        </table>
    </div>
  )
}

export default User