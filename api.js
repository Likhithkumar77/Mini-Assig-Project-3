export async function getGitHubUser(username) {
const url=`https://api.github.com/users/${username}`
const response=await fetch(url)

if(!response.ok){
throw new Error("User Not Found")
}

return await response.json()
}