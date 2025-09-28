import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteTodo, editTodos, setModals } from './TodoSlice'
import "./Form.css"


function Table() {
    const todo = useSelector((state) => state.todoreducer.todo)

    const dispatch = useDispatch();

    return (
        <div className="table-container">
            <table className="custom-table">
                <thead>

                    <tr>
                        <th>FirstName</th>
                        <th>Email</th>
                        <th>PhoneNumber</th>
                        <th>Age</th>
                        <th>Date</th>
                        <th>Address</th>
                        <th>Actions</th>
                    </tr>
                </thead>


                <tbody>


                    {todo.length === 0 ? (
                        <tr><td colSpan="10" style={{ textAlign: 'center' }}>No  records found here</td></tr>) :




                        (todo.map((item, index) => (
                            <tr>
                                <td>{item.name}</td>
                                <td>{item.email}</td>
                                <td>{item.phone}</td>
                                <td>{item.age}</td>
                                <td>{item.date}</td>
                                <td>{item.address}</td>
                                <td>
                                    <button className='edit' onClick={() => { dispatch(editTodos({ item, index })); dispatch(setModals(true)) }}>Edit</button>
                                    <button className='delete' onClick={() => dispatch(deleteTodo(index))}>Delete</button>
                                </td>
                            </tr>
                        ))

                        )}
                </tbody>
            </table>
        </div>
    )
}

export default Table