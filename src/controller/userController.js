const statusCodes = require('../constants/httpStatusCodes.json')

const { read } = require('../api/viewUser')
const { update } = require('../api/updateUser')
const { deletee} = require('../api/deleteUser')

const viewUser = async(req, res) => {
    console.log("View Data")
    try{
        const { email } = req.query

        // console.log(req.user)
        
        if(!email)return res.status(statusCodes.BAD_REQUEST.code).json({error: statusCodes.BAD_REQUEST.message, details: "Object is required", })
        
        const result = await read( email )

        if(result.error)return res.status(statusCodes.NOT_FOUND.code).json({error: statusCodes.NOT_FOUND.message, details: result.error})
        
        return res.status(200).json({message: result.message, data: result.data})
    }
    catch(err){
        console.log(err)
        return res.status(statusCodes.INTERNAL_SERVER_ERROR.code).json({error: statusCodes.INTERNAL_SERVER_ERROR.message, details: err.message})
    }
}

const profileUser = async(req, res) => {
    console.log("Profile Data")
    try{        
        console.log(req.user)
        
        const result = await read( req.user.email )

        if(result.error)return res.status(statusCodes.NOT_FOUND.code).json({error: statusCodes.NOT_FOUND.message, details: result.error})
        
        return res.status(200).json({message: result.message, data: result.data})
    }
    catch(err){
        console.log(err)
        return res.status(statusCodes.INTERNAL_SERVER_ERROR.code).json({error: statusCodes.INTERNAL_SERVER_ERROR.message, details: err.message})
    }
    
}


const updateUser = async(req, res) => {
    console.log("update block")
    
    try{
        const { email, name } = req.body
    
        if(!email || !name)return res.status(statusCodes.BAD_REQUEST.code).json({error: statusCodes.BAD_REQUEST.message, details: "Some data is not found", })
        
        const result = await update({email, name})
    
        if(result.error)return res.status(statusCodes.NOT_FOUND.code).json({error: statusCodes.NOT_FOUND.message, details: result.error})
    
        return res.status(statusCodes.OK.code).json({message: statusCodes.OK.message, details: "File data updated for: ", email})
    }
    catch(err){
        console.log(err)
        return res.status(statusCodes.INTERNAL_SERVER_ERROR.code).json({error: statusCodes.INTERNAL_SERVER_ERROR.message, details: err.message})
    }

}


const deleteUser = async(req, res) => {
    console.log("Delete block")

    try{
        const { email } = req.query
    
        if(!email)return res.status(statusCodes.BAD_REQUEST.code).json({error: statusCodes.BAD_REQUEST.message, details: "Object is required", })
            
        const result = await deletee( email)
    
        if(result.error)return res.status(statusCodes.NOT_FOUND.code).json({error: statusCodes.NOT_FOUND.message, details: result.error})
    
        return res.status(201).json({message: result.message, data: result.data})
    }
    catch(err){
         console.log(err)
        return res.status(statusCodes.INTERNAL_SERVER_ERROR.code).json({error: statusCodes.INTERNAL_SERVER_ERROR.message, details: err.message})
    }

}



module.exports = {
    viewUser,
    updateUser,
    deleteUser,
    profileUser,
}