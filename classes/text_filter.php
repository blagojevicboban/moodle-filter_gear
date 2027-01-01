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
 * GEAR 3D model filter.
 *
 * @package    filter_gear
 * @copyright  2026 Boban Blagojević
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

namespace filter_gear;

/**
 * Turns elements with data-gear into small interactive 3D viewers.
 *
 * @package    filter_gear
 * @copyright  2026 Boban Blagojević
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class text_filter extends \core_filters\text_filter {
    /**
     * Read validated viewer configuration from plugin settings.
     *
     * @return array
     */
    public static function get_viewer_config(): array {
        $height = (int) get_config('filter_gear', 'defaultheight');
        if ($height < 200 || $height > 800) {
            $height = 360;
        }
        $bg = trim((string) get_config('filter_gear', 'defaultbg'));
        if (!preg_match('/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/', $bg)) {
            $bg = '#1a1a2e';
        }
        $maxviewers = (int) get_config('filter_gear', 'maxviewers');
        if ($maxviewers < 2 || $maxviewers > 16) {
            $maxviewers = 6;
        }
        $preventwheel = get_config('filter_gear', 'preventwheel');
        return [
            'defaultheight' => $height,
            'defaultbg' => $bg,
            'maxviewers' => $maxviewers,
            'clicktoload' => !empty(get_config('filter_gear', 'clicktoload')),
            'preventwheel' => $preventwheel === false ? true : !empty($preventwheel),
        ];
    }

    /**
     * Load the viewer AMD module when the text contains an embedded model.
     *
     * @param string $text
     * @param array $options
     * @return string
     */
    public function filter($text, array $options = []) {
        global $PAGE;
        if (!is_string($text) || strpos($text, 'data-gear') === false) {
            return $text;
        }
        $config = self::get_viewer_config();
        $config['tutor'] = class_exists('\\local_labtutor\\local\\tutor')
            ? \local_labtutor\local\tutor::config($PAGE->context) : null;
        $PAGE->requires->js_call_amd('filter_gear/viewer', 'init', [$config]);
        return $text;
    }
}
