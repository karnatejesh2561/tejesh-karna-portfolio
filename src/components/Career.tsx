import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Developer</h4>
                <h5>Craftnotion Private Limited</h5>
              </div>
              <h3>Jul 2023 - Jul 2025</h3>
            </div>
            <p>
              Developed enterprise Salesforce features and web application functionality across the Together Buying and PalAsk.Ai products. Built reusable Lightning Web Components, automated business processes, integrated external services, and contributed to responsive web experiences, testing, deployments, and production support.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
