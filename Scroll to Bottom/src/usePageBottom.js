import React, { useEffect, useState } from "react";

const usePageBottom = () => {
  const [bottom, setBottom] = useState(false);

  useEffect(() => {
    const checkIfBottom = () => {
      const scrollY = window.scrollY; //sayfanın şuanki kaydırma noktası
      const windowHeight = window.innerHeight; //pencerenin yüksekliği
      const documentHeight = document.documentElement.scrollHeight; //sayfanın toplam yüksekliği

      if (scrollY + windowHeight >= documentHeight) {
        setBottom(true);
      } else {
        setBottom(false);
      }
    };
    window.addEventListener("scroll", checkIfBottom);

    return () => {
      window.removeEventListener("scroll", checkIfBottom);
    };
  }, []);

  return bottom;
};

export default usePageBottom;
