const pool = require('../config/dbConfig')

const read = async( email ) => {
    try{
        const query = `SELECT * from userregistry
        WHERE uemail = $1;`

        const values = [ email ]

        const result = await pool.query(query, values)

        if(result.rowCount == 0)return { error: "User does not exists"}

        return { message: "User data found", data: result.rows[0]}
    }
    catch(err){
        console.log(err)
        return { error: "Failed to view the user", msg: err.message}
    }
}

module.exports = { read }