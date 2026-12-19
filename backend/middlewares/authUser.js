import jwt from 'jsonwebtoken'

//User authentication middleware
const authUser = async (req, res, next) => {
  try {
    const { token } = req.headers
    if (!token) {
      return res.json({ success: false, message: 'Not Authorized Login Again' })
    }
    const token_decode = jwt.verify(token, process.env.JWT_SECRET)
    if (token_decode.role !== 'patient') {
      return res.json({
        success: false,
        message: 'Access Denied'
      })
    }

    req.body = req.body || {}
    req.body.userId = token_decode.id

    next()

  }
  catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.json({
        success: false,
        message: 'Session expired. Please login again.'
      })
    }
    console.log(error)
    res.json({ success: false, message: error.message })
  }
}

export default authUser