import { UserResponse } from '../../models/profile.ts'
import { UserAvatar } from './UserAvatar.tsx'
import styles from './ProfileCard.module.css'

interface ProfileCardProps {
  user: UserResponse
  onEdit: () => void
}

export const ProfileCard = ({ user, onEdit }: ProfileCardProps) => {
  return (
    <div className={styles.card} onClick={onEdit}>
      <div className={styles.content}>
        <UserAvatar 
          photo_url={user.photo_url} 
          first_name={user.first_name} 
          last_name={user.last_name} 
        />
        
        <div className={styles.info}>
          <h3 className={styles.name}>
            {user.first_name} {user.last_name}
          </h3>
          {user.username && (
            <p className={styles.username}>
              @{user.username}
            </p>
          )}
          {user.is_premium && (
            <span className={styles.premiumBadge}>
              Premium
            </span>
          )}
        </div>
      </div>
    </div>
  )
}