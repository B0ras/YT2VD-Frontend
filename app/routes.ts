import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [index("routes/home/home.tsx"),route("/video/:videoTag","routes/video/video.tsx")] satisfies RouteConfig;
