import { nanoid } from "nanoid";
import { addURL, getSmallToBig } from "../services/url-service.js";

export const getBigURL= async (request, response)=>{
    const {code}= request.params;
    console.log('code is', code);
    try{
    const doc= await getSmallToBig(code);
    if (doc && doc._id){
        response.redirect(doc.bigurl);
    }
    else{
        response.json({message:'invalid small url'});
    }
}
catch(err){
    console.log('error', err);
    response.json({message:'invalid small url', err});
}
}

export const urlShort=async (request, response)=>{
    const bigUrl= request.body.bigurl;
    console.log('Big URL', bigUrl);
    try{
    const num=nanoid(6);
    const doc= await addURL({email:'sakshi@gmail.com', shortid: num, bigurl: bigUrl});
    if (doc && doc._id){
        response.json({shorturl: process.env.BASE_URL +"small/"+ num});
    }
    else{
        response.json({error:'Something went wrong'});
    }
    }
    catch(err){
        console.log('Error in Short URL', err);
        response.json({error:'Something went wrong', err});
    }

}