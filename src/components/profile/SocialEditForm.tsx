import { UserUpdateRequest } from '../../models/profile.ts'
import styles from './SocialEditForm.module.css'

interface SocialEditFormProps {
  formData: UserUpdateRequest
  onInputChange: (field: keyof UserUpdateRequest, value: string) => void
  onSave: () => void
  onCancel: () => void
  isLoading?: boolean
}

export const SocialEditForm = ({ 
  formData, 
  onInputChange, 
  onSave, 
  onCancel, 
  isLoading 
}: SocialEditFormProps) => {
  return (
    <div>
      <div className={styles.formGroup}>
        <label className={styles.label}>Instagram:</label>
        <input
          type="text"
          value={formData.instagram || ''}
          onChange={(e) => onInputChange('instagram', e.target.value)}
          placeholder="Ваш Instagram"
          className={styles.input}
        />
      </div>
      
      <div className={styles.formGroup}>
        <label className={styles.label}>Telegram канал:</label>
        <input
          type="text"
          value={formData.telegram_channel || ''}
          onChange={(e) => onInputChange('telegram_channel', e.target.value)}
          placeholder="Ваш Telegram канал"
          className={styles.input}
        />
      </div>
      
      <div className={styles.formGroup}>
        <label className={styles.label}>Веб-сайт:</label>
        <input
          type="text"
          value={formData.website || ''}
          onChange={(e) => onInputChange('website', e.target.value)}
          placeholder="Ваш веб-сайт"
          className={styles.input}
        />
      </div>
      
      <div className={styles.formGroup}>
        <label className={styles.label}>Другие соц. сети:</label>
        <input
          type="text"
          value={formData.other_social || ''}
          onChange={(e) => onInputChange('other_social', e.target.value)}
          placeholder="Другие социальные сети"
          className={styles.input}
        />
      </div>
      
      <div className={styles.buttonGroup}>
        <button
          onClick={onSave}
          disabled={isLoading}
          className={styles.saveButton}
        >
          {isLoading ? 'Сохранение...' : 'Сохранить'}
        </button>
        <button
          onClick={onCancel}
          className={styles.cancelButton}
        >
          Отмена
        </button>
      </div>
    </div>
  )
}