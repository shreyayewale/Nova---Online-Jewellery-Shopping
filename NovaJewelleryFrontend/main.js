$(document).ready(function(){

    $("#navbar").load("navbar.html", function(){

        let userId = sessionStorage.getItem("userid");

        if (userId) {
            $("#loginBtn").hide();
            $("#logoutBtn").show();
        } else {
            $("#loginBtn").show();
            $("#logoutBtn").hide();
        }

        let role = sessionStorage.getItem("role");

        if (role === "admin") {
            $("#adminPanel").show();
        } else {
            $("#adminPanel").hide();
        }
    });

    $("#footer").load("footer.html");
});

// LOGOUT FUNCTION
function logoutUser() {
    sessionStorage.clear();
    alert("Logged out successfully");
    window.location.href = "Home.html";
}