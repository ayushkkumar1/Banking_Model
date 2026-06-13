const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")
const emailService = require("../services/email.service")
const tokenBlackListModel = require("../models/blackList.model")

/**
* - user register controller
* - POST /api/auth/register
*/
async function userRegisterController(req, res) {
    try {
        const { email, password, name } = req.body

        // Validate required fields
        if (!email || !password || !name) {
            return res.status(422).json({
                message: "Email, password, and name are required.",
                status: "failed"
            })
        }

        const isExists = await userModel.findOne({
            email: email
        })

        if (isExists) {
            return res.status(422).json({
                message: "User already exists with email.",
                status: "failed"
            })
        }

        const user = await userModel.create({
            email, password, name
        })

        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "3d" })

        res.cookie("token", token)

        res.status(201).json({
            user: {
                _id: user._id,
                email: user.email,
                name: user.name
            },
            token
        })

        await emailService.sendRegistrationEmail(user.email, user.name)
    } catch (error) {
        console.error("Registration error:", error)
        
        // Handle Mongoose validation errors
        if (error.name === "ValidationError") {
            const messages = Object.values(error.errors).map(err => err.message)
            return res.status(422).json({
                message: messages.join(", "),
                status: "failed"
            })
        }

        // Handle duplicate key error
        if (error.code === 11000) {
            const field = Object.keys(error.keyPattern)[0]
            return res.status(422).json({
                message: `${field} already exists.`,
                status: "failed"
            })
        }

        res.status(500).json({
            message: "Registration failed. Please try again.",
            status: "failed"
        })
    }
}

/**
 * - User Login Controller
 * - POST /api/auth/login
  */
async function userLoginController(req, res) {
    try {
        const { email, password } = req.body

        // Validate required fields
        if (!email || !password) {
            return res.status(422).json({
                message: "Email and password are required.",
                status: "failed"
            })
        }

        const user = await userModel.findOne({ email }).select("+password")

        if (!user) {
            return res.status(401).json({
                message: "Email or password is INVALID"
            })
        }

        const isValidPassword = await user.comparePassword(password)

        if (!isValidPassword) {
            return res.status(401).json({
                message: "Email or password is INVALID"
            })
        }

        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "3d" })

        res.cookie("token", token)

        res.status(200).json({
            user: {
                _id: user._id,
                email: user.email,
                name: user.name
            },
            token
        })
    } catch (error) {
        console.error("Login error:", error)
        res.status(500).json({
            message: "Login failed. Please try again.",
            status: "failed"
        })
    }
}


/**
 * - User Logout Controller
 * - POST /api/auth/logout
  */
async function userLogoutController(req, res) {
    try {
        const token = req.cookies.token || req.headers.authorization?.split(" ")[ 1 ]

        if (!token) {
            return res.status(200).json({
                message: "User logged out successfully"
            })
        }

        await tokenBlackListModel.create({
            token: token
        })

        res.clearCookie("token")

        res.status(200).json({
            message: "User logged out successfully"
        })
    } catch (error) {
        console.error("Logout error:", error)
        res.status(500).json({
            message: "Logout failed. Please try again.",
            status: "failed"
        })
    }
}


module.exports = {
    userRegisterController,
    userLoginController,
    userLogoutController
}