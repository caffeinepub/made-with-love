import { useQuery } from "@tanstack/react-query";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import type { GiftBox, LoveLetter } from "./backend.d.ts";
import { useActor } from "./hooks/useActor";

// ─── Floating Petals ───────────────────────────────────────────────
interface PetalProps {
  index: number;
}

function Petal({ index }: PetalProps) {
  const isHeart = index % 3 === 0;
  const left = (7 + index * 5.3) % 97;
  const size = 10 + ((index * 7) % 14);
  const duration = 8 + ((index * 1.7) % 10);
  const delay = (index * 1.3) % 12;
  const swayDuration = 3 + ((index * 0.7) % 4);
  const opacity = 0.35 + ((index * 0.04) % 0.35);

  return (
    <div
      className="petal"
      style={{
        left: `${left}%`,
        top: 0,
        width: size,
        height: size,
        animationDuration: `${duration}s, ${swayDuration}s`,
        animationDelay: `${delay}s, ${delay}s`,
        opacity,
      }}
    >
      {isHeart ? (
        <svg
          aria-label="heart"
          role="img"
          viewBox="0 0 20 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title>heart</title>
          <path
            d="M10 16.5S1 11 1 5.5A4.5 4.5 0 0 1 10 3.5a4.5 4.5 0 0 1 9 2C19 11 10 16.5 10 16.5z"
            fill="oklch(0.68 0.14 10)"
          />
        </svg>
      ) : (
        <svg
          aria-label="petal"
          role="img"
          viewBox="0 0 16 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title>petal</title>
          <path
            d="M8 1C6 3 2 5 2 9c0 3.3 2.7 6 6 6s6-2.7 6-6c0-4-4-6-6-8z"
            fill="oklch(0.72 0.13 15)"
          />
        </svg>
      )}
    </div>
  );
}

// ─── Cake Component ────────────────────────────────────────────────
interface CakeProps {
  candleBlown: boolean;
  showSmoke: boolean;
}

