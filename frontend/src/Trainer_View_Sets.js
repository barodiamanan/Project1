import { useState,useEffect } from "react";
import { Link, useNavigate,useParams } from "react-router-dom";

function Trainer_View_Sets(){
    let trainerid = localStorage.getItem("trainerid");
    const [client,setClient] = useState([]);
     const [sets,setSets] = useState([]);
    
        useEffect(() => {
            getsetsdetail();
        }, [])
    
        async function getsetsdetail() {
            const result = await fetch(`http://localhost:5000/getsetsdetail/${trainerid}`)
            const res = await result.json();
            console.log(res);
            setSets(res);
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
        const deletesets = async (sid)=>{
            const result = await fetch(`http://localhost:5000/deletesetsdetail/${sid}`,{
              method: 'Delete'
            })
      
            let res = await result.json();
            if(res){
                getsetsdetail();
            }
          }
        
    return(
        <>
          <section className="section" id="our-classNamees">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 offset-lg-3">
                            <div className="section-heading">
                                <h2>VIEW<em> SETS DETAIL</em></h2>
                                <img src="assets/images/line-dec.png" alt="" />
                                <p>If you appreciate quality, then we are for you.</p>
                            </div>
                        </div>
                    </div>
                    <div className="row" id="tabs">
                        
                        <div className="col-lg-12 mb-5" >
                            <div className="">
                               
                                {
                                    sets.length > 0
                                        ?
                                        <table className="table table-bordered">
                                            <thead>
                                                <tr>
                                                    <th>SETS ID</th>
                                                    <th>SETS DATE</th>
                                                    <th>CLIENT NAME</th>
                                                    <th>VIEW SETS DETAIL</th>
                                                    
                                                    <th>DELETE</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                    sets.map((item, index) =>
                                                        <tr>
                                                            <td>{item.sets_id}</td>
                                                            <td>{new Date(item.sets_date).toLocaleDateString()}</td>
                                                            <td>{
                                                                client.map((item2, index2) =>
                                                                    item2.client_id == item.client_id
                                                                        ?
                                                                        item2.client_name
                                                                        :
                                                                        null
                                                                )
                                                            }</td>
                                                           <td><Link to={"/trainer_view_sets_detail/"+item.sets_id} className="btn btn-primary">VIEW SETS DETAIL</Link></td>
                                                        
                                                            
                                                            <td><button className="btn btn-primary" onClick={() => deletesets(item.sets_id)} >DELETE</button></td>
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

export default Trainer_View_Sets;