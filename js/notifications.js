import {supabase,requireUser} from "./config.js";
const user=await requireUser();if(user){const {data,error}=await supabase.from("notifications").select("*").eq("user_id",user.id).order("created_at",{ascending:false}).limit(30);console.log(error||data);}
