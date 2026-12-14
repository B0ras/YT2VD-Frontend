import "./VideoContainer.css";

type VideoContainerProps = {
    title: string,
    description: string
}

export default function VideoContainer({description, title}:VideoContainerProps){
    return(
        <div className="video-container">
            <div className="video-player"></div>
            <h1>{title}</h1>
            <text>{description}</text>
            <a href="/video">See more...</a>
        </div>
    );
}