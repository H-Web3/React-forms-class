import { useState } from "react"
import { useFormik } from 'formik';

const validate = values => {
   const errors = {};
   if (!values.userName) {
     errors.userName = 'Username is required';
   } else if (values.userName.length > 15) {
     errors.userName = 'Must be 15 characters or less';
   } 
   return errors;
 };

export default function CommentsForm({addNewComment}) {
    // let [formData, setFormData] = useState({
    //     userName: '',
    //     remarks: '',
    //     rating: ''
    // });

     const formik = useFormik({
     initialValues: {
       userName: '',
       remarks: '',
       rating: '',
     },
     validate,
     onSubmit: values => {
       alert(JSON.stringify(values, null, 2));
     },
   });

    // let handleInputChange = (event) => {
    //     setFormData((currData) => {
    //         return {
    //             ...currData, [event.target.name]: event.target.value
    //         }
    //     });
    // };

    // let handleSubmit = (event) => {
    //     if (!formData.userName) {
    //         console.log('Username is null!');
    //         event.preventDefault();
    //         setIsValid(false);
    //         return;
    //     };
    //     event.preventDefault();
    //     addNewComment(formData);
    //     setFormData({
    //         userName: '',
    //         remarks: '',
    //         rating: ''
    //     })
    // };

    return (
        <div>
            <h4>Give a comment!</h4>
            <form onSubmit={formik.handleSubmit}>
                <input placeholder="username" type="text" value={formik.values.userName} name="userName" onChange={formik.handleChange}/>
                {formik.errors.userName ? <div>{formik.errors.userName}</div> : null}
                <br /><br />
                <textarea value={formik.values.remarks} name="remarks" onChange={formik.handleChange}>Rermarks</textarea>
                <br /><br />
                <input placeholder="rating" type="number" min={1} max={5} value={formik.values.rating} name="rating" onChange={formik.handleChange}/>
                <br /><br />
                <button type="submit">Add comment</button>
            </form>
        </div>
    )
}