import { useState,useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function Trainer_Update_Sets_Detail(){
    const params = useParams();
    const navigate = useNavigate();
    const [name,setName] = useState("");
    const [description,setDescription] = useState("");
    
    useEffect(() => {
                getsinglesetsdetail();
            }, [])
        
            async function getsinglesetsdetail() {
                const result = await fetch(`http://localhost:5000/trainergetsinglesetsdetail/${params.sid}/${params.dname}`)
                const res = await result.json();
                //setProfile(res);
                setName(res.day_name)
                setDescription(res.description)
               
            }
    const [errors,setErrors] =  useState({

    })
    const x= {};

    const handleValidation = (e)=>{
      e.preventDefault();
      var v = /^[a-zA-Z ]{3,50}$/;

      if(name == ""){
          x.name = "Please Enter Day Name";
      }
      else if(!v.test(name)){
        x.name = "Please Enter Only Alphabets in Day Name"
      }
      else{
        x.name=""
      }

      if(description==""){
          x.description = "Please Enter Sets Description";
      }else{
        x.description=""
      }

     
      setErrors(x);
      if(x.name=="" && x.description=="") 
      {
        
        updatesetsdetail();
      }else{
       
        //alert("Error Found");
      }
    }

    const updatesetsdetail = async ()=>{
        let sid = params.sid;
      
        const result = await fetch("http://localhost:5000/updatesetsdetail",{
            method: "put",
            body: JSON.stringify({name,description,sid}),
            headers: {
                "Content-Type": "application/json"
            }
        })

        let res = await result.json();
        if(res)
        {
            //alert(res.result);
            navigate("/trainer_view_sets_detail/"+params.sid)
        }else{
            //navigate("/");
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
                        <h2>SETS <em>DETAIL</em></h2>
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
                                <input name="txtname" type="text" placeholder="Enter Day Name" value={name} onChange={(e)=>setName(e.target.value)}/>
                                {errors.name ? <p style={{color:"red"}}>{errors.name}</p> : null}
                              </fieldset>
                            </div>
                             <div class="col-lg-12">
                              <fieldset>
                                <textarea name="txtdesc" rows="6"  placeholder="Enter Description"value={description} onChange={(e)=>setDescription(e.target.value)} ></textarea>
                                {errors.description ? <p style={{color:"red"}}>{errors.description}</p> : null}
                              </fieldset>
                            </div>
                            
                            <div class="col-lg-12 mt-3">
                              <fieldset>
                                <button type="submit" id="form-submit" class="main-button" name="btnupdate" >UDPATE</button>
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

export default Trainer_Update_Sets_Detail;