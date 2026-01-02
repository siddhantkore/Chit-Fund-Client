import { useEffect, useState } from 'react'
import Card from '@/components/ui/Card'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import EmptyState from '@/components/ui/EmptyState'
import ErrorState from '@/components/ui/ErrorState'
import { getUserMemberships } from '@/services/membershipService'
import { useAuth } from '@/hooks/useAuth'
import type { MembershipDTO } from '@/types/membership'
import type { ApiError } from '@/lib/apiError'
import { formatDate } from '@/utils/format'
import Button from '@/components/ui/Button'

function MyMemberships() {
  const { user } = useAuth()
  const [memberships, setMemberships] = useState<MembershipDTO[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (user) {
      loadMemberships()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user])

  async function loadMemberships() {
    if (!user) return
    setIsLoading(true)
    setError(null)
    try {
      const data = await getUserMemberships(user.id)
      // Ensure we have an array response; some backends may return an object
      if (Array.isArray(data)) {
        setMemberships(data)
      } else if (data && Array.isArray((data as any).memberships)) {
        setMemberships((data as any).memberships)
      } else {
        setMemberships([])
      }
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, marginBottom: 8 }}>My Groups</h1>
        <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
          All chit groups you are a member of, with membership details and status.
        </p>
      </div>

      {isLoading && (
        <div style={{ padding: '48px 0', textAlign: 'center' }}>
          <LoadingSpinner size="lg" label="Loading memberships…" />
        </div>
      )}

      {error && !isLoading && (
        <ErrorState message={error} onRetry={loadMemberships} />
      )}

      {!isLoading && !error && memberships.length === 0 && (
        <Card>
          <EmptyState
            title="No memberships"
            message="You are not a member of any chit groups yet. Contact an administrator to join a group."
          />
        </Card>
      )}

      {!isLoading && !error && memberships.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {memberships.map((membership) => (
            <Card key={membership.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: 0, marginBottom: 4 }}>{membership.chitGroupName}</h3>
                  <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                    {membership.chitGroupCode}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                    Joined {formatDate(membership.joinDate)} • Status: <strong>{membership.status}</strong>
                  </div>
                </div>
                <div>
                  <Button as="a" href={`/app/chit-groups/${membership.chitGroupId}`} variant="secondary">
                    View group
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

export default MyMemberships

