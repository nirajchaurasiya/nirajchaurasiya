import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // Exact, verified replacements only; unrelated missing content remains a 404.
  async redirects() {
    return [
      { source: "/work/globalbriz", destination: "/archive/globalbriz", permanent: true },
      { source: "/work/epa-air-quality", destination: "/research/monitoring-versus-monitoring-and-modeling", permanent: true },
      { source: "/work/robotic-hand", destination: "/media/robotic-hand-series", permanent: true },
      { source: "/research/engagement-is-not-evidence", destination: "/writing/engagement-is-not-evidence", permanent: true },
      { source: "/research/monitoring-versus-modeling", destination: "/research/monitoring-versus-monitoring-and-modeling", permanent: true },
      { source: "/research/signal-contribution", destination: "/writing/how-much-credibility-should-each-signal-contribute", permanent: true },
      { source: "/media/asri-air-quality", destination: "/media/asri-air-quality-presentation", permanent: true },
      { source: "/media/evidence-of-learning", destination: "/media/evidence-of-learning-short-series", permanent: true },
      { source: "/media/robotic-hand", destination: "/media/robotic-hand-series", permanent: true },
    ];
  },
};

export default nextConfig;
