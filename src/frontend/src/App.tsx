import { Disc3, ExternalLink, Loader2, Music2 } from "lucide-react";
import { AnimatePresence, type Variants, motion } from "motion/react";
import { useState } from "react";
import { useGetAllMoods, useGetSongsByMood } from "./hooks/useQueries";

// Mood config with glow colors (as OKLCH L C H values) and gradient stops
const MOOD_CONFIG: Record<
  string,
  { gradient: string; glowColor: string; bg: string; ringColor: string }
> = {
  "😊": {
    gradient: "from-yellow-400/20 via-orange-400/10 to-transparent",
    glowColor: "oklch(0.82 0.18 85)",
    bg: "bg-gradient-to-br from-yellow-500/20 to-orange-500/10",
    ringColor: "ring-yellow-400/40",
  },
  "😢": {
    gradient: "from-blue-400/20 via-indigo-400/10 to-transparent",
    glowColor: "oklch(0.55 0.18 230)",
    bg: "bg-gradient-to-br from-blue-500/20 to-indigo-500/10",
    ringColor: "ring-blue-400/40",
  },
  "😡": {
    gradient: "from-red-400/20 via-rose-400/10 to-transparent",
    glowColor: "oklch(0.65 0.25 25)",
    bg: "bg-gradient-to-br from-red-500/20 to-rose-500/10",
    ringColor: "ring-red-400/40",
  },
  "😌": {
    gradient: "from-emerald-400/20 via-teal-400/10 to-transparent",
    glowColor: "oklch(0.7 0.18 165)",
    bg: "bg-gradient-to-br from-emerald-500/20 to-teal-500/10",
    ringColor: "ring-emerald-400/40",
  },
  "💪": {
    gradient: "from-amber-400/20 via-orange-400/10 to-transparent",
    glowColor: "oklch(0.75 0.22 50)",
    bg: "bg-gradient-to-br from-amber-500/20 to-orange-500/10",
    ringColor: "ring-amber-400/40",
  },
  "❤️": {
    gradient: "from-pink-400/20 via-rose-400/10 to-transparent",
    glowColor: "oklch(0.68 0.26 340)",
    bg: "bg-gradient-to-br from-pink-500/20 to-rose-500/10",
    ringColor: "ring-pink-400/40",
  },
  "🧊": {
    gradient: "from-cyan-400/20 via-sky-400/10 to-transparent",
    glowColor: "oklch(0.6 0.2 200)",
    bg: "bg-gradient-to-br from-cyan-500/20 to-sky-500/10",
    ringColor: "ring-cyan-400/40",
  },
};

// Fallback default config
const DEFAULT_CONFIG = {
  gradient: "from-violet-400/20 via-purple-400/10 to-transparent",
  glowColor: "oklch(0.72 0.22 300)",
  bg: "bg-gradient-to-br from-violet-500/20 to-purple-500/10",
  ringColor: "ring-violet-400/40",
};

// Maps mood names to data-ocid
const MOOD_OCID_MAP: Record<string, string> = {
  Happy: "mood.happy.button",
  Sad: "mood.sad.button",
  Angry: "mood.angry.button",
  Relaxed: "mood.relaxed.button",
  Motivated: "mood.motivated.button",
  Romantic: "mood.romantic.button",
  Chill: "mood.chill.button",
};

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.04,
      staggerDirection: -1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 300, damping: 28 },
  },
  exit: {
    opacity: 0,
    y: -16,
    scale: 0.97,
    transition: { duration: 0.15, ease: "easeIn" as const },
  },
};

const headerVariants: Variants = {
  hidden: { opacity: 0, y: -30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
};

const moodGridVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.2 },
  },
};

const moodButtonVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 400, damping: 30 },
  },
};

