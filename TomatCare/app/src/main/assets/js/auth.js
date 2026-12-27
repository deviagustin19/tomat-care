
const loginBox = document.getElementById("loginBox");
const registerBox = document.getElementById("registerBox");
const recoveryBox = document.getElementById("recoveryBox");

const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");
const showLoginFromRecovery = document.getElementById("showLoginFromRecovery");
const forgotBtn = document.getElementById("forgotBtn");
const recoveryForm = document.getElementById("recoveryForm");

const toast = document.getElementById("toast");
let toastTimer;

const currentSession = JSON.parse(localStorage.getItem("tomato_session") || "null");
if(currentSession){
    window.location.replace("beranda.html");
}

function message(text){
    toast.textContent = text;
    toast.style.display = "block";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(()=>{
        toast.style.display = "none";
    },2500);
}

showRegister.onclick = function(e){
    e.preventDefault();
    loginBox.classList.add("hidden");
    registerBox.classList.remove("hidden");
};

showLogin.onclick = function(e){
    e.preventDefault();
    registerBox.classList.add("hidden");
    loginBox.classList.remove("hidden");
};

forgotBtn.onclick = function(e){
    e.preventDefault();
    loginBox.classList.add("hidden");
    registerBox.classList.add("hidden");
    recoveryBox.classList.remove("hidden");
    recoveryForm.reset();
    document.getElementById("recoveryName").focus();
};

showLoginFromRecovery.onclick = function(e){
    e.preventDefault();
    recoveryBox.classList.add("hidden");
    loginBox.classList.remove("hidden");
};

document.getElementById("registerForm").onsubmit = function(e){
    e.preventDefault();

    const nama = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const password = document.getElementById("regPassword").value;
    const confirm = document.getElementById("regConfirm").value;

    if(!nama){
        message(t("auth.nameRequired"));
        return;
    }

    if(password.length < 6){
        message(t("auth.passwordMin"));
        return;
    }

    if(password !== confirm){
        message(t("auth.passwordMismatch"));
        return;
    }

    let users;
    try{
        users = JSON.parse(localStorage.getItem("tomato_users") || "[]");
    }catch(error){
        message(t("auth.dataRead"));
        return;
    }

    if(!Array.isArray(users)){
        message(t("auth.dataInvalid"));
        return;
    }

    if(users.some(user=>user.email===email)){
        message(t("auth.emailExists"));
        return;
    }

    users.push({
        nama:nama,
        email:email,
        password:password
    });

    localStorage.setItem("tomato_users",JSON.stringify(users));

    message(t("auth.registered"));

    document.getElementById("registerForm").reset();

    setTimeout(()=>{
        registerBox.classList.add("hidden");
        loginBox.classList.remove("hidden");
    },1200);
};

document.getElementById("loginForm").onsubmit = function(e){
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    let users;
    try{
        users = JSON.parse(localStorage.getItem("tomato_users") || "[]");
    }catch(error){
        message(t("auth.dataRead"));
        return;
    }

    const user = Array.isArray(users) && users.find(u=>
        u.email===email && u.password===password
    );

    if(!user){
        message(t("auth.invalidLogin"));
        return;
    }

    localStorage.setItem("tomato_session",JSON.stringify({
        nama:user.nama,
        email:user.email
    }));

    message(t("auth.loginSuccess"));

    setTimeout(()=>{
        window.location.href="beranda.html";
    },1000);
};

recoveryForm.onsubmit = function(e){
    e.preventDefault();

    const nama = document.getElementById("recoveryName").value.trim().toLowerCase();
    const email = document.getElementById("recoveryEmail").value.trim().toLowerCase();
    const password = document.getElementById("recoveryPassword").value;
    const confirm = document.getElementById("recoveryConfirm").value;

    if(!nama){
        message(t("auth.recoveryNameRequired"));
        return;
    }
    if(password.length < 6){
        message(t("auth.passwordMin"));
        return;
    }
    if(password !== confirm){
        message(t("auth.passwordMismatch"));
        return;
    }

    let users;
    try{
        users = JSON.parse(localStorage.getItem("tomato_users") || "[]");
    }catch(error){
        message(t("auth.dataRead"));
        return;
    }

    if(!Array.isArray(users)){
        message(t("auth.dataInvalid"));
        return;
    }

    const index = users.findIndex(user =>
        user &&
        typeof user.email === "string" &&
        typeof user.nama === "string" &&
        user.email.trim().toLowerCase() === email &&
        user.nama.trim().toLowerCase() === nama
    );
    if(index < 0){
        message(t("auth.recoveryFailed"));
        return;
    }

    const updatedUsers = users.slice();
    updatedUsers[index] = Object.assign({},updatedUsers[index],{password});
    try{
        localStorage.setItem("tomato_users",JSON.stringify(updatedUsers));
    }catch(error){
        message(t("auth.recoverySaveError"));
        return;
    }

    recoveryForm.reset();
    recoveryBox.classList.add("hidden");
    loginBox.classList.remove("hidden");
    document.getElementById("loginEmail").value = email;
    document.getElementById("loginPassword").focus();
    message(t("auth.recoverySaved"));
};
