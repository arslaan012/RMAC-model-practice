const pool = require('../config/dbConfig')

const deletee = async( email ) => {
    try{
        
        const query = `
        DELETE from userregistry where uemail = $1;
        `

        const result = await pool.query(query, [email])

        if(result.rowCount == 0)return { error: "User does not exists"}

        return { message: "Data updated successfully", data: result.rows[0]}
    }
    catch(err){
        console.error("Error Deleting User:", err.message);
        return { error: "Failed to delete the user", details: err.message };
    }
}


module.exports = { deletee }