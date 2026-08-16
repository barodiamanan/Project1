const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const multer = require("multer");
require("./db/Config");
const Client = require("./db/Client");
const Trainer = require("./db/Trainer");
const Package = require("./db/Package");
const Profile = require("./db/Profile");
const Attend = require("./db/Attend");
const SetMaster = require("./db/SetMaster");
const SetDetail = require("./db/SetDetail");
const BookPackage = require("./db/BookPackage");
const Diet = require("./db/Diet");

const app = express();
app.use(express.static(__dirname + "/public"));
app.use(express.json());
app.use(cors());


let filepath = "";
let filepath2 = "";
let filepath3 = "";
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, __dirname + "/public/package_img");
    },
    filename: function (req, file, cb) {
        filepath = "PI" + Date.now() + ".png";
        cb(null, filepath);
    }
})

const upload = multer({ storage: storage });

const storage2 = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, __dirname + "/public/trainer_img");
    },
    filename: function (req, file, cb) {
        filepath2 = "TI" + Date.now() + ".png";
        cb(null, filepath2);
    }
})

const upload2 = multer({ storage: storage2 });


const storage3 = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, __dirname + "/public/diet_img");
    },
    filename: function (req, file, cb) {
        filepath3 = "DI" + Date.now() + ".png";
        cb(null, filepath3);
    }
})

const upload3 = multer({ storage: storage3 });

app.get("/",function(req,res){
    res.send("Hello From Fitness Club server");
})

app.post("/regisclient",async function(req,res){
    let result2 = await Client.findOne({email_id: req.body.email});
    if(result2){
        res.send({result: "Email Id Already Exists"});
    }else{
    
    const result = await Client.find().sort({client_id: -1}).limit(1);

    let cid=0
    if(result.length == 0)
    {
        cid=1;
    }
    else
    {
        cid = parseInt(result[0].client_id) + 1;
    }
    let result2 = new Client({client_id: parseInt(cid),client_name: req.body.name,address: req.body.add,city: req.body.city,mobile_no: req.body.mno,email_id: req.body.email,pwd: req.body.pwd,gender: req.body.gender});
    let res2 = await result2.save();
    //console.log(res2);
    res.send(res2);
}
})

app.post("/logUser",async function(req,res){
    let result = await mongoose.connection.collection('admin_login').findOne({email_id: req.body.email, pwd: req.body.pwd});
    if(result)
    {
        res.send({result: "Admin Login Succesfully"});
    }
    else
    {
        let result2 = await Client.findOne({email_id: req.body.email,pwd: req.body.pwd});
        if(result2)
        {
            res.send(result2);
        }
        else
        {

            let result3 = await Trainer.findOne({email_id: req.body.email,pwd: req.body.pwd});
            if(result3)
            {
                res.send(result3);
            }
            else
            {
                res.send({result: "Check Your Email Id Or Password"})
            }
        }
    }
})


app.post("/savetrainer",async function(req,res){
    let result2 = await Trainer.findOne({email_id: req.body.email});
    if(result2){
        res.send({result: "Email Id Already Exists"});
    }else{
    
    const result = await Trainer.find().sort({trainer_id: -1}).limit(1);

    let tid=0
    if(result.length == 0)
    {
        tid=1;
    }
    else
    {
        tid = parseInt(result[0].trainer_id) + 1;
    }
    let result2 = new Trainer({trainer_id: parseInt(tid),trainer_name: req.body.name,address: req.body.add,city: req.body.city,mobile_no: req.body.mno,email_id: req.body.email,pwd: req.body.pwd,gender: req.body.gender});
    let res2 = await result2.save();
    //console.log(res2);
    res.send(res2);
}
})


app.get("/gettrainerdetail",async function(req,res){
    let result = await Trainer.find();
    res.send(result);
})


app.delete("/deletetrainer/:tid",async function(req,res){
    let result = await Trainer.deleteOne({trainer_id: parseInt(req.params.tid)});
    res.send(result);
})

app.get("/getsingletrainerdetail/:tid",async function(req,res){
    let result = await Trainer.findOne({trainer_id: parseInt(req.params.tid)});
    res.send(result);
})

app.put("/updatetrainer/:tid", async function (req, res) {
    
    let result2 = await Trainer.updateOne({ trainer_id: parseInt(req.params.tid) }, { $set: { trainer_name: req.body.name,address: req.body.address, city: req.body.city,mobile_no: req.body.mno,email_id: req.body.email,pwd: req.body.pwd,gender: req.body.gender } });
    res.send(result2);
})


