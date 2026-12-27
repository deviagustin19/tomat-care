const accountSession = (() => {
    try{
        return JSON.parse(localStorage.getItem("tomato_session") || "null");
    }catch(error){
        return null;
    }
})();

if(!accountSession){
    window.location.replace("index.html");
}else{
    const profileName = document.getElementById("profileName");
    const profileEmail = document.getElementById("profileEmail");
    const userInitial = document.getElementById("userInitial");
    const profileForm = document.getElementById("profileForm");
    const passwordForm = document.getElementById("passwordForm");
    const profileStatus = document.getElementById("profileStatus");
    const passwordStatus = document.getElementById("passwordStatus");
    const languageSelect = document.getElementById("languageSelect");
    const themeToggle = document.getElementById("themeToggle");
    const reminderIntervalSelect = document.getElementById("reminderIntervalSelect");
    const colorThemeSelect = document.getElementById("colorThemeSelect");
    const reminderNextLabel = document.getElementById("reminderNextLabel");
    const plantForm = document.getElementById("plantForm");
    const noteForm = document.getElementById("noteForm");
    const profilePhotoInput = document.getElementById("profilePhotoInput");
    const profilePhotoImage = document.getElementById("profilePhotoImage");
    const logoutModal = document.getElementById("logoutModal");
    const cancelLogout = document.getElementById("cancelLogout");

    function readAccounts(){
        try{
            const accounts = JSON.parse(localStorage.getItem("tomato_users") || "[]");
            return Array.isArray(accounts) ? accounts : null;
        }catch(error){
            return null;
        }
    }

    function showStatus(element, key){
        element.dataset.translationKey = key;
        element.dataset.translationValues = "{}";
        element.textContent = t(key);
        element.classList.add("is-visible");
    }

    function showFeatureStatus(element,key,values){
        element.dataset.translationKey = key;
        element.dataset.translationValues = JSON.stringify(values || {});
        element.textContent = t(key,values);
        element.classList.add("is-visible");
    }

    function updateProfileDisplay(){
        const name = accountSession.nama || "";
        const parts = name.trim().split(/\s+/).filter(Boolean);
        userInitial.textContent = parts.slice(0,2)
            .map(part => part.charAt(0).toLocaleUpperCase())
            .join("") || "T";
        profileName.textContent = name || accountSession.email || "-";
        profileEmail.textContent = accountSession.email || "-";
        document.getElementById("profileNameInput").value = name;
    }

    function toggleForm(buttonId, form){
        const button = document.getElementById(buttonId);
        button.addEventListener("click",function(){
            const open = form.hidden;
            form.hidden = !open;
            button.setAttribute("aria-expanded",String(open));
            if(open){
                if(buttonId === "toggleProfileForm"){
                    document.getElementById("profileNameInput").value = accountSession.nama || "";
                }else{
                    form.reset();
                }
                const status = document.getElementById(
                    buttonId === "toggleProfileForm" ? "profileStatus" : "passwordStatus"
                );
                status.classList.remove("is-visible");
                delete status.dataset.translationKey;
                delete status.dataset.translationValues;
                const input = form.querySelector("input");
                if(input){
                    input.focus();
                }
            }
        });
    }

    function closeForm(buttonId,form){
        form.hidden = true;
        document.getElementById(buttonId).setAttribute("aria-expanded","false");
        document.getElementById(buttonId).focus();
    }

    function isRecord(value){
        return value !== null && typeof value === "object" && !Array.isArray(value);
    }

    function isDateString(value){
        if(typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)){
            return false;
        }
        const parts = value.split("-").map(Number);
        const date = new Date(Date.UTC(parts[0],parts[1] - 1,parts[2]));
        return date.getUTCFullYear() === parts[0] &&
            date.getUTCMonth() === parts[1] - 1 &&
            date.getUTCDate() === parts[2];
    }

    function isValidFeatureData(data){
        if(!isRecord(data)){
            return false;
        }
        if(data.reminder !== undefined && data.reminder !== null &&
            (!isRecord(data.reminder) ||
            ![3,7].includes(data.reminder.intervalDays) ||
            !Number.isFinite(data.reminder.nextDueAt))){
            return false;
        }
        if(data.colorTheme !== undefined &&
            !["green","tomato","light-green","light-brown"].includes(data.colorTheme)){
            return false;
        }
        if(data.plants !== undefined && (!Array.isArray(data.plants) ||
            !data.plants.every(plant => isRecord(plant) &&
                typeof plant.id === "string" &&
                typeof plant.name === "string" &&
                isDateString(plant.plantedAt)))){
            return false;
        }
        if(data.notes !== undefined && (!Array.isArray(data.notes) ||
            !data.notes.every(note => isRecord(note) &&
                typeof note.id === "string" &&
                typeof note.text === "string" &&
                isDateString(note.date)))){
            return false;
        }
        if(data.profilePicture !== undefined &&
            (typeof data.profilePicture !== "string" ||
            data.profilePicture.length > 200000 ||
            !data.profilePicture.startsWith("data:image/jpeg;base64,"))){
            return false;
        }
        return true;
    }

    function readFeatureData(statusElement){
        const result = window.TomatoAccountData.readCurrent();
        if(!result.ok || !isValidFeatureData(result.value)){
            const key = result.ok ? "account.featureDataInvalid" : "account.featureStorageError";
            showFeatureStatus(statusElement || document.getElementById("settingsStatus"),key);
            return null;
        }
        return result.value;
    }

    function updateFeatureData(updater,statusElement,successKey){
        const current = readFeatureData(statusElement);
        if(!current){
            return false;
        }
        const result = window.TomatoAccountData.updateCurrent(function(data){
            if(!isValidFeatureData(data)){
                throw new Error("Invalid account feature data");
            }
            updater(data);
        });
        if(!result.ok){
            const key = result.code === "data-invalid"
                ? "account.featureDataInvalid"
                : "account.featureStorageError";
            showFeatureStatus(statusElement,key);
            return false;
        }
        refreshFeatureViews(result.value);
        showFeatureStatus(statusElement,successKey);
        return true;
    }

    function localDateValue(date){
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2,"0");
        const day = String(date.getDate()).padStart(2,"0");
        return year + "-" + month + "-" + day;
    }

    function formatDate(value){
        if(!isDateString(value)){
            return value;
        }
        const parts = value.split("-").map(Number);
        return new Date(parts[0],parts[1] - 1,parts[2]).toLocaleDateString(
            getLanguage() === "en" ? "en-US" : "id-ID",
            {year:"numeric",month:"short",day:"numeric"}
        );
    }

    function calculatePlantAge(value){
        if(!isDateString(value)){
            return -1;
        }
        const parts = value.split("-").map(Number);
        const planted = Date.UTC(parts[0],parts[1] - 1,parts[2]);
        const today = new Date();
        const todayUtc = Date.UTC(today.getFullYear(),today.getMonth(),today.getDate());
        return Math.floor((todayUtc - planted) / 86400000);
    }

    function createEntryId(){
        return Date.now().toString(36) + Math.random().toString(36).slice(2,9);
    }

    function updateProfilePicture(value){
        const hasPhoto = typeof value === "string" &&
            value.startsWith("data:image/jpeg;base64,");
        profilePhotoImage.hidden = !hasPhoto;
        if(hasPhoto){
            profilePhotoImage.src = value;
        }else{
            profilePhotoImage.removeAttribute("src");
        }
        document.getElementById("userInitial").hidden = hasPhoto;
        document.getElementById("removeProfilePhoto").hidden = !hasPhoto;
    }

    function compressProfilePicture(file){
        return new Promise(function(resolve,reject){
            const reader = new FileReader();
            reader.onerror = function(){
                reject(new Error("file-read"));
            };
            reader.onload = function(){
                const image = new Image();
                image.onerror = function(){
                    reject(new Error("image-decode"));
                };
                image.onload = function(){
                    if(!image.width || !image.height ||
                        image.width * image.height > 12000000){
                        reject(new Error("image-dimensions"));
                        return;
                    }

                    const scale = Math.min(1,320 / Math.max(image.width,image.height));
                    const canvas = document.createElement("canvas");
                    canvas.width = Math.max(1,Math.round(image.width * scale));
                    canvas.height = Math.max(1,Math.round(image.height * scale));
                    const context = canvas.getContext("2d");
                    if(!context){
                        reject(new Error("canvas"));
                        return;
                    }
                    context.fillStyle = "#ffffff";
                    context.fillRect(0,0,canvas.width,canvas.height);
                    context.drawImage(image,0,0,canvas.width,canvas.height);

                    try{
                        let quality = 0.82;
                        let dataUrl = canvas.toDataURL("image/jpeg",quality);
                        while(dataUrl.length > 200000 && quality > 0.5){
                            quality -= 0.1;
                            dataUrl = canvas.toDataURL("image/jpeg",quality);
                        }
                        if(dataUrl.length > 200000){
                            reject(new Error("compressed-size"));
                            return;
                        }
                        resolve(dataUrl);
                    }catch(error){
                        reject(error);
                    }
                };
                image.src = String(reader.result);
            };
            reader.readAsDataURL(file);
        });
    }

    function createActionButton(labelKey,className,handler){
        const button = document.createElement("button");
        button.type = "button";
        button.className = className;
        button.textContent = t(labelKey);
        button.addEventListener("click",handler);
        return button;
    }

    function addFeatureActions(item,editHandler,deleteHandler){
        const actions = document.createElement("div");
        actions.className = "feature-item-actions";
        actions.append(
            createActionButton("account.edit","secondary-button",editHandler),
            createActionButton("account.delete","delete-btn",deleteHandler)
        );
        item.appendChild(actions);
    }

    function renderPlants(plants){
        const list = document.getElementById("plantList");
        list.replaceChildren();
        if(plants.length === 0){
            const empty = document.createElement("p");
            empty.className = "feature-empty";
            empty.textContent = t("account.noPlants");
            list.appendChild(empty);
            return;
        }

        plants.forEach(plant => {
            const item = document.createElement("article");
            item.className = "feature-item";
            const name = document.createElement("h4");
            name.textContent = plant.name;
            const planted = document.createElement("p");
            planted.textContent = t("account.plantDate") + ": " + formatDate(plant.plantedAt);
            const age = document.createElement("p");
            const days = calculatePlantAge(plant.plantedAt);
            age.textContent = days === 1
                ? t("account.plantAgeOne")
                : t("account.plantAge",{count:Math.max(0,days)});
            item.append(name,planted,age);
            addFeatureActions(item,function(){
                document.getElementById("plantId").value = plant.id;
                document.getElementById("plantNameInput").value = plant.name;
                document.getElementById("plantDateInput").value = plant.plantedAt;
                document.getElementById("plantSubmit").textContent = t("account.updatePlant");
                document.getElementById("cancelPlantEdit").hidden = false;
                document.getElementById("plantNameInput").focus();
            },function(){
                if(updateFeatureData(data => {
                    data.plants = data.plants.filter(entry => entry.id !== plant.id);
                },
                    document.getElementById("plantStatus"),"account.plantDeleted") &&
                    document.getElementById("plantId").value === plant.id){
                    resetPlantForm();
                }
            });
            list.appendChild(item);
        });
    }

    function renderNotes(notes){
        const list = document.getElementById("noteList");
        list.replaceChildren();
        if(notes.length === 0){
            const empty = document.createElement("p");
            empty.className = "feature-empty";
            empty.textContent = t("account.noNotes");
            list.appendChild(empty);
            return;
        }

        notes.slice().sort((left,right) => right.date.localeCompare(left.date)).forEach(note => {
            const item = document.createElement("article");
            item.className = "feature-item";
            const date = document.createElement("time");
            date.dateTime = note.date;
            date.textContent = formatDate(note.date);
            const text = document.createElement("p");
            text.className = "feature-note-text";
            text.textContent = note.text;
            item.append(date,text);
            addFeatureActions(item,function(){
                document.getElementById("noteId").value = note.id;
                document.getElementById("noteDateInput").value = note.date;
                document.getElementById("noteTextInput").value = note.text;
                document.getElementById("noteSubmit").textContent = t("account.updateNote");
                document.getElementById("cancelNoteEdit").hidden = false;
                document.getElementById("noteTextInput").focus();
            },function(){
                if(updateFeatureData(data => {
                    data.notes = data.notes.filter(entry => entry.id !== note.id);
                },
                    document.getElementById("noteStatus"),"account.noteDeleted") &&
                    document.getElementById("noteId").value === note.id){
                    resetNoteForm();
                }
            });
            list.appendChild(item);
        });
    }

    function refreshFeatureViews(data){
        const accountData = data || readFeatureData();
        if(!accountData){
            return;
        }
        const reminder = accountData.reminder;
        reminderIntervalSelect.value = reminder ? String(reminder.intervalDays) : "";
        colorThemeSelect.value = accountData.colorTheme === "tomato" ? "tomato" : "green";
        reminderNextLabel.textContent = reminder
            ? t("account.reminderNext",{
                date:new Date(reminder.nextDueAt).toLocaleDateString(
                    getLanguage() === "en" ? "en-US" : "id-ID",
                    {year:"numeric",month:"short",day:"numeric"}
                )
            })
            : "";
        renderPlants(Array.isArray(accountData.plants) ? accountData.plants : []);
        renderNotes(Array.isArray(accountData.notes) ? accountData.notes : []);
        updateProfilePicture(accountData.profilePicture);
    }

    function resetPlantForm(){
        plantForm.reset();
        document.getElementById("plantId").value = "";
        document.getElementById("plantDateInput").value = localDateValue(new Date());
        document.getElementById("plantSubmit").textContent = t("account.addPlant");
        document.getElementById("cancelPlantEdit").hidden = true;
    }

    function resetNoteForm(){
        noteForm.reset();
        document.getElementById("noteId").value = "";
        document.getElementById("noteDateInput").value = localDateValue(new Date());
        document.getElementById("noteSubmit").textContent = t("account.saveNote");
        document.getElementById("cancelNoteEdit").hidden = true;
    }

    updateProfileDisplay();
    toggleForm("toggleProfileForm",profileForm);
    toggleForm("togglePasswordForm",passwordForm);

    profileForm.addEventListener("submit",function(event){
        event.preventDefault();
        const name = document.getElementById("profileNameInput").value.trim();
        if(!name){
            showStatus(profileStatus,"account.nameRequired");
            return;
        }

        const accounts = readAccounts();
        if(!accounts){
            showStatus(profileStatus,"account.profileReadError");
            return;
        }

        const index = accounts.findIndex(user =>
            user && user.email === accountSession.email
        );
        if(index < 0){
            showStatus(profileStatus,"account.profileMissing");
            return;
        }

        accounts[index] = Object.assign({},accounts[index],{nama:name});
        try{
            localStorage.setItem("tomato_users",JSON.stringify(accounts));
            accountSession.nama = name;
            localStorage.setItem("tomato_session",JSON.stringify(accountSession));
            updateProfileDisplay();
            profileForm.reset();
            closeForm("toggleProfileForm",profileForm);
            showStatus(profileStatus,"account.profileSaved");
        }catch(error){
            showStatus(profileStatus,"account.profileReadError");
        }
    });

    passwordForm.addEventListener("submit",function(event){
        event.preventDefault();
        const oldPassword = document.getElementById("oldPassword").value;
        const newPassword = document.getElementById("newPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        const accounts = readAccounts();
        if(!accounts){
            showStatus(passwordStatus,"account.profileReadError");
            return;
        }

        const index = accounts.findIndex(user =>
            user && user.email === accountSession.email
        );
        if(index < 0){
            showStatus(passwordStatus,"account.profileMissing");
            return;
        }

        if(accounts[index].password !== oldPassword){
            showStatus(passwordStatus,"account.oldPasswordWrong");
            return;
        }
        if(newPassword.length < 6){
            showStatus(passwordStatus,"account.passwordMin");
            return;
        }
        if(newPassword !== confirmPassword){
            showStatus(passwordStatus,"account.passwordMismatch");
            return;
        }

        accounts[index] = Object.assign({},accounts[index],{password:newPassword});
        try{
            localStorage.setItem("tomato_users",JSON.stringify(accounts));
            passwordForm.reset();
            closeForm("togglePasswordForm",passwordForm);
            showStatus(passwordStatus,"account.passwordSaved");
        }catch(error){
            showStatus(passwordStatus,"account.profileReadError");
        }
    });

    languageSelect.value = getLanguage();
    languageSelect.addEventListener("change",function(){
        setLanguage(this.value);
        showStatus(document.getElementById("settingsStatus"),"account.saved");
    });

    themeToggle.checked = getTheme() === "dark";
    themeToggle.addEventListener("change",function(){
        setTheme(this.checked ? "dark" : "light");
        const settingsStatus = document.getElementById("settingsStatus");
        showStatus(settingsStatus,"account.saved");
    });

    reminderIntervalSelect.addEventListener("change",function(){
        const intervalDays = this.value ? Number(this.value) : null;
        if(intervalDays !== null && ![3,7].includes(intervalDays)){
            showFeatureStatus(document.getElementById("settingsStatus"),"account.featureDataInvalid");
            return;
        }
        const now = Date.now();
        updateFeatureData(function(data){
            data.reminder = intervalDays
                ? {intervalDays,nextDueAt:now + intervalDays * 86400000,lastCheckedAt:null}
                : null;
        },document.getElementById("settingsStatus"),"account.reminderSaved");
    });

    colorThemeSelect.addEventListener("change",function(){
        const colorTheme = this.value === "tomato" ? "tomato" : "green";
        updateFeatureData(data => {data.colorTheme = colorTheme;},
            document.getElementById("settingsStatus"),"account.saved");
    });

    plantForm.addEventListener("submit",function(event){
        event.preventDefault();
        const id = document.getElementById("plantId").value;
        const name = document.getElementById("plantNameInput").value.trim();
        const plantedAt = document.getElementById("plantDateInput").value;
        if(!name || !isDateString(plantedAt) || calculatePlantAge(plantedAt) < 0){
            const key = !name
                ? "account.plantNameRequired"
                : !isDateString(plantedAt)
                    ? "account.featureDateInvalid"
                    : "account.plantDateFuture";
            showFeatureStatus(document.getElementById("plantStatus"),key);
            return;
        }
        if(updateFeatureData(function(data){
            const plants = Array.isArray(data.plants) ? data.plants : [];
            const existingIndex = plants.findIndex(plant => plant.id === id);
            const plant = {id:id || createEntryId(),name,plantedAt};
            if(existingIndex >= 0){
                plants[existingIndex] = plant;
            }else{
                plants.unshift(plant);
            }
            data.plants = plants;
        },document.getElementById("plantStatus"),id ? "account.plantUpdated" : "account.plantSaved")){
            resetPlantForm();
        }
    });

    noteForm.addEventListener("submit",function(event){
        event.preventDefault();
        const id = document.getElementById("noteId").value;
        const date = document.getElementById("noteDateInput").value;
        const text = document.getElementById("noteTextInput").value.trim();
        if(!isDateString(date) || !text){
            showFeatureStatus(document.getElementById("noteStatus"),
                !isDateString(date) ? "account.featureDateInvalid" : "account.noteTextRequired");
            return;
        }
        if(updateFeatureData(function(data){
            const notes = Array.isArray(data.notes) ? data.notes : [];
            const existingIndex = notes.findIndex(note => note.id === id);
            const note = {id:id || createEntryId(),date,text};
            if(existingIndex >= 0){
                notes[existingIndex] = note;
            }else{
                notes.unshift(note);
            }
            data.notes = notes;
        },document.getElementById("noteStatus"),id ? "account.noteUpdated" : "account.noteSaved")){
            resetNoteForm();
        }
    });

    document.getElementById("cancelPlantEdit").addEventListener("click",resetPlantForm);
    document.getElementById("cancelNoteEdit").addEventListener("click",resetNoteForm);
    document.getElementById("chooseProfilePhoto").addEventListener("click",function(){
        profilePhotoInput.click();
    });
    document.getElementById("removeProfilePhoto").addEventListener("click",function(){
        if(updateFeatureData(data => {delete data.profilePicture;},
            document.getElementById("profilePhotoStatus"),"account.photoRemoved")){
            updateProfilePicture(null);
        }
    });
    profilePhotoInput.addEventListener("change",async function(){
        const file = profilePhotoInput.files && profilePhotoInput.files[0];
        profilePhotoInput.value = "";
        if(!file){
            return;
        }
        const photoStatus = document.getElementById("profilePhotoStatus");
        if(!["image/jpeg","image/png","image/webp"].includes(file.type)){
            showFeatureStatus(photoStatus,"account.photoFormatError");
            return;
        }
        if(file.size > 8 * 1024 * 1024){
            showFeatureStatus(photoStatus,"account.photoTooLarge");
            return;
        }
        try{
            const photo = await compressProfilePicture(file);
            updateFeatureData(data => {data.profilePicture = photo;},
                photoStatus,"account.photoSaved");
        }catch(error){
            showFeatureStatus(photoStatus,
                error.message === "compressed-size" || error.message === "image-dimensions"
                    ? "account.photoTooLarge"
                    : "account.photoReadError");
        }
    });
    document.getElementById("plantDateInput").value = localDateValue(new Date());
    document.getElementById("noteDateInput").value = localDateValue(new Date());
    refreshFeatureViews();

    window.addEventListener("tomato-language-changed",function(){
        languageSelect.value = getLanguage();
        [profileStatus,passwordStatus].forEach(element => {
            if(element.dataset.translationKey){
                element.textContent = t(element.dataset.translationKey,
                    JSON.parse(element.dataset.translationValues || "{}"));
            }
        });
        const settingsStatus = document.getElementById("settingsStatus");
        if(settingsStatus.dataset.translationKey){
            settingsStatus.textContent = t(settingsStatus.dataset.translationKey,
                JSON.parse(settingsStatus.dataset.translationValues || "{}"));
        }
        [document.getElementById("plantStatus"),
            document.getElementById("noteStatus"),
            document.getElementById("profilePhotoStatus")].forEach(element => {
            if(element.dataset.translationKey){
                element.textContent = t(element.dataset.translationKey,
                    JSON.parse(element.dataset.translationValues || "{}"));
            }
        });
        refreshFeatureViews();
    });
    window.addEventListener("storage",function(event){
        if(event.key === "tomato_theme"){
            themeToggle.checked = getTheme() === "dark";
        }
        if(event.key === window.TomatoAccountData.key){
            refreshFeatureViews();
        }
    });
    window.addEventListener("tomato-account-data-changed",function(event){
        const email = (accountSession.email || "").trim().toLowerCase();
        if(!event.detail || event.detail.email === email){
            refreshFeatureViews();
        }
    });

    function closeLogoutModal(){
        logoutModal.hidden = true;
        document.getElementById("logoutButton").focus();
    }

    document.getElementById("logoutButton").addEventListener("click",function(){
        logoutModal.hidden = false;
        cancelLogout.focus();
    });
    cancelLogout.addEventListener("click",closeLogoutModal);
    document.getElementById("confirmLogout").addEventListener("click",function(){
        localStorage.removeItem("tomato_session");
        window.location.replace("index.html");
    });
    logoutModal.addEventListener("click",function(event){
        if(event.target === logoutModal){
            closeLogoutModal();
        }
    });
    document.addEventListener("keydown",function(event){
        if(event.key === "Escape" && !logoutModal.hidden){
            closeLogoutModal();
        }
    });
}
