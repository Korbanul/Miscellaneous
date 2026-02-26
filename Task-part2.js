//Task 1
console.log("Task 1")
let arr = ["mango", "banana", "apple", "banana", "orange"]

console.log(arr[3])
arr[2] = "jambura"
console.log(arr)


//Task 2
console.log("Task 2")
let arr2 = ["Cox's Bazar", "Sylhet", "Bandarban"]
arr2.push("Srimangal")
console.log(arr2)
arr2.push("Tangua hawor")
arr2.push("Sajek")
arr2.push("Sundarbon")
console.log(arr2)
arr2.pop()
console.log(arr2)

//Task 3
console.log("Task 3")
let arr3 = ["Physics Book", "C++ Book", "Java Book", "Javascript Book"]
console.log("Book is: ", arr3.includes("Javascript Book") ? "Present" : "Not present")


//Task 4
console.log("Task 4")
let fruits = ["apple", "banana"];
let age = 25;
let user = { name: "Alex", role: "Admin" };
let str = "Hello World";

console.log(Array.isArray(fruits) ? "It's an Array" : "Not an Array")
console.log(Array.isArray(age) ? "It's an Array" : "Not an Array")
console.log(Array.isArray(user) ? "It's an Array" : "Not an Array")
console.log(Array.isArray(str) ? "It's an Array" : "Not an Array")


//Task 5
console.log("Task 5")
let combined = arr.concat(arr2)
console.log(arr)
console.log(arr2)
console.log(combined)


//Task 6
console.log("Task 6")
function calculate_BMI(height, weight) {

    return weight / Math.pow(height, 2)
}

let BMI = calculate_BMI(1.4, 45)
console.log("BMI", BMI)
if (BMI < 18.5) {
    console.log("you are underweight")
} else if (BMI >= 18.5 && BMI <= 24.9) {
    console.log("you are normal.")
} else if (BMI >= 25 && BMI <= 29.9) {
    console.log("you are overweight.")
} else {
    console.log("Otherwise, you are obese")
}


//Task 7
console.log("Task 7")
function calculateGrade(myscore, friendscore) {
    if(myscore>80)
    {
        if (friendscore > 80) {
            console.log("Go for a lunch!");
        } else if (friendscore < 80 && friendscore >= 60) {
            console.log("Good luck next time.");
        } else if (friendscore < 60 && friendscore >= 40) {
            console.log("message unseen. ");
        } else {
            console.log("Block your friend.");
        }
    }else{
        console.log("go to home and sleep and act sad")
    }
}

calculateGrade(81,81)
calculateGrade(78,40)
calculateGrade(84,40)

//Task 8
console.log("Task 8")
function TicketfareCalculator(age,isStudent){
    if(age<10)
    {
        console.log("Free")
    }else if(isStudent)
    {
        console.log("Ticket price: ",800*.5)
    }else if(age >= 60){
        console.log("Ticket price: ",800*.85)
    }else{
        console.log("ticket fare 800 tk")
    }
}

TicketfareCalculator(67,false)