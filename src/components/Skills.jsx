import React from 'react';

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2>Skills & Technologies</h2>
        <div className="skills-grid">
          <div className="skill-category">
            <h3>Frontend</h3>
            <div className="skill-items">
              <div className="skill-item">
                <span className="skill-name">HTML5</span>
                <div className="skill-level">
                  <div className="skill-bar" style={{ width: '95%' }}></div>
                </div>
              </div>
              <div className="skill-item">
                <span className="skill-name">CSS3</span>
                <div className="skill-level">
                  <div className="skill-bar" style={{ width: '90%' }}></div>
                </div>
              </div>
              <div className="skill-item">
                <span className="skill-name">JavaScript</span>
                <div className="skill-level">
                  <div className="skill-bar" style={{ width: '85%' }}></div>
                </div>
              </div>
              <div className="skill-item">
                <span className="skill-name">React</span>
                <div className="skill-level">
                  <div className="skill-bar" style={{ width: '80%' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="skill-category">
            <h3>Backend</h3>
            <div className="skill-items">
              <div className="skill-item">
                <span className="skill-name">Node.js</span>
                <div className="skill-level">
                  <div className="skill-bar" style={{ width: '85%' }}></div>
                </div>
              </div>
              <div className="skill-item">
                <span className="skill-name">Express</span>
                <div className="skill-level">
                  <div className="skill-bar" style={{ width: '80%' }}></div>
                </div>
              </div>
              <div className="skill-item">
                <span className="skill-name">Python</span>
                <div className="skill-level">
                  <div className="skill-bar" style={{ width: '75%' }}></div>
                </div>
              </div>
              <div className="skill-item">
                <span className="skill-name">Django</span>
                <div className="skill-level">
                  <div className="skill-bar" style={{ width: '70%' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="skill-category">
            <h3>Database</h3>
            <div className="skill-items">
              <div className="skill-item">
                <span className="skill-name">MongoDB</span>
                <div className="skill-level">
                  <div className="skill-bar" style={{ width: '80%' }}></div>
                </div>
              </div>
              <div className="skill-item">
                <span className="skill-name">PostgreSQL</span>
                <div className="skill-level">
                  <div className="skill-bar" style={{ width: '75%' }}></div>
                </div>
              </div>
              <div className="skill-item">
                <span className="skill-name">MySQL</span>
                <div className="skill-level">
                  <div className="skill-bar" style={{ width: '70%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
