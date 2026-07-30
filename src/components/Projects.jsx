import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

// import project1 from "../assets/project1.jpg";
// import project2 from "../assets/project2.jpg";
// import project3 from "../assets/project3.jpg";
// import project4 from "../assets/project4.jpg";
// import project5 from "../assets/project5.jpg";
// import project6 from "../assets/project6.jpg";

import "../styles/Projects.css";

const projects = [

{
id:1,
title:"Portfolio Website",
category:"React",
// image:project1,
description:"Modern responsive portfolio built using React and Framer Motion.",
tech:["React","CSS","Framer Motion"],
github:"#",
demo:"#",
},

{
id:3,
title:"Stopwatch App",
category:"JavaScript",
// image:project3,
description:"Simple stopwatch with lap timer.",
tech:["HTML","CSS","JavaScript"],
github:"#",
demo:"#",
},

{
id:4,
title:"Playlist REST API",
category:"Java",
// image:project4,
description:"Spring Boot CRUD REST API project.",
tech:["Spring Boot","MySQL","Postman"],
github:"#",
demo:"#",
},

{
id:5,
title:"Landing Page",
category:"React",
// image:project5,
description:"Modern business landing page.",
tech:["React","Tailwind"],
github:"#",
demo:"#",
},

{
id:6,
title:"E-Commerce UI",
category:"React",
// image:project6,
description:"Shopping website UI design.",
tech:["React","CSS"],
github:"#",
demo:"#",
},

];

export default function Projects(){

const [filter,setFilter]=useState("All");

const filtered=
filter==="All"
?projects
:projects.filter(item=>item.category===filter);

return(

<section
id="projects"
className="projects-section"
>

<h2 className="projects-title">

Featured <span>Projects</span>

</h2>

<p className="projects-subtitle">

Some of my recent work.

</p>

<div className="filters">

{["All","React","JavaScript","Java"].map((item)=>(

<button

key={item}

className={filter===item?"active":""}

onClick={()=>setFilter(item)}

>

{item}

</button>

))}

</div>

<div className="projects-grid">

<AnimatePresence>

{filtered.map((project)=>(

<motion.div

layout

initial={{opacity:0,scale:.8}}

animate={{opacity:1,scale:1}}

exit={{opacity:0}}

transition={{duration:.4}}

className="project-card"

key={project.id}

>

<div className="project-image">

<img
src={project.image}
alt={project.title}
/>

<div className="overlay">

<a
href={project.demo}
target="_blank"
rel="noreferrer"
>

<FaExternalLinkAlt/>

Live Demo

</a>

<a
href={project.github}
target="_blank"
rel="noreferrer"
>

<FaGithub/>

Github

</a>

</div>

</div>

<div className="project-content">

<h3>{project.title}</h3>

<p>{project.description}</p>

<div className="tech">

{project.tech.map((skill)=>(

<span key={skill}>
{skill}
</span>

))}

</div>

</div>

</motion.div>

))}

</AnimatePresence>

</div>

</section>

)

}