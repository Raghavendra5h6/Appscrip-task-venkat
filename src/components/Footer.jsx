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
            <p>
              Currency: USD <br />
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
          <h4>FOLLOW US</h4>
          <h4>metta muse ACCEPTS</h4>

        </div>
      </div>

      <div className="copyright">
        <p>© 2023 mettā muse. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
