import 'bootstrap/dist/css/bootstrap.min.css';
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaXTwitter,
} from 'react-icons/fa6';

export default function Footer() {
  return (
    <footer className="bg-dark text-light pt-4 pb-3 mt-auto">
      <div className="container">

        <div className="row">

          {/* Brand */}
          <div className="col-md-4 mb-3">
            <h5>My List App</h5>

            <p className="text-secondary">
              Simple React + Bootstrap todo application.
            </p>
          </div>

          {/* Links */}
          <div className="col-md-4 mb-3">
            <h5>Quick Links</h5>

            <ul className="list-unstyled">
              <li>
                <a
                  href="/"
                  className="text-light text-decoration-none"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="/about"
                  className="text-light text-decoration-none"
                >
                  About
                </a>
              </li>

              <li>
                <a
                  href="/contact"
                  className="text-light text-decoration-none"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="col-md-4 mb-3">
            <h5>Follow Us</h5>

            <div className="d-flex gap-3 fs-4">

              <a
                href="https://github.com"
                className="text-light"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub />
              </a>

              <a
                href="https://instagram.com"
                className="text-light"
                target="_blank"
                rel="noreferrer"
              >
                <FaInstagram />
              </a>

              <a
                href="https://linkedin.com"
                className="text-light"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://x.com"
                className="text-light"
                target="_blank"
                rel="noreferrer"
              >
                <FaXTwitter />
              </a>

            </div>
          </div>

        </div>

        <hr className="border-secondary" />

        <div className="text-center text-secondary">
          © {new Date().getFullYear()} My Social Media App. All rights reserved.
        </div>

      </div>
    </footer>
  );
}