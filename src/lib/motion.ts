import { createContext, useContext } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;
export const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const;

/** true once the opening preloader has lifted */
export const IntroContext = createContext(true);
export const useReady = () => useContext(IntroContext);
