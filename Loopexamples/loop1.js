let studentsPresent = 0;
while (studentsPresent < 3){
console.log("Marking Attendance....");
studentsPresent++;
}    

let feePaid = false;
do {
    console.log("Reminder:Please pay fee!")
} while (feePaid == true);

let skills = ["Python","AI", "Cloud"];
for (let skill of skills) {
    console.log("Learning"+"Skills")
}

let student = {Name:"Srija",year:"1st year",dept:"AI/DS"};
for (let key in student) {
    console.log(key + ":" +student[key]);
}

const numbers = [1,2,3,4,5,6,7,8,9,10];

numbers.forEach(num => {
    console.log(num);
});
