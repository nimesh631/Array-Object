//  Day 4: Objects & Real-world Data Logic

// Create a single student object with these properties:
// Then print:
// Student's name
// Average grade
// Whether they passed

const student = {
    "name": "Nimesh",
    "age": 22,
    "grades": [85,90,78],
    "isPassed": true
}

let sum = 0;
let avg = 0;
for(let i=0; i<student.grades.length;i++){
     sum = sum + student.grades[i];
      avg = sum/student.grades.length;
}
console.log(student.name,avg,student.isPassed)

// 🧠 Optional Tip: Cleaner version using .reduce()
// const avg = student.grades.reduce((sum, grade) => sum + grade, 0) / student.grades.length;
// console.log(student.name, avg.toFixed(2), student.isPassed);


// Given an array of student objects, return a new array of names of students who passed.
function filterPassed(stu) {
  return stu
    .filter(s => s.isPassed === true)
    .map(s => s.name); // extract names only
}

console.log(filterPassed(students)); // ["Aayush", "Ram"]


// Each student has a grades array. Calculate the overall average score from all students.
const CollegeStudent = [
  { name: "A", grades: [80, 90] },
  { name: "B", grades: [70, 75, 85] },
  { name: "C", grades: [100] }
];

function average(colz) {
  // Step 1: Flatten all grades into a single array
  const allGrades = colz.flatMap(student => student.grades);

  // Step 2: Calculate total and average
  const total = allGrades.reduce((sum, g) => sum + g, 0);
  const avgScore = total / allGrades.length;

  return avgScore.toFixed(2); // Rounded to 2 decimal places
}

console.log(average(CollegeStudent)); // 83.33

// topStudent() function to find the student with the highest average score.
function topStudent(students) {
  let top = "";
  let maxAvg = 0;

  for (let i = 0; i < students.length; i++) {
    const grades = students[i].grades;
    const avg = grades.reduce((sum, g) => sum + g, 0) / grades.length;

    if (avg > maxAvg) {
      maxAvg = avg;
      top = students[i].name;
    }
  }

  return top;
}

console.log(topStudent(CollegeStudent)); // "C"

