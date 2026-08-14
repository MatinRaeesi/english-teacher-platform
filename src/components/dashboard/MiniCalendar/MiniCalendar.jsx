import { useMemo, useState } from "react";
import styles from "./MiniCalendar.module.css";
import { FiCalendar, FiChevronRight, FiChevronLeft, FiChevronDown } from "react-icons/fi";
import {
  buildJalaliMonthGrid,
  getPrevMonthBase,
  getNextMonthBase,
  isSameJalaliDay,
} from "../../../utils/jalaali";

const WEEKDAY_LABELS = ["ش", "ی", "د", "س", "چ", "پ", "ج"];
const dateKey = (date) => date.toDateString();

const MiniCalendar = ({ sessions = [] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [viewBase, setViewBase] = useState(new Date());
  const [selected, setSelected] = useState(null);

  const grid = useMemo(() => buildJalaliMonthGrid(viewBase), [viewBase]);

  const sessionDays = useMemo(() => {
    const set = new Set();
    sessions.forEach((s) => set.add(dateKey(new Date(s.startTime))));
    return set;
  }, [sessions]);

  const today = new Date();

  const goPrev = () => setViewBase(getPrevMonthBase(grid.firstDay));
  const goNext = () => setViewBase(getNextMonthBase(grid.firstDay, grid.monthLength));

  const upcomingCount = sessions.filter((s) => new Date(s.startTime) >= today).length;

  return (
    <div className={styles.wrap}>
      <button
        type="button"
        className={styles.toggle}
        onClick={() => setIsOpen((v) => !v)}
      >
        <FiCalendar className={styles.toggleIcon} />
        <span>تقویم کلاس‌ها</span>
        {upcomingCount > 0 && <span className={styles.badge}>{upcomingCount}</span>}
        <FiChevronDown className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`} />
      </button>

      {isOpen && (
        <div className={styles.panel}>
          <div className={styles.header}>
            <button type="button" className={styles.navBtn} onClick={goPrev} aria-label="ماه قبل">
              <FiChevronRight />
            </button>
            <span className={styles.monthLabel}>
              {grid.monthName} {grid.year.toLocaleString("fa-IR")}
            </span>
            <button type="button" className={styles.navBtn} onClick={goNext} aria-label="ماه بعد">
              <FiChevronLeft />
            </button>
          </div>

          <div className={styles.weekdays}>
            {WEEKDAY_LABELS.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>

          <div className={styles.grid}>
            {grid.weeks.flatMap((week, wi) =>
              week.map((date, di) => {
                if (!date) return <span key={`${wi}-${di}`} />;
                const hasSession = sessionDays.has(dateKey(date));
                const isToday = isSameJalaliDay(date, today);
                const isSelected = isSameJalaliDay(date, selected);

                return (
                  <button
                    type="button"
                    key={`${wi}-${di}`}
                    className={[
                      styles.day,
                      isToday ? styles.today : "",
                      isSelected && !isToday ? styles.selected : "",
                    ].join(" ")}
                    onClick={() => setSelected(date)}
                  >
                    {date.toLocaleDateString("fa-IR", { day: "numeric" })}
                    {hasSession && <span className={styles.dot} />}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MiniCalendar;