import React from "react";
import { Folder, FileText } from "lucide-react";
import { ViewMode } from "./ViewToggle";
import { mockFolders, mockFiles } from "../../mockData";

interface DocumentsContentProps {
  viewMode: ViewMode;
}

export function DocumentsContent({ viewMode }: DocumentsContentProps) {
  const folders = mockFolders;
  const documents = mockFiles;

  const isGrid = viewMode === "grid";

  const containerStyle = isGrid
    ? {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(100px, 1fr))",
        gap: "2rem",
        padding: "1rem 0",
      }
    : {
        display: "flex",
        flexDirection: "column" as const,
        gap: "0.25rem",
        padding: "0.5rem 0",
      };

  const itemBaseStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: isGrid ? "column" : "row",
    alignItems: "center",
    gap: isGrid ? "0.75rem" : "0.75rem",
    padding: "0.5rem",
    borderRadius: "0.375rem",
    cursor: "pointer",
    transition: "background-color 0.2s",
    textAlign: isGrid ? "center" : "left",
    maxWidth: isGrid ? "120px" : "100%",
    justifySelf: isGrid ? "center" : "stretch",
  };

  // Icon sizing
  const iconSize = isGrid ? 64 : 20;
  const iconColor = "#171717"; // neutral-900
  const iconFill = isGrid ? "#171717" : "none";

  return (
    <div style={containerStyle}>
      {folders.map((folder) => (
        <div
          key={folder.id}
          className="hover:bg-neutral-200 bg-neutral-50 border border-neutral-200"
          style={itemBaseStyle}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: iconColor,
            }}
          >
            <Folder
              size={iconSize}
              fill={iconFill}
              strokeWidth={1}
              style={{ color: iconColor }}
            />
          </div>
          <span
            style={{
              fontSize: "0.875rem",
              color: "#171717", // neutral-900
              wordBreak: "break-word",
              lineHeight: 1.25,
              fontWeight: 400,
            }}
          >
            {folder.name}
          </span>
        </div>
      ))}

      {documents.map((doc) => (
        <div
          key={doc.id}
          className="hover:bg-neutral-200 bg-neutral-50 border border-neutral-200"
          style={itemBaseStyle}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: iconColor,
              position: "relative",
            }}
          >
            <FileText
              size={iconSize}
              strokeWidth={1}
              style={{
                color: iconColor,
                fill: isGrid ? "white" : "none",
              }}
            />
            {isGrid && (
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  fontSize: "0.6rem",
                  fontWeight: 600,
                  color: iconColor,
                  marginTop: "4px",
                }}
              >
                PDF
              </div>
            )}
          </div>
          <span
            style={{
              fontSize: "0.875rem",
              color: "#404040", // neutral-700
              wordBreak: "break-word",
              lineHeight: 1.25,
              fontWeight: 400,
            }}
          >
            {doc.name}
          </span>
        </div>
      ))}
    </div>
  );
}
