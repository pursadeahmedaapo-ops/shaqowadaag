import {supabase,showMessage,isAdmin} from "./config.js";
const form=document.querySelector("#loginForm"),msg=document.querySelector("#message");
form.addEventListener("submit",async e=>{e.preventDefault();const f=new FormData(form);const {data,error}=await supabase.auth.signInWithPassword({email:f.get("email"),password:f.get("password")});if(error)return showMessage(msg,error.message,true);location.href=await isAdmin(data.user.id)?"/admin/dashboard.html":"/home.html";});
document.querySelector("#googleBtn").addEventListener("click",async()=>{const {error}=await supabase.auth.signInWithOAuth({provider:"google",options:{redirectTo:location.origin+"/home.html"}});if(error)showMessage(msg,error.message,true);});
