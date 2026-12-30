import "./upload.css"
import axios from "axios"
import { useState, type SubmitEvent } from "react"

export default function Upload(){
    const [uploadMessage, setUploadMessage] = useState("")

    async function sendFile(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault()

        try {
            await axios.post(import.meta.env.VITE_API_URL + "/upload", new FormData(event.currentTarget))
            setUploadMessage("Video uploaded successfully.")
        } catch (error) {
            setUploadMessage(
                axios.isAxiosError(error)
                    ? `Upload failed: ${error.response?.data?.detail ?? error.message}`
                    : "Upload failed."
            )
        }
    }

    return(
        <>
            <form action={import.meta.env.VITE_API_URL + "/upload"} method="POST">
                <label htmlFor="yt-url">YT URL</label>
                <input id="yt-url" type="text"/>
                <button type="submit">Download</button>
            </form>
            <form onSubmit={sendFile}>
                <label htmlFor="video-file">Video</label>
                <input id="video-file" name="file" type="file" accept="video/*" required/>
                <button type="submit">Upload</button>
                {uploadMessage && <p role="status">{uploadMessage}</p>}
            </form>
        </>
    )
}