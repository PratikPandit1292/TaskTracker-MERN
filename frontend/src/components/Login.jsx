import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import styles from "./Auth.module.css";

export default function Login({ onSwitch }) {

const { login, loading } = useAuth();

const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const submit=async(e)=>{
e.preventDefault();

try{

await login(email,password);

window.location.reload();

}catch(err){

alert(err.message);

}

};

return(

<div className={styles.authWrapper}>

<div className={styles.card}>

<div className={styles.logo}>✓</div>

<h1 className={styles.title}>Welcome Back</h1>

<p className={styles.subtitle}>
Sign in to continue managing your tasks.
</p>

<form onSubmit={submit}>

<input
className={styles.input}
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
className={styles.input}
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button className={styles.button}>
{loading ? "Please wait..." : "Login"}
</button>

</form>

<div className={styles.footer}>

Don't have an account?

<span
className={styles.link}
onClick={onSwitch}
>

 Create Account

</span>

</div>

</div>

</div>

);

}