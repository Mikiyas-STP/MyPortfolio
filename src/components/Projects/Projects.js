import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import quiz from "../../Assets/Projects/CodeQuiz screenshot.png";
import team from "../../Assets/Projects/teamhtml example.png";
import weather from "../../Assets/Projects/weatherDashboard.png";
import skill from "../../Assets/Projects/skillMatch.png";
import password from "../../Assets/Projects/PasswrdGenerator Screenshot.png";
import scheduler from "../../Assets/Projects/scheduler.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={skill}
              isBlog={false}
              title="Skill Match"
              description="SkillMatch is an application allowing a user to search for a job using their skills.

              The user inputs up to 5 of their skills and the location that they would like to work in.
              
              The user is then presented with a selection of 3 jobs which state the job title, location and salary.
              
              The user can obtain more information by clicking the button and a modal will appear displaying more information about the job."
              ghLink="https://github.com/ngalvin1991/skillmatch"
              demoLink="https://skillmatch-jobs.netlify.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={team}
              isBlog={false}
              title="Team Profile Generator"
              description="This CLI application uses node.js (including inquirer and jest packages) to generate a html page to display team information about employees on a software engineering team."
              ghLink="https://github.com/Marvalyn/Team-Profile-Generator"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={weather}
              isBlog={false}
              title="Weather Dashbord"
              description="This application is a weather dashboard that retrieves current weather and 5 day weather forecast data for cities.

              This app will run in the browser and feature dynamically updated HTML and CSS powered by jQuery, moment.js and openweathermap api."
              ghLink="https://github.com/Marvalyn/Weather-Dashboard"
              demoLink="https://marvalyn.github.io/Weather-Dashboard/"              
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={quiz}
              isBlog={false}
              title="Code Quiz"
              description="This app is a timed multiple-choice quiz that runs in the browser, featuring dynamically updated HTML and CSS powered by JavaScript code. It has a clean, polished, and responsive user interface."
              ghLink="https://github.com/Marvalyn/CodeQuiz"
              demoLink="https://marvalyn.github.io/CodeQuiz/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={password}
              isBlog={false}
              title="Password Generator"
              description="This is an application that can be used to generate a random password based on criteria selected (lowercase, uppercase, numeric and special characters)."
              ghLink="https://github.com/Marvalyn/PasswordGenerator"
              demoLink="https://marvalyn.github.io/PasswordGenerator/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={scheduler}
              isBlog={false}
              title="Scheduler"
              description="This is a simple calendar application that allows a user to save events for each hour of the working day by modifying starter code. This app will run in the browser and feature dynamically updated HTML and CSS powered by jQuery and moment.js. "
              ghLink="https://github.com/Marvalyn/Scheduler"
              demoLink="https://marvalyn.github.io/Scheduler/"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
