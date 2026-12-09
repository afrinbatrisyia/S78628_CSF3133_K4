// Select all required form fields, progress bar elements, and the form
const fields = document.querySelectorAll(".form-field");
const bar = document.getElementById("bar");
const statusMsg = document.getElementById("status-msg");
const joinForm = document.getElementById("joinForm");

// Update progress bar 
function updateProgress() {
  let filledCount = 0;

  fields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filledCount++;
    }
  });

  let progress = filledCount * 25;
  bar.style.width = progress + "%";
  bar.textContent = progress + "%";

  if (progress === 100) {
    statusMsg.textContent = "Ready to submit!";
  } else {
    statusMsg.textContent = "";
  }
}

// Listen for typing and dropdown selection changes on every field
fields.forEach(function (field) {
  field.addEventListener("input", updateProgress);
  field.addEventListener("change", updateProgress);
});

// Handle form submission
joinForm.addEventListener("submit", function (event) {
  event.preventDefault();
  alert("Application submitted! Welcome to KampusFit.");
  joinForm.reset();
  updateProgress();
});