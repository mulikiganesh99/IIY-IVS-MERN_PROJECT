const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");
// This tells Express to look inside the 'frontend' folder for any HTML/CSS/JS files


const app = express();
app.use(express.json());
app.use(cors());

// MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/careerDB")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

// USER MODEL
const User = mongoose.model("User", {
    username: String,
    password: String,
    interest: String
});

// PASSWORD VALIDATION
function isValidPassword(password){
return /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/.test(password);
}

// REGISTER (WITH BCRYPT)
app.post("/register", async (req,res)=>{
const {username,password} = req.body;

if(!isValidPassword(password)){
return res.send("Password must be 6+ chars & include number");
}

// Hash password
const hashedPassword = await bcrypt.hash(password, 10);

await new User({
username,
password: hashedPassword
}).save();

res.send("Registered Successfully");
});

// LOGIN (SECURE)
app.post("/login", async (req,res)=>{
const {username,password} = req.body;

const user = await User.findOne({username});

if(!user){
return res.send("Invalid");
}

//  Compare password
const match = await bcrypt.compare(password, user.password);

if(match){
res.send(user);
}else{
res.send("Invalid");
}
});

// SAVE INTEREST
app.post("/interest", async (req,res)=>{
const {username,interest} = req.body;
await User.updateOne({username},{interest});
res.send("Saved");
});

