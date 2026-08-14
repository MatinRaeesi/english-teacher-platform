import { useEffect, useState } from "react";
import styles from "./AddStudentModal.module.css";

import Modal from "../../ui/Modal/Modal";
import Input from "../../ui/Input/Input";
import Button from "../../ui/Button/Button";

import { FiCheckCircle, FiCopy } from "react-icons/fi";

import useAuth from "../../../hooks/useAuth";
import { getCourses } from "../../../services/courseService";
import { createStudent } from "../../../services/userService";

const MAX_COURSES = 3;

const AddStudentModal = ({ isOpen, onClose, onCreated }) => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    const loadCourses = async () => {
      try {
        const data = await getCourses(user.token);
        setCourses(data);
      } catch (err) {
        setError(err.message);
      }
    };
    loadCourses();
  }, [isOpen, user.token]);

  const toggleCourse = (id) => {
    setSelectedCourses((prev) => {
      if (prev.includes(id)) return prev.filter((c) => c !== id);
      if (prev.length >= MAX_COURSES) return prev;
      return [...prev, id];
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (selectedCourses.length === 0) {
      setError("حداقل یک دوره را انتخاب کنید");
      return;
    }

    setIsSubmitting(true);
    try {
      const data = await createStudent(
        { fullName, email, courseIds: selectedCourses },
        user.token
      );
      setResult(data);
      onCreated?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setFullName("");
    setEmail("");
    setSelectedCourses([]);
    setResult(null);
    setError("");
    onClose();
  };

  const copyCredentials = () => {
    navigator.clipboard.writeText(`ایمیل: ${result.email}\nرمز عبور: ${result.generatedPassword}`);
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="افزودن دانشجوی جدید">
      {result ? (
        <div className={styles.successBox}>
          <FiCheckCircle className={styles.successIcon} />
          <h4>دانشجو با موفقیت ایجاد شد</h4>
          <p className={styles.successNote}>
            این اطلاعات فقط همین یک‌بار نمایش داده می‌شود — حتماً کپی یا یادداشت کنید.
          </p>

          <div className={styles.credentialsBox}>
            <div>
              <span>ایمیل:</span>
              <strong>{result.email}</strong>
            </div>
            <div>
              <span>رمز عبور:</span>
              <strong>{result.generatedPassword}</strong>
            </div>
          </div>

          <Button variant="secondary" onClick={copyCredentials}>
            <FiCopy />
            کپی اطلاعات ورود
          </Button>

          <Button onClick={handleClose}>بستن</Button>
        </div>
      ) : (
        <form className={styles.form} onSubmit={handleSubmit}>
          <Input
            label="نام و نام خانوادگی"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />

          <Input
            label="ایمیل"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <div className={styles.coursesField}>
            <label>
              انتخاب دوره (حداکثر {MAX_COURSES} دوره) — {selectedCourses.length}/{MAX_COURSES}
            </label>

            <div className={styles.coursesList}>
              {courses.map((c) => {
                const isSelected = selectedCourses.includes(c._id);
                const isDisabled = !isSelected && selectedCourses.length >= MAX_COURSES;
                return (
                  <button
                    type="button"
                    key={c._id}
                    className={`${styles.courseChip} ${isSelected ? styles.courseChipActive : ""}`}
                    disabled={isDisabled}
                    onClick={() => toggleCourse(c._id)}
                  >
                    {c.title}
                  </button>
                );
              })}
            </div>
          </div>

          {error && <p className={styles.errorMsg}>{error}</p>}

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "در حال ایجاد..." : "ایجاد دانشجو"}
          </Button>
        </form>
      )}
    </Modal>
  );
};

export default AddStudentModal;