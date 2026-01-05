// var  x=0

// if(x>0)
// {
//     console.log("positve");
// }
// else if(x<0)
// {
//         console.log("negative");

// }
// else{
//     console.log("zerrrroooo");
// }

// if (x%2==0)
// {
//     console.log("even");

// }
// else if (x%2!=0)
// {
//     console.log("odd");
// }
// else{ console.log("error");

// }
// while( x<=20 )
// {
//     console.log(x);
//     x+=2;


// }
// do{
//     console.log("mohamed karam hamed abdel aziz hamed mahoud elsaidi");
// }
// while(x<0);
// for(x=2;x<=100;x+=2)
// {
//     console.log(x)
// }
// let mark=prompt("enter a vaild number")
// console .log((mark>=50)?"pass":"fail");
// XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
// let number1= Number(prompt("Enter number1"))
// let operation= prompt("Emter a vaild operation + or - or * or /")
// let number2= Number(prompt("Enter number2"))
// switch(operation)
// {
//     case "+":
//         console.log(number1 + number2)
//         break;
//     case "-":
//         console.log(number1 - number2)
//         break;
//     case "*":
//         console.log(number1 * number2)
//         break;
//     case "/":
//         console.log((number2 !=0)? number1/number2: "invaild , you cannot divided by zero") ;
//         break;  
// }
// xxxxxxxxxxxxxxxxxxxxxxxx   fuction xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
// function sum(x,y){
//     return x+y;
// }
// let result=sum(5,5)
// console.log(result);
// xxxxxxxxxxxxxxxxxxxx  arrow fuction  xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
// let sum =(x,y)=> x+y;
// let result=sum(10,10);
// console.log(result);

// var nam=("mohamed karam hamed");
// console.log(nam.length);
// console.log(nam.toUpperCase());
// console.log(nam.toLowerCase());
// console.log(nam.indexOf("karam"));
// console.log(nam.substring(0,10));
// console.log(nam.trim());
// xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx  date xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
// var date= new Date();
// console.log(date)
// console.log(date.getFullYear());
// console.log(date.getMonth() +1) ;
// console.log(date.getDate());
// console.log(date.getDay() +1);
// console.log(date.getHours());
// console.log(date.getMinutes());
// console.log(date.getSeconds());



// console.log(boy);
// for (x= 0; x < numbers.length;x++ ){
//         console.log(numbers[x])

// }
// for (x=(numbers.length)-1 ; x>=0;x--){
//     console.log(numbers[x])
// }
// let number=[2,3,1,4,6,8,9]


// for (let x of number )
// {
//         console.log(x)
// }

// let grade =70;
// if(grade>=90){
//         console.log ("excellant");
// }
// else if (grade>=80){
//         console.log("very good")

// }
// else if (grade>=70){
//         console.log("good")
// }     
// else if (grade>=60){
//         console.log("pass")
// }


// else{
//         console.log ('fail');
// }
// let day =5;
// switch(day){
//         case 1:
//         console.log("saturday");
//         break;
//         case 2:
//         console.log("sunday");
//         break; 
//         case 3:
//         console.log("monday");
//         break;
//         case 4:
//         console.log("tuseday");
//         break; 
//         case 5:
//         console.log("wensday");
//         break;
//         case 6:
//         console.log("thuresday");
//         break;
//         case 7:
//         console.log("friday");
//         break;
// }

// let  arr =[1,5,8,6]

// let ob={
//         Names: "mohamed",
//         age :17,
//         city:"sohag"

// }
// for(let key in ob){
//         console.log(key + ':' +ob[key ]);
// }
// for (let key of arr){
//         console.log(key);

// let  arr =[1,5,8,6];
// arr.forEach (i => console.log(i+10));


////////////////////////////////////////////////////////////////////////////////////////////////////////
// const prices = [100,200,300,400];
// const map = prices.map(price => price*0.9);
// const filter = prices.filter(price => price >200);
// const reduce = prices.reduce((sum,price) =>sum+price ,0);
// console.log(map);
// console.log(filter);
// console.log(reduce);
/////////////////////////////////////////////////////////////////////////////////////////////
// const fristname = `mohamed`;
// const lastname =`karam`;
// const occupation =`developer`;
// const city = `sohag`
// const greeting = `Hello, my name ${fristname} ${lastname}.Iam a ${occupation}and I live in ${city}`;
// console.log(greeting);
//////////////////////////////////////////

class Game {
    constructor(name, level) {
        this.name = name;
        this.level = level;
    }
    greet() {
        console.log(`Hello , Iam ${this.name} !`);

    }
    levelUp() {
        this.level = this.level+1;
        console.log(`level up ! ${this.name} is nom level ${this.level}`);

    }
}
const player = new Game("Mohamed", 5);

player.greet();
player.levelUp();


