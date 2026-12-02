import helmet from "helmet";

export const security = helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" },
});
