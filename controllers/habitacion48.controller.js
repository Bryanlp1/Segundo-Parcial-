// Maneja la lógica para las habitaciones

const habitaciones = [];
let nextId = 1;

// Muestra la lista
exports.index = (req, res) => {
  res.render('index48', { habitaciones });
};

// Muestra el formulario 
exports.createView = (req, res) => {
  res.render('create48');
};

// Guarda la nueva habitación
exports.create = (req, res) => {
  const { noHabitacion } = req.body;
  if (!noHabitacion) {
    return res.status(400).send('El campo noHabitacion es requerido');
  }
  const nueva = { id: nextId++, noHabitacion };
  habitaciones.push(nueva);
  res.redirect('/habitaciones');
};

// Muestra el detalle (show)
exports.show = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const hab = habitaciones.find(h => h.id === id);
  if (!hab) return res.status(404).send('Habitación no encontrada');
  res.render('show48', { habitacion: hab });
};

// Endpoint para buscar por número 
exports.search = (req, res) => {
  const q = req.query.no;
  if (!q) return res.render('index48', { habitaciones });
  const encontrados = habitaciones.filter(h => String(h.noHabitacion).includes(String(q)));
  res.render('index48', { habitaciones: encontrados });
};


exports.apiList = (req, res) => {
  res.json(habitaciones);
};
