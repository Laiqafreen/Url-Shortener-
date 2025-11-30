import { LoginUser, registerUser } from "../services/user-service.js";

export const home=(request, response)=>{
    response.send('<h1>Url Shortener</h1>');
}

export const login= async (request, response)=>{
    const userInfo=request.body;
     try{
    const doc=await LoginUser(userInfo);
    if (doc && doc._id){
    response.json({message: 'Login Successfully', id: doc._id, email:doc.email});
    }
    else{
        response.json({message:'Invalid email or password'});
    }
    }
    catch(err){
        response.json({error:'Something went wrong during Login', err:err});
        console.log('Login failed',err);
    }
}

export const register=async (request, response)=>{
    const userInfo=request.body;
    try{
    const doc=await registerUser(userInfo);
    response.json({message: 'Registered Successfully', id: doc._id});
    }
    catch(err){
        response.json({error:'Something went wrong during Registration', err:err});
        console.log('Registration failed',err);
    }
    // console.log('user info', userInfo);
    // response.send('<h1>Register</h1>');
}