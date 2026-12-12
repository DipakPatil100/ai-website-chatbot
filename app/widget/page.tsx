import ChatWidget from "@/components/ChatWidget";

// Chat-only page, loaded in an iframe by public/embed.js on a client's website.
export default function WidgetPage() {
  return <ChatWidget embedded />;
}
