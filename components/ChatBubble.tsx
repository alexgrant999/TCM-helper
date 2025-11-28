import React from 'react';
import { Message } from '../types';

interface ChatBubbleProps {
  message: Message;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ message }) => {
  const isUser = message.role === 'user';

  return (
    <div className={`flex w-full mb-6 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex max-w-[85%] md:max-w-[70%] ${isUser ? 'flex-row-reverse' : 'flex-row'} items-end gap-2`}>
        {/* Avatar */}
        <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold ${
          isUser ? 'bg-tcm-800 text-white' : 'bg-tcm-200 text-tcm-900'
        }`}>
          {isUser ? 'You' : 'Dr'}
        </div>

        {/* Bubble */}
        <div
          className={`px-5 py-3 rounded-2xl text-[15px] leading-relaxed shadow-sm ${
            isUser
              ? 'bg-tcm-600 text-white rounded-br-none'
              : 'bg-white border border-tcm-100 text-gray-800 rounded-bl-none'
          }`}
        >
          {message.content}
        </div>
      </div>
    </div>
  );
};