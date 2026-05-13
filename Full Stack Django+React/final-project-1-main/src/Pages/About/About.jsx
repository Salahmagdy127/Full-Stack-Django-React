import "./About.css";
import { Link } from "react-router";
export default function About() {
  return (
    <section className="about-section">
      <div className="container">
        <div className="row align-items-center g-4">
          {/* Text */}
          <div className="col-12 col-md-6">
            <h2 className="about-title mb-3">About Us</h2>
            <p className="about-subtitle mb-4">
              A modern fashion store offering trendy clothes with high quality
              and affordable prices, providing an easy shopping experience and
              fast delivery to all regions.
            </p>

            <ul className="about-list list-unstyled mb-4">
              <li>
                <span className="check-icon" aria-hidden="true"></span>
                Comfortable fabrics that last long
              </li>
              <li>
                <span className="check-icon" aria-hidden="true"></span>
                Weekly updated fashion trends
              </li>
              <li>
                <span className="check-icon" aria-hidden="true"></span>
                Easy return & exchange within 14 days
              </li>
            </ul>

            <Link to="/"><button className="btn about-btn">Home</button></Link>
          </div>

          {/* Background image */}
          <div className="col-12 col-md-6 order-md-2 text-center">
            <div className="about-img"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
