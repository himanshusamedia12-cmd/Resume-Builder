import styles from "./Header.module.css"
import { FaMoon } from "react-icons/fa6";

import { CiBrightnessUp } from "react-icons/ci";
import { useEffect, useState } from "react";


const Header = () => {
 
       const [theme , setTheme]= useState(
        ()=>localStorage.getItem("theme") || "light"
       )
       useEffect(()=>{
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);

       },[theme]);

       const togalTheme=() =>{
        setTheme((prev) =>(prev === "light" ? "dark" : "light"))
       }
    return (<div className={styles.HeaderContainer}>
        <h1 className={styles.Heading}>Resume Builder</h1>
        <div className={styles.buttonContainer}>
            <button 
            className={styles.Downloadbutton}>
                Download PDF
            </button>
            <button
            onClick={togalTheme}
            className={styles.Theme}>{theme === "dark" ?<FaMoon/>  :<CiBrightnessUp/>}</button>
        </div>
    </div>)
}

export default Header