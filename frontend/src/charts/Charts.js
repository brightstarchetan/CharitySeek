import React from "react";
import svgChart1 from "./svgs/svgexport-1.svg";
import svgChart2 from "./svgs/svgexport-2.svg";
import svgChart3 from "./svgs/svgexport-3.svg";

function Charts() {
    return (
        <div className="container my-4" style={{ paddingTop: "70px" }}>
            <h1 className="text-center mb-4">Visualizations</h1>
            <h2 className="text-center mb-5">
                Explore visualizations for this site below:
            </h2>

            <div className="d-flex justify-content-center align-items-center mb-4">
                <div className="text-center" style={{ maxWidth: "800px" }}>
                    <img
                        src={svgChart1}
                        alt="Nonprofit Distribution Chart"
                        className="img-fluid"
                    />
                </div>
            </div>
            <div className="d-flex justify-content-center align-items-center mb-4">
                <div className="text-center" style={{ maxWidth: "800px" }}>
                    <img
                        src={svgChart2}
                        alt="Foodbank Distribution Chart"
                        className="img-fluid"
                    />
                </div>
            </div>
            <div className="d-flex justify-content-center align-items-center mb-4">
                <div className="text-center" style={{ maxWidth: "800px" }}>
                    <img
                        src={svgChart3}
                        alt="Volunteer Events Chart"
                        className="img-fluid"
                    />
                </div>
            </div>

            <h1 className="text-center mb-6 fw-bold">Self-Critiques</h1>
            <p className="text-center mb-6 fw-bold">What did we do well?</p>
            <p className="text-center mb-4">
                We successfully created a user-friendly website that connects
                people in Austin with local charity resources. The interface was
                intuitive, and we were able to gather and visualize valuable
                data about different organizations, their services, and how
                individuals can access them. Our teamwork and communication were
                strong, which helped us stay on track and meet deadlines.
            </p>

            <p className="text-center mb-6 fw-bold"> What did we learn?</p>
            <p className="text-center mb-4">
                {" "}
                We learned how to work collaboratively on a full-stack web
                development project using continuous integration principles,
                from ux design and pagination to RESTful APIs and cloud
                deployment. We also gained insight into the nonprofit ecosystem
                in Austin and the importance of accessible, centralized
                information for community support services.{" "}
            </p>

            <p className="text-center mb-6 fw-bold">
                {" "}
                What did we teach each other?
            </p>
            <p className="text-center mb-4">
                We shared knowledge in a variety of areas: some of us improved
                our front-end skills using React/Bootstrap, others got more
                comfortable with Gitlab pipelines, and we all helped each other
                troubleshoot issues ranging from pipeline failures to
                dockerfiles.
            </p>

            <p className="text-center mb-6 fw-bold"> What can we do better?</p>
            <p className="text-center mb-4">
                In the future, we could look into adding animations to make our
                data more clear. We could also look at figuring out metrics to
                find out our impact on charities.
            </p>

            <p className="text-center mb-6 fw-bold">
                {" "}
                What effect did the peer reviews have?
            </p>
            <p className="text-center mb-4">
                Peer reviews were really helpful in giving us outside
                perspectives. They helped us to give anonymous feedback to each
                other, and improve our teamwork.
            </p>

            <p className="text-center mb-6 fw-bold"> What puzzles us? </p>
            <p className="text-center mb-4">
                We wonder how to measure the real-world impact of our site—how
                many people are using it and if it’s truly helping them connect
                with the right resources.
            </p>
        </div>
    );
}

export default Charts;
