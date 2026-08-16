function Home() {
    return (
        <>
            <div className="main-banner" id="top">
                <video autoplay muted loop id="bg-video">
                    <source src="/assets/images/gym-video.mp4" type="video/mp4" />
                </video>

                <div className="video-overlay header-text">
                    <div className="caption">
                        <h6>work harder, get stronger</h6>
                        <h2>easy with our <em>gym</em></h2>

                    </div>
                </div>
            </div>
          
            <section className="section" id="features">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 offset-lg-3">
                            <div className="section-heading">
                                <h2>Welcome To <em>Fitness Club</em></h2>
                                <img src="/assets/images/line-dec.png" alt="waves"/>
                                    <p>Fitness Club Provides you the facility to become member with our website online booking facility and also provides you the trainer selection facility in your package as per your choice. and trainer can upload video and member can easily view the video for exercise sets. video facility is provide for exercise from home.</p>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <ul className="features-items">
                                <li className="feature-item">
                                    <div className="left-icon">
                                        <img src="/assets/images/features-first-icon.png" alt="First One"/>
                                    </div>
                                    <div className="right-content">
                                        <h4>View Packages</h4>
                                        <p>Member Can View The Packages and select the packages as per their convienence</p>

                                    </div>
                                </li>
                                <li className="feature-item">
                                    <div className="left-icon">
                                        <img src="/assets/images/features-first-icon.png" alt="second one" />
                                    </div>
                                    <div className="right-content">
                                        <h4>Select Trainer</h4>
                                        <p>We provides you the facility of select trainer in your packages as per your choices..</p>

                                    </div>
                                </li>

                            </ul>
                        </div>
                        <div className="col-lg-6">
                            <ul className="features-items">
                                <li className="feature-item">
                                    <div className="left-icon">
                                        <img src="/assets/images/features-first-icon.png" alt="fourth muscle" />
                                    </div>
                                    <div className="right-content">
                                        <h4>Upload Video</h4>
                                        <p>Trainer Can Upload Exercise video for those who cannot able to reach the gym for some reason.</p>

                                    </div>
                                </li>
                                <li className="feature-item">
                                    <div className="left-icon">
                                        <img src="/assets/images/features-first-icon.png" alt="training fifth" />
                                    </div>
                                    <div className="right-content">
                                        <h4>Diet Chart</h4>
                                        <p>Trainer Can upload diet chart for specific user as per requirements and member can view diet chart.</p>

                                    </div>
                                </li>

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

export default Home;