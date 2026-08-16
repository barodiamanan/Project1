import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
function Client_View_Package() {

    const navigate = useNavigate();
    const [packaged, setPackaged] = useState([]);

    useEffect(() => {
        getpackagedetail();
    }, [])

    async function getpackagedetail() {
        const result = await fetch("http://localhost:5000/getpackagedetail")
        const res = await result.json();
        setPackaged(res);
        // console.log(res);
    }



    return (
        <>
            <section class="section" id="trainers">
                <div class="container">
                    <div class="row">
                        <div class="col-lg-6 offset-lg-3">
                            <div class="section-heading">
                                <h2>View <em>Packages</em></h2>
                                <img src="assets/images/line-dec.png" alt="" />
                                <p>If you appreciate quality, then we are for you.</p>
                            </div>
                        </div>
                    </div>
                    <div class="row">
                        {
                            packaged.length > 0
                                ?
                                packaged.map((item, index) =>
                                    <div class="col-lg-4">
                                        <div class="trainer-item">
                                            <div class="image-thumb">
                                                <img src={"http://localhost:5000/package_img/"+item.package_img} alt="" style={{width:"270px",height: "270px"}}/>
                                            </div>
                                            <div class="down-content">
                                                <span></span>
                                                <h4>{item.package_name}</h4>
                                                <p>Price: {item.price}/-</p>
                                                <p>Duration: {item.duration} Month</p>
                                                <Link className="btn123" to={"/client_view_package_detail/"+item.package_id}>VIEW PACKAGE DETAIL</Link>
                                            </div>
                                        </div>
                                    </div>
                                )
                                :
                                <h2>No Package Detail Found</h2>
                        }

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

export default Client_View_Package;