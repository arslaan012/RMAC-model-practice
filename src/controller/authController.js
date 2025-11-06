const statusCodes = require('../constants/httpStatusCodes.json')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const pool = require('../config/dbConfig')

const JWT_SECRET = process.env.JWT_SECRET || 'something'


const registerSuperUser = async(req, res) => {
    try{
        const { name, email, password } = req.body;
        
        const hash = await bcrypt.hash(password, 2)

        const result = await pool.query(
            "Insert INTO userRegistry (uName, uEmail, uPass, uRole) VALUES ($1, $2, $3, $4);",
            [name, email, hash, 'admin']
        );

        return res.status(statusCodes.CREATED.code).json({msg: "User Created"});
    }
    catch(err){
        return res.status(400).json({msg: "error", details: err.message})
    }
}

const registerUser = async(req, res) => {
    try{
        console.log(req.user)
        
        const { name, email, password } = req.body;

        const hash = await bcrypt.hash(password, 2)

        const result = await pool.query(
            "Insert INTO userRegistry (uName, uEmail, uPass, uRole) VALUES ($1, $2, $3, $4);",
            [name, email, hash, 'user']
        );

        return res.status(statusCodes.CREATED.code).json({msg: "User Created"});
    }
    catch(err){
        return res.status(400).json({msg: "error", details: err.message})
    }
}


const loginUser = async(req, res) => {
    const {email, password} = req.body;

    const result = await pool.query("SELECT * from userRegistry WHERE uEmail = $1", [email])

    if(result.rowCount == 0)return res.status(400).json({error: "User not found"})

    const user = result.rows[0];

    const check = await bcrypt.compare(password, user.upass);

    if(!check) return res.status(statusCodes.UNAUTHORIZED.code).json({message: statusCodes.UNAUTHORIZED.message, error: "Invalid password"})

    const token = jwt.sign({id: user.id, email: user.uemail, role: user.urole}, JWT_SECRET, {expiresIn: "1h"})

    return res.status(statusCodes.OK.code).json({message: statusCodes.OK.message, token})
}



module.exports = {
    registerUser,
    loginUser,
    registerSuperUser,
}