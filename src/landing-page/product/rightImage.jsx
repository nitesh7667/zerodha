function RightImage({ imgURL, heading, paragraph, learnMore,imgLink }) {
  return (
    <>
      <div className="container">
        <div className="row overflow-x-hidden">
          <div className="col-6 ml-5 mt-5 item-aline-center">
            <h1  className="mt-5 p-3  text-start text-muted"
              style={{ marginLeft: "70px", marginTop:"50px" }}>{heading}</h1>
            <p  className="mr-2  mr-5 text-start text-muted"
              style={{
                marginLeft: "80px ",
                fontSize: "20px",
                marginRight: "80px",
              }}>{paragraph}</p>
            <a href={learnMore}  className="text-decoration-none  d-inline-block fs-5 text-start"
                style={{ marginLeft:"80px"}}>
              learn more <i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>
          <div className="col-6">
           <a href={imgLink}><img src={imgURL} alt="" /></a> 
          </div>
        </div>
      </div>
    </>
  );
}

export default RightImage;
