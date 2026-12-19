import validator from 'validator'
import bcrypt from 'bcrypt'
import userModel from '../models/userModel.js'
import jwt from 'jsonwebtoken'
import {v2 as cloudinary} from 'cloudinary'
import doctorModel from '../models/doctorModel.js'
import appointmentModel from '../models/appointmentModel.js'
// import razorpay from 'razorpay'

// API to register user

const registerUser = async (req, res) => {

    try {

        const { name, email, password } = req.body

        if (!name || !password || !email) {
            return res.json({ success: false, message: "Missing Details" })

        }
        //validating email format

        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "enter a valid email" })
        }

        //validating a strong password
        if (password.length < 8) {
            return res.json({ success: false, message: "enter a strong password" })
        }

        const existingUser = await userModel.findOne({ email })

if (existingUser) {
    return res.json({
        success: false,
        message: 'An account with this email already exists. Please login.'
    })
}

        //hashing user password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const userData = {
            name,
            email,
            password: hashedPassword
        }

        const newUser = new userModel(userData)
        const user = await newUser.save()

       const token = jwt.sign(
    { id: newUser._id, role: 'patient' },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
)

        res.json({ success: true, token })

    } catch (error) {
        if (error.code === 11000) {
    return res.json({
        success: false,
        message: 'An account with this email already exists. Please login.'
    })
}
        console.log(error)
        res.json({ success: false, message: error.message })

    }
}

