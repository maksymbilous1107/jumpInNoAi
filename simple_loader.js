const fs = require('fs');
const path = require('path');

const htmlPrefix = "/pages";

function loadHtmlPage(filePath, res){
	const page = fs.readFileSync(path.join(__dirname + htmlPrefix + filePath));
	res.writeHead(200, { 'content-type': 'text/html' });
	res.write(page);
	res.end();
};

exports.loadHtmlPage = loadHtmlPage;
