const myPromise = new Promise((resolve,reject)=>{
const success = true ;

setTimeout(()=>{
if(success){
resolve("operation successfull!");
}else{
reject("operation failed!");  
}
},2000);
});

myPromise.then((data)=>console.log(data));

//promise chaining




