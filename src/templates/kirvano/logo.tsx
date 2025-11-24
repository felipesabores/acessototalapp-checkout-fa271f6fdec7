import React from "react";

const Logo: React.FC<{ src: string }> = ({ src }) =>{
  return (
    <img
      alt="Product Logo"
      loading="lazy"
      width={100}
      height={100}
      decoding="async"
      className="c-hSRoxD c-hSRoxD-hIevKa-position-START in-banner"
      src={src}
    />
  );
};

export default Logo;
