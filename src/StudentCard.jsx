import './StudentCard.css';

// component 3
function StudentCard({ name, address, age, image }) {
    return (
        <div>
            <div className="StudentCard">

                <div>
                    <img src={image} alt={name} className="student-image" />
                </div>

                <h2>{name}</h2>
                <p>{address}</p>
                <p>{age}</p>
                <button className="view-student">View Information</button>
                
            </div>
        </div>
    )
}

export default StudentCard;