// API for user login 
const loginUser = async (req, res) => {

    try {

        const { email, password } = req.body
        const user = await userModel.findOne({ email })

        if (!user) {
            return res.json({ success: false, message: 'User does not exist' })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (isMatch) {
           const token = jwt.sign(
    { id: user._id, role: 'patient' },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
)
            res.json({ success: true, token })
        }
        else {
            res.json({ success: false, message: "Invalid credentials" })
        }

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to get user profile datat

const getProfile = async (req, res) => {

    try {

        const { userId } = req.body
        const userData = await userModel.findById(userId).select('-password')

        res.json({ success: true, userData })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

//API to update user Profile

const updateProfile = async (req, res) => {
    try {

        const { userId, name, phone, address, dob, gender } = req.body
        const imageFile = req.file

        if (!name || !phone || !dob || !gender) {
            return res.json({ success: false, message: "Data Missing" })
        }

        await userModel.findByIdAndUpdate(userId, { name, phone, address: JSON.parse(address), dob, gender })

        if (imageFile) {
            // upload image to cloudinary

            const  imageUpload= await cloudinary.uploader.upload(imageFile.path,{resource_type:'image'})
            const imageURL = imageUpload.secure_url

            await userModel.findByIdAndUpdate(userId,{image:imageURL})
        }

        res.json({success:true, message:"Profile Updated"})


    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to book appointment

const bookAppointment = async (req, res) => {

    try {

        const { userId, docId, slotDate, slotTime } = req.body

        // Validate required details
        if (!userId || !docId || !slotDate || !slotTime) {
            return res.json({
                success: false,
                message: 'Please select an appointment slot'
            })
        }

        // Validate date and time format
        if (
            !/^\d{1,2}_\d{1,2}_\d{4}$/.test(slotDate) ||
            !/^\d{1,2}:\d{2}(?:\s?[AP]M)?$/i.test(slotTime)
        ) {
            return res.json({
                success: false,
                message: 'Invalid appointment date or time'
            })
        }

        const [day, month, year] = slotDate.split('_').map(Number)

        const normalizedTime = slotTime.toUpperCase()
        const period = normalizedTime.match(/[AP]M$/)?.[0]
        let [hours, minutes] = normalizedTime
            .replace(/\s?[AP]M$/, '')
            .split(':')
            .map(Number)

        if (period && (hours < 1 || hours > 12)) {
            return res.json({
                success: false,
                message: 'Invalid appointment time'
            })
        }

        if (period === 'PM' && hours !== 12) {
            hours += 12
        }

        if (period === 'AM' && hours === 12) {
            hours = 0
        }

        const appointmentDateTime = new Date(
            year, month - 1, day, hours, minutes, 0, 0
        )

        // Validate calendar date and clinic hours
        if (
            appointmentDateTime.getDate() !== day ||
            appointmentDateTime.getMonth() !== month - 1 ||
            appointmentDateTime.getFullYear() !== year ||
            hours < 10 ||
            hours >= 21 ||
            ![0, 30].includes(minutes)
        ) {
            return res.json({
                success: false,
                message: 'Invalid appointment slot'
            })
        }

        // Prevent past bookings
        if (appointmentDateTime <= new Date()) {
            return res.json({
                success: false,
                message: 'Cannot book a past appointment'
            })
        }

        const userData = await userModel
            .findById(userId)
            .select('-password')

        if (!userData) {
            return res.json({
                success: false,
                message: 'User not found'
            })
        }

        const slotPath = `slots_booked.${slotDate}`

        // Reserve slot atomically
        const docData = await doctorModel.findOneAndUpdate(
            {
                _id: docId,
                available: true,
                [slotPath]: { $ne: slotTime }
            },
            {
                $addToSet: {
                    [slotPath]: slotTime
                }
            },
            {
                returnDocument: 'after'
            }
        ).select('-password -email')

        if (!docData) {
            return res.json({
                success: false,
                message: 'Doctor or selected slot is not available'
            })
        }

        try {

            const doctorSnapshot = docData.toObject()
            delete doctorSnapshot.slots_booked

            const appointmentData = {
                userId,
                docId,
                userData,
                docData: doctorSnapshot,
                amount: docData.fees,
                slotTime,
                slotDate,
                date: Date.now()
            }

            const newAppointment = new appointmentModel(
                appointmentData
            )

            await newAppointment.save()

        } catch (error) {

            // Release reserved slot if appointment saving fails
            await doctorModel.findByIdAndUpdate(docId, {
                $pull: {
                    [slotPath]: slotTime
                }
            })

            throw error
        }

        res.json({
            success: true,
            message: 'Appointment Booked'
        })

    } catch (error) {

        console.log(error)

        res.json({
            success: false,
            message: error.message
        })
    }
}

// API to get user appointments for frontend my-appointments page
const listAppointments = async (req, res) => {
    try {
        const { userId }= req.body

        const appointments = await appointmentModel.find({ userId })

        res.json({ success: true, appointments })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to cancel appointment

const cancelAppointment = async (req, res) => {

    try {

        const { userId, appointmentId } = req.body

        const appointmentData = await appointmentModel.findById(appointmentId)

        // Verify appointment ownership
        if (!appointmentData || appointmentData.userId !== userId) {
            return res.json({
                success: false,
                message: 'Unauthorized action'
            })
        }

        // Prevent cancellation of completed appointments
        if (appointmentData.isCompleted) {
            return res.json({
                success: false,
                message: 'Completed appointment cannot be cancelled'
            })
        }

        // Cancel appointment only once
        const cancelledAppointment = await appointmentModel.findOneAndUpdate(
            {
                _id: appointmentId,
                userId,
                cancelled: false,
                isCompleted: false
            },
            {
                cancelled: true
            },
            {
                returnDocument: 'after'
            }
        )

        if (!cancelledAppointment) {
            return res.json({
                success: false,
                message: 'Appointment already cancelled or completed'
            })
        }

        // Release booked slot
        const { docId, slotDate, slotTime } = cancelledAppointment

        await doctorModel.findByIdAndUpdate(docId, {
            $pull: {
                [`slots_booked.${slotDate}`]: slotTime
            }
        })

        res.json({
            success: true,
            message: 'Appointment Cancelled'
        })

    } catch (error) {

        console.log(error)

        res.json({
            success: false,
            message: error.message
        })
    }
}



// API to make payment of appointment using razorpay



export { registerUser, loginUser, getProfile, updateProfile, bookAppointment, listAppointments, cancelAppointment }