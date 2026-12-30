import { useKeycloak } from "@react-keycloak/web";
import axios from "axios";
import { useState, type SubmitEvent } from "react";
import "./YTUploadForm.css";
export default function YTUploadForm() {
    const [uploadMessage, setUploadMessage] = useState("");
    const {keycloak} = useKeycloak()

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const url = new FormData(event.currentTarget).get("url");

        if (typeof url !== "string" || !url.trim()) {
            setUploadMessage("Enter a YouTube video URL.");
            return;
        }

        try {
            await axios.post(import.meta.env.VITE_API_URL + "/yt", { url }, {headers:{Authorization:`Bearer ${keycloak.token}`}});
            setUploadMessage("Video added successfully.");
        } catch (error) {
            setUploadMessage(
                axios.isAxiosError(error)
                    ? `Request failed: ${error.response?.data?.detail ?? error.message}`
                    : "Request failed.",
            );
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                name="url"
                type="url"
                placeholder="YouTube video URL"
                aria-label="YouTube video URL"
                required
            />
            <button className="submit-button" type="submit">Submit</button>
            {uploadMessage && <p role="status">{uploadMessage}</p>}
        </form>
    );
}