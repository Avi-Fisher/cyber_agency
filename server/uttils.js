import { connectSupabase } from "../db/supabase.js"
import { hashDcryption } from "./encrypt.js"

const supabase = await connectSupabase()


export async function middelware(req, res, next) {

    try {

        if (!req.body) {
            res.send({ msg: "body us empty" })
        }

        const { name, password } = req.body
        const { data, error } = await supabase.from("users").select().eq("name", name)

        if (await hashDcryption(password, data[0].password_hash)) {
            return next()
        }

        return res.status(400).send({ msg: "Unauthorized" })

    } catch (error) {
        console.error(error.message)
    }
}