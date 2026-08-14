import { useEffect, useState } from "react";
import PageHeader from "../../../components/dashboard/PageHeader/PageHeader";
import FileCard from "../../../components/dashboard/FileCard/FileCard";
import EmptyState from "../../../components/ui/EmptyState/EmptyState";
import Button from "../../../components/ui/Button/Button";
import Modal from "../../../components/ui/Modal/Modal";
import Select from "../../../components/ui/Select/Select";
import {
  FiMusic,
  FiVideo,
  FiImage,
  FiFileText,
  FiFile,
  FiUser,
  FiUsers,
} from "react-icons/fi";
import useAuth from "../../../hooks/useAuth";
import { uploadFile, getFiles, deleteFile } from "../../../services/fileService";
import { getCourses } from "../../../services/courseService";
import styles from "./Uploads.module.css";

const categories = [
  { key: "audio", label: "آهنگ‌ها و صوتی", icon: <FiMusic /> },
  { key: "video", label: "ویدیوها", icon: <FiVideo /> },
  { key: "document", label: "اسناد", icon: <FiFileText /> },
  { key: "text", label: "متن‌ها", icon: <FiFile /> },
  { key: "image", label: "تصاویر", icon: <FiImage /> },
  { key: "other", label: "سایر", icon: <FiFile /> },
];

export default function Uploads() {
  const { user } = useAuth();
  const [files, setFiles] = useState([]);
  const [courses, setCourses] = useState([]);
  const [activeCategory, setActiveCategory] = useState("audio");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadCourse, setUploadCourse] = useState("");
  const [assignTarget, setAssignTarget] = useState("all");
  const [assignedTo, setAssignedTo] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const [filesData, coursesData] = await Promise.all([
        getFiles(user.token),
        getCourses(user.token),
      ]);
      setFiles(filesData);
      setCourses(coursesData);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user.token]);

  const selectedCourse = courses.find((c) => c._id === uploadCourse);

  const filesByCategory = categories.reduce((acc, cat) => {
    acc[cat.key] = files.filter((f) => f.category === cat.key);
    return acc;
  }, {});

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) setSelectedFile(file);
  };

  const resetModal = () => {
    setSelectedFile(null);
    setUploadCourse("");
    setAssignTarget("all");
    setAssignedTo("");
    setIsModalOpen(false);
  };

  const handleConfirmUpload = async () => {
    if (!selectedFile) return;
    setIsUploading(true);
    setError("");
    try {
      const uploaded = await uploadFile(selectedFile, user.token, {
        course: uploadCourse || undefined,
        assignedTo: assignTarget === "specific" ? assignedTo : undefined,
      });
      setFiles([uploaded, ...files]);
      resetModal();
      setActiveCategory(uploaded.category);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteFile(id, user.token);
      setFiles(files.filter((f) => f._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  if (isLoading) return <p className={styles.loadingMsg}>در حال بارگذاری...</p>;

  const activeFiles = filesByCategory[activeCategory] || [];

  return (
    <div className={styles.uploadsPage}>
      <PageHeader
        title="فایل‌های آموزشی"
        subtitle="مدیریت فایل‌هایی که برای دانشجویان آپلود کرده‌اید"
        actionLabel="آپلود فایل جدید"
        onAction={() => setIsModalOpen(true)}
      />

      {error && <p className={styles.errorMsg}>{error}</p>}

      <div className={styles.categoryTabs}>
        {categories.map((cat) => (
          <button
            key={cat.key}
            className={`${styles.categoryTab} ${
              activeCategory === cat.key ? styles.categoryTabActive : ""
            }`}
            onClick={() => setActiveCategory(cat.key)}
          >
            {cat.icon}
            {cat.label}
            <span className={styles.categoryCount}>{filesByCategory[cat.key]?.length || 0}</span>
          </button>
        ))}
      </div>

      {activeFiles.length === 0 ? (
        <EmptyState
          icon={categories.find((c) => c.key === activeCategory)?.icon}
          title="فایلی در این دسته نیست"
          description="از دکمه‌ی «آپلود فایل جدید» برای افزودن فایل استفاده کنید"
        />
      ) : (
        <div className={styles.filesGrid}>
          {activeFiles.map((file) => (
            <div key={file._id} className={styles.fileWrapper}>
              <FileCard file={file} onDelete={() => handleDelete(file._id)} />
              <div className={styles.fileMeta}>
                {file.course && <span className={styles.courseTag}>{file.course.title}</span>}
                {file.assignedTo ? (
                  <span className={styles.targetTag}>
                    <FiUser /> {file.assignedTo.fullName}
                  </span>
                ) : file.course ? (
                  <span className={styles.targetTag}>
                    <FiUsers /> همه دانشجویان دوره
                  </span>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={resetModal} title="آپلود فایل جدید">
        <div className={styles.modalContent}>
          <input type="file" onChange={handleFileSelect} className={styles.fileInput} />

          <div className={styles.field}>
            <label>دوره (اختیاری)</label>
            <Select
              value={uploadCourse}
              onChange={(e) => {
                setUploadCourse(e.target.value);
                setAssignTarget("all");
                setAssignedTo("");
              }}
              options={[
                { value: "", label: "بدون دوره خاص" },
                ...courses.map((c) => ({ value: c._id, label: c.title })),
              ]}
            />
          </div>

          {uploadCourse && (
            <div className={styles.field}>
              <label>مخاطب فایل</label>
              <div className={styles.targetToggle}>
                <button
                  type="button"
                  className={assignTarget === "all" ? styles.targetActive : ""}
                  onClick={() => {
                    setAssignTarget("all");
                    setAssignedTo("");
                  }}
                >
                  <FiUsers />
                  همه دانشجویان دوره
                </button>
                <button
                  type="button"
                  className={assignTarget === "specific" ? styles.targetActive : ""}
                  onClick={() => setAssignTarget("specific")}
                >
                  <FiUser />
                  دانشجوی خاص
                </button>
              </div>
            </div>
          )}

          {uploadCourse && assignTarget === "specific" && (
            <div className={styles.field}>
              <label>انتخاب دانشجو</label>
              <Select
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                options={[
                  { value: "", label: "انتخاب دانشجو" },
                  ...(selectedCourse?.students || []).map((s) => ({
                    value: s._id,
                    label: s.fullName,
                  })),
                ]}
              />
            </div>
          )}

          {error && <p className={styles.errorMsg}>{error}</p>}

          <div className={styles.modalActions}>
            <Button variant="secondary" onClick={resetModal}>
              انصراف
            </Button>
            <Button variant="primary" onClick={handleConfirmUpload} disabled={isUploading}>
              {isUploading ? "در حال آپلود..." : "تایید آپلود"}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}