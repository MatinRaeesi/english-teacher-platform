import { useEffect, useState } from "react";
import PageHeader from "../../../components/dashboard/PageHeader/PageHeader";
import EmptyState from "../../../components/ui/EmptyState/EmptyState";
import Button from "../../../components/ui/Button/Button";
import Modal from "../../../components/ui/Modal/Modal";
import { FiBookOpen, FiEdit2, FiTrash2, FiUser } from "react-icons/fi";
import useAuth from "../../../hooks/useAuth";
import resourceService from "../../../services/resourceService";
import styles from "./Resources.module.css";

const BACKEND_URL = import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:5000";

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
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const data = await resourceService.getResources();
      setResources(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const resetModal = () => {
    setForm(emptyForm);
    setEditingId(null);
    setIsModalOpen(false);
  };

  const openEdit = (resource) => {
    setForm({
      title: resource.title,
      shortDescription: resource.shortDescription,
      bookDescription: resource.bookDescription || "",
      teachingMethod: resource.teachingMethod || "",
      image: null,
    });
    setEditingId(resource._id);
    setIsModalOpen(true);
  };

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setForm({ ...form, image: file });
  };

  const handleSave = async () => {
    if (!form.title || !form.shortDescription) {
      setError("عنوان و توضیح کوتاه الزامی است");
      return;
    }

    setIsSaving(true);
    setError("");

    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("shortDescription", form.shortDescription);
    formData.append("bookDescription", form.bookDescription);
    formData.append("teachingMethod", form.teachingMethod);
    if (form.image) formData.append("image", form.image);

    try {
      if (editingId) {
        const updated = await resourceService.updateResource(editingId, formData, user.token);
        setResources(resources.map((r) => (r._id === editingId ? updated : r)));
      } else {
        const created = await resourceService.createResource(formData, user.token);
        setResources([created, ...resources]);
      }
      resetModal();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await resourceService.deleteResource(id, user.token);
      setResources(resources.filter((r) => r._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  if (isLoading) return <p className={styles.loadingMsg}>در حال بارگذاری...</p>;

  return (
    <div className={styles.resourcesPage}>
      <PageHeader
        title="منابع آموزشی"
        subtitle="مدیریت تمام منابعی که ادمین و استادها معرفی کرده‌اند"
        actionLabel="افزودن منبع جدید"
        onAction={() => setIsModalOpen(true)}
      />

      {error && !isModalOpen && <p className={styles.errorMsg}>{error}</p>}

      {resources.length === 0 ? (
        <EmptyState
          icon={<FiBookOpen />}
          title="هنوز منبعی ثبت نشده"
          description="از دکمه‌ی «افزودن منبع جدید» برای معرفی اولین کتاب یا منبع استفاده کنید"
        />
      ) : (
        <div className={styles.grid}>
          {resources.map((resource) => (
            <div key={resource._id} className={styles.card}>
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
              </div>

              <div className={styles.cardContent}>
                <h3>{resource.title}</h3>
                <p>{resource.shortDescription}</p>

                {resource.createdBy?.fullName && (
                  <span className={styles.creatorTag}>
                    <FiUser />
                    {resource.createdBy.fullName}
                  </span>
                )}

                <div className={styles.cardActions}>
                  <button onClick={() => openEdit(resource)} className={styles.editBtn}>
                    <FiEdit2 />
                    ویرایش
                  </button>
                  <button onClick={() => handleDelete(resource._id)} className={styles.deleteBtn}>
                    <FiTrash2 />
                    حذف
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={resetModal}
        title={editingId ? "ویرایش منبع" : "افزودن منبع جدید"}
      >
        <div className={styles.modalContent}>
          <input type="file" accept="image/*" onChange={handleImageChange} className={styles.fileInput} />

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
              placeholder="معرفی کامل کتاب، محتوا و مناسب چه سطحی است"
            />
          </div>

          <div className={styles.field}>
            <label>نحوه تدریس با این منبع</label>
            <textarea
              value={form.teachingMethod}
              onChange={handleChange("teachingMethod")}
              className={styles.textArea}
              rows={4}
              placeholder="چطور از این منبع در کلاس‌ها استفاده می‌شود"
            />
          </div>

          {error && <p className={styles.errorMsg}>{error}</p>}

          <div className={styles.modalActions}>
            <Button variant="secondary" onClick={resetModal}>
              انصراف
            </Button>
            <Button variant="primary" onClick={handleSave} disabled={isSaving}>
              {isSaving ? "در حال ذخیره..." : "ذخیره"}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}