const authorize = (...roles) => {
    return (req, res, next) => {
        if(!req.user)return res.status(404).json({msg: 'Token not found'})
        
        if(!roles.includes(req.user.role))return res.status(403).json({msg: "Not authrized for this"})
        
        next();
    }
}


module.exports = { authorize }