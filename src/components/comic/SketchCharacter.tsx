import React from "react";

export const SketchSvgDefs: React.FC = () => {
  return (
    <svg aria-hidden="true" className="hidden">
      <defs>
        <filter id="zypbyte-sketch-wobble">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.02"
            numOctaves="2"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="1.5"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
};