function Cake({ candleBlown, showSmoke }: CakeProps) {
  return (
    <div
      data-ocid="cake.canvas_target"
      className="relative flex flex-col items-center"
      style={{
        animation: "cakeEntrance 1.2s cubic-bezier(0.34,1.56,0.64,1) both",
      }}
    >
      {/* Candle */}
      <div
        className="relative flex flex-col items-center mb-1"
        style={{ zIndex: 10 }}
      >
        {/* Flame */}
        <AnimatePresence>
          {!candleBlown && (
            <motion.div
              initial={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.2, transition: { duration: 0.4 } }}
              className="relative"
              style={{ marginBottom: "-2px" }}
            >
              {/* Outer flame */}
              <div
                style={{
                  width: 14,
                  height: 22,
                  background:
                    "radial-gradient(ellipse at 50% 70%, oklch(0.95 0.22 70), oklch(0.78 0.20 45) 45%, oklch(0.62 0.19 25) 100%)",
                  borderRadius: "50% 50% 35% 35% / 60% 60% 40% 40%",
                  position: "absolute",
                  left: "50%",
                  transform: "translateX(-50%)",
                  animation:
                    "flicker 1.2s ease-in-out infinite, flickerGlow 1.2s ease-in-out infinite",
                  bottom: 0,
                }}
              />
              {/* Inner flame */}
              <div
                style={{
                  width: 7,
                  height: 12,
                  background:
                    "radial-gradient(ellipse at 50% 60%, oklch(0.99 0.05 80), oklch(0.92 0.15 65) 60%, transparent 100%)",
                  borderRadius: "50% 50% 35% 35% / 60% 60% 40% 40%",
                  position: "absolute",
                  left: "50%",
                  transform: "translateX(-50%)",
                  bottom: 4,
                  zIndex: 1,
                }}
              />
              <div style={{ width: 14, height: 22, opacity: 0 }} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Smoke wisp */}
        <AnimatePresence>
          {candleBlown && showSmoke && (
            <motion.div
              initial={{ opacity: 0.7, scaleX: 1, y: 0 }}
              animate={{ opacity: 0, scaleX: 2.5, y: -40 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              style={{
                width: 6,
                height: 20,
                background:
                  "linear-gradient(to top, oklch(0.7 0 0 / 0.4), transparent)",
                borderRadius: "50%",
                position: "absolute",
                left: "50%",
                marginLeft: -3,
                bottom: 0,
                filter: "blur(2px)",
              }}
            />
          )}
        </AnimatePresence>

        {/* Candle body */}
        <div
          style={{
            width: 12,
            height: 44,
            background:
              "linear-gradient(180deg, oklch(0.97 0.01 60) 0%, oklch(0.88 0.07 55) 60%, oklch(0.80 0.10 50) 100%)",
            borderRadius: "3px 3px 2px 2px",
            boxShadow:
              "inset -2px 0 4px oklch(0.72 0.12 55 / 0.25), 0 2px 6px oklch(0.55 0.175 10 / 0.15)",
            position: "relative",
            zIndex: 2,
          }}
        >
          {/* Candle drips */}
          <div
            style={{
              position: "absolute",
              top: 6,
              left: 2,
              width: 3,
              height: 8,
              background: "oklch(0.93 0.05 55)",
              borderRadius: "0 0 50% 50%",
              opacity: 0.7,
            }}
          />
        </div>
        {/* Candle base */}
        <div
          style={{
            width: 16,
            height: 4,
            background: "oklch(0.80 0.10 50)",
            borderRadius: "3px",
            marginTop: -2,
          }}
        />
      </div>

      {/* Tier 3 (top) */}
      <div className="relative flex flex-col items-center">
        <div
          style={{
            width: 80,
            height: 50,
            background:
              "linear-gradient(180deg, oklch(0.95 0.045 15) 0%, oklch(0.88 0.08 12) 100%)",
            borderRadius: "6px 6px 4px 4px",
            boxShadow:
              "0 4px 16px oklch(0.55 0.175 10 / 0.18), inset 0 1px 0 oklch(0.98 0.02 20)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative waves */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: 18,
              background:
                "repeating-linear-gradient(90deg, transparent 0%, transparent 8px, oklch(0.82 0.12 14 / 0.35) 8px, oklch(0.82 0.12 14 / 0.35) 9px)",
            }}
          />
          {/* Frosting top */}
          <div
            style={{
              position: "absolute",
              top: -4,
              left: 0,
              right: 0,
              height: 12,
              background:
                "linear-gradient(180deg, oklch(0.98 0.02 20) 0%, oklch(0.94 0.04 18) 100%)",
              borderRadius: "50% 50% 0 0 / 80% 80% 0 0",
            }}
          />
          {/* Sprinkle dots */}
          {[
            { x: 10, idx: 0 },
            { x: 28, idx: 1 },
            { x: 46, idx: 2 },
            { x: 62, idx: 3 },
          ].map(({ x, idx }) => (
            <div
              key={x}
              style={{
                position: "absolute",
                top: 12 + (idx % 2) * 8,
                left: x,
                width: 4,
                height: 4,
                borderRadius: "50%",
                background:
                  idx % 2 === 0 ? "oklch(0.72 0.12 55)" : "oklch(0.62 0.15 10)",
              }}
            />
          ))}
        </div>
      </div>

      {/* Tier 2 (middle) */}
      <div className="relative" style={{ marginTop: -4 }}>
        <div
          style={{
            width: 130,
            height: 60,
            background:
              "linear-gradient(180deg, oklch(0.93 0.06 14) 0%, oklch(0.85 0.10 11) 100%)",
            borderRadius: "8px 8px 5px 5px",
            boxShadow:
              "0 6px 20px oklch(0.55 0.175 10 / 0.22), inset 0 1px 0 oklch(0.97 0.02 20)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Piping detail */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 14,
              background:
                "linear-gradient(180deg, oklch(0.97 0.025 22) 0%, oklch(0.91 0.05 18) 100%)",
              borderRadius: "8px 8px 0 0",
            }}
          />
          {/* Floral pattern */}
          <div
            style={{
              position: "absolute",
              top: 6,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "space-around",
              paddingInline: 8,
            }}
          >
            {(["fl-a", "fl-b", "fl-c", "fl-d"] as const).map((id) => (
              <div
                key={id}
                style={{
                  width: 18,
                  height: 18,
                  background:
                    "radial-gradient(circle, oklch(0.96 0.04 22) 0%, oklch(0.84 0.10 15) 60%, transparent 100%)",
                  borderRadius: "50%",
                  boxShadow: "0 0 4px oklch(0.82 0.12 14 / 0.4)",
                }}
              />
            ))}
          </div>
          {/* Bottom frosting dots */}
          <div
            style={{
              position: "absolute",
              bottom: 6,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "space-around",
              paddingInline: 4,
            }}
          >
            {(["fd-a", "fd-b", "fd-c", "fd-d", "fd-e", "fd-f"] as const).map(
              (id, i) => (
                <div
                  key={id}
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background:
                      i % 2 === 0
                        ? "oklch(0.97 0.02 20)"
                        : "oklch(0.72 0.12 55)",
                    boxShadow: "0 1px 3px oklch(0.55 0.175 10 / 0.2)",
                  }}
                />
              ),
            )}
          </div>
        </div>
      </div>

      {/* Tier 1 (base) */}
      <div className="relative" style={{ marginTop: -5 }}>
        <div
          style={{
            width: 190,
            height: 72,
            background:
              "linear-gradient(180deg, oklch(0.91 0.07 13) 0%, oklch(0.82 0.12 11) 100%)",
            borderRadius: "10px 10px 6px 6px",
            boxShadow:
              "0 8px 28px oklch(0.55 0.175 10 / 0.28), inset 0 1px 0 oklch(0.96 0.03 22)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Frosting band */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 18,
              background:
                "linear-gradient(180deg, oklch(0.97 0.025 22) 0%, oklch(0.90 0.06 17) 100%)",
              borderRadius: "10px 10px 0 0",
            }}
          />
          {/* Scallop border */}
          <div
            style={{
              position: "absolute",
              top: 16,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "space-around",
              paddingInline: 6,
            }}
          >
            {(
              ["sc-a", "sc-b", "sc-c", "sc-d", "sc-e", "sc-f", "sc-g"] as const
            ).map((id) => (
              <div
                key={id}
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, oklch(0.96 0.04 22) 0%, oklch(0.86 0.08 16) 70%, transparent 100%)",
                }}
              />
            ))}
          </div>
          {/* Gold ribbon strip */}
          <div
            style={{
              position: "absolute",
              bottom: 16,
              left: 0,
              right: 0,
              height: 6,
              background:
                "linear-gradient(90deg, oklch(0.72 0.12 55 / 0.6), oklch(0.88 0.14 60 / 0.8), oklch(0.72 0.12 55 / 0.6))",
            }}
          />
          {/* Heart on cake */}
          <div
            style={{
              position: "absolute",
              bottom: 22,
              left: "50%",
              transform: "translateX(-50%)",
              fontSize: 16,
              filter: "drop-shadow(0 1px 3px oklch(0.55 0.175 10 / 0.3))",
            }}
          >
            ♥
          </div>
        </div>

        {/* Cake board/plate */}
        <div
          style={{
            width: 220,
            height: 14,
            background:
              "linear-gradient(180deg, oklch(0.96 0.03 22) 0%, oklch(0.88 0.05 20) 100%)",
            borderRadius: "50%",
            margin: "0 auto",
            boxShadow: "0 4px 12px oklch(0.55 0.175 10 / 0.20)",
            marginTop: -2,
          }}
        />
      </div>
    </div>
  );
}

