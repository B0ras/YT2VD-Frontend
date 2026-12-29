import { useKeycloak } from "@react-keycloak/web";
import axios from "axios";
import { useState, type SubmitEvent } from "react";

export default function VideoUploadForm() {
    const [uploadMessage, setUploadMessage] = useState("");
    const {keycloak} = useKeycloak()
    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        try {
            await axios.post(import.meta.env.VITE_API_URL + "/upload", new FormData(event.currentTarget),{headers: {Authorization:`Bearer ${keycloak.token}`}});
            setUploadMessage("Video uploaded successfully.");
        } catch (error) {
            setUploadMessage(
                axios.isAxiosError(error)
                    ? `Upload failed: ${error.response?.data?.detail ?? error.message}`
                    : "Upload failed.",
            );
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <label about="video-title">Video Title</label>
            <input type="text" name="video-title" id="video-title" required />
            <input name="file" type="file" accept="video/*" aria-label="Video file" required />
            <button className="submit-button" type="submit">Submit</button>
            {uploadMessage && <p role="status">{uploadMessage}</p>}
        </form>
    );
}