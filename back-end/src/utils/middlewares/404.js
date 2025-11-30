export const error404=(request, response, next)=>{
    response.send("<h2>Oops! Something went wrong...</h2>");
}