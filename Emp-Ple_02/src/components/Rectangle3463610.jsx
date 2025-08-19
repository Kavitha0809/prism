import React, { useState } from "react";
import styles from "./Rectangle3463610.module.css";
import Button from "./Button.jsx";

const Rectangle3463610 = ({ onSubmit }) => {
  const [employeeName, setEmployeeName] = useState("");
  const [justification, setJustification] = useState("");

  return (
    <div className={styles.rectangle}>
      <div className={styles.inner}>
        <div className={styles.subHeader}>Employee Details</div>

        {/* Frame 1321314584 */}
        <div className={styles.fieldGroup}>
          {/* Label */}
          <div className={styles.label}>Employee Name</div>
          {/* Input Frame */}
          <div className={styles.inputFrame}>
            <input
              className={styles.input}
              type="text"
              placeholder="Enter Employee Name"
              value={employeeName}
              onChange={(e) => setEmployeeName(e.target.value)}
              aria-label="Employee Name"
            />
          </div>
        </div>

        {/* Frame 1272628575 */}
        <div className={styles.inner}>
          {/* Label */}
          <div className={styles.sectionTitle}>Justification For Nomination</div>
          {/* Input Frame (multiline to represent 90px height) */}
          <div
            className={styles.inputFrame}
            style={{ height: 90, alignItems: "flex-start", paddingTop: 22 }}
          >
            <input
              className={styles.input}
              type="text"
              placeholder="Need Proxy Approval for Design Reference"
              value={justification}
              onChange={(e) => setJustification(e.target.value)}
              aria-label="Justification For Nomination"
              style={{ height: 44 }}
            />
          </div>
        </div>

        {/* Action area: Submit right, View Policies below left */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 16 }}>
          <Button label="Submit" onClick={onSubmit} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 16 }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g>
              <path
                d="M16.875 8.65039V16.2578C16.875 16.9481 16.6309 17.5374 16.1428 18.0256C15.6546 18.5137 15.0653 18.7578 14.375 18.7578H5.625C4.93464 18.7578 4.34539 18.5137 3.85723 18.0256C3.36908 17.5374 3.125 16.9481 3.125 16.2578V3.75781C3.125 3.06746 3.36908 2.4782 3.85723 1.99005C4.34539 1.50189 4.93464 1.25781 5.625 1.25781H9.48242C9.73104 1.25785 9.97017 1.30543 10.1998 1.40055C10.4294 1.49567 10.6321 1.6311 10.8079 1.80684L16.3259 7.32485C16.5017 7.50066 16.6372 7.70338 16.7323 7.93301C16.8274 8.16265 16.8749 8.40184 16.875 8.65039Z"
                fill="#606060"
              />
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M10 1.57031C9.65482 1.57031 9.375 1.85014 9.375 2.19531V6.88281C9.375 7.40058 9.55806 7.84252 9.92417 8.20864C10.2903 8.57476 10.7322 8.75781 11.25 8.75781H15.9375C16.2827 8.75781 16.5625 8.47798 16.5625 8.13281C16.5625 7.78764 16.2827 7.50781 15.9375 7.50781H11.25C11.0774 7.50781 10.9301 7.44679 10.8081 7.32475C10.686 7.20271 10.625 7.0554 10.625 6.88281V2.19531C10.625 1.85014 10.3452 1.57031 10 1.57031ZM6.25 11.2578C6.25 11.603 6.52983 11.8828 6.875 11.8828H13.125C13.4702 11.8828 13.75 11.603 13.75 11.2578C13.75 10.9126 13.4702 10.6328 13.125 10.6328H6.875C6.52983 10.6328 6.25 10.9126 6.25 11.2578ZM6.25 14.3828C6.25 14.728 6.52983 15.0078 6.875 15.0078H13.125C13.4702 15.0078 13.75 14.728 13.75 14.3828C13.75 14.0376 13.4702 13.7578 13.125 13.7578H6.875C6.52983 13.7578 6.25 14.0376 6.25 14.3828Z"
                fill="#606060"
              />
            </g>
          </svg>
          <span style={{ color: "#606060", fontSize: 14 }}>View Policies</span>
        </div>
      </div>
    </div>
  );
};

export default Rectangle3463610; 