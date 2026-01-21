import styles from './Sidebar.module.css'

export function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <nav>
        <ul>
          <li>Dashboard</li>
          <li>Usuários</li>
          <li>Relatórios</li>
        </ul>
      </nav>
    </aside>
  )
}
