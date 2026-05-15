import styles from './page.module.css'
import Sidebar from '@/app/components/Sidebar'

export default function Me() {
    return (
        <div className={styles.aboutMe}>
            <Sidebar title="Hi! I'm Srivathsan." imageSrc="/img/splash.jpg" imageAlt="Srivathsan writing a post card" />
            <div className={styles.body}>
                <div className={styles.desc}>
                    <p>Irritatingly curious, connoisseur of 70s rock and an avid travelbug.</p>

                    <p>As a testament to the above line, I hold degrees in Information Technology from SASTRA University, Thanjavur and a Master's degree in Quantum Physics from Trinity College Dublin. I'm also a proud alumnus of one of the largest chain of schools in the world, Kendriya Vidyalaya, graduating from the Ashok Nagar branch in 2016 majoring in Computer Science.</p>

                    <p>I'm currently a research scientist in the Quantum Algorithms team at VTT, Finland where I research error mitigation techniques for superconducting qubits while not maintaining the IT infrastructure and software stack supporting the quantum computers Q5, Q50 and the upcoming 300 qubit machine.
                        My responsibilities also include maintaining the calibration of the above devices and develop the cloud service QX used to let users access the quantum computers programmatically and via LUMI, the Finnish supercomputer.
                    </p>

                    <p>I love everything fantasy - from the intricate worlds of the Cosmere (I finished the entire works of Sanderson in a year), to The Lands Between, Hallownest and Paradis (Shinzo Sasageyo!). More here. </p>
                </div>
                <div className={styles.socials}>
                    <div className={styles.steam}>
                        I usually stream my antics and shenanigans with my friends on Twitch, feel free to drop by: 
                        <a href="https://www.twitch.tv/frooos64" target="_blank" rel="noopener noreferrer" style={{ marginLeft: '10px', display: 'inline-block', verticalAlign: 'middle' }}>
                            <img src="https://cdn.simpleicons.org/twitch/9146FF" alt="Twitch" width="24" height="24" />
                        </a>
                        <a href="https://www.youtube.com/@froos64" target="_blank" rel="noopener noreferrer" style={{ marginLeft: '10px', display: 'inline-block', verticalAlign: 'middle' }}>
                            <img src="https://cdn.simpleicons.org/youtube/FF0000" alt="YouTube" width="24" height="24" />
                        </a>
                    </div>
                    <div className={styles.discord}>
                        <div className={styles.widget}>
                            <iframe src="https://discord.com/widget?id=689751377777393730&theme=dark" height="100%" sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"></iframe>
                        </div>
                        <div className={styles.infoCol}>
                            <p>I'm most probably hanging out in my Discord Server, whether playing or backseat gaming with my friends. Feel free to hop on!</p>
                            <img src="/img/card.png" alt="" srcSet="" width='70%' />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

// https://lichess.org/?user=vishalsrinath#friend