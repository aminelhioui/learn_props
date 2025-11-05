import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Button from 'react-bootstrap/Button';
import PlayersList from './PlayersList';

/*
	Composant racine App
	- Centralise l'ossature de la page (navigation, hero, contenu, footer)
	- Se charge uniquement de la structure : la mise en forme est déléguée aux feuilles de style
	- Chaque section est commentée pour clarifier son rôle dans la page marketing
*/
function App() {
	return (
		<div className="App">
			{/* Navigation principale avec CTA : barre collante, responsive et riche en liens */}
			<Navbar expand="lg" variant="dark" className="app-navbar" sticky="top">
				<Container>
					<Navbar.Brand href="#home">Players Showcase</Navbar.Brand>
					<Navbar.Toggle aria-controls="main-nav" />
					<Navbar.Collapse id="main-nav" className="justify-content-end">
						{/* La liste de navigation est alignée à droite, le bouton reste accessible sur mobile */}
						<Nav className="align-items-lg-center">
							<Nav.Link href="#home">Accueil</Nav.Link>
							<Nav.Link href="#players">Joueurs</Nav.Link>
							<Nav.Link href="#contact">Contact</Nav.Link>
							{/* Bouton d'action rapide : incite à rejoindre la newsletter */}
							<Button
								href=""
								variant="primary"
								size="sm"
								className="ms-lg-3 mt-3 mt-lg-0"
							>
								Rejoindre
							</Button>
						</Nav>
					</Navbar.Collapse>
				</Container>
			</Navbar>

			{/* Hero section : contexte, promesse et actions rapides */}
			<header id="home" className="hero">
				<Container className="hero-container">
					<div className="hero-content">
						{/* Kicker : petite accroche pour contextualiser la section */}
						<span className="hero-kicker">Réflexions de légendes du football</span>
						<h1>Vitrine des joueurs</h1>
						<p>
							Explorez le parcours des talents qui marquent l&apos;histoire du football moderne. Statistiques,
							clubs, nationalités : tout y est pour construire votre prochaine présentation.
						</p>
						{/* Actions principales : accès direct à la liste ou au dossier média */}
						<div className="hero-actions">
							<Button href="#players" size="lg" variant="primary">
								Découvrir les profils
							</Button>
							<Button href="#contact" size="lg" variant="outline-light">
								Télécharger le dossier média
							</Button>
						</div>
					</div>
				</Container>
			</header>

			{/* Contenu principal : la liste des joueurs est isolée dans son propre composant */}
			<main className="app-main">
				<PlayersList />
			</main>

			{/* Footer : rappel des objectifs et canal de contact */}
			<footer id="contact" className="app-footer">
				<Container>
					<div className="app-footer__content">
						<h5>Restez informé</h5>
						<p>
							Inscrivez-vous pour recevoir notre sélection mensuelle d&apos;histoires inspirantes, de statistiques clés et
							de visuels prêts à l&apos;emploi.
						</p>
						{/* Bouton mailto : canal simple pour un projet pédagogique */}
						<Button
							id="newsletter"
							variant="outline-light"
							size="sm"
							href="mailto:contact@playershowcase.com"
						>
							Nous contacter
						</Button>
					</div>
					<div className="app-footer__meta">
						<small>© {new Date().getFullYear()} Players Showcase · Projet pédagogique.</small>
					</div>
				</Container>
			</footer>
		</div>
	);
}

export default App;
