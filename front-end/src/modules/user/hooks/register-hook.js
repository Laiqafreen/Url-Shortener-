import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod'; 
import { registerSchema } from '../validation/register-schema';
import { registerApiCall } from '../api/user-api';
export const useRegister=()=>{   //custom hook
    const {register, handleSubmit, formState:{errors}}=useForm({
        resolver: zodResolver(registerSchema),
        defaultValues:{
            email:'sample@example.com',
            password:'',
            name:''
        }
    }
);   
    const doSubmit=async(formData)=>{
        console.log('register form submitted', formData);
       
        const response=await registerApiCall(formData);
        try{
        console.log('response is', response);
        if (response.data.id){
            alert("Registered Successfully");
        }
        else{
            alert("Registration Failed");
        }
    }
    catch(err){
        alert("Registration Failed");
        console.log('Error', err);
    }
}
    return {doSubmit, register, handleSubmit, errors};  //returning after wrapping in object
}