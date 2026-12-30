import { useKeycloak } from "@react-keycloak/web";
import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { Route } from "./+types/video";
import type { VideoRes } from "~/models/VideoRes";
import "./video.css";
import Markdown from 'react-markdown'

export function loader({params}: Route.LoaderArgs) {
    return { videoTag: params.videoTag };
}

function removeExtension(title: string) {
    const split = title.split('.')
    split.pop()
    return split.join(".")
}

export default function Video({loaderData}: Route.ComponentProps) {
    const { keycloak, initialized } = useKeycloak();
    const [video, setVideo] = useState<VideoRes | null>(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!initialized) return;

        let cancelled = false;

        async function loadVideo() {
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

                const { data } = await axios.get<VideoRes>(
                    `${import.meta.env.VITE_API_URL}/video/${encodeURIComponent(loaderData.videoTag)}`,
                    { headers: { Authorization: `Bearer ${keycloak.token}` } },
                );
                if (!cancelled) setVideo(data);
            } catch (error) {
                if (!cancelled) {
                    setError(
                        axios.isAxiosError(error)
                            ? error.response?.data?.detail ?? error.message
                            : error instanceof Error
                              ? error.message
                              : "Could not load video.",
                    );
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        setLoading(true);
        setError("");
        void loadVideo();

        return () => {
            cancelled = true;
        };
    }, [initialized, keycloak, loaderData]);

    const backLink = <Link className="video-back-link" to="/">Back to videos</Link>;

    if (loading) {
        return (
            <main className="video-page-state">
                {backLink}
                <p>Loading video...</p>
            </main>
        );
    }
    if (error) {
        return (
            <main className="video-page-state">
                {backLink}
                <p role="alert">{error}</p>
            </main>
        );
    }

    const {object_name, description, thumbnail_url, video_url} = video!
    return (
        <main className="container">
            {backLink}
            <video src={video_url} controls></video>
            <h1>{removeExtension(object_name)}</h1>
            <div className="description">
                <Markdown>{description}</Markdown>
            </div>
        </main>
    );
}