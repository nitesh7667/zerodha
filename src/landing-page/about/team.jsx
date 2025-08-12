export default function Team() {
  return (
    <>
      <div className="container text-center">
        <h2>people</h2>
        <div className="row mt-5 m-5 mb-5 align-items-center">
          <div className="col-6">
            <img
              src="mehra.jpg"
              alt="my photo"
              style={{ height: "300px", width: "300px", borderRadius: "50%",  marginTop:"50px"}}
            />
            <h5 className="mt-5">NITESH KUMAR</h5>
            <p className="mt-3">Student,CSE</p>
          </div>
          <div className="col-6">
            <p style={{marginLeft:"-50px", marginRight:"100px"}}>
              I come from a small town with big dreams. What started as a
              curiosity for how websites work soon turned into a deep passion
              for building real-world digital products.
            </p>
            <p style={{marginLeft:"-50px", marginRight:"100px"}}>
              With no shortcuts and no fancy degrees, I taught myself everything
              — from HTML to full-stack web development. I believe great
              products don't need to be complicated — they need to solve real
              problems, work smoothly, and feel human.
            </p>
            <p style={{marginLeft:"-50px", marginRight:"100px"}}>
              I'm currently building projects using the MERN stack (MongoDB,
              Express, React, Node.js) with a focus on clean UI, efficient code,
              and practical use cases. My goal? To keep learning, keep building,
              and maybe someday — create something that people can't live
              without.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
