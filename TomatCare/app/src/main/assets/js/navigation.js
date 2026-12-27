function checkPage(page){
    const session = JSON.parse(localStorage.getItem("tomato_session") || "null");
    if(!session){
        window.location.href = "index.html";
        return false;
    }

    window.location.href = page;
    return false;
}

function goProfile(){
    checkPage("tentang.html");
}

const menuToggle = document.getElementById("menuToggle");
const appSidebar = document.getElementById("appSidebar");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");

function setSidebarOpen(open){
    document.body.classList.toggle("sidebar-open",open);
    if(menuToggle){
        menuToggle.setAttribute("aria-expanded",String(open));
    }
    if(sidebarBackdrop){
        sidebarBackdrop.hidden = !open;
    }
}

if(menuToggle && appSidebar && sidebarBackdrop){
    menuToggle.addEventListener("click",function(){
        setSidebarOpen(!document.body.classList.contains("sidebar-open"));
    });

    sidebarBackdrop.addEventListener("click",function(){
        setSidebarOpen(false);
    });

    appSidebar.addEventListener("click",function(event){
        if(event.target.closest("a") && window.innerWidth < 900){
            setSidebarOpen(false);
        }
    });

    document.addEventListener("keydown",function(event){
        if(event.key === "Escape"){
            setSidebarOpen(false);
        }
    });

    window.addEventListener("resize",function(){
        if(window.innerWidth >= 900){
            setSidebarOpen(false);
        }
    });
}

const sidebarLogout = document.getElementById("sidebarLogout");
if(sidebarLogout){
    sidebarLogout.addEventListener("click",function(){
        setSidebarOpen(false);
        const logoutButton = document.getElementById("logoutButton");
        if(logoutButton){
            logoutButton.click();
        }else{
            window.location.href = "tentang.html#sidebarLogout";
        }
    });
}

if(window.location.hash === "#sidebarLogout"){
    const logoutButton = document.getElementById("logoutButton");
    if(logoutButton){
        logoutButton.click();
    }
}
