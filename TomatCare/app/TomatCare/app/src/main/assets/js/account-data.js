(function(global){
    const STORAGE_KEY = "tomato_account_data";
    const SESSION_KEY = "tomato_session";

    function isRecord(value){
        return value !== null && typeof value === "object" && !Array.isArray(value);
    }

    function getCurrentEmail(){
        let session;
        try{
            session = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
        }catch(error){
            return {ok:false,code:"session-invalid"};
        }

        if(!isRecord(session) || typeof session.email !== "string" || !session.email.trim()){
            return {ok:false,code:"session-missing"};
        }

        return {ok:true,email:session.email.trim().toLowerCase()};
    }

    function readMap(){
        let raw;
        try{
            raw = localStorage.getItem(STORAGE_KEY);
        }catch(error){
            return {ok:false,code:"storage-read"};
        }

        if(raw === null){
            return {ok:true,value:{}};
        }

        let value;
        try{
            value = JSON.parse(raw);
        }catch(error){
            return {ok:false,code:"data-invalid"};
        }

        if(!isRecord(value)){
            return {ok:false,code:"data-invalid"};
        }

        return {ok:true,value};
    }

    function clone(value){
        return JSON.parse(JSON.stringify(value));
    }

    function readCurrent(){
        const account = getCurrentEmail();
        if(!account.ok){
            return account;
        }

        const map = readMap();
        if(!map.ok){
            return map;
        }

        const value = Object.prototype.hasOwnProperty.call(map.value,account.email)
            ? map.value[account.email]
            : {};

        if(!isRecord(value)){
            return {ok:false,code:"data-invalid"};
        }

        return {ok:true,email:account.email,value:clone(value)};
    }

    function updateCurrent(updater){
        if(typeof updater !== "function"){
            return {ok:false,code:"updater-invalid"};
        }

        const account = getCurrentEmail();
        if(!account.ok){
            return account;
        }

        const map = readMap();
        if(!map.ok){
            return map;
        }

        const current = Object.prototype.hasOwnProperty.call(map.value,account.email)
            ? map.value[account.email]
            : {};
        if(!isRecord(current)){
            return {ok:false,code:"data-invalid"};
        }

        const value = clone(current);
        try{
            updater(value);
        }catch(error){
            return {ok:false,code:"update-failed"};
        }

        if(!isRecord(value)){
            return {ok:false,code:"data-invalid"};
        }

        map.value[account.email] = value;
        try{
            localStorage.setItem(STORAGE_KEY,JSON.stringify(map.value));
        }catch(error){
            return {ok:false,code:"storage-write"};
        }

        global.dispatchEvent(new CustomEvent("tomato-account-data-changed",{
            detail:{email:account.email,key:STORAGE_KEY}
        }));
        return {ok:true,email:account.email,value:clone(value)};
    }

    global.TomatoAccountData = Object.freeze({
        key:STORAGE_KEY,
        readCurrent,
        updateCurrent
    });
})(window);
