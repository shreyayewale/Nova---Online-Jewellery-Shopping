
$(document).ready(function () {

    $("#signupBtn").click(function (e) {
        e.preventDefault();

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let password = $("#password").val().trim();
        let confirmPassword = $("#confirmPassword").val().trim();

        if (!name || !email || !password || !confirmPassword) {
            alert("All fields are required");
            return;
        }

        if (password !== confirmPassword) {
            alert("Password and Confirm Password must be same");
            return;
        }

        let user = {
            Name: name,
            Email: email,
            Password: password,
            RoleId: 2
        };

        
        $.ajax({
            url: "http://localhost:51321/api/Auth/Signup",
            type: "POST",
            contentType: "application/json",
            data: JSON.stringify(user),

            success: function (res) {
                alert(res);
                window.location.href = "Login.html";
            },

            error: function (xhr) {
                console.log(xhr.responseText);
                alert("Signup failed: " + xhr.responseText);
            }
        });

    });

});