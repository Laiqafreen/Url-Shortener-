import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod'; 
import { loginApiCall} from '../api/user-api';
import { loginSchema } from '../validation/login-schema';
import {useNavigate} from "react-router-dom";
export const useLogin=()=>{ 
      //custom hook
      const navigate= useNavigate();
    const {register, handleSubmit, formState:{errors}}=useForm({
        resolver: zodResolver(loginSchema),
        defaultValues:{
            email:'sample@example.com',
            password:''
        }
    }
);   
    const doSubmit=async(formData)=>{
        console.log('login form submitted', formData);
       
        const response=await loginApiCall(formData);
        try{
        console.log('response is', response);
        if (response.data.id){
            localStorage.email=response.data.email;
            alert("Login Successful");
            navigate('/dashboard');
        }
        else{
            alert(response.data.message);
        }
    }
    catch(err){
        alert("Login Failed");
        console.log('Error', err);
    }
}
    return {doSubmit, register, handleSubmit, errors};  //returning after wrapping in object
}