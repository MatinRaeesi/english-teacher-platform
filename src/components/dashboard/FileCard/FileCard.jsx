import styles from "./FileCard.module.css";
import {
  FiDownload,
  FiTrash2,
  FiFileText,
  FiImage,
  FiVideo,
  FiMusic,
  FiFile,
} from "react-icons/fi";

const getFileVisual = (file) => {
  const type = (file.type || "").toLowerCase();
  const ext = (file.name || "").split(".").pop()?.toLowerCase() || "";

  const isImage = type.includes("image") || ["jpg", "jpeg", "png", "gif", "webp", "svg"].includes(ext);
  const isVideo = type.includes("video") || ["mp4", "mov", "avi", "mkv", "webm"].includes(ext);
  const isAudio = type.includes("audio") || ["mp3", "wav", "ogg", "m4a"].includes(ext);
  const isDoc =
    type.includes("document") ||
    type.includes("word") ||
    ["doc", "docx"].includes(ext);
  const isPdf = type.includes("pdf") || ext === "pdf";

  if (isImage) return { icon: <FiImage />, className: styles.image };
  if (isVideo) return { icon: <FiVideo />, className: styles.video };
  if (isAudio) return { icon: <FiMusic />, className: styles.audio };
  if (isDoc) return { icon: <FiFileText />, className: styles.doc };
  if (isPdf) return { icon: <FiFileText />, className: styles.pdf };
  return { icon: <FiFile />, className: styles.default };
};

const FileCard = ({ file, onDownload, onDelete }) => {
  const { icon, className } = getFileVisual(file);

  return (
    <div className={styles.card}>
      <div className={`${styles.icon} ${className}`}>{icon}</div>

      <div className={styles.content}>
        <h3 className={styles.name}>{file.name}</h3>
        <div className={styles.meta}>
          <span className={styles.type}>{file.type}</span>
          <span className={styles.dot} />
          <span className={styles.size}>{file.size}</span>
        </div>
      </div>

      <div className={styles.actions}>
        <button className={styles.button} onClick={() => onDownload(file)} title="دانلود">
          <FiDownload />
        </button>
        {onDelete && (
          <button className={styles.deleteButton} onClick={() => onDelete(file)} title="حذف">
            <FiTrash2 />
          </button>
        )}
      </div>
    </div>
  );
};

export default FileCard;