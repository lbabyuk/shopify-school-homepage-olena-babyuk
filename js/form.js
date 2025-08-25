const form = document.getElementById("help-form");
const showAlert = (event) => {
  event.preventDefault();

  alert("Thank you!");
  form.reset();
};

form.addEventListener("submit", showAlert);
