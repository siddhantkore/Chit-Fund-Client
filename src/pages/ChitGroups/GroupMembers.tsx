import { useEffect, useState, FormEvent } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import {
  getGroupMembers,
  addMemberToGroup,
  removeMemberFromGroup,
  updateMembershipStatus,
} from '@/services/membershipService'
import { getAllUsers } from '@/services/userService'
import type { MembershipDTO, UserStatus } from '@/types/membership'
import type { UserDTO } from '@/types/user'
import type { ApiError } from '@/lib/apiError'
import { formatDate } from '@/utils/format'

function GroupMembers() {
  const { groupId } = useParams<{ groupId: string }>()
  const navigate = useNavigate()
  const [members, setMembers] = useState<MembershipDTO[]>([])
  const [allUsers, setAllUsers] = useState<UserDTO[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingUsers, setIsLoadingUsers] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [addingUserId, setAddingUserId] = useState<number | null>(null)
  const [removingUserId, setRemovingUserId] = useState<number | null>(null)

  useEffect(() => {
    if (groupId) {
      loadMembers()
      loadAllUsers()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groupId])

  async function loadMembers() {
    if (!groupId) return
    setIsLoading(true)
    setError(null)
    try {
      const data = await getGroupMembers(Number(groupId))
      setMembers(data)
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    } finally {
      setIsLoading(false)
    }
  }

  async function loadAllUsers() {
    setIsLoadingUsers(true)
    try {
      const data = await getAllUsers()
      setAllUsers(data)
    } catch {
      // Silently fail - users list is optional for add member dropdown
    } finally {
      setIsLoadingUsers(false)
    }
  }

  async function handleAddMember(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!groupId) return

    const formData = new FormData(event.currentTarget)
    const userId = Number(formData.get('userId'))

    if (!Number.isFinite(userId)) {
      setError('Please select a valid user.')
      return
    }

    setAddingUserId(userId)
    setError(null)
    try {
      await addMemberToGroup(Number(groupId), userId)
      await loadMembers()
      setShowAddForm(false)
      event.currentTarget.reset()
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    } finally {
      setAddingUserId(null)
    }
  }

  async function handleRemoveMember(userId: number) {
    if (!groupId) return

    if (!confirm('Are you sure you want to remove this member? This will also remove related loans and payments.')) {
      return
    }

    setRemovingUserId(userId)
    setError(null)
    try {
      await removeMemberFromGroup(Number(groupId), userId)
      await loadMembers()
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    } finally {
      setRemovingUserId(null)
    }
  }

  async function handleStatusChange(userId: number, status: UserStatus) {
    if (!groupId) return

    try {
      await updateMembershipStatus(Number(groupId), userId, status)
      await loadMembers()
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    }
  }

  const existingMemberIds = new Set(members.map((m) => m.userId))
  const availableUsers = allUsers.filter((u) => !existingMemberIds.has(u.id))

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Button variant="secondary" onClick={() => navigate('/app/chit-groups', { replace: true })} style={{ marginBottom: 16 }}>
          ← Back to groups
        </Button>
        <h1 style={{ margin: 0, marginBottom: 8 }}>Group Members</h1>
        <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>Manage members of this chit group.</p>
      </div>

      {error && (
        <div
          role="alert"
          style={{
            padding: '16px',
            background: 'var(--color-danger)',
            color: 'white',
            borderRadius: 8,
            marginBottom: 24,
          }}
        >
          {error}
        </div>
      )}

      <Card style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h2 style={{ margin: 0 }}>Add member</h2>
          <Button variant="secondary" onClick={() => setShowAddForm(!showAddForm)}>
            {showAddForm ? 'Cancel' : 'Add member'}
          </Button>
        </div>
        {showAddForm && (
          <form className="stack" onSubmit={handleAddMember} noValidate>
            <select
              name="userId"
              required
              disabled={isLoadingUsers || addingUserId !== null}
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
              {availableUsers.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name} (@{user.username}) - {user.role}
                </option>
              ))}
            </select>
            {availableUsers.length === 0 && (
              <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                All users are already members of this group.
              </p>
            )}
            <Button type="submit" disabled={isLoadingUsers || addingUserId !== null || availableUsers.length === 0}>
              {addingUserId !== null ? 'Adding…' : 'Add member'}
            </Button>
          </form>
        )}
      </Card>

      {isLoading && (
        <div style={{ padding: '48px 0', textAlign: 'center', color: 'var(--color-text-muted)' }}>
          Loading members…
        </div>
      )}

      {!isLoading && members.length === 0 && (
        <Card>
          <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>No members in this group yet.</p>
        </Card>
      )}

      {!isLoading && members.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {members.map((member) => (
            <Card key={member.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: 0, marginBottom: 4 }}>{member.userName}</h3>
                  <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                    Joined {formatDate(member.joinDate)}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                    Status: <strong>{member.status}</strong>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <select
                    value={member.status}
                    onChange={(e) => handleStatusChange(member.userId, e.target.value as UserStatus)}
                    style={{
                      padding: '6px 10px',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--color-border)',
                      background: 'var(--color-surface-muted)',
                      color: 'var(--color-text)',
                      fontSize: '0.85rem',
                    }}
                  >
                    <option value="ACTIVE">ACTIVE</option>
                  </select>
                  <Button
                    variant="ghost"
                    onClick={() => handleRemoveMember(member.userId)}
                    disabled={removingUserId === member.userId}
                    style={{ color: 'var(--color-danger)' }}
                  >
                    {removingUserId === member.userId ? 'Removing…' : 'Remove'}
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

export default GroupMembers

