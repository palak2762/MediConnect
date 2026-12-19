import doctorModel from "../models/doctorModel.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import appointmentModel from "../models/appointmentModel.js";

const changeAvailability = async (req, res) => {
    try {
        const { docId } = req.body;

        const docData = await doctorModel.findById(docId);

        if (!docData) {
            return res.json({
                success: false,
                message: "Doctor not found"
            });
        }

        await doctorModel.findByIdAndUpdate(docId, {
            available: !docData.available
        });

        res.json({
            success: true,
            message: "Availability Changed"
        });

    } catch (error) {
        console.log(error);

        res.json({
            success: false,
            message: error.message
        });
    }
}

const doctorList = async (req,res) =>{
    try {

        const doctors = await doctorModel.find({}).select(['-password','-email'])

        res.json({success:true,doctors})

    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
    }
}

// API for doctor login

const loginDoctor = async (req,res) =>{

    try {
        
        const {email, password} = req.body
        const doctor = await doctorModel.findOne({email})

        if (!doctor) {
            return res.json({success:false, message:'Invalid credentials'})
        }

        const isMatch = await bcrypt.compare(password, doctor.password)

        if (isMatch) {
            
           const token = jwt.sign(
    { id: doctor._id, role: 'doctor' },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
)

            res.json({success:true, token})
        }else{
            res.json({success:false, message:'Invalid credentials'})
        
        }

    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
 
    }
}

//  API to get doctor appointments for doctor panel

const appointmentsDoctor = async (req,res) =>{
    try{

        const  { docId } = req.body
        const appointments = await appointmentModel.find({ docId })
         res.json({success: true, appointments})

    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
 
    }
}

// API to mark appointment completed for doctor panel

const appointmentComplete = async (req, res) => {

    try {

        const { docId, appointmentId } = req.body

        const appointmentData = await appointmentModel.findById(appointmentId)

        // Check appointment ownership
        if (!appointmentData || appointmentData.docId !== docId) {
            return res.json({
                success: false,
                message: "Appointment not found or unauthorized"
            })
        }

        // Check cancelled appointment
        if (appointmentData.cancelled) {
            return res.json({
                success: false,
                message: "Cancelled appointment cannot be Completed"
            })
        }

        // Check already completed appointment
        if (appointmentData.isCompleted) {
            return res.json({
                success: false,
                message: "Appointment already Completed"
            })
        }

        // Convert appointment date
        const [day, month, year] = appointmentData.slotDate
            .split('_')
            .map(Number)

        // Convert appointment time
        const [time, period] = appointmentData.slotTime.split(' ')
        let [hours, minutes] = time.split(':').map(Number)

        if (period === 'PM' && hours !== 12) {
            hours += 12
        }

        if (period === 'AM' && hours === 12) {
            hours = 0
        }

        const appointmentDateTime = new Date(
            year, month - 1, day, hours, minutes
        )

        // Prevent future appointment completion
        if (appointmentDateTime > new Date()) {
            return res.json({
                success: false,
                message: "Cannot complete an appointment before its scheduled time"
            })
        }

        await appointmentModel.findByIdAndUpdate(
            appointmentId,
            { isCompleted: true }
        )

        res.json({
            success: true,
            message: "Appointment Completed"
        })

    } catch (error) {

        console.log(error)

        res.json({
            success: false,
            message: error.message
        })
    }
}
// API to cancel appointment for doctor panel

const appointmentCancel = async (req, res) => {

    try {

        const { docId, appointmentId } = req.body

        const appointmentData = await appointmentModel.findById(appointmentId)

        // Verify appointment ownership
        if (!appointmentData || appointmentData.docId !== docId) {
            return res.json({
                success: false,
                message: 'Appointment not found or unauthorized'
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
                docId,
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

        // Release the booked slot
        const { slotDate, slotTime } = cancelledAppointment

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

// API to get dashboard data for doctor panel
const doctorDashboard = async (req,res) =>{
    try {

        const {docId} = req.body
        const appointments = await appointmentModel.find({docId})

        let earnings = 0

        appointments.map((item)=>{
           if (item.isCompleted || item.payment) {
            earnings += item.amount
           }
        })

        let patients = []

        appointments.map((item)=>{
            if (!patients.includes(item.userId)) {
                patients.push(item.userId)
            }
        })

        const dashData = {
            earnings,
            appointments: appointments.length,
            patients: patients.length,
            latestAppointments: appointments.reverse().slice(0,5)
        }
        

        res.json({success:true, dashData})
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to get doctor profile for Doctor Panel

const doctorProfile = async (req,res) =>{
    try {

        const {docId} = req.body
        const profileData= await doctorModel.findById(docId).select('-password')

        res.json({success:true,profileData})
        
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to update doctor profile data
const updateDoctorProfile = async(req,res) =>{
    try {

        const {docId, fees, address, available} = req.body

        await doctorModel.findByIdAndUpdate(docId, {fees, address, available})

        res.json({success:true, message:'Profile Updated'})
        
    } catch (error) {
          console.log(error)
        res.json({ success: false, message: error.message })
    }
}

export { 
    changeAvailability, 
    doctorList, 
    loginDoctor, 
    appointmentsDoctor, 
    appointmentComplete, 
    appointmentCancel, 
    doctorDashboard, 
    doctorProfile, 
    updateDoctorProfile 
};