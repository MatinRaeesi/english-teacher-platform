
import { useEffect, useRef, useState } from "react";
import {
  FiUpload,
  FiMusic,
  FiTrash2,
  FiEdit2,
  FiRefreshCw,
} from "react-icons/fi";

import resourceService from "../../../services/resourceService";
import styles from "./AudioManager.module.css";

const BACKEND_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/api\/?$/, "");

const getAudioUrl = (url) => {
  if (!url) return "";
  if (/^https?:\/\//i.test(url)) return url;
  return `${BACKEND_URL}${url.startsWith("/") ? "" : "/"}${url}`;
};

const AudioManager = ({ resource, token, onChanged }) => {
  const inputRef = useRef(null);
  const replaceInputRef = useRef(null);

  const [audioFiles, setAudioFiles] = useState(
    resource?.audioFiles || []
  );
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [replacingId, setReplacingId] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setAudioFiles(resource?.audioFiles || []);
  }, [resource?._id, resource?.audioFiles]);

  const syncFiles = async (response) => {
    if (Array.isArray(response?.audioFiles)) {
      setAudioFiles(response.audioFiles);
      await onChanged?.(response.audioFiles);
      return;
    }

    await onChanged?.();
  };

  const handleSelect = (event) => {
    setSelectedFiles(Array.from(event.target.files || []));
    setError("");
  };

  const handleUpload = async () => {
    if (!selectedFiles.length || uploading) return;

    setUploading(true);
    setError("");

    try {
      const response = await resourceService.uploadAudioFiles(
        resource._id,
        selectedFiles,
        token
      );

      await syncFiles(response);

      setSelectedFiles([]);
      if (inputRef.current) inputRef.current.value = "";
    } catch (err) {
      setError(
        err.response?.data?.message || "آپلود فایل‌ها ناموفق بود"
      );
    } finally {
      setUploading(false);
    }
  };

  const handleRename = async (audio) => {
    const title = window.prompt("عنوان جدید فایل:", audio.title);

    if (title === null || !title.trim()) return;

    setBusyId(audio._id);
    setError("");

    try {
      const response = await resourceService.updateAudioTitle(
        resource._id,
        audio._id,
        title.trim(),
        token
      );

      await syncFiles(response);
    } catch (err) {
      setError(
        err.response?.data?.message || "تغییر عنوان ناموفق بود"
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (audio) => {
    if (!window.confirm(`فایل «${audio.title}» حذف شود؟`)) return;

    setBusyId(audio._id);
    setError("");

    try {
      const response = await resourceService.deleteAudioFile(
        resource._id,
        audio._id,
        token
      );

      await syncFiles(response);
    } catch (err) {
      setError(
        err.response?.data?.message || "حذف فایل ناموفق بود"
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleReplaceSelect = async (event) => {
    const file = event.target.files?.[0];
    const oldAudioId = replacingId;

    event.target.value = "";
    setReplacingId(null);

    if (!file || !oldAudioId) return;

    setBusyId(oldAudioId);
    setError("");

    try {
      const response = await resourceService.replaceAudioFile(
        resource._id,
        oldAudioId,
        file,
        token
      );

      await syncFiles(response);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "جایگزینی فایل ناموفق بود"
      );
    } finally {
      setBusyId(null);
    }
  };

  return (
    <section className={styles.audioManager} dir="rtl">
      <div className={styles.header}>
        <div className={styles.headingIcon}>
          <FiMusic />
        </div>

        <div className={styles.headerText}>
          <h3>فایل‌های صوتی منبع</h3>
          <p>مدیریت، پخش و جایگزینی فایل‌های شنیداری</p>
        </div>

        <span className={styles.totalCount}>
          {audioFiles.length} فایل
        </span>
      </div>

      <div className={styles.uploadBox}>
        <input
          ref={inputRef}
          type="file"
          accept="audio/*,.mp3,.wav,.m4a,.aac,.ogg,.flac,.webm,.mp4"
          multiple
          onChange={handleSelect}
          className={styles.hiddenInput}
        />

        <FiUpload className={styles.uploadIcon} />

        <strong>افزودن فایل صوتی</strong>
        <span>امکان انتخاب چند فایل به‌صورت هم‌زمان وجود دارد.</span>

        <button
          type="button"
          className={styles.chooseButton}
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
        >
          انتخاب فایل
        </button>

        {selectedFiles.length > 0 && (
          <>
            <div className={styles.selectedInfo}>
              {selectedFiles.length} فایل انتخاب شده
            </div>

            <button
              type="button"
              className={styles.uploadButton}
              onClick={handleUpload}
              disabled={uploading}
            >
              {uploading ? "در حال آپلود..." : "آپلود فایل‌ها"}
            </button>
          </>
        )}
      </div>

      <input
        ref={replaceInputRef}
        type="file"
        accept="audio/*,.mp3,.wav,.m4a,.aac,.ogg,.flac,.webm,.mp4"
        className={styles.hiddenInput}
        onChange={handleReplaceSelect}
      />

      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.audioList}>
        <div className={styles.listHeader}>
          <strong>فایل‌های آپلودشده</strong>
          <span>{audioFiles.length} فایل</span>
        </div>

        {audioFiles.length === 0 ? (
          <div className={styles.empty}>
            هنوز فایل صوتی برای این منبع ثبت نشده است.
          </div>
        ) : (
          audioFiles.map((audio) => (
            <div className={styles.audioItem} key={audio._id}>
              <div className={styles.audioInfo}>
                <div className={styles.fileIcon}>
                  <FiMusic />
                </div>

                <div className={styles.fileText}>
                  <strong>{audio.title || "فایل صوتی بدون عنوان"}</strong>
                  <span>
                    {audio.size
                      ? `${(audio.size / (1024 * 1024)).toFixed(2)} مگابایت`
                      : "فایل صوتی"}
                  </span>
                </div>
              </div>

              <audio
                key={`${audio._id}-${audio.filename}`}
                className={styles.audioPlayer}
                controls
                preload="none"
                src={getAudioUrl(audio.url)}
              />

              <div className={styles.actions}>
                <button
                  type="button"
                  title="تغییر عنوان"
                  disabled={busyId === audio._id}
                  onClick={() => handleRename(audio)}
                >
                  <FiEdit2 />
                </button>

                <button
                  type="button"
                  title="جایگزینی فایل"
                  disabled={busyId === audio._id}
                  onClick={() => {
                    setReplacingId(audio._id);
                    replaceInputRef.current?.click();
                  }}
                >
                  <FiRefreshCw />
                </button>

                <button
                  type="button"
                  title="حذف فایل"
                  className={styles.deleteButton}
                  disabled={busyId === audio._id}
                  onClick={() => handleDelete(audio)}
                >
                  <FiTrash2 />
                </button>
              </div>

              {busyId === audio._id && (
                <span className={styles.busyText}>
                  در حال انجام...
                </span>
              )}
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default AudioManager;
