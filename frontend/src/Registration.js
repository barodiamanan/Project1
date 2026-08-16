import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Registration(){

    const navigate = useNavigate();
    const [name,setName] = useState("");
    const [add,setAdd] = useState("");
    const [city,setCity] = useState("");
    const [mno,setMno] = useState("");
    const [email,setEmail] = useState("");
    const [pwd,setPwd] = useState("");
    const [gender,setGender] = useState("");

    const [errors,setErrors] =  useState({

    })
    const x= {};

    const handleValidation = (e)=>{
      e.preventDefault();
      var v = /^[a-zA-Z ]{3,50}$/;

      if(name == ""){
          x.name = "Please Enter Your Name";
      }
      else if(!v.test(name)){
        x.name = "Please Enter Only Alphabets in Your Name"
      }
      else{
        x.name=""
      }

      if(add==""){
          x.add = "Please Enter Your Address";
      }else{
        x.add=""
      }

      if(city==""){
          x.city = "Please Enter Your City Name";
      }
      else if(!v.test(city)){
        x.city = "Please Enter Only Alphabets in Your City Name"
      }
      else{
        x.city=""
      }

      var v = /^[0-9]{10,10}$/;
      if(mno==""){
          x.mno = "Please Enter Your Mobile No";
      }else if(mno.length!=10){
        x.mno = "Please Enter your Mobile No 10 Digit Long";
      }else if(!v.test(mno)){
        x.mno = "Please Enter Only Digits in Your Mobile No"
      }
      else{
        x.mno=""
      }

      var v = /^[a-zA-Z0-9.-_]+@[a-zA-Z0-9.-_]+\.([a-zA-Z]{2,4})+$/;
      if(email==""){
          x.email = "Please Enter Your Email Id";
      }
      else if(!v.test(email)){
        x.email = "Please Enter Valid Email Id"
      }
      else{
        x.email=""
      }


      if(pwd==""){
          x.pwd = "Please Enter Your Password";
      }else if(pwd.length<6){
        x.pwd = "Please Enter your Password More than 6 Character";
      }else if(pwd.length>10){
        x.pwd = "Please Enter your Password Less than 10 Character";
      }
      else{
        x.pwd=""
      }

      if(gender==""){
        x.gender = "Please Select Gender";
      }else{
        x.gender="";
      }

      setErrors(x);
      if(x.name=="" && x.add=="" && x.city=="" && x.mno=="" && x.email=="" && x.pwd =="" && x.gender=="") 
      {
        //alert("REgister");
        regisclient();
      }else{
       
        //alert("Error Found");
      }
    }

    const regisclient = async ()=>{
        const result = await fetch("http://localhost:5000/regisclient",{
            method: "post",
            body: JSON.stringify({name,add,city,mno,email,pwd,gender}),
            headers: {
                "Content-Type": "application/json"
            }
        })

        let res = await result.json();
        if(res.result=="Email Id Already Exists")
        {
            
            alert(res.result);
        }else{
            navigate("/login");
        }
    }

    return(
        <>
         <section class="section" id="our-classes">
        <div class="container">
            <div class="row">
                <div class="col-lg-6 offset-lg-3">
                    <div class="section-heading">
                        <h2>REGISTRATION<em>FORM</em></h2>
                        <img src="assets/images/line-dec.png" alt="" />
                        <p>If you appreciate quality, then we are for you.</p>
                    </div>
                </div>
            </div>
            <div class="row" id="tabs">
              <div class="col-lg-6">
                <ul>
                  <li><img src="assets/images/regis1.gif" style={{width:"550px", height:"500px" }} alt="First Class" /></li>
                 
                </ul>
              </div>
              <div class="col-lg-6">
                <div class="contact-form">
                        <form id="contact" name="form1" method="post" onSubmit={handleValidation}>
                          <div class="row">
                            <div class="col-md-12 col-sm-12">
                              <fieldset>
                                <input name="txtname" type="text" placeholder="Enter Your Name" value={name} onChange={(e)=>setName(e.target.value)}/>
                                {errors.name ? <p style={{color:"red"}}>{errors.name}</p> : null}
                              </fieldset>
                            </div>
							 <div class="col-lg-12">
                              <fieldset>
                                <textarea name="txtadd" rows="6"  placeholder="Enter Address"value={add} onChange={(e)=>setAdd(e.target.value)} ></textarea>
                                {errors.add ? <p style={{color:"red"}}>{errors.add}</p> : null}
                              </fieldset>
                            </div>
							<div class="col-md-6 col-sm-12">
                              <fieldset>
                                <input name="txtcity" type="text" placeholder="Enter City " value={city} onChange={(e)=>setCity(e.target.value)}/>
                                {errors.city ? <p style={{color:"red"}}>{errors.city}</p> : null}
                              </fieldset>
                            </div>
							<div class="col-md-6 col-sm-12">
                              <fieldset>
                                <input name="txtmno" type="text" placeholder="Enter Mobile No" value={mno} onChange={(e)=>setMno(e.target.value)} />
                                {errors.mno ? <p style={{color:"red"}}>{errors.mno}</p> : null}
                              </fieldset>
                            </div>
                            <div class="col-md-6 col-sm-12">
                              <fieldset>
                                <input name="txtemail" type="text" placeholder="Enter Email ID" value={email} onChange={(e)=>setEmail(e.target.value)}/>
                                {errors.email ? <p style={{color:"red"}}>{errors.email}</p> : null}
                              </fieldset>
                            </div>
							<div class="col-md-6 col-sm-12">
                              <fieldset>
                                <input name="txtpwd" type="password" placeholder="Enter Password"  value={pwd} onChange={(e)=>setPwd(e.target.value)}/>
                                {errors.pwd ? <p style={{color:"red"}}>{errors.pwd}</p> : null}
                              </fieldset>
                            </div>
							 
							
                           
							
							<div class="col-md-6 col-sm-12">
                              
                                Select Gender:<br/>
								<input type="radio" value="MALE" name="gender" onChange={(e)=>setGender(e.target.value)} /> MALE &nbsp;&nbsp;
								<input type="radio" value="FEMALE" name="gender" onChange={(e)=>setGender(e.target.value)} /> FEMALE
                                {errors.gender ? <p style={{color:"red"}}>{errors.gender}</p> : null}
                            </div>
                            <div class="col-lg-12 mt-3">
                              <fieldset>
                                <button type="submit" id="form-submit" class="main-button" name="btnregis" >REGISTER</button>
                              </fieldset>
                            </div>
                          </div>
                        </form>
                    </div>
              </div>
            </div>
        </div>
    </section>
        </>
    )
}

export default Registration;