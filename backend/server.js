import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import adminRouter from './routes/adminRoute.js'
import doctorRouter from './routes/doctorRoute.js'
import userRouter from './routes/userRoute.js'

// App configuration
const app = express()
const port = process.env.PORT || 4000

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Middlewares
app.use(express.json())
app.use(cors())

// API endpoints
app.use('/api/admin', adminRouter)
app.use('/api/doctor', doctorRouter)
app.use('/api/user', userRouter)

// API health check
app.get('/api/health', (req, res) => {
    res.send('MediConnect API Working')
})

// Handle unknown API routes
app.use('/api', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'API route not found'
    })
})

// Frontend build paths
const frontendPath = path.join(__dirname, '../frontend/dist')
const adminPath = path.join(__dirname, '../admin/dist')

// Admin and Doctor Panel
app.use('/management', express.static(adminPath))

app.get(/^\/management(?:\/.*)?$/, (req, res) => {
    res.sendFile(path.join(adminPath, 'index.html'))
})

// Patient Panel
app.use(express.static(frontendPath))

app.get(/.*/, (req, res) => {
    res.sendFile(path.join(frontendPath, 'index.html'))
})

// Start server
const startServer = async () => {
    try {
        await connectDB()
        connectCloudinary()

        app.listen(port, () => {
            console.log('Server started on port', port)
        })
    } catch (error) {
        console.error('Server startup failed:', error.message)
        process.exit(1)
    }
}

startServer()