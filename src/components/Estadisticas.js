import React from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const COLORES = ['#C24A82', '#3A78C9', '#C7861A', '#2E9A6E'];
const TEXTO = '#333333';
const GRILLA = '#ececec';

const Tarjeta = ({ titulo, children, alto = 300 }) => (
  <Card className="h-100 shadow-sm">
    <Card.Body>
      <div style={{ fontWeight: 700, marginBottom: '12px', color: '#111' }}>{titulo}</div>
      <div style={{ height: `${alto}px`, position: 'relative' }}>{children}</div>
    </Card.Body>
  </Card>
);

const Estadisticas = ({ libros = [], prestamos = [] }) => {
  const datosLibros = {
    labels: libros.map((l) => l.titulo),
    datasets: [
      { label: 'Disponibles', data: libros.map((l) => l.disponibles), backgroundColor: COLORES[0], borderRadius: 4, borderColor: '#fff', borderWidth: 1 },
      { label: 'Prestados', data: libros.map((l) => l.stock - l.disponibles), backgroundColor: COLORES[1], borderRadius: 4, borderColor: '#fff', borderWidth: 1 },
    ],
  };

  const opcionesLibros = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: 'y',
    plugins: {
      legend: { position: 'bottom', labels: { color: TEXTO, boxWidth: 12 } },
      tooltip: { mode: 'index', intersect: false },
    },
    scales: {
      x: { stacked: true, grid: { color: GRILLA }, ticks: { color: TEXTO, precision: 0 } },
      y: { stacked: true, grid: { color: 'transparent' }, ticks: { color: TEXTO } },
    },
  };

  const estados = ['Activo', 'Devolución solicitada', 'Atrasado', 'Devuelto'];
  const estadoDelPrestamo = (p) => {
    if (p.estado === 'DEVUELTO') return 'Devuelto';
    if (p.estado === 'ATRASADO') return 'Atrasado';
    if (p.solicitaDevolucion) return 'Devolución solicitada';
    return 'Activo';
  };

  const datosPrestamos = {
    labels: estados,
    datasets: [
      {
        data: estados.map((estado) => prestamos.filter((p) => estadoDelPrestamo(p) === estado).length),
        backgroundColor: COLORES,
        borderColor: '#fff',
        borderWidth: 2,
      },
    ],
  };

  const opcionesPrestamos = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '60%',
    plugins: {
      legend: { position: 'bottom', labels: { color: TEXTO, boxWidth: 12 } },
    },
  };

  return (
    <>
      <div className="seccion-titulo"><span>Estadísticas</span></div>
      <Row className="g-3 mb-4">
        <Col lg={7}>
          <Tarjeta titulo="Ejemplares por libro: disponibles y prestados" alto={Math.max(300, libros.length * 38)}>
            <Bar data={datosLibros} options={opcionesLibros} />
          </Tarjeta>
        </Col>
        <Col lg={5}>
          <Tarjeta titulo={`Préstamos por estado (total: ${prestamos.length})`}>
            <Doughnut data={datosPrestamos} options={opcionesPrestamos} />
          </Tarjeta>
        </Col>
      </Row>
    </>
  );
};

export default Estadisticas;