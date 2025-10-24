// Reuse the same studentList (copy again here for a standalone page)
const studentList = [
  { firstName: "Allan",   lastName: "Able",    scores: [95, 85, 92, 98] },
  { firstName: "Amy",     lastName: "Alexander", scores: [80, 88, 100] },
  { firstName: "Betty",   lastName: "Barns",   scores: [70, 80, 90, 100] },
  { firstName: "Bob",     lastName: "Bones",   scores: [75, 85, 95, 85] },
  { firstName: "Cindy",   lastName: "Chase",   scores: [95, 90, 92, 98] },
  { firstName: "Charles", lastName: "Chips",   scores: [88, 99, 90] }
];

// 1) Add +5 to every score (mutate existing arrays)
studentList.forEach(s => {
  s.scores = s.scores.map(score => score + 5);
});

// 2) Compute average and append to each student's scores (mutate)
studentList.forEach(s => {
  const sum = s.scores.reduce((a, b) => a + b, 0);
  const avg = sum / s.scores.length;
  s.scores.push(avg);
});

// 3) Display in console
studentList.forEach(s => {
  console.log(`${s.firstName} ${s.lastName}: ${s.scores.join(", ")}`);
});
