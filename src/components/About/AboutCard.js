import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
         
            Apart from coding, some other activities that I love to do!
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Walking and Hiking
            </li>
            <li className="about-activity">
              <ImPointRight /> Music and Theatre
            </li>
            <li className="about-activity">
              <ImPointRight /> Travelling
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Code smart, not hard "{" "}
          </p>
          <footer className="blockquote-footer">Marvalyn</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
