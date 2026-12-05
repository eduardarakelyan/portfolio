import { Link } from "react-router-dom";
import { StaticData } from "../constants/staticdata";
import { useEffect } from "react";
import Card from '../components/Card';

const Projects = () => {
  useEffect(() => {
    console.log("inside staticdata : ",StaticData)
  },[])
  return (
      <section className="w-100 bg-danger-subtle d-flex flex-column flex-grow-1">
        <h1>Projects111</h1>
        {/* container for all the projects */}
        <div className="container-fluid bg-white flex-grow-1 align-content-around">
          <div className="row h-50">
            {StaticData.projectNames.map((project, index) => (
              <Card key={index} title={project.title} description={project.descrition} image={project.image} altDescription={project.altDescription}/>
            ))}
          </div>
          <nav className="d-flex justify-content-center">
            <ul className="pagination">
              <li className="page-item disabled">
                <a className="page-link" href="#" aria-label="Previous">
                  <span aria-hidden="true">&laquo;</span>
                </a>
              </li>
              <li className="page-item"><a className="page-link" href="#">1</a></li>
              <li className="page-item"><a className="page-link" href="#">2</a></li>
              <li className="page-item"><a className="page-link" href="#">3</a></li>
              <li className="page-item"><a className="page-link" href="#">4</a></li>
              <li className="page-item"><a className="page-link" href="#">5</a></li>
              <li className="page-item"><a className="page-link" href="#">6</a></li>
              <li className="page-item">
                <a className="page-link" href="#" aria-label="Next">
                  <span aria-hidden="true">&raquo;</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
        {/* pagination */}
      </section>
  )
}

export default Projects;