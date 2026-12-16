import {supabase} from "./config.js";
export const signOut=()=>supabase.auth.signOut();
