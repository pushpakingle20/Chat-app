import create from 'zustand'

export const useAuthStore = create((set) => ({
  user: null,
  setUser: (u) => set({ user: u }),
}))

export const useChatStore = create((set) => ({
  currentRoom: null,
  rooms: [],
  messages: {},
  setCurrentRoom: (room) => set({ currentRoom: room }),
  setRooms: (rooms) => set({ rooms }),
  addMessage: (roomId, msg) => set((state) => ({
    messages: {
      ...state.messages,
      [roomId]: [...(state.messages[roomId] || []), msg]
    }
  })),
  setMessages: (roomId, msgs) => set((state) => ({
    messages: { ...state.messages, [roomId]: msgs }
  })),
  updateMessage: (roomId, messageId, newText) => set((state) => ({
    messages: {
      ...state.messages,
      [roomId]: (state.messages[roomId] || []).map((msg) =>
        msg.id === messageId ? { ...msg, text: newText, edited: true } : msg
      )
    }
  })),
  deleteMessageForMe: (roomId, messageId) => set((state) => ({
    messages: {
      ...state.messages,
      [roomId]: (state.messages[roomId] || []).map((msg) =>
        msg.id === messageId ? { ...msg, deletedForMe: true } : msg
      )
    }
  })),
  deleteMessageForEveryone: (roomId, messageId) => set((state) => ({
    messages: {
      ...state.messages,
      [roomId]: (state.messages[roomId] || []).filter((msg) => msg.id !== messageId)
    }
  })),
}))
