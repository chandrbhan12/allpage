import React from 'react';
import './develop.css';

const AboutDevelopers: React.FC = () => {
  return (
    <div className="container">
      <header>
        <h1 style={{ background: '#1976d2', color: '#fff', padding: '18px 0', borderRadius: '12px' }}>
          About Developers
        </h1>
      </header>

      <section className="intro">
        <h2>Introduction</h2>
        <p>
          The official website of BVES (Bahujan Vidyarthi Ekta Sangh) has been designed and developed to empower
          students digitally and to strengthen unity, equality, and awareness among them. This platform is a
          collective effort of passionate student-developers who combined their skills, creativity, and vision to
          make BVES accessible to everyone.
        </p>
      </section>

      <section className="vision">
        <h2>Our Vision</h2>
        <p>
          To provide a modern, user-friendly, and impactful platform that represents the mission of BVES and ensures
          that every student's voice reaches the right place.
        </p>
      </section>

      <section className="team">
        <h2>Developer Team</h2>

        <div className="team-list">
          <div className="team-member">
            <img src="bhaskar.jpg" alt="Bhaskar" className="dev-img" />
            <h3>Bhaskar – Lead to Team</h3>
            <p><strong>Email:</strong> bhaskar@email.com</p>
            <p><strong>Role:</strong> Team Leader</p>
            <p>The guiding force behind this project.</p>
            <p>Responsible for overall planning, coordination, and leadership of the developer team.</p>
            <p>Ensures smooth execution of ideas and maintains the professional vision of BVES digital platform.</p>
          </div>

          <div className="team-member">
            <img src="chandrabhan.jpg" alt="Chandrabhan" className="dev-img" />
            <h3>Chandrabhan – Front-End Developer</h3>
            <p><strong>Email:</strong> chandrabhan@email.com</p>
            <p><strong>Role:</strong> Front-End Developer</p>
            <p>Specialist in design, layout, and user interface.</p>
            <p>Responsible for making the website visually appealing, responsive, and easy to use.</p>
            <p>Ensures that the experience of students is smooth and engaging.</p>
          </div>
        </div>

        <div className="team-list">
          <div className="team-member">
            <img src="vinay.jpg" alt="Vinay" className="dev-img" />
            <h3>💻 Vinay – Full Stack Developer</h3>
            <p><strong>Email:</strong> vinay@email.com</p>
            <p><strong>Role:</strong> Full Stack Developer</p>
            <p>Works on both backend and frontend.</p>
            <p>Handles server, database, and coding to ensure the website runs efficiently.</p>
            <p>Provides robust solutions to technical challenges.</p>
          </div>

          <div className="team-member">
            <img src="harsh.jpg" alt="Harsh" className="dev-img" />
            <h3>⚡ Harsh – Full Stack Developer + Expert in All Development</h3>
            <p><strong>Email:</strong> harsh@email.com</p>
            <p><strong>Role:</strong> Full Stack Developer, All-Rounder</p>
            <p>The all-rounder of the team, skilled in every aspect of development.</p>
            <p>From designing to coding, from backend to advanced integrations, Harsh provided expertise everywhere.</p>
            <p>Known as the technical backbone of the project.</p>
          </div>
        </div>
      </section>

      <section className="acknowledgement">
        <h2>Acknowledgement</h2>
        <p>
          This website is dedicated to every student who believes in unity, knowledge, and equality. The developers
          express gratitude to all BVES leaders and members for their trust, guidance, and encouragement in bringing
          this vision into reality.
        </p>
      </section>
    </div>
  );
};

export default AboutDevelopers;
