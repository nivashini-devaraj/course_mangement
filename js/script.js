//Login using local storage
	
	// Desktop elements
	const registerBtnDesktop = document.getElementById("registerBtnDesktop");
	const userIconsDesktop = document.getElementById("userIconsDesktop");
	

	// Mobile elements
	const mobileRegister = document.getElementById("mobileRegister");
	const mobileUserIcons = document.getElementById("mobileUserIcons");
	
	// Update navbar view based on login state
	function updateNavbar() {
		const loggedIn = localStorage.getItem("loggedIn") === "true";

		// Desktop view
		if (registerBtnDesktop && userIconsDesktop) {
		registerBtnDesktop.classList.toggle("d-none", loggedIn);
		userIconsDesktop.classList.toggle("d-none", !loggedIn);
		}

		// Mobile view
		if (mobileRegister && mobileUserIcons) {
		mobileRegister.classList.toggle("d-none", loggedIn);
		mobileUserIcons.classList.toggle("d-none", !loggedIn);
		}
	}

	// Initialize on page load
	updateNavbar();

	// Listen for "Login" button inside modal
	const loginBtn = document.getElementById("loginBtn");
	if (loginBtn) {
		loginBtn.addEventListener("click", () => {
		localStorage.setItem("loggedIn", "true");
        updateNavbar();

        // Hide the register form
        const registerForm = document.querySelector(".login-form");
        registerForm?.classList.add("d-none");

        // Show the success message
        const successMsg = document.querySelector(".login-successful-msg");
        successMsg?.classList.remove("d-none");

        // Automatically close modal after 1 second
        setTimeout(() => {
            const modal = bootstrap.Modal.getInstance(document.getElementById("registerModal"));
            modal?.hide();
        }, 1000);
		});
	}

	// Signup button 
	const signupBtn = document.getElementById("signup-btn");
	if (signupBtn) {
		signupBtn.addEventListener("click", () => {
		localStorage.setItem("loggedIn", "true");
        updateNavbar();
		// Hide the register form
        const registerForm = document.querySelector(".register-form");
        registerForm?.classList.add("d-none");

        // Show the success message
        const successMsg = document.querySelector(".signup-successful-msg");
        successMsg?.classList.remove("d-none");

		  // Automatically close modal after 1 second
        setTimeout(() => {
            const modal = bootstrap.Modal.getInstance(document.getElementById("loginModal"));
            modal?.hide();
         }, 1000);
		});
	}


function logout(){
    // Logout buttons

		
		localStorage.removeItem("loggedIn");
		updateNavbar();
		window.location.href = "index.html";
		 // show the register form
        const registerForm = document.querySelector(".registermodal");
        registerForm?.classList.remove("d-none");

        // hide the success message
        const successMsg = document.querySelector(".login-successful-msg");
        successMsg?.classList.add("d-none");

		
	
}