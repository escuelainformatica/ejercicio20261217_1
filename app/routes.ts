import { type RouteConfig, index, route } from "@react-router/dev/routes";



export default [
    index("routes/home.tsx"),
    route("/ejemplo","routes/ejemplo.tsx"),
    route("/formulario","routes/formulario.tsx"),
] satisfies RouteConfig;
