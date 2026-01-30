import * as SC from "../../../style";

function CourseDetails({ title, description }) {
  return (
    <SC.Course>
      <h1>{title}</h1>
      <p>{description}</p>
    </SC.Course>
  );
}

export default CourseDetails;
