import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const ChatIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    <circle cx="12" cy="12" r="1" />
    <circle cx="16" cy="12" r="1" />
    <circle cx="8" cy="12" r="1" />
  </svg>
);

const ChatBubble = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Chat Iframe */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", bounce: 0.3 }}
            className="fixed bottom-0 right-0 md:bottom-20 md:right-4 bg-white rounded-lg shadow-2xl w-full md:w-[400px] h-[90vh] md:h-[650px] overflow-hidden"
          >
            <div className="flex justify-between items-center p-3 bg-black text-white">
              <h3 className="font-semibold">Customer Support</h3>
              <motion.button 
                onClick={() => setIsOpen(false)}
                className="hover:bg-gray-800 p-1 rounded"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X size={20} />
              </motion.button>
            </div>
            <div className="relative w-full h-[calc(100%-48px)] overflow-hidden">
              <iframe
                src="https://www.chatbase.co/chatbot-iframe/BLZTVJUp4pjUqvw8xdaqF"
                width="100%"
                style={{ 
                  height: 'calc(100% + 20px)',
                  border: 'none',
                  marginBottom: '-20px',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  overflow: 'hidden'
                }}
                title="Customer Support Chat"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.3,
          ease: "easeOut"
        }}
      >
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-black hover:bg-gray-800 text-white rounded-full p-4 shadow-lg relative group"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          animate={{
            boxShadow: isOpen 
              ? "0px 0px 0px rgba(0,0,0,0.1)" 
              : ["0px 4px 16px rgba(0,0,0,0.1)", "0px 8px 24px rgba(0,0,0,0.2)", "0px 4px 16px rgba(0,0,0,0.1)"],
          }}
          transition={{
            boxShadow: {
              repeat: Infinity,
              duration: 2,
              ease: "easeInOut",
            }
          }}
        >
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              repeat: Infinity,
              repeatType: "reverse",
              duration: 1.5,
              ease: "easeInOut",
            }}
          >
            <ChatIcon />
          </motion.div>
          <motion.div
            className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
              ease: "easeInOut",
            }}
          />
        </motion.button>
      </motion.div>
    </div>
  );
};

export default ChatBubble; 
