'use client';

import React, { useState, useEffect } from 'react';
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  isSameMonth,
  isSameDay,
  addDays,
  isWithinInterval,
  isBefore,
  isAfter,
} from 'date-fns';
import { ChevronLeft, ChevronRight, PenLine } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import clsx from 'clsx';
import styles from './Calendar.module.css';

export const Calendar = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  const [direction, setDirection] = useState(0); // 1 for right (next), -1 for left (prev)
  const [notes, setNotes] = useState('');
  const [datesWithNotes, setDatesWithNotes] = useState<Set<string>>(new Set());

  // Local storage setup for notes based on current selection
  const getNoteKey = () => {
    if (startDate && endDate) {
      return `calendar-notes-${format(startDate, 'yyyy-MM-dd')}-to-${format(endDate, 'yyyy-MM-dd')}`;
    } else if (startDate) {
      return `calendar-notes-${format(startDate, 'yyyy-MM-dd')}`;
    } else {
      return `calendar-notes-${format(currentMonth, 'yyyy-MM')}`;
    }
  };

  const currentNoteKey = getNoteKey();

  const refreshDots = () => {
    if (typeof window === 'undefined') return;
    const newDatesWithNotes = new Set<string>();
    
    // Check local storage for any keys that have typical notes format
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('calendar-notes-')) {
        const val = localStorage.getItem(key);
        if (val && val.trim() !== '') {
          // If the key is specifically for a single day, or ranges etc.
          // For simplicity, we just add the exact key to the set, 
          // and we can match by the same constructed key in the cell logic.
          newDatesWithNotes.add(key);
        }
      }
    }
    setDatesWithNotes(newDatesWithNotes);
  };

  useEffect(() => {
    const savedNotes = localStorage.getItem(currentNoteKey);
    if (savedNotes !== null) {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setNotes(savedNotes);
    } else {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setNotes('');
    }
    
    // Refresh the dots whenever month or selection changes
    refreshDots();
  }, [currentNoteKey]);

  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNotes(e.target.value);
  };

  const handleSaveNotes = () => {
    localStorage.setItem(currentNoteKey, notes);
    refreshDots();
  };

  const getNotesTitle = () => {
    if (startDate && endDate) {
      return `Notes for ${format(startDate, 'MMM d')} - ${format(endDate, 'MMM d, yyyy')}`;
    } else if (startDate) {
      return `Notes for ${format(startDate, 'MMMM d, yyyy')}`;
    } else {
      return `Memo for ${format(currentMonth, 'MMMM yyyy')}`;
    }
  };

  const nextMonth = () => {
    setDirection(1);
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const prevMonth = () => {
    setDirection(-1);
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const onDateClick = (day: Date) => {
    if (!startDate && !endDate) {
      setStartDate(day);
    } else if (startDate && !endDate) {
      if (isBefore(day, startDate)) {
        // Swap start and end
        setEndDate(startDate);
        setStartDate(day);
      } else {
        setEndDate(day);
      }
    } else if (startDate && endDate) {
      setStartDate(day);
      setEndDate(null);
    }
  };

  const renderHeader = () => {
    return (
      <div className={styles.header}>
        <div className={styles.monthYear}>
          {format(currentMonth, 'MMMM yyyy')}
        </div>
        <div className={styles.navButtons}>
          <button onClick={prevMonth} className={styles.navButton} aria-label="Previous Month">
            <ChevronLeft size={20} />
          </button>
          <button onClick={nextMonth} className={styles.navButton} aria-label="Next Month">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    );
  };

  const renderDaysOfWeek = () => {
    const days = [];
    const dateFormat = 'E';
    const startDate = startOfWeek(currentMonth);

    for (let i = 0; i < 7; i++) {
      days.push(
        <div className={styles.dayOfWeek} key={i}>
          {format(addDays(startDate, i), dateFormat)}
        </div>
      );
    }

    return days;
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDateGrid = startOfWeek(monthStart);
    const endDateGrid = endOfWeek(monthEnd);

    const rows = [];
    let days = [];
    let day = startDateGrid;
    let formattedDate = '';

    while (day <= endDateGrid) {
      for (let i = 0; i < 7; i++) {
        formattedDate = format(day, 'd');
        const cloneDay = day;
        
        let isSelected = false;
        let inRange = false;
        let isRangeStart = false;
        let isRangeEnd = false;
        
        if (startDate && isSameDay(day, startDate)) {
          isSelected = true;
          isRangeStart = true;
          if (!endDate) isRangeEnd = true;
        }
        if (endDate && isSameDay(day, endDate)) {
          isSelected = true;
          isRangeEnd = true;
        }
        
        if (startDate && endDate && isWithinInterval(day, { start: startDate, end: endDate })) {
          inRange = true;
        }

        // Handle hover state for range selection
        if (startDate && !endDate && hoverDate) {
          if (
             isWithinInterval(day, {
               start: isBefore(hoverDate, startDate) ? hoverDate : startDate,
               end: isAfter(hoverDate, startDate) ? hoverDate : startDate,
             })
          ) {
            inRange = true;
          }
        }

        const isTodayDay = isSameDay(day, new Date());
        const isCurrentMonthDay = isSameMonth(day, monthStart);

        // Check if this cell represents a selection/range that has a note
        // For simplicity, we track if the direct key for this single day has a note.
        const singleDayKey = `calendar-notes-${format(day, 'yyyy-MM-dd')}`;
        const hasNote = datesWithNotes.has(singleDayKey);

        days.push(
          <div
            className={clsx(
              styles.dayCell,
              !isCurrentMonthDay && styles.empty,
              isSelected && styles.selected,
              inRange && !isSelected && styles.inRange,
              isRangeStart && styles.rangeStart,
              isRangeEnd && styles.rangeEnd,
              isCurrentMonthDay && isTodayDay && styles.today
            )}
            key={day.toString()}
            onClick={() => isCurrentMonthDay ? onDateClick(cloneDay) : null}
            onMouseEnter={() => isCurrentMonthDay ? setHoverDate(cloneDay) : null}
            onMouseLeave={() => isCurrentMonthDay ? setHoverDate(null) : null}
          >
            <span>{isCurrentMonthDay ? formattedDate : ''}</span>
            {isCurrentMonthDay && hasNote && <div className={styles.noteDot}></div>}
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <React.Fragment key={day.toString()}>
          {days}
        </React.Fragment>
      );
      days = [];
    }
    return <div className={styles.grid}>{rows}</div>;
  };

  const variants = {
    enter: (direction: number) => {
      return {
        x: direction > 0 ? 100 : -100,
        opacity: 0
      };
    },
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => {
      return {
        zIndex: 0,
        x: direction < 0 ? 100 : -100,
        opacity: 0
      };
    }
  };

  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <div className={styles.hero}>
        <Image
          unoptimized
          src="/hero.png"
          alt="Serene Landscape"
          fill
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay}>
          <h1>{format(currentMonth, 'yyyy')}</h1>
          <p>Find your balance every day.</p>
        </div>
      </div>

      {/* Calendar Section */}
      <div className={styles.calendarSection}>
        {renderHeader()}
        
        <div className={styles.grid}>
          {renderDaysOfWeek()}
        </div>

        <div className={styles.flipContainer}>
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentMonth.toString()}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
            >
              {renderCells()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Notes Section */}
        <div className={styles.notesSection}>
          <div className={styles.notesHeader}>
            <PenLine size={18} className={styles.notesIcon} />
            <span>{getNotesTitle()}</span>
          </div>
          <textarea
            className={styles.notesTextarea}
            placeholder="Write your thoughts and tasks..."
            value={notes}
            onChange={handleNotesChange}
          />
          <button className={styles.saveButton} onClick={handleSaveNotes}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
};
