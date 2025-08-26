import { useState } from 'react'
import { Spinner } from '@telegram-apps/telegram-ui'
import { useUser, useUpdateUser } from '../hooks/useProfile.ts'
import { UserUpdateRequest } from '../models/profile.ts'
import { SocialNetworksList } from '../components/profile/SocialNetworksList.tsx'
import { UserInfoCard } from '../components/profile/UserInfoCard.tsx'
import { SocialEditForm } from '../components/profile/SocialEditForm.tsx'
import styles from './ProfilePage.module.css'

export const ProfilePage = () => {
  const { data: user, isLoading, error } = useUser()
  const updateUserMutation = useUpdateUser()

  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState<UserUpdateRequest>({
    instagram: '',
    telegram_channel: '',
    website: '',
    other_social: ''
  })

  if (isLoading) {
    return (
      <div className={styles.loadingContainer}>
        <Spinner size="m" />
      </div>
    )
  }

  if (error || !user) {
    return (
      <div className={styles.errorContainer}>
        Ошибка загрузки профиля
      </div>
    )
  }

  const handleEdit = () => {
    setFormData({
      instagram: user.instagram || '',
      telegram_channel: user.telegram_channel || '',
      website: user.website || '',
      other_social: user.other_social || ''
    })
    setIsEditing(true)
  }

  const handleSave = () => {
    updateUserMutation.mutate(formData, {
      onSuccess: () => {
        setIsEditing(false)
      }
    })
  }

  const handleCancel = () => {
    setIsEditing(false)
    setFormData({
      instagram: '',
      telegram_channel: '',
      website: '',
      other_social: ''
    })
  }

  const handleInputChange = (field: keyof UserUpdateRequest, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value || null
    }))
  }

  return (
    <div className={styles.container}>
      <UserInfoCard user={user} />

      <div className={styles.profileCard}>
        <div className={styles.socialSection}>
          <h3>Социальные сети</h3>
          
          {isEditing ? (
            <SocialEditForm
              formData={formData}
              onInputChange={handleInputChange}
              onSave={handleSave}
              onCancel={handleCancel}
              isLoading={updateUserMutation.isPending}
            />
          ) : (
            <div className={styles.socialDisplay}>
              <div>
                <strong>Instagram:</strong> {user.instagram || 'Не указан'}
              </div>
              <div>
                <strong>Telegram канал:</strong> {user.telegram_channel || 'Не указан'}
              </div>
              <div>
                <strong>Веб-сайт:</strong> {user.website || 'Не указан'}
              </div>
              <div>
                <strong>Другие соц. сети:</strong> {user.other_social || 'Не указаны'}
              </div>
              
              <button
                onClick={handleEdit}
                className={styles.editButton}
              >
                Редактировать
              </button>
            </div>
          )}
        </div>
      </div>

      <SocialNetworksList
        instagram={user.instagram}
        telegram_channel={user.telegram_channel}
        website={user.website}
        other_social={user.other_social}
      />
    </div>
  )
}