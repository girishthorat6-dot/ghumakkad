import { useEffect, useId, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import './AskDadaDropdown.css';

function DropdownIcon({ kind }) {
  if (kind === 'compass') {
    return (
      <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="10" cy="10" r="8" />
        <path d="M12.8 7.2L11 11l-3.8 1.8L9 9l3.8-1.8Z" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (kind === 'clock') {
    return (
      <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="10" cy="10" r="8" />
        <path d="M10 5.5V10l3 2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 15.5L8 6l4.2 6.5L15 9l2 6.5H3Z" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Custom accessible grouped dropdown for Ask Dada search & trip filters.
 * Supports smooth GSAP open/close transitions, keyboard navigation, and outside-click close.
 */
export function AskDadaDropdown({
  label,
  value,
  groups,
  icon = 'mountain',
  onChange,
}) {
  const [open, setOpen] = useState(false);
  const [rendered, setRendered] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(0);

  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const listboxId = useId();

  const { flatOptions, indexedGroups } = useMemo(() => {
    const flat = [];
    const indexed = groups.map((group) => ({
      heading: group.heading,
      options: group.options.map((opt) => {
        const idx = flat.length;
        flat.push(opt);
        return { ...opt, idx };
      }),
    }));
    return { flatOptions: flat, indexedGroups: indexed };
  }, [groups]);

  const selectedOption = useMemo(
    () => flatOptions.find((o) => o.value === value) || flatOptions[0],
    [flatOptions, value]
  );

  const closeMenu = (restoreFocus = false) => {
    setOpen(false);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRendered(false);
    }
    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  };

  const openMenu = () => {
    const idx = flatOptions.findIndex((o) => o.value === value);
    setHighlightIndex(idx >= 0 ? idx : 0);
    setRendered(true);
    setOpen(true);
  };

  // GSAP open/close animation
  useEffect(() => {
    if (!rendered || !menuRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const el = menuRef.current;

    if (open) {
      const tween = gsap.fromTo(
        el,
        { opacity: 0, y: -8, scaleY: 0.94 },
        {
          opacity: 1,
          y: 0,
          scaleY: 1,
          duration: 0.24,
          ease: 'power3.out',
          transformOrigin: 'top center',
          clearProps: 'transform',
        }
      );
      return () => tween.kill();
    }

    const tween = gsap.to(el, {
      opacity: 0,
      y: -6,
      scaleY: 0.96,
      duration: 0.16,
      ease: 'power2.in',
      transformOrigin: 'top center',
      onComplete: () => setRendered(false),
    });
    return () => tween.kill();
  }, [open, rendered]);

  // Close when clicking or focusing outside
  useEffect(() => {
    if (!open) return;

    const dismiss = () => {
      setOpen(false);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setRendered(false);
      }
    };

    const onPointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        dismiss();
      }
    };

    const onFocusIn = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        dismiss();
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('focusin', onFocusIn);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('focusin', onFocusIn);
    };
  }, [open]);

  const handleKeyDown = (e) => {
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault();
        e.stopPropagation();
        openMenu();
      }
      return;
    }

    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      closeMenu(true);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightIndex((prev) => (prev + 1) % flatOptions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightIndex((prev) => (prev - 1 + flatOptions.length) % flatOptions.length);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setHighlightIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setHighlightIndex(flatOptions.length - 1);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      const chosen = flatOptions[highlightIndex];
      if (chosen) {
        onChange(chosen.value);
      }
      closeMenu(true);
    } else if (e.key === 'Tab') {
      closeMenu(false);
    }
  };

  const isFiltered = value !== flatOptions[0]?.value;

  return (
    <div
      ref={rootRef}
      className={`ask-dropdown ${open ? 'is-open' : ''} ${isFiltered ? 'has-value' : ''}`}
      onKeyDown={handleKeyDown}
    >
      <span className="ask-dropdown__label">{label}</span>

      <button
        ref={triggerRef}
        type="button"
        className="ask-dropdown-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => (open ? closeMenu(false) : openMenu())}
      >
        <span className="ask-dropdown-trigger__icon" aria-hidden="true">
          <DropdownIcon kind={icon} />
        </span>
        <span className="ask-dropdown-trigger__text">{selectedOption?.label}</span>
        <span className="ask-dropdown-trigger__chevron" aria-hidden="true">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>

      {rendered && (
        <div
          ref={menuRef}
          id={listboxId}
          role="listbox"
          aria-label={label}
          className="ask-dropdown__menu"
        >
          {indexedGroups.map((group) => (
            <div key={group.heading} className="ask-dropdown__group">
              <div className="ask-dropdown__group-heading">{group.heading}</div>
              {group.options.map((opt) => {
                const isSelected = opt.value === value;
                const isHighlighted = opt.idx === highlightIndex;

                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={`ask-dropdown__option ${isSelected ? 'is-selected' : ''} ${
                      isHighlighted ? 'is-highlighted' : ''
                    }`}
                    onMouseEnter={() => setHighlightIndex(opt.idx)}
                    onClick={() => {
                      onChange(opt.value);
                      closeMenu(true);
                    }}
                  >
                    <span className="ask-dropdown__option-main">
                      <strong>{opt.label}</strong>
                      {opt.hint && <small>{opt.hint}</small>}
                    </span>
                    {isSelected && (
                      <span className="ask-dropdown__check" aria-hidden="true">
                        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4">
                          <path d="M3.5 8.5l3 3 6-6.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
