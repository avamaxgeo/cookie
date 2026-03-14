function setCookie(name, value) {

    document.cookie = name + "=" + value + "; path=/";

}

function saveCookies() {

    setCookie("strict_cookie", "true");

    if (document.getElementById("analytics").checked) {
        setCookie("analytics_cookie", "true");
    }

    if (document.getElementById("marketing").checked) {
        setCookie("marketing_cookie", "true");
    }

    if (document.getElementById("preferences").checked) {
        setCookie("preferences_cookie", "true");
    }

    alert("Cookies Saved");

}