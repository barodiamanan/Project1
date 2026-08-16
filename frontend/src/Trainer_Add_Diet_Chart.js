import { useState,useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function Trainer_Add_Diet_Chart(){
    let trainerid = localStorage.getItem("trainerid");
    const navigate = useNavigate();
    const [cid,setCid] = useState("0");
    const [imgpath,setImgpath] = useState("");

    const [client,setClient] = useState([]);
    
    
    useEffect(() => {
            getclientdetail();
        }, [])
    
        async function getclientdetail() {
            const result = await fetch(`http://localhost:5000/fetchclientdetail`)
            const res = await result.json();
            setClient(res);
            // console.log(res);
        }
    const [errors,setErrors] =  useState({

    })
    const x= {};

    const handleValidation = (e)=>{
      e.preventDefault();
      
        if(cid=="0")
        {
          x.cid = "Please Select Client";
        }else{
          x.cid = "";
        }

        if(imgpath == ""){
          x.imgpath = "Please Select Diet Plan Chart";
        }else{
          x.imgpath = "";
        }
      
        setErrors(x);
        if(x.cid=="" && x.imgpath==""){
          savedietchart();
        }else{
          alert('Error');
        }
   
    }


    const handlefile = (e) => {
        setImgpath(e.target.files[0]);
    }
    const savedietchart = async ()=>{
        //console.log(cat);
  
        let formdata = new FormData();
        formdata.append("cid",cid);  
        formdata.append("image1",imgpath);
        formdata.append("trainerid",trainerid);

        const result = await fetch('http://localhost:5000/savedietchart',{
            method : 'post',
            body: formdata
        })
  
        let res = await result.json();
        if(res.trainer_id){
          alert("Diet Chart Successfully");
          navigate("/trainer_view_diet_chart");
        }else if(res.result=="Diet Already Allocated"){
                
          alert("Diet Already Allocated");
          navigate("/trainer_view_diet_chart");
          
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
                        <h2>ADD<em> DIET DETAIL</em></h2>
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
                                <select name="selclient"  onChange={(e)=>setCid(e.target.value)}>
                                    <option value="0">--Select Client--</option>
                                    {
                                                    client.map((item, index) =>
                                                        <option value={item.client_id}>{item.client_name}</option>
                                                    )
                                                }
                                </select>    
                                {errors.cid ? <p style={{color:"red"}}>{errors.cid}</p> : null}
                              </fieldset>
                            </div>
                            
                             
                            
                            <div class="col-md-12 col-sm-12">
                              <fieldset>
                                Select Diet Chart Image<br/>
                                <input name="txtimg" type="file" onChange={handlefile} />
                                
                              </fieldset>
                            </div>
                            
                            <div class="col-lg-12 mt-3">
                              <fieldset>
                                <button type="submit" id="form-submit" className="main-button" name="btnsave" >SAVE DIET CHART</button>
                                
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

export default Trainer_Add_Diet_Chart;