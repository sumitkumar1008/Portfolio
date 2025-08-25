import React from "react";
import "./Project.css";

function Projects() {
  const projects = [
    {   
      title: "Projects",
      desc: "“Showcasing my key projects that highlight problem-solving, creativity, and technical skills.”",
      link:"https://github.com/sumitkumar1008" ,image:"https://res.cloudinary.com/drxoionjq/image/upload/v1756140955/Gemini_Generated_Image_yoff7ayoff7ayoff_gqqlvk.png"},
     { 
      title: "Resume", 
      desc: "“A concise overview of my skills, experience, and career journey.”",
      link:"https://sumitkr0810.hackerresume.io/7d17c8a5-ebc3-4fb5-8d55-1a1792c6207d",image:"https://tremhost.com/blog/wp-content/uploads/2025/07/istockphoto-1412764569-612x612-1.jpg" },
      { 
        title: "Certifications", 
         desc: "“Verified credentials showcasing my expertise and continuous learning.”",
        link:"https://drive.google.com/drive/folders/17KsfYMK7zAxP0mEENPoEJgv0IG_kLsyd?usp=drive_link",image:"https://static.vecteezy.com/system/resources/previews/001/991/583/non_2x/personal-achievement-concept-student-get-education-honor-achievement-teacher-appreciation-graduation-distance-education-certification-can-be-used-for-landing-pages-web-banners-templates-free-vector.jpg"},
       
    
  ];

  return (
    <section id="projects" className="projects-section">
      
      <div className="projects-grid">
        {projects.map((proj, index) => (
          <div className="project-card" key={index}>
            <img src={proj.image} alt={proj.title} className="placeholder"/>
            <h2>{proj.heading}</h2>
            <h3>{proj.title}</h3>
            <p>{proj.desc}</p>
            <a href={proj.link} className="btn">View More</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
