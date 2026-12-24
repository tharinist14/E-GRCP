import { useState } from "react";

const useErrorHandler=()=>{

const[error,setError]=useState("");

const showError=(message)=>{

setError(message);

};

const clearError=()=>{

setError("");

};

return{

error,

showError,

clearError

};

};

export default useErrorHandler;