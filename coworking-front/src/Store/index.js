import { createStore } from 'vuex'

export default createStore({
  state: {
    user: null,
    salles: [],
    reservations: [],
    notifications: []
  },

  mutations: {
    setUser(state, user) {
      state.user = user
    },
    setSalles(state, salles) {
      state.salles = salles
    },
    addNotification(state, notification) {
      state.notifications.unshift(notification)
    }
  },

  actions: {
    login({ commit }, user) {
      commit('setUser', user)
    }
  }
})
