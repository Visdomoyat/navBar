import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("file", "routes/file.tsx")
] satisfies RouteConfig;
