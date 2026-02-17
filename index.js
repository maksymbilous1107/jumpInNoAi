const simple_loader = require('./simple_loader.js');
const database = require('./database.js');
const http = require('http');
const url = require('url');
const path = require('path');
const fs = require('fs');
const util = require('util');
const querystring = require("querystring");
const dns = require('dns');
const os = require('os');

database.init('/database.json');

const scriptPrefix = '/scripts';

const server = http.createServer((req, res) => {
	//console.log(req.method);
	
	const url = req.url;
	if(req.method === 'GET'){
		if(url === '/'){
			simple_loader.loadHtmlPage('/index.html', res);
		}else if(url === '/styles.css'){
			const styles = fs.readFileSync(path.join(__dirname + '/styles.css'));
			res.writeHead(200, { 'content-type' : 'text/css' });
			res.end(styles);
		}else if(url === '/signup'){
			simple_loader.loadHtmlPage('/signup.html', res);
		}else if(url === '/dashboard'){
			simple_loader.loadHtmlPage('/dashboard.html', res);
		}else{
			const t = url.split('.');
			if(t[t.length - 1] === 'js'){
				//console.log("js req");
				const script = fs.readFileSync(path.join(__dirname + scriptPrefix + url));
				res.writeHead(200, { 'content-type' : 'text/javascript' });
				res.end(script);
			}else{
				res.writeHead(404, { 'content-type': 'text/plain' });
				res.write('error 404');
				res.end();
			}
		}
	}else if(req.method === 'POST'){
		if(url === '/login'){
			//console.log("cool");
			let body = "";
			req.on('data', chunk => {
				body += chunk.toString();
			});
			
			req.on('end', ()=>{
				const formData = querystring.parse(body);
				//console.log(formData);
				if(database.signIn(formData, '/database.json')){
					const user = database.getUserByEmail(formData.email, '/database.json');
					//console.log("enter");
					let d = new Date();
					d.setTime(d.getTime() + (14 * 24 * 60 * 60 * 1000));
		//document.cookie = "email=" + email + "; expires=" + d.toUTCString() + "; path=/";
		//document.cookie = "name=Ryuzaki; expires=" + d.toUTCString() + "; path=/";
		//document.cookie = "surname=Hideka; expires=" + d.toUTCString() + "; path=/";
					res.writeHead(302, { 'Location' : '/dashboard',
					'Set-Cookie' : [
					('name=' + user.name + "; expires=" + d.toUTCString() + '; path=/'),
					('surname=' + user.surname + "; expires=" + d.toUTCString() + '; path=/'),
					('email=' + user.email + "; expires=" + d.toUTCString() + '; path=/')]
					});
					res.end();
				}else{
					//console.log("not");
					res.writeHead(204);
					res.end();
				}
				//res.writeHead(200, {"content-type": "text/plain"});
				//res.end("submitted");
			});
		}else if(url === '/signup'){
			let body = "";

			req.on('data', chunk => {
				body += chunk.toString();
			});
			
			req.on('end', ()=>{
				let formData = querystring.parse(body);
				//console.log(formData);
				if(database.addUser(formData, '/database.json')){
					res.writeHead(302, { 'Location' : '/' });
					res.end();
				}else{
					console.log("user already exists!");
					res.writeHead(204);
					res.end();
				}
			});
		}else{
			res.writeHead(404, { 'content-type': 'text/plain' });
			res.write('error 404');
			res.end();
		}
	}else{
		res.writeHead(404, { 'content-type': 'text/plain' });
		res.write('error 404');
		res.end();
	}
});


const port = 8080;
const options = { family: 4 };

dns.lookup(os.hostname(), options, (err, addr) => {
	if(err){
		console.error(err);
	}else{
		console.log("IPv4 address: http://" + addr + ":" + port);
		server.listen(port);
		console.log("Started server http://localhost:" + port);
	}
});

