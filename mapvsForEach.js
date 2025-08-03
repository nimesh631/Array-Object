const students = [
  { name: "Aayush", isPassed: true },
  { name: "Sita", isPassed: false },
  { name: "Ram", isPassed: true }
];

// ❌ Using forEach (does not return array of names)
const resultUsingForEach = [];
students
  .filter(s => s.isPassed)
  .forEach(s => {
    resultUsingForEach.push(s.name);
  });

console.log("Using forEach:", resultUsingForEach); // ["Aayush", "Ram"]


// ✅ Using map (returns array directly)
const resultUsingMap = students
  .filter(s => s.isPassed)
  .map(s => s.name);

console.log("Using map:", resultUsingMap); // ["Aayush", "Ram"]