// ─── Gift Box Component ────────────────────────────────────────────
interface GiftBoxCardProps {
  giftBox: GiftBox;
  index: number;
  onOpen: (giftBox: GiftBox) => void;
}

const giftColors = [
  {
    box: "linear-gradient(160deg, oklch(0.90 0.08 14) 0%, oklch(0.80 0.13 11) 100%)",
    ribbon: "oklch(0.58 0.16 10)",
    lid: "linear-gradient(160deg, oklch(0.93 0.06 14) 0%, oklch(0.84 0.10 12) 100%)",
    bow: "oklch(0.62 0.14 10)",
    shadow: "oklch(0.55 0.175 10 / 0.30)",
  },
  {
    box: "linear-gradient(160deg, oklch(0.96 0.035 30) 0%, oklch(0.88 0.07 25) 100%)",
    ribbon: "oklch(0.68 0.12 55)",
    lid: "linear-gradient(160deg, oklch(0.97 0.025 32) 0%, oklch(0.90 0.055 28) 100%)",
    bow: "oklch(0.72 0.12 55)",
    shadow: "oklch(0.68 0.12 55 / 0.28)",
  },
  {
    box: "linear-gradient(160deg, oklch(0.88 0.10 12) 0%, oklch(0.76 0.15 10) 100%)",
    ribbon: "oklch(0.72 0.12 55)",
    lid: "linear-gradient(160deg, oklch(0.92 0.08 13) 0%, oklch(0.82 0.12 11) 100%)",
    bow: "oklch(0.70 0.11 55)",
    shadow: "oklch(0.55 0.175 10 / 0.28)",
  },
];

