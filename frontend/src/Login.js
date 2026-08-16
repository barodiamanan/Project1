import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [pwd, setPwd] = useState("");


    const handledata = async (e) => {
        e.preventDefault();
        const result = await fetch('http://127.0.0.1:5000/logUser',{
            method : 'post',
            body: JSON.stringify({email,pwd}),
            headers :{
              "content-type" : "application/json"
            },
        })
  
        let res = await result.json();
        if(res.client_name){
            localStorage.setItem("clientid",res.client_id);
            navigate("/client_view_package");
          //console.log(res);
          //console.log(res.cust_name);
          //alert("Client Login Successfully");
        }else if(res.trainer_name)
        {
            localStorage.setItem("trainerid",res.trainer_id);
            //alert("Trainer Login Successfully");
            navigate("/trainer_manage_profile");
        }
        else if(res.result == "Admin Login Succesfully")
        {
          localStorage.setItem("admin_email","xyz");
          //alert(res.result);
          navigate("/admin_view_trainer");
          //alert(res.result);
        }else{
          alert(res.result);
        }
    }

    return (
        <>
            <section className="section" id="our-classNamees">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 offset-lg-3">
                            <div className="section-heading">
                                <h2>LOG<em>IN</em></h2>
                                <img src="assets/images/line-dec.png" alt="" />
                                <p>If you appreciate quality, then we are for you.</p>
                            </div>
                        </div>
                    </div>
                    <div className="row" id="tabs">
                        <div className="col-lg-6 pb-5">
                            <ul>
                                <li><img src="assets/images/log1.jpg" style={{ width: "380px", height: "250px", marginLeft: "100px" }} alt="" /></li>

                            </ul>
                        </div>
                        <div className="col-lg-6">
                            <div className="contact-form">
                                <form id="contact" name="form1" method="post" onSubmit={handledata}>
                                    <div className="row">

                                        <div className="col-md-12 col-sm-12">
                                            <fieldset>
                                                <input name="txtemail" type="email" placeholder="Enter Email ID" value={email} onChange={(e) => setEmail(e.target.value)} />
                                            </fieldset>
                                        </div>
                                        <div className="col-md-12 col-sm-12">
                                            <fieldset>
                                                <input name="txtpwd" type="password" placeholder="Enter Password" value={pwd} onChange={(e) => setPwd(e.target.value)} />
                                            </fieldset>
                                        </div>

                                        <div className="col-lg-12">
                                            <fieldset>
                                                <button type="submit" id="form-submit" className="main-button" name="btnsignin" >LOGIN</button>
                                            </fieldset>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section" id="call-to-action">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-10 offset-lg-1">
                            <div className="cta-content">
                                <h2>Don’t <em>think</em>, begin <em>today</em>!</h2>
                                <p>If you want to be a hit in life, you gotta be fit and fine.</p>

                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Login;