import { useContext,useState } from "react";
import { AuthProvider , AuthContext } from "./AuthContext";
import './two.css';

const UserProfile = () =>{
    const {user, logout} =  useContext(AuthContext);

    if(!user) return <p>please log in to see profile</p>;

    return(
        <div className="profile-card">
            <h3>welcome {user.name}</h3>
            <p>email {user.email}</p>
            <button onClick={logout}>Logout</button>
        </div>
    )
}


const Navbar = () =>{
    const {user,login} = useContext(AuthContext);
    const [nameInput , setNameInput] =  useState("");

    return(
        <nav className="navbar"> 
            <h2>AuthApp</h2>
            {user ? 
            (  <span>logged in as {user.name}</span>  ) : 
            (
                <div>
                    <input type="text" placeholder="enter name" onChange={(e) => setNameInput(e.target.value)} />
                    <button onClick={() => login(nameInput)}>Login</button>
                </div>
            )}
        </nav>
    )
};

function Authapp(){
    return(
        <AuthProvider>
            <div className="app-container">
                <Navbar/>
                <main>
                    <UserProfile/>
                </main>
            </div>
        </AuthProvider>
    );
}

export default Authapp;