import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import EmptyState from '@/components/ui/EmptyState'
import ErrorState from '@/components/ui/ErrorState'
import {
  getAllChitGroups,
  searchChitGroupsByName,
  getChitGroupsByStatus,
  deleteChitGroup,
} from '@/services/chitGroupService'
import { useToast } from '@/components/ui/ToastContainer'
import type { ChitGroupDTO, ChitGroupStatus } from '@/types/chitGroup'
import type { ApiError } from '@/lib/apiError'
import { formatCurrency, formatDate } from '@/utils/format'

const statusOptions: ChitGroupStatus[] = ['ACTIVE', 'PENDING', 'COMPLETED', 'INACTIVE']

function ChitGroupList() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [groups, setGroups] = useState<ChitGroupDTO[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<ChitGroupStatus | ''>('')
  const [deletingId, setDeletingId] = useState<number | null>(null)

  useEffect(() => {
    loadGroups()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter])

  async function loadGroups() {
    setIsLoading(true)
    setError(null)
    try {
      let data: ChitGroupDTO[]
      if (statusFilter) {
        data = await getChitGroupsByStatus(statusFilter)
      } else {
        data = await getAllChitGroups()
      }
      if(Array.isArray(data)) {
        setGroups(data)
      } else if (data && Array.isArray((data as any).groups)) {
        setGroups((data as any).groups)
      } else {
        setGroups([])
      }
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    } finally {
      setIsLoading(false)
    }
  }

  async function handleSearch() {
    if (!searchQuery.trim()) {
      loadGroups()
      return
    }

    setIsLoading(true)
    setError(null)
    try {
      const data = await searchChitGroupsByName(searchQuery.trim())
      setGroups(data)
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    } finally {
      setIsLoading(false)
    }
  }

  async function handleDelete(groupId: number) {
    if (!confirm('Are you sure you want to delete this chit group? This will cascade delete related records.')) {
      return
    }

    setDeletingId(groupId)
    try {
      await deleteChitGroup(groupId)
      showToast('Chit group deleted successfully', 'success')
      await loadGroups()
    } catch (e) {
      const apiError = e as ApiError
      showToast(`Failed to delete chit group: ${apiError.message}`, 'error')
    } finally {
      setDeletingId(null)
    }
  }

  const filteredGroups = groups.filter((group) => {
    if (statusFilter && group.status !== statusFilter) return false
    if (searchQuery.trim() && !group.name.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ margin: 0, marginBottom: 8 }}>Chit Groups</h1>
          <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>Manage all chit groups in the system.</p>
        </div>
        <Link to="/app/chit-groups/new" style={{ textDecoration: 'none' }}>
          <Button>Create group</Button>
        </Link>
      </div>

      <Card style={{ marginBottom: 24 }}>
        <div className="stack">
          <div className="home-grid">
            <div>
              <Input
                placeholder="Search by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSearch()
                  }
                }}
              />
            </div>
            <div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as ChitGroupStatus | '')}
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
                <option value="">All statuses</option>
                {statusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <Button variant="secondary" onClick={handleSearch}>
            Search
          </Button>
        </div>
      </Card>

      {isLoading && (
        <div style={{ padding: '48px 0', textAlign: 'center' }}>
          <LoadingSpinner size="lg" label="Loading chit groups…" />
        </div>
      )}

      {error && !isLoading && (
        <ErrorState message={error} onRetry={loadGroups} />
      )}

      {!isLoading && !error && filteredGroups.length === 0 && (
        <Card>
          <EmptyState
            title="No chit groups found"
            message={searchQuery || statusFilter ? "No chit groups match your filters." : "No chit groups have been created yet."}
            action={
              !searchQuery && !statusFilter
                ? {
                    label: 'Create group',
                    onClick: () => {
                      navigate('/app/chit-groups/new')
                    },
                  }
                : undefined
            }
          />
        </Card>
      )}

      {!isLoading && !error && filteredGroups.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filteredGroups.map((group) => (
            <Card key={group.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                    <h3 style={{ margin: 0 }}>{group.name}</h3>
                    <span
                      style={{
                        padding: '4px 8px',
                        borderRadius: 4,
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        background:
                          group.status === 'ACTIVE'
                            ? 'var(--color-success)'
                            : group.status === 'COMPLETED'
                              ? 'var(--color-accent)'
                              : group.status === 'PENDING'
                                ? 'var(--color-warning)'
                                : 'var(--color-surface-muted)',
                        color: group.status === 'INACTIVE' ? 'var(--color-text-muted)' : 'white',
                      }}
                    >
                      {group.status}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                    {group.groupCode} • {formatCurrency(group.monthlyAmount)}/month • {group.duration} months •{' '}
                    {group.totalMembers} members
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                    Started {formatDate(group.startDate)}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Button as="a" href={`/app/chit-groups/${group.id}`} variant="secondary">
                    View
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => handleDelete(group.id)}
                    disabled={deletingId === group.id}
                    style={{ color: 'var(--color-danger)' }}
                  >
                    {deletingId === group.id ? 'Deleting…' : 'Delete'}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default ChitGroupList

