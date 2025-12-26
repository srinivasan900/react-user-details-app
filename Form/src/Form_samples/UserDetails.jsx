import {useState} from 'react'

const UserDetails = () => {
    const [UserName, setUserName] = useState("srini");
    const [UserAge, setUserAge] = useState(33);
    const [UserCourse, setUserCourse] = useState("BCA");

    const updateUserName = ()=>{
      setUserName("vasan");
    };
    const updateUserAge = () =>{
      setUserAge(25);
    };
    const updateUserCourse = ()=>{
      setUserCourse("MCA");
    };
  return (
    <>
    <div className="container-box">
        <h1>User Details</h1>
        <h3>Name: {UserName}</h3>
        <h3>Age: {UserAge}</h3>
        <h3>Course: {UserCourse}</h3>
        <button onClick={updateUserName}>Update User Name</button>
        <button onClick={updateUserAge}>Update User Age</button>
        <button onClick={updateUserCourse}>Update User Course</button>
        </div>
    </>
  );
};
export default UserDetails;
