import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
            <img src={assets.logo} alt="" style={{width:"300px"}}/>
            <p>Welcome to the ultimate kick zone — jahaan style ki swag, comfort ki fit, aur street fashion ka desi tadka milta hai full-on Rasta vibe ke saath!
Chahe tum ho ready for a casual stroll, a high-energy hustle, ya chill scenes with your crew — Kick Cart Shoes has got your sole covered. Har pair mein hai ek bold attitude, all-day comfort, aur ek flavor jo kahin aur nahi milega.

Humare sneaker game ka scene hai simple — fast moves, chill moods, aur full-on desi reggae feels.
So slide in, lace up, and feel the fit, feel the vibe.
Kick Cart — One Love, One Step.</p>
            <div className="footer-social-icons">
                <img src={assets.facebook_icon} alt="" />
                <img src={assets.twitter_icon} alt="" />
                <img src={assets.linkedin_icon} alt="" />
            </div>
        </div>
        <div className="footer-content-center">
            <h2>COMPANY</h2>
            <ul>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy policy</li>
            </ul>
        </div>
        <div className="footer-content-right">
            <h2>GET IN TOUCH</h2>
            <ul>
                <li>+91 8798501353</li>
                <li>contact@Kick Cart.com</li>
            </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">Copyright 2025 ©Kick Cart.com - All Right Reserved.</p>
    </div>
  )
}

export default Footer
