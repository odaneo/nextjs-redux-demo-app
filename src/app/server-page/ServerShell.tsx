"use client";
export default function ServerShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ border: "1px solid gray", padding: 20 }}>
      <h2>Client Shell 外层</h2>
      {children}
    </div>
  );
}
