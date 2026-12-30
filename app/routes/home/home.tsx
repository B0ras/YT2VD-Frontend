import type { Route } from "./+types/home";
import VideoContainer from "~/components/VideoContainer/VideoContainer";
import "./home.css";
import SkeletonLoader from "~/components/VideoContainer/SkeletonLoader";
import NewVideoButton from "~/components/NewVideoButton/NewVideoButton";
import AddVideoModal from "~/components/AddVideoModal/AddVideoModal";
import { useKeycloak } from "@react-keycloak/web";
import axios from "axios";
import { useEffect, useState } from "react";
import type { VideoRes } from "~/models/VideoRes";


interface Content {
    title: string;
    description: string;
    thumbnail: string;
    etag: string
}

    



export function meta({}: Route.MetaArgs) {
  return [
    { title: "My List" }
  ];
}

export default function Home() {
    const { keycloak, initialized } = useKeycloak();
    const [videos, setVideos] = useState<Content[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState("");

    useEffect(() => {
        if (!initialized) return;

        let cancelled = false;
        if (!keycloak.authenticated) {
            setVideos([]);
            setLoading(false);
            return;
        }

        async function loadVideos() {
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

                const { data } = await axios.get<VideoRes[]>(
                    `${import.meta.env.VITE_API_URL}/videos`,
                    { headers: { Authorization: `Bearer ${keycloak.token}` } },
                );
                if (!cancelled) {
                    setVideos(data.map((video) => ({
                        title: video.object_name,
                        description: video.description,
                        thumbnail: video.thumbnail_url,
                        etag: video.etag
                    })));
                }
            } catch (error) {
                if (!cancelled) {
                    setLoadError(
                        axios.isAxiosError(error)
                            ? error.response?.data?.detail ?? error.message
                            : error instanceof Error
                              ? error.message
                              : "Could not load videos.",
                    );
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        setLoading(true);
        setLoadError("");
        void loadVideos();

        return () => {
            cancelled = true;
        };
    }, [initialized, keycloak, keycloak.authenticated]);

    function login() {
        void keycloak.login();
    }

    function logout() {
        void keycloak.logout();
    }

    function handleVideoDeleted(title: string) {
        setVideos((currentVideos) => currentVideos.filter((video) => video.title !== title));
    }

    function showModal() {
        const overlay = document.createElement("div")
        overlay.classList.add("overlay")
        document.body.appendChild(overlay)
        const modal = document.getElementsByClassName("add-video-modal")[0]
        modal.classList.remove("hidden")
        modal.classList.remove("hide")
        modal.classList.add("shown")  
    }
    
        return(
        <>
            
            {loading ? (
                Array.from({ length: 10 }, (_, index) => <SkeletonLoader key={index} />)
            ) : loadError ? (
                <p role="alert">{loadError}</p>
            ) : videos.length === 0 ? (
                <div>No Videos Found</div>
            ) : (
                videos.map((item) => (
                    <VideoContainer
                        key={item.title}
                        title={item.title}
                        description={item.description}
                        thumbnail={item.thumbnail}
                        etag={item.etag}
                        onDelete={handleVideoDeleted}
                    />
                ))
            )}
            <NewVideoButton onClick={showModal}/>
            <AddVideoModal className="hidden"/>
            {
                !keycloak.authenticated? <button className="test" onClick={login}>LOGIN</button>:<button className="test" onClick={logout}>LOGOUT</button>
            }
        </>
    );
}
