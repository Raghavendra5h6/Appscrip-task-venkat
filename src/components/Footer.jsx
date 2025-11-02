import React, { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault(); // Prevent page reload
    if (email) {
      alert(`Subscribed with ${email}!`);
      setEmail("");
    } else {
      alert("Please enter a valid email.");
    }
  };

  return (
    <footer className="footer">
      <div className="first-part">
        <div className="newsletter">
          <h3>Be the first to know</h3>
          <p>Sign up for updates from mettā muse.</p>
          <form className="subscribe" onSubmit={handleSubscribe}>
            <div>
              <input
                type="email"
                placeholder="Enter your e-mail..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address"
                required
              />
            </div>
            <div>
              <button type="submit" aria-label="Subscribe to newsletter">
                Subscribe
              </button>
            </div>
          </form>
        </div>
        <div className="contact-info-section">
          <div className="contact-info">
            <p>📞 +44 221 133 5360</p>
            <p>✉️ customercare@mettamuse.com</p>
          </div>
          <div className="currency">
            <h4 className="currency-title">Currency</h4>
            <div className="currency-badge">
              <img
                height="30px"
                width="30px"
                src="https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg"
                alt="US Flag"
                className="currency-flag"
              />
              <div className="currency-diamond">+</div>
              <span className="currency-text">USD</span>
            </div>
            <p className="currency-note">
              Transactions will be completed in Euros and a currency reference is
              available on hover.
            </p>
          </div>
        </div>
      </div>
      <hr/>
      <div className="footer-links">
        <div>
          <h4>metta muse</h4>
          <ul>
            <li>About Us</li>
            <li>Stories</li>
            <li>Artisans</li>
            <li>Boutiques</li>
            <li>Contact Us</li>
            <li>EU Compliances Docs</li>
          </ul>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li>Orders & Shipping</li>
            <li>Join/Login as a Seller</li>
            <li>Payment & Pricing</li>
            <li>Return & Refunds</li>
            <li>FAQs</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>
        <div>
          <div>
            <div>
              <h4>FOLLOW US</h4>
            </div>
            <div  style={{ display: "flex", gap: "10px", fontSize: "24px" }}>
              <div>
               <i class="bi bi-instagram"></i>
              </div>
              <div>
                <i class="bi bi-linkedin"></i>
              </div>
            </div>
          </div>
          <div>
            <h4>metta muse ACCEPTS</h4>
            <div>
              <button>
                <i class="bi bi-google"></i> pay
              </button>
              <button>
                <svg width="32" height="11" viewBox="0 0 32 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10.026 20.052C15.5633 20.052 20.0521 15.5632 20.0521 10.026C20.0521 4.4888 15.5633 0 10.026 0C4.48881 0 0 4.4888 0 10.026C0 15.5632 4.48881 20.052 10.026 20.052Z" fill="#EB001B"/>
                  <path d="M21.4845 20.052C27.0218 20.052 31.5106 15.5632 31.5106 10.026C31.5106 4.4888 27.0218 0 21.4845 0C15.9473 0 11.4585 4.4888 11.4585 10.026C11.4585 15.5632 15.9473 20.052 21.4845 20.052Z" fill="#F79E1B"/>
                  <path d="M20.0522 10.0244C20.0522 6.5869 18.3335 3.5791 15.7554 1.86035C13.1772 3.72233 11.4585 6.73013 11.4585 10.0244C11.4585 13.3187 13.1772 16.4697 15.7554 18.1884C18.3335 16.4697 20.0522 13.4619 20.0522 10.0244Z" fill="#FF5F00"/>
                </svg>
              </button>
              <button>
                <i class="bi bi-paypal"></i>
              </button>
              <button style={{backgroundColor: "darkblue"}}>
                <svg width="43" height="11" viewBox="0 0 43 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7.11992 3.24843L8.22852 5.9354H6.01992L7.11992 3.24843ZM30.144 3.36015H25.8801V4.54465H30.0753V6.31925H25.8887V7.63982H30.1526V8.69828L33.1275 5.4828L30.1526 2.13124L30.144 3.36015ZM10.0017 0.0085931H15.7237L16.9941 2.78007L18.1715 0H33.0243L34.5684 1.70442L36.1654 0H42.9874L37.9471 5.51717L42.9358 11H36.0121L34.4681 9.29555L32.8568 11H8.63672L7.92917 9.29555H6.31068L5.60169 11H0L4.70651 0H9.61927L10.0017 0.0085931ZM22.4096 1.5526H19.2027L17.0543 6.61717L14.7268 1.5526H11.5443V8.44191L8.59375 1.5526H5.73919L2.32747 9.44737H4.55469L5.26224 7.74295H8.98047L9.68802 9.44737H13.5839V3.81132L16.0918 9.45597H17.7962L20.2884 3.82851V9.4574H22.3767L22.4111 1.55117L22.4096 1.5526ZM35.7872 5.51717L39.4124 1.5526H36.8027L34.5096 4.02473L32.2924 1.5526H23.8505V9.45597H32.1721L34.4839 6.96665L36.701 9.45597H39.3866L35.7872 5.51717Z" fill="white"/>
                </svg>
              </button>
              <button>
                <i class="bi bi-apple"></i> pay
              </button>
              <button style={{backgroundColor: "purple"}}>
                <i class="bi bi-google"></i> pay
              </button>
            </div>
          </div>
          
        </div>
      </div>

      <div className="copyright">
        <p>© 2023 mettā muse. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
