import { IoCallSharp } from "react-icons/io5";
import { MdPlace } from "react-icons/md";
import { TbMailPlus } from "react-icons/tb";

import { NavLink } from "react-router-dom";

export const Footers = () => {
  const footerIcon = {
    MdPlace: <MdPlace />,
    IoCallSharp: <IoCallSharp />,
    TbMailPlus: <TbMailPlus />,
  };

  return (
    <footer className="footer-section">
      <div className="copyright-area">
        <div className="container">
          <div className="grid grid-two-cols">
            <div className="copyright-text">
              <p className="text-light-gray text-sm font-sans">
                Copyright &copy; 2024, All Rights Reserved{" "}
                <NavLink 
                  to="https://github.com/codervoder69" 
                  target="_blank"
                  className="text-light-blue hover:text-blue-300 underline decoration-dotted transition-colors duration-200 font-sans"
                >
                  Harsh Sharma
                </NavLink>
              </p>
            </div>

            <div className="footer-menu">
              <ul className="flex space-x-6 font-sans">
                <li>
                  <NavLink 
                    to="/"
                    className="text-light-gray hover:text-white text-sm transition-colors duration-200"
                  >
                    Home
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="https://www.linkedin.com/in/harsh-sharma-698833247/"
                    target="_blank"
                    className="text-light-gray hover:text-blue-300 text-sm transition-colors duration-200"
                  >
                    Social
                  </NavLink>
                </li>
                
                <li>
                  <NavLink
                    to="https://github.com/codervoder69"
                    target="_blank"
                    className="text-light-gray hover:text-green-300 text-sm transition-colors duration-200"
                  >
                    Source Code
                  </NavLink>
                </li>
                
                <li>
                  <NavLink 
                    to="/contact"
                    className="text-light-gray hover:text-white text-sm transition-colors duration-200"
                  >
                    Contact
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};