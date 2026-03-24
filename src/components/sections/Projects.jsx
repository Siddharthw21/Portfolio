import React from "react";
import { useState } from "react";
import ProjectCard from "../ui/Card";
function Projects(props)
{
  const [count,setCount]=useState(0);
  return(
    <>
    <h1>{count}</h1>
    <button 
 className="border border-white text-white bg-blue p-6 rounded-xl"  onClick={() => setCount(count + 1)}>Increment</button>
    <ProjectCard img="\icons.svg" title="Herbal Vision" desc="Hello World"/>
    <ProjectCard img="\icons.svg" title="Herbal Vision" desc="Hello World"/>
    <ProjectCard img="\icons.svg" title="Herbal Vision" desc="Hello World"/>
    <ProjectCard img="\icons.svg" title="Herbal Vision" desc="Hello World"/>

  

    </>
  )

}
export default Projects;
