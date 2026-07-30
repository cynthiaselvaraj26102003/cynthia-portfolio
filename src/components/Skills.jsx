import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../styles/Skills.css";

import {
  FaCode,
  FaServer,
  FaTools,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";


const cards = [

{
title:"Frontend",
icon:<FaCode/>,
skills:[
{name:"HTML5",level:95},
{name:"CSS3",level:95},
{name:"JavaScript",level:90},
{name:"Angular",level:90},
{name:"React",level:88},
{name:"Tailwind CSS",level:85}
]
},


{
title:"Backend",
icon:<FaServer/>,
skills:[
{name:"Java",level:85},
{name:"Spring Boot",level:75},
{name:"REST API",level:80},
{name:"MySQL",level:80}
]
},


{
title:"Tools",
icon:<FaTools/>,
skills:[
{name:"Git",level:90},
{name:"GitHub",level:90},
{name:"Postman",level:85},
{name:"VS Code",level:95},
{name:"Jira",level:90},
{name:"Figma",level:80}
]
}

];




export default function Skills(){

const [active,setActive]=useState(0);

const [direction,setDirection]=useState(1);



const next=()=>{

setDirection(1);

setActive(prev=>
prev===cards.length-1
?0
:prev+1
);

};



const previous=()=>{

setDirection(-1);

setActive(prev=>
prev===0
?cards.length-1
:prev-1
);

};




const getCard=(index)=>{

return cards[
(index + cards.length)%cards.length
];

};



const left=getCard(active-1);

const center=getCard(active);

const right=getCard(active+1);




return(

<section
className="skills-section"
id="skills"
>


<motion.h2

className="skills-title"

initial={{
opacity:0,
y:-30
}}

whileInView={{
opacity:1,
y:0
}}

>

My <span>Skills</span>

</motion.h2>




<p className="skills-subtitle">

Technologies and tools that I use to build
responsive and scalable applications.

</p>





<div className="carousel">



<button
className="nav-btn left-arrow"
onClick={previous}
>

<FaChevronLeft/>

</button>






{/* LEFT CARD */}

<motion.div
  className="side-card left-card"
  animate={{
    x: direction === -1 ? 220 : 0,
    scale: 0.9,
    rotate: -6,
  }}
  transition={{ duration: 0.5 }}
>


<div className="side-icon">

{left.icon}

</div>


<h3>
{left.title}
</h3>


</motion.div>








{/* CENTER CARD */}

<AnimatePresence mode="wait">


<motion.div

key={center.title}

className="main-card"


initial={{

x:direction===1?250:-250,

opacity:0

}}


animate={{

x:0,

opacity:1

}}


exit={{

x:direction===1?-250:250,

opacity:0

}}


transition={{

duration:.5,

ease:"easeInOut"

}}

>


<div className="main-icon">

{center.icon}

</div>



<h2>

{center.title}

</h2>



{

center.skills.map(skill=>(


<div

className="skill"

key={skill.name}

>


<div className="skill-header">


<span>
{skill.name}
</span>


<span>
{skill.level}%
</span>


</div>




<div className="progress">


<motion.div

className="progress-fill"

animate={{

width:`${skill.level}%`

}}


/>


</div>


</div>


))

}


</motion.div>


</AnimatePresence>









{/* RIGHT CARD */}


<motion.div
  className="side-card right-card"
  animate={{
    x: direction === 1 ? -220 : 0,
    scale: 0.9,
    rotate: 6,
  }}
  transition={{ duration: 0.5 }}
>


<div className="side-icon">

{right.icon}

</div>


<h3>

{right.title}

</h3>


</motion.div>







<button

className="nav-btn right-arrow"

onClick={next}

>

<FaChevronRight/>

</button>



</div>






<div className="dots">


{

cards.map((_,index)=>(


<span

key={index}

className={
active===index
?
"dot active-dot"
:
"dot"
}


onClick={()=>{

setDirection(
index>active?1:-1
);

setActive(index);

}}


/>


))

}


</div>




</section>

)

}