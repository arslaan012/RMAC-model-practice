const pool = require('../config/dbConfig')

const update = async(args) => {
    try{
        const {email, name} = args

        const query = `
            UPDATE userregistry SET uname = $2
            WHERE uemail = $1
            RETURNING uemail, uname;
        `

        const values = [email, name]

        const result = await pool.query(query, values)

        if(result.rowCount == 0)return { error: "User does not exists"}

        return { message: "Data updated successfully", data: result.rows[0]}

    }
    catch(err){
        console.error("Error updating object:", err.message);
        return { error: "Failed to update the object", details: err.message };
    }
}

module.exports = { update }