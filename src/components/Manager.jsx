import React, { useState, useRef, useEffect } from 'react';
import eyeIcon from '../assets/eye.png';
import eyeoffIcon from '../assets/noeye.png';
import { v4 as uuidv4 } from "uuid";
import add from '../assets/add.png';
import edit from '../assets/edit.png';
import deleteicon from '../assets/delete.png';

const Manager = () => {
    const urlref = useRef();
    const usernameref = useRef();
    const passwordref = useRef();
    const [showEye, setshowEye] = useState(true);
    const [type, settype] = useState(true);
    
   
    const [form, setform] = useState(() => {
        const stored = localStorage.getItem("form");
        return stored ? JSON.parse(stored).map(item => ({ ...item, show: item.show || false })) : [];
    });
    
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        localStorage.setItem("form", JSON.stringify(form));
    }, [form]);

    const toggleEye = () => {
        setshowEye(prev => !prev);
        settype(prev => !prev);
    }

    const toggpasseye = (id) => {
        setform(form.map(f =>
            f.id === id ? { ...f, show: !f.show } : f
        ));
    };

    const handleSubmit = () => {
        const newData = {
            id: editingId || uuidv4(),
            url: urlref.current.value,
            username: usernameref.current.value,
            password: passwordref.current.value,
            show: false,
        };

        if (newData.username.length > 3 || newData.password.length > 3 || newData.url.length !== 0) {
            if (editingId) {
                setform(form.map(f => f.id === editingId ? newData : f));
                setEditingId(null);
            } else {
                setform([...form, newData]);
            }

            urlref.current.value = "";
            usernameref.current.value = "";
            passwordref.current.value = "";
        }
    };

    const handleEdit = (id) => {
        const item = form.find(f => f.id === id);
        urlref.current.value = item.url;
        usernameref.current.value = item.username;
        passwordref.current.value = item.password;
        setEditingId(id);
    }

    const handleDelete = (id) => {
        setform(form.filter((item) => item.id !== id));
    }

    return (
        <div className='h-[80vh]'>
            <div className=" h-full w-full  bg-[#d5cee4] " >

                {/* hero section */}
                <div>
                    <h1 className=' text-green-600 text-2xl font-bold w-full flex justify-center py-3'>Password<div className='text-black'>-Manager</div></h1>
                </div>

                {/* inputs section */}
                <div className='w-full flex flex-col items-center gap-4'>
                    <div className='flex gap-2'>
                        Url:
                        <input ref={urlref} className='rounded-2xl px-2 border-2 w-[50vw]' type="text" />
                    </div>
                    <div className='flex gap-4 flex-col md:flex-row'>
                        <div className='flex gap-2'>
                            Username:
                            <input ref={usernameref} className='rounded-2xl px-2 border-2 w-[30vw] md:w-[30vw]' type="text" />
                        </div>

                        <div className='flex relative gap-2'>
                            Password:
                            <input ref={passwordref} className='rounded-2xl px-2 border-2 w-full md:w-auto' type={type ? "password" : "text"} />
                            <div className='absolute right-1 hover:cursor-pointer'>
                                <img onClick={toggleEye} src={showEye ? eyeIcon : eyeoffIcon} alt="" />
                            </div>
                        </div>
                    </div>

                    <button className='flex bg-green-500 gap-2 p-1 px-3 mb-2 rounded-2xl hover:cursor-pointer' onClick={handleSubmit}>Add Password <img className='h-[20px]' src={add} alt="" /></button>

                </div>

                {/*display section */}
                <div className='bg-red-300 h-'>
                    <div className="relative overflow-x-auto max-h-[53vh] sm:rounded-lg shadow-md">

                        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 table-fixed">
                            <colgroup>
                                <col className="w-1/4" />
                                <col className="w-1/4" />
                                <col className="w-1/4" />
                                <col className="w-1/4" />
                            </colgroup>
                            <thead className="text-xs text-gray-700 uppercase bg-[#a491c1]">
                                <tr>
                                    <th scope="col" className="px-6 py-3">
                                        Url
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Username
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Password
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Action
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {form.length === 0 ? (
                                    <tr className="odd:bg-[#d6cae4] odd:dark:[#d6cae4] even:[#d6cae4] even:dark:bg-[#d6cae4] border-b dark:border-gray-700 border-gray-200">
                                        <td colSpan="4" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-gray-900 text-center">
                                            No passwords added yet.
                                        </td>
                                    </tr>
                                ) : (
                                    form.map((item) => (
                                        <tr key={item.id} className="odd:bg-[#d6cae4] odd:dark:bg-[#d6cae4]even:bg-[#b6a7ce] even:dark:bg-[#b6a7ce] border-b dark:border-gray-700 border-gray-200 text-gray-900">
                                            <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-gray-900">
                                                {item.url}
                                            </th>
                                            <td className="px-6 py-4">
                                                {item.username}
                                            </td>
                                            <td>
                                                <div className="px-6 py-4 flex items-center gap-2">
                                                    <input
                                                        type={item.show ? "text" : "password"}
                                                        value={item.password}
                                                        readOnly
                                                        className="bg-transparent border-none focus:outline-none w-[100px]"
                                                    />
                                                    <div
                                                        onClick={() => toggpasseye(item.id)}
                                                        className="hover:cursor-pointer"
                                                    >
                                                        <img src={item.show ? eyeoffIcon : eyeIcon} alt="" />
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="flex gap-4 px-6 py-4">
                                                <button onClick={() => handleEdit(item.id)} className='hover:cursor-pointer'><img className='h-[30px]' src={edit} alt="" /></button>
                                                <button onClick={() => handleDelete(item.id)} className='hover:cursor-pointer'><img className='h-[30px]' src={deleteicon} alt="" /></button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>

        </div>
    );
}

export default Manager;