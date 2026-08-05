import { useEffect, useState } from "react";
import "./Preloader.css";

interface PreloaderProps {
  onFinish: () => void;
}

const Preloader = ({ onFinish }: PreloaderProps) => {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const handleLoad = () => {
      setHide(true);

      // Wait for fade-out animation
      setTimeout(() => {
        onFinish();
      }, 1000);
    };

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
    }

    return () => {
      window.removeEventListener("load", handleLoad);
    };
  }, [onFinish]);

  return (
    <div id="preloader" className={hide ? "hide" : ""}>
      <div className="pre-mark">SABU GRANITE</div>

      <div className="pre-bar">
        <span style={{ width: hide ? "100%" : "0%" }} />
      </div>

     
    </div>
  );
};

export default Preloader;