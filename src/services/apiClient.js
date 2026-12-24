import axios from "axios";

const apiClient=axios.create({

baseURL:"http://localhost:5000/api",

timeout:10000,

headers:{

"Content-Type":"application/json"

}

});

apiClient.interceptors.request.use(

(config)=>{

const token=localStorage.getItem("token");

if(token){

config.headers.Authorization=`Bearer ${token}`;

}

console.log(

"API Request",

config.method,

config.url

);

return config;

},

(error)=>Promise.reject(error)

);

apiClient.interceptors.response.use(

(response)=>response,

(error)=>{

if(error.response){

switch(error.response.status){

case 401:

console.log("Unauthorized");

break;

case 403:

console.log("Forbidden");

break;

case 404:

console.log("Not Found");

break;

case 500:

console.log("Server Error");

break;

default:

console.log("Unexpected Error");

}

}

else{

console.log("Network Error");

}

return Promise.reject(error);

}

);

export default apiClient;