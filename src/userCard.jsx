import './userCard.css'
import PropTypes from "prop-types";

const userData = [
  {
    name: "Alice Johnson",
    city: "San Francisco",
    profile: "https://randomuser.me/api/portraits/women/1.jpg",
    description: "Frontend Developer with React & Vue experience",
    online: true,
    skills: ["React", "Vue", "JavaScript", "HTML", "CSS"]
  },
  {
    name: "Michael Smith",
    city: "Austin",
    profile: "https://randomuser.me/api/portraits/men/2.jpg",
    description: "Backend Engineer passionate about APIs and Databases",
    online: false,
    skills: ["Node.js", "Express", "MongoDB", "SQL", "Docker"]
  },
  {
    name: "Priya Patel",
    city: "Mumbai",
    profile: "https://randomuser.me/api/portraits/women/3.jpg",
    description: "Full Stack Developer and DevOps Enthusiast",
    online: true,
    skills: ["Java", "Spring Boot", "React", "AWS", "Kubernetes"]
  },
  {
    name: "Carlos Ruiz",
    city: "Madrid",
    profile: "https://randomuser.me/api/portraits/men/4.jpg",
    description: "UX/UI Designer with a passion for accessibility",
    online: false,
    skills: ["Figma", "Sketch", "Adobe XD", "CSS", "HTML"]
  }
];


function User(props){
    const {skills} = props;
    return (
        <div className="card-container">
            <span className={props.online ?"pro online":"pro offline"}>
                {props.online ?"ONLINE":"OFFLINE"}
            </span>
            <img src={props.profile} alt="User 1" />
            <h3>{props.name}</h3>
            <h3>{props.city}</h3>
            <p>{props.description}</p>
            <div className="buttons">
                <button className='primary'>Message</button>
                <button className='primary outline'>Following</button>
            </div>
            <div className="skills">
                <h6>Skills</h6>
                <ul>
                   {
                    skills.map((skill ,ind)=>
                        <li key={ind}>{skill} </li>
                    )
                   }
                </ul>
            </div>
        </div>
    )
}
const UserCard = () => {
  return(
    <>
     {
        userData.map((user,index)=>
        <User key={index}
        name = {user.name}
        city={user.city}
        description={user.description}
        online={user.online}
        profile={user.profile}
        skills={user.skills}
        />
)
     }
    </>
  )
}
User.PropTypes= {
    name: PropTypes.string.isRequired,
    city: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    skills: PropTypes.arrayOf(PropTypes.string).isRequired,
    online:PropTypes.bool.isRequired,
    profile: PropTypes.string.isRequired
}
export default UserCard
