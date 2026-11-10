import { useState, useRef, useEffect } from "react";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  MoreVertical,
  Trash2,
  Download,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";

const CHAT_API_URL =
  import.meta.env.VITE_RAG_CHAT_URL ?? "http://10.208.53.249:8081/chat";

const RAG_DOMAINS = ["AI-ML", "Data-Handler", "Simulation", "LP-GA"];

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

export function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello! I'm MPPLAB-BOT, your assistant for MPPLAB-related queries.",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [selectedDomain, setSelectedDomain] = useState(RAG_DOMAINS[0]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleClearChat = () => {
    setMessages([
      {
        id: Date.now().toString(),
        text: "Hello! I'm MPPLAB-BOT, your assistant for MPPLAB-related queries.",
        sender: "bot",
        timestamp: new Date(),
      },
    ]);
    setIsMenuOpen(false);
  };

  const handleDownloadChat = () => {
    const chatText = messages
      .map((message) => {
        const sender = message.sender === "user" ? "User" : "Learning Assistant";
        return `[${message.timestamp.toLocaleString()}] ${sender}: ${message.text}`;
      })
      .join("\n\n");

    const blob = new Blob([chatText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "mpplab_chat.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setIsMenuOpen(false);
  };

  const updateBotMessage = (messageId: string, text: string) => {
    setMessages((prev) =>
      prev.map((message) =>
        message.id === messageId ? { ...message, text } : message,
      ),
    );
  };

  const handleSend = async () => {
    const question = inputValue.trim();
    if (!question || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: question,
      sender: "user",
      timestamp: new Date(),
    };
    const botMessageId = `${Date.now()}-bot`;
    const botMessage: Message = {
      id: botMessageId,
      text: "",
      sender: "bot",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setInputValue("");
    setIsTyping(true);

    try {
      const response = await fetch(CHAT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, domain: selectedDomain }),
      });

      if (!response.ok || !response.body) {
        throw new Error("Chat backend returned an invalid response.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let streamedAnswer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        streamedAnswer += decoder.decode(value, { stream: true });
        updateBotMessage(botMessageId, streamedAnswer);
      }

      const finalChunk = decoder.decode();
      if (finalChunk) {
        streamedAnswer += finalChunk;
        updateBotMessage(botMessageId, streamedAnswer);
      }

      if (!streamedAnswer.trim()) {
        updateBotMessage(botMessageId, "Information not found in documents.");
      }
    } catch (error) {
      updateBotMessage(
        botMessageId,
        "Backend not reachable. Please make sure the MPPLAB RAG API is running.",
      );
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Chatbot Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 z-50"
        >
          <MessageCircle className="w-6 h-6" />

        </button>
      )}

      {/* Chatbot Window */}
      {isOpen && (
        <div className="fixed bottom-4 right-4 z-50 flex h-[min(600px,calc(100vh-2rem))] w-[calc(100vw-2rem)] max-w-96 flex-col rounded-2xl border border-gray-200 bg-white shadow-2xl sm:bottom-6 sm:right-6">
          {/* Header */}
          <div className="relative z-20 flex shrink-0 items-center justify-between rounded-t-2xl bg-gradient-to-r from-blue-600 to-purple-600 p-4 text-white">
            <div className="flex min-w-0 items-center space-x-3">
              <div className="bg-white/20 p-2 rounded-full">
                <Bot className="w-5 h-5" />


              </div>
              <div className="min-w-0">
                <h3 className="truncate font-semibold">Learning Assistant</h3>
                <p className="truncate text-xs text-white/80">RAG-powered AI Helper</p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <div className="relative">
                <button
                  onClick={() => setIsMenuOpen((prev) => !prev)}
                  className="hover:bg-white/20 p-2 rounded-full transition-colors"
                  aria-label="Chat options"
                >
                  <MoreVertical className="w-5 h-5" />
                </button>
                {isMenuOpen && (
                  <div className="absolute right-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-lg border border-gray-200 bg-white text-gray-800 shadow-lg">
                    <button
                      onClick={handleClearChat}
                      className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-gray-100"
                    >
                      <Trash2 className="h-4 w-4" />
                      Clear chat
                    </button>
                    <button
                      onClick={handleDownloadChat}
                      className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-gray-100"
                    >
                      <Download className="h-4 w-4" />
                      Download chat
                    </button>
                  </div>
                )}
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="hover:bg-white/20 p-2 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <ScrollArea className="min-h-0 flex-1 overflow-hidden p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl ${
                      message.sender === "user"
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        : "bg-gray-100 text-gray-800"
                    } break-words`}
                  >
                    <p className="whitespace-pre-wrap text-sm [overflow-wrap:anywhere]">
                      {message.text}
                    </p>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 p-3 rounded-2xl">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      />
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          {/* Input */}
          <div className="shrink-0 border-t border-gray-200 p-4">
            <select
              value={selectedDomain}
              onChange={(e) => setSelectedDomain(e.target.value)}
              className="mb-2 h-9 w-full rounded-md border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              aria-label="Select document domain"
            >
              {RAG_DOMAINS.map((domain) => (
                <option key={domain} value={domain}>
                  {domain}
                </option>
              ))}
            </select>
            <div className="flex space-x-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about MPPLAB..."
                className="min-w-0 flex-1"
                disabled={isTyping}
              />
              <Button
                onClick={handleSend}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                size="icon"
                disabled={isTyping || !inputValue.trim()}
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
