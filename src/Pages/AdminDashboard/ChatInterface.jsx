import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams, Outlet } from "react-router-dom";
import {
  useApproveChatMutation,
  useGetActiveChatsQuery,
} from "../../redux/features/baseApi";
import {
  Check,
  MessageSquarePlus,
  MessageSquareText,
  Search,
} from "lucide-react";

const ChatInterface = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { data: chatList, refetch: refetchChats } = useGetActiveChatsQuery();
  const [approveChat] = useApproveChatMutation();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedChat, setSelectedChat] = useState(id || null);
  const [chatRequest, setChatRequest] = useState([]);
  const [localChatList, setLocalChatList] = useState([]);
  const socketRef = useRef(null);
  const token = localStorage.getItem("access_token");
  const searchInputRef = useRef(null);

  // Handle search input focus
  useEffect(() => {
    const handleFocus = (e) => {
      if (e.target === searchInputRef.current) {
        e.stopPropagation();
      }
    };

    document.addEventListener("focusin", handleFocus);
    return () => {
      document.removeEventListener("focusin", handleFocus);
    };
  }, []);

  // WebSocket for chat list updates
  useEffect(() => {
    if (!token) return;

    const wsUrl = `wss://backend.valrpro.com/ws/admin/chat-list/?Authorization=Bearer ${token}`;
    socketRef.current = new WebSocket(wsUrl);

    socketRef.current.onopen = () => {
      console.log("Chat list WebSocket connected");
    };

    socketRef.current.onmessage = (event) => {
      try {
        const response = JSON.parse(event.data);
        if (response.type === "active_chats") {
          const chatRequest = response?.chats || [];
          setLocalChatList((prev) => {
            const existingIds = new Set(
              prev.map((chat) => chat.websocket_chat_id)
            );
            const newChats = chatRequest.filter(
              (chat) => !existingIds.has(chat.websocket_chat_id)
            );
            return [...prev, ...newChats];
          });
        }
        if (response.type === "new_chat") {
          setChatRequest((prev) => [...prev, response.chat]);
        }
      } catch (err) {
        console.error("Error parsing WebSocket message:", err);
      }
    };

    socketRef.current.onclose = (event) => {
      console.log("Chat list WebSocket disconnected:", event.reason);
    };

    socketRef.current.onerror = (error) => {
      console.error("Chat list WebSocket error:", error);
    };

    return () => {
      if (socketRef.current) {
        socketRef.current.close();
      }
    };
  }, [token]);

  // Update local chat list from API
  useEffect(() => {
    if (chatList?.chats) {
      setLocalChatList((prev) => {
        const existingIds = new Set(prev.map((chat) => chat.websocket_chat_id));
        const newChats = chatList.chats.filter(
          (chat) => !existingIds.has(chat.websocket_chat_id)
        );
        return [...prev, ...newChats];
      });
    }
  }, [chatList]);

  // Sync selectedChat with URL param id
  useEffect(() => {
    setSelectedChat(id || null);
  }, [id]);

  const filteredConversations = localChatList.filter((conv) => {
    const fullName =
      `${conv?.user?.first_name || ""} ${conv?.user?.last_name || ""}`.toLowerCase();
    return fullName.includes(searchTerm.toLowerCase());
  });

  const handleChatSelect = (chatId) => {
    setSelectedChat(chatId);
    navigate(`/admin/livechat/${chatId}`);

    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      const joinMessage = JSON.stringify({
        action: "join_room",
        room_id: chatId,
      });
      socketRef.current.send(joinMessage);
    }
  };

  const approveChatHandler = async (chatId) => {
    try {
      await approveChat(chatId).unwrap();
      refetchChats();
      setChatRequest((prev) =>
        prev.filter((req) => req.websocket_chat_id !== chatId)
      );
      document.getElementById("pending_request_modal").close();
    } catch (err) {
      console.error("Error approving chat:", err);
    }
  };

  return (
    <div className="flex h-[83vh] bg-white border border-gray-200 shadow-lg">
      {/* Sidebar */}
      <div className="w-80 border-r border-gray-200 bg-white flex flex-col">
        <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-[#0A3161]/5 to-[#0A3161]/10">
          <h2 className="text-2xl font-bold text-[#0A3161]">Messages</h2>
          <div className="mt-6 relative group">
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search conversations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-5 py-3 pl-12 bg-white border-2 border-gray-200 rounded-xl text-sm font-medium shadow-sm transition-all duration-300 focus:outline-none focus:border-[#0A3161] focus:ring-2 focus:ring-[#0A3161]/20 hover:border-[#0A3161]/50"
            />
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400 group-focus-within:text-[#0A3161] transition-colors duration-300" />
          </div>
          {chatRequest?.length > 0 && (
            <div className="mt-6">
              <button
                onClick={() =>
                  document.getElementById("pending_request_modal").showModal()
                }
                className="flex items-center gap-2 px-4 py-2 bg-[#0A3161] text-white font-semibold rounded-lg shadow-md hover:shadow-lg hover:bg-[#0A3161]/90 transition-all duration-300"
              >
                <MessageSquarePlus size={18} />
                <span>Requests: {chatRequest.length}</span>
              </button>
              <dialog id="pending_request_modal" className="modal">
                <div className="modal-box bg-white shadow-2xl border border-gray-200">
                  <h3 className="font-bold text-xl text-[#0A3161]">
                    Pending Requests
                  </h3>
                  <div className="mt-4 space-y-3">
                    {chatRequest?.map((request) => (
                      <div
                        key={request.id}
                        className="p-4 bg-gray-50 rounded-xl border border-gray-200 hover:shadow-md hover:border-[#0A3161]/30 transition-all duration-300"
                      >
                        <div className="flex items-center gap-4">
                          <div className="avatar">
                            <div className="w-12 h-12 rounded-lg ring-2 ring-gray-200">
                              <div className="w-full h-full bg-[#0A3161] rounded-lg flex items-center justify-center text-white font-bold text-lg">
                                {request?.user_name?.[0]?.toUpperCase()}
                              </div>
                            </div>
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-base text-gray-800 capitalize">
                              {request?.user_name}
                            </p>
                            <p className="text-sm text-gray-600 capitalize mt-1">
                              {request?.subject}
                              {console.log(request)}
                            </p>
                          </div>

                          <button
                            onClick={() =>
                              approveChatHandler(request.websocket_chat_id)
                            }
                            className="flex items-center gap-2 bg-[#0A3161] text-white text-sm font-semibold rounded-lg px-4 py-2 shadow-md hover:bg-[#0A3161]/90 transition-all duration-300"
                          >
                            <Check size={16} />
                            Approve
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <form method="dialog" className="modal-backdrop">
                  <button>close</button>
                </form>
              </dialog>
            </div>
          )}
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {filteredConversations?.map((conversation) => (
            <div
              key={conversation.id}
              onClick={() => handleChatSelect(conversation.websocket_chat_id)}
              className={`p-3 flex flex-col gap-3 rounded-xl cursor-pointer transition-all duration-300 border ${
                selectedChat === conversation.websocket_chat_id
                  ? "bg-[#0A3161]/10 border-[#0A3161]/30 shadow-sm"
                  : "border-transparent hover:bg-gray-50 hover:border-gray-200"
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="relative flex-shrink-0">
                  <div className="w-10 h-10 bg-[#0A3161] rounded-lg flex items-center justify-center text-white font-bold text-base">
                    {conversation?.user?.username[0]?.toUpperCase()}
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wide truncate">
                    {conversation?.subject}
                  </p>
                  <h3 className="font-bold text-sm text-[#0A3161] truncate mt-1">
                    {conversation?.user?.username}
                  </h3>
                  <p className="text-sm text-gray-600 truncate mt-1">
                    {conversation.lastMessage}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex-1 flex flex-col bg-white">
        {id ? (
          <Outlet
            context={{
              chatList: { chats: localChatList },
              setChatList: setLocalChatList,
            }}
          />
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center p-12">
              <div className="w-24 h-24 mx-auto mb-6 bg-[#0A3161]/10 rounded-2xl flex items-center justify-center">
                <MessageSquareText size={40} className="text-[#0A3161]" />
              </div>
              <h3 className="text-2xl font-bold text-[#0A3161] mb-2">
                Select a conversation
              </h3>
              <p className="text-base text-gray-600">
                Choose a chat from the sidebar to start messaging
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatInterface;
