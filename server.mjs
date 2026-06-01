//import express from "express";
import https from "https";
import fs from "fs";
import admin from "./route/admin.mjs";
import ExpressBrute from "express-brute";
import user from "./route/User.mjs";
import express from "express";


const PORT = 3000;
const app = express();

const option =({
    key: fs.readFileSync('keys/privatekey.pem'),
    cert: fs.readFileSync('keys/certificate.pem')
},app)

app.use(cors());
app.use(express.json());

app.use((reg, res, next)=>
{
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Origin', '*');
    next();
});

app.use("/admin", admin);
//app.route("/fruit",fruit);
app.use("/user", user);
//app.use("/user", user);

let server = http.createServer(option,app)



/*import express from "express";
import fs from "fs";
import cors from "cors";
import fruits from "./route/fruit.mjs";
import posts from "./route/post.mjs";
import user from "./route/User.mjs";
import { use } from "react";


const app= express();

const option ={
    key: fs.readFileSync('keys/privatekey.pem'),
    cert: fs.readFileSync('keys/certificate.pem')
}

app.use(cors());
app.use(express.json());

app.use((reg, res, next)=>
{
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Origin', '*');
    next();
});

app.use("/fruit, fruits");
app.route("/fruit",fruits);
app.use("/user", user);
app.use("/post", posts);
*///app.route("/post",posts);

server.listen(PORT);



 