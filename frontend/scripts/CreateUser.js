const registerForm = document.querySelector("#register-form");
const fullnameInput = document.querySelector("#fullname");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");

registerForm.addEventListener("submit" , async (e) => {
    e.preventDefault(); //--> stops browser's default behaviour 
     console.log("Form Sumbited");

     const newUSer = {
        fullname: fullnameInput.value,
        email: emailInput.value.toLowerCase(),
        password: passwordInput.value,
     };
     console.log(newUSer);

     //!SEND NEWUSER TO DATABASE
     await fetch("https://js-project-9gxf.onrender.com/users",{
      method : "POST",
      body : JSON.stringify(newUSer),
      headers :{
         "content-type": "application/json"
      }
     })
     //!NAVIGATE TO ALL USERS PAGE
     window.location.href = "AllUsers.html"
     
});




