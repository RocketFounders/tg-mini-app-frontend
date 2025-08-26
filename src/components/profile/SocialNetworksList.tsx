import { ExternalLink } from 'lucide-react'
import styles from './SocialNetworksList.module.css'

interface SocialNetworksListProps {
  instagram?: string | null
  telegram_channel?: string | null
  website?: string | null
  other_social?: string | null
}

export const SocialNetworksList = ({ instagram, telegram_channel, website, other_social }: SocialNetworksListProps) => {
  const socialNetworks = [
    { name: 'Instagram', value: instagram, icon: '📸', url: instagram ? `https://instagram.com/${instagram}` : null },
    { name: 'Telegram канал', value: telegram_channel, icon: '📱', url: telegram_channel },
    { name: 'Веб-сайт', value: website, icon: '🌐', url: website },
    { name: 'Другие соц. сети', value: other_social, icon: '🔗', url: other_social },
  ].filter(social => social.value)

  return (
    <div>
      <h2 className={styles.title}>
        Социальные сети
      </h2>

      {socialNetworks.length === 0 ? (
        <div className={styles.emptyState}>
          <p className={styles.emptyText}>
            Социальные сети не добавлены
          </p>
        </div>
      ) : (
        <div className={styles.list}>
          {socialNetworks.map((social, index) => (
            <div key={index} className={styles.item}>
              <div className={styles.itemContent}>
                <span className={styles.icon}>
                  {social.icon}
                </span>
                
                <div className={styles.itemInfo}>
                  <div className={styles.itemName}>
                    {social.name}
                  </div>
                  <div className={styles.itemValue}>
                    {social.value}
                  </div>
                </div>

                {social.url && (
                  <button
                    onClick={() => window.open(social.url!, '_blank')}
                    className={styles.linkButton}
                  >
                    <ExternalLink size={18} color="var(--tgui--text_color)" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}