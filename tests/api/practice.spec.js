
function reverseString(str){

    let reverse="";

    for(let i=0;i<str.length-1;i--){
        reverse = reverse + str;

    
    }
    return reverse;
}
console.log(reverseString("text"));