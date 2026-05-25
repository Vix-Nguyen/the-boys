# Chat App - Architecture

## Decision Log

| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-05-20 | Electron + React + Vite + TypeScript | Per workspace defaults for desktop apps |
| 2026-05-20 | ws library for WebSocket | Simple, lightweight, battle-tested |
| 2026-05-20 | In-memory message storage | MVP scope - no persistence needed |

## Technical Architecture

### Frontend (Electron Renderer)

**Framework**: React 18 with TypeScript
**Bundler**: Vite
**State Management**: React useState/useEffect (no external state lib for MVP)

**Component Structure**:
```
App.tsx
├── JoinScreen - Username entry
├── ChatScreen - Main chat interface
│   ├── MessageList - List of messages
│   ├── MessageItem - Individual message
│   └── MessageInput - Message input form
```

### Backend (WebSocket Server)

**Runtime**: Node.js
**Library**: ws (simple WebSocket implementation)

**Responsibilities**:
- Handle new connections
- Broadcast messages to all clients
- Maintain user list
- Store recent message history (last 100)

### Shared Types

```typescript
interface User {
  id: string;
  username: string;
}

interface Message {
  id: string;
  username: string;
  content: string;
  timestamp: Date;
}

type WebSocketMessage = 
  | { type: 'join'; username: string }
  | { type: 'message'; content: string }
  | { type: 'message-history'; messages: Message[] };
```

## Port Configuration

- **WebSocket Server**: Port 3001
- **Electron Dev**: Uses Vite dev server in development

## Build Process

```bash
# Install dependencies
npm install

# Run Electron in development
npm run dev

# Build for distribution
npm run build
```

## File Structure

```
apps/chat-app/
├── electron/
│   ├── main.ts       # Electron main process
│   ├── preload.ts    # Context bridge
│   └── vite-config.ts
├── src/
│   ├── components/
│   │   ├── JoinScreen.tsx
│   │   ├── ChatScreen.tsx
│   │   ├── MessageList.tsx
│   │   ├── MessageItem.tsx
│   │   └── MessageInput.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── types.ts
├── server/
│   └── index.ts      # WebSocket server
├── package.json
└── tsconfig.json
```