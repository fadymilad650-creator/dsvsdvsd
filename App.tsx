import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChatMessage, ChatRole } from './types';
import { ChatMessageCard } from './components/ChatMessage';
import ChatInput from './components/ChatInput';

const App: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: ChatRole.MODEL, content: "Hello! This is a simple offline chat. I will echo back your messages. Try typing something!" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = useCallback((userInput: string) => {
    if (isLoading) return;

    setIsLoading(true);
    const userMessage: ChatMessage = { role: ChatRole.USER, content: userInput };
    setMessages(prev => [...prev, userMessage]);

    setTimeout(() => {
      const modelMessage: ChatMessage = {
          role: ChatRole.MODEL,
          content: `You said: "${userInput}"`
      };
      setMessages(prev => [...prev, modelMessage]);
      setIsLoading(false);
    }, 800);
  }, [isLoading]);

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white font-sans">
      <header className="p-4 text-center border-b border-gray-700 shadow-md">
        <h1 className="text-2xl font-bold text-cyan-400">Simple Offline Chat</h1>
      </header>

      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="max-w-4xl mx-auto">
            {messages.map((msg, index) => (
                <ChatMessageCard key={index} message={msg} />
            ))}
            {isLoading && (
                <div className="flex items-start gap-3 my-4 justify-start">
                    <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.428A1 1 0 0010 16.57l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                        </svg>
                    </div>
                    <div className="max-w-sm md:max-w-md lg:max-w-2xl px-4 py-3 rounded-2xl bg-gray-700 text-gray-200 rounded-bl-none">
                        <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                        </div>
                    </div>
                </div>
            )}
            <div ref={messagesEndRef} />
        </div>
      </main>

      <footer className="p-2 md:p-4 bg-gray-900 sticky bottom-0">
        <div className="max-w-4xl mx-auto">
            <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
        </div>
      </footer>
    </div>
  );
};

export default App;