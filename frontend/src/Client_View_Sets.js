import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

function Client_View_Sets() {
    const params = useParams();
    let clientid = localStorage.getItem("clientid");

    const [setdetail, setSetdetail] = useState([]);

    useEffect(() => {
        getsetsddetail();
    }, [])

    async function getsetsddetail() {
        const result = await fetch(`http://localhost:5000/clientgetsetsddetail/${clientid}`)
        const res = await result.json();
        console.log(res);
        setSetdetail(res);
        // console.log(res);
    }


   

    return (
        <>
            <section class="section" id="features">
                <div class="container">
                    <div class="row">
                        <div class="col-lg-6 offset-lg-3">
                            <div class="section-heading">
                                <h2>Sets <em>Detail</em></h2>
                                <img src="assets/images/line-dec.png" alt="waves" />

                            </div>
                        </div>
                        <div class="col-lg-9">

                            <ul class="features-items">
                                {
                                    setdetail.length > 0
                                        ?

                                        setdetail.map((item, index) =>
                                            <li class="feature-item">
                                                <div class="left-icon">
                                                    <img src="assets/images/features-first-icon.png" alt="First One" />
                                                </div>
                                                <div class="right-content">
                                                    <h4>{item.day_name}</h4>
                                                    <p>{item.description}</p>
                                                   
                                                </div>
                                            </li>
                                        )

                                        :
                                        <h2>No Sets Detail Found</h2>
                                }
                            </ul>
                        </div>

                    </div>
                </div>
            </section>
        </>
    )
}

export default Client_View_Sets;