app.post("/savepackage", upload.single('image1'), async function (req, res) {
    const result = await Package.find().sort({ package_id: -1 }).limit(1);

    let pid = 0
    if (result.length == 0) {
        pid = 1;
    }
    else {
        pid = parseInt(result[0].package_id) + 1;
    }

    let result2 = new Package({package_id: parseInt(pid), package_name: req.body.name,duration: req.body.duration, description: req.body.description, price: parseInt(req.body.price), package_img: filepath });
    let res2 = await result2.save();
    //console.log(res2);
    res.send(res2);
})



app.get("/getpackagedetail",async function(req,res){
    let result = await Package.find();
    res.send(result);
})


app.delete("/deletepackage/:pid",async function(req,res){
    let result = await Package.deleteOne({package_id: parseInt(req.params.pid)});
    res.send(result);
})

app.get("/getsinglepackagedetail/:pid",async function(req,res){
    let result = await Package.findOne({package_id: parseInt(req.params.pid)});
    res.send(result);
})

app.put("/updatepackage/:pid", upload.single('image1'), async function (req, res) {
    let result2 = await Package.updateOne({package_id: parseInt(req.params.pid)},{$set:{ package_name: req.body.name,duration: req.body.duration, description: req.body.description, price: parseInt(req.body.price), package_img: filepath }});
    res.send(result2);
})


app.post("/saveprofile", upload2.single('image1'), async function (req, res) {
    const result = await Profile.find().sort({ profile_id: -1 }).limit(1);

    let pid = 0
    if (result.length == 0) {
        pid = 1;
    }
    else {
        pid = parseInt(result[0].profile_id) + 1;
    }

    let result2 = new Profile({profile_id: parseInt(pid), trainer_id: parseInt(req.body.trainerid),certification_detail: req.body.certi, experience: req.body.exp,trainer_img: filepath2 });
    let res2 = await result2.save();
    //console.log(res2);
    res.send(res2);
})

app.get("/trainergetprofiledetail/:tid",async function(req,res){
    let result = await Profile.find({trainer_id: parseInt(req.params.tid)});
    res.send(result);
})

app.get("/trainergetsingleprofiledetail/:pid",async function(req,res){
    let result = await Profile.findOne({profile_id: parseInt(req.params.pid)});
    res.send(result);
})

app.post("/updateprofile", upload2.single('image1'), async function (req, res) {
    
    let result2 =await  Profile.updateOne({profile_id: parseInt(req.body.pid)},{$set: { trainer_id: parseInt(req.body.trainerid),certification_detail: req.body.certi, experience: req.body.exp,trainer_img: filepath2 }});
    
    //console.log(res2);
    res.send(result2);
})

app.post("/clientbookpackage",async function(req,res){
    
    const result = await BookPackage.find().sort({book_id: -1}).limit(1);

    let bid=0
    if(result.length == 0)
    {
        bid=1;
    }
    else
    {
        bid = parseInt(result[0].book_id) + 1;
    }
    var dt = new Date();
    var tdate = dt.getFullYear() + "/" + (dt.getMonth() + 1) + "/" + dt.getDate();
    var duration = parseInt(req.body.duration);
    var currentDate = new Date();
    var edate =  new Date(currentDate.getFullYear(), currentDate.getMonth() + duration, currentDate.getDate());

    let result2 = new BookPackage({book_id: parseInt(bid),book_date: new Date(tdate),end_date: new Date(edate),client_id: parseInt(req.body.clientid),package_id: parseInt(req.body.pid),amount: parseInt(req.body.price)});
    let res2 = await result2.save();
    //console.log(res2);
    res.send(res2);

})


app.get("/clientfetchbookingdetail/:cid",async function(req,res){
    var dt = new Date();
    var tdate = dt.getFullYear() + "/" + (dt.getMonth() + 1) + "/" + dt.getDate();
    let result = await BookPackage.findOne({$and: [{end_date:{$gt: new Date(tdate)}},{client_id: parseInt(req.params.cid)}]});
    console.log(result);
    if(result)
    {
        res.send(result);
    }else{
        res.send({result: "No Record Found"});
    }
})


app.get("/trainergetdietdetail/:tid",async function(req,res){
    let result = await Diet.find({trainer_id: parseInt(req.params.tid)});
    res.send(result);
})


app.get("/fetchclientdetail",async function(req,res){
    let result = await Client.find();
    res.send(result);
})


app.post("/savedietchart", upload3.single('image1'),async function(req,res){
    
    const result6= await Diet.findOne({client_id: parseInt(req.body.cid)});
    if(result6)
    {
        res.send({result: "Diet Already Allocated"});
    }else{
        
        const result = await Diet.find().sort({diet_id: -1}).limit(1);

        let did=0
        if(result.length == 0)
        {
            did=1;
        }
        else
        {
            did = parseInt(result[0].diet_id) + 1;
        }
        var dt = new Date();
        var tdate = dt.getFullYear() + "/" + (dt.getMonth() + 1) + "/" + dt.getDate();
    
        let result2 = new Diet({diet_id: parseInt(did),diet_date: new Date(tdate),trainer_id: parseInt(req.body.trainerid),client_id: parseInt(req.body.cid),diet_chart: filepath3});
        let res2 = await result2.save();
        //console.log(res2);
        res.send(res2);    
    }
})


