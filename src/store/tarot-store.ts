import { create } from 'zustand'

export type TarotSpreadType = 'SINGLE' | 'THREE_CARD' | 'CELTIC_CROSS'
export type TarotTopic = 'GENERAL' | 'LOVE' | 'CAREER' | 'FINANCE'
export type TarotMode = 'EXPLORE' | 'YOUR_DECK'

export interface TarotSessionState {
  mode: TarotMode
  topic: TarotTopic
  spreadType: TarotSpreadType
  question: string
  sessionId: string | null
  phase:
    | 'SETUP'
    | 'SHUFFLING'
    | 'SELECTING'
    | 'REVEALING'
    | 'INTERPRETING'
    | 'COMPLETE'
  selectedCards: number[] // Card IDs or indices
  cardsToDraw: number

  setSetup: (data: {
    mode: TarotMode
    topic: TarotTopic
    spreadType: TarotSpreadType
    question: string
    cardsToDraw: number
  }) => void
  setSessionId: (id: string) => void
  setPhase: (phase: TarotSessionState['phase']) => void
  addSelectedCard: (cardIdx: number) => void
  resetSession: () => void
}

export const useTarotStore = create<TarotSessionState>((set) => ({
  mode: 'EXPLORE',
  topic: 'GENERAL',
  spreadType: 'SINGLE',
  question: '',
  sessionId: null,
  phase: 'SETUP',
  selectedCards: [],
  cardsToDraw: 1,

  setSetup: (data) =>
    set({
      mode: data.mode,
      topic: data.topic,
      spreadType: data.spreadType,
      question: data.question,
      cardsToDraw: data.cardsToDraw,
      phase: 'SHUFFLING',
      selectedCards: [],
    }),

  setSessionId: (id) => set({ sessionId: id }),

  setPhase: (phase) => set({ phase }),

  addSelectedCard: (cardIdx) =>
    set((state) => {
      if (
        state.selectedCards.length < state.cardsToDraw &&
        !state.selectedCards.includes(cardIdx)
      ) {
        return { selectedCards: [...state.selectedCards, cardIdx] }
      }
      return state
    }),

  resetSession: () =>
    set({
      sessionId: null,
      phase: 'SETUP',
      selectedCards: [],
    }),
}))
