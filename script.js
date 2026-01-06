let users = JSON.parse(localStorage.getItem("users")||"[]");

function showSignup(){
 loginDiv.classList.add("hidden");
 signupDiv.classList.remove("hidden");
}

function showLogin(){
 signupDiv.classList.add("hidden");
 loginDiv.classList.remove("hidden");
}

function signup(){
 const u=newUsername.value.trim();
 const p=newPassword.value;
 const s=schoolName.value;
 const f=favBook.value;
 if(!u||!p){msgShow("Required","error");return;}
 if(users.find(x=>x.username===u)){msgShow("Exists","error");return;}
 users.push({username:u,password:p,school:s,favBook:f});
 localStorage.setItem("users",JSON.stringify(users));
 msgShow("Signup success","success");
 showLogin();
}

function login(){
 const u=username.value.trim();
 const p=password.value;
 const f=users.find(x=>x.username===u&&x.password===p);
 if(f){localStorage.setItem("currentUser",u);window.location.href="library.html";}
 else msgShow("Invalid","error");
}

function forgotPassword(){
 const u=prompt("Username:");
 const s=prompt("School:");
 const f=prompt("Favourite Book:");
 const user=users.find(x=>x.username===u&&x.school===s&&x.favBook===f);
 if(!user){alert("Mismatch");return;}
 const np=prompt("New Password:");
 if(np){user.password=np;localStorage.setItem("users",JSON.stringify(users));alert("Reset");}
}

function msgShow(t,type){
 msg.innerText=t;
 msg.className="message "+type;
 msg.style.display="block";
 setTimeout(()=>msg.style.display="none",3000);
}