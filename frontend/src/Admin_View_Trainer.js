import { Link,useNavigate } from "react-router-dom";
import { useState,useEffect } from "react";
function Admin_View_Trainer() {

    const navigate = useNavigate();
    const [trainer,setTrainer] = useState([]);

    useEffect(() => {
        getTrainerDetail();
    }, [])

    async function getTrainerDetail() {
        const result = await fetch("http://localhost:5000/gettrainerdetail")
        const res = await result.json();
        setTrainer(res);
        // console.log(res);
    }


    const deletetrainer = async (tid)=>{
        const result = await fetch(`http://localhost:5000/deletetrainer/${tid}`,{
          method: 'Delete'
        })
  
        let res = await result.json();
        if(res){
            getTrainerDetail();
        }
      }
    return (
        <>
            <section className="section" id="our-classNamees">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 offset-lg-3">
                            <div className="section-heading">
                                <h2>VIEW<em> TRAINER DETAIL</em></h2>
                                <img src="assets/images/line-dec.png" alt="" />
                                <p>If you appreciate quality, then we are for you.</p>
                            </div>
                        </div>
                    </div>
                    <div className="row" id="tabs">
                        
                        <div className="col-lg-12 mb-5" >
                            <div className="">
                                <Link to="/admin_add_Trainer" className="main-button btn btn-primary">ADD TRAINER DETAIL</Link>
                                <br/>
                                {
                                    trainer.length > 0
                                        ?
                                        <table className="table table-bordered">
                                            <thead>
                                                <tr>
                                                    <th>TRAINER ID</th>
                                                    <th>TRAINER NAME</th>
                                                    <th>ADDRESS</th>
                                                    <th>CITY</th>
                                                    <th>MOBILE NO</th>
                                                    <th>EMAIL ID</th>
                                                    <th>GENDER</th>
                                                    <th>UPDATE</th>
                                                    <th>DELETE</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                    trainer.map((item, index) =>
                                                        <tr>
                                                            <td>{item.trainer_id}</td>
                                                            <td>{item.trainer_name}</td>
                                                            <td>{item.address}</td>
                                                            <td>{item.city}</td>
                                                            <td>{item.mobile_no}</td>
                                                            <td>{item.email_id}</td>
                                                            <td>{item.gender}</td>
                                                            <td><Link to={'/admin_update_trainer/' + item.trainer_id} className="btn btn-primary">UPDATE</Link></td>
                                                            <td><button className="btn btn-primary" onClick={() => deletetrainer(item.trainer_id)} >DELETE</button></td>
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

export default Admin_View_Trainer;