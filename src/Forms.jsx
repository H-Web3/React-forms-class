import { useState } from "react"

export default function Forms() {

    let [formData, setFormData] = useState({
        fullName: '',
        userName: '',
        password: ''
    });

    // let handleNameChange = (event) => {
    //     setFullName(event.target.value);
    // };

    //     let handleUserName = (event) => {
    //     setUserName(event.target.value);
    // };

    let handleInputChange = (event) => {
        setFormData((curData) => {
            return {
                ...curData, [event.target.name]: event.target.value
            }
        })
    };

    let handleSubmit = (event) => {
        event.preventDefault();
        console.log(formData);
        setFormData({
            fullName: '',
            userName: '',
            password: ''
        });
    };

    return (
        <>
            <form onSubmit={handleSubmit}>
                <label htmlFor="fullName">Enter your Full Name</label>
                <input id="fullName" placeholder="enter full name" type="text" name="fullName" value={formData.fullName} onChange={handleInputChange}/>
                <br />
                <label htmlFor="userName">Enter your User Name</label>
                <input id="userName" placeholder="enter user name" type="text" name="userName" value={formData.userName} onChange={handleInputChange}/>
                <br />
                <label htmlFor="password">Enter password</label>
                <input id="password" type="password" name="password" value={formData.password} onChange={handleInputChange}/>
                <br />
                <button>submit</button>
            </form>
        </>
    )
}