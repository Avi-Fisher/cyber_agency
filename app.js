import express from "express"
import { hashEncryption } from "./server/encrypt.js"
import { connectSupabase } from "./db/supabase.js"
import 'dotenv/config'
import { middelware } from "./server/middelWare.js"

const app = express()
app.use(express.json())

const supabase = await connectSupabase()


app.post("/signup", async (req, res) => {

    try {
        const { name, password } = req.body

        if (!name || !password) {
            res.status(400).send({ msg: "Name and password are required" })
        }

        const hash = await hashEncryption(password)

        const { data, error } = await supabase.
            from("users").
            insert({ name: name, password_hash: hash }).
            select()

        if (error) {
            if (error.code === "23505") {
                res.status(409).send({ msg: "Username already taken" })
            }
            throw error
        }

        if (data.length > 0) {
            return res.status(201).send({
                msg: "user add to db",
                id: data[0].id })
        }

    } catch (error) {
        console.error(error.message)
        return res.status(500).send({ msg: "Internal server error" })
    }
})


app.post("/verify", middelware, (req, res) => {
    res.send({ mag: "you connect to system" })
})


app.listen(8080, () => {
    console.log("server run...");
})


