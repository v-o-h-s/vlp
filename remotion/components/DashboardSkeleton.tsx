import React from "react";

interface DashboardSkeletonProps {
  opacity: number;
}

export const DashboardSkeleton: React.FC<DashboardSkeletonProps> = ({
  opacity,
}) => {
  return (
    <div
      style={{
        padding: "40px",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        gap: 24,
        opacity,
        position: "absolute",
        inset: 0,
      }}
    >
      {/* Skeleton Header */}
      <div
        style={{
          width: "40%",
          height: 32,
          backgroundColor: "#f3f4f6",
          borderRadius: 4,
        }}
      />
      <div
        style={{
          width: "60%",
          height: 16,
          backgroundColor: "#f9fafb",
          borderRadius: 4,
        }}
      />

      {/* Skeleton Toolbar */}
      <div
        style={{
          width: "100%",
          height: 48,
          backgroundColor: "#f3f4f6",
          borderRadius: 8,
          marginTop: 12,
        }}
      />

      {/* Skeleton Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 16,
          marginTop: 12,
        }}
      >
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            style={{
              height: 120,
              backgroundColor: "#f9fafb",
              borderRadius: 8,
              border: "1px solid #e5e7eb",
            }}
          />
        ))}
      </div>
    </div>
  );
};
