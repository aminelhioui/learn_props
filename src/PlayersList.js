import React from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Player from './Player';
import players from './players';

/*
  PlayersList
  - Importe les données et le composant Player
  - Parcourt la liste des joueurs avec .map et passe les props via l'opérateur de propagation
  - Utilise la grille react-bootstrap (Container/Row/Col)
*/
const PlayersList = () => {
  return (
    <Container className="my-4" id="players">
      <div className="players-section">
        <h2 className="mb-3">Liste des joueurs célèbres</h2>
        <p className="section-subtitle">
          Un aperçu sélectionné des stars contemporaines. Inspirez vos dossiers presse ou vos briefings
          sponsor en un clin d&apos;œil.
        </p>
        <Row className="gy-4 gx-5">
          {players.map((p) => (
            <Col key={p.id} xs={12} sm={6} md={4} lg={3} className="d-flex player-column">
              {/* Utilisation de l'opérateur de propagation pour transmettre toutes les props */}
              <Player {...p} />
            </Col>
          ))}
        </Row>
      </div>
    </Container>
  );
};

export default PlayersList;
