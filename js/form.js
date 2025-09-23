let run = document.getElementById("run");
let userName = document.getElementById("name");
let password = document.getElementById("password");
let nameMessage = document.querySelector(".name_message");
let passwordMessage = document.querySelector(".password_message");
let WelcomeMessage = document.querySelector(".Welcome_message");
let regex = /^[a-zA-Z0-9-_]{3,20}$/;
const toggleBtn = document.getElementById("togglePassword");
let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;



// start funtion check input userName 
function checkUserName(){
      if (userName.value.trim() !== "") {
            if (userName.value.trim().length >= 3 && userName.value.trim().length  < 20) {
                    if (regex.test(userName.value.trim())) {
                                        nameMessage.innerHTML =  `الحقل صالح <i class="fa-solid fa-circle-check" style="color:green;"></i>`;
                                        nameMessage.className = "success";
                        return  true;
                    }else{
                       nameMessage.innerHTML =  ` اسم المستخدم غير صالح (فيه رموز الرموز المتاحه )( _ -) )
                       <i style="color:red" class="fa-solid fa-circle-xmark"></i> `
                               
                       nameMessage.className = "error";
                    }
            }else{
                nameMessage.innerHTML = ` حرف علي الاقل 3 حروف واكبر حاجه 20 
                <i class="fa-solid fa-triangle-exclamation" style="color: orange;"></i> `;
                         
                nameMessage.className = "warning";

            }
              
         } else {
        nameMessage.innerHTML =`الحقل مطلوب 
                    <i style="color:red" class="fa-solid fa-circle-xmark"></i>`
        nameMessage.className = "error";
     return  false;
    }
}
// end funtion check input userName 



// start funtion check input password 
function checkPassword(){
    if (password.value.trim() !== "") {
         if (password.value.trim().length >= 8 ) {
                if (passwordRegex.test(password.value.trim())) {
                        passwordMessage.innerHTML = `كلمة المرور قوية <i class="fa-solid fa-circle-check" style="color:green;"></i>`;
                        passwordMessage.className = "success";
                         return true;
                } else {
                    passwordMessage.innerHTML = `كلمة المرور ضعيفة (لازم تحتوي على حرف كبير، صغير، رقم، ورمز خاص) 
                    <i class="fa-solid fa-triangle-exclamation" style="color: orange;"></i>`;
                    passwordMessage.className = "warning";
                }

         } else {
            passwordMessage.innerHTML =  ` ادخل علي الاقل 8 ارقام  
           <i class="fa-solid fa-triangle-exclamation" style="color: orange;"></i>`;
           passwordMessage.className = "warning";
        }
        
    } else {
         passwordMessage.innerHTML =`كلمة المرور مطلوبة  
                    <i style="color:red" class="fa-solid fa-circle-xmark"></i>`
        passwordMessage.className = "error";
        return false;
    }
    
}
// end funtion check input password 


userName.onblur = checkUserName;
password.onblur = checkPassword;






// start click in th check input password or text 
toggleBtn.addEventListener("click" , function(){
   let isPassword = password.type === "password";
        password.type = isPassword ? "text" : "password";

      toggleBtn.innerHTML = isPassword
      ?'<i class="fa-regular fa-eye"></i>'
      :'<i class="fa-regular fa-eye-slash"></i>';
});
// end click in th check input password or text 




run.addEventListener("click",function(event){
    event.preventDefault()
    const  userValid   = checkUserName()
    const  passValid   = checkPassword()
    if (userValid && passValid) {
        WelcomeMessage.innerHTML = `welcome to website MR: ${userName.value}`;
        WelcomeMessage.className = "scal";
  // خليه يحول بعد 2 ثانية
    setTimeout(() => {
    location.href = '../crud.html';
    }, 5000);
    }else{
       console.log("no");
    }
    });










// Focus function to show and hide the input
// window.onload = function () {
//     nameInput.focus();
//     nameInput.style.cssText=`outline: 2px solid goldenrod;`
    
//     nameInput.onclick= function (){
//         nameInput.style.outline ='none';

//     }
// };
