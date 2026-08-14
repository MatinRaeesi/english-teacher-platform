import { useEffect, useState } from "react";
import PageHeader from "../../../components/dashboard/PageHeader/PageHeader";
import FileCard from "../../../components/dashboard/FileCard/FileCard";
import Card from "../../../components/ui/Card/Card";
import Input from "../../../components/ui/Input/Input";
import Select from "../../../components/ui/Select/Select";
import EmptyState from "../../../components/ui/EmptyState/EmptyState";
import styles from "./Files.module.css";

import {
  FiSearch,
  FiFilter,
  FiFolder,
  FiImage,
  FiVideo,
  FiMusic,
  FiFileText,
  FiFile,
} from "react-icons/fi";

import useAuth from "../../../hooks/useAuth";
import { getFiles, downloadFile, deleteFile } from "../../../services/fileService";

const typeOptions = [
  { value: "all", label: "همه انواع فایل" },
  { value: "image", label: "تصویر" },
  { value: "video", label: "ویدیو" },
  { value: "audio", label: "صوتی" },
  { value: "document", label: "سند" },
  { value: "other", label: "سایر" },
];

const categorize = (file) => {
  const type = (file.type || "").toLowerCase();
  const ext = (file.name || "").split(".").pop()?.toLowerCase() || "";

  if (type.includes("image") || ["jpg", "jpeg", "png", "gif", "webp", "svg"].includes(ext))
    return "image";
  if (type.includes("video") || ["mp4", "mov", "avi", "mkv", "webm"].includes(ext))
    return "video";
  if (type.includes("audio") || ["mp3", "wav", "ogg", "m4a"].includes(ext))
    return "audio";
  if (
    type.includes("pdf") ||
    type.includes("document") ||
    type.includes("word") ||
    ["pdf", "doc", "docx"].includes(ext)
  )
    return "document";
  return "other";
};

const categoryInfo = {
  image: { label: "تصاویر", icon: <FiImage />, color: "green" },
  video: { label: "ویدیوها", icon: <FiVideo />, color: "red" },
  audio: { label: "فایل‌های صوتی", icon: <FiMusic />, color: "orange" },
  document: { label: "اسناد", icon: <FiFileText />, color: "blue" },
  other: { label: "سایر فایل‌ها", icon: <FiFile />, color: "gray" },
};

export default function Files() {
  const { user } = useAuth();
  const [files, setFiles] = useState([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadFiles = async () => {
    try {
      const data = await getFiles(user.token);
      setFiles(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadFiles();
  }, [user.token]);

  const filtered = files.filter((f) => {
    const category = categorize(f);
    const matchesSearch = f.name.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === "all" || category === typeFilter;
    return matchesSearch && matchesType;
  });

  const grouped = filtered.reduce((acc, file) => {
    const category = categorize(file);
    if (!acc[category]) acc[category] = [];
    acc[category].push(file);
    return acc;
  }, {});

  const handleDownload = async (file) => {
    try {
      await downloadFile(file._id, user.token, file.name);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (file) => {
    if (!window.confirm(`آیا از حذف «${file.name}» مطمئن هستید؟`)) return;
    try {
      await deleteFile(file._id, user.token);
      setFiles((prev) => prev.filter((f) => f._id !== file._id));
    } catch (err) {
      setError(err.message);
    }
  };

  if (isLoading) {
    return (
      <div className={styles.loadingBox}>
        <span className={styles.spinner} />
        در حال بارگذاری...
      </div>
    );
  }

  const categoryOrder = ["image", "video", "audio", "document", "other"];

  return (
    <div className={styles.filesPage}>
      <PageHeader
        title="فایل‌های پلتفرم"
        subtitle="مشاهده تمام فایل‌های آپلودشده توسط اساتید و ادمین"
      />

      {error && <p className={styles.errorMsg}>{error}</p>}

      <Card className={styles.filtersCard}>
        <div className={styles.searchWrap}>
          <FiSearch className={styles.searchIcon} />
          <Input
            placeholder="جستجو بر اساس نام فایل..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className={styles.selectWrap}>
          <FiFilter className={styles.filterIcon} />
          <Select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            options={typeOptions}
          />
        </div>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<FiFolder />}
          title="فایلی یافت نشد"
          description="فیلترها یا عبارت جستجو را تغییر دهید"
        />
      ) : (
        <div className={styles.sections}>
          {categoryOrder
            .filter((cat) => grouped[cat]?.length > 0)
            .map((cat) => {
              const info = categoryInfo[cat];
              return (
                <section key={cat} className={styles.section}>
                  <div className={styles.sectionHeader}>
                    <span className={`${styles.sectionIcon} ${styles[info.color]}`}>
                      {info.icon}
                    </span>
                    <h3 className={styles.sectionTitle}>{info.label}</h3>
                    <span className={styles.sectionCount}>{grouped[cat].length}</span>
                  </div>

                  <div className={styles.filesGrid}>
                    {grouped[cat].map((file) => (
                      <FileCard
                        key={file._id}
                        file={file}
                        onDownload={handleDownload}
                        onDelete={handleDelete}
                      />
                    ))}
                  </div>
                </section>
              );
            })}
        </div>
      )}
    </div>
  );
}