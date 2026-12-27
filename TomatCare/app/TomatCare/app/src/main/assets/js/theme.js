const THEME_KEY = "tomato_theme";

function getTheme(){
    return localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
}

function getColorTheme(){
    const store = window.TomatoAccountData;
    if(!store){
        return "green";
    }

    const result = store.readCurrent();
    return result.ok && result.value.colorTheme === "tomato" ? "tomato" : "green";
}

function applyColorTheme(){
    const colorTheme = getColorTheme();
    document.documentElement.classList.toggle("tomato-red-theme",colorTheme === "tomato");
    document.documentElement.classList.remove("light-green-theme","light-brown-theme");
}

function setTheme(theme){
    const mode = theme === "dark" ? "dark" : "light";
    localStorage.setItem(THEME_KEY, mode);
    document.documentElement.classList.toggle("dark-theme", mode === "dark");
}

setTheme(getTheme());
applyColorTheme();

window.addEventListener("tomato-account-data-changed",applyColorTheme);

window.addEventListener("storage", event => {
    if(event.key === THEME_KEY){
        document.documentElement.classList.toggle(
            "dark-theme",
            event.newValue === "dark"
        );
    }
    if(event.key === "tomato_account_data"){
        applyColorTheme();
    }
});
