import { useState,useEffect } from "react";
import { Link, useNavigate,useParams } from "react-router-dom";

function Trainer_View_Diet_Chart(){
    let trainerid = localStorage.getItem("trainerid");
    const [client,setClient] = useState([]);
     const [diet,setDiet] = useState([]);
    
        useEffect(() => {
            getdietdetail();
        }, [])
    
        async function getdietdetail() {
            const result = await fetch(`http://localhost:5000/trainergetdietdetail/${trainerid}`)
            const res = await result.json();
            console.log(res);
            setDiet(res);
            // console.log(res);
        }
    
        useEffect(() => {
            getclientdetail();
        }, [])
    
        async function getclientdetail() {
            const result = await fetch(`http://localhost:5000/fetchclientdetail`)
            const res = await result.json();
            setClient(res);
            // console.log(res);
        }
        const deletediet = async (did)=>{
            const result = await fetch(`http://localhost:5000/deletedietchart/${did}`,{
              method: 'Delete'
            })
      
            let res = await result.json();
            if(res){
                getdietdetail();
            }
          }
        
    return(
        <>
          <section className="section" id="our-classNamees">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 offset-lg-3">
                            <div className="section-heading">
                                <h2>VIEW<em> DIET CHART DETAIL</em></h2>
                                <img src="assets/images/line-dec.png" alt="" />
                                <p>If you appreciate quality, then we are for you.</p>
                            </div>
                        </div>
                    </div>
                    <div className="row" id="tabs">
                        
                        <div className="col-lg-12 mb-5" >
                            <div className="">
                                <Link to="/trainer_add_diet_chart" className="main-button btn btn-danger">ADD DIET CHART DETAIL</Link>
                                <br/>
                                {
                                    diet.length > 0
                                        ?
                                        <table className="table table-bordered">
                                            <thead>
                                                <tr>
                                                    <th>DIET CHART ID</th>
                                                    <th>DIET DATE</th>
                                                    <th>CLIENT NAME</th>
                                                    <th>DIET CHART</th>
                                                    
                                                    <th>DELETE</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                    diet.map((item, index) =>
                                                        <tr>
                                                            <td>{item.diet_id}</td>
                                                            <td>{new Date(item.diet_date).toLocaleDateString()}</td>
                                                            <td>{
                                                                client.map((item2, index2) =>
                                                                    item2.client_id == item.client_id
                                                                        ?
                                                                        item2.client_name
                                                                        :
                                                                        null
                                                                )
                                                            }</td>
                                                           
                                                            <td><Link to={"http://localhost:5000/diet_img/"+item.diet_chart} target="_blank"><img src={"http://localhost:5000/diet_img/"+item.diet_chart} style={{width: "150px",height:"150px"}}/></Link></td>
                                                            
                                                            <td><button className="btn btn-primary" onClick={() => deletediet(item.diet_id)} >DELETE</button></td>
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

export default Trainer_View_Diet_Chart;