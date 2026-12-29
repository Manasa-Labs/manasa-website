import { Suspense, lazy, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
const LazyApp = lazy(() => import("./App.jsx"));

export function Overlay() {
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    >
      <div className="absolute inset-0 z-0 bg-black/30" />

      <section className="relative z-10 max-w-3xl px-6 mx-auto text-center -translate-y-1/2 top-1/2">
        <h1 className="mb-5 text-4xl font-bold text-white sm:text-6xl font-display">
          An independent research lab,{" "}
          <span className="text-red-500">built from Sri Lanka.</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-gray-200 sm:text-xl">
          Manasa Labs builds tools that collect information that's hard to get
          at, connect records that belong together, and turn the result into
          something people can use.
        </p>
        <a
          href="#projects"
          style={{ pointerEvents: "auto" }}
          className="inline-block mt-8 text-base text-white transition border-b border-white/40 hover:border-red-500 hover:text-red-500"
        >
          See the work ↓
        </a>
      </section>
      <div className="absolute w-48 bottom-5 left-5 md:w-72 md:bottom-10 md:left-10 sm:w-64 sm:bottom-10 sm:left-10 lg:w-96 lg:bottom-12 lg:left-12 xl:w-72 2xl:w-96">
        <img src="logo-dark.png" alt="Manasa Logo" />
      </div>
      <div className="absolute hidden bottom-5 right-5 md:bottom-10 md:right-10 sm:bottom-10 sm:right-10 lg:bottom-12 lg:right-12 xl:bottom-10 xl:right-10 2xl:bottom-12 2xl:right-12 md:block">
        <a
          href="mailto:ask@manasa.ai"
          onClick={() =>
            gtag("event", "email_click", {
              event_category: "contact",
              event_label: "ask@manasa.ai",
            })
          }
          className="mt-4 text-2xl font-bold text-white transition duration-300 border-b-2 border-white-400 md:text-3xl sm:text-3xl contact hover:border-red-500 hover:text-red-500"
        >
          ask@manasa.ai
        </a>
      </div>
    </div>
  );
}

function BackgroundSwitcher() {
  const [isLowPower, setIsLowPower] = useState(false);

  useEffect(() => {
    // Hardware capabilities with safe defaults
    const hardwareConcurrency = navigator.hardwareConcurrency || 4;
    const deviceMemory = navigator.deviceMemory || 4;

    // Network detection
    const isSlowConnection =
      navigator.connection &&
      (navigator.connection.saveData ||
        /2g|slow-2g/i.test(navigator.connection.effectiveType));

    // Set low-power mode if any condition matches
    if (hardwareConcurrency < 4 || deviceMemory < 4 || isSlowConnection) {
      setIsLowPower(true);
      // Track low power mode activation
      if (typeof gtag === "function") {
        gtag("event", "low_power_mode_activated", {
          event_category: "performance",
          event_label: "device_detected",
        });
      }
    }
  }, []);

  return (
    <div style={{ position: "relative", width: "100%", height: "100vh" }}>
      {isLowPower ? (
        // Fallback for low-power devices
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: -1,
          }}
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          >
            <source src="fallback.mp4" type="video/mp4" />
          </video>
        </div>
      ) : (
        <Suspense fallback={null}>
          <LazyApp />
        </Suspense>
      )}
      <Overlay />
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <>
    <BackgroundSwitcher />
  </>
);
