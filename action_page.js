/*_______________Creating server_____________*/
 var http=require('http');
 var fs=require('fs');
 var path=require('path')
  //var  express=require("Express");
 http.createServer(function (req,res){
     console.log("conected with server...");
	 res.write("<h1>Hello world.........</h1>");
	 fs.stat('index.html',(err, stats)=>{
		// res.statusCode=200;
		// res.setHeader('Content-Type','Text/html');
		fs.createReadStream('/index.html').pipe(res);
	 })
	 
    //res.re(path.join(__dirname,'/index.html'));
	 res.end();
 }).listen (8080);
/*________Making connection with the DATABASE_________*/
var mysql =require('mysql');
var con=mysql.createConnection({
	host:"localhost",
	user:"root",
	password:"password"
});
con.connect(function(err){
	  if(err)throw err;
	  console.log("Connected with mySql Database......");
});
