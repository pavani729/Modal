import React from 'react'
import "./Form.css"
import { useDispatch, useSelector } from 'react-redux'
import ModalForm from './ModalForm'

import { setName, setAge, setPhone, setEmail, setDate, setTodo, setAddress, setEditIndex, setModals } from "./TodoSlice"

function FormInput() {
    const { name, email, phone, age, date, drop, check, radio, todo, address, editindexs } = useSelector((state) => state.todoreducer)
    const dispatch = useDispatch()


    function handleSave() {
        const newItem = {
            name, email, phone, age, date, address
        }


        if (
            !name ||
            !email ||
            !phone ||
            !age ||
            !date ||
            !address
        ) {
            return alert("fill all fields babe 🤪");
        }
        dispatch(setTodo(newItem))
        dispatch(setModals(false));




    }


    return (



        <ModalForm
            name={name}
            email={email}
            phone={phone}
            age={age}
            date={date}
            address={address}
            setName={(e) => dispatch(setName(e.target.value))}
            setEmail={(e) => dispatch(setEmail(e.target.value))}
            setPhone={(e) => dispatch(setPhone(e.target.value))}
            setAge={(e) => dispatch(setAge(e.target.value))}
            setDate={(e) => dispatch(setDate(e.target.value))}
            setAddress={(e) => dispatch(setAddress(e.target.value))}

            onClick={handleSave}

        />





    )
}

export default FormInput