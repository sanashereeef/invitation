
function selectCharacter(name) {

    localStorage.setItem("selectedCharacter", name);

    window.location.href = "welcome.html";

}
