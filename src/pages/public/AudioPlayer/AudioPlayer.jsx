import { FiMusic, FiDownload, FiHeadphones } from "react-icons/fi";
import styles from "./AudioPlayer.module.css";

const BACKEND_URL =
  import.meta.env.VITE_API_URL?.replace("/api", "") ||
  "http://localhost:5000";

const AudioPlayer = ({ audioFiles = [] }) => {
  if (!audioFiles.length) return null;

  return (
    <section className={styles.audioSection} dir="rtl">
      <div className={styles.sectionHeader}>
        <div className={styles.headerIcon}>
          <FiHeadphones />
        </div>

        <div>
          <h2>فایل‌های صوتی این منبع</h2>
          <p>به فایل‌ها گوش بده یا آن‌ها را دانلود کن.</p>
        </div>
      </div>

      <div className={styles.audioList}>
        {audioFiles.map((audio) => {
          const audioUrl = `${BACKEND_URL}${audio.url}`;

          return (
            <div className={styles.audioCard} key={audio._id}>
              <div className={styles.audioTitle}>
                <span className={styles.musicIcon}>
                  <FiMusic />
                </span>

                <strong>{audio.title}</strong>

                <a
                  className={styles.downloadButton}
                  href={audioUrl}
                  download={`${audio.title}.mp3`}
                  title="دانلود فایل"
                >
                  <FiDownload />
                  <span>دانلود</span>
                </a>
              </div>

              <audio
                className={styles.player}
                controls
                preload="none"
                src={audioUrl}
              >
                مرورگر شما از پخش صوت پشتیبانی نمی‌کند.
              </audio>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default AudioPlayer;