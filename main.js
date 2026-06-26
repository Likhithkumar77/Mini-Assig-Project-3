// Generator

export function* userGenerator(users) {
for(let user of users){
yield user
}}

// Iterator
export function iterator(arr) {
let index=0
return{
next(){
if(index<arr.length){
return{
value:arr[index++],
done:false
}}

return{
done:true
}
}}}