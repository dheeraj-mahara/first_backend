let profile = document.querySelector(".profile");
let Schem = document.querySelector(".Schem");
let Data = document.querySelector(".Data");
let Auth = document.querySelector(".Auth");
let profiledata = document.querySelector(".profiledata");
let schemdata = document.querySelector(".schemdata");
let authdata = document.querySelector(".authdata");
let datapanel = document.querySelector(".datapanel");
let keyicon = document.querySelector(".keyicon")
let keybox = document.querySelector(".keybox")
let copykeybtn = document.querySelector(".copykeybtn")
let downprofile = document.querySelector(".downprofile")

const copyButton = document.getElementById('copyButton');
const apikeyInput = document.getElementById('apikeyInput');
const logcut = document.querySelector('.logcut');

const logbox = document.querySelector('.logbox');
const leftarrow = document.querySelector('.leftarrow');
const leftbox = document.querySelector('.leftbox');


logcut.addEventListener("click",()=>{
logbox.classList.add('hidden')

})
leftarrow.addEventListener("click", () => {
  leftbox.classList.toggle('show');
  // leftbox.style.tranform="translate(0%)"
    // console.log('asd');
});





downprofile.addEventListener('click',()=>{
  logbox.classList.remove('hidden')

  
})

copyButton.addEventListener('click', function () {
  apikeyInput.select();

  try {
    document.execCommand('copy');
    // alert('API Key copied to clipboard!');
    copyButton.value="copied!"
        const originalTExt = copyButton.innerText;

     setTimeout(() => {
      copyButton.value ='copy';
    }, 1500);
  } catch (err) {
    console.error('Oops, unable to copy', err);
  }
});


keyicon.addEventListener("click", () => {
  keybox.classList.toggle('hidden')
keyicon.innerHTML = keyicon.innerHTML === '❌' ? '🔑' : '❌';
})

function activbtn(chandbtn, changredata) {
  [profile, Schem, Data, Auth].forEach(element => {
    element.classList.remove("bg-blue-700");
     leftbox.classList.add('show');
  });
  chandbtn.classList.add("bg-blue-700");

  [profiledata, schemdata, authdata, datapanel].forEach(data => {
    data.classList.add("hidden");
  });
  changredata.classList.remove("hidden");
}

Data.addEventListener("click", () => activbtn(Data, datapanel));
Schem.addEventListener("click", () => activbtn(Schem, schemdata));
Auth.addEventListener("click", () => activbtn(Auth, authdata));
profile.addEventListener("click", () => activbtn(profile, profiledata));

let month =document.querySelector('.month')
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        month.innerHTML = `${months[new Date().getMonth()]}`



function copycode(btn) {
  const codelement = btn.nextElementSibling.querySelector('code');
  const codeText = codelement.innerText;

  navigator.clipboard.writeText(codeText).then(() => {
    const originalTExt = btn.innerText;
    btn.innerText = 'Copied!'

    setTimeout(() => {
      btn.innerText = originalTExt;
    }, 1500);
  }).catch(err => {
    console.error("text not copy ", err);

  })


}