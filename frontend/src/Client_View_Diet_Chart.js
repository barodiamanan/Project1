import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
function Client_View_Diet_Chart() {
  let clientid = localStorage.getItem("clientid");
     
       const [diet,setDiet] = useState([]);
      
          useEffect(() => {
              getclientdietdetail();
          }, [])
      
          async function getclientdietdetail() {
              const result = await fetch(`http://localhost:5000/clientgetdietdetail/${clientid}`)
              const res = await result.json();
              console.log(res);
              setDiet(res);
              // console.log(res);
          }
              

    return (
        <>
            <section className="section" id="our-classNamees">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 offset-lg-3">
                            <div className="section-heading">
                                <h2>VIEW<em> DIET CHART</em></h2>
                                <img src="assets/images/line-dec.png" alt="" />
                                <p>If you appreciate quality, then we are for you.</p>
                            </div>
                        </div>
                    </div>
                    <div className="row" id="tabs">
                        <div className="col-lg-12 pb-5">
                            <ul>
                                {
                                      diet.map((item, index) =>
                                <li><img src={"http://localhost:5000/diet_img/"+item.diet_chart} style={{ width: "600px", height: "500px", marginLeft: "100px" }} alt="" /></li>
                                    )
}
                            </ul>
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

export default Client_View_Diet_Chart;