import React from 'react';
import styles from "../styles/topbar.module.css";
import { Search, Person, Chat, Notifications } from "@material-ui/icons";
import { Link } from "react-router-dom"

export default function Topbar() {
    const PF = process.env.REACT_APP_PUBLIC_FOLDER;
    return (
        <div className={styles.topbarContainer}>
            <div className={styles.topbarLeft}>
                <Link to="/" style={{ textDecoration: "none" }}>
                    <span className={styles.logo}>CSUN Networking</span>
                </Link>
            </div>
            <div className={styles.topbarCenter}>
                <div className={styles.searchBar}>
                    <Search className={styles.searchIcon} />
                    <input placeholder="Search for your fellow matadors!" className={styles.searchInput} />
                </div>
            </div>
            <div className={styles.topbarRight}>
                <div className={styles.topbarLink}>
                    <Link to="/" style={{ textDecoration: "none" }}>
                        <span className={styles.topbarLink}>Homepage</span>
                    </Link>
                </div>

                <div className={styles.topbarIcons}>
                    <div className={styles.topbarIconItem}>
                        <Person />
                        <span className={styles.topbarIconBadge}></span>
                    </div>
                    <div className={styles.topbarIconItem}>
                        <Chat />
                        <span className={styles.topbarIconBadge}></span>
                    </div>
                    <div className={styles.topbarIconItem}>
                        <Notifications />
                        <span className={styles.topbarIconBadge}></span>
                    </div>
                </div>
                <img src={PF + "blank-profile-picture.png"} alt="" className={styles.topbarImg} />
            </div>
        </div >
    )
}
