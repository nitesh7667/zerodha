function LeftImage({
  imgUrl,
  Heading,
  Paragraph,
  tryDemo,
  learnMore,
  googlePlay,
  macOS,
  imgLink
}) {
  return (
    <>
      <div className="container">
        <div className="row  overflow-x-hidden">
          <div className="col-6 ml-5 mt-5 item-aline-center">
             <a href={imgLink}><img src={imgUrl} alt="" /></a>
          </div>
          <div className="col-6 text-center">
            <h1
              className="mt-5 p-3  text-start text-muted"
              style={{ marginLeft: "70px" }}
            >
              {Heading}
            </h1>
            <p
              className="mr-2  mr-5 text-start text-muted"
              style={{
                marginLeft: "70px ",
                fontSize: "20px",
                marginRight: "80px",
              }}
            >
              {Paragraph}
            </p>
            <div className="mt-4 mb-4 text-start ">
              <a
                href={tryDemo}
                className="text-decoration-none  d-inline-block fs-5 text-start"
                style={{ marginRight: "100px", marginLeft:"70px" }}
              >
                try demo <i class="fa-solid fa-arrow-right"></i>
              </a>
              <a
                href={learnMore}
                className="text-decoration-none fs-5 text-start d flex"
              >
                learn more <i class="fa-solid fa-arrow-right"></i>
              </a>
            </div>
            <div className="m-4 mt-5 text-start" >
              <a href="https://play.google.com/store/apps/details?id=com.zerodha.kite3" style={{ marginRight: "70px", marginLeft:"45px" }}>
                {" "}
                <img src={googlePlay} alt="" />
              </a>
              <a href="https://apps.apple.com/in/app/zerodha-kite-trade-invest/id1449453802">
                {" "}
                <img src={macOS} alt="" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default LeftImage;
