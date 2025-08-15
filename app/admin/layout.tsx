import Sidebar from "./sidebar";
import "./index.css";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="w-screen h-screen flex bg-apple-gradient overflow-hidden">
      <Sidebar />
      {children}
    </div>
  );
}
