import type React from "react";

export const DangerAlert = ({
  title = "Erro Crítico!",
  message = "Ocorreu um erro crítico no sistema. Por favor, verifique suas configurações e tente novamente.",
}) => {
  const alertStyles: React.CSSProperties = {
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
    padding: "16px",
    backgroundColor: "#fef2f2",
    border: "1px solid #fecaca",
    borderRadius: "8px",
    borderLeftWidth: "4px",
    borderLeftColor: "#dc2626",
    maxWidth: "100%",
    margin: "0 auto",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  };

  const iconStyles: React.CSSProperties = {
    flexShrink: 0,
    width: "20px",
    height: "20px",
    color: "#dc2626",
    marginTop: "2px",
  };

  const contentStyles: React.CSSProperties = {
    flex: 1,
    minWidth: 0,
  };

  const titleStyles: React.CSSProperties = {
    margin: "0 0 8px 0",
    fontSize: "16px",
    fontWeight: "600",
    color: "#991b1b",
    lineHeight: "1.4",
  };

  const messageStyles: React.CSSProperties = {
    margin: 0,
    fontSize: "14px",
    color: "#7f1d1d",
    lineHeight: "1.5",
  };

  const containerStyles: React.CSSProperties = {
    width: "100%",
    maxWidth: "768px",
    margin: "0 auto",
    padding: "16px",
  };

  // Ícone de perigo SVG
  const DangerIcon = () => (
    <svg
      style={iconStyles}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
      />
    </svg>
  );

  return (
    <div style={containerStyles}>
      <div style={alertStyles} role="alert" aria-live="polite">
        <DangerIcon />
        <div style={contentStyles}>
          <h4 style={titleStyles}>{title}</h4>
          <p style={messageStyles}>{message}</p>
        </div>
      </div>
    </div>
  );
};
