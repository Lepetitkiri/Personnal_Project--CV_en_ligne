import React, { useContext } from "react";
import HomeStyle from "./Style.jsx";
import CategorySwitch from "../CategorySwitch/Index.jsx";

import { MyContextForBasenameValue } from "../../index.js";

const Home = () => {
  const { basename, activeCategory } = useContext(MyContextForBasenameValue);

  return (
    <HomeStyle>
      <div className="HomePage-Card HomePage-Presentation">
        <div className="HomePage-Presentation__Texte">
          <div className="HomePage-Presentation__Texte-First-Part">
            <h2>
              Je suis <strong>Domitille REGNAULT</strong>.
            </h2>
            <p>
              Je suis <strong>chargée d'études CVC / HVAC</strong>
            </p>
            <p>
              mais aussi <strong>développeuse</strong> web{" "}
              <strong>full stack</strong>.
            </p>
            <div>
              <img
                className="HomePage-Presentation__Hand"
                src={`${basename}/Pictures/hand-checking.png`}
                alt="Main saluant"
              />
            </div>
          </div>
          <div className="HomePage-Presentation__Texte-Second-Part">
            <h3>Bienvenue sur mon Porte-folio en ligne!</h3>
            <p>
              <img
                className="HomePage-Presentation__Bullet"
                src={`${basename}/Pictures/energy.png`}
                alt="Energie"
              />
              Coté pile j'accompagne les collectivités dans leur transition
              écologique.
            </p>
            <p>
              Mes spécialités sont le <em>chauffage</em>, la{" "}
              <em>ventilation</em>, la <em>plomberie</em> et les{" "}
              <em>energies renouvelables</em>.
            </p>
            <br></br>
            <p>
              <img
                className="HomePage-Presentation__Bullet"
                src={`${basename}/Pictures/computer.png`}
                alt="Ordinateur"
              />
              Coté face, je créé des <em>sites internets</em> et des{" "}
              <em>applications web.</em>
            </p>
            <p>
              Mes technologies de prédilections c'est <em>ReactJS</em> /{" "}
              <em>Javascript</em> coté <em>front-end</em> et <em>Node</em> coté{" "}
              <em>back-end</em>.
            </p>
            <br></br>
            <p>
              Ma double expertise me permettent de proposer des solutions
              techniques innovantes pour analyser au mieux les besoins de vos
              clients.
              <br></br>
              <br></br>
              J'image l'<em>architecture</em> de demain. Celle de vos bâtiments
              comme celle de votre site internet.
              <br></br>
              <br></br>
              Etonné par mon profil atypique ?<br></br>
              <br></br>
              Alors découvrez mon parcours et mes réalisations.
            </p>
          </div>
        </div>
        <img
          src={`${basename}/Pictures/Illustration_Ordinateur.jpg`}
          alt="Developpeuse utilisant un ordinateur portable"
        />
      </div>

      <div className="HomePage-Card HomePage-Competences">
        <div className="HomePage-Competences__Titre">
          <h2>
            Mes compétences techniques{" "}
            {activeCategory === "CVC" ? "en CVC." : "dans le web."}
          </h2>
          <CategorySwitch />
        </div>

        {activeCategory === "Dev" ? (
          <>
            <div className="HomePage-Competences__Tags">
              <ul>
                <li>
                  <strong>HTML5</strong>
                </li>
                <li>
                  <strong>CSS</strong>
                </li>
                <li>
                  <strong>SASS</strong>
                </li>
                <li>
                  <strong>Responsive Design</strong>
                </li>
                <li>
                  <strong>W3C</strong>
                </li>
                <li>
                  <strong>Figma</strong>
                </li>
              </ul>
              <p>
                Je maîtrise la mise en page responsive, l'utilisation de balises
                sémantiques, l'intégration de médias et la mise en animations
                des contenus à partir d'une maquette numérique ou non.
              </p>
            </div>
            <div className="HomePage-Competences__Tags">
              <ul>
                <li>
                  <strong>GIT</strong>
                </li>
                <li>
                  <strong>GitHub</strong>
                </li>
              </ul>
              <p>J'utilise github pour versionner et suivre mes projets.</p>
            </div>
            <div className="HomePage-Competences__Tags">
              <ul>
                <li>
                  <strong>Javascript</strong>
                </li>
                <li>
                  <strong>React</strong>
                </li>
              </ul>
              <p>
                Je me base sur des outils et frameworks front-end pour créer des
                site dynamiques et évolutifs
              </p>
            </div>
            <div className="HomePage-Competences__Tags">
              <ul>
                <li>
                  <strong>API Rest</strong>
                </li>
                <li>
                  <strong>Node.js</strong>
                </li>
                <li>
                  <strong>Express</strong>
                </li>
                <li>
                  <strong>MongoDB</strong>
                </li>
              </ul>
              <p>
                Coté back-end, je code des interfaces sécurisées et efficaces
                dans leurs requêtes vers les bases de données NoSQL.
              </p>
            </div>
            <div className="HomePage-Competences__Tags">
              <ul>
                <li>
                  <strong>SEO</strong>
                </li>
                <li>
                  <strong>Accessibilité</strong>
                </li>
                <li>
                  <strong>Cyber-sécurité</strong>
                </li>
              </ul>
              <p>
                Mes compétences transverses me permettent d'être efficace et de
                sécuriser vos données.
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="HomePage-Competences__Tags">
              <ul>
                <li>
                  <strong>Notes de calcul CVC</strong>
                </li>
                <li>
                  <strong>Désenfumage</strong>
                </li>
                <li>
                  <strong>Hydraulique</strong>
                </li>
                <li>
                  <strong>Ventilation</strong>
                </li>
                <li>
                  <strong>Plomberie</strong>
                </li>
              </ul>
              <p>
                Je réalise le dimensionnement technique complet et les notes de
                calcul CVC-Plomberie (chauffage, réseaux hydrauliques, eau
                glacée, ventilation, désenfumage et bilans thermiques) pour
                sécuriser la conception de vos gros chantiers.
              </p>
            </div>
            <div className="HomePage-Competences__Tags">
              <ul>
                <li>
                  <strong>Plans AutoCAD CVC</strong>
                </li>
                <li>
                  <strong>Dimensionnement réseaux</strong>
                </li>
                <li>
                  <strong>Gestion de visas</strong>
                </li>
                <li>
                  <strong>DOE</strong>
                </li>
              </ul>
              <p>
                J&apos;assure la production de vos plans AutoCAD, pilote vos
                dessinateurs et sécurise le dimensionnement, jusqu&apos;à la
                constitution complète des DOE en fin d&apos;opération pour
                garantir une livraison conforme et sans risque.
              </p>
            </div>
            <div className="HomePage-Competences__Tags">
              <ul>
                <li>
                  <strong>Suivi de chantier CVC</strong>
                </li>
                <li>
                  <strong>Analyse de risque</strong>
                </li>
                <li>
                  <strong>Accompagnement technique</strong>
                </li>
                <li>
                  <strong>Renfort études</strong>
                </li>
              </ul>
              <p>
                J&apos;interviens sur vos études en CVC-Plomberie pour absorber
                les pics d&apos;activité : analyse de risque technique,
                accompagnement en phase travaux et suivi de chantier rigoureux.
              </p>
            </div>
            <div className="HomePage-Competences__Tags">
              <ul>
                <li>
                  <strong>Secteur hospitalier</strong>
                </li>
                <li>
                  <strong>Industrie</strong>
                </li>
                <li>
                  <strong>Grands projets tertiaires</strong>
                </li>
              </ul>
              <p>
                Basée dans les Hauts-de-France, j&apos;accompagne vos projets
                complexes en milieu hospitalier, industriel et tertiaire, en
                région comme sur l&apos;ensemble du territoire français.
              </p>
            </div>
            <p>
              Un besoin particulier ? N&apos;hésitez pas à me contacter et je
              m'occupe de tout !
            </p>
          </>
        )}
      </div>
    </HomeStyle>
  );
};

export default Home;
