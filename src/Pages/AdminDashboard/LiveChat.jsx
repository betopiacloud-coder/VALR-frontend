import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import { useGetHistoryQuery } from "../../redux/features/baseApi";
import { Send, Phone, Video, Paperclip } from "lucide-react";

const LiveChat = () => {
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [pendingMessages, setPendingMessages] = useState([]);
  const [connectionStatus, setConnectionStatus] = useState("connecting");
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const [currentUser, setCurrentUser] = useState(null);
  const socketRef = useRef(null);
  const { id } = useParams();
  const { data: chatHistory, isLoading, error } = useGetHistoryQuery(id);
  const [messages, setMessages] = useState([]);
  const context = useOutletContext();
  const chatList = context?.chatList || { chats: [] };
  const setChatList = context?.setChatList;
  const token = localStorage.getItem("access_token");

  const navigate = useNavigate();

  // Auto-focus input
  useEffect(() => {
    // console.log(chatList, typeof setChatList,"kkkkkkkkkksdlgjlsdfjalgjsjgfjlsdffjsd");
    const handleFocus = (e) => {
      if (
        document.activeElement.tagName === "INPUT" &&
        inputRef.current !== document.activeElement
      ) {
        return;
      }
    };

    const timer = setTimeout(() => {
      if (inputRef.current && !document.activeElement.closest(".chat-search")) {
        inputRef.current.focus();
      }
    }, 100);

    document.addEventListener("focusin", handleFocus);
    return () => {
      document.removeEventListener("focusin", handleFocus);
      clearTimeout(timer);
    };
  }, []);

  const reconnectAttempts = useRef(0);
  const maxReconnectAttempts = 5;
  const reconnectInterval = 3000;

  // WebSocket connection
  const connectWebSocket = () => {
    if (!token || !id) {
      setConnectionStatus("disconnected");
      return;
    }

    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      return;
    }

    setConnectionStatus("connecting");
    socketRef.current = new WebSocket(
      `wss://backend.valrpro.com/ws/support-chat/${id}/?Authorization=Bearer ${token}`
    );

    socketRef.current.onopen = () => {
      console.log("Message WebSocket connected for chat:", id);
      setConnectionStatus("connected");
      reconnectAttempts.current = 0;
    };

    socketRef.current.onmessage = (event) => {
      try {
        const payload = JSON.parse(event.data);

        if (payload.type === "connection_established") {
          setConnectionStatus("connected");
          return;
        }

        // Handle chat_history type - don't ignore it completely
        if (payload.type === "chat_history") {
          return; // History is handled by API call
        }

        // Handle message_sent - update local message status
        if (payload.type === "message_sent") {
          const sentMsgId = payload.websocket_message_id;
          if (sentMsgId) {
            setMessages((prev) =>
              prev.map((msg) =>
                msg.pending && msg.text === payload.message?.content
                  ? { ...msg, id: sentMsgId, pending: false }
                  : msg
              )
            );
          }
          return;
        }

        // Handle incoming chat messages
        if (payload.type === "chat_message") {
          const incoming = {
            id: payload.websocket_message_id || Date.now() + Math.random(),
            from: payload.sender_type === "admin" ? "admin" : "user",
            text: payload.message?.content || payload.message || "",
            time: payload.timestamp || new Date(),
            senderName: payload.sender_name || payload.sender?.username || "",
          };

          setMessages((prev) => {
            // Check if message already exists by id or exact content+time
            const exists = prev.some(
              (msg) =>
                msg.id === incoming.id ||
                (msg.text === incoming.text &&
                  Math.abs(new Date(msg.time) - new Date(incoming.time)) < 1000)
            );
            if (exists) return prev;
            return [...prev, incoming];
          });
        }
        if (payload.type === "chat_closed") {
          console.log(payload.closed_by, chatList, "before update");

          setChatList((prev) =>
            prev.filter((chat) => chat.websocket_chat_id !== payload.closed_by)
          );
          navigate("/admin/livechat/");
        }
        console.log(
          payload.type,
          "kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkllllllllllllllllllllllllllllllllllllllllll"
        );
      } catch (err) {
        console.warn("Failed to parse WebSocket message:", err);
      }
    };

    socketRef.current.onclose = (event) => {
      setConnectionStatus("disconnected");
      if (reconnectAttempts.current < maxReconnectAttempts) {
        reconnectAttempts.current += 1;
        setTimeout(connectWebSocket, reconnectInterval);
      }
    };

    socketRef.current.onerror = (err) => {
      setConnectionStatus("disconnected");
    };
  };

  useEffect(() => {
    connectWebSocket();
    return () => {
      if (socketRef.current) {
        socketRef.current.close();
        socketRef.current = null;
      }
    };
  }, [id, token]);

  // Handle pending messages
  useEffect(() => {
    if (
      !socketRef.current ||
      socketRef.current.readyState !== WebSocket.OPEN ||
      pendingMessages.length === 0
    )
      return;

    pendingMessages.forEach((msg) => {
      const payload = {
        message: msg.text,
        websocket_chat_id: id,
        sender_type: "admin",
        timestamp: new Date().toISOString(),
      };
      try {
        socketRef.current.send(JSON.stringify(payload));
        setPendingMessages((prev) => prev.filter((m) => m.id !== msg.id));
      } catch (err) {
        console.warn("Failed to resend pending message:", err);
      }
    });
  }, [pendingMessages, id]);

  // Scroll to bottom when messages update
  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages]);

  // Set current user
  useEffect(() => {
    if (chatList?.chats) {
      const chat = chatList.chats.find((c) => c.websocket_chat_id === id);
      setCurrentUser(chat || {});
    }
  }, [chatList, id]);

  // Process API chat history
  useEffect(() => {
    if (!chatHistory || !chatHistory.success) return;
    const msgs = chatHistory.messages || [];

    const mapped = msgs.map((m) => ({
      id: m.websocket_message_id || m.id,
      from: m.sender_type === "user" ? "user" : "admin",
      text: m.content || "",
      time: m.timestamp || new Date(),
      senderName: m.sender_name || "",
    }));

    setMessages(mapped);
  }, [chatHistory]);

  const sendMessage = (text) => {
    if (!text.trim()) return;

    const tempId = `temp-${Date.now()}-${Math.random()}`;
    const msg = {
      id: tempId,
      from: "admin",
      text: text.trim(),
      time: new Date(),
      pending: true,
    };

    const payload = {
      message: text.trim(),
      websocket_chat_id: id,
      sender_type: "admin",
      timestamp: new Date().toISOString(),
    };

    // Add message to UI immediately
    setMessages((prev) => [...prev, msg]);

    const trySend = () => {
      if (
        socketRef.current &&
        socketRef.current.readyState === WebSocket.OPEN
      ) {
        try {
          socketRef.current.send(JSON.stringify(payload));
          // Mark as sent (not pending) after successful send
          setMessages((prev) =>
            prev.map((m) => (m.id === tempId ? { ...m, pending: false } : m))
          );
          return true;
        } catch (err) {
          return false;
        }
      }
      return false;
    };

    const sent = trySend();
    if (!sent) {
      setPendingMessages((prev) => [...prev, msg]);
      connectWebSocket();
    }

    setInput("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSending || !input.trim() || connectionStatus === "disconnected")
      return;

    setIsSending(true);
    sendMessage(input);
    setTimeout(() => setIsSending(false), 300);
  };

  const formatTime = (d) => {
    try {
      return new Date(d).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch (e) {
      return "";
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "connected":
        return "bg-green-500";
      case "connecting":
        return "bg-yellow-500";
      case "disconnected":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="flex flex-col h-full bg-white border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-[#0A3161]/5 to-[#0A3161]/10">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#0A3161] rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-md">
              {currentUser?.user?.username?.[0]?.toUpperCase() || "?"}
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#0A3161]">
                {currentUser?.user?.username || "Live Chat"}
              </h2>
              <p className="text-sm text-gray-600">
                {currentUser?.user?.email ||
                  currentUser?.user?.username ||
                  "Unknown User"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg shadow-sm border border-gray-200">
              <div
                className={`w-2.5 h-2.5 rounded-full ${getStatusStyle(connectionStatus)}`}
              />
              <span className="text-sm font-semibold text-gray-700">
                {connectionStatus.charAt(0).toUpperCase() +
                  connectionStatus.slice(1)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div
        ref={listRef}
        className="flex-1 p-6 space-y-4 overflow-auto bg-gray-50"
      >
        {isLoading ? (
          <div className="text-center text-gray-500">
            Loading chat history...
          </div>
        ) : error ? (
          <div className="text-center text-red-500">
            Error loading chat history: {error.message}
          </div>
        ) : messages.length === 0 ? (
          <div className="text-center text-gray-500">No messages yet</div>
        ) : (
          messages.map((m) => (
            <div
              key={m.id}
              className={`flex ${m.from !== "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[75%] px-4 py-3 rounded-2xl shadow-sm text-sm ${
                  m.from !== "user"
                    ? "bg-[#0A3161] text-white"
                    : "bg-white text-gray-800 border border-gray-200"
                } transition-all duration-200`}
              >
                <div className="whitespace-pre-wrap leading-relaxed">
                  {typeof m.text === "string" ? m.text : JSON.stringify(m.text)}
                  {m.pending && (
                    <span className="ml-2 px-2 py-0.5 bg-yellow-100 text-xs font-semibold text-yellow-700 rounded-full">
                      sending...
                    </span>
                  )}
                </div>
                <div
                  className={`text-xs mt-2 ${
                    m.from !== "user" ? "text-white/70" : "text-gray-500"
                  }`}
                >
                  {formatTime(m.time)}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Input Area */}
      <form
        onSubmit={handleSubmit}
        className="px-6 py-4 border-t border-gray-200 bg-white"
      >
        <div className="flex items-center gap-3 bg-gray-50 rounded-xl border border-gray-200 px-2 py-2">
          <button
            type="button"
            className="p-2 text-gray-500 hover:text-[#0A3161] hover:bg-white rounded-lg transition-all duration-200"
          >
            <Paperclip size={20} />
          </button>
          <input
            ref={inputRef}
            className="flex-1 px-3 py-2 bg-transparent outline-none text-base placeholder-gray-500"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={connectionStatus === "disconnected"}
          />
          <button
            type="submit"
            className={`p-3 rounded-lg transition-all duration-200 ${
              isSending || !input.trim() || connectionStatus === "disconnected"
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-[#0A3161] text-white hover:bg-[#0A3161]/90 shadow-md"
            }`}
            disabled={
              isSending || !input.trim() || connectionStatus === "disconnected"
            }
          >
            {isSending ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Send size={20} />
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default LiveChat;
