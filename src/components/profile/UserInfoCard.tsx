import { UserResponse } from '../../models/profile.ts'
import { UserAvatar } from './UserAvatar.tsx'
import styles from './UserInfoCard.module.css'

interface UserInfoCardProps {
  user: UserResponse
}

export const UserInfoCard = ({ user }: UserInfoCardProps) => {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <UserAvatar 
          photo_url={user.photo_url} 
          first_name={user.first_name} 
          last_name={user.last_name} 
        />
        <div className={styles.userInfo}>
          <h2 className={styles.name}>
            {user.first_name} {user.last_name}
          </h2>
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

      <div className={styles.details}>
        <p><strong>ID:</strong> {user.id}</p>
        <p><strong>Telegram ID:</strong> {user.telegram_id}</p>
        <p><strong>Язык:</strong> {user.language_code || 'Не указан'}</p>
        <p><strong>Группа:</strong> {user.group || 'user'}</p>
        <p><strong>Часовой пояс:</strong> {user.timezone || 'Не указан'}</p>
        <p><strong>Дата регистрации:</strong> {new Date(user.created_at).toLocaleDateString()}</p>
      </div>
    </div>
  )
}