// Password validation and confirmation messages for indexcopy.html.
var firstnameflag = 1; // 1 = First Name invalid; 0 = valid.
var submitClicked = false;
function setup() {
  pwdentry();
  checkpwd2();
  checkdob();
  grabdata1();
}

// Date-of-birth age validation: reject future dates and dates more than 120 years ago.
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

  if (birthDate < cutoff) {
    message.textContent = "More than 120 years old.";
    dobInput.setCustomValidity("Date of birth must be no more than 120 years ago.");
    return false;
  }

  if (birthDate.getTime() === cutoff.getTime()) {
    message.textContent = "Exactly 120 years old.";
  } else {
    message.textContent = "Less than 120 years old.";
  }
  dobInput.setCustomValidity("");
  return true;
}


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

/* Email validation that will be performed through JavaScript */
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

/* Validate the first and last names and keep the First Name flag current. */
function checkname() {
  var firstNameInput = document.getElementById("fname");
  var lastNameInput = document.getElementById("lname");
  var message = document.getElementById("name_message");
  if (!firstNameInput || !lastNameInput) return false;

  var firstValid = setupCookie();
  var lastValid = /^[A-Za-z'-]{1,30}$/.test(lastNameInput.value);

  if (message) {
    if (!firstNameInput.value && !lastNameInput.value) {
      message.textContent = "Enter your name";
    } else if (!firstValid && lastValid) {
      message.textContent = "Fix first name";
    } else if (firstValid && !lastValid) {
      message.textContent = "Fix last name";
    } else if (!firstValid && !lastValid) {
      message.textContent = "Please fix your name";
    } else {
      message.textContent = "";
    }
  }

  checkflags();
  return firstValid && lastValid;
}

// Return whether the First Name validation flag is clear.
function checkflags() {
  return firstnameflag === 0;
}


// Render the collected form values in the review paragraph.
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

// Collect the current form values when REVIEW is clicked.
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

function setCookie(cname, cvalue, exdays) {
  var expires = new Date();
  expires.setTime(expires.getTime() + (exdays * 24 * 60 * 60 * 1000));
  try {
    document.cookie = encodeURIComponent(cname) + "=" + encodeURIComponent(cvalue) +
      ";expires=" + expires.toUTCString() + ";path=/;SameSite=Lax";
  } catch (error) {
    // Continue with web storage when cookies are unavailable (for example, file:// pages).
  }

  try {
    var storageKey = "medicalFormCookie_" + cname;
    if (exdays < 0 || cvalue === "") {
      localStorage.removeItem(storageKey);
    } else {
      localStorage.setItem(storageKey, cvalue);
    }
  } catch (error) {
    // Storage may be unavailable; the cookie attempt above still stands.
  }
}

// Save the current First Name only when its input rule is satisfied.
function setupCookie() {
  var firstNameInput = document.getElementById("fname");
  if (!firstNameInput) {
    firstnameflag = 1;
    return false;
  }

  var firstName = firstNameInput.value;
  var valid = /^[A-Za-z'-]{1,30}$/.test(firstName);
  firstnameflag = valid ? 0 : 1;
  firstNameInput.setCustomValidity(valid ? "" : "Enter 1 to 30 letters, hyphens, or apostrophes.");

  if (valid) setCookie("fname", firstName, 1);
  return valid;
}

function getCookie(cname) {
  var name = encodeURIComponent(cname) + "=";
  var cookies = "";
  try {
    cookies = document.cookie;
  } catch (error) {
    cookies = "";
  }
  cookies = cookies.split(";");

  for (var i = 0; i < cookies.length; i++) {
    var cookie = cookies[i].trim();
    if (cookie.indexOf(name) === 0) {
      try {
        return decodeURIComponent(cookie.substring(name.length));
      } catch (error) {
        break;
      }
    }
  }

  try {
    return localStorage.getItem("medicalFormCookie_" + cname) || "";
  } catch (error) {
    return "";
  }
}

function checkCookie() {
  var firstNameInput = document.getElementById("fname");
  if (!firstNameInput) {
    firstnameflag = 1;
    return false;
  }

  var savedFirstName = getCookie("fname");
  if (!savedFirstName) return false;

  var message = "Welcome back " + savedFirstName + ".\nPress OK to confirm or Cancel if this isn't " + savedFirstName + ".";
  if (confirm(message)) {
    firstNameInput.value = savedFirstName;
    checkname();
    return firstnameflag === 0;
  }

  setCookie("fname", "", -1);
  firstnameflag = 1;
  return false;
}

function markSubmitClicked() {
  submitClicked = true;
  setCookie("fname_prompt_after_submit", "1", 1);
  try {
    sessionStorage.setItem("fname_prompt_after_submit", "1");
  } catch (error) {
    // Use the cookie or window.name fallback.
  }
  var nameMarker = "|fname_prompt_after_submit|";
  if (window.name.indexOf(nameMarker) === -1) window.name += nameMarker;
}

function checkCookieAfterSubmit() {
  var nameMarker = "|fname_prompt_after_submit|";
  var shouldPrompt = submitClicked ||
    getCookie("fname_prompt_after_submit") === "1" ||
    window.name.indexOf(nameMarker) !== -1;
  try {
    shouldPrompt = shouldPrompt || sessionStorage.getItem("fname_prompt_after_submit") === "1";
    sessionStorage.removeItem("fname_prompt_after_submit");
  } catch (error) {
    // Use the in-memory, cookie, or window.name fallback.
  }
  window.name = window.name.split(nameMarker).join("");
  if (!shouldPrompt) return false;

  submitClicked = false;
  setCookie("fname_prompt_after_submit", "", -1);
  if (!checkCookie()) {
    alert("No saved First Name cookie was found.");
    return false;
  }
  return true;
}
