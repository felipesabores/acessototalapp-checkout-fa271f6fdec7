import React, { ReactNode } from "react";

const AlertMessageHeader: React.FC<{ message: ReactNode }> = ({ message }) => {
  return (
    <div className="c-loqubb">
      <p>
        {message}
      </p>
    </div>
  );
};

export default AlertMessageHeader;
