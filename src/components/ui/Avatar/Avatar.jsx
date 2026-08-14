import styles from "./Avatar.module.css";

const colors = ["#4f46e5", "#6514f1", "#0891b2", "#16a34a", "#ea580c", "#db2777"];

const BACKEND_URL =
  import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:5000";

const getInitials = (name) => {
  if (!name) return "?";
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0][0]?.toUpperCase() || "?";
  return (parts[0][0] + parts[1][0]).toUpperCase();
};

const getColor = (name) => {
  if (!name) return colors[0];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
};

const resolveSrc = (src) => {
  if (!src) return null;
  if (src.startsWith("http")) return src;
  return `${BACKEND_URL}${src}`;
};

const Avatar = ({ src, name, alt, size = "md" }) => {
  const resolvedSrc = resolveSrc(src);

  if (resolvedSrc) {
    return (
      <div className={`${styles.avatar} ${styles[size]}`}>
        <img src={resolvedSrc} alt={alt || name || "Avatar"} />
      </div>
    );
  }

  return (
    <div
      className={`${styles.avatar} ${styles[size]} ${styles.initials}`}
      style={{ background: getColor(name) }}
      title={name}
    >
      {getInitials(name)}
    </div>
  );
};

export default Avatar;