app.delete("/deletedietchart/:did",async function(req,res){
    let result = await Diet.deleteOne({diet_id: parseInt(req.params.did)});
    res.send(result);
})


app.get("/clientgetdietdetail/:cid",async function(req,res){
    let result = await Diet.find({client_id: parseInt(req.params.cid)});

    console.log(result);
    res.send(result);
})

app.post("/clientpresent",async function(req,res){
        const result = await Attend.find().sort({attend_id: -1}).limit(1);

        let aid=0
        if(result.length == 0)
        {
            aid=1;
        }
        else
        {
            aid = parseInt(result[0].attend_id) + 1;
        }
        var dt = new Date();
        var tdate = dt.getFullYear() + "/" + (dt.getMonth() + 1) + "/" + dt.getDate();
    
        let result2 = new Attend({attend_id: parseInt(aid),attend_date: new Date(tdate).toISOString(),client_id: parseInt(req.body.cid),trainer_id: parseInt(req.body.trainerid)});
        let res2 = await result2.save();
        //console.log(res2);
        res.send(res2);    
})



app.get("/getattenddetail",async function(req,res){
    let result = await Attend.find();
    console.log(result);
    res.send(result);
})



app.delete("/deleteattend/:aid",async function(req,res){
    let result = await Attend.deleteOne({attend_id: parseInt(req.params.aid)});
    res.send(result);
})


app.post("/addsets",async function(req,res){
    const result = await SetMaster.find().sort({sets_id: -1}).limit(1);

    let sid=0
    if(result.length == 0)
    {
        sid=1;
    }
    else
    {
        sid = parseInt(result[0].sets_id) + 1;
    }
    var dt = new Date();
    var tdate = dt.getFullYear() + "/" + (dt.getMonth() + 1) + "/" + dt.getDate();

    let result2 = new SetMaster({sets_id: parseInt(sid),sets_date: new Date(tdate).toISOString(),client_id: parseInt(req.body.cid),trainer_id: parseInt(req.body.trainerid)});
    let res2 = await result2.save();
    //console.log(res2);
    res.send(res2);    
})

app.get("/getsetsdetail/:tid",async function(req,res){
    let result = await SetMaster.find({trainer_id: parseInt(req.params.tid)});
    console.log(result);
    res.send(result);
})



app.delete("/deletesetsdetail/:sid",async function(req,res){
    let result2 = await SetDetail.deleteMany({sets_id: parseInt(req.params.sid)});
    let result = await SetMaster.deleteOne({sets_id: parseInt(req.params.sid)});
    res.send(result);
})


app.get("/getsetsddetail/:sid",async function(req,res){
    let result = await SetDetail.find({sets_id: parseInt(req.params.sid)});
    //console.log(result);
    res.send(result);
})


app.post("/savesetsdetail",async function(req,res){
    
    
    let result2 = new SetDetail({sets_id: parseInt(req.body.sid),day_name: req.body.name,description: req.body.description});
    let res2 = await result2.save();
    //console.log(res2);
    res.send(res2);    
})


app.delete("/deletesetsddetail/:sid/:dname",async function(req,res){
    let result2 = await SetDetail.deleteOne({sets_id: parseInt(req.params.sid),day_name: req.params.dname});
   
    res.send(result2);
})


app.get("/trainergetsinglesetsdetail/:sid/:dname",async function(req,res){
    let result = await SetDetail.findOne({sets_id: parseInt(req.params.sid),day_name: req.params.dname});
    //console.log(result);
    res.send(result);
})


app.put("/updatesetsdetail",async function(req,res){
    
    console.log(req.body.sid," ",req.body.name);
    let result2 = await SetDetail.updateOne({$and: [{sets_id: parseInt(req.body.sid)},{day_name: req.body.name}]},{$set: { description: req.body.description}});
    
    console.log(result2);
    res.send(result2);    
})


app.get("/clientgetsetsddetail/:cid",async function(req,res){
    let result2 = await SetMaster.findOne({client_id: parseInt(req.params.cid)});
    console.log(result2);
    let result = await SetDetail.find({sets_id: parseInt(result2.sets_id)});
    //console.log(result);
    res.send(result);
})

app.listen(5000,"localhost",function(){
    console.log("Server Started At Port No 5000");
})