export default function App() {
  const [selectedMood, setSelectedMood] = useState<{
    emoji: string;
    name: string;
  } | null>(null);

  const { data: moods, isLoading: moodsLoading } = useGetAllMoods();
  const {
    data: songs,
    isLoading: songsLoading,
    isFetching: songsFetching,
  } = useGetSongsByMood(selectedMood?.emoji ?? null);

  const getMoodConfig = (emoji: string) => MOOD_CONFIG[emoji] ?? DEFAULT_CONFIG;

  const selectedConfig = selectedMood
    ? getMoodConfig(selectedMood.emoji)
    : null;

  const currentYear = new Date().getFullYear();

  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      {/* Noise texture overlay */}
      <div className="bg-noise" aria-hidden="true" />

      {/* Ambient glow orbs */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-40 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-[120px] animate-pulse-glow" />
        <div
          className="absolute top-1/3 -right-20 w-80 h-80 rounded-full bg-accent/10 blur-[100px] animate-pulse-glow"
          style={{ animationDelay: "1.5s" }}
        />
        <div
          className="absolute bottom-20 left-10 w-72 h-72 rounded-full bg-primary/8 blur-[80px] animate-pulse-glow"
          style={{ animationDelay: "3s" }}
        />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="py-8 px-4 text-center">
          <motion.div
            variants={headerVariants}
            initial="hidden"
            animate="visible"
            className="inline-flex flex-col items-center gap-3"
          >
            <div className="relative">
              <img
                src="/assets/generated/mood-music-hero.dim_400x400.png"
                alt="Mood Music Finder"
                className="w-20 h-20 object-cover rounded-full animate-float"
                style={{
                  filter: "drop-shadow(0 0 20px oklch(0.72 0.22 300 / 0.6))",
                }}
              />
            </div>
            <div>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-glow">
                <span className="text-foreground">Mood</span>{" "}
                <span className="text-primary">Music</span>{" "}
                <span className="text-foreground">Finder</span>
              </h1>
              <p className="mt-2 text-muted-foreground text-sm sm:text-base font-body max-w-xs sm:max-w-sm mx-auto">
                Pick a mood. Discover your soundtrack.
              </p>
            </div>
          </motion.div>
        </header>

        <main className="flex-1 px-4 pb-16">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Mood Selection Grid */}
            <section aria-labelledby="mood-section-title">
              <motion.h2
                id="mood-section-title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="text-center text-muted-foreground text-xs uppercase tracking-[0.2em] font-body mb-6"
              >
                How are you feeling?
              </motion.h2>

              {moodsLoading ? (
                <div className="flex justify-center items-center py-12">
                  <Loader2 className="w-8 h-8 text-primary animate-spin" />
                </div>
              ) : (
                <motion.div
                  variants={moodGridVariants}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-4 sm:grid-cols-7 gap-3 sm:gap-4"
                >
                  {(moods ?? []).map((mood) => {
                    const config = getMoodConfig(mood.emoji);
                    const isSelected = selectedMood?.emoji === mood.emoji;
                    const ocid =
                      MOOD_OCID_MAP[mood.name] ??
                      `mood.${mood.name.toLowerCase()}.button`;

                    return (
                      <motion.button
                        key={mood.emoji}
                        data-ocid={ocid}
                        variants={moodButtonVariants}
                        whileHover={{ scale: 1.08, y: -4 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() =>
                          setSelectedMood(
                            isSelected
                              ? null
                              : { emoji: mood.emoji, name: mood.name },
                          )
                        }
                        aria-pressed={isSelected}
                        aria-label={`${mood.name} mood`}
                        className={[
                          "relative flex flex-col items-center gap-2 p-3 sm:p-4 rounded-2xl border transition-all duration-300 cursor-pointer",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                          isSelected
                            ? `${config.bg} border-primary/50 ring-2 ${config.ringColor}`
                            : "bg-card/50 border-border/50 hover:border-primary/40 hover:bg-card",
                        ].join(" ")}
                        style={
                          isSelected
                            ? {
                                boxShadow: `0 0 24px ${config.glowColor}40, 0 0 48px ${config.glowColor}15`,
                              }
                            : undefined
                        }
                      >
                        {isSelected && (
                          <motion.div
                            layoutId="mood-glow"
                            className={`absolute inset-0 rounded-2xl bg-gradient-to-b ${config.gradient}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                          />
                        )}
                        <span
                          className="relative text-2xl sm:text-3xl leading-none"
                          role="img"
                          aria-hidden="true"
                        >
                          {mood.emoji}
                        </span>
                        <span className="relative font-body text-[10px] sm:text-xs font-medium text-foreground/80 leading-tight text-center">
                          {mood.name}
                        </span>
                      </motion.button>
                    );
                  })}
                </motion.div>
              )}
            </section>

            {/* Songs Section */}
            <section aria-labelledby="songs-section-title" aria-live="polite">
              <AnimatePresence mode="wait">
                {selectedMood && (
                  <motion.div
                    key={selectedMood.emoji}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {/* Section header */}
                    <div className="flex items-center gap-3 mb-6">
                      <div
                        className={`p-2 rounded-xl ${selectedConfig?.bg}`}
                        style={{
                          boxShadow: `0 0 16px ${selectedConfig?.glowColor}30`,
                        }}
                      >
                        <Disc3 className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h2
                          id="songs-section-title"
                          className="font-display text-xl sm:text-2xl font-semibold text-foreground"
                        >
                          {selectedMood.emoji} {selectedMood.name} Vibes
                        </h2>
                        <p className="text-muted-foreground text-xs font-body">
                          5 curated tracks for your mood
                        </p>
                      </div>
                    </div>

                    {/* Loading state */}
                    {(songsLoading || songsFetching) && (
                      <div
                        data-ocid="songs.loading_state"
                        className="flex flex-col items-center justify-center py-16 gap-4"
                      >
                        <div className="relative">
                          <div
                            className="w-16 h-16 rounded-full border-2 border-primary/20 animate-spin"
                            style={{
                              borderTopColor: selectedConfig?.glowColor,
                            }}
                          />
                          <Music2 className="absolute inset-0 m-auto w-6 h-6 text-primary" />
                        </div>
                        <p className="text-muted-foreground text-sm font-body animate-pulse">
                          Finding your songs...
                        </p>
                      </div>
                    )}

                    {/* Empty state */}
                    {!songsLoading &&
                      !songsFetching &&
                      songs &&
                      songs.length === 0 && (
                        <div
                          data-ocid="songs.empty_state"
                          className="flex flex-col items-center justify-center py-16 gap-3"
                        >
                          <div
                            className={`p-4 rounded-2xl ${selectedConfig?.bg}`}
                          >
                            <Music2 className="w-8 h-8 text-muted-foreground" />
                          </div>
                          <p className="text-muted-foreground font-body text-sm">
                            No songs found for this mood yet.
                          </p>
                        </div>
                      )}

                    {/* Song cards */}
                    {!songsLoading &&
                      !songsFetching &&
                      songs &&
                      songs.length > 0 && (
                        <motion.ol
                          data-ocid="songs.list"
                          variants={containerVariants}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          className="space-y-3"
                          aria-label={`${selectedMood.name} songs`}
                        >
                          {songs.slice(0, 5).map((song, index) => {
                            const itemNum = (index + 1) as 1 | 2 | 3 | 4 | 5;

                            return (
                              <motion.li
                                key={`${song.title}-${index}`}
                                data-ocid={`songs.item.${itemNum}`}
                                variants={cardVariants}
                                className={[
                                  "group relative overflow-hidden rounded-2xl border border-border/50 transition-all duration-300",
                                  "bg-card/60 backdrop-blur-sm hover:border-primary/40",
                                ].join(" ")}
                                style={{
                                  boxShadow:
                                    "0 4px 24px oklch(0.08 0.03 290 / 0.6)",
                                }}
                                whileHover={{
                                  scale: 1.01,
                                  boxShadow: `0 8px 32px ${selectedConfig?.glowColor}20, 0 4px 12px oklch(0.08 0.03 290 / 0.8)`,
                                }}
                              >
                                {/* Subtle top gradient accent */}
                                <div
                                  className="absolute inset-x-0 top-0 h-px opacity-50"
                                  style={{
                                    background: `linear-gradient(90deg, transparent, ${selectedConfig?.glowColor}60, transparent)`,
                                  }}
                                />

                                <div className="flex items-center gap-4 p-4 sm:p-5">
                                  {/* Track number */}
                                  <div
                                    className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center font-display text-sm font-bold ${selectedConfig?.bg}`}
                                    style={{
                                      boxShadow: `0 0 12px ${selectedConfig?.glowColor}25`,
                                    }}
                                  >
                                    <span className="text-foreground/60 group-hover:text-primary transition-colors duration-200">
                                      {String(index + 1).padStart(2, "0")}
                                    </span>
                                  </div>

                                  {/* Song info */}
                                  <div className="flex-1 min-w-0">
                                    <h3 className="font-display text-sm sm:text-base font-semibold text-foreground truncate leading-tight">
                                      {song.title}
                                    </h3>
                                    <p className="font-body text-xs sm:text-sm text-muted-foreground truncate mt-0.5">
                                      {song.artist}
                                    </p>
                                  </div>

                                  {/* Play button */}
                                  <a
                                    data-ocid={`song.play_button.${itemNum}`}
                                    href={song.youtubeUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Play ${song.title} by ${song.artist} on YouTube`}
                                    className={[
                                      "flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl",
                                      "text-xs font-body font-semibold transition-all duration-200",
                                      "bg-primary/10 text-primary border border-primary/20",
                                      "hover:bg-primary hover:text-primary-foreground hover:border-primary",
                                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                                    ].join(" ")}
                                    style={{
                                      boxShadow: undefined,
                                    }}
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    <ExternalLink className="w-3 h-3" />
                                    <span className="hidden sm:inline">
                                      Play
                                    </span>
                                  </a>
                                </div>
                              </motion.li>
                            );
                          })}
                        </motion.ol>
                      )}
                  </motion.div>
                )}

                {/* Idle state — no mood selected */}
                {!selectedMood && !moodsLoading && (
                  <motion.div
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 0.6 }}
                    className="flex flex-col items-center justify-center py-16 gap-4 text-center"
                  >
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{
                        duration: 3,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                      }}
                      className="p-4 rounded-full bg-primary/10 ring-1 ring-primary/20"
                    >
                      <Music2 className="w-8 h-8 text-primary" />
                    </motion.div>
                    <p className="text-muted-foreground font-body text-sm max-w-xs">
                      Select a mood above to discover your perfect playlist
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>
          </div>
        </main>

        {/* Footer */}
        <footer className="relative z-10 py-6 text-center border-t border-border/30">
          <p className="text-muted-foreground/60 text-xs font-body">
            © {currentYear}.{" "}
            <span>
              Built with{" "}
              <span aria-label="love" role="img">
                ♥
              </span>{" "}
              using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== "undefined" ? window.location.hostname : "",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary/70 hover:text-primary transition-colors"
              >
                caffeine.ai
              </a>
            </span>
          </p>
        </footer>
      </div>
    </div>
  );
}
