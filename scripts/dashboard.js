//import { getCookie } from '../cookieHandler.js';
//const cookieHandler = require('../cookieHandler.js');

function getCookie(name) {
	let n = name + "=";
	let decodedCookie = decodeURIComponent(document.cookie);
	let ca = decodedCookie.split(';');
	for(let i = 0; i < ca.length; i++){
		let c = ca[i];
		while (c.charAt(0) == ' ') {
			c = c.substring(1);
		}
		if (c.indexOf(n) == 0) {
			return c.substring(n.length, c.length);
		}
	}
	return "";
}

window.addEventListener('load', function() {

const text = document.getElementById("welcome");
let email = getCookie("email");
let name = getCookie("name");
let surname = getCookie("surname");
text.innerText = "Welcome, " + name + " " + surname;

console.log(decodeURIComponent(document.cookie));
console.log(name);

const signOut = document.getElementById("signOut");
signOut.addEventListener('click', function() {
	document.cookie = "email=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
	document.cookie = "name=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
	document.cookie = "surname=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
	//document.cookie = "email=" + 
	//"; name=" +
	//"; surname=" +
	//"; expires=Thu, 01 Jan 1970 00:00:00 UTC" +
	//"; path=/";
	window.location.href = "/";
});

})
