import { useState,useEffect } from "react";
import { Link, useNavigate,useParams } from "react-router-dom";

function Trainer_Update_Profile(){
    let trainerid = localStorage.getItem("trainerid");
    const params = useParams();
    const navigate = useNavigate();
    const [certi,setCerti] = useState("");
    const [exp,setExp] = useState("");
  
    const [imgpath,setImgpath] = useState("");
     const [profile,setProfile] = useState([]);
    
        useEffect(() => {
            getsingleprofiledetail();
        }, [])
    
        async function getsingleprofiledetail() {
            const result = await fetch(`http://localhost:5000/trainergetsingleprofiledetail/${params.pid}`)
            const res = await result.json();
            //setProfile(res);
            setCerti(res.certification_detail)
            setExp(res.experience)
            setImgpath("http://localhost:5000/trainer_img/"+res.trainer_img);
            // console.log(res);
        }

    const [errors,setErrors] =  useState({

    })
    const x= {};

    const handleValidation = (e)=>{
      e.preventDefault();
      var v = /^[a-zA-Z ]{3,50}$/;

      if(certi == ""){
          x.certi = "Please Enter Certificate Name";
      }
      else if(!v.test(certi)){
        x.certi = "Please Enter Only Alphabets in Certificate Name"
      }
      else{
        x.certi=""
      }

      
      if(exp==""){
          x.exp = "Please Enter Experience";
      }
      else{
        x.exp=""
      }


      setErrors(x);
      if(x.certi=="" && x.exp=="") 
      {
        //alert("REgister");
        updateprofile();
      }else{
       
        //alert("Error Found");
      }
    }


    const handlefile = (e) => {
        setImgpath(e.target.files[0]);
    }
    const updateprofile = async ()=>{
        //console.log(cat);
  
        let formdata = new FormData();
        formdata.append("certi",certi);
        formdata.append("exp",exp);
               
        formdata.append("image1",imgpath);
        formdata.append("trainerid",trainerid);
        formdata.append("pid",params.pid);

        const result = await fetch('http://localhost:5000/updateprofile',{
            method : 'post',
            body: formdata
        })
  
        let res = await result.json();
        if(res){
                
          alert("Profile Updated Successfully");
          navigate("/trainer_view_profile");
          
        }
        else{
          alert("Check Your Data");
        }
      }


    return(
        <>
         <section class="section" id="our-classes">
        <div class="container">
            <div class="row">
                <div class="col-lg-6 offset-lg-3">
                    <div class="section-heading">
                        <h2>UPDATE<em>PROFILE DETAIL</em></h2>
                        <img src="assets/images/line-dec.png" alt="" />
                        <p>If you appreciate quality, then we are for you.</p>
                    </div>
                </div>
            </div>
            <div class="row" id="tabs">
             
              <div class="col-lg-6">
                <div class="contact-form">
                        <form id="contact" name="form1" method="post" onSubmit={handleValidation}>
                          <div class="row">
                            <div class="col-md-12 col-sm-12">
                              <fieldset>
                                <input name="txtcerti" type="text" placeholder="Enter Certification Detail" value={certi} onChange={(e)=>setCerti(e.target.value)}/>
                                {errors.certi ? <p style={{color:"red"}}>{errors.certi}</p> : null}
                              </fieldset>
                            </div>
                            
                             <div class="col-lg-12">
                              <fieldset>
                                <textarea name="txtexp" rows="6"  placeholder="Enter Your Experience" value={exp} onChange={(e)=>setExp(e.target.value)} ></textarea>
                                {errors.exp ? <p style={{color:"red"}}>{errors.exp}</p> : null}
                              </fieldset>
                            </div>
                            
                            <div class="col-md-12 col-sm-12">
                              <fieldset>
                                Select Trainer Image<br/>
                                <input name="txtimg" type="file"  onChange={handlefile} />
                                <img src={imgpath} style={{width: "150px",height:"150px"}} />
                              </fieldset>
                            </div>
                            
                            <div class="col-lg-12 mt-3">
                              <fieldset>
                                <button type="submit" id="form-submit" className="main-button" name="btnupdate" >UPDATE PROFILE</button>
                                &nbsp;&nbsp;&nbsp;
                                <Link className="btn123" to="/trainer_view_profile">VIEW PROFILE</Link>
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

export default Trainer_Update_Profile;