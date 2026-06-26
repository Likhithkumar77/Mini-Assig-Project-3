import {getGitHubUser} from "./api.js";
import {saveUser,getUsers,clearStorage} from "./storage.js";
import {userGenerator,iterator} from "./main.js";

const searchBtn=document.getElementById("searchBtn");
const clearBtn=document.getElementById("clearBtn");
const username=document.getElementById("username");
const result=document.getElementById("result");
const history=document.getElementById("history");

// Event Capturing
document.body.addEventListener("click",()=>{
console.log("Body Capturing")
},true)

// Event Bubbling
document.body.addEventListener("click",()=>{
console.log("Body Bubbling")
})

// Event Handling
searchBtn.addEventListener("click",async()=>{
try{
const user=await getGitHubUser(username.value)
displayUser(user)
saveUser(user)
loadHistory()
}catch(error){
result.innerHTML=`<h3>${error.message}</h3>`
}
});

// Promise Example
function promiseExample(){
return new Promise((resolve)=>{
setTimeout(()=>{
resolve("Promise Completed")
},1000)
})
}
promiseExample().then(console.log)

// Destructuring
function displayUser(user){
const{
login,
name,
followers,
following,
public_repos,
avatar_url
}=user;

result.innerHTML=`
<img src="${avatar_url}" width="150">
<h2>${name}</h2>
<p>Username : ${login}</p>
<p>Followers : ${followers}</p>
<p>Following : ${following}</p>
<p>Repositories : ${public_repos}</p>
`
}

// Event Delegation
history.addEventListener("click",(e)=>{
if(e.target.tagName==="LI"){
alert(e.target.innerText);
}
})

// Load History
function loadHistory(){
history.innerHTML=""
const users=getUsers()
const gen=userGenerator(users)
for(let value of gen){
const li=document.createElement("li")
li.innerText=value.login
history.appendChild(li)
}

// Iterator Example
const it=iterator(users)
console.log(it.next())
console.log(it.next())
}

// Clear Storage
clearBtn.addEventListener("click",()=>{
clearStorage()
history.innerHTML=""
result.innerHTML=""
})

// Initial Load
loadHistory()