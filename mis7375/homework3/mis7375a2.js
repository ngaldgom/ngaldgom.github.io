// Password validation and confirmation messages for indexcopy.html.
function setup() {
  pwdentry();
  checkpwd2();
  checkemail();
}

/* pwdentry function will validate the password inputs and determine whether it differs from or matches a user ID input 
I used AI (ChatGPT) to assist with the checks.forEach method */
function pwdentry() {
  var passwordInput = document.getElementById("pwd1");
  var userIdInput = document.getElementById("userid");
  if (!passwordInput || !userIdInput) return false;

  var password = passwordInput.value;
  var userId = userIdInput.value;
  var differsFromUserId = userId.length === 0 || password !== userId;
  passwordInput.setCustomValidity(
    password.length > 0 && !differsFromUserId ? "Password must not equal your user ID." : ""
  );

  var checks = [
    { id: "pwd_msg1", valid: /[a-z]/.test(password), missing: "Enter 1 or more lower case letter", validText: "Lower case letter included" },
    { id: "pwd_msg2", valid: /[A-Z]/.test(password), missing: "Enter 1 or more upper case letter", validText: "Upper case letter included" },
    { id: "pwd_msg3", valid: /[0-9]/.test(password), missing: "Enter 1 or more number", validText: "Number included" },
    { id: "pwd_msg4", valid: /[!@#$%&*\\.+()_-]/.test(password), missing: "Enter 1 or more special character", validText: "Special character included" },
    { id: "pwd_msg5", valid: password.length >= 8, missing: "Enter at least 8 characters", validText: "At least 8 characters" },
  ];

  var ruleMessage = document.getElementById("pwd_msg6");
  if (ruleMessage) {
    ruleMessage.textContent = password.length === 0 ? "" : "Password must not equal your user ID";
    ruleMessage.className = "";
  }

  var allValid = true;
  checks.forEach(function (check) {
    var message = document.getElementById(check.id);
    if (!message) return;
    message.textContent = password.length === 0 ? "" : (check.valid ? check.validText : check.missing);
    message.className = password.length === 0 ? "" : (check.valid ? "password-valid" : "password-invalid");
    if (!check.valid) allValid = false;
  });

  if (!differsFromUserId) allValid = false;
  checkpwd2();
  return allValid;
}

/* checkpwd2 function will also perform JavaScript validation for both the original password and input values
	Determines that they meet the requirements for Assignment 3 and whether the re-entered password matches the user ID or not
	Checks that if it matches the original password's inputted value
*/
function checkpwd2() {
  var passwordInput = document.getElementById("pwd1");
  var confirmationInput = document.getElementById("pwd2");
  var userIdInput = document.getElementById("userid");
  var message = document.getElementById("pwd2_text");
  if (!passwordInput || !confirmationInput || !userIdInput || !message) return false;

  var password = passwordInput.value;
  var confirmation = confirmationInput.value;
  var userId = userIdInput.value;
  if (confirmation.length === 0) {
    message.textContent = "";
    message.className = "";
    confirmationInput.setCustomValidity("");
    return false;
  }

  var equalsUserId = userId.length > 0 && (password === userId || confirmation === userId);
  var matches = password === confirmation;
  if (equalsUserId) {
    message.textContent = "Neither password may equal your user ID.";
    message.className = "password-invalid";
    confirmationInput.setCustomValidity("Password must not equal your user ID.");
    return false;
  }

  message.textContent = matches ? "Passwords do match!" : "Passwords don't match.";
  message.className = matches ? "password-valid" : "password-invalid";
  confirmationInput.setCustomValidity(matches ? "" : "Passwords must match.");
  return matches;
}

/* Email validation with Regular Expression that will be performed through JavaScript */
function checkemail() {
  e = document.getElementById("email").value;
  if (e.length <= 0) {
    document.getElementById("email_message").innerHTML = "Please enter an email";
  }
  else {
    if (e.match(/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/)) {
      document.getElementById("email_message").innerHTML = "";
    }
    else {
      document.getElementById("email_message").innerHTML = "Fix the email format";
    }
  }
}

/* Name validation that will be performed through JavaScript */
function checkname() {
  f = document.getElementById("fname").value;
  l = document.getElementById("lname").value;
  if (f.length <= 0 && l.length <= 0) {
    document.getElementById("name_message").innerHTML = "Enter your name";
  }
  /* Perform validation with different messages based on the name requirements for Assignment 3 */
  else {
    if (f.match(/^[A-Za-z'-]{1,30}$/) && l.match(/^[A-Za-z'-]{1,30}$/)) {
      document.getElementById("name_message").innerHTML = "";
    }
    else if (!/^[A-Za-z'-]{1,30}$/.test(f) && /^[A-Za-z'-]{1,30}$/.test(l)) {
      document.getElementById("name_message").innerHTML = "Fix first name";
    }
    else if (/^[A-Za-z'-]{1,30}$/.test(f) && !/^[A-Za-z'-]{1,30}$/.test(l)) {
      document.getElementById("name_message").innerHTML = "Fix last name";
    }
    else {
	document.getElementById("name_message").innerHTML = "Please fix your name";
    }
  }
}

/* User ID validation that will be performed through JavaScript */
function checkuser() {
  u = document.getElementById("userid").value;
  if (u.length <= 0) {
    document.getElementById("user_message").innerHTML = "Enter user ID";
  }
  else {
    if (u.match(/^(?!\d)[A-Za-z0-9_-]{5,20}$/)) {
      document.getElementById("user_message").innerHTML = "";
    }
    else {
      document.getElementById("user_message").innerHTML = "Fix user ID format";
    }
  }
}

/* The checkdob JavaScript function will validate the inputted birth date
	Determines if the entered date is either more than 120 years ago, exactly 120 years ago, or less than 120 years ago
	I used AI (ChatGPT) to assist with some of the checkdob JavaScript function
*/
function checkdob() {
  var dobInput = document.getElementById("dob");
  var message = document.getElementById("dob_message");
  if (!dobInput || !message) return false;

  var value = dobInput.value;
  if (value.length === 0) {
    message.textContent = "";
    dobInput.setCustomValidity("");
    return false;
  }

  var parts = value.split("-");
  var birthDate = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (parts.length !== 3 || birthDate.getFullYear() !== Number(parts[0]) ||
      birthDate.getMonth() !== Number(parts[1]) - 1 || birthDate.getDate() !== Number(parts[2])) {
    message.textContent = "Enter a valid date of birth.";
    dobInput.setCustomValidity("Enter a valid date of birth.");
    return false;
  }

  var today = new Date();
  today.setHours(0, 0, 0, 0);
  if (birthDate > today) {
    message.textContent = "Date of birth cannot be in the future.";
    dobInput.setCustomValidity("Date of birth cannot be in the future.");
    return false;
  }

  var cutoff = new Date(today.getFullYear() - 120, today.getMonth(), today.getDate());
  if (cutoff.getMonth() !== today.getMonth()) {
    cutoff = new Date(today.getFullYear() - 120, today.getMonth() + 1, 0);
  }

	/* Change HTML input if more than 120 years ago */
  if (birthDate < cutoff) {
    message.textContent = "More than 120 years old.";
    dobInput.setCustomValidity("Date of birth must be no more than 120 years ago.");
    return false;
  }

	/* If less than or exactly within 120 years, the birthday is good */
  if (birthDate.getTime() === cutoff.getTime()) {
    message.textContent = "Exactly 120 years old.";
  } else {
    message.textContent = "Less than 120 years old.";
  }
  dobInput.setCustomValidity("");
  return true;
}

/* reviewform JavaScript function will determine whether the validation tests for the ADVANCED editing pass or fail
	This will be done by clicking the VALIDATION button
	Once clicked, the SUBMIT button will appear or stay disabled whether all validation tests pass or fail
*/
// Validate the form and show one success or failure alert.
function reviewform() {
  error_flag = "0";
  checkdob();
  pwdentry();
  checkpwd2();
  checkemail();
  checkuser();
  checkname();
  // etc...
  console.log("Error flag: "+error_flag);
  if (error_flag == "1") {
    alert("Fix the errors");
  }
  else {
    document.getElementById("submit").disabled = false;
  }
}

/* Inputted values in the form will be grabbed when the REVIEW button is clicked, calling the grabdata1() function
  grabdata1 function will be referenced in the onclick attribute in the <button type="button"> tag
*/

function grabdata1() {
  var form = document.getElementById("makeaccount");
  if (!form) return;

  var rows = [];
  Array.prototype.forEach.call(form.elements, function (field) {
    if (!field.name || field.disabled || ["button", "submit", "reset", "password"].indexOf(field.type) !== -1) return;
    if ((field.type === "checkbox" || field.type === "radio") && !field.checked) return;

    var labelText = "";
    if (field.id) {
      var label = form.querySelector('label[for="' + field.id + '"]');
      if (label) labelText = label.textContent.trim();
    }
    if (!labelText && field.type === "radio") {
      var radioGroup = form.querySelector('input[type="radio"][name="' + field.name + '"]');
      var groupLabel = radioGroup && radioGroup.closest("td") ? radioGroup.closest("td").previousElementSibling : null;
      if (groupLabel) labelText = groupLabel.textContent.trim();
    }
    if (!labelText) labelText = field.name;

    var value = field.type === "checkbox" ? field.value : field.value.trim();
    if (value !== "") rows.push({ label: labelText, value: value });
  });

  displayformdata(rows);
}

/* displayformdata function will be called in the <p></p> tag after the table
  The user's input values from the form will be rendered and displayed
*/

function displayformdata(rows) {
  var output = document.getElementById("displayformdata");
  if (!output) return;

  output.replaceChildren();
  if (rows.length === 0) {
    output.textContent = "No form values to review.";
    return;
  }

  rows.forEach(function (row, index) {
    var label = document.createElement("strong");
    label.textContent = row.label + ": ";
    output.appendChild(label);
    output.appendChild(document.createTextNode(row.value));
    if (index < rows.length - 1) output.appendChild(document.createElement("br"));
  });
}
