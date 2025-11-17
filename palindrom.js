// check string is same with reverse

var str = "121";
//121

var newString = str.split("");
var rev = newString.reverse();
var joinString = rev.join("");

if(joinString==str) {
    console.log("String is palindrom");
}else{
    console.log("String is not palindrom");
}


// optimized solution

var str = "121";

if (str === str.split("").reverse().join("")) {
    console.log("String is palindrome");
} else {
    console.log("String is not palindrome");
}
