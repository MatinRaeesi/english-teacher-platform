
import { useCallback, useEffect, useState } from "react";
import {
  FiBookOpen,
  FiEdit2,
  FiTrash2,
  FiExternalLink,
  FiHeadphones,
} from "react-icons/fi";

import PageHeader from "../../../components/dashboard/PageHeader/PageHeader";
import EmptyState from "../../../components/ui/EmptyState/EmptyState";
import Button from "../../../components/ui/Button/Button";
import Modal from "../../../components/ui/Modal/Modal";
import useAuth from "../../../hooks/useAuth";
import resourceService from "../../../services/resourceService";
import AudioManager from "../../../components/dashboard/AudioManager/AudioManager";
import styles from "./Resources.module.css";

const BACKEND_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/api\/?$/, "");

const emptyForm = {
  title: "",
  shortDescription: "",
  bookDescription: "",
  teachingMethod: "",
  image: null,
};

export default function Resources() {
  const { user } = useAuth();

  const [resources, setResources] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    if (!user?._id) {
      setIsLoading(false);
      return [];
    }

    try {
      const data = await resourceService.getResources();

      const list = Array.isArray(data)
        ? data
        : Array.isArray(data?.resources)
          ? data.resources
          : [];

      const ownResources = list.filter(
        (resource) =>
          String(resource.createdBy?._id || resource.createdBy) ===
          String(user._id)
      );

      setResources(ownResources);
      return ownResources;
    } catch (err) {
      setError(
        err.response?.data?.message || "دریافت منابع ناموفق بود"
      );
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [user?._id]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const resetModal = () => {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
    setIsModalOpen(false);
  };

  const openCreate = () => {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
    setIsModalOpen(true);
  };

  const openEdit = (resource) => {
    setForm({
      title: resource.title || "",
      shortDescription: resource.shortDescription || "",
      bookDescription: resource.bookDescription || "",
      teachingMethod: resource.teachingMethod || "",
      image: null,
    });

    setEditingId(resource._id);
    setError("");
    setIsModalOpen(true);
  };

  const handleChange = (field) => (event) => {
    setForm((previous) => ({
      ...previous,
      [field]: event.target.value,
    }));
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (file) {
      setForm((previous) => ({
        ...previous,
        image: file,
      }));
    }
  };

  const handleSave = async () => {
    if (!form.title.trim() || !form.shortDescription.trim()) {
      setError("عنوان و توضیح کوتاه الزامی است");
      return;
    }

    setIsSaving(true);
    setError("");

    const formData = new FormData();

    formData.append("title", form.title.trim());
    formData.append("shortDescription", form.shortDescription.trim());
    formData.append("bookDescription", form.bookDescription);
    formData.append("teachingMethod", form.teachingMethod);

    if (form.image) {
      formData.append("image", form.image);
    }

    try {
      if (editingId) {
        await resourceService.updateResource(
          editingId,
          formData,
          user.token
        );
      } else {
        await resourceService.createResource(formData, user.token);
      }

      await loadData();
      resetModal();
    } catch (err) {
      setError(
        err.response?.data?.message || "ذخیره منبع ناموفق بود"
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const resource = resources.find((item) => item._id === id);

    if (!window.confirm(`منبع «${resource?.title || ""}» حذف شود؟`)) {
      return;
    }

    setDeletingId(id);
    setError("");

    try {
      await resourceService.deleteResource(id, user.token);

      setResources((previous) =>
        previous.filter((item) => item._id !== id)
      );

      if (editingId === id) {
        resetModal();
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "حذف منبع ناموفق بود"
      );
    } finally {
      setDeletingId(null);
    }
  };

  const handleAudioChanged = (updatedAudioFiles) => {
    if (!Array.isArray(updatedAudioFiles)) {
      loadData();
      return;
    }

    setResources((previous) =>
      previous.map((item) =>
        item._id === editingId
          ? { ...item, audioFiles: updatedAudioFiles }
          : item
      )
    );
  };

  const getPublicUrl = (slug) => {
    return `${window.location.origin}/resources/${slug}`;
  };

  const openPublicPage = (slug) => {
    if (!slug) return;
    window.open(getPublicUrl(slug), "_blank", "noopener,noreferrer");
  };

  if (isLoading) {
    return <p className={styles.loadingMsg}>در حال بارگذاری...</p>;
  }

  const editingResource = resources.find(
    (item) => item._id === editingId
  );

  return (
    <div className={styles.resourcesPage}>
      <PageHeader
        title="منابع آموزشی"
        subtitle="مدیریت کتاب‌ها و منابع آموزشی دانشجویان"
        actionLabel="افزودن منبع جدید"
        onAction={openCreate}
      />

      {error && !isModalOpen && (
        <p className={styles.errorMsg}>{error}</p>
      )}

      {resources.length === 0 ? (
        <EmptyState
          icon={<FiBookOpen />}
          title="هنوز منبعی اضافه نکرده‌اید"
          description="از دکمه افزودن منبع جدید برای معرفی اولین کتاب یا منبع استفاده کنید."
        />
      ) : (
        <div className={styles.grid}>
          {resources.map((resource) => {
            const audioCount = resource.audioFiles?.length || 0;

            return (
              <article key={resource._id} className={styles.card}>
                <div className={styles.imageWrapper}>
                  {resource.image ? (
                    <img
                      src={`${BACKEND_URL}${resource.image}`}
                      alt={resource.title}
                      className={styles.image}
                    />
                  ) : (
                    <div className={styles.imagePlaceholder}>
                      <FiBookOpen />
                    </div>
                  )}

                  <span className={styles.audioBadge}>
                    <FiHeadphones />
                    {audioCount} فایل صوتی
                  </span>
                </div>

                <div className={styles.cardContent}>
                  <h3>{resource.title}</h3>
                  <p>{resource.shortDescription}</p>

                  <div className={styles.cardMeta}>
                    <span>
                      <FiHeadphones />
                      {audioCount} فایل صوتی
                    </span>

                    <span>
                      <FiBookOpen />
                      منبع آموزشی
                    </span>
                  </div>

                  <div className={styles.cardActions}>
                    <button
                      type="button"
                      onClick={() => openEdit(resource)}
                      className={styles.editBtn}
                    >
                      <FiEdit2 />
                      ویرایش
                    </button>

                    <button
                      type="button"
                      onClick={() => openPublicPage(resource.slug)}
                      className={styles.publicBtn}
                    >
                      <FiExternalLink />
                      صفحه عمومی
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(resource._id)}
                      disabled={deletingId === resource._id}
                      className={styles.deleteBtn}
                    >
                      <FiTrash2 />
                      {deletingId === resource._id ? "..." : "حذف"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={resetModal}
        title={editingId ? "ویرایش منبع" : "افزودن منبع جدید"}
      >
        <div className={styles.modalContent}>
          <div className={styles.field}>
            <label>تصویر منبع</label>

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className={styles.fileInput}
            />

            {form.image && (
              <span className={styles.fileSelected}>
                تصویر جدید انتخاب شد: {form.image.name}
              </span>
            )}
          </div>

          <div className={styles.field}>
            <label>عنوان کتاب / منبع</label>

            <input
              type="text"
              value={form.title}
              onChange={handleChange("title")}
              className={styles.textInput}
              placeholder="مثلاً: American English File"
            />
          </div>

          <div className={styles.field}>
            <label>توضیح کوتاه (برای کارت)</label>

            <textarea
              value={form.shortDescription}
              onChange={handleChange("shortDescription")}
              className={styles.textArea}
              rows={2}
              placeholder="یک یا دو جمله کوتاه درباره این منبع"
            />
          </div>

          <div className={styles.field}>
            <label>توضیحات کامل کتاب</label>

            <textarea
              value={form.bookDescription}
              onChange={handleChange("bookDescription")}
              className={styles.textArea}
              rows={4}
              placeholder="معرفی کامل کتاب و سطح مناسب آن"
            />
          </div>

          <div className={styles.field}>
            <label>نحوه تدریس شما با این منبع</label>

            <textarea
              value={form.teachingMethod}
              onChange={handleChange("teachingMethod")}
              className={styles.textArea}
              rows={4}
              placeholder="چطور از این منبع در کلاس‌هایتان استفاده می‌کنید"
            />
          </div>

          {editingResource && (
            <>
              <div className={styles.audioSectionHeader}>
                <FiHeadphones />
                <strong>مدیریت فایل‌های صوتی</strong>
                <span>
                  {editingResource.audioFiles?.length || 0} فایل
                </span>
              </div>

              <AudioManager
                key={editingResource._id}
                resource={editingResource}
                token={user.token}
                onChanged={handleAudioChanged}
              />

              <button
                type="button"
                className={styles.modalPublicLink}
                onClick={() => openPublicPage(editingResource.slug)}
              >
                <FiExternalLink />
                مشاهده صفحه عمومی این منبع
              </button>
            </>
          )}

          {error && <p className={styles.errorMsg}>{error}</p>}

          <div className={styles.modalActions}>
            <Button variant="secondary" onClick={resetModal}>
              انصراف
            </Button>

            <Button
              variant="primary"
              onClick={handleSave}
              disabled={isSaving}
            >
              {isSaving ? "در حال ذخیره..." : "ذخیره تغییرات"}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
