import "./VideoContainer.css";
import "./SkeletonLoader.css";

export default function SkeletonLoader() {
    return(
        <div className="video-container skeleton">
            <div className="video-player"></div>
            <h1></h1>
            <text></text>
            <text></text>
        </div>
    )
}