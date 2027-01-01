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
 * Language strings (es) for filter_gear.
 *
 * @package    filter_gear
 * @copyright  2026 Boban Blagojević
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

$string['autorotate'] = 'Activar o desactivar la rotación automática';
$string['clipselect'] = 'Clip de animación';
$string['error_load'] = 'No se pudo cargar el modelo 3D.';
$string['error_source'] = 'Esta fuente de modelo no está permitida. Utilice un modelo de la biblioteca o un archivo glTF de este sitio.';
$string['filtername'] = 'Modelo 3D GEAR';
$string['fullscreen'] = 'Alternar pantalla completa';
$string['hint'] = 'Arrastre para girar, haga clic para hacer zoom con la rueda';
$string['loading'] = 'Cargando el modelo 3D...';
$string['loadmodel'] = 'Cargar modelo 3D';
$string['pause'] = 'Pausar animación';
$string['play'] = 'Reproducir animación';
$string['pluginname'] = 'Modelo 3D GEAR';
$string['privacy:metadata'] = 'El filtro de modelos 3D GEAR no almacena ningún dato personal.';
$string['resetview'] = 'Restablecer vista de cámara';
$string['setting_clicktoload'] = 'Hacer clic para cargar modelos 3D';
$string['setting_clicktoload_desc'] = 'Muestra un botón Cargar modelo 3D en lugar de iniciar WebGL automáticamente al desplazarse hasta el modelo.';
$string['setting_defaultbg'] = 'Color de fondo predeterminado';
$string['setting_defaultbg_desc'] = 'Color hexadecimal usado detrás de los modelos 3D incrustados cuando no se define data-bg (por ejemplo #1a1a2e).';
$string['setting_defaultheight'] = 'Altura predeterminada del visor (píxeles)';
$string['setting_defaultheight_desc'] = 'Altura en píxeles (200 a 800) utilizada cuando no se define data-height.';
$string['setting_maxviewers'] = 'Número máximo de visores 3D activos';
$string['setting_maxviewers_desc'] = 'Número máximo de contextos WebGL activos a la vez en una página (2 a 16). Los visores fuera de pantalla se reciclan automáticamente.';
$string['setting_preventwheel'] = 'Requerir clic antes del zoom con la rueda';
$string['setting_preventwheel_desc'] = 'Evita el bloqueo del desplazamiento con la rueda del ratón al pasar por modelos 3D hasta que se haga clic en el visor.';
$string['viewerlabel'] = 'Modelo 3D {$a}';
