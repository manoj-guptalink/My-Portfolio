import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import moms from "../../Assets/Projects/nosh.png";
import realtime from "../../Assets/Projects/real.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />

      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works</strong>
        </h1>

        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>

        <Row className="justify-content-center g-4">
          <Col md={4} sm={12} className="project-card">
            <ProjectCard
              imgPath={moms}
              isBlog={false}
              title="Nosh-Box"
              description="In this project the user can create his account and manage his account. User can add the dish from different category of food to his cart"
              ghLink="https://github.com/manoj-guptalink/Nosh-box-main.git"
              demoLink="https://noshbox-api.onrender.com/"
            />
          </Col>

          <Col md={4} sm={12} className="project-card">
            <ProjectCard
              imgPath={realtime}
              isBlog={false}
              title="Real-time-collaborative-code-editor"
              description="A real-time collaborative code editor where multiple users can write and edit code together simultaneously using WebSockets."
              ghLink="https://github.com/manoj-guptalink/Real-time-Collberative-Code-editor.git"
              demoLink="https://noshbox-api.onrender.com/"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
