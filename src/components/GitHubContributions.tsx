"use client";

import React from "react";
import { GitHubCalendar } from "react-github-calendar";
import { useTheme } from "next-themes";

interface GitHubContributionsProps {
  username: string;
  className?: string;
}

// Heat scale in the site's signal orange instead of GitHub green.
const theme = {
  light: ["#ebe9e4", "#fcd3bf", "#f99a6e", "#e8612c", "#b93d0c"],
  dark: ["#16161a", "#3d1a0e", "#7a2f12", "#d0501c", "#ff7a45"],
};

const GitHubContributions: React.FC<GitHubContributionsProps> = ({ username, className = "" }) => {
  const [mounted, setMounted] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(false);
  const { resolvedTheme } = useTheme();

  React.useEffect(() => {
    setMounted(true);
    const mobileMedia = window.matchMedia("(max-width: 639px)");
    const updateMobile = (event?: MediaQueryListEvent) => {
      setIsMobile(event ? event.matches : mobileMedia.matches);
    };

    updateMobile();
    mobileMedia.addEventListener("change", updateMobile);

    return () => mobileMedia.removeEventListener("change", updateMobile);
  }, []);

  if (!mounted) {
    return <div className={`h-[150px] w-full rounded-xl bg-muted/60 ${className}`} />;
  }

  return (
    <div className={`no-scrollbar overflow-x-auto ${className}`}>
      <div className="flex min-w-max justify-center font-mono text-subtle">
        <GitHubCalendar
          username={username}
          colorScheme={resolvedTheme === "dark" ? "dark" : "light"}
          fontSize={isMobile ? 10 : 11}
          blockSize={isMobile ? 8 : 11}
          blockMargin={isMobile ? 2 : 3}
          blockRadius={2}
          showWeekdayLabels={false}
          theme={theme}
          showColorLegend={false}
        />
      </div>
    </div>
  );
};

export default GitHubContributions;
