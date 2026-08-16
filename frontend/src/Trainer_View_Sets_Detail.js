import { useState,useEffect } from "react";
import { Link, useNavigate,useParams } from "react-router-dom";

function Trainer_View_Sets_Detail(){
    const params = useParams();
    let trainerid = localStorage.getItem("trainerid");
   
     const [setdetail,setSetdetail] = useState([]);
    
        useEffect(() => {
            getsetsddetail();
        }, [])
    
        async function getsetsddetail() {
            const result = await fetch(`http://localhost:5000/getsetsddetail/${params.sid}`)
            const res = await result.json();
            console.log(res);
            setSetdetail(res);
            // console.log(res);
        }
    
       
        const deletesetsdetails = async (sid,dname)=>{
            const result = await fetch(`http://localhost:5000/deletesetsddetail/${sid}/${dname}`,{
              method: 'Delete'
            })
      
            let res = await result.json();
            if(res){
                getsetsddetail();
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
                            <Link to={"/trainer_add_sets_detail/"+params.sid} className="main-button btn btn-primary">ADD SETS DETAIL</Link>
                            <br/>
                                {
                                    setdetail.length > 0
                                        ?
                                        <table className="table table-bordered">
                                            <thead>
                                                <tr>
                                                    <th>SETS ID</th>
                                                    <th>DAY NAME</th>
                                                    <th>DESCRIPTION</th>
                                                    

                                                    <th>DELETE</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                    setdetail.map((item, index) =>
                                                        <tr>
                                                            <td>{item.sets_id}</td>
                                                            <td>{item.day_name}</td>
                                                            <td>{item.description}</td>
                                                           
                                                            
                                                            
                                                            <td><button className="btn btn-primary" onClick={() => deletesetsdetails(item.sets_id,item.day_name)} >DELETE</button></td>
                                                        </tr>
                                                    )
                                                }
                                            </tbody>
                                        </table>
                                        :
                                        <h2>No Sets Detail Found</h2>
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

export default Trainer_View_Sets_Detail;