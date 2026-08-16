import { useState,useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function Admin_Update_Package(){
    const params = useParams();
    const navigate = useNavigate();
    const [name,setName] = useState("");
    const [duration,setDuration] = useState("");
    const [desc,setDesc] = useState("");
    const [price,setPrice] = useState("");
    const [imgpath,setImgpath] = useState("");
    useEffect(() => {
            getsinglepackagedetail();
        }, [])
    
        async function getsinglepackagedetail() {
            const result = await fetch(`http://localhost:5000/getsinglepackagedetail/${params.pid}`)
            const res = await result.json();
            setName(res.package_name);
            setDuration(res.duration);
            setDesc(res.description);
            setPrice(res.price);
            setImgpath("http://localhost:5000/package_img/"+res.package_img);
            // console.log(res);
        }

    const [errors,setErrors] =  useState({

    })
    const x= {};

    const handleValidation = (e)=>{
      e.preventDefault();
      var v = /^[a-zA-Z ]{3,50}$/;

      if(name == ""){
          x.name = "Please Enter Package Name";
      }
      else if(!v.test(name)){
        x.name = "Please Enter Only Alphabets in Package Name"
      }
      else{
        x.name=""
      }

      var v = /^[0-9]{1,10}$/;
      if(duration==""){
          x.duration = "Please Enter Package Duration";
      }else if(!v.test(duration)){
        x.duration = "Please Enter Only Digits in Package Duration"
      }
      else{
        x.duration=""
      }


      if(desc==""){
          x.desc = "Please Enter Package Description";
      }else{
        x.desc=""
      }

    
      var v = /^[0-9]{1,8}$/;
      if(price==""){
          x.price = "Please Enter Package Price";
      }else if(parseInt(price)<=0){
        x.price = "Please Enter Package Price Greater Than 0";
      }else if(!v.test(price)){
        x.price = "Please Enter Only Digits in Package Price"
      }
      else{
        x.price=""
      }

    

      setErrors(x);
      if(x.name=="" && x.duration=="" && x.desc=="" && x.price=="") 
      {
        //alert("REgister");
        updatepackage();
      }else{
       
        //alert("Error Found");
      }
    }


    const handlefile = (e) => {
        setImgpath(e.target.files[0]);
    }
    const updatepackage = async ()=>{
        //console.log(cat);
  
        let formdata = new FormData();
        formdata.append("name",name);
        formdata.append("duration",duration);
        formdata.append("description",desc);
        formdata.append("price",price);
        
        formdata.append("image1",imgpath);
        const result = await fetch(`http://localhost:5000/updatepackage/${params.pid}`,{
            method : 'put',
            body: formdata
        })
  
        let res = await result.json();
        if(res){
         
          //console.log(res);
        
          alert("Package Updated Successfully");
          navigate("/admin_view_package");
          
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
                        <h2>ADD<em>PACKAGE DETAIL</em></h2>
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
                                <input name="txtname" type="text" placeholder="Enter Package Name" value={name} onChange={(e)=>setName(e.target.value)}/>
                                {errors.name ? <p style={{color:"red"}}>{errors.name}</p> : null}
                              </fieldset>
                            </div>
                            <div class="col-md-12 col-sm-12">
                              <fieldset>
                                <input name="txtduration" type="text" placeholder="Enter Package Duration" value={duration} onChange={(e)=>setDuration(e.target.value)}/>
                                {errors.duration ? <p style={{color:"red"}}>{errors.duration}</p> : null}
                              </fieldset>
                            </div>
                             <div class="col-lg-12">
                              <fieldset>
                                <textarea name="txtadd" rows="6"  placeholder="Enter Package Description" value={desc} onChange={(e)=>setDesc(e.target.value)} ></textarea>
                                {errors.desc ? <p style={{color:"red"}}>{errors.desc}</p> : null}
                              </fieldset>
                            </div>
                            <div class="col-md-12 col-sm-12">
                              <fieldset>
                                <input name="txtprice" type="text" placeholder="Enter Price " value={price} onChange={(e)=>setPrice(e.target.value)}/>
                                {errors.price ? <p style={{color:"red"}}>{errors.price}</p> : null}
                              </fieldset>
                            </div>
                            <div class="col-md-12 col-sm-12">
                              <fieldset>
                                Select Package Image<br/>
                                <input name="txtimg" type="file"  onChange={handlefile} />
                                <img src={imgpath} style={{width: "150px",height: "150px"}}/>
                              </fieldset>
                            </div>
                            
                            <div class="col-lg-12 mt-3">
                              <fieldset>
                                <button type="submit" id="form-submit" class="main-button" name="btnupdate" >UPDATE</button>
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

export default Admin_Update_Package;