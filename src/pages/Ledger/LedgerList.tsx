import { useEffect, useState } from 'react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import EmptyState from '@/components/ui/EmptyState'
import ErrorState from '@/components/ui/ErrorState'
import {
  getAllLedgerRecords,
  getLedgerByGroup,
  getLedgerByUser,
  getLedgerByUserAndGroup,
} from '@/services/ledgerService'
import { getAllChitGroups } from '@/services/chitGroupService'
import { getAllUsers } from '@/services/userService'
import { useAuth } from '@/hooks/useAuth'
import type { LedgerDTO } from '@/types/ledger'
import type { ChitGroupDTO } from '@/types/chitGroup'
import type { UserDTO } from '@/types/user'
import type { ApiError } from '@/lib/apiError'
import { formatCurrency, formatDate } from '@/utils/format'

function LedgerList() {
  const { user } = useAuth()
  const [entries, setEntries] = useState<LedgerDTO[]>([])
  const [groups, setGroups] = useState<ChitGroupDTO[]>([])
  const [users, setUsers] = useState<UserDTO[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filterType, setFilterType] = useState<'all' | 'group' | 'user' | 'user-group'>('all')
  const [selectedGroupId, setSelectedGroupId] = useState<number | ''>('')
  const [selectedUserId, setSelectedUserId] = useState<number | ''>(user?.id || '')

  useEffect(() => {
    loadGroups()
    loadUsers()
  }, [])

  useEffect(() => {
    loadEntries()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterType, selectedGroupId, selectedUserId])

  async function loadEntries() {
    setIsLoading(true)
    setError(null)
    try {
      let data: LedgerDTO[]
      if (filterType === 'all') {
        data = await getAllLedgerRecords()
      } else if (filterType === 'group' && selectedGroupId) {
        data = await getLedgerByGroup(Number(selectedGroupId))
      } else if (filterType === 'user' && selectedUserId) {
        data = await getLedgerByUser(Number(selectedUserId))
      } else if (filterType === 'user-group' && selectedGroupId && selectedUserId) {
        data = await getLedgerByUserAndGroup(Number(selectedUserId), Number(selectedGroupId))
      } else {
        data = []
      }
      if(Array.isArray(data)) {
        setEntries(data)
      } else if (data && Array.isArray((data as any).entries)) {
        setEntries((data as any).entries)
      } else {
        setEntries([])
      }
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    } finally {
      setIsLoading(false)
    }
  }

  async function loadGroups() {
    try {
      const data = await getAllChitGroups()
      setGroups(data)
    } catch {
      // Silently fail
    }
  }

  async function loadUsers() {
    try {
      const data = await getAllUsers()
      setUsers(data)
    } catch {
      // Silently fail
    }
  }

  const totalCredit = entries.filter((e) => e.entryType === 'CREDIT').reduce((sum, e) => sum + e.amount, 0)
  const totalDebit = entries.filter((e) => e.entryType === 'DEBIT').reduce((sum, e) => sum + e.amount, 0)
  const balance = totalCredit - totalDebit

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, marginBottom: 8 }}>Ledger</h1>
        <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
          View ledger entries with filtering by group and user. All entries are ordered chronologically.
        </p>
      </div>

      <Card style={{ marginBottom: 24 }}>
        <div className="stack">
          <div>
            <label style={{ display: 'block', marginBottom: 8, fontSize: '0.9rem', fontWeight: 600 }}>
              Filter by
            </label>
            <select
              value={filterType}
              onChange={(e) => {
                setFilterType(e.target.value as 'all' | 'group' | 'user' | 'user-group')
                setSelectedGroupId('')
                if (e.target.value !== 'user' && e.target.value !== 'user-group') {
                  setSelectedUserId(user?.id || '')
                }
              }}
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)',
                background: 'var(--color-surface-muted)',
                color: 'var(--color-text)',
                fontSize: 'var(--text-md)',
              }}
            >
              <option value="all">All entries</option>
              <option value="group">By group</option>
              <option value="user">By user</option>
              <option value="user-group">By user and group</option>
            </select>
          </div>

          {filterType === 'group' && (
            <div>
              <label style={{ display: 'block', marginBottom: 8, fontSize: '0.9rem', fontWeight: 600 }}>
                Select group
              </label>
              <select
                value={selectedGroupId}
                onChange={(e) => setSelectedGroupId(e.target.value ? Number(e.target.value) : '')}
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)',
                  background: 'var(--color-surface-muted)',
                  color: 'var(--color-text)',
                  fontSize: 'var(--text-md)',
                }}
              >
                <option value="">Select a group...</option>
                {groups.map((group) => (
                  <option key={group.id} value={group.id}>
                    {group.name} ({group.groupCode})
                  </option>
                ))}
              </select>
            </div>
          )}

          {filterType === 'user' && (
            <div>
              <label style={{ display: 'block', marginBottom: 8, fontSize: '0.9rem', fontWeight: 600 }}>
                Select user
              </label>
              <select
                value={selectedUserId}
                onChange={(e) => setSelectedUserId(e.target.value ? Number(e.target.value) : '')}
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)',
                  background: 'var(--color-surface-muted)',
                  color: 'var(--color-text)',
                  fontSize: 'var(--text-md)',
                }}
              >
                <option value="">Select a user...</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} (@{u.username})
                  </option>
                ))}
              </select>
            </div>
          )}

          {filterType === 'user-group' && (
            <>
              <div>
                <label style={{ display: 'block', marginBottom: 8, fontSize: '0.9rem', fontWeight: 600 }}>
                  Select user
                </label>
                <select
                  value={selectedUserId}
                  onChange={(e) => setSelectedUserId(e.target.value ? Number(e.target.value) : '')}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)',
                    background: 'var(--color-surface-muted)',
                    color: 'var(--color-text)',
                    fontSize: 'var(--text-md)',
                  }}
                >
                  <option value="">Select a user...</option>
                  {users.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} (@{u.username})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 8, fontSize: '0.9rem', fontWeight: 600 }}>
                  Select group
                </label>
                <select
                  value={selectedGroupId}
                  onChange={(e) => setSelectedGroupId(e.target.value ? Number(e.target.value) : '')}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)',
                    background: 'var(--color-surface-muted)',
                    color: 'var(--color-text)',
                    fontSize: 'var(--text-md)',
                  }}
                >
                  <option value="">Select a group...</option>
                  {groups.map((group) => (
                    <option key={group.id} value={group.id}>
                      {group.name} ({group.groupCode})
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}
        </div>
      </Card>

      {isLoading && (
        <div style={{ padding: '48px 0', textAlign: 'center' }}>
          <LoadingSpinner size="lg" label="Loading ledger entries…" />
        </div>
      )}

      {error && !isLoading && (
        <ErrorState message={error} onRetry={loadEntries} />
      )}

      {!isLoading && !error && entries.length > 0 && (
        <>
          <Card style={{ marginBottom: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 16 }}>
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Total Credit</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-success)' }}>
                  {formatCurrency(totalCredit)}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Total Debit</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-danger)' }}>
                  {formatCurrency(totalDebit)}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Balance</div>
                <div
                  style={{
                    fontSize: '1.2rem',
                    fontWeight: 700,
                    color: balance >= 0 ? 'var(--color-success)' : 'var(--color-danger)',
                  }}
                >
                  {formatCurrency(balance)}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Entries</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>{entries.length}</div>
              </div>
            </div>
          </Card>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {entries.map((entry) => (
              <Card key={entry.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                      <span
                        style={{
                          padding: '4px 8px',
                          borderRadius: 4,
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          background: entry.entryType === 'CREDIT' ? 'var(--color-success)' : 'var(--color-danger)',
                          color: 'white',
                        }}
                      >
                        {entry.entryType}
                      </span>
                      <h3 style={{ margin: 0 }}>{formatCurrency(entry.amount)}</h3>
                    </div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                      {entry.chitGroupName} • {entry.userName}
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                      Date: {formatDate(entry.entryDate)}
                      {entry.referenceId && ` • Reference: ${entry.referenceId}`}
                    </div>
                    {entry.remark && (
                      <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Remark: {entry.remark}</div>
                    )}
                  </div>
                  <div>
                    <Button as="a" href={`/app/ledger/${entry.id}`} variant="secondary">
                      View
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}

      {!isLoading && !error && (filterType === 'all' || (filterType === 'group' && selectedGroupId) || (filterType === 'user' && selectedUserId) || (filterType === 'user-group' && selectedGroupId && selectedUserId)) && entries.length === 0 && (
        <Card>
          <EmptyState
            title="No ledger entries found"
            message="No ledger entries match your selected filters."
          />
        </Card>
      )}
    </div>
  )
}

export default LedgerList