const ocidMap = ["gift.card.1", "gift.card.2", "gift.card.3"] as const;

function GiftBoxCard({ giftBox, index, onOpen }: GiftBoxCardProps) {
  const [isOpening, setIsOpening] = useState(false);
  const colors = giftColors[index % giftColors.length];

  const handleClick = () => {
    if (isOpening) return;
    setIsOpening(true);
    setTimeout(() => {
      onOpen(giftBox);
    }, 500);
  };

  return (
    <motion.div
      data-ocid={ocidMap[index] ?? "gift.card.1"}
      initial={{ opacity: 0, y: 40, scale: 0.85 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        delay: index * 0.18,
        duration: 0.6,
        type: "spring",
        bounce: 0.4,
      }}
      whileHover={{ y: -8, scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      onClick={handleClick}
      className="cursor-pointer flex flex-col items-center"
      style={{ perspective: "600px" }}
    >
      {/* Gift box assembly */}
      <div
        className="relative flex flex-col items-center select-none"
        style={{ width: 110 }}
      >
        {/* Bow */}
        <div
          className="relative flex items-center justify-center"
          style={{ marginBottom: -6, zIndex: 20 }}
        >
          <div
            style={{
              width: 36,
              height: 20,
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Left loop */}
            <div
              style={{
                width: 14,
                height: 14,
                border: `3px solid ${colors.bow}`,
                borderRadius: "50%",
                position: "absolute",
                left: 2,
                transform: "rotate(-25deg)",
                background: `${colors.bow}30`,
              }}
            />
            {/* Right loop */}
            <div
              style={{
                width: 14,
                height: 14,
                border: `3px solid ${colors.bow}`,
                borderRadius: "50%",
                position: "absolute",
                right: 2,
                transform: "rotate(25deg)",
                background: `${colors.bow}30`,
              }}
            />
            {/* Center knot */}
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: colors.bow,
                zIndex: 2,
              }}
            />
          </div>
        </div>

        {/* Lid */}
        <div
          style={{
            width: 110,
            height: 24,
            background: colors.lid,
            borderRadius: "8px 8px 4px 4px",
            boxShadow: `0 4px 14px ${colors.shadow}`,
            position: "relative",
            zIndex: 10,
            transformOrigin: "top center",
            animation: isOpening
              ? "lidOpen 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards"
              : "none",
          }}
        >
          {/* Ribbon on lid */}
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: 14,
              background: colors.ribbon,
              opacity: 0.6,
            }}
          />
        </div>

        {/* Box body */}
        <div
          style={{
            width: 110,
            height: 90,
            background: colors.box,
            borderRadius: "4px 4px 10px 10px",
            boxShadow: `0 8px 28px ${colors.shadow}, inset 0 1px 0 oklch(1 0 0 / 0.15)`,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Ribbon vertical */}
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: 14,
              background: colors.ribbon,
              opacity: 0.55,
            }}
          />
          {/* Ribbon horizontal */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: "38%",
              height: 14,
              background: colors.ribbon,
              opacity: 0.55,
            }}
          />
          {/* Shine */}
          <div
            style={{
              position: "absolute",
              top: 6,
              left: 8,
              width: "35%",
              height: "30%",
              background:
                "linear-gradient(135deg, oklch(1 0 0 / 0.18) 0%, transparent 100%)",
              borderRadius: "4px",
            }}
          />
        </div>

        {/* Label */}
        <div
          className="font-display mt-3 text-center"
          style={{
            fontSize: 13,
            color: "var(--rose-deep)",
            fontStyle: "italic",
            letterSpacing: "0.02em",
            fontWeight: 400,
          }}
        >
          {giftBox.name}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Love Letter Modal ─────────────────────────────────────────────
