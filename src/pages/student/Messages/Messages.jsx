import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import PageHeader from "../../../components/dashboard/PageHeader/PageHeader";
import Card from "../../../components/ui/Card/Card";
import Avatar from "../../../components/ui/Avatar/Avatar";
import Input from "../../../components/ui/Input/Input";
import Button from "../../../components/ui/Button/Button";
import EmptyState from "../../../components/ui/EmptyState/EmptyState";
import { getFileUrl } from "../../../utils/getFileUrl";
import {
  FiSend,
  FiMessageCircle,
  FiSearch,
  FiArrowRight,
  FiUser,
} from "react-icons/fi";
import useAuth from "../../../hooks/useAuth";
import {
  getConversations,
  getConversationById,
  startConversation,
  sendMessage,
} from "../../../services/messageService";
import styles from "./Messages.module.css";

export default function Messages() {
  const { user } = useAuth();
  const location = useLocation();

  const [conversations, setConversations] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [activeConversation, setActiveConversation] = useState(null);
  const [newMessage, setNewMessage] = useState("");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [showChatOnMobile, setShowChatOnMobile] = useState(false);

  useEffect(() => {
    const init = async () => {
      try {
        const data = await getConversations(user.token);
        setConversations(data);

        const participantId = location.state?.participantId;
        if (participantId) {
          const existing = data.find((c) =>
            c.participants.some((p) => p._id === participantId)
          );
          if (existing) {
            setActiveId(existing._id);
          } else {
            const created = await startConversation(participantId, user.token);
            setConversations([created, ...data]);
            setActiveId(created._id);
          }
          setShowChatOnMobile(true);
        } else if (data.length > 0) {
          setActiveId(data[0]._id);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    init();
  }, [user.token, location.state]);

  useEffect(() => {
    if (!activeId) return;
    const loadConversation = async () => {
      try {
        const data = await getConversationById(activeId, user.token);
        setActiveConversation(data);
      } catch (err) {
        setError(err.message);
      }
    };
    loadConversation();
  }, [activeId, user.token]);

  const getOtherParticipant = (conversation) =>
    conversation.participants.find((p) => p._id !== user._id);

  const handleSend = async () => {
    if (!newMessage.trim() || !activeId) return;
    try {
      const updated = await sendMessage(activeId, newMessage, user.token);
      setActiveConversation(updated);
      setNewMessage("");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSelectConversation = (id) => {
    setActiveId(id);
    setShowChatOnMobile(true);
  };

  const filteredConversations = conversations.filter((c) => {
    const other = getOtherParticipant(c);
    return other?.fullName?.toLowerCase().includes(search.toLowerCase());
  });

  if (isLoading) return <p className={styles.loadingMsg}>در حال بارگذاری...</p>;

  const otherOfActive = activeConversation && getOtherParticipant(activeConversation);

  return (
    <div className={styles.messagesPage}>
      <PageHeader title="پیام‌ها" subtitle="ارتباط مستقیم با استاد و دریافت اطلاعیه‌ها" />

      {error && <p className={styles.errorMsg}>{error}</p>}

      {conversations.length === 0 ? (
        <EmptyState
          icon={<FiMessageCircle />}
          title="گفتگویی وجود ندارد"
          description="هنوز هیچ گفتگویی با استاد شروع نکرده‌اید"
        />
      ) : (
        <div className={styles.layout}>
          <Card
            className={`${styles.conversationList} ${
              showChatOnMobile ? styles.hiddenOnMobile : ""
            }`}
          >
            <div className={styles.searchBox}>
              <FiSearch className={styles.searchIcon} />
              <input
                className={styles.searchInput}
                placeholder="جستجوی گفتگو..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className={styles.conversationItems}>
              {filteredConversations.map((c) => {
                const other = getOtherParticipant(c);
                const lastMessage = c.messages?.[c.messages.length - 1];
                return (
                  <button
                    key={c._id}
                    className={`${styles.conversationItem} ${
                      c._id === activeId ? styles.active : ""
                    }`}
                    onClick={() => handleSelectConversation(c._id)}
                  >
                    <Avatar src={getFileUrl(other?.avatarUrl)} name={other?.fullName} size="md" />
                    <div className={styles.conversationInfo}>
                      <span className={styles.studentName}>{other?.fullName}</span>
                      <span className={styles.roleTag}>
                        <FiUser /> استاد
                      </span>
                      {lastMessage && (
                        <span className={styles.lastMessage}>{lastMessage.text}</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </Card>

          <Card
            className={`${styles.chatPanel} ${
              !showChatOnMobile ? styles.hiddenOnMobile : ""
            }`}
          >
            {activeConversation ? (
              <>
                <div className={styles.chatHeader}>
                  <button
                    className={styles.backButton}
                    onClick={() => setShowChatOnMobile(false)}
                  >
                    <FiArrowRight />
                  </button>
                  <Avatar src={getFileUrl(otherOfActive?.avatarUrl)} name={otherOfActive?.fullName} size="md" />
                  <div className={styles.chatHeaderInfo}>
                    <span className={styles.chatHeaderName}>{otherOfActive?.fullName}</span>
                    <span className={styles.chatHeaderRole}>استاد</span>
                  </div>
                </div>

                <div className={styles.chatBody}>
                  {activeConversation.messages.length === 0 ? (
                    <div className={styles.noMessagesYet}>
                      <FiMessageCircle className={styles.noMessagesIcon} />
                      <p>هنوز پیامی رد و بدل نشده — اولین پیام رو بفرست</p>
                    </div>
                  ) : (
                    activeConversation.messages.map((m, i) => {
                      const isSelf = m.sender === user._id || m.sender?._id === user._id;
                      return (
                        <div
                          key={i}
                          className={`${styles.bubbleRow} ${
                            isSelf ? styles.bubbleRowSelf : styles.bubbleRowOther
                          }`}
                        >
                          {!isSelf && <Avatar src={getFileUrl(otherOfActive?.avatarUrl)} name={otherOfActive?.fullName} size="xs" />}
                          <div
                            className={`${styles.bubble} ${
                              isSelf ? styles.bubbleSelf : styles.bubbleOther
                            }`}
                          >
                            <p>{m.text}</p>
                            <span className={styles.bubbleTime}>
                              {new Date(m.sentAt).toLocaleTimeString("fa-IR", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                <div className={styles.chatInput}>
                  <Input
                    placeholder="پیام خود را بنویسید..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  />
                  <Button variant="primary" onClick={handleSend}>
                    <FiSend />
                    ارسال
                  </Button>
                </div>
              </>
            ) : (
              <p className={styles.noConversation}>در حال بارگذاری گفتگو...</p>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}