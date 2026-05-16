function checkPassword() {

  const password = document.getElementById("password").value;

  const strength = document.getElementById("strength");

  const progress = document.getElementById("progress");

  const feedback = document.getElementById("feedback");

  const suggestion = document.getElementById("suggestion");

  let score = 0;

  let messages = [];

  // Length Check
  if(password.length >= 8){
    score++;
  } else {
    messages.push("Password should contain at least 8 characters");
  }

  // Uppercase Check
  if(/[A-Z]/.test(password)){
    score++;
  } else {
    messages.push("Add uppercase letters");
  }

  // Lowercase Check
  if(/[a-z]/.test(password)){
    score++;
  } else {
    messages.push("Add lowercase letters");
  }

  // Number Check
  if(/[0-9]/.test(password)){
    score++;
  } else {
    messages.push("Add numbers");
  }

  // Special Character Check
  if(/[^A-Za-z0-9]/.test(password)){
    score++;
  } else {
    messages.push("Add special characters");
  }

  // Strength Result
  if(score <= 2){
    strength.innerHTML = "Weak Password";
    progress.style.width = "33%";
    progress.style.background = "red";
  }
  else if(score <= 4){
    strength.innerHTML = "Medium Password";
    progress.style.width = "66%";
    progress.style.background = "orange";
  }
  else{
    strength.innerHTML = "Strong Password";
    progress.style.width = "100%";
    progress.style.background = "green";
  }

  feedback.innerHTML = messages.map(msg => `<p>${msg}</p>`).join("");

  suggestion.innerHTML = generatePassword();
}

function generatePassword(){

  const chars =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

  let password = "";

  for(let i = 0; i < 12; i++){
    password += chars.charAt(
      Math.floor(Math.random() * chars.length)
    );
  }

  return password;
}