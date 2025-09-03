import React from "react";
import styles from "../styles/PoweredBy.module.css"; // CSS Module for styles

const PoweredBy = ({ companyLogo, companyName, companyWebsite }) => {
  const handleRedirect = () => {
    window.open(companyWebsite, "_blank"); // Redirect to company website on click
  };

  return (
    <div className={styles.poweredByContainer} onClick={handleRedirect}>
      <img
        src={companyLogo}
        alt={`${companyName} Logo`}
        className={styles.logo}
      />
      <span className={styles.text}>Powered by {companyName}</span>
    </div>
  );
};

export default PoweredBy;
