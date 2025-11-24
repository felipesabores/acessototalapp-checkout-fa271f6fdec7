import React from "react";

const Banner: React.FC<{ src: string }> = ({ src }) => {
  return (
    <img
      alt="Product Banner"
      loading="lazy"
      width={600}
      height={180}
      decoding="async"
      className="c-iYIoDx"
      src={src}
    />
  );
};

export default Banner;
