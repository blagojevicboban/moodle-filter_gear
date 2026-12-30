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
 * Tests of the GEAR filter.
 *
 * @package    filter_gear
 * @copyright  2026 Boban Blagojević
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

namespace filter_gear;

/**
 * Tests of the GEAR filter.
 *
 * @package    filter_gear
 * @copyright  2026 Boban Blagojević
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @covers     \filter_gear\text_filter
 */
final class text_filter_test extends \advanced_testcase {
    /**
     * Text without a model is not changed.
     */
    public function test_plain_text_unchanged(): void {
        $filter = new text_filter(\context_system::instance(), []);
        $text = '<p>Hello</p>';
        $this->assertSame($text, $filter->filter($text));
    }

    /**
     * Text with a model is not changed either: the viewer is started in the browser.
     */
    public function test_embed_text_unchanged(): void {
        $this->resetAfterTest();
        $filter = new text_filter(\context_system::instance(), []);
        $text = '<div class="gear-embed" data-gear="library:human_heart.glb"></div>';
        $this->assertSame($text, $filter->filter($text));
    }

    /**
     * Viewer configuration validates bounds and hex background colours.
     */
    public function test_viewer_config_validation(): void {
        $this->resetAfterTest();
        set_config('defaultheight', 50, 'filter_gear');
        set_config('defaultbg', 'not-a-color', 'filter_gear');
        set_config('maxviewers', 99, 'filter_gear');
        set_config('clicktoload', 1, 'filter_gear');
        set_config('preventwheel', 0, 'filter_gear');

        $config = text_filter::get_viewer_config();
        $this->assertSame(360, $config['defaultheight']);
        $this->assertSame('#1a1a2e', $config['defaultbg']);
        $this->assertSame(6, $config['maxviewers']);
        $this->assertTrue($config['clicktoload']);
        $this->assertFalse($config['preventwheel']);

        set_config('defaultheight', 480, 'filter_gear');
        set_config('defaultbg', '#0f172a', 'filter_gear');
        set_config('maxviewers', 4, 'filter_gear');
        $valid = text_filter::get_viewer_config();
        $this->assertSame(480, $valid['defaultheight']);
        $this->assertSame('#0f172a', $valid['defaultbg']);
        $this->assertSame(4, $valid['maxviewers']);
    }
}
