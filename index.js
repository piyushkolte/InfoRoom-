//________Modules__________//
const express = require("express");
const path = require("path");
const bodyparse = require("body-parser");
const multer = require("multer");
const mysql = require("mysql");
const fs = require("fs");

//___________uses________//
var upload = multer({storage:multer.memoryStorage()});
var port = 3307;
var app = express();

//_____________firewall_________//
app.use(express.static(__dirname));
app.use(bodyparse.json());
app.use(bodyparse.urlencoded({ extended: true }));

//__________CREATING CONNECTION WITH MYSQL___________//
var con = mysql.createConnection({
	host: 'localhost',
	user: 'root',
	password: 'password',
	database: 'info_Room',
});
con.connect(function (err) {
	if (err) throw err;
	console.log("connected with mysql____________");
});

//____________MAKING END POINTS_____________//
app.get('/', (req, res) => {
	console.log("respones get__________");
	res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/Login", (req, res) => {
	 email = req.body.email;
	var sql = "SELECT * FROM user where email='" + email + "';";
	//  console.log("data fetched.....");
	con.query(sql, (err, result) => {
		if (err) throw err;
		if (!result) {
			console.log("user does not exite .....");
			res.write("<h1>incorrect user and password.....,</h1>");
			res.end();
		} else {
			if (result[0].password == req.body.psw) {
				res.sendFile(path.join(__dirname, "admin.html"));
				app.get("/fetcH", (req, res) => {
					var sql = "SELECT * FROM user where email='" + email + "';";
					con.query(sql, (err, result) => {
						if (err) throw err;
						res.json(result[0]);
					});
					console.log("Fetching done details,,,,,,,,,,,,,");
				});
			} else {
				console.log("password incorrect.....");
				res.write("<h1>incorrect password.....,</h1>");
				res.end();
			}
		}
	});
});

app.get("/fetch_users", (req, res) => {
	sql = "select count(*) as count from user; "
	con.query(sql, (err, result) => {
		if (err) throw err;
		res.json(result[0]);
	});

});
app.get("/fetch_rooms", (req, res) => {
	sql = "select count(room_id) as count from room; "
	con.query(sql, (err, result) => {
		if (err) throw err;
		res.json(result[0]);
	});

});
app.get("/fetch_rooms_available", (req, res) => {
	sql = "select count(room_status) as count from room where room_status='available' ; ";
	con.query(sql, (err, result) => {
		if (err) throw err;
		res.json(result[0]);
	});

});

app.post("/rooms_details", (req, res) => {
	console.log(req.body.name);
	sql = "select * from room where _room_has ='" + req.body.email + "';";
	// sql = "select * from room where _room_has='piyuhs776@gmail.com';"
	con.query(sql, (err, result) => {
		if (err) throw err;
		res.json(result);
	});
});

app.get("/add_room", (req,res)=>{
	res.sendFile(path.join(__dirname, "add_room.html"));
});
app.post("/insert_room",upload.single("room_imgs"),(req,res)=>{
	images=req.file.buffer.toString('base64');
	var sql="insert into room(_room_has,room_status,rent,_describe,img_r,location_r,number,room_type) values('"+req.body.email+"','available','"+req.body.rent+"','"+req.body.describesion+"','"+images+"','"+req.body.address+"','"+req.body.number+"','"+req.body.profile+"');"
	con.query(sql, (err, result)=>{
		if (err) throw err;
	})
	console.log("room added")
	res.sendFile(path.join(__dirname,"admin.html"));
});
  //________________FATCHING ROOMS___________________//
  app.get("/get_1bhk",(req,res)=>{
    var sql="select * from room where room_type='1 BHK';"
	con.query(sql,(err,result)=>{
		if (err) throw err;
		res.json(result);
	})
  });
  app.get("/get_2bhk",(req,res)=>{
    var sql="select * from room where room_type='2 BHK';"
	con.query(sql,(err,result)=>{
		if (err) throw err;
		res.json(result);
	})
  });
  app.get("/get_boys_hostel",(req,res)=>{
    var sql="select * from room where room_type='Boys hostels';"
	con.query(sql,(err,result)=>{
		if (err) throw err;
		res.json(result);
	})
  });
  app.get("/get_girls_hostel",(req,res)=>{
    var sql="select * from room where room_type='Girls hostels';"
	// console.log("get request from girls");
	con.query(sql,(err,result)=>{
		if (err) throw err;
		res.json(result);
	})
  });
  app.get("/get_family_rooms",(req,res)=>{
    var sql="select * from room where room_type='Family room';"
	con.query(sql,(err,result)=>{
		if (err) throw err;
		res.json(result);
	})
  });
  app.get("/get_hostels",(req,res)=>{
    var sql="select * from room;"
	con.query(sql,(err,result)=>{
		if (err) throw err;
		res.json(result);
	})
  });
//  this route  is used to do some action
// ye route hme isis akkasaooasbfkasdkfskjadoqe 
app.post("/action", upload.single('img'),(req, res) => {
	image=req.file.buffer.toString('base64');
	var sql = "INSERT INTO user(uname,email,password,u_type,location,number,img_p)VALUES('" + req.body.uname + "','" + req.body.email + "','" + req.body.psw + "','" + req.body.user + "','" + req.body.loc + "','" + req.body.number + "','" + image + "');";
	con.query(sql, (err, result) => {
		if (err) throw err;
		console.log("Data inserted currectly...../ndata id:- " + result.insertedId);
	});
	res.sendFile(path.join(__dirname, "Login.html"));
});
app.listen(port, (err) => {
	console.log("listen at port number ", port);
});

