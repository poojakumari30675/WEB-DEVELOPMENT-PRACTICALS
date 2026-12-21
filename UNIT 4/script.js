const form = document.getElementById("marksForm");
const resultBox = document.getElementById("result");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("studentName").value.trim();
  const subjectIds = ["sub1", "sub2", "sub3", "sub4", "sub5"];
  const marks = subjectIds.map(id => Number(document.getElementById(id).value));

  if (!name) {
    resultBox.textContent = "Please enter the student name.";
    return;
  }

  if (marks.some(mark => !Number.isFinite(mark) || mark < 0 || mark > 100)) {
    resultBox.textContent = "Please enter valid marks between 0 and 100 for every subject.";
    return;
  }

  const total = marks.reduce((sum, mark) => sum + mark, 0);
  const percentage = total / 5;
  let grade;

  if (percentage >= 90) grade = "A+";
  else if (percentage >= 80) grade = "A";
  else if (percentage >= 70) grade = "B";
  else if (percentage >= 60) grade = "C";
  else if (percentage >= 40) grade = "D";
  else grade = "F";

  const status = marks.some(mark => mark < 33) ? "Fail" : "Pass";

  resultBox.innerHTML = `
    <h2>Student Result</h2>
    <p><strong>Name:</strong> ${escapeHTML(name)}</p>
    <p><strong>Total Marks:</strong> ${total} / 500</p>
    <p><strong>Percentage:</strong> ${percentage.toFixed(2)}%</p>
    <p><strong>Grade:</strong> ${grade}</p>
    <p><strong>Result:</strong> ${status}</p>
  `;
});

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}