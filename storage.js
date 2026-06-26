export function saveUser(user) {
let users=JSON.parse(localStorage.getItem("users"))||[]
users.push(user)
localStorage.setItem("users",JSON.stringify(users))
sessionStorage.setItem("lastUser",JSON.stringify(user))
}

export function getUsers() {
return JSON.parse(localStorage.getItem("users"))||[]
}

export function clearStorage() {
localStorage.clear()
sessionStorage.clear()
}