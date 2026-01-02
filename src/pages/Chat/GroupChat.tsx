import { useEffect, useState, useRef, type FormEvent } from 'react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { getMessagesForGroup, getRecentMessages, sendMessage } from '@/services/chatService'
import { getAllChitGroups } from '@/services/chitGroupService'
import { useAuth } from '@/hooks/useAuth'
import type { GroupChatMessageDTO } from '@/types/chat'
import type { ChitGroupDTO } from '@/types/chitGroup'
import type { ApiError } from '@/lib/apiError'

function GroupChat() {
  const { user } = useAuth()
  const [groups, setGroups] = useState<ChitGroupDTO[]>([])
  const [selectedGroupId, setSelectedGroupId] = useState<number | ''>('')
  const [messages, setMessages] = useState<GroupChatMessageDTO[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [messageContent, setMessageContent] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const pollIntervalRef = useRef<number | null>(null)
  const lastMessageIdRef = useRef<number | null>(null)

  useEffect(() => {
    loadGroups()
  }, [])

  useEffect(() => {
    if (selectedGroupId) {
      loadInitialMessages()
      startPolling()
      return () => stopPolling()
    } else {
      setMessages([])
      stopPolling()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedGroupId])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  async function loadGroups() {
    try {
      const data = await getAllChitGroups()
      if(Array.isArray(data)) {
        setGroups(data)
      } else if (data && Array.isArray((data as any).groups)) {
        setGroups((data as any).groups)
      } else {
        setGroups([])
      }
    } catch {
      // Silently fail
    }
  }

  async function loadInitialMessages() {
    if (!selectedGroupId) return
    setIsLoading(true)
    setError(null)
    try {
      const data = await getMessagesForGroup(Number(selectedGroupId))
      setMessages(data)
      lastMessageIdRef.current = data.length > 0 ? data[data.length - 1].id : null
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    } finally {
      setIsLoading(false)
    }
  }

  async function pollRecentMessages() {
    if (!selectedGroupId) return

    try {
      const recent = await getRecentMessages(Number(selectedGroupId), lastMessageIdRef.current || undefined)
      if (recent.length > 0) {
        setMessages((prev) => [...prev, ...recent])
        lastMessageIdRef.current = recent[recent.length - 1].id
      }
    } catch {
      // Silently fail polling errors
    }
  }

  function startPolling() {
    stopPolling()
    pollIntervalRef.current = window.setInterval(pollRecentMessages, 3000) // Poll every 3 seconds
  }

  function stopPolling() {
    if (pollIntervalRef.current) {
      clearInterval(pollIntervalRef.current)
      pollIntervalRef.current = null
    }
  }

  function scrollToBottom() {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  async function handleSendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!selectedGroupId || !user || !messageContent.trim()) return

    setIsSending(true)
    setError(null)
    try {
      const sent = await sendMessage(Number(selectedGroupId), user.id, messageContent.trim())
      setMessages((prev) => [...prev, sent])
      lastMessageIdRef.current = sent.id
      setMessageContent('')
      scrollToBottom()
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    } finally {
      setIsSending(false)
    }
  }

  if (!user) {
    return (
      <div>
        <p style={{ color: 'var(--color-text-muted)' }}>Please sign in to use group chat.</p>
      </div>
    )
  }

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, marginBottom: 8 }}>Group Chat</h1>
        <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
          Private chat area for each chit group. Only group members can participate.
        </p>
      </div>

      <Card style={{ marginBottom: 16 }}>
        <div className="stack">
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
        </div>
      </Card>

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

      {!selectedGroupId && (
        <Card>
          <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>Please select a group to view and participate in chat.</p>
        </Card>
      )}

      {selectedGroupId && (
        <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 300px)', minHeight: 500 }}>
          <Card style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              {isLoading && (
                <div style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: '24px 0' }}>
                  Loading messages…
                </div>
              )}

              {!isLoading && messages.length === 0 && (
                <div style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: '24px 0' }}>
                  No messages yet. Start the conversation!
                </div>
              )}

              {messages.map((message) => {
                const isOwnMessage = message.senderId === user.id
                return (
                  <div
                    key={message.id}
                    style={{
                      display: 'flex',
                      justifyContent: isOwnMessage ? 'flex-end' : 'flex-start',
                    }}
                  >
                    <div
                      style={{
                        maxWidth: '70%',
                        padding: '12px 16px',
                        borderRadius: 'var(--radius-md)',
                        background: isOwnMessage ? 'var(--color-accent)' : 'var(--color-surface-muted)',
                        color: isOwnMessage ? '#0b1220' : 'var(--color-text)',
                      }}
                    >
                      {!isOwnMessage && (
                        <div
                          style={{
                            fontSize: '0.8rem',
                            fontWeight: 600,
                            marginBottom: 4,
                            color: isOwnMessage ? 'rgba(11,18,32,0.7)' : 'var(--color-text-muted)',
                          }}
                        >
                          {message.senderName}
                        </div>
                      )}
                      <div style={{ marginBottom: 4, wordBreak: 'break-word' }}>{message.content}</div>
                      <div
                        style={{
                          fontSize: '0.75rem',
                          opacity: 0.7,
                          textAlign: 'right',
                        }}
                      >
                        {new Date(message.createdAt).toLocaleTimeString('en-IN', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                    </div>
                  </div>
                )
              })}
              <div ref={messagesEndRef} />
            </div>

            <div style={{ borderTop: '1px solid var(--color-border)', padding: '16px' }}>
              <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: 8 }}>
                <Input
                  value={messageContent}
                  onChange={(e) => setMessageContent(e.target.value)}
                  placeholder="Type a message..."
                  required
                  style={{ flex: 1 }}
                />
                <Button type="submit" disabled={isSending || !messageContent.trim()}>
                  {isSending ? 'Sending…' : 'Send'}
                </Button>
              </form>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

export default GroupChat

