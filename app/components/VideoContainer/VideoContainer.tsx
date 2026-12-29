import { useKeycloak } from "@react-keycloak/web";
import axios from "axios";
import { useState } from "react";
import "./VideoContainer.css";

type VideoContainerProps = {
    title: string,
    description: string,
    thumbnail: string,
    etag: string
    onDelete: (title: string) => void,
}

export default function VideoContainer({description, title, thumbnail, etag, onDelete}: VideoContainerProps) {
    const { keycloak } = useKeycloak();
    const [deleteError, setDeleteError] = useState("");

    async function deleteVideo() {
        try {
            if (keycloak.refreshToken) {
                await keycloak.updateToken(30);
            } else if (keycloak.isTokenExpired(30)) {
                await keycloak.login();
                return;
            }

            if (!keycloak.token) {
                throw new Error("No Keycloak access token is available.");
            }

            await axios.delete(`${import.meta.env.VITE_API_URL}/video`, {
                data: { title },
                headers: { Authorization: `Bearer ${keycloak.token}` },
            });
            onDelete(title);
            setDeleteError("");
        } catch (error) {
            setDeleteError(
                axios.isAxiosError(error)
                    ? error.response?.data?.detail ?? error.message
                    : error instanceof Error
                      ? error.message
                      : "Could not delete video.",
            );
        }
    }

    function removeExtension(title: string) {
        const split = title.split('.')
        split.pop()
        return split.join(".")
    }
    return(
        <div className="video-container">
            <button className="delete-button" onClick={deleteVideo}>Del</button>
            <img className="video-player" src={thumbnail}/>
            <h1>{removeExtension(title)}</h1>
            <text>{description}</text>
            <a href={`/video/${encodeURIComponent(etag)}`}>See more...</a>
            <div className="hidden">{etag}</div>
            {deleteError && <p role="alert">{deleteError}</p>}
        </div>
    );
}