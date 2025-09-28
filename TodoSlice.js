import { createSlice } from "@reduxjs/toolkit"
import { editTodo, setEditIndex } from "../Components/CounterSlice"



const todoSlice = createSlice({
    name: 'todo',
    initialState: {
        name: '',
        email: '',
        phone: '',
        age: '',
        date: '',
        drop: '',
        check: false,
        radio: '',
        todo: [],
        address: '',
        editindexs: null,
        modals: false,

    },
    reducers: {
        setName: (state, action) => {
            state.name = action.payload
        },
        setEmail: (state, action) => {
            state.email = action.payload
        },
        setPhone: (state, action) => {
            state.phone = action.payload
        },
        setAge: (state, action) => {
            state.age = action.payload
        },
        setDate: (state, action) => {
            state.date = action.payload
        },


        // todo functionality
        setTodo: (state, action) => {
            const newItem = action.payload
            if (state.editindexs !== null) {
                state.todo[state.editindexs] = newItem;
                state.editindexs = null;

            } else {

                state.todo.push(newItem)
            }

            state.name = '';
            state.email = '';
            state.address = '';
            state.phone = '';
            state.age = '';
            state.date = '';
        },

        setAddress: (state, action) => {
            state.address = action.payload
        },
        // delete 
        deleteTodo: (state, action) => {
            state.todo = state.todo.filter((_, i) => i !== action.payload)
        },
        editTodos: (state, action) => {
            const { item, index } = action.payload
            state.name = item.name;
            state.email = item.email;
            state.phone = item.phone;
            state.age = item.age;
            state.date = item.date;
            state.drop = item.drop;
            state.check = item.check;
            state.radio = item.radio;
            state.address = item.address;
            state.editindexs = index;// index value storing

        },
        setModals: (state, action) => {
            if (typeof action.payload === "boolean") {
                state.modals = action.payload;
            } else {
                state.modals = !state.modals;
            }

        }
    }

})

export default todoSlice.reducer;
export const { setName, setEmail, setPhone, setAge, setDate, setDrop, setCheck, setRadio, setTodo, setAddress, deleteTodo, editTodos, setEditIndexs, setModals } = todoSlice.actions