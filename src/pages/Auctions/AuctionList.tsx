import { useEffect, useState } from 'react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import EmptyState from '@/components/ui/EmptyState'
import ErrorState from '@/components/ui/ErrorState'
import { getAuctionsByGroup, getAuctionsByWinner } from '@/services/auctionService'
import { getAllChitGroups } from '@/services/chitGroupService'
import { getAllUsers } from '@/services/userService'
import { useToast } from '@/components/ui/ToastContainer'
import type { AuctionDTO } from '@/types/auction'
import type { ChitGroupDTO } from '@/types/chitGroup'
import type { UserDTO } from '@/types/user'
import type { ApiError } from '@/lib/apiError'
import { formatCurrency, formatDate } from '@/utils/format'

function AuctionList() {
  const { showToast } = useToast()
  const [auctions, setAuctions] = useState<AuctionDTO[]>([])
  const [groups, setGroups] = useState<ChitGroupDTO[]>([])
  const [users, setUsers] = useState<UserDTO[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filterType, setFilterType] = useState<'group' | 'winner' | 'all'>('all')
  const [selectedGroupId, setSelectedGroupId] = useState<number | ''>('')
  const [selectedUserId, setSelectedUserId] = useState<number | ''>('')
  const [deletingId, setDeletingId] = useState<number | null>(null)

  async function loadAuctions() {
    setIsLoading(true)
    setError(null)
    try {
      let data: AuctionDTO[] | undefined
      if (filterType === 'group' && selectedGroupId) {
        data = await getAuctionsByGroup(Number(selectedGroupId))
        // setAuctions(data)
      } else if (filterType === 'winner' && selectedUserId) {
        data = await getAuctionsByWinner(Number(selectedUserId))
        // setAuctions(data)
      } else {
        setAuctions([])
        return
      }

      if(Array.isArray(data)) {
        setAuctions(data)
      } else if (data && Array.isArray((data as any).auctions)) {
        setAuctions((data as any).auctions)
      } else {
        setAuctions([])
      }
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadGroups()
    loadUsers()
  }, [])

  useEffect(() => {
    loadAuctions()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterType, selectedGroupId, selectedUserId])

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

  async function handleDelete(auctionId: number) {
    if (!confirm('Are you sure you want to delete this auction? This action cannot be undone.')) {
      return
    }

    setDeletingId(auctionId)
    try {
      const { deleteAuction } = await import('@/services/auctionService')
      await deleteAuction(auctionId)
      showToast('Auction deleted successfully', 'success')
      await loadAuctions()
    } catch (e) {
      const apiError = e as ApiError
      showToast(`Failed to delete auction: ${apiError.message}`, 'error')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ margin: 0, marginBottom: 8 }}>Auctions</h1>
          <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>View and manage auction records.</p>
        </div>
        <Button as="a" href="/app/auctions/new">
          Create auction
        </Button>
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
                setFilterType(e.target.value as 'group' | 'winner' | 'all')
                setSelectedGroupId('')
                setSelectedUserId('')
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
              <option value="all">All auctions</option>
              <option value="group">By group</option>
              <option value="winner">By winner</option>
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

          {filterType === 'winner' && (
            <div>
              <label style={{ display: 'block', marginBottom: 8, fontSize: '0.9rem', fontWeight: 600 }}>
                Select winner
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
        </div>
      </Card>

      {isLoading && (
        <div style={{ padding: '48px 0', textAlign: 'center' }}>
          <LoadingSpinner size="lg" label="Loading auctions…" />
        </div>
      )}

      {error && !isLoading && (
        <ErrorState message={error} onRetry={loadAuctions} />
      )}

      {!isLoading && !error && filterType === 'all' && (
        <Card>
          <EmptyState message="Please select a filter above to view auctions." />
        </Card>
      )}

      {!isLoading && !error && filterType !== 'all' && auctions.length === 0 && (
        <Card>
          <EmptyState
            title="No auctions found"
            message="No auction records match your selected filter."
          />
        </Card>
      )}

      {!isLoading && !error && auctions.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {auctions.map((auction) => (
            <Card key={auction.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: 0, marginBottom: 4 }}>{auction.chitGroupName}</h3>
                  <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                    Month: {auction.month} • Winner: {auction.winningMemberName}
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                    Winning amount: {formatCurrency(auction.winningAmount)} • Commission:{' '}
                    {formatCurrency(auction.commission)}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                    Auction date: {formatDate(auction.auctionDate)}
                    {auction.remark && ` • ${auction.remark}`}
                  </div>
                </div>
                <div>
                  <Button
                    variant="ghost"
                    onClick={() => handleDelete(auction.id)}
                    disabled={deletingId === auction.id}
                    style={{ color: 'var(--color-danger)' }}
                  >
                    {deletingId === auction.id ? 'Deleting…' : 'Delete'}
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

export default AuctionList

