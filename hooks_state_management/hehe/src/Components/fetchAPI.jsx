import { useState, useEffect } from "react";

export default function Users() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
        .then(res => res.json())
        .then(data => setUsers(data));
        console.log()
    }, []); //runs only once

    return (
        <div>
            <h2>Users List</h2>
            {users.map(user => <p key={user.id}>{user.name}</p>)}
        </div>
    );
}