interface LoveLetterModalProps {
  letter: LoveLetter | null;
  onClose: () => void;
}

function LoveLetterModal({ letter, onClose }: LoveLetterModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {letter && (
        <motion.div
          data-ocid="letter.modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{
            background: "oklch(0.20 0.04 15 / 0.55)",
            backdropFilter: "blur(6px)",
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.92, rotate: -1.5 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="relative parchment-bg w-full max-w-md rounded-2xl overflow-hidden"
            style={{
              maxHeight: "85vh",
              boxShadow:
                "0 24px 60px oklch(0.30 0.10 15 / 0.50), 0 2px 8px oklch(0.55 0.175 10 / 0.25)",
              border: "1px solid oklch(0.82 0.08 20 / 0.6)",
            }}
          >
            {/* Decorative top border */}
            <div
              style={{
                height: 6,
                background:
                  "linear-gradient(90deg, var(--rose-deep), var(--gold), var(--rose-mid), var(--gold), var(--rose-deep))",
              }}
            />

            {/* Close button */}
            <button
              type="button"
              data-ocid="letter.close_button"
              onClick={onClose}
              className="absolute top-4 right-4 z-10 flex items-center justify-center rounded-full transition-all duration-200"
              style={{
                width: 32,
                height: 32,
                background: "oklch(0.90 0.06 14 / 0.8)",
                border: "1px solid oklch(0.80 0.10 12 / 0.4)",
                color: "var(--rose-deep)",
                cursor: "pointer",
              }}
              aria-label="Close letter"
            >
              <X size={14} strokeWidth={2.5} />
            </button>

            {/* Content */}
            <div
              className="p-8 pt-6 overflow-y-auto"
              style={{ maxHeight: "calc(85vh - 6px)" }}
            >
              {/* Decorative heart header */}
              <div className="flex flex-col items-center mb-6">
                <div
                  style={{
                    fontSize: 36,
                    lineHeight: 1,
                    filter: "drop-shadow(0 2px 8px oklch(0.55 0.175 10 / 0.4))",
                  }}
                >
                  ♥
                </div>
                {/* Divider flourish */}
                <div
                  className="flex items-center gap-2 mt-2"
                  style={{ width: "70%" }}
                >
                  <div
                    style={{
                      flex: 1,
                      height: 1,
                      background:
                        "linear-gradient(90deg, transparent, oklch(0.72 0.12 55 / 0.6))",
                    }}
                  />
                  <span style={{ color: "var(--gold)", fontSize: 12 }}>✦</span>
                  <div
                    style={{
                      flex: 1,
                      height: 1,
                      background:
                        "linear-gradient(90deg, oklch(0.72 0.12 55 / 0.6), transparent)",
                    }}
                  />
                </div>
              </div>

              {/* Letter title */}
              <h2
                className="font-display text-center mb-5"
                style={{
                  fontSize: "clamp(1.3rem, 4vw, 1.75rem)",
                  fontWeight: 600,
                  color: "var(--rose-deep)",
                  fontStyle: "italic",
                  lineHeight: 1.3,
                  letterSpacing: "-0.01em",
                }}
              >
                {letter.title}
              </h2>

              {/* Letter message */}
              <div
                className="font-body leading-relaxed"
                style={{
                  fontSize: "clamp(1rem, 2.5vw, 1.15rem)",
                  color: "oklch(0.30 0.05 15)",
                  fontStyle: "italic",
                  lineHeight: 1.85,
                  textAlign: "center",
                  whiteSpace: "pre-line",
                }}
              >
                {letter.message}
              </div>

              {/* Bottom flourish */}
              <div className="flex justify-center mt-8">
                <div
                  style={{
                    color: "var(--rose-mid)",
                    fontSize: 18,
                    letterSpacing: "0.4em",
                  }}
                >
                  ✦ ♥ ✦
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Fallback content ─────────────────────────────────────────────
const fallbackGifts = [
  {
    box: { id: BigInt(1), name: "Red Velvet", loveLetterId: BigInt(1) },
    letter: {
      id: BigInt(1),
      title: "A Wish For You",
      message:
        "Wishing you a day full of laughter, love, and everything you've been hoping for!",
    },
  },
  {
    box: { id: BigInt(2), name: "Golden Heart", loveLetterId: BigInt(2) },
    letter: {
      id: BigInt(2),
      title: "You Are Seen",
      message:
        "I hope you see yourself the way the people around you see you, and love yourself too.\n\nIt shows in the way your father trusts you.\nYou are your mother's strength, and you and your sister are each other's safe space.\nYour friends know you will always be there for them.\n\nYou are compassionate and wise, and brave enough to voice your opinion and call out what's wrong.",
    },
  },
  {
    box: { id: BigInt(3), name: "Silver Box", loveLetterId: BigInt(3) },
    letter: {
      id: BigInt(3),
      title: "Still Moving Forward",
      message:
        "Despite the setbacks and the whispers of your anxiety, here you are — still moving forward and doing everything you set your mind to. Life isn't about being perfect; it's about finding happiness in the messy moments and turning every setback into a better plot twist.\n\nMay this new chapter be the most beautiful one written for you yet. You deserve a life full of love.",
    },
  },
];

// ─── Main App ──────────────────────────────────────────────────────
export default function App() {
  const { actor, isFetching } = useActor();

  const [candleBlown, setCandleBlown] = useState(false);
  const [showSmoke, setShowSmoke] = useState(false);
  const [giftsVisible, setGiftsVisible] = useState(false);
  const [selectedLetter, setSelectedLetter] = useState<LoveLetter | null>(null);

  // Fetch all gift boxes
  const { data: giftBoxes = [] } = useQuery<GiftBox[]>({
    queryKey: ["giftBoxes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllGiftBoxes();
    },
    enabled: !!actor && !isFetching,
  });

  // Fetch all love letters
  const { data: loveLetters = [] } = useQuery<LoveLetter[]>({
    queryKey: ["loveLetters"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllLoveLetters();
    },
    enabled: !!actor && !isFetching,
  });

  // Map letterIds to letter objects
  const letterMap = new Map<string, LoveLetter>(
    loveLetters.map((l) => [l.id.toString(), l]),
  );

  const handleBlowCandle = useCallback(() => {
    if (candleBlown) return;
    setCandleBlown(true);
    setShowSmoke(true);
    setTimeout(() => setShowSmoke(false), 1400);
    setTimeout(() => setGiftsVisible(true), 800);
  }, [candleBlown]);

  const handleOpenGift = useCallback(
    (giftBox: GiftBox) => {
      const letter = letterMap.get(giftBox.loveLetterId.toString());
      if (letter) setSelectedLetter(letter);
    },
    [letterMap],
  );

  const handleCloseModal = useCallback(() => {
    setSelectedLetter(null);
  }, []);

  return (
    <div
      className="relative min-h-screen romantic-gradient overflow-x-hidden"
      style={{ fontFamily: '"Crimson Pro", Georgia, serif' }}
    >
      {/* Floating Petals Layer */}
      <div aria-hidden="true" className="pointer-events-none">
        {Array.from({ length: 20 }, (_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: decorative petals are purely positional
          <Petal key={i} index={i} />
        ))}
      </div>

      {/* Main content */}
      <main className="relative z-10 flex flex-col items-center min-h-screen px-4 py-16">
        {/* ── Hero Section ──────────────────── */}
        <section className="flex flex-col items-center w-full max-w-2xl mb-12">
          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="font-body text-center mb-3"
            style={{
              fontSize: "clamp(0.85rem, 2vw, 1rem)",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "var(--rose-mid)",
            }}
          >
            A message just for you
          </motion.p>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.4,
              duration: 0.9,
              type: "spring",
              stiffness: 100,
            }}
            className="font-display text-center mb-2"
            style={{
              fontSize: "clamp(2.2rem, 7vw, 4rem)",
              fontWeight: 600,
              fontStyle: "italic",
              color: "var(--rose-deep)",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              textShadow: "0 2px 20px oklch(0.55 0.175 10 / 0.15)",
            }}
          >
            Yash Dwivedi
          </motion.h1>

          {/* Gold divider */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.65, duration: 0.8 }}
            className="flex items-center gap-3 mb-2"
            style={{ width: "min(320px, 80%)" }}
          >
            <div
              style={{
                flex: 1,
                height: 1,
                background: "linear-gradient(90deg, transparent, var(--gold))",
              }}
            />
            <span style={{ color: "var(--gold)", fontSize: 14 }}>✦</span>
            <div
              style={{
                flex: 1,
                height: 1,
                background: "linear-gradient(90deg, var(--gold), transparent)",
              }}
            />
          </motion.div>

          {/* Subheading poem */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85, duration: 1 }}
            className="font-body text-center"
            style={{
              fontSize: "clamp(1.05rem, 2.5vw, 1.2rem)",
              fontStyle: "italic",
              color: "oklch(0.48 0.08 15)",
              lineHeight: 1.7,
              maxWidth: 420,
            }}
          >
            Every moment with you is a gift,
            <br />
            every heartbeat a love letter written in time.
          </motion.p>
        </section>

        {/* ── Cake Section ──────────────────── */}
        <section className="flex flex-col items-center mb-10 w-full max-w-lg">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: 0.6,
              duration: 1,
              type: "spring",
              stiffness: 80,
              damping: 16,
            }}
          >
            <Cake candleBlown={candleBlown} showSmoke={showSmoke} />
          </motion.div>

          {/* Blow candle button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.7 }}
            className="mt-10"
          >
            <button
              type="button"
              data-ocid="candle.button"
              onClick={handleBlowCandle}
              disabled={candleBlown}
              className="relative font-display transition-all duration-300"
              style={{
                padding: "14px 40px",
                fontSize: "clamp(0.95rem, 2.5vw, 1.1rem)",
                fontStyle: "italic",
                fontWeight: 600,
                letterSpacing: "0.04em",
                background: candleBlown
                  ? "linear-gradient(135deg, oklch(0.92 0.04 20), oklch(0.88 0.05 25))"
                  : "linear-gradient(135deg, oklch(0.55 0.175 10), oklch(0.65 0.15 12))",
                color: candleBlown
                  ? "oklch(0.52 0.07 15)"
                  : "oklch(0.98 0.01 20)",
                border: candleBlown
                  ? "1.5px solid oklch(0.80 0.08 20)"
                  : "1.5px solid oklch(0.62 0.14 10)",
                borderRadius: "60px",
                cursor: candleBlown ? "not-allowed" : "pointer",
                boxShadow: candleBlown
                  ? "0 2px 8px oklch(0.55 0.175 10 / 0.12)"
                  : "0 6px 24px oklch(0.55 0.175 10 / 0.40), 0 2px 8px oklch(0.55 0.175 10 / 0.25)",
                transform: candleBlown ? "none" : undefined,
              }}
              onMouseEnter={(e) => {
                if (!candleBlown) {
                  (e.currentTarget as HTMLButtonElement).style.transform =
                    "translateY(-2px) scale(1.03)";
                  (e.currentTarget as HTMLButtonElement).style.boxShadow =
                    "0 10px 32px oklch(0.55 0.175 10 / 0.50), 0 4px 12px oklch(0.55 0.175 10 / 0.30)";
                }
              }}
              onMouseLeave={(e) => {
                if (!candleBlown) {
                  (e.currentTarget as HTMLButtonElement).style.transform = "";
                  (e.currentTarget as HTMLButtonElement).style.boxShadow =
                    "0 6px 24px oklch(0.55 0.175 10 / 0.40), 0 2px 8px oklch(0.55 0.175 10 / 0.25)";
                }
              }}
            >
              {candleBlown ? "You blew it out... ✨" : "Blow the Candle 🕯️"}
            </button>
          </motion.div>
        </section>

        {/* ── Gift Boxes Section ─────────────── */}
        <AnimatePresence>
          {giftsVisible && (
            <motion.section
              data-ocid="gifts.section"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-2xl"
            >
              {/* Section heading */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="flex flex-col items-center mb-10"
              >
                <p
                  className="font-body text-center"
                  style={{
                    fontSize: "clamp(0.8rem, 2vw, 0.9rem)",
                    letterSpacing: "0.28em",
                    textTransform: "uppercase",
                    color: "var(--rose-mid)",
                    marginBottom: 8,
                  }}
                >
                  Gifts of the heart
                </p>
                <h2
                  className="font-display text-center"
                  style={{
                    fontSize: "clamp(1.6rem, 5vw, 2.4rem)",
                    fontWeight: 600,
                    fontStyle: "italic",
                    color: "var(--rose-deep)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  Open Your Surprises
                </h2>
                <div
                  className="flex items-center gap-3 mt-2"
                  style={{ width: "min(260px, 70%)" }}
                >
                  <div
                    style={{
                      flex: 1,
                      height: 1,
                      background:
                        "linear-gradient(90deg, transparent, var(--gold))",
                    }}
                  />
                  <span style={{ color: "var(--gold)", fontSize: 12 }}>♥</span>
                  <div
                    style={{
                      flex: 1,
                      height: 1,
                      background:
                        "linear-gradient(90deg, var(--gold), transparent)",
                    }}
                  />
                </div>
                <p
                  className="font-body text-center mt-3"
                  style={{
                    fontSize: "clamp(0.95rem, 2.2vw, 1.05rem)",
                    fontStyle: "italic",
                    color: "oklch(0.52 0.07 15)",
                  }}
                >
                  Each box holds a secret just for you
                </p>
              </motion.div>

              {/* Gift grid */}
              <div className="flex flex-wrap justify-center gap-8 sm:gap-12">
                {giftBoxes.slice(0, 3).map((giftBox, i) => (
                  <GiftBoxCard
                    key={giftBox.id.toString()}
                    giftBox={giftBox}
                    index={i}
                    onOpen={handleOpenGift}
                  />
                ))}
                {/* Fallback if no backend data yet */}
                {giftBoxes.length === 0 &&
                  fallbackGifts.map((gift, i) => (
                    <GiftBoxCard
                      key={gift.box.id.toString()}
                      giftBox={gift.box}
                      index={i}
                      onOpen={() => setSelectedLetter(gift.letter)}
                    />
                  ))}
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Spacer */}
        <div className="flex-1 min-h-16" />

        {/* ── Footer ────────────────────────── */}
        <footer
          data-ocid="footer.section"
          className="w-full flex flex-col items-center pb-8 pt-16"
        >
          {/* Decorative divider */}
          <div
            className="flex items-center gap-4 mb-6"
            style={{ width: "min(360px, 80%)" }}
          >
            <div
              style={{
                flex: 1,
                height: 1,
                background:
                  "linear-gradient(90deg, transparent, oklch(0.72 0.12 55 / 0.5))",
              }}
            />
            <span
              style={{
                color: "var(--gold)",
                fontSize: 14,
                letterSpacing: "0.3em",
              }}
            >
              ✦ ✦ ✦
            </span>
            <div
              style={{
                flex: 1,
                height: 1,
                background:
                  "linear-gradient(90deg, oklch(0.72 0.12 55 / 0.5), transparent)",
              }}
            />
          </div>

          {/* Made with love */}
          <p
            className="font-display text-center"
            style={{
              fontSize: "clamp(1.1rem, 3vw, 1.4rem)",
              fontStyle: "italic",
              color: "var(--rose-deep)",
              letterSpacing: "0.03em",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            Made with{" "}
            <span
              style={{
                animation: "heartbeat 2s ease-in-out infinite",
                display: "inline-block",
                fontSize: "1.2em",
              }}
            >
              ❤️
            </span>{" "}
            love
          </p>

          {/* Attribution */}
          <p
            className="mt-3 text-center"
            style={{
              fontSize: "0.78rem",
              color: "oklch(0.68 0.06 20)",
              letterSpacing: "0.04em",
            }}
          >
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "var(--rose-mid)",
                textDecoration: "underline",
                textDecorationColor: "oklch(0.65 0.15 12 / 0.4)",
              }}
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </main>

      {/* Love Letter Modal */}
      <LoveLetterModal letter={selectedLetter} onClose={handleCloseModal} />
    </div>
  );
}
