(function(){
    const store = window.TomatoAccountData;
    if(!store){
        return;
    }

    function showNotice(titleKey,textKey,isError){
        const existing = document.getElementById("plantReminderNotice");
        if(existing){
            existing.remove();
        }

        const notice = document.createElement("section");
        notice.id = "plantReminderNotice";
        notice.className = "global-reminder" + (isError ? " is-error" : "");
        notice.setAttribute("role",isError ? "alert" : "status");

        const text = document.createElement("div");
        const title = document.createElement("strong");
        title.textContent = t(titleKey);
        const description = document.createElement("p");
        description.textContent = t(textKey);
        text.append(title,description);
        notice.appendChild(text);

        if(!isError){
            const done = document.createElement("button");
            done.type = "button";
            done.className = "reminder-done";
            done.textContent = t("account.reminderDone");
            done.addEventListener("click",function(){
                const now = Date.now();
                const result = store.updateCurrent(function(data){
                    const reminder = data.reminder;
                    if(!reminder || ![3,7].includes(reminder.intervalDays)){
                        throw new Error("Invalid reminder settings");
                    }
                    reminder.lastCheckedAt = now;
                    reminder.nextDueAt = now + reminder.intervalDays * 86400000;
                });
                if(result.ok){
                    notice.remove();
                }else{
                    description.textContent = t("account.featureStorageError");
                }
            });
            notice.appendChild(done);
        }

        const main = document.querySelector("main");
        if(main && main.parentNode){
            main.parentNode.insertBefore(notice,main);
        }else{
            document.body.prepend(notice);
        }
    }

    function checkReminder(){
        const result = store.readCurrent();
        if(!result.ok){
            if(result.code !== "session-missing" && result.code !== "session-invalid"){
                showNotice("account.featureDataProblem","account.featureStorageError",true);
            }
            return;
        }

        const reminder = result.value.reminder;
        if(reminder === undefined || reminder === null){
            return;
        }
        if(typeof reminder !== "object" ||
            ![3,7].includes(reminder.intervalDays) ||
            !Number.isFinite(reminder.nextDueAt)){
            showNotice("account.featureDataProblem","account.featureDataInvalid",true);
            return;
        }
        if(reminder.nextDueAt <= Date.now()){
            showNotice("account.reminderDueTitle","account.reminderDueText",false);
        }
    }

    checkReminder();
    window.addEventListener("tomato-language-changed",checkReminder);
})();
