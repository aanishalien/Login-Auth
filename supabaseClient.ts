import {createClient} from "@supabase/supabase-js"
import AsyncStorage from "@react-native-async-storage/async-storage"

const SUPBASE_URL = "https://fuffchfkgwlpywhusmfv.supabase.co"
const SUPBASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ1ZmZjaGZrZ3dscHl3aHVzbWZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY0NDY4NTYsImV4cCI6MjA3MjAyMjg1Nn0.-21MPN8ulfDeuaiwJW-PCnwMTuqak68NMFkDnFR7jts"

export const supbase = createClient(SUPBASE_URL, SUPBASE_ANON_KEY,{
    auth:{
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession:true,
        detectSessionInUrl: false
    }
})
