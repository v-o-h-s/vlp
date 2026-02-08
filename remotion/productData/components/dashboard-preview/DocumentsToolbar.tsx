"use client";

import React from "react";
import { SearchBar } from "./SearchBar";
import { ViewToggle, ViewMode } from "./ViewToggle";
import { School, Upload, FolderPlus } from "lucide-react";

interface DocumentsToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  classroomLabel: string;
  onClassroomClick: () => void;
  onUploadClick: () => void;
  onCreateFolderClick: () => void;
  showDropdown?: boolean;
}

export function DocumentsToolbar({
  searchQuery,
  onSearchChange,
  viewMode,
  onViewModeChange,
  classroomLabel,
  onClassroomClick,
  onUploadClick,
  onCreateFolderClick,
  showDropdown,
}: DocumentsToolbarProps) {
  const buttonBaseStyle: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
    borderRadius: "0.375rem",
    fontSize: "0.875rem",
    fontWeight: 500,
    height: "2.5rem",
    padding: "0 1rem",
    cursor: "pointer",
    transition: "background-color 0.2s",
    border: "1px solid", // Common border
  };

  const outlineButtonStyle: React.CSSProperties = {
    ...buttonBaseStyle,
    backgroundColor: "white",
    borderColor: "#e5e5e5",
    color: "#171717",
  };

  const primaryButtonStyle: React.CSSProperties = {
    ...buttonBaseStyle,
    backgroundColor: "#171717",
    borderColor: "#171717",
    color: "white",
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.75rem",
        flexWrap: "wrap",
      }}
    >
      <SearchBar
        value={searchQuery}
        onChange={onSearchChange}
        placeholder="Search documents and folders..."
        className="" // Layout managed by parent flex
      />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          flexShrink: 0,
          position: "relative", // For dropdown positioning
        }}
      >
        <button
          onClick={onUploadClick}
          style={outlineButtonStyle}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = "#f5f5f5")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = "white")
          }
        >
          <Upload size={16} />
          Upload Document
        </button>
        <button
          onClick={onCreateFolderClick}
          style={outlineButtonStyle}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = "#f5f5f5")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = "white")
          }
        >
          <FolderPlus size={16} />
          New Folder
        </button>
        <button
          onClick={onClassroomClick}
          style={{
            ...primaryButtonStyle,
            position: "relative",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = "#262626")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = "#171717")
          }
        >
          <School size={16} />
          {classroomLabel}
        </button>

        {showDropdown && (
          <div
            style={{
              position: "absolute",
              top: "120%",
              right: 50,
              width: 240,
              backgroundColor: "white",
              borderRadius: 8,
              boxShadow:
                "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
              border: "1px solid #e5e5e5",
              zIndex: 50,
              padding: "4px 0",
              animation: "fadeIn 0.2s ease-out forwards",
              transformOrigin: "top right",
            }}
          >
            <div
              style={{
                padding: "8px 16px",
                fontSize: 12,
                fontWeight: 600,
                color: "#9ca3af",
                textTransform: "uppercase",
              }}
            >
              Classroom Files
            </div>
            {[
              { name: "Biology_101_Syllabus.pdf", size: "2.4 MB" },
              { name: "Lab_Report_Template.docx", size: "128 KB" },
              { name: "Cell_Structure_Notes.pdf", size: "4.1 MB" },
            ].map((file, i) => (
              <div
                key={i}
                style={{
                  padding: "8px 16px",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  cursor: "pointer",
                  backgroundColor: i === 1 ? "#f3f4f6" : "transparent", // Highlight middle item for demo
                }}
              >
                <div
                  style={{
                    width: 24,
                    height: 24,
                    backgroundColor: "#fee2e2",
                    borderRadius: 4,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#ef4444",
                    fontSize: 10,
                  }}
                >
                  PDF
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{ fontSize: 13, color: "#1f2937", fontWeight: 500 }}
                  >
                    {file.name}
                  </div>
                  <div style={{ fontSize: 11, color: "#9ca3af" }}>
                    {file.size}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <ViewToggle viewMode={viewMode} onViewModeChange={onViewModeChange} />
      </div>
    </div>
  );
}
