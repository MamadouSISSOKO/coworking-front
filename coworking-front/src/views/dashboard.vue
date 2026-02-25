<template>
  <div>
    <h2>Mes réservations</h2>

    <ul>
      <li v-for="r in reservations" :key="r.id">
        {{ r.salle }} - {{ r.date }}
      </li>
    </ul>

    <h2>Notifications</h2>
    <ul>
      <li v-for="n in notifications" :key="n.id">
        {{ n.message }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      reservations: [
        { id: 1, salle: "Salle A", date: "2026-01-10" }
      ],
      notifications: [
        { id: 1, message: "Réservation confirmée" }
      ]
    }
  }
}
</script>
