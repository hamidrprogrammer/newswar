import React from 'react';
import styles from './LongevityBanner.module.css'; // Import the CSS module
import Quote from '@/assets/images/home/Quote.svg';

const LongevityBanner = ({ buttonLink = "#" }) => {
  return (
    <div className={styles.longevityBanner}>
      
      <div className={styles.longevityBannerText}>
        <h4 style={{ color: "#3FFFF8", fontWeight: "bold" }}>
          The Future of<br />Longevity is light.
        </h4>
      </div>

      <div className={styles.buttonContainer}>
        <div style={{ height: "100%", justifyContent: "flex-end", display: "flex", alignItems: "end" }}>
          <a href={buttonLink} className={styles.exploreButton}>
            Explore the bottle
          </a>
        </div>
      </div>
      
    </div>
  );
};

export default LongevityBanner;
