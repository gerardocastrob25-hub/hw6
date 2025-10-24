// Given list (from assignment)
const studentList = [
  { firstName: "Allan",   lastName: "Able",    scores: [95, 85, 92, 98] },
  { firstName: "Amy",     lastName: "Alexander", scores: [80, 88, 100] },
  { firstName: "Betty",   lastName: "Barns",   scores: [70, 80, 90, 100] },
  { firstName: "Bob",     lastName: "Bones",   scores: [75, 85, 95, 85] },
  { firstName: "Cindy",   lastName: "Chase",   scores: [95, 90, 92, 98] },
  { firstName: "Charles", lastName: "Chips",   scores: [88, 99, 90] }
];

// Pure helper to compute min/max/sum via reduce (no Math.min/Math.max)
const summarize = (arr) =>
  arr.reduce((acc, val) => ({
    min: val < acc.min ? val : acc.min,
    max: val > acc.max ? val : acc.max,
    sum: acc.sum + val
  }), { min: arr[0], max: arr[0], sum: 0 });

const cLastNameResults = studentList
  .filter(s => s.lastName.startsWith("C"))
  .map(s => {
    const { min, max, sum } = summarize(s.scores);
    const avg = sum / s.scores.length;
    return {
      firstName: s.firstName,
      lastName: s.lastName,
      min, max, avg
    };
  });

console.log(cLastNameResults);
