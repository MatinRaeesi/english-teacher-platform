import { useEffect, useState } from "react";
import styles from "./Files.module.css";

import PageHeader from "../../../components/dashboard/PageHeader/PageHeader";
import FileCard from "../../../components/dashboard/FileCard/FileCard";
import EmptyState from "../../../components/ui/EmptyState/EmptyState";

import { FiMusic, FiVideo, FiImage, FiFileText, FiFile, FiUser, FiUsers } from "react-icons/fi";

import useAuth from "../../../hooks/useAuth";
import { getFiles, downloadFile } from "../../../services/fileService";

const categories = [
  { key: "audio", label: "آهنگ‌ها و صوتی", icon: <FiMusic />, color: "#db2777" },
  { key: "video", label: "ویدیوها", icon: <FiVideo />, color: "#0891b2" },
  { key: "document", label: "اسناد", icon: <FiFileText />, color: "#4f46e5" },
  { key: "text", label: "متن‌ها", icon: <FiFile />, color: "#16a34a" },
  { key: "image", label: "تصاویر", icon: <FiImage />, color: "#ea580c" },
  { key: "other", label: "سایر", icon: <FiFile />, color: "#64748b" },
];

const Files = () => {
  const { user } = useAuth();
  const [files, setFiles] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadFiles = async () => {
      try {
        const data = await getFiles(user.token);
        setFiles(data);
        const firstNonEmpty = categories.find(
          (cat) => data.some((f) => f.category === cat.key)
        );
        setActiveCategory(firstNonEmpty?.key || "document");
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    loadFiles();
  }, [user.token]);

  const handleDownload = async (file) => {
    try {
      await downloadFile(file._id, user.token, file.name);
    } catch (err) {
      setError(err.message);
    }
  };

  if (isLoading) return <p className={styles.loadingMsg}>در حال بارگذاری...</p>;

  const filesByCategory = categories.reduce((acc, cat) => {
    acc[cat.key] = files.filter((f) => f.category === cat.key);
    return acc;
  }, {});

  const activeFiles = filesByCategory[activeCategory] || [];
  const activeCategoryMeta = categories.find((c) => c.key === activeCategory);

  return (
    <section className={styles.files}>
      <PageHeader
        title="فایل‌های آموزشی"
        subtitle="تمام فایل‌های دوره را مشاهده و دانلود کنید."
      />

      {error && <p className={styles.errorMsg}>{error}</p>}

      {files.length === 0 ? (
        <EmptyState
          title="فایلی یافت نشد"
          description="هنوز فایلی برای دوره‌های شما بارگذاری نشده است"
        />
      ) : (
        <>
          <div className={styles.categoryTabs}>
            {categories.map((cat) => {
              const count = filesByCategory[cat.key]?.length || 0;
              return (
                <button
                  key={cat.key}
                  className={`${styles.categoryTab} ${
                    activeCategory === cat.key ? styles.categoryTabActive : ""
                  }`}
                  style={
                    activeCategory === cat.key
                      ? { background: cat.color, borderColor: cat.color }
                      : { color: cat.color, borderColor: cat.color }
                  }
                  onClick={() => setActiveCategory(cat.key)}
                >
                  {cat.icon}
                  {cat.label}
                  <span className={styles.categoryCount}>{count}</span>
                </button>
              );
            })}
          </div>

          {activeFiles.length === 0 ? (
            <EmptyState
              icon={activeCategoryMeta?.icon}
              title="فایلی در این دسته نیست"
              description="فایل‌های این دسته بعداً اینجا نمایش داده می‌شوند"
            />
          ) : (
            <div className={styles.grid}>
              {activeFiles.map((file) => (
                <div key={file._id} className={styles.fileWrapper}>
                  <FileCard file={file} onDownload={handleDownload} />
                  <div className={styles.fileMeta}>
                    {file.course && (
                      <span className={styles.courseTag}>{file.course.title}</span>
                    )}
                    {file.assignedTo ? (
                      <span className={styles.targetTag}>
                        <FiUser /> مخصوص شما
                      </span>
                    ) : (
                      <span className={styles.targetTagGeneral}>
                        <FiUsers /> عمومی دوره
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default Files;