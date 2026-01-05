import mysql2 from "mysql2/promise"

export async function connect() {
    try {
        const con = await mysql2.createConnection({
            host: "localhost",
            user: "root",
            password: "",
            port: 3306,
            database:"agency"
        })
        console.log('Connected to MySQL Database!');
        return con
        
        
    } catch (error) {
        console.error(error.message)
    }
}





