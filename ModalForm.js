import React from 'react'
import { Button, Modal, ModalBody, ModalHeader, ModalFooter } from 'reactstrap'
import { useSelector, useDispatch } from "react-redux"
import { setModals } from "./TodoSlice"


function ModalForm({ name, email, phone, age, address, date, setName, setAge, setPhone, setEmail, setAddress, setDate, onClick }) {

    const { modals } = useSelector((state) => state.todoreducer)
    const dispatch = useDispatch();



    return (
        <div>
            <Button onClick={() => dispatch(setModals())}>
                Click Me More
            </Button>
            <Modal isOpen={modals} toggle={() => dispatch(setModals())}>
                <ModalHeader >Modal title</ModalHeader>
                <ModalBody>
                    <input type="text" placeholder="enter yourname" value={name} onChange={setName} />
                    <input type="email" placeholder="enter your email" value={email} onChange={setEmail} />
                    <input type="tel" placeholder="enter your number" value={phone} onChange={setPhone} />
                    <input type="number" placeholder="enter your age" value={age} onChange={setAge} />
                    <input type="date" placeholder="enter your date" value={date} onChange={setDate} />
                    <input type="text" placeholder="enter your address" value={address} onChange={setAddress} />
                </ModalBody>
                <ModalFooter>
                    <Button color="primary" onClick={onClick}  >
                        Save
                    </Button>
                    <Button color="secondary" >
                        Cancel
                    </Button>
                </ModalFooter>
            </Modal>
        </div>
    );
}


export default ModalForm