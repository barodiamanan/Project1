import { Link,useNavigate } from "react-router-dom";
import { useState,useEffect } from "react";
function Trainer_View_Profile() {
    let trainerid = localStorage.getItem("trainerid");
    const navigate = useNavigate();
    const [profile,setProfile] = useState([]);

    useEffect(() => {
        getprofiledetail();
    }, [])

    async function getprofiledetail() {
        const result = await fetch(`http://localhost:5000/trainergetprofiledetail/${trainerid}`)
        const res = await result.json();
        setProfile(res);
        // console.log(res);
    }


    
    return (
        <>
            <section className="section" id="our-classNamees">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 offset-lg-3">
                            <div className="section-heading">
                                <h2>VIEW<em> PROFILE DETAIL</em></h2>
                                <img src="assets/images/line-dec.png" alt="" />
                                <p>If you appreciate quality, then we are for you.</p>
                            </div>
                        </div>
                    </div>
                    <div className="row" id="tabs">
                        
                        <div className="col-lg-12 mb-5" >
                            <div className="">
                               
                                {
                                    profile.length > 0
                                        ?
                                        <table className="table table-bordered">
                                            <thead>
                                                <tr>
                                                    <th>PROFILE ID</th>
                                                    <th>CERTIFICATION NAME</th>
                                                    <th>EXPERIENCE</th>
                                                    <th>TRAINER IMAGE</th>
                                                    
                                                    <th>UPDATE</th>
                                                    
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                    profile.map((item, index) =>
                                                        <tr>
                                                            <td>{item.profile_id}</td>
                                                            <td>{item.certification_detail}</td>
                                                            <td>{item.experience}</td>
                                                            <td><img src={"http://localhost:5000/trainer_img/"+item.trainer_img} style={{width: "150px",height:"150px"}}/></td>
                                                            
                                                            <td><Link to={'/trainer_update_profile/' + item.trainer_id} className="btn btn-primary">UPDATE</Link></td>
                                                            
                                                        </tr>
                                                    )
                                                }
                                            </tbody>
                                        </table>
                                        :
                                        <h2>No Trainer Found</h2>
                                }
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

export default Trainer_View_Profile;