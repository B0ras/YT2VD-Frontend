import "./AddVideoModal.css";
import { useState } from "react";
import VideoUploadForm from "./VideoUploadForm/VideoUploadForm";
import YTUploadForm from "./YTUploadForm/YTUploadForm";

interface Props extends React.HTMLAttributes<HTMLDivElement> {}

type SlideDirection = "left" | "right";
type VideoSource = "upload" | "youtube";
type ModalPhase = "choices" | "toForm" | "form" | "toChoices";

export default function AddVideoModal(props: Props) {
    const [videoSource, setVideoSource] = useState<VideoSource | null>(null);
    const [phase, setPhase] = useState<ModalPhase>("choices");

    const slideDirection: SlideDirection = videoSource === "upload" ? "right" : "left";

    function chooseSource(source: VideoSource) {
        setVideoSource(source);
        setPhase("toForm");
    }

    function handleAnimationEnd(
        event: React.AnimationEvent<HTMLDivElement>,
        panel: "choices" | "form",
    ) {
        if (event.target !== event.currentTarget) return;

        if (phase === "toForm" && panel === "form") {
            setPhase("form");
        } else if (phase === "toChoices" && panel === "choices") {
            setVideoSource(null);
            setPhase("choices");
        }
    }

    function closeModal() {
        const modal = document.getElementsByClassName("add-video-modal")[0]
        modal.classList.remove("shown")
        modal.classList.add("hide")
        document.body.removeChild(document.getElementsByClassName("overlay")[0])
    }

    return (
        <main className={`add-video-modal ${props.className ?? ""}`}>
            <button className="close-button" onClick={closeModal}>X</button>
            <div className="container">
                <h1>Add video</h1>
                <div className="content-window">
                    {(phase === "choices" || phase === "toForm" || phase === "toChoices") && (
                        <div
                            className={`choice-panel ${
                                phase === "toForm"
                                    ? `exit-${slideDirection}`
                                    : phase === "toChoices"
                                      ? `enter-${slideDirection === "left" ? "right" : "left"}`
                                      : ""
                            }`}
                            onAnimationEnd={(event) => handleAnimationEnd(event, "choices")}
                        >
                            <div className="button-container">
                                <button onClick={() => chooseSource("upload")}>Upload <img src="/video.svg" alt="" /></button>
                                <button onClick={() => chooseSource("youtube")}>YT <img src="/yt.svg" alt="" /></button>
                            </div>
                        </div>
                    )}
                    {(phase === "toForm" || phase === "form" || phase === "toChoices") && (
                        <div
                            className={`form-panel ${
                                phase === "toForm"
                                    ? `enter-${slideDirection}`
                                    : phase === "toChoices"
                                      ? `exit-${slideDirection === "left" ? "right" : "left"}`
                                      : ""
                            }`}
                            onAnimationEnd={(event) => handleAnimationEnd(event, "form")}
                        >
                            {videoSource === "upload" ? <VideoUploadForm/> : <YTUploadForm/>}
                            <button
                                className={`back-button back-${videoSource === "upload" ? "right" : "left"}`}
                                onClick={() => setPhase("toChoices")}
                            >
                                Back
                            </button>

                        </div>
                    )}
                </div>
            </div>
        </main>
    )
}