// RECOMMENDATION SYSTEM
app.get("/recommend/:interest",(req,res)=>{

let result;

// MPC
if(req.params.interest==="mpc"){
result={
path:"Intermediate MPC",
description:"Best for students interested in engineering & technology",
streams:["MPC (Maths, Physics, Chemistry)"],
btechBranches:[
"CSE","ECE","EEE","Mechanical","Civil","AI & Data Science","IT"
],
next:"B.Tech",
job:"Software Engineer",
salary:"4L - 20L",
colleges:[
{name:"IIT Hyderabad",location:"Hyderabad",package:"15L"},
{name:"IIT Madras",location:"Chennai",package:"18L"},
{name:"IIT Bombay",location:"Mumbai",package:"20L"},
{name:"IIT Delhi",location:"Delhi",package:"19L"},
{name:"NIT Warangal",location:"Warangal",package:"10L"},
{name:"IIIT Hyderabad",location:"Hyderabad",package:"18L"},
{name:"JNTU Hyderabad",location:"Hyderabad",package:"6L"},
{name:"VNR VJIET",location:"Hyderabad",package:"7L"},
{name:"CBIT",location:"Hyderabad",package:"7L"},
{name:"MGIT",location:"Hyderabad",package:"6L"},
{name:"KL University",location:"Vijayawada",package:"6L"},
{name:"GITAM",location:"Vizag",package:"6L"},
{name:"Andhra University",location:"Vizag",package:"5L"},
{name:"JNTU Kakinada",location:"Kakinada",package:"5L"},
{name:"SRKR",location:"Bhimavaram",package:"5L"},
{name:"Vignan University",location:"Guntur",package:"5L"},
{name:"VR Siddhartha",location:"Vijayawada",package:"5L"},
{name:"Gayatri Vidya Parishad",location:"Vizag",package:"5L"},
{name:"Sasi Institute",location:"Tadepalligudem",package:"4L"},
{name:"Malla Reddy College",location:"Hyderabad",package:"5L"}
]
};
}

// BIPC
else if(req.params.interest==="bipc"){
result={
path:"Intermediate BiPC",
description:"Best for medical and healthcare careers",
streams:["BiPC (Biology, Physics, Chemistry)"],
courses:[
"MBBS","BDS","B.Pharmacy","Nursing","Physiotherapy"
],
next:"Medical Field",
job:"Doctor",
salary:"5L - 25L",
colleges:[
{name:"AIIMS Delhi",location:"Delhi",package:"20L"},
{name:"AIIMS Bhopal",location:"Bhopal",package:"18L"},
{name:"AIIMS Rishikesh",location:"Rishikesh",package:"18L"},
{name:"JIPMER",location:"Puducherry",package:"15L"},
{name:"CMC Vellore",location:"Vellore",package:"14L"},
{name:"Osmania Medical College",location:"Hyderabad",package:"10L"},
{name:"Gandhi Medical College",location:"Hyderabad",package:"9L"},
{name:"Andhra Medical College",location:"Vizag",package:"9L"},
{name:"SV Medical College",location:"Tirupati",package:"8L"},
{name:"AFMC",location:"Pune",package:"12L"},
{name:"KGMU",location:"Lucknow",package:"11L"},
{name:"IMS BHU",location:"Varanasi",package:"11L"},
{name:"NIMS",location:"Hyderabad",package:"9L"},
{name:"Apollo Medical College",location:"Chennai",package:"8L"},
{name:"KIMS",location:"Hyderabad",package:"10L"}
]
};
}

// MEC
else if(req.params.interest==="mec"){
result={
path:"Intermediate MEC",
description:"Best for commerce, business and finance",
streams:["MEC (Maths, Economics, Commerce)"],
courses:[
"B.Com","BBA","CA","CS","Banking","Finance"
],
next:"Commerce Field",
job:"Business / Banking",
salary:"3L - 15L",
colleges:[
{name:"SRCC",location:"Delhi",package:"12L"},
{name:"Hansraj College",location:"Delhi",package:"10L"},
{name:"Hindu College",location:"Delhi",package:"11L"},
{name:"Christ University",location:"Bangalore",package:"9L"},
{name:"St Xavier's",location:"Mumbai",package:"9L"},
{name:"Symbiosis",location:"Pune",package:"9L"},
{name:"Loyola College",location:"Chennai",package:"8L"},
{name:"NM College",location:"Mumbai",package:"8L"},
{name:"Osmania University",location:"Hyderabad",package:"6L"},
{name:"Andhra University",location:"Vizag",package:"6L"},
{name:"Kakatiya University",location:"Warangal",package:"5L"},
{name:"ICFAI",location:"Hyderabad",package:"6L"}
]
};
}

// DIPLOMA
else if (req.params.interest === "diploma") {
    result = {
        path: "Diploma (Polytechnic)",
        description: "A 3-year technical foundation focusing on practical skills and industry readiness. Ideal for students who prefer hands-on learning over purely theoretical studies.",
        next: "B.Tech/B.E (Lateral Entry into 2nd Year) via ECET",
        job: "Junior Engineer (JE), Technical Assistant, Assistant Loco Pilot, or Maintenance Lead",
        salary: "3L - 8L (Varies by specialization)",
        // New field to feed your dynamic subjects list
        subjects: [
            "Applied Mathematics",
            "Engineering Physics",
            "Technical Drawing",
            "Applied Mechanics",
            "Computer Fundamentals",
            "Workshop Practice"
        ],
        // Deepening the college data with specific top-tier options
        colleges: [
            { name: "J.N. Govt Polytechnic (Ramanthapur)", location: "Hyderabad", package: "4.5L" },
            { name: "S.V. Govt Polytechnic", location: "Tirupati", package: "3.8L" },
            { name: "Govt Polytechnic for Boys", location: "Vizag", package: "3.5L" },
            { name: "Andhra Polytechnic College", location: "Kakinada", package: "4L" }
        ]
    };
}

// ITI
else if(req.params.interest==="iti"){
result={
path:"ITI",
description:"Skill-based training for quick employment",
next:"Job",
job:"Electrician",
salary:"1.5L - 5L",
colleges:[
{name:"Govt ITI Hyderabad",location:"Hyderabad",package:"3L"},
{name:"Govt ITI Vijayawada",location:"Vijayawada",package:"2.5L"}
]
};
}

// SHORT COURSES
else{
result={
path:"Short Courses",
description:"Short-term skill-based courses",
courses:[
"Dietetics","Fashion Designing","Photography",
"Beautician","Graphic Designing"
],
next:"Skill Jobs",
job:"Freelancer / Technician",
salary:"1L - 4L",
colleges:[]
};
}

res.send(result);
});

// PROFILE
app.get("/profile/:username", async (req,res)=>{
res.send(await User.findOne({username:req.params.username}));
});

app.listen(3000,()=>console.log("Server running on port 3000"));