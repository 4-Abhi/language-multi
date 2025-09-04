import {
  type RouteConfig,
  index,
  layout,
  prefix,
  route,
} from "@react-router/dev/routes";

export default [
  layout("./routes/authenticated/index.tsx", [
    route("dashboard", "./routes/authenticated/dashboard/index.tsx"),
  ]),
] satisfies RouteConfig;
