import { userModel } from "../models/user-schema.js"

//CRUD operation
export const registerUser= async (userObject)=>{
    try{
    const doc=await userModel.create(userObject);
    return doc;
    }
    catch(err){
        throw err;
    }
}

export const LoginUser= async (userObject)=>{
    try{
    const doc=await userModel.findOne({email:userObject.email, password:userObject.password}).exec();
    return doc;
    }
    catch(err){
        throw err;
    }
}