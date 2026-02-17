window.addEventListener('load', function() {

console.log(document.cookie);

const form = document.getElementById("loginForm");

form.addEventListener("submit", function (e) {
	//e.preventDefault();
	const email = document.getElementById("email").value;
	const password = document.getElementById("password").value;
	const out = document.getElementById("result");
	out.textContent = "bad credentials :(";
});

})
