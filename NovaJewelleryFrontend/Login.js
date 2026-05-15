const apiUrl = "http://localhost:51321/api/Auth/Login";

$(document).ready(function () {

    $("#loginForm").submit(function (e) {
        e.preventDefault();

        let email = $("#email").val().trim();
        let password = $("#password").val().trim();

        $.ajax({
            url: apiUrl,
            type: "POST",
            contentType: "application/json",
            data: JSON.stringify({
                Email: email,
                Password: password
            }),

            success: function (user) {

                if (!user || !user.UserId) {
            alert("Invalid Credentials");
            return;
        }

                console.log("Logged in user:", user);

                
                sessionStorage.setItem("userid", user.UserId);
                sessionStorage.setItem("role", user.RoleId);

                if (user.RoleId == 1) {
                    alert("Welcome Admin");
                    window.location.href = "Admin.html";
                } else {
                    alert("Welcome User");
                    window.location.href = "Home.html";
                }
            },

            error: function () {
                alert("Invalid Credentials");
            }
        });
    });

});