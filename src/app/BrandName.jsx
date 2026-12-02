import styles from './BrandName.module.css'

/** O nome do guia, escrito junto e com o "UI" em vermelho. */
export default function BrandName() {
  return (
    <span className={styles.name}>
      conceitos<span className={styles.ui}>UI</span>
    </span>
  )
}
