export const getErrorMessage=(error)=>{

if(!error){

return "Unknown Error";

}

if(error.response){

switch(error.response.status){

case 400:

return "Bad Request";

case 401:

return "Unauthorized";

case 403:

return "Access Denied";

case 404:

return "Resource Not Found";

case 500:

return "Internal Server Error";

default:

return "Unexpected Error";

}

}

return "Network Error";

};