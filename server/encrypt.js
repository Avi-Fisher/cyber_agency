import bcrypt from "bcrypt"


export async function hashEncryption(password, saltRound = 10) {

    const hasepassword = await bcrypt.hash(password, saltRound)
    return hasepassword
}

export async function hashDcryption(password, hasepassword) {

    const match = await bcrypt.compare(password, hasepassword)
    return match
}

