import { useEffect, useState } from 'react'
import { fetchUsers } from '../../services/userService'
import type { User } from '../../types/User'
import styles from './Dashboard.module.css'

export function Dashboard() {
  const [users, setUsers] = useState<User[]>([])
  const [filteredUsers, setFilteredUsers] = useState<User[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadUsers() {
      try {
        const data = await fetchUsers()
        setUsers(data)
        setFilteredUsers(data)
      } catch {
        setError('Erro ao carregar usuários')
      } finally {
        setLoading(false)
      }
    }

    loadUsers()
  }, [])

  useEffect(() => {
    const filtered = users.filter(user =>
      user.name.toLowerCase().includes(search.toLowerCase())
    )

    setFilteredUsers(filtered)
  }, [search, users])

  if (loading) {
    return <p>Carregando usuários...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  return (
    <div className={styles.dashboard}>
      <h2>Usuários</h2>

      <input
        type="text"
        placeholder="Buscar usuário pelo nome..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className={styles.search}
      />

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Email</th>
            <th>Telefone</th>
            <th>Website</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map(user => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.website}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
