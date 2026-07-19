const loginForm =
    document.getElementById("loginForm");

const username =
    document.getElementById("username");

const password =
    document.getElementById("password");

const loginMessage =
    document.getElementById("loginMessage");

const togglePassword =
    document.getElementById("togglePassword");

// Show / Hide Password

togglePassword.addEventListener(

    "click",

    () => {

        if (password.type === "password") {

            password.type = "text";

            togglePassword.classList.replace(

                "fa-eye",

                "fa-eye-slash"

            );

        } else {

            password.type = "password";

            togglePassword.classList.replace(

                "fa-eye-slash",

                "fa-eye"

            );

        }

    }

);

// Login

loginForm.addEventListener(

    "submit",

    function (e) {

        e.preventDefault();

        const user = users.find(

            u =>

                u.username === username.value.trim()

                &&

                u.password === password.value.trim()

        );

        if (!user) {

            loginMessage.innerHTML =

                "<span class='error'>Invalid username or password.</span>";

            return;

        }

        // Save Logged User

        localStorage.setItem(

            "loggedUser",

            JSON.stringify(user)

        );

        loginMessage.innerHTML =

            "<span class='success'>Login successful...</span>";

        setTimeout(() => {

            if (user.role === "admin") {

                window.location.href = "adminDashboard.html";

            }

            else {

                window.location.href = "kitchen.html";

            }

        }, 800);

    }

);