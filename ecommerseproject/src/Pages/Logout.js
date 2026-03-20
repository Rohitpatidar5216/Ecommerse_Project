import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import Header1 from '../Components/Header1'

export default function Logout() {
    const navigate = useNavigate()
    const dispatch = useDispatch()

    useEffect(() => {
        const token = localStorage.getItem('token')
        if (token != null) {
            dispatch({ type: "logout" })
            localStorage.removeItem('token')
            navigate('/login')
        }
    }, [])

    return (
        <div>
            <Header1 />
        </div>
    )
}