import { useContext } from "react";
import { ThemeContext , ThemeProvider } from "./ThemeContext";
import './one.css';

function ThemeButton(){
    const {theme , toggleTheme} = useContext(ThemeContext);
    return (
        <button onClick={toggleTheme}>
            swith to {theme === 'light' ? 'Dark' : 'light'}  Mode
        </button>
    );
}

function ThemeApp(){
    return(
        <ThemeProvider>
            <div className="main-wrapper">
                <ThemeDisplay/>
                <ThemeButton/>
            </div>
        </ThemeProvider>
    );
}

function ThemeDisplay(){
    const {theme} = useContext(ThemeContext);
    return <h1 className={theme}>The current theme is {theme}</h1>
}

export default ThemeApp;
