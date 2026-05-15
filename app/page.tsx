import Link from "next/link";

import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.outer}>
            <div className={styles.grid}>
                <img src="/img/home/top/doodle.jpg" alt="Doodle" />
                <img src="/img/home/top/speech.jpg" alt="Speech" />
                <img src="/img/home/top/moon.png" alt="Moon" />
                <img src="/img/home/top/mountain-top.png" alt="Peak" />
                <img src="/img/home/top/bungee.png" alt="Bungee" />
            </div>
            <div className={styles.appBarOuter}>
                <div className={styles.nav}>
                    <Link href="/about-me" className={styles.links}>Me</Link>
                    <a href="https://www.goodreads.com/user/show/140975390-srivathsan" target='_blank' rel="noreferrer">Books</a>
                    <a href="https://blog.vathzen.in" target='_blank' rel="noreferrer">Blog</a>
                    <a href="/docs/resume.pdf" target='_blank' rel="noreferrer" className={styles.links}>Resume</a>
                </div>
                <div className={styles.appBar}>
                    <div className={styles.inner}>
                        <div>
                            <span className={styles.name}>Sri Vathsan.</span>
                            <div className={styles.break}><br /></div>
                            <span className={styles.profession}>Quantum Physicist. Computer Scientist.</span>
                        </div>
                    </div>
                    <div className={styles.inner}>
                        <div className={styles.icons}>
                            <a href="https://github.com/vathzen" target='_blank' rel='noreferrer'><img src="https://img.icons8.com/fluent-systems-regular/36/000000/github.png" alt='github-icon' /></a>
                            <a href="https://www.linkedin.com/in/vathsan64/" target='_blank' rel='noreferrer'><img src="https://img.icons8.com/metro/36/000000/linkedin.png" alt='linkedin-icon' /></a>
                            <div id={styles.contact}><a href="mailto:srivats64@gmail.com" target='_blank' rel='noreferrer'>contact</a></div>
                        </div>
                    </div>
                </div>
                <div className={styles.nav}>
                    <Link href="/projects" className={styles.links}>Projects<sup className={styles.sup}>WIP</sup></Link>
                    <Link href="/experience" className={styles.links}>Experience</Link>
                    <Link href="" className={styles.links}>Interests<sup className={styles.sup}>soon</sup></Link>
                    <Link href="" className={styles.links}>Designs<sup className={styles.sup}>soon</sup></Link>
                </div>
            </div>
            <div className={styles.grid + ' ' + styles.lower}>
                <img src="/img/home/bottom/pp.jpg" alt="Profile Pic" />
                <img src="/img/home/bottom/mountain-foot.png" alt="Cloud View" />
                <img src="/img/home/bottom/session.jfif" alt="Git Session" />
                <img src="/img/home/bottom/snow.jpg" alt="Snowfall" />
                <img src="/img/home/bottom/bookmark.jpeg" alt="Bookmark" />
                <img src="/img/home/bottom/rainbow.jpg" alt="Rainbow" />
            </div>
        </div>
  );
}
