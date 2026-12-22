"use client";
import { useState } from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import styles from "./writing.module.css";

export default function WritingFocusToggle() {
  const [hidden, setHidden] = useState(false);
  const Icon = hidden ? PanelLeftOpen : PanelLeftClose;
  return (
    <button
      type="button"
      className={styles.focusToggle}
      data-writing-menu-hidden={hidden ? "true" : undefined}
      aria-label={hidden ? "Show navigation menu" : "Hide navigation menu"}
      aria-pressed={hidden}
      title={hidden ? "Show navigation menu" : "Hide navigation menu"}
      onClick={() => setHidden(value => !value)}
    >
      <Icon size={18} aria-hidden="true" />
      <span>{hidden ? "Show menu" : "Hide menu"}</span>
    </button>
  );
}
