<template>
  <div>
    <h1>Salles disponibles</h1>

    <div v-for="salle in salles" :key="salle.id">
      <h3>{{ salle.nom }}</h3>
      <p>Capacité : {{ salle.capacite }}</p>
      <p>Équipements : {{ salle.equipements }}</p>
      <button>Réserver</button>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      salles: [
        { id: 1, nom: "Salle A", capacite: 10, equipements: "Projecteur" },
        { id: 2, nom: "Salle B", capacite: 5, equipements: "TV" }
      ]
    }
  }
}
</script>
