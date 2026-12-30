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
 * Admin settings for filter_gear.
 *
 * @package    filter_gear
 * @copyright  2026 Boban Blagojević
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

if ($ADMIN->fulltree) {
    $settings->add(new admin_setting_configtext(
        'filter_gear/defaultheight',
        get_string('setting_defaultheight', 'filter_gear'),
        get_string('setting_defaultheight_desc', 'filter_gear'),
        360,
        PARAM_INT
    ));

    $settings->add(new admin_setting_configtext(
        'filter_gear/defaultbg',
        get_string('setting_defaultbg', 'filter_gear'),
        get_string('setting_defaultbg_desc', 'filter_gear'),
        '#1a1a2e',
        PARAM_TEXT
    ));

    $settings->add(new admin_setting_configtext(
        'filter_gear/maxviewers',
        get_string('setting_maxviewers', 'filter_gear'),
        get_string('setting_maxviewers_desc', 'filter_gear'),
        6,
        PARAM_INT
    ));

    $settings->add(new admin_setting_configcheckbox(
        'filter_gear/clicktoload',
        get_string('setting_clicktoload', 'filter_gear'),
        get_string('setting_clicktoload_desc', 'filter_gear'),
        0
    ));

    $settings->add(new admin_setting_configcheckbox(
        'filter_gear/preventwheel',
        get_string('setting_preventwheel', 'filter_gear'),
        get_string('setting_preventwheel_desc', 'filter_gear'),
        1
    ));
}
