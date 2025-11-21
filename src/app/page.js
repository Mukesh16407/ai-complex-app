import { Sidebar } from "./_components/Sidebar";
import { ChatArea } from "./_components/ChatArea";

export default function Home() {
  return (
    <div className="flex h-screen">
      <div className="hidden lg:flex">
        <Sidebar />
      </div>
      <div className="flex-1 h-full">
        <ChatArea />
      </div>
    </div>
  );
}
