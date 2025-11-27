import React from "react";
import CircularGallery from "../CircularGallery";
import { useMediaQuery } from 'react-responsive';
const CardScatterAnimation = () => {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  return (
    <div className="">
      <div
        style={{ height: "600px", position: "relative" }}
      >
        <CircularGallery
        // items={...}
        font={isMobile ? 'bold 24px Figtree' : 'bold 30px Figtree'}
        scrollSpeed={isMobile ? 3 : 2} 
        borderRadius={0.05}
        bend={isMobile ? 1.5 : 3} 
      />
      </div>

    

       
    </div>
  );
};

export default CardScatterAnimation;
