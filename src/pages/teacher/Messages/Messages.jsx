import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import PageHeader from "../../../components/dashboard/PageHeader/PageHeader";
import Card from "../../../components/ui/Card/Card";
import Avatar from "../../../components/ui/Avatar/Avatar";
import Input from "../../../components/ui/Input/Input";
import Button from "../../../components/ui/Button/Button";
import Modal from "../../../components/ui/Modal/Modal";
import EmptyState from "../../../components/ui/EmptyState/EmptyState";
import {
  FiSend,
  FiPlus,
  FiSearch,
  FiMessageCircle,
  FiUsers,
} from "react-icons/fi";
import useAuth from "../../../hooks/useAuth";
import {
  getConversations,
  getConversationById,
  startConversation,
  sendMessage,
} from "../../../services/messageService";
import { getMyStudents } from "../../../services/userService";
import styles from "./Messages.module.css";

export default function Messages() {
  const { user } = useAuth();
  const location = useLocation();

  const [conversations, setConversations] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [activeConversation, setActiveConversation] = useState(null);
  const [newMessage, setNewMessage] = useState("");
  const [conversationSearch, setConversationSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [isNewChatOpen, setIsNewChatOpen] = useState(false);
  const [myStudents, setMyStudents] = useState([]);
  const [studentSearch, setStudentSearch] = useState("");
  const [isStudentsLoading, setIsStudentsLoading] = useState(false);

  const init = async (participantIdOverride) => {
    try {
      const data = await getConversations(user.token);
      setConversations(data);

      const participantId =
        participantIdOverride || location.state?.participantId;
      if (participantId) {
        const existing = data.find((c) =>
          c.participants.some((p) => p._id === participantId),
        );
        if (existing) {
          setActiveId(existing._id);
        } else {
          const created = await startConversation(participantId, user.token);
          setConversations([created, ...data]);
          setActiveId(created._id);
        }
      } else if (data.length > 0 && !activeId) {
        setActiveId(data[0]._id);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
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
      setConversations((prev) =>
        prev.map((c) =>
          c._id === activeId ? { ...c, updatedAt: new Date() } : c,
        ),
      );
    } catch (err) {
      setError(err.message);
    }
  };

  const openNewChat = async () => {
    setIsNewChatOpen(true);
    setIsStudentsLoading(true);
    try {
      const data = await getMyStudents(user.token);
      setMyStudents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsStudentsLoading(false);
    }
  };

  const handleStartChat = async (studentId) => {
    setIsNewChatOpen(false);
    setStudentSearch("");
    await init(studentId);
  };

  const filteredConversations = conversations.filter((c) => {
    const other = getOtherParticipant(c);
    return other?.fullName
      ?.toLowerCase()
      .includes(conversationSearch.toLowerCase());
  });

  const studentsAlreadyChatting = new Set(
    conversations.map((c) => getOtherParticipant(c)?._id),
  );

  const filteredStudents = myStudents.filter((s) =>
    s.fullName.toLowerCase().includes(studentSearch.toLowerCase()),
  );

  if (isLoading) return <p className={styles.loadingMsg}>در حال بارگذاری...</p>;

  return (
    <div className={styles.messagesPage}>
      <PageHeader
        title="پیام‌ها"
        subtitle="گفتگو با دانشجویان شما"
        actionLabel="گفتگوی جدید"
        onAction={openNewChat}
      />

      {error && <p className={styles.errorMsg}>{error}</p>}

      {conversations.length === 0 ? (
        <EmptyState
          icon={<FiMessageCircle />}
          title="گفتگویی وجود ندارد"
          description="با دکمه‌ی «گفتگوی جدید» با یکی از دانشجویانتان شروع به گفتگو کنید"
        />
      ) : (
        <div className={styles.layout}>
          <Card className={styles.conversationList}>
            <div className={styles.searchBox}>
              <FiSearch className={styles.searchIcon} />
              <input
                className={styles.searchInput}
                placeholder="جستجوی گفتگو..."
                value={conversationSearch}
                onChange={(e) => setConversationSearch(e.target.value)}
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
                    onClick={() => setActiveId(c._id)}
                  >
                    <Avatar
                      src={other?.avatarUrl}
                      name={other?.fullName}
                      size="sm"
                    />
                    <div className={styles.conversationInfo}>
                      <span className={styles.studentName}>
                        {other?.fullName}
                      </span>
                      {lastMessage && (
                        <span className={styles.lastMessage}>
                          {lastMessage.text}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </Card>

          <Card className={styles.chatPanel}>
            {activeConversation ? (
              <>
                <div className={styles.chatHeader}>
                  <Avatar
                    src={getOtherParticipant(activeConversation)?.avatarUrl}
                    name={getOtherParticipant(activeConversation)?.fullName}
                    size="sm"
                  />
                  <div className={styles.chatHeaderInfo}>
                    <span className={styles.chatHeaderName}>
                      {getOtherParticipant(activeConversation)?.fullName}
                    </span>
                    <span className={styles.chatHeaderRole}>دانشجو</span>
                  </div>
                </div>

                <div className={styles.chatBody}>
                  {activeConversation.messages.length === 0 ? (
                    <div className={styles.noMessagesYet}>
                      <FiMessageCircle className={styles.noMessagesIcon} />
                      <p>هنوز پیامی رد و بدل نشده — اولین پیام رو بفرست</p>
                    </div>
                  ) : (
                    activeConversation.messages.map((m, i) => (
                      <div
                        key={i}
                        className={`${styles.bubble} ${
                          m.sender === user._id || m.sender?._id === user._id
                            ? styles.bubbleSelf
                            : styles.bubbleOther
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
                    ))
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

      {/* Modal گفتگوی جدید */}
      <Modal
        isOpen={isNewChatOpen}
        onClose={() => setIsNewChatOpen(false)}
        title="شروع گفتگوی جدید"
      >
        <div className={styles.newChatSearchRow}>
          <FiSearch className={styles.archiveSearchIcon} />
          <input
            className={styles.archiveSearchInput}
            placeholder="جستجوی دانشجو..."
            value={studentSearch}
            onChange={(e) => setStudentSearch(e.target.value)}
          />
        </div>

        {isStudentsLoading ? (
          <p className={styles.loadingMsg}>در حال بارگذاری دانشجویان...</p>
        ) : filteredStudents.length === 0 ? (
          <EmptyState
            icon={<FiUsers />}
            title="دانشجویی یافت نشد"
            description="هنوز دانشجویی در دوره‌های شما ثبت‌نام نکرده است"
          />
        ) : (
          <div className={styles.studentPickList}>
            {filteredStudents.map((s) => (
              <button
                key={s._id}
                className={styles.studentPickItem}
                onClick={() => handleStartChat(s._id)}
              >
                <Avatar src={s.avatarUrl} name={s.fullName} size="sm" />
                <div className={styles.studentPickInfo}>
                  <span className={styles.studentName}>{s.fullName}</span>
                  <span className={styles.studentEmail}>{s.email}</span>
                </div>
                {studentsAlreadyChatting.has(s._id) ? (
                  <span className={styles.alreadyChatting}>گفتگو دارید</span>
                ) : (
                  <FiPlus className={styles.plusIcon} />
                )}
              </button>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
}
