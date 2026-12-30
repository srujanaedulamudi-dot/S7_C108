import{ useState } from"react";
import{ initialUsers } from " ../data/user";

function Login({ onLogin}){
    const[ users, setUsers] = useState(initialUsers);
    const[ username, setUsername] = useState(" ");
    const[ password, aetPassword] = useState(" ");
    const[ error, setError] = useState(" ");

    const handelLogin = (Event) => {
        Event.preventDefault();

        const validuser = username.find(
            (item) =>
                item.username === username &&
            item.password.password == password
        );
        if(validUser){
            onLogin({
                username: validUser.username,
                role: validUser.role
            });

        }else{
            
        }
    }
}