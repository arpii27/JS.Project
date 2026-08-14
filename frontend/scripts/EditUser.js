const editForm = document.querySelector("#edit-form");
const fullnameInput = document.querySelector("#fullname");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");

 let param=  new URLSearchParams(window.location.search);
 let id = param.get("id");

async function getEditUser(){
 let resp = await fetch(`http://localhost:9000/users/${id}`);
 let data = await resp.json();
 console.log(data);

 fullnameInput.value = data.fullname;
 emailInput.value = data.email;
 passwordInput.value = data.password;
 

}
getEditUser()

editForm.addEventListener("submit",async (e)=>{
      e.preventDefault();

      let updatedData = {
        fullname:fullnameInput.value,
        email:emailInput.value.toLowerCase(),
        password:passwordInput.value,
      };

      await fetch(`https://js-project-9gxf.onrender.com/users/${id}`, {
        method: "PUT",
        body:JSON.stringify(updatedData),
        headers:{
            "content-type":"application/json",
        },
      });
      window.location.href = "AllUsers.html"
});
