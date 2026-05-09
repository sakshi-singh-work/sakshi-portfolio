import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  computeTotalExperience,
  type CareerDuration,
} from "../lib/careerDuration";

const ExperienceDurationContext = createContext<CareerDuration | null>(null);

const TICK_MS = 60_000;

export function ExperienceDurationProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [snapshot, setSnapshot] = useState<CareerDuration>(() =>
    computeTotalExperience()
  );

  useEffect(() => {
    const tick = () => {
      setSnapshot(computeTotalExperience());
    };

    tick();

    const id = window.setInterval(tick, TICK_MS);

    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        tick();
      }
    };

    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <ExperienceDurationContext.Provider value={snapshot}>
      {children}
    </ExperienceDurationContext.Provider>
  );
}

export function useExperienceDuration(): CareerDuration {
  const ctx = useContext(ExperienceDurationContext);

  if (!ctx) {
    throw new Error(
      "useExperienceDuration must be used within ExperienceDurationProvider"
    );
  }

  return ctx;
}