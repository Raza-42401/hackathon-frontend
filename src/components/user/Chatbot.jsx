"use client";
import { useState, useRef, useEffect } from "react";
import { IoMdSend } from "react-icons/io";
import { IoClose } from "react-icons/io5";
import Image from "next/image";
import Lottie from "lottie-react";
import typingAnimation from "/public/Animations/typing.json";

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [language, setLanguage] = useState(null);

  const userInputRef = useRef(null);
  const chatMessagesRef = useRef(null);

  const addMessage = (text, isUser) => {
    setMessages((prev) => [...prev, { text, isUser }]);
  };

  const sendMessageToAPI = async (msg) => {
    setIsTyping(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg, language, isFirstMessage: false }),
      });
      const data = await res.json();
      addMessage(data.reply || "No reply from bot.", false);
    } catch (err) {
      addMessage("Error: Something went wrong.", false);
    } finally {
      setIsTyping(false);
    }
  };

  const handleUserInput = async () => {
    const userMessage = userInputRef.current?.value.trim();
    if (!userMessage) return;
    addMessage(userMessage, true);
    if (userInputRef.current) userInputRef.current.value = "";
    await sendMessageToAPI(userMessage);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleUserInput();
    }
  };

  useEffect(() => {
    const sendInitialGreeting = async () => {
      if (!language) return;
      setIsTyping(true);
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: "", language, isFirstMessage: true }),
        });
        const data = await res.json();
        addMessage(data.reply || "Hello!", false);
      } catch {
        addMessage("Error: Could not load greeting.", false);
      } finally {
        setIsTyping(false);
      }
    };
    sendInitialGreeting();
  }, [language]);

  useEffect(() => {
    if (chatMessagesRef.current) {
      chatMessagesRef.current.scrollTop = chatMessagesRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  return (
    <>
      {/* Chat Modal */}
      {open && (
        <div className="fixed bottom-14 sm:bottom-6 right-4 w-[93%] sm:w-96 max-h-[80vh] sm:max-h-[75vh] rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 flex flex-col z-50 bg-white dark:bg-gray-900">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-blue-50 dark:bg-gray-800 rounded-t-xl">
            <div className="flex items-center gap-3">
              <Image
                src="/images/bot.webp"
                width={40}
                height={40}
                className="rounded-full border-2 border-black dark:border-black"
                alt="AI Assistant"
              />
              <div>
                <h2 className="font-semibold text-gray-800 dark:text-gray-100">AI Assistant (Jarvis)</h2>
                <p className="text-xs text-gray-500 dark:text-gray-300">Online</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <IoClose className="text-2xl text-gray-700 dark:text-gray-200" />
            </button>
          </div>

          {/* Messages Area */}
          <div
            ref={chatMessagesRef}
            className="flex-1 p-4 overflow-y-auto hide-scrollbar space-y-4 bg-gradient-to-b from-white to-blue-50 dark:from-gray-800 dark:to-gray-900"
          >
            {!language && (
              <div className="flex flex-col gap-2">
                <p className="text-sm text-gray-600 dark:text-gray-300">Choose how you want to talk:</p>
                <button
                  onClick={() => setLanguage("english")}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                >
                  Talk in English
                </button>
                <button
                  onClick={() => setLanguage("hinglish")}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600"
                >
                  Talk in Urdu
                </button>
              </div>
            )}

            {/* Messages */}
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-2 ${msg.isUser ? "justify-end" : "justify-start"}`}
              >
                {!msg.isUser && (
                  <Image
                    src="/images/bot.webp"
                    width={32}
                    height={32}
                    className="rounded-full border border-black dark:border-black"
                    alt="Bot"
                  />
                )}
                <div
                  className={`px-4 py-2 rounded-2xl max-w-[70%] break-words ${
                    msg.isUser
                      ? "bg-blue-600 text-white rounded-tr-none dark:bg-blue-500"
                      : "bg-gray-100 text-gray-800 rounded-tl-none dark:bg-gray-700 dark:text-gray-200"
                  }`}
                >
                  {!msg.isUser ? (
                    <div className="space-y-1">
                      {msg.text.split("\n").map((line, i) => {
                        const urlRegex = /(https?:\/\/[^\s]+)/g;
                        const parts = line.split(urlRegex);
                        return (
                          <p key={i} className="break-words">
                            {parts.map((part, j) =>
                              urlRegex.test(part) ? (
                                <a
                                  key={j}
                                  href={part}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-600 underline hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                                >
                                  {part}
                                </a>
                              ) : (
                                part
                              )
                            )}
                          </p>
                        );
                      })}
                    </div>
                  ) : (
                    <span>{msg.text}</span>
                  )}
                </div>
                {msg.isUser && (
                  <Image
                    src="/images/user.webp"
                    width={32}
                    height={32}
                    className="rounded-full border border-black dark:border-black"
                    alt="User"
                  />
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start items-center gap-2 pl-2">
                <Image
                  src="/images/bot.webp"
                  width={28}
                  height={28}
                  className="rounded-full border dark:border-gray-600"
                  alt="Bot typing"
                />
                <div className="w-16">
                  <Lottie animationData={typingAnimation} loop={true} />
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          {language && (
            <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-b-xl">
              <div className="flex gap-2 items-center">
                <input
                  ref={userInputRef}
                  type="text"
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2 text-sm border rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600"
                  onKeyDown={handleKeyPress}
                />
                <button
                  onClick={handleUserInput}
                  className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                >
                  <IoMdSend />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Floating Button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-4 right-3 z-30 w-11 h-11 sm:w-14 sm:h-14 bg-black text-white rounded-full flex items-center justify-center shadow-lg dark:bg-white"
        >
          <Image
            src="/images/bot.webp"
            width={50}
            height={50}
            className="rounded-full"
            alt="Bot"
          />
        </button>
      )}
    </>
  );
}

export default Chatbot;
