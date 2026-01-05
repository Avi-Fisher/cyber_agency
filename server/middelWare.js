import { connectSupabase } from "../db/supabase.js"
import { hashDcryption } from "./encrypt.js"

const supabase = await connectSupabase()


export async function middelware(req, res, next) {

    try {
        
        if (!req.body || !req.body.name || !req.body.password) {
            return res.status(400).send({ msg: "Name and password are required" })

        }

        const { name, password } = req.body

        const { data, error } = await supabase.
            from("users").
            select("password_hash").
            eq("name", name).
            single()

        if (error || !data){
            return res.status(401).send({msg: "Invalid name or password"})
        }
        
        const isPasswordMatch = await hashDcryption(password, data.password_hash)
            
        if(isPasswordMatch){ 
            return next()
        }

        return res.status(401).send({ msg: "Invalid name or password" })

    } catch (error) {
        console.error(error.message)
        res.status(500).send({msg:"Internal server error"})
    }
}