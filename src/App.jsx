import { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState("idle");
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState("");

  const handleMenuToggle = () => setMenuOpen(!menuOpen);
  const handleNavClick = () => setMenuOpen(false);
  const handleChatToggle = () => setChatOpen((prev) => !prev);
  const handleChatInputChange = (event) => setChatMessage(event.target.value);
  const handleChatSend = () => setChatMessage("");

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setFormStatus("sent");
  };

  return (
    <>
      <header
        id="header"
        className={`header header-light${menuOpen ? " header-show" : ""}`}
      >
        <div className="header-top d-flex align-items-center justify-content-between">
          <a
            href="#hero"
            className="logo d-flex align-items-center"
            onClick={handleNavClick}
          >
            <h1 className="sitename">Menbere Teferi</h1>
          </a>

          <nav id="navmenu" className={`navmenu${menuOpen ? " active" : ""}`}>
            <ul>
              <li>
                <a href="#hero" className="active" onClick={handleNavClick}>
                  Home
                </a>
              </li>
              <li>
                <a href="#about" onClick={handleNavClick}>
                  About
                </a>
              </li>
              <li>
                <a href="#resume" onClick={handleNavClick}>
                  Resume
                </a>
              </li>
              <li>
                <a href="#portfolio" onClick={handleNavClick}>
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#projects" onClick={handleNavClick}>
                  Projects
                </a>
              </li>

              <li>
                <a href="#contact" onClick={handleNavClick}>
                  <i className="bi bi-envelope navicon" /> Contact
                </a>
              </li>
            </ul>
          </nav>

          <i
            className={`header-toggle d-xl-none bi ${menuOpen ? "bi-x" : "bi-list"}`}
            onClick={handleMenuToggle}
            role="button"
            aria-label="Toggle navigation"
          />
        </div>
      </header>

      <main className="main">
        <section id="hero" className="hero section dark-background">
          <img
            src="/assets/img/menbbbg.jpg"
            alt="Hero"
            data-aos="fade-in"
            className=""
          />

          <div className="container" data-aos="fade-up" data-aos-delay="100">
            <h2>Menbere Teferi</h2>
            <p>
              I'm{" "}
              <span className="typed">
                Designer,AI Powered Fullstack Application Developer, Freelancer
              </span>
              <span
                className="typed-cursor typed-cursor--blink"
                aria-hidden="true"
              />
              <span
                className="typed-cursor typed-cursor--blink"
                aria-hidden="true"
              />
            </p>
          </div>
        </section>

        <section id="about" className="about section">
          <div className="container section-title" data-aos="fade-up">
            <h2>About Me</h2>
            <p>
              Hi, I'm an AI-Powered Full-Stack Developer with a passion for
              building modern, scalable, and intelligent web applications. I
              specialize in creating seamless digital experiences by combining
              full-stack development with the latest AI technologies. I develop
              responsive and user-friendly interfaces using HTML, CSS,
              JavaScript, React, and Bootstrap, while building secure and
              efficient back-end systems with Node.js, Express.js,and SQL. I
              also integrate AI tools and APIs to create smarter applications,
              automate workflows, and deliver innovative solutions. I believe
              great software is more than just code—it's about solving real
              problems and creating meaningful experiences. I'm committed to
              writing clean, maintainable code, continuously improving my
              skills, and staying up to date with emerging technologies. Whether
              I'm developing a full-stack application, integrating AI features,
              or learning the next breakthrough technology, my goal is always
              the same: to build solutions that are fast, reliable, and make a
              real impact. Let's build the future with AI—one project at a time.
            </p>
          </div>

          <div className="container" data-aos="fade-up" data-aos-delay="100">
            <div className="row gy-4 justify-content-center">
              <div className="col-lg-4">
                {/* <img
                  src="/assets/img/menbbbg.jpg"
                  className="img-fluid"
                  alt="About"
                /> */}
              </div>
              <div className="col-lg-8 content">
                <div className="row">
                  <div className="col-lg-6">
                    <ul>
                    
                      <li>
                        <i className="bi bi-chevron-right" />{" "}
                        <strong>Phone:</strong> <span>+251976744764</span>
                      </li>
                      <li>
                        <i className="bi bi-chevron-right" />{" "}
                        <strong>City:</strong>{" "}
                        <span>ADDIS ABABA, ETHIOPIA</span>
                      </li>
                    </ul>
                  </div>
                  <div className="col-lg-6">
                    <ul>
                      <li>
                        <i className="bi bi-chevron-right" />{" "}
                        <strong>Degree:</strong> <span>BSC</span>
                      </li>
                      <li>
                        <i className="bi bi-chevron-right" />{" "}
                        <strong>Email:</strong>{" "}
                        <span>teferimenbere1@gmail.com</span>
                      </li>
                      <li>
                        <i className="bi bi-chevron-right" />{" "}
                        <strong>Freelance:</strong> <span>Available</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="stats" className="stats section">
          <div className="container" data-aos="fade-up" data-aos-delay="100">
            <div className="row gy-4">
              <div className="col-lg-3 col-md-6">
                <div className="stats-item">
                  <i className="bi bi-emoji-smile" />
                  <span className="purecounter">{}</span>
                  <p>
                    <strong>Happy Clients</strong>{" "}
                    <span>consequuntur quae</span>
                  </p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="stats-item">
                  <i className="bi bi-journal-richtext" />
                  <span className="purecounter">5</span>
                  <p>
                    <strong>Projects</strong>{" "}
                    <span>adipisci atque cum quia aut</span>
                  </p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="stats-item">
                  <i className="bi bi-headset" />
                  <span className="purecounter">14</span>
                  <p>
                    <strong>Hours Of Support</strong>{" "}
                    <span>hour</span>
                  </p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="stats-item">
                  <i className="bi bi-people" />
                  <span className="purecounter">2</span>
                  <p>
                    <strong>Hard Workers</strong>{" "}
                    <span>wo</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="skills section light-background">
          <div className="container section-title" data-aos="fade-up">
            <h2>Skills</h2>
            <p>
              I build modern applications with solid front-end, back-end, and
              API expertise. These are the core skills I use on every project.
            </p>
          </div>

          <div className="container" data-aos="fade-up" data-aos-delay="100">
            <div className="row skills-content skills-animation">
              <div className="col-lg-6">
                <div className="progress decorated">
                  <span className="skill">
                    <span>React</span> <i className="val">100%</i>
                  </span>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar progress-react"
                      role="progressbar"
                      aria-valuenow="100"
                      aria-valuemin="0"
                      aria-valuemax="100"
                      style={{ width: "100%" }}
                    />
                  </div>
                </div>
                <div className="progress decorated">
                  <span className="skill">
                    <span>SQL</span> <i className="val">100%</i>
                  </span>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar progress-sql"
                      role="progressbar"
                      aria-valuenow="100"
                      aria-valuemin="0"
                      aria-valuemax="100"
                      style={{ width: "100%" }}
                    />
                  </div>
                </div>
                <div className="progress decorated">
                  <span className="skill">
                    <span>AI Tools & APIs </span> <i className="val">100%</i>
                  </span>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar progress-api"
                      role="progressbar"
                      aria-valuenow="100"
                      aria-valuemin="0"
                      aria-valuemax="100"
                      style={{ width: "100%" }}
                    />
                  </div>
                </div>
                <div className="progress decorated">
                  <span className="skill">
                    <span>HTML</span> <i className="val">100%</i>
                  </span>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      aria-valuenow="100"
                      aria-valuemin="0"
                      aria-valuemax="100"
                      style={{ width: "100%" }}
                    />
                  </div>
                </div>
                <div className="progress decorated">
                  <span className="skill">
                    <span>CSS</span> <i className="val">100%</i>
                  </span>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      aria-valuenow="100"
                      aria-valuemin="0"
                      aria-valuemax="100"
                      style={{ width: "100%" }}
                    />
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="progress decorated">
                  <span className="skill">
                    <span>JavaScript</span> <i className="val">100%</i>
                  </span>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      aria-valuenow="75"
                      aria-valuemin="0"
                      aria-valuemax="100"
                      style={{ width: "100%" }}
                    />
                  </div>
                </div>
                <div className="progress decorated">
                  <span className="skill">
                    <span>Git & GitHub</span> <i className="val">100%</i>
                  </span>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      aria-valuenow="100"
                      aria-valuemin="0"
                      aria-valuemax="100"
                      style={{ width: "100%" }}
                    />
                  </div>
                </div>
                <div className="progress decorated">
                  <span className="skill">
                    <span>WordPress/CMS</span> <i className="val">90%</i>
                  </span>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      aria-valuenow="90"
                      aria-valuemin="0"
                      aria-valuemax="100"
                      style={{ width: "90%" }}
                    />
                  </div>
                </div>
                <div className="progress decorated">
                  <span className="skill">
                    <span>Photoshop</span> <i className="val">55%</i>
                  </span>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      aria-valuenow="55"
                      aria-valuemin="0"
                      aria-valuemax="100"
                      style={{ width: "55%" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="resume" className="resume section">
          <div className="container section-title" data-aos="fade-up">
            <h2>Resume</h2>
          </div>

          <div className="container">
            <div className="row">
              <div className="col-lg-6" data-aos="fade-up" data-aos-delay="100">
                <h3 className="resume-title">Professional Summary</h3>
                <div className="resume-item pb-0">
                  <p>
                    <em>
                      AI-Powered Full-Stack Developer with a strong foundation
                      in front-end and back-end web development. Passionate
                      about building responsive, scalable, and intelligent web
                      applications using modern technologies and AI tools.
                      Dedicated to writing clean, maintainable code and
                      continuously learning new technologies to solve real-world
                      problems.
                    </em>
                  </p>
                </div>
                <h3 className="resume-title">Education</h3>
                <div className="resume-item">
                  <h4>
                    Bachelor of Science (B.Sc.) in Electromechanical Engineering
                  </h4>
                  <p>
                    <em>
                      Addis Ababa Science and Technology University (AASTU)
                    </em>
                  </p>
                </div>
                <div className="resume-item">
                  <h4>AI-Powered Full-Stack Development</h4>
                  <p>
                    <em>Evangadi Tech</em>
                  </p>
                </div>
                <div className="resume-item">
                  <h4>Fundamentals of Programming</h4>
                  <p>
                    <em>Udacity</em>
                  </p>
                </div>
                <div className="resume-item">
                  <h4>Web Design Certificate</h4>
                  <p>
                    <em>FutureLearn</em>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="portfolio" className="portfolio section light-background">
          <div className="container section-title" data-aos="fade-up">
            <h2>My Portfolio</h2>
            <p>
              Welcome to my portfolio! Here you'll find a selection of projects
              that showcase my skills in{" "}
              <strong>AI-powered full-stack development</strong>.
            </p>
            <p>
              Each project reflects my passion for building responsive,
              scalable, and user-focused web applications using modern
              technologies.
            </p>
            <p>
              From dynamic front-end interfaces to secure back-end systems and
              AI integrations, every project represents my commitment to solving
              real-world problems with clean, efficient code. I'm always
              learning, improving, and excited to take on new challenges.
            </p>
            <p>
              Take a look at my work, and if you'd like to collaborate or
              discuss a project, I'd love to hear from you.
            </p>
          </div>
        </section>

        <section id="projects" className="services section">
          <div className="container section-title" data-aos="fade-up">
            <h2>Projects</h2>
            <p>
              Featured projects showcasing custom web design, AI integration,
              and user experience work.
            </p>
          </div>
          <div className="container">
            <h3 className="section-subtitle">Featured Work</h3>
            <div className="row gy-4">
              <div
                className="col-lg-4 col-md-6 service-item d-flex flex-column"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <div className="project-thumbnail mb-3">
                  <img
                    src="/assets/img/netflix%20image.png"
                    alt="Netflix Clone"
                    style={{
                      width: "100%",
                      height: "200px",
                      objectFit: "cover",
                      borderRadius: "8px",
                    }}
                  />
                </div>
                <div>
                  <h4 className="title">
                    <a
                      href="https://menbere-moviedb.netlify.app"
                      target="_blank"
                      rel="noreferrer"
                      className="stretched-link"
                    >
                      Netflix Clone
                    </a>
                  </h4>
                  <p className="description">
                    A movie streaming app showcasing responsive search and film
                    details.
                  </p>
                  <a
                    href="https://menbere-moviedb.netlify.app"
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    View Project
                  </a>
                </div>
              </div>
              <div
                className="col-lg-4 col-md-6 service-item d-flex flex-column"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <div className="project-thumbnail mb-3">
                  <img
                    src="/assets/img/ChatGPT%20image.png"
                    alt="Chat GPT Clone"
                    style={{
                      width: "100%",
                      height: "200px",
                      objectFit: "cover",
                      borderRadius: "8px",
                    }}
                  />
                </div>
                <div>
                  <h4 className="title">
                    <a
                      href="https://frontendgpt.menbitech.com/"
                      target="_blank"
                      rel="noreferrer"
                      className="stretched-link"
                    >
                      Chat GPT Clone
                    </a>
                  </h4>
                  <p className="description">
                    An AI-powered conversational interface showcasing
                    interactive UI and GPT-powered features.
                  </p>
                  <a
                    href="https://frontendgpt.menbitech.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    View Project
                  </a>
                </div>
              </div>
              <div
                className="col-lg-4 col-md-6 service-item d-flex flex-column"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="project-thumbnail mb-3">
                  <img
                    src="/assets/img/services.jpg"
                    alt="Mobile App Dashboard"
                    style={{
                      width: "100%",
                      height: "200px",
                      objectFit: "cover",
                      borderRadius: "8px",
                    }}
                  />
                </div>
                <div className="icon flex-shrink-0">
                  <i className="bi bi-phone" />
                </div>
                <div>
                  <h4 className="title">
                    <a
                      href="https://example.com/project-3"
                      target="_blank"
                      rel="noreferrer"
                      className="stretched-link"
                    >
                      Mobile App Dashboard
                    </a>
                  </h4>
                  <p className="description">
                    A dashboard interface focusing on usability and data
                    visualization for mobile users.
                  </p>
                  <a
                    href="https://example.com/project-3"
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    View Project
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact section">
          <div className="container section-title" data-aos="fade-up">
            <h2>Contact</h2>
            <p>
              If you have a project idea, a job opportunity, or simply want to
              connect, feel free to reach out. I'm always open to discussing new
              opportunities and collaborations.
            </p>
            <h5>Let's build something amazing together.</h5>
          </div>
          <div className="container" data-aos="fade-up" data-aos-delay="100">
            <div className="row gy-4">
              <div className="col-lg-5">
                <div className="info-wrap">
                  <div
                    className="info-item d-flex"
                    data-aos="fade-up"
                    data-aos-delay="200"
                  >
                    <i className="bi bi-github flex-shrink-0" />
                    <div>
                      <h3>GitHub</h3>
                      <p>
                        <a
                          href="https://github.com/Menbi-Dev"
                          target="_blank"
                          rel="noreferrer"
                        >
                          github.com/Menbi-Dev
                        </a>
                      </p>
                    </div>
                  </div>
                  <div
                    className="info-item d-flex"
                    data-aos="fade-up"
                    data-aos-delay="300"
                  >
                    <i className="bi bi-linkedin flex-shrink-0" />
                    <div>
                      <h3>LinkedIn</h3>
                      <p>
                        <a
                          href="https://www.linkedin.com/in/menbereteferi62122/"
                          target="_blank"
                          rel="noreferrer"
                        >
                          linkedin.com/in/menbereteferi62122
                        </a>
                      </p>
                    </div>
                  </div>
                  <div
                    className="info-item d-flex"
                    data-aos="fade-up"
                    data-aos-delay="400"
                  >
                    <i className="bi bi-whatsapp flex-shrink-0" />
                    <div>
                      <h3>WhatsApp</h3>
                      <p>
                        <a
                          href="https://wa.me/251976744764"
                          target="_blank"
                          rel="noreferrer"
                        >
                          +251 976 744 764
                        </a>
                      </p>
                    </div>
                  </div>
                  <div
                    className="info-item d-flex"
                    data-aos="fade-up"
                    data-aos-delay="500"
                  >
                    <i className="bi bi-envelope flex-shrink-0" />
                    <div>
                      <h3>Email Me</h3>
                      <p>
                        <a
                          href="mailto:teferimenbere1@gmail.com"
                          target="_blank"
                          rel="noreferrer"
                        >
                          teferimenbere1@gmail.com
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-7">
                <form
                  className="php-email-form"
                  onSubmit={handleSubmit}
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  <div className="row gy-4">
                    <div className="col-md-6">
                      <label htmlFor="name-field" className="pb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name-field"
                        className="form-control"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="email-field" className="pb-2">
                        Your Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email-field"
                        className="form-control"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="col-md-12">
                      <label htmlFor="subject-field" className="pb-2">
                        Subject
                      </label>
                      <input
                        type="text"
                        name="subject"
                        id="subject-field"
                        className="form-control"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="col-md-12">
                      <label htmlFor="message-field" className="pb-2">
                        Message
                      </label>
                      <textarea
                        className="form-control"
                        name="message"
                        rows="10"
                        id="message-field"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="col-md-12 text-center">
                      <div
                        className="loading"
                        style={{
                          display: formStatus === "loading" ? "block" : "none",
                        }}
                      >
                        Loading
                      </div>
                      <div
                        className="error-message"
                        style={{
                          display: formStatus === "error" ? "block" : "none",
                        }}
                      >
                        Something went wrong. Please try again.
                      </div>
                      <div
                        className="sent-message"
                        style={{
                          display: formStatus === "sent" ? "block" : "none",
                        }}
                      >
                        Your message has been sent. Thank you!
                      </div>
                      <button type="submit">Send Message</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className={`chat-widget${chatOpen ? " open" : ""}`}>
        <div className="chat-panel">
          <div className="chat-header">Chat with me</div>
          <div className="chat-messages">
            <div className="chat-message bot">
              Hi! Need help with a project or portfolio?
            </div>
            <div className="chat-message user">Send a message anytime.</div>
          </div>
          <div className="chat-input">
            <input
              type="text"
              placeholder="Type your message..."
              value={chatMessage}
              onChange={handleChatInputChange}
            />
            <button type="button" onClick={handleChatSend}>
              Send
            </button>
          </div>
        </div>
        <button className="chat-toggle" onClick={handleChatToggle}>
          <span>{chatOpen ? "Close Chat" : "Chat with us"}</span>
          <i className="bi bi-chat-dots" />
        </button>
      </div>

      <footer id="footer" className="footer position-relative light-background">
        <div className="container">
          <div className="footer-top text-center mb-4">
            <h3>Follow Me</h3>
            <div className="social-links contact-links justify-content-center">
              <a href="#" className="twitter">
                <i className="bi bi-twitter-x" />
              </a>
              <a href="#" className="facebook">
                <i className="bi bi-facebook" />
              </a>
              <a href="#" className="instagram">
                <i className="bi bi-instagram" />
              </a>
              <a
                href="https://github.com/Menbi-Dev"
                className="github"
                target="_blank"
                rel="noreferrer"
              >
                <i className="bi bi-github" />
              </a>
              <a
                href="https://www.linkedin.com/in/menbereteferi62122/"
                className="linkedin"
                target="_blank"
                rel="noreferrer"
              >
                <i className="bi bi-linkedin" />
              </a>
            </div>
          </div>
          <div className="copyright text-center ">
            <p>
              ©2026 <span></span>{" "}
              <strong className="px-1 sitename">Menbere Teferi</strong>{" "}
              <span>All Rights Reserved</span>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
