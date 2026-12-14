"use client";

import Lottie, { LottieProps } from "react-lottie";

// Load this wrapper (not react-lottie itself) through next/dynamic: a lazily
// loaded class component loses its defaultProps when Strict Mode remounts it.
export default function LottiePlayer(props: LottieProps) {
  return <Lottie {...props} />;
}
