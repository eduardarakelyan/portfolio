
type CardProps = {
    title?:string;
    description?:string;
    image?:string | null;
    altDescription?:string;
}

const Card = ({title,description,image,altDescription}:CardProps) => {
    return (
        <div className="col border border-primary mx-2 card p-0">
            {image && <img src={image} alt={altDescription} className="card-bg"></img>}
            <div className="card-content">
                <div className="d-flex justify-content-between">
                    <span className="card-title">{title}</span>
                    <button type="button" className="btn btn-primary">View</button>
                </div>
                <div className="bg-dark bg-opacity-75 p-2">
                    <span className="card-description">{description}</span>
                </div>
            </div>
        </div>
    )
}

export default Card;

