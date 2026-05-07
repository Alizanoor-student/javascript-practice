/*fullName="Alizay Noor";
console.log(fullName);
age=23;
console.log(age);
price=99.9;
console.log(price);
isFollow=true;
console.log(isFollow);*/
//Objects in JS
/*const student= {
    fullName: "Alizay Butt",
    age: 20,
    GPA: 3.13, 
    isPass: true, 
};
student["age"]=student["age"]+1;
console.log(student["age"]);*/
/*const profile={
    userName: "AlizaNoor123",
    isFollow: false,
    followers: 23,
    following: 12,
};
console.log(typeof profile["userName"]);*/
//(Operators in JS)
//(Operators are used to perform operations on data) 
//Prompt Example
/*let name = prompt("Enter your name:");
console.log("Hello " + name);*/
//Arithmetic Operators
/*let a=4;
let b=6;
console.log("a+b= ", a+b);
console.log("a-b= ", a-b);
console.log("a*b= ", a*b);
console.log("a/b= ",a/b);
console.log("a%b= ",a%b);
console.log("a**b= ",a**b);//4^5(4*4*4*4**4)=4096
//Unary Operstors(Increment and Decrement)*/
/*let a = 5;
let b = 2;
console.log("a= ", a, "b= ", b);
a++;
console.log(a);
a--;
console.log(b);*/
//Post Increment
/*let a=5;
a++;
console.log(a);*/
//Pre-Increment
/*let a=10;
++a;
console.log(a);*/
//Pre-Decrement
/*let a=5;
--a;
console.log(a);*/
//Post-Decrement
/*let a=6;
a--;
console.log(a);*/
//Assignment Operators
/*let a=3;
let b=4;
a += 4;//a=a+4
console.log("a= ",a);*/
//Comparison Operators
/*let a=2;
let b=3;
console.log("a==b", a==b);//Results in Boolean true or false
let x=9;//this is a number
let y="9"//this is a string
console.log("x===y",x===y);*/
//Logical Operators
/*let a=6;
let b=5;
let cond1 = a>b;
let cond2 = a===b;
console.log("a>b && a===b", a>b && a===b);*/
//Conditional Statements
/*let age= 25;
if (age>18){
    console.log("You can vote easily")
}*/
/*let age=25;
if(age>=18){
    console.log("You can vote")
}else{
    console.log("You cannot vote")
}*/
//Check if a number is even or odd
/*let num=2;
if(num%2 === 0){
    console.log("even")
}else{
    console.log("odd")
}*/
//Loops in JS
//[For loop]
/*for(let i=1; i<=5; i++){
    console.log("Loop has been executed");
}
console.log("Loop has ended");*/
//Calculate sum of 1 to 5
/*let sum = 0;
for(i=1; i<=5; i++){
    sum= sum+i;
}
console.log("sum= " , sum);*/
//While Loop
/*let i=1;
while(i<=5){
    console.log("i= ", i);
    i++;
}*/
//Do while Loop
/*let i=20;
do{
    console.log("Heelooo");
    i++;
}while(i<=10);*/
//for off Loop
/*let str= "Alizay";
let size=0;
for(let i of str){
    console.log("i= ", i);// i is the iterator which stored all characters of i
    size++;
}
console.log("String size= ", size);
//for in Loop*/
//Object
/*let student={
    name: "Alizay noor",
    age: 22,
    CGPA: 3.13,
    isPass: true,
}
for(let key in student){
    console.log("key=  ", key, "value= ", student[key]);
}*/
//Strings
/*let str= "Heloooo";
console.log(str);
//Indexes
console.log(str[1]);*/
//Template Literals
/*let specialString=`This is a template literals`;
console.log(typeof specialString);*/
/*let Obj={
    item : "pen",
    price : 10, 
};
let output=`The cost of ${Obj.item} is ${Obj.price} rupees`
console.log(output);*/
//String Methods
/*let str="Hellooo";
str= str.toUpperCase();
console.log(str);*/
//Slice method
/*let str="123456";
console.log(str.slice(1,3));*/
//Concatenation method
/*let str1="Heloooo";
let str2="World";
let res= str1.concat(str2);*/
//Arrays in Js
/*let marks=[23, 45, 55, 78];
console.log(marks);
console.log(marks.length);//property of array*/
//Using for of in array
/*let names=["Alizay", "Aizal", "Ali", "Aida"];
for(let name of names){
    console.log(name);
}*/
//Arrays methods
//push method add something at last
/*let foodItems=["Potato", "Lichi", "Apple", "tomato"]
foodItems.push("chips", "coke");
console.log(foodItems);*/
//pop methods delete something at last and return remaining items
/*let foodItems=["Potato", "Lichi", "Apple", "tomato"]
console.log(foodItems);
foodItems.pop();
console.log(foodItems);*/
//Functions in js
/*function myFunction(){
    console.log("This is a Function");
    console.log("We are learning Js");
}
myFunction();//call function*/
//Create a function to calculate sum of 2 numbers
function sum(x,y){
    console.log(x+y);
}
sum();
//Sum function
function sum(a,b){
    return a+b;
}
//Multiply function
function mul(a,b){
    return a*b;
}
//Arrow functions(compact way of writing a function)
//Create sum function using arrow
const arrowSum= (a,b) => {
    console.log(a+b);
    return a+b;
}













