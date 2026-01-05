import express from "express"
import { hashEncryption } from "./server/encrypt.js"
import { connectSupabase } from "./db/supabase.js"
import 'dotenv/config'
import { middelware } from "./server/uttils.js"

const app = express()
app.use(express.json())

const supabase = await connectSupabase()


app.post("/signup", async (req, res) => {

    try {
        const { name, password } = req.body
        const hash = await hashEncryption(password)

        const { data, error } = await supabase.from("users").insert({ name: name, password_hash: hash }).select()

        if (data.length > 0) {
            res.status(201).send({ msg: "user add to db", id: data[0].id })
        } else {
            console.error(error)
        }
    } catch (error) {
        console.error(error.message);
    }
})


app.post("/verify", middelware, (req,res) => {
    res.send({mag:"sdf"})
})


app.listen(8080, () => {
    console.log("server run...");
})


