import { useKeycloak } from "@react-keycloak/web";
import axios from "axios";
import { useEffect, useState } from "react";
import type { Route } from "./+types/video";
import type { VideoRes } from "~/models/VideoRes";

export function loader({params}: Route.LoaderArgs) {
    return { videoTag: params.videoTag };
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

    if (loading) return <p>Loading video...</p>;
    if (error) return <p role="alert">{error}</p>;

    const {object_name, description, thumbnail_url} = video!
    return (
        <div className="container">
            <img src={thumbnail_url}/>
            <h1>{object_name}</h1>
            <div>{description}</div>
        </div>
    );
}