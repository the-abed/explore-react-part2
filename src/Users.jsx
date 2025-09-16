import { use } from "react"
import User from "./User"

export default function Users ({usersPromise}){
    
    const users = use(usersPromise);
    console.log(users);
    return (
        <div className="cart">
            <h2>All Users Data {users.length}</h2>
            {
                users.map(user => <User user = {user}></User>)
            }
        </div>
    )
}