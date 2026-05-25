# Chat App - Product Specification

## Objective
Build a simple desktop chat application for real-time text messaging between multiple users.

## MVP Scope

### Core Features
- **User Join**: Users enter a username to join the chat
- **Real-time Messaging**: Messages sent via WebSocket to all connected users
- **Message Display**: Chronological list of messages with sender and timestamp
- **Message History**: Last 100 messages retained in memory

### Non-Goals (Future)
- User authentication
- Message persistence (database)
- Private messaging
- File sharing
- Emoji reactions

## User Stories

1. **As a user, I want to enter a username** so that I can be identified in the chat
2. **As a user, I want to see a list of messages** so that I can read the conversation
3. **As a user, I want to send messages** so that I can communicate with others
4. **As a user, I want to see when others are typing** so that I know the chat is active

## Acceptance Criteria

- [ ] Electron app launches successfully
- [ ] WebSocket server runs on port 3001
- [ ] Multiple clients can connect simultaneously
- [ ] Messages display in real-time
- [ ] Messages include username and timestamp
- [ ] App handles disconnection/reconnection gracefully

## Technical Stack

- **Frontend**: Electron + React + TypeScript + Vite
- **Backend**: Node.js with WebSocket (ws library)
- **Styling**: Tailwind CSS (optional, or basic CSS)

## Architecture

```
┌─────────────────────────────────────┐
│          Electron App               │
│  ┌─────────────┐  ┌─────────────┐ │
│  │ Main Process│  │Renderer Proc│ │
│  │ (Node.js)   │  │ (React)     │ │
│  └─────────────┘  └─────────────┘ │
└─────────────────────────────────────┘
              │
              │ WebSocket (ws://localhost:3001)
              │
┌─────────────────────────────────────┐
│        WebSocket Server             │
│        (Node.js + ws)             │
│                                     │
│  - Handle connections               │
│  - Broadcast messages               │
│  - Manage user list                 │
└─────────────────────────────────────┘
```

## Directory Structure

```
apps/
└── chat-app/
    ├── electron/           # Electron main process
    │   ├── main.ts        # Main process entry
    │   └── preload.ts     # Preload scripts
    ├── src/               # React frontend
    │   ├── components/    # UI components
    │   ├── App.tsx
    │   └── main.tsx
    ├── server/            # WebSocket server
    │   └── index.ts
    ├── shared/            # Shared types
    │   └── types.ts
    ├── package.json
    └── vite.config.ts
```

## Success Metrics
- App builds and runs without errors
- Real-time messaging works between 2+ clients
- Clean, responsive UI