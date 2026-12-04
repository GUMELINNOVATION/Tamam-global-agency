const container = document.getElementById("container");
const registerButton = document.getElementById("register");
const loginButton = document.getElementById("login-btn");
const mobileRegisterButton = document.getElementById("mobile-register");
const mobileLoginButton = document.getElementById("mobile-login");

if (container && registerButton) {
  registerButton.addEventListener("click", () => {
    container.classList.add("active");
  });
}

if (container && loginButton) {
  loginButton.addEventListener("click", () => {
    container.classList.remove("active");
  });
}

if (container && mobileRegisterButton) {
  mobileRegisterButton.addEventListener("click", () => {
    container.classList.add("active");
  });
}

if (container && mobileLoginButton) {
  mobileLoginButton.addEventListener("click", () => {
    container.classList.remove("active");
  });
}

const signupButton = document.getElementById("signup-btn");
const signinButton = document.getElementById("signin-btn");
const returnToHome = () => {
  window.location.href = "index-home.html";
};

signupButton?.addEventListener("click", returnToHome);
signinButton?.addEventListener("click", returnToHome);
