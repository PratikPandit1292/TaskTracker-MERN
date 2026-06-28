import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import styles from "./Auth.module.css";

export default function Register({ onSwitch }) {

const { register, loading } = useAuth();

const [name,setName]=useState("");
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const submit=async(e)=>{

e.preventDefault();

try{

await register(name,email,password);

window.location.reload();

}catch(err){

alert(err.message);

}

};

return(

<div className={styles.authWrapper}>

<div className={styles.card}>

<div className={styles.logo}>✓</div>

<h1 className={styles.title}>Create Account</h1>

<p className={styles.subtitle}>
Start organizing your work today.
</p>

<form onSubmit={submit}>

<input
className={styles.input}
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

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
{loading ? "Please wait..." : "Create Account"}
</button>

</form>

<div className={styles.footer}>

Already have an account?

<span
className={styles.link}
onClick={onSwitch}
>

 Login

</span>

</div>

</div>

</div>

);

}