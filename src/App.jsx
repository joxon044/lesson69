import axios from 'axios'
import React, { useState } from 'react'

const App = () => {
    const [form, setForm] = useState({ firstname: "", lastname: "", message: "" })
    const token = "8728262842:AAGWmiBTwsjFwO0Mdz2Zuel2DnsuZPjfy-4"
    const id = 8286008547
    const url = `https://api.telegram.org/bot${token}/sendMessage`
    const handLeChange = (e) => {
        const { name, value } = e.target
        setForm({ ...form, [name]: value })
    }
    const resetForm = () => {
        setForm({
            firsname: "",
            lastname: "",
            message: ""
        });
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(form);
        axios.post(url, {
            chat_id: id,
            text: `${form.firstname} \n${form.lastname} \n${form.message}`
        }).then(res => {
            
            resetForm()
        }).catch(err => {
            toast.warn("Ma'lumotlarni to'ldiring", {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Bounce,
            });

        })
    }
    return (
        <div className='flex items-center justify-center h-screen'>
            <form action="#" className=' shadow max-w-100 w-full p-6 rounded-[5px]'>
                <div className='flex flex-col gap-3 mb-4'>
                    <label htmlFor="">Firstname</label>
                    <input onChange={handLeChange} name='firstname' value={form.firstname} className='outline-green-400 border border-blue-600 rounded-[5px] py-2 px-3 ' type="text" placeholder='Enter your firstname' />
                </div>
                <div className='flex flex-col gap-3 mb-4'>
                    <label htmlFor="">Lastname</label>
                    <input onChange={handLeChange} name='lastname' value={form.lastname} className='outline-green-400 border border-blue-600 rounded-[5px] py-2 px-3' type="text" placeholder='Enter your lastname' />
                </div>
                <div className='flex flex-col gap-3 mb-4'>
                    <label htmlFor="">Message</label>
                    <textarea onChange={handLeChange} name="message" value={form.message} placeholder='Enter your message' className='outline-green-400 border border-blue-600 rounded-[5px] py-2 px-3' id=""></textarea>
                </div>
                <button onClick={handleSubmit} className='bg-blue-7g00 text-white py-1.75 px-3 cursor-pointer w-25 text-center rounded-[5px]'>Submit</button>

            </form>
        </div>
    )
}

export default App