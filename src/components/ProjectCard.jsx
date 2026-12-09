import LegacyBadge from './LegacyBadge.jsx';
import styles from './ProjectCard.module.css';

const ProjectCard = ({ title, course, status, description, mode, onOpen, children }) => {
  let badgeStyle;
  if (status === 'Completed') {
    badgeStyle = { background: '#1f7a4d', color: '#ffffff' };
  } else {
    badgeStyle = { background: '#F2A900', color: '#12294a' };
  }

  const cardStyle = {
    borderColor: mode === 'dark' ? 'rgba(146, 183, 166, 0.45)' : 'rgba(0, 51, 102, 0.3)',
  };

  return (
    <article className={styles.card} style={cardStyle}>
      <div className={styles.bar} />
      <div className={styles.body}>
        <h2 className={styles.name}>{title}</h2>
        <p className={styles.meta}>
          <span className={styles.status} style={badgeStyle}>
            {status}
          </span>
          <LegacyBadge label={course} />
        </p>
        <p>{description}</p>
        {children}
        <button type="button" className="btn" onClick={onOpen}>
          View details
        </button>
      </div>
    </article>
  );
};

export default ProjectCard;