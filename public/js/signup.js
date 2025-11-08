// const { responce } = require("express")

let inputs = document.querySelectorAll(".signup-inputs")
let create = document.getElementById("create")
let fullname = document.getElementById("fullname")
let email = document.getElementById("email")
let number = document.getElementById("number")
let appname = document.getElementById("appname")
let password = document.getElementById("password")
// let imgurl = document.getElementById("imgurl")
let cpassword = document.getElementById("cpassword")
let overlay = document.getElementById("overlay")
let next = document.getElementById("next")
let modal = document.querySelector(".modal-backdrop")
let detail = document.querySelector('.detail')
let otp;
let file;
// imgurl.addEventListener("change" ,(e)=>{
//     file = e.target.files[0]
// })
next.addEventListener("click", () => {
    for (const input of inputs) {
        input.classList.remove("border-red-500", "worngAnimation")
        if (input.value.trim() == "") {
            input.classList.add("border-red-500", "worngAnimation")
            return
        }
    }
    const emailValue = email.value.trim();
    // Basic email validation
    if (!emailValue.includes("@") || emailValue.split("@").length !== 2 || !/\.[a-z]{2,}$/.test(emailValue)) {
        email.classList.add("border-red-500", "worngAnimation");
        return;
    }
    // const imgurlValue = imgurl.value.trim()
    // if (imgurl == "") {
    //     imgurl.classList.add("border-red-500", "worngAnimation");
    //     return;
    // }

    const numberValue = number.value

    if (String(numberValue).length != 10) {

        number.classList.add("border-red-500", "worngAnimation");
        return;
    }

    const passwordValue = password.value.trim()
    const cpasswordValue = cpassword.value.trim()

    if (passwordValue !== cpasswordValue) {
        password.classList.add("border-red-500", "worngAnimation");
        cpassword.classList.add("border-red-500", "worngAnimation");
        return;
    }
    detail.classList.add('hidden')
    modal.classList.remove('hidden')

})
create.addEventListener("click", async () => {
    const passwordValue = password.value.trim()
        const emailValue = email.value.trim();
        const numberValue = number.value


    overlay.classList.remove("hidden")
    overlay.classList.add("flex")

    const data = new FormData();
    data.append("image", file);
    data.append("fullname", fullname.value);
    data.append("passwordValue", passwordValue);
    data.append("emailValue", emailValue);
    data.append("appname", appname.value);
    data.append("numberValue", numberValue);


console.log(file)
    let response = await fetch("/auth/signup", {
        method: "POST",
        body: data
    })
    let apidata = await response.json()
    // otp=apidata.otp
    // console.log(otp)
    inputs.forEach(input => input.value = '')
    overlay.classList.add("hidden")
    overlay.classList.remove("flex")

    window.location.href = apidata.redirect


})

// drag and drop img

const fileInput = document.getElementById('file-input');
const dragarea = document.getElementById("dragarea");
const uploadArea = document.getElementById("drag-zone");
dragarea.addEventListener("click", () => { 
    fileInput.click();
 })

 
uploadArea.addEventListener("dragover", (event) => {
    event.preventDefault();
    uploadArea.classList.add("active");
});


fileInput.addEventListener("change",(e)=>{
    console.log(e.target.files)
     file = e.target.files[0];
    previewFile(e.target.files[0])
})

uploadArea.addEventListener("dragleave", (event) => {
    event.preventDefault();
    uploadArea.classList.remove("active");
});

uploadArea.addEventListener("drop", (event) => {
    event.preventDefault();
    file = event.dataTransfer.files[0];
   
    uploadArea.classList.remove("active");
    previewFile(file);
});


function previewFile(file) {
    console.log(file)
    const fileReader = new FileReader();
    fileReader.onload = () => {
        const imgURL = fileReader.result;

        document.querySelector("#profile-preview").src = imgURL;
    };
    fileReader.readAsDataURL(file);
}
