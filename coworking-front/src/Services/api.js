app.post('/api/auth/register', (req, res) => {
  res.json({ message: "Utilisateur créé" })
})

app.post('/api/auth/login', (req, res) => {
  res.json({ message: "Connexion réussie" })
})


app.post('/api/reservations', (req, res) => {
  res.json({ message: "Réservation enregistrée" })
})

app.get('/api/reservations/user/:id', (req, res) => {
  res.json([{ salle: "Salle A", date: "2026-01-10" }])
})

app.delete('/api/reservations/:id', (req, res) => {
  res.json({ message: "Réservation annulée" })
})
