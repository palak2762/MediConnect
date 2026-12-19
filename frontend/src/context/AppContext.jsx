import { createContext, useEffect, useState } from "react";
import { toast } from 'react-toastify'
// import { doctors } from "../assets/assets";
import axios from 'axios'

export const AppContext = createContext()

const AppContextProvider = (props) => {

    const currencySymbol = '₹'
    const backendUrl = import.meta.env.VITE_BACKEND_URL || window.location.origin

    const [doctors, setDoctors] = useState([])
    const [token, setToken] = useState(localStorage.getItem('token') ? localStorage.getItem('token') : false)
    const [userData, setUserData] = useState(false)


    const getDoctorsData = async () => {

        try {
            const { data } = await axios.get(backendUrl + '/api/doctor/list')
            if (data.success) {
                setDoctors(data.doctors)
            } else {
                toast.error(data.message)
            }
        }
        catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    const loadUserProfileData = async () => {

        try {

            const { data } = await axios.get(
                backendUrl + '/api/user/get-profile',
                { headers: { token } }
            )

            if (data.success) {

                setUserData(data.userData)

            } else {

                if (
                    data.message === 'Session expired. Please login again.' ||
                    data.message === 'Access Denied'
                ) {
                    localStorage.removeItem('token')
                    setToken(false)
                    setUserData(false)
                }

                toast.error(data.message)
            }

        } catch (error) {

            console.log(error)
            toast.error(error.message)
        }
    }

    const value = {
        doctors,
        getDoctorsData,
        currencySymbol,
        token, setToken,
        backendUrl,
        userData, setUserData,
        loadUserProfileData
    }


    useEffect(() => {
        getDoctorsData()
    }, [])

    useEffect(() => {
        if (token) {
            loadUserProfileData()
        } else {
            setUserData(false)
        }
    }, [token])

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}

export default AppContextProvider