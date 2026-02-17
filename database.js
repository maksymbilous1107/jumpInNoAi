const fs = require('fs');
const path = require('path');
const util = require('util');
const querystring = require("querystring");

function init(databasePath){
	if(!fs.existsSync(path.join(__dirname + databasePath))){
		const templateDb = new Object({
			users: [],
			entrances: [],
			exits: []
		});
		fs.writeFileSync(path.join(__dirname + databasePath),
				JSON.stringify(templateDb));
		
	}
}

function addUser(user, databasePath){
	const dbs = fs.readFileSync(path.join(__dirname + databasePath));
	let db = JSON.parse(dbs);
	//console.log(db.users.length);
	if(db.users.length == 0){
		user.id = 1;
	}else{
		if(userExists(user, db)){
			//console.log("already there!");
			return false;
		}
		user.id = db.users[db.users.length - 1].id + 1;
	}

	db.users.push(user);
	fs.writeFileSync(path.join(__dirname + databasePath), JSON.stringify(db));
	//console.log(db);
	
	return true;
}

function signIn(user, databasePath){
	const dbs = fs.readFileSync(path.join(__dirname + databasePath));
	let db = JSON.parse(dbs);
	if(userExists(user, db)){
		for(let i = 0; i < db.users.length; i++){
			if(user.email === db.users[i].email &&
			user.password === db.users[i].password){
				return true;
			}
		}
	}
	return false;
}

function userExists(user, db){
	for(let i = 0; i < db.users.length; i++){
		if(user.email === db.users[i].email){
			return true;
		}
	}
	return false;
}

function getUserByEmail(email, databasePath){
	const dbs = fs.readFileSync(path.join(__dirname + databasePath));
	let db = JSON.parse(dbs);
	for(let i = 0; i < db.users.length; i++){
		if(email === db.users[i].email){
			return db.users[i];
		}
	}
	return undefined;
}

module.exports = {init: init, addUser: addUser, signIn: signIn, getUserByEmail: getUserByEmail};
