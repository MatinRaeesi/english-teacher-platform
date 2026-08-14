import { useState } from "react";
import styles from "./AddCourseModal.module.css";

import Modal from "../../ui/Modal/Modal";
import Input from "../../ui/Input/Input";
import Button from "../../ui/Button/Button";

import { FiImage, FiPlus, FiX } from "react-icons/fi";

import useAuth from "../../../hooks/useAuth";
import { createCourse } from "../../../services/courseService";

const AddCourseModal = ({ isOpen, onClose, onCreated }) => {
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [level, setLevel] = useState("Beginner");
  const [lessonsCount, setLessonsCount] = useState("");
  const [schedule, setSchedule] = useState("");
  const [description, setDescription] = useState("");
  const [resourceInput, setResourceInput] = useState("");
  const [resources, setResources] = useState([]);
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const addResource = () => {
    if (!resourceInput.trim()) return;
    setResources((prev) => [...prev, resourceInput.trim()]);
    setResourceInput("");
  };

  const removeResource = (index) => {
    setResources((prev) => prev.filter((_, i) => i !== index));
  };

  const resetForm = () => {
    setTitle("");
    setLevel("Beginner");
    setLessonsCount("");
    setSchedule("");
    setDescription("");
    setResources([]);
    setResourceInput("");
    setImage(null);
    setImagePreview(null);
    setError("");
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      await createCourse(
        { title, level, lessonsCount, schedule, description, resources, image },
        user.token
      );
      onCreated?.();
      handleClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="افزودن دوره جدید">
      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.imageUpload}>
          {imagePreview ? (
            <img src={imagePreview} alt="preview" className={styles.imagePreview} />
          ) : (
            <div className={styles.imagePlaceholder}>
              <FiImage />
              <span>افزودن تصویر دوره</span>
            </div>
          )}
          <input type="file" accept="image/*" hidden onChange={handleImageChange} />
        </label>

        <Input label="عنوان دوره" value={title} onChange={(e) => setTitle(e.target.value)} required />

        <div className={styles.row}>
          <div className={styles.field}>
            <label>سطح</label>
            <select value={level} onChange={(e) => setLevel(e.target.value)}>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          <Input
            label="تعداد جلسات"
            type="number"
            value={lessonsCount}
            onChange={(e) => setLessonsCount(e.target.value)}
          />
        </div>

        <Input
          label="زمان‌بندی"
          placeholder="مثلاً: شنبه و دوشنبه ۱۸:۰۰"
          value={schedule}
          onChange={(e) => setSchedule(e.target.value)}
        />

        <div className={styles.field}>
          <label>توضیح کوتاه</label>
          <textarea
            className={styles.textarea}
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label>منابع و کتاب‌های آموزشی</label>
          <div className={styles.resourceInputRow}>
            <Input
              placeholder="مثلاً: American English File 3"
              value={resourceInput}
              onChange={(e) => setResourceInput(e.target.value)}
            />
            <button type="button" className={styles.addResourceBtn} onClick={addResource}>
              <FiPlus />
            </button>
          </div>

          {resources.length > 0 && (
            <div className={styles.resourceList}>
              {resources.map((r, i) => (
                <span key={i} className={styles.resourceChip}>
                  {r}
                  <button type="button" onClick={() => removeResource(i)}>
                    <FiX />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {error && <p className={styles.errorMsg}>{error}</p>}

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "در حال ایجاد..." : "ایجاد دوره"}
        </Button>
      </form>
    </Modal>
  );
};

export default AddCourseModal;