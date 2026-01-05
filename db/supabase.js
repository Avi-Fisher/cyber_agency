import { createClient } from '@supabase/supabase-js'
import 'dotenv/config'

export async function connectSupabase() {
    try {
        const supabase = await createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY)
        console.log('Connected to Supabase Database!');

        return supabase
    } catch (error) {
        console.error(error.message)
    }
}
