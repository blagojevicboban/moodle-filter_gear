<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Language strings (fr) for filter_gear.
 *
 * @package    filter_gear
 * @copyright  2026 Boban Blagojević
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

$string['autorotate'] = 'Activer ou désactiver la rotation automatique';
$string['clipselect'] = 'Clip d\'animation';
$string['error_load'] = 'Impossible de charger le modèle 3D.';
$string['error_source'] = 'Cette source de modèle n\'est pas autorisée. Utilisez un modèle de la bibliothèque ou un fichier glTF de ce site.';
$string['filtername'] = 'Modèle 3D GEAR';
$string['fullscreen'] = 'Basculer en plein écran';
$string['hint'] = 'Glisser pour faire pivoter, cliquer pour zoomer avec la molette';
$string['loading'] = 'Chargement du modèle 3D...';
$string['loadmodel'] = 'Charger le modèle 3D';
$string['pause'] = 'Mettre l\'animation en pause';
$string['play'] = 'Lire l\'animation';
$string['pluginname'] = 'Modèle 3D GEAR';
$string['privacy:metadata'] = 'Le filtre de modèles 3D GEAR n\'enregistre aucune donnée personnelle.';
$string['resetview'] = 'Réinitialiser la vue';
$string['setting_clicktoload'] = 'Cliquer pour charger les modèles 3D';
$string['setting_clicktoload_desc'] = 'Affiche un bouton Charger le modèle 3D au lieu de démarrer WebGL automatiquement lors du défilement.';
$string['setting_defaultbg'] = 'Couleur d\'arrière-plan par défaut';
$string['setting_defaultbg_desc'] = 'Couleur hexadécimale utilisée derrière les modèles 3D intégrés lorsque data-bg n\'est pas défini (par exemple #1a1a2e).';
$string['setting_defaultheight'] = 'Hauteur par défaut de la visionneuse (pixels)';
$string['setting_defaultheight_desc'] = 'Hauteur en pixels (200 à 800) utilisée lorsque data-height n\'est pas défini.';
$string['setting_maxviewers'] = 'Nombre maximal de visionneuses 3D actives';
$string['setting_maxviewers_desc'] = 'Nombre maximal de contextes WebGL actifs simultanément sur une page (2 à 16). Les visionneuses hors écran sont recyclées automatiquement.';
$string['setting_preventwheel'] = 'Exiger un clic avant le zoom à la molette';
$string['setting_preventwheel_desc'] = 'Empêche la molette de capturer le défilement de la page sur les modèles 3D tant que la visionneuse n\'est pas cliquée.';
$string['viewerlabel'] = 'Modèle 3D {$a}';
