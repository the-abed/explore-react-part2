
export default function Post ({user}){

    const {username,email} = user;     

    return (
        <div className="cart">
            <h4>User Name: {username} </h4>
            <p>Email: {email}</p>
        </div>
    )
}