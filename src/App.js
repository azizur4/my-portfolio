import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import Tilt from 'react-parallax-tilt';
import { ReactTyped } from 'react-typed';
import './App.css';

function App() {
  // --- 1. Menu State (For Mobile) ---
  const [menuOpen, setMenuOpen] = useState(false);

  // --- 2. EmailJS Logic ---
  const form = useRef();
  const sendEmail = (e) => {
    e.preventDefault();
    // REPLACE STRINGS WITH YOUR ACTUAL KEYS!
    emailjs.sendForm('service_wo70wyd', 'template_kw5u5jq', form.current, '_Moqhr1JPd3Yqr0a1')
      .then((result) => {
          alert("Message Sent Successfully!");
          e.target.reset();
      }, (error) => {
          alert("Failed to send message.");
      });
  };

  // --- 3. Tab Logic ---
  const [activeTab, setActiveTab] = useState('skills');
  const opentab = (tabname) => { setActiveTab(tabname); };

  // --- 4. Services Data (New) ---
  const servicesData = [
    {
      icon: "fa-solid fa-code",
      title: "Web design",
      desc: "I create modern, responsive, and user-friendly websites tailored to your brand. Specializing in web design, frontend development, and SEO optimization, I deliver fast, secure, and visually stunning websites.",
    },
    {
      icon: "fa-solid fa-gears",
      title: "Software design",
      desc: "I design scalable, efficient, and user-centric software solutions tailored to your needs. Specializing in software architecture, backend development, and system optimization.",
    },
    {
      icon: "fa-brands fa-app-store-ios",
      title: "App design",
      desc: "App designers offer a range of services to help businesses and individuals establish a strong online presence. They specialize in UI/UX design, ensuring that websites are visually appealing.",
    }
  ];

  return (
    <div className="App">
      <div id="header" style={{ backgroundImage: "url('/Images/my_image.jpg')" }}>
        <div className="container">
          <nav>
            <img src="/Images/logo_Azizur.png" className="logo" alt="Logo" />
            
            <ul style={{ right: menuOpen ? "0" : "-200px" }}>
              <i className="fa-solid fa-xmark" onClick={() => setMenuOpen(false)}></i>
              <li><a href="#header" onClick={() => setMenuOpen(false)}>Home</a></li>
              <li><a href="#About" onClick={() => setMenuOpen(false)}>About</a></li>
              <li><a href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
              <li><a href="#portfolio" onClick={() => setMenuOpen(false)}>Portfolio</a></li>
              <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
            </ul>

            <i className="fa-solid fa-bars" onClick={() => setMenuOpen(true)}></i>
          </nav>

          <div className="header-text">
             <p>I am a <span style={{ color: '#ff004f', fontWeight: 'bold' }}>
               <ReactTyped
                strings={["Software Developer", "Tech Enthusiast", "Web Designer"]}
                typeSpeed={100} backSpeed={50} backDelay={1000} loop
               />
             </span></p>
             <h1>
                Hi, I'm <span className="animated-name">Md Azizur</span><br />
                <span className="animated-name">Rahman</span> from India
             </h1>
          </div>
          
          <div>
            <div className="Social-icons">
              <a href="https://github.com/azizur4"><i className="fa-brands fa-github"></i></a>
              <a href="https://instagram.com/azizur_4517" ><i className="fa-brands fa-instagram"></i></a>
              <a href="https://linkedin.com/in/md-azizur-rahman-711294254"><i className="fa-brands fa-linkedin"></i></a>
              <a href="https://t.me/@Azizur_4517"><i className="fa-brands fa-telegram"></i></a>
            </div>
          </div>
        </div>
      </div>
      
      {/* ----------------About Me------------------- */}
      <div id="About">
        <div className="container">
          <div className="row">
            <div className="About-col-1">
              <img src="/Images/My_image 2.png" alt="My Profile" />
            </div>
            <div className="About-col-2">
              <h1 className="sub-title">About Me</h1>
              <p>
                I am a dedicated Software Engineer with a strong passion for designing and developing innovative solutions using cutting-edge technologies. <br />
                With expertise in Python, C++, and machine learning, I have worked on diverse projects, including fraud detection, heart disease prediction using ANN, and an IoT-based drinking water quality monitoring system. <br />
                My experience also includes AI-based traffic analysis and real-time monitoring systems. I am proficient in developing intelligent applications that combine software engineering principles with data science and AI to solve real-world problems.<br />
                Continuously learning and adapting to new technologies, I strive to build efficient, scalable, and impactful software solutions.
              </p>

              <div className="tab-title">
                <p className={`tab-links ${activeTab === 'skills' ? 'active-link' : ''}`} onClick={() => opentab('skills')}>Skills</p>
                <p className={`tab-links ${activeTab === 'Projects' ? 'active-link' : ''}`} onClick={() => opentab('Projects')}>Projects</p>
                <p className={`tab-links ${activeTab === 'Education' ? 'active-link' : ''}`} onClick={() => opentab('Education')}>Education</p>
              </div>

              <div className={`tab-contents ${activeTab === 'skills' ? 'active-tab' : ''}`} id="skills">
                <ul>
                  <li><span>Web Developer</span><br />Development</li>
                  <li><span>Software Developer</span><br />Development</li>
                  <li><span>Data Science & Machine Learning</span><br />Development</li>
                </ul>
              </div>

              <div className={`tab-contents ${activeTab === 'Projects' ? 'active-tab' : ''}`} id="Projects">
                <ul>
                  <li><span>E-commerce website</span><br />| React, Javascript |</li>
                  <li><span>Resortix</span><br />| Python, React, MySQL |</li>
                  <li><span>Home security system</span><br /> | React, JavaScript, SQL, Python |</li>
                </ul>
              </div>

              <div className={`tab-contents ${activeTab === 'Education' ? 'active-tab' : ''}`} id="Education">
                <ul>
                  <li><span>Techno India University, kolkata</span><br />Bachelor of Technology<br />[Computer Science And Engineering]</li>
                  <li><span>Kendriya Vidyalaya, Dhanbad</span><br />Higher Secondary Education<br />[Computer Science]</li>
                  <li><span>Kendriya Vidyalaya, Dhanbad</span><br />Secondary Education</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ----------------My Services (UPDATED WITH TILT)------------------- */}
      <div id="services">
        <div className="container">
          <h1 className="sub-title">My services</h1>
          <div className="services-list">
            {servicesData.map((service, index) => (
              <Tilt key={index} tiltMaxAngleX={15} tiltMaxAngleY={15} scale={1.05} transitionSpeed={450} className="tilt-wrapper">
                <div className="service-card">
                  <i className={service.icon}></i>
                  <h2>{service.title}</h2>
                  <p>{service.desc}</p>
                  <a href="https://github.com/azizur4">Learn more</a>
                </div>
              </Tilt>
            ))}
          </div>
        </div>
      </div>

      {/* ----------------Portfolio------------------- */}
      <div id="portfolio">
        <div className="container">
          <h1 className="sub-title">My work</h1>
          <div className="work-list">
            <div className="work">
              <img src="/Images/iot 4.webp" alt="IoT Project" />
              <div className="layer">
                <h3>Internet Of Things</h3>
                <p>This Project connect physical devices to the internet for real-time data collection, monitoring, automation, and decision-making. View it from Github.</p>
                <a href="https://github.com/azizur4/Iot-project"><i className="fa-solid fa-arrow-up-right-from-square"></i></a>
              </div>
            </div>
            <div className="work">
              <img src="/Images/fraud_detection 4.webp" alt="Fraud Detection" />
              <div className="layer">
                <h3>Fraud Detection</h3>
                <p>This project is to identify, prevent, and mitigate fraudulent activities using advanced machine learning, AI, and data analytics techniques. View it from Github.</p>
                <a href="https://github.com/azizur4/Fraud-Shield"><i className="fa-solid fa-arrow-up-right-from-square"></i></a>
              </div>
            </div>
            <div className="work">
              <img src="/Images/Ai 4.webp" alt="AI Project" />
              <div className="layer">
                <h3>Artificial intelligent</h3>
                <p>This project is to develop intelligent systems that can learn, reason, and make decisions autonomously to solve complex problems efficiently. View it from Github</p>
                <a href="https://github.com/azizur4/Ai-based-traffic-car-counter"><i className="fa-solid fa-arrow-up-right-from-square"></i></a>
              </div>
            </div>
          </div>
          <a href="#more-work" className="btn">See more</a>
        </div>
      </div>

      {/* ----------------Contact------------------- */}
      <div id="contact">
        <div className="container">
          <div className="row">
            <div className="contact-left">
              <h1 className="sub-title">Contact Me</h1>
              <p><i className="fa-solid fa-paper-plane"></i>ar9983475@gmail.com</p>
              <p><i className="fa-solid fa-square-phone"></i>8709875771</p>
              <div className="Social-icons">
                <a href="https://github.com/azizur4"><i className="fa-brands fa-github"></i></a>
                <a href="https://instagram.com/azizur_4517" ><i className="fa-brands fa-instagram"></i></a>
                <a href="https://linkedin.com/in/md-azizur-rahman-711294254"><i className="fa-brands fa-linkedin"></i></a>
                <a href="https://t.me/@Azizur_4517"><i className="fa-brands fa-telegram"></i></a>
              </div>
              <a href="/Images/Md Azizur Rahman.pdf" download className="btn btn2">Download Resume</a>
            </div>
            <div className="contact-right">
              <form ref={form} onSubmit={sendEmail}>
                  <input type="text" name="name" placeholder="Your Name" required />
                  <input type="email" name="email" placeholder="Your Email" required />
                  <textarea name="message" rows="6" placeholder="Your message"></textarea>
                  <button type="submit" className="btn btn2">Submit</button>
              </form>
            </div>
          </div>
        </div>
        <div className="copyright">
          <p>Copyright © 2025 mdazizurrahman. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}

export default App;