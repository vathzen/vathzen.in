import styles from "./sidebar.module.css"

type SidebarProps = {
    title: string;
    imageSrc: string;
    imageAlt?: string;
}

export default function Sidebar({
    title,
    imageSrc,
    imageAlt = "",
}: SidebarProps) {

    return (
    <div className={styles.sidebar}>
      <div className={styles.title}>{title}</div>
      <img src={imageSrc} alt={imageAlt} width="80%" style={{ borderRadius: '50%' }} />
    </div>
  );
}