import React, { useMemo, useState } from 'react';
import Card from 'react-bootstrap/Card';
import Badge from 'react-bootstrap/Badge';
import Button from 'react-bootstrap/Button';
import PropTypes from 'prop-types';

/*
  Composant Player
  - Reçoit les attributs du joueur en props (déstructurés)
  - Rend une carte react-bootstrap affichant toutes les infos
  - Utilise des styles inline pour la mise en forme rapide
  - Définit des props par défaut pour chaque attribut
  - Commente chaque étape pour faciliter les évolutions futures
*/
const Player = ({ nom, equipe, nationalite, numero, age, image }) => {
  // Styles inline simples
  const cardStyle = {
    width: '100%',
    maxWidth: '18.5rem',
    margin: '0 auto',
    boxShadow: '0 4px 18px rgba(0,0,0,0.18)'
  };

  // Style unique pour l'image : à revoir si l'on introduit des formats différents
  const imgStyle = {
    height: '260px',
    objectFit: 'cover'
  };

  // URL de repli si l'image distante échoue à se charger (anti-casse d'affichage)
  const fallbackUrl = 'https://via.placeholder.com/400x260.png?text=Photo+indisponible';

  // Normalise l'input image (string | array) et prépare une liste de sources à essayer
  const sources = useMemo(() => {
    /*
      On accepte soit une string, soit un tableau de sources.
      - Chaque URL est d'abord convertie via un proxy (images.weserv) pour contourner les blocages hotlink/referrer.
      - La version originale est ensuite réajoutée pour tenter de charger directement en cas d'échec du proxy.
      - Les entrées invalides sont conservées telles quelles : on laisse le onError gérer la suite.
    */
    const toArray = Array.isArray(image) ? image : [image];
    const list = [];
    toArray.forEach((u) => {
      try {
        const url = new URL(u);
        // 1) Tente via proxy (weserv) si URL http(s)
        const hostPath = `${url.host}${url.pathname}`; // weserv attend host + path (sans protocole)
        list.push(`https://images.weserv.nl/?url=${hostPath}&w=400&h=260&fit=cover`);
        // 2) Puis tente l'URL originale en fallback
        list.push(u);
      } catch (e) {
        // Si ce n'est pas une URL valide, tente telle quelle
        list.push(u);
      }
    });
    return list;
  }, [image]);

  // Index courant de la source image : on l'incrémente tant qu'il existe des alternatives crédibles
  const [idx, setIdx] = useState(0);

  // Lien vers une recherche externe (inutile en production mais utile pour la démo)
  const profileUrl = useMemo(
    () => `https://www.google.com/search?q=${encodeURIComponent(nom)}`,
    [nom]
  );

  return (
  <Card style={cardStyle} className="player-card h-100">
      {/* Image du joueur (avec fallback + no-referrer pour éviter certains blocages hotlinking) */}
      <Card.Img
        variant="top"
        src={sources[idx] || fallbackUrl}
        alt={`${nom}`}
        style={imgStyle}
        referrerPolicy="no-referrer"
        onError={(e) => {
          // En cas d'échec : on tente la prochaine source. Si aucune ne fonctionne, on bascule sur le placeholder.
          // Essaye la prochaine source si disponible, sinon applique le fallback
          if (idx < sources.length - 1) {
            setIdx((i) => i + 1);
          } else {
            e.currentTarget.onerror = null; // évite boucle infinie
            e.currentTarget.src = fallbackUrl;
          }
        }}
      />
      <Card.Body>
        <div className="player-card__meta">
          {/* Badges : fournissent une lecture rapide du club et de la nationalité */}
          <Badge bg="info" text="dark">
            {equipe}
          </Badge>
          <Badge bg="light" text="dark">
            {nationalite}
          </Badge>
        </div>
        <Card.Title>{nom}</Card.Title>
        {/* Détails du joueur listés */}
        {/* Section stats : regroupe les métadonnées clés pour éviter les répétitions */}
        <div className="player-card__stats">
          <span>
            Numéro <strong>#{numero}</strong>
          </span>
          <span>
            Âge <strong>{age} ans</strong>
          </span>
        </div>
        {/* Appel à action : redirige vers une recherche externe, utile pour approfondir rapidement */}
        <Button
          variant="outline-light"
          size="sm"
          href={profileUrl}
          target="_blank"
          rel="noreferrer"
        >
          Voir le profil
        </Button>
      </Card.Body>
    </Card>
  );
};

// Props par défaut en cas d'absence de données
Player.defaultProps = {
  nom: 'Joueur inconnu',
  equipe: 'Équipe inconnue',
  nationalite: 'Inconnue',
  numero: '-',
  age: '-',
  image:
    'https://via.placeholder.com/400x260.png?text=Image+non+disponible'
};

// Déclaration des propTypes pour valider les props reçues
Player.propTypes = {
  id: PropTypes.number,
  nom: PropTypes.string,
  equipe: PropTypes.string,
  nationalite: PropTypes.string,
  numero: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  age: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  // Acceptation d'un tableau permet de définir plusieurs fallbacks image côté data
  image: PropTypes.oneOfType([PropTypes.string, PropTypes.arrayOf(PropTypes.string)])
};

export default Player;
