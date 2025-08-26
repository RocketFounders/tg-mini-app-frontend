import styles from './UserAvatar.module.css'

interface UserAvatarProps {
  photo_url?: string | null
  first_name: string
  last_name: string | null
}

export const UserAvatar = ({ photo_url, first_name, last_name }: UserAvatarProps) => {
  return (
    <div className={styles.avatarContainer}>
      {photo_url ? (
        <img 
          src={photo_url} 
          alt="Profile" 
          className={styles.avatar}
        />
      ) : (
        <div className={styles.avatarPlaceholder}>
          {first_name[0]}{last_name?.[0]}
        </div>
      )}
    </div>
  )
}