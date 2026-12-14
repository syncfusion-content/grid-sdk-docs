---
layout: post
title: Accessibility in Blazor DataGrid | Syncfusion®
description: Learn how to make the Blazor DataGrid accessible with WCAG 2.2 and Section 508 support, ARIA roles, keyboard navigation, and screen reader support.
platform: grid-sdk
control: DataGrid
documentation: ug
---

# Accessibility in Blazor DataGrid

The [Blazor DataGrid](https://www.syncfusion.com/blazor-components/blazor-datagrid) is built to support widely accepted accessibility standards. These standards help ensure that the component is usable by individuals with varying abilities, including those using assistive technologies.
Supported guidelines include:

- [Americans with Disabilities Act (ADA)](https://www.ada.gov/)
- [Section 508](https://www.section508.gov/)
- [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)
- [ARIA roles](https://www.w3.org/TR/wai-aria/#roles) for semantic structure and screen reader compatibility

| Accessibility Criteria | Compatibility | Description |
|-----------------------|---------------|-------------|
| [WCAG 2.2 Support](../common/accessibility#accessibility-standards) | AA | Supports most WCAG 2.2 guidelines, such as color contrast (1.4.3) and keyboard accessibility (2.1.1), with some limitations in complex interactions. |
| [Section 508 Support](../common/accessibility#accessibility-standards) | <img src="https://cdn.syncfusion.com/content/images/documentation/partial.png" alt="Intermediate"> | Complies with most Section 508 requirements, with minor gaps in advanced interactive elements. |
| [Screen Reader Support](../common/accessibility#screen-reader-support) | <img src="https://cdn.syncfusion.com/content/images/landing-page/yes.png" alt="Yes"> | Implements ARIA roles (e.g., `role="grid"`, `aria-label`) for compatibility with screen readers like JAWS and NVDA. |
| [Right-To-Left Support](../common/accessibility#right-to-left-support) | <img src="https://cdn.syncfusion.com/content/images/landing-page/yes.png" alt="Yes"> | Supports right-to-left (RTL) layouts for languages like Arabic and Hebrew using the `EnableRtl` property. |
| [Color Contrast](../common/accessibility#color-contrast) | <img src="https://cdn.syncfusion.com/content/images/landing-page/yes.png" alt="Yes"> | Meets WCAG 2.2 minimum contrast ratios for text and visual elements. |
| [Mobile Device Support](../common/accessibility#mobile-device-support) | <img src="https://cdn.syncfusion.com/content/images/landing-page/yes.png" alt="Yes"> | Ensures touch-based navigation and compatibility with mobile screen readers. |
| [Keyboard Navigation Support](../common/accessibility#keyboard-navigation-support) | <img src="https://cdn.syncfusion.com/content/images/documentation/partial.png" alt="Intermediate"> | Supports standard keyboard interactions (e.g., Tab, Arrow keys), with limitations in some advanced features like filtering. |
| [Axe-core Accessibility Validation](../common/accessibility#ensuring-accessibility) | <img src="https://cdn.syncfusion.com/content/images/documentation/partial.png" alt="Intermediate"> | Passes most Axe-core checks, with minor issues in specific ARIA configurations. |

<style>
    .post .post-content img {
        display: inline-block;
        margin: 0.5em 0;
    }
</style>
**Support Level Indicators:**

<div><img src="https://cdn.syncfusion.com/content/images/documentation/full.png" alt="Yes"> - All features meet the accessibility requirement.</div>

<div><img src="https://cdn.syncfusion.com/content/images/documentation/partial.png" alt="Intermediate"> - Some features meet the requirement; others may need improvement.</div>

<div><img src="https://cdn.syncfusion.com/content/images/documentation/not-supported.png" alt="No"> - The feature does not meet the requirement.</div>

## WAI-ARIA attributes

The Blazor DataGrid implements the [WAI-ARIA grid pattern](https://www.w3.org/WAI/ARIA/apg/patterns/grid/) to support accessibility requirements. This ensures compatibility with assistive technologies such as screen readers, including **JAWS** and **NVDA**. WAI-ARIA (Web Accessibility Initiative – Accessible Rich Internet Applications) attributes define roles, states, and properties that make the Blazor DataGrid accessible to individuals with disabilities.

### Grid structure and cells

| CSS selector | Attribute | Purpose |
|---|---|---|
| `.e-grid` | `role="grid"` | Identifies the DataGrid as a grid. |
| `.e-gridheader .e-table` | `role="presentation"` | Prevents the header table’s native table semantics from duplicating the Grid’s semantics. |
| `.e-gridheader thead` | `role="rowgroup"` | Identifies the header row group. |
| `.e-gridheader tr` | `role="row"` | Identifies a header row. |
| `.e-gridheader .e-headercell` | `role="columnheader"` | Identifies a column header. |
|  | `aria-colindex` | Gives the header’s position in the column sequence. |
|  | `aria-sort` | Reports the sort direction when sorting is applied. |
| `.e-content .e-table` | `role="presentation"` | Prevents the content table’s native table semantics from duplicating the Grid’s semantics. |
| `.e-content tbody` | `role="rowgroup"` | Identifies the content row group. |
| `.e-content tr.e-row` | `role="row"` | Identifies a data row. |
|  | `aria-rowindex` | Gives the row’s position in the Grid. |
| `.e-content .e-rowcell` | `role="gridcell"` | Identifies a data cell. |
|  | `aria-colindex` | Gives the cell’s position in the column sequence. |
|  | `aria-colspan` | Reports a cell’s column span when applicable. |
|  | `aria-rowspan` | Reports a cell’s row span when applicable. |

### Grid toolbar

| CSS selector | Attribute | Purpose |
|---|---|---|
| `.e-toolbar .e-searchinput` | `role="searchbox"` | Identifies the toolbar Search input. |
|  | `aria-label` | Names the Search input. |
| `.e-toolbar .e-clear-icon` | `role="button"` | Identifies the Search-clear control as a button. |
|  | `aria-label` | Names the Search-clear control. |
| `.e-find-input-container` | `role="group"` | Groups the Find controls. |
|  | `aria-label` | Names the Find-control group. |
| `.e-find-input` | `role="searchbox"` | Identifies the Find input. |
|  | `aria-label` | Names the Find input. |
|  | `aria-describedby` | Associates the input with its match status. |
|  | `aria-controls` | Identifies the Grid controlled by the Find input. |
| `.e-find-counter` | `aria-live="polite"` | Announces match-count updates without interrupting the user. |
| `.e-find-clear-btn` | `aria-label` | Names the Find-clear button. |
| `.e-find-next-btn` | `aria-label` | Names the next-match button. |
| `.e-find-prev-btn` | `aria-label` | Names the previous-match button. |
| `.e-find-clear-btn .e-icons` | `aria-hidden="true"` | Hides the decorative icon from assistive technology. |
| `.e-find-nav-btn .e-icons` | `aria-hidden="true"` | Hides the decorative navigation icon from assistive technology. |
| `.e-toolbar [aria-disabled]` | `aria-disabled` | Reports a toolbar command’s disabled state when provided. |

### Paging

| CSS selector | Attribute | Purpose |
|---|---|---|
| `.e-gridpager` | `role="navigation"` | Identifies the Pager as a page-navigation region. |
|  | `aria-label="Pager Container"` | Gives the navigation region an accessible name. |

For additional information, see [Accessibility in the Blazor Pager component](https://blazor.syncfusion.com/documentation/pager/accessibility#wai-aria).

### Filtering

| CSS selector | Attribute | Purpose |
|---|---|---|
| `.e-filterbar` | `role="row"` | Identifies the filter bar as a row. |
| `.e-filterbar .e-filterbarcell` | `role="gridcell"` | Identifies a filter-bar cell. |
| `.e-filterbar input[role="searchbox"]` | `role="searchbox"` | Identifies a filter-bar search input. |
|  | `aria-label` | Names the filter input. |
|  | `aria-disabled` | Reports whether the filter input is available. |
| `.e-filter-popup .e-searchinput` | `aria-label` | Names the filter-popup search input. |
| `.e-filter-popup .e-checkbox-wrapper input` | `aria-labelledby` | Associates a filter checkbox with its visible label. |
| `.e-filter-popup .validation-message` | `role="alert"` | Identifies a filter validation message. |
|  | `aria-live="polite"` | Announces validation-message updates. |

### Selection and selector column

| CSS selector | Attribute | Purpose |
|---|---|---|
| `.e-gridchkbox .e-checkselect` | `aria-label` | Names a row-selection checkbox. |
| `.e-headerchkcelldiv .e-checkselectall` | `aria-label` | Names the header select-all checkbox. |
| `.e-content .e-row[aria-selected]` | `aria-selected` | Reports the row’s selection state. |
| `.e-content .e-rowcell[aria-selected]` | `aria-selected` | Reports the cell’s selection state. |

### Grouping and column dragging

| CSS selector | Attribute | Purpose |
|---|---|---|
| `.e-groupdroparea` | `aria-dropeffect="copy"` | Indicates that a dragged column can be dropped in the group area. |
| `.e-headercell[aria-grabbed]` | `aria-grabbed` | Reports whether a column header is being dragged. |
| `.e-groupcaption` | `aria-label` | Announces the group caption. |
| `.e-groupheadercell [role="button"]` | `role="button"` | Identifies grouped-column controls, such as sorting or removing a group. |

### Aggregates — Footer, group footer, and group caption

| CSS selector | Attribute | Purpose |
|---|---|---|
| `.e-gridfooter .e-table` | `role="presentation"` | Prevents the footer table’s native table semantics from duplicating the Grid’s semantics. |
| `.e-gridfooter tfoot` | `role="rowgroup"` | Identifies the footer row group. |
| `.e-gridfooter .e-summaryrow` | `role="row"` | Identifies a footer aggregate row. |
| `.e-gridfooter .e-summarycell` | `role="gridcell"` | Identifies a footer aggregate cell. |
| `.e-content .e-summarycell` | `role="gridcell"` | Identifies an aggregate cell in a group caption or group footer. |
|  | `aria-label` | Announces the aggregate description when the Grid supplies one. |

### Detail rows and expand/collapse

| CSS selector | Attribute | Purpose |
|---|---|---|
| `.e-detailrowexpand, .e-detailrowcollapse` | `role="button"` | Identifies the detail-row toggle as a button. |
|  | `aria-label` | Names the action as expanding or collapsing the row. |
|  | `aria-expanded` | Reports whether the detail row is expanded. |
| `.e-recordplusexpand` | `aria-expanded` | Reports that the record or group is expanded. |
| `.e-recordpluscollapse` | `aria-expanded` | Reports that the record or group is collapsed. |
| `.e-recordplusexpand .e-icons` | `role="button"` | Identifies the expand icon control as a button. |
| `.e-recordpluscollapse .e-icons` | `role="button"` | Identifies the collapse icon control as a button. |

### Column chooser

| CSS selector | Attribute | Purpose |
|---|---|---|
| `.e-ccsearch` | `aria-labelledby` | Associates the chooser search input with its label. |
|  | `aria-label` | Names the chooser search input in the adaptive layout. |
| `.e-cc .e-checkbox-wrapper input` | `aria-labelledby` | Associates a chooser checkbox with its visible label. |

### Editing

| CSS selector | Attribute | Purpose |
|---|---|---|
| `.e-checkbox-wrapper.e-wrapper` | `role="checkbox"` | Identifies a Boolean editor as a checkbox. |
|  | `aria-checked` | Reports the Boolean editor’s checked state. |

### Tooltips

| CSS selector | Attribute | Purpose |
|---|---|---|
| `.e-tooltip-wrap` | `role="tooltip"` | Identifies the tooltip content. |
|  | `aria-hidden="false"` | Exposes the displayed tooltip to assistive technology. |
| `.e-headercell[aria-describedby]` | `aria-describedby` | Associates a header with its tooltip description when one is displayed. |
| `.e-rowcell[aria-describedby]` | `aria-describedby` | Associates a data cell with its tooltip description when one is displayed. |

### Clipboard

| CSS selector | Attribute | Purpose |
|---|---|---|
| `.e-clipboard` | `aria-label="clipboard"` | Names the Grid’s clipboard helper. |
|  | `aria-hidden="true"` | Hides the helper from assistive technology. |

The Blazor Data Grid uses a two-table structure for header and content. ARIA roles and attributes are applied to parent and child elements to enhance screen reader support. This structure may trigger warnings in automated accessibility tools, but it does not affect how screen readers interpret the content.

Accessibility checker tools may report the following known issues:

* **aria-required-children:** Appears when rendering the Blazor Data Grid without certain features or when toolbar and grouping are enabled. Ensure required child roles are present and suppress false positives if the structure is intentional.
* **color-contrast:** Can occur when the search item is enabled in the toolbar. Adjust theme variables or apply custom CSS to meet WCAG 2.2 AA contrast requirements.
* **Invalid explicit ARIA roles on <tr>, <th>, <td>:** These warnings result from applying roles like row, columnheader, and gridcell to support assistive technologies. Confirm that navigation remains functional and document exceptions for audits.
* **Role inheritance conflicts (role="button" with rowgroup descendants):** May appear when toolbar cells contain buttons. Maintain DOM hierarchy and verify focus order manually.
* **Content not within a landmark element:** Add page-level landmarks (<header>, <main>, <nav>) to scope interactive regions.
* **Multiple elements with role="search" lacking unique labels:** Assign unique aria-label or aria-labelledby attributes to each search region.
* **Text contrast 4.10:** Improve contrast ratio to at least 4.5:1 using CSS for standard text.
* **Blazor Data Grid lacks a programmatic name:** Set aria-label or aria-labelledby on the main Blazor Data Grid container.
* **role="rowgroup" not owned by a grid:** Ensure grouped content remains within the element that has role="grid".

To improve accessibility, apply page landmarks, assign unique labels to search regions, and verify that color contrast meets WCAG 2.2 AA standards. When customizing styles, maintain visible focus indicators and a logical focus order.

## Keyboard interaction

The Blazor Data Grid supports keyboard navigation based on the ARIA grid [keyboard interaction](https://www.w3.org/WAI/ARIA/apg/patterns/grid/#keyboard-interaction) guidelines. This enables efficient navigation for scenarios involving keyboard input or assistive technologies.

The supported keyboard shortcuts are listed below.

<b>Pager</b>

| Windows                                                                 | Mac                                 | Actions                                |
|-------------------------------------------------------------------------|-------------------------------------|----------------------------------------|
| <kbd>Tab</kbd>                                                          | <kbd>Tab</kbd>                      | Move focus to the next pager item.     |
| <kbd>Shift</kbd> + <kbd>Tab</kbd>                                       | <kbd>⇧</kbd> + <kbd>Tab</kbd>       | Move focus to the previous pager item. |
| <kbd>Enter</kbd> / <kbd>Space</kbd>                                     | <kbd>Enter</kbd> / <kbd>Space</kbd> | Select the currently focused page.     |
| <kbd>PageUp</kbd> / <kbd>←</kbd>                                        | <kbd>←</kbd>                        | Navigate to the previous page.         |
| <kbd>PageDown</kbd> / <kbd>→</kbd>                                      | <kbd>→</kbd>                        | Navigate to the next page.             |
| <kbd>Home</kbd> / <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>PageUp</kbd>  | <kbd>Fn</kbd> + <kbd>←</kbd>        | Navigate to the first page.            |
| <kbd>End</kbd> / <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>PageDown</kbd> | <kbd>Fn</kbd> + <kbd>→</kbd>        | Navigate to the last page.             |

**Virtualization**

| Windows                        | Mac                         | Actions                                                    |
|--------------------------------|-----------------------------|------------|
| <kbd>Page Up</kbd>             | <kbd>Page Up</kbd>          | Scrolls up by one viewport while keeping the focused row in the same relative position. |
| <kbd>Page Down</kbd>           | <kbd>Page Down</kbd>        | Scrolls down by one viewport while keeping the focused row in the same relative position. |
| <kbd>Ctrl</kbd> + <kbd>↑</kbd> | <kbd>⌘</kbd> + <kbd>↑</kbd> | Moves focus to the first row of the current column. |
| <kbd>Ctrl</kbd> + <kbd>↓</kbd> | <kbd>⌘</kbd> + <kbd>↓</kbd> | Moves focus to the last row of the current column. |

> **Note:** These keyboard shortcuts apply only when virtualization is enabled via the `EnableVirtualization` property. These shortcuts have no effect when virtualization is disabled.

<b>Focus Elements</b>

| Windows                           | Mac                                         | Actions                                                    |
|-----------------------------------|---------------------------------------------|------------------------------------------------------------|
| <kbd>Home</kbd>                   | <kbd>Fn</kbd> + <kbd>←</kbd>                | Move focus to the first cell of the focused row.           |
| <kbd>End</kbd>                    | <kbd>Fn</kbd> + <kbd>→</kbd>                | Move focus to the last cell of the focused row.            |
| <kbd>Ctrl</kbd> + <kbd>Home</kbd> | <kbd>⌘</kbd> + <kbd>Fn</kbd> + <kbd>←</kbd> | Move focus to the first cell of the first row in the Blazor DataTable. |
| <kbd>Ctrl</kbd> + <kbd>End</kbd>  | <kbd>⌘</kbd> + <kbd>Fn</kbd> + <kbd>→</kbd> | Move focus to the last cell of the last row in the Blazor DataTable.   |
| <kbd>↑</kbd>                      | <kbd>↑</kbd>                                | Move the cell focus up from the focused cell.              |
| <kbd>↓</kbd>                      | <kbd>↓</kbd>                                | Move the cell focus down from the focused cell.            |
| <kbd>→</kbd>                      | <kbd>→</kbd>                                | Move the cell focus right from the focused cell.           |
| <kbd>←</kbd>                      | <kbd>←</kbd>                                | Move the cell focus left from the focused cell.            |
| <kbd>Alt</kbd> + <kbd>J</kbd>     | <kbd>⌥</kbd> + <kbd>J</kbd>                 | Move focus to the Blazor Data Grid.                                    |
| <kbd>Alt</kbd> + <kbd>W</kbd>     | <kbd>⌥</kbd> + <kbd>W</kbd>                 | Move focus to the Blazor Data Grid content element.                    |

<b>Selection</b>

| Windows                             | Mac                             | Actions                                    |
|-------------------------------------|---------------------------------|--------------------------------------------|
| <kbd>↑</kbd>                        | <kbd>↑</kbd>                    | Move the row/cell selection up.            |
| <kbd>↓</kbd>                        | <kbd>↓</kbd>                    | Move the row/cell selection down.          |
| <kbd>→</kbd>                        | <kbd>→</kbd>                    | Move the cell selection right.             |
| <kbd>←</kbd>                        | <kbd>←</kbd>                    | Move the cell selection left.              |
| <kbd>Shift</kbd> + <kbd>↑</kbd>     | <kbd>⇧</kbd> + <kbd>↑</kbd>     | Extend the row/cell selection upward.      |
| <kbd>Shift</kbd> + <kbd>↓</kbd>     | <kbd>⇧</kbd> + <kbd>↓</kbd>     | Extend the row/cell selection downward.    |
| <kbd>Shift</kbd> + <kbd>→</kbd>     | <kbd>⇧</kbd> + <kbd>→</kbd>     | Extend the cell selection to the right.    |
| <kbd>Shift</kbd> + <kbd>←</kbd>     | <kbd>⇧</kbd> + <kbd>←</kbd>     | Extend the cell selection to the left.     |
| <kbd>Enter</kbd>                    | <kbd>Enter</kbd>                | Move the row/cell selection down.          |
| <kbd>Shift</kbd> + <kbd>Enter</kbd> | <kbd>⇧</kbd> + <kbd>Enter</kbd> | Move the row/cell selection up.            |
| <kbd>Esc</kbd>                      | <kbd>Esc</kbd>                  | Deselect all selected rows/cells.          |
| <kbd>Ctrl</kbd> + <kbd>A</kbd>      | <kbd>⌘</kbd> + <kbd>A</kbd>     | Select all rows/cells on the current page. |

<b>Grouping</b>

| Windows                            | Mac                             | Actions                             |
|------------------------------------|---------------------------------|-------------------------------------|
| <kbd>Ctrl</kbd> + <kbd>↑</kbd>     | <kbd>⌘</kbd> + <kbd>↑</kbd>     | Collapse all visible groups.        |
| <kbd>Ctrl</kbd> + <kbd>↓</kbd>     | <kbd>⌘</kbd> + <kbd>↓</kbd>     | Expand all visible groups.          |
| <kbd>Ctrl</kbd> + <kbd>Space</kbd> | <kbd>⌘</kbd> + <kbd>Space</kbd> | Group by the focused header column. |
| <kbd>Alt</kbd> + <kbd>↑</kbd>      | <kbd>⌥</kbd> + <kbd>↑</kbd>     | Collapse the selected group.        |
| <kbd>Alt</kbd> + <kbd>↓</kbd>      | <kbd>⌥</kbd> + <kbd>↓</kbd>     | Expand the selected group.          |

<b>Print</b>

| Windows                        | Mac                         | Actions         |
|--------------------------------|-----------------------------|-----------------|
| <kbd>Ctrl</kbd> + <kbd>P</kbd> | <kbd>⌘</kbd> + <kbd>P</kbd> | Print the Blazor Data Grid. |

<b>Clipboard</b>

| Windows                                           | Mac                                        | Actions                                                    |
|---------------------------------------------------|--------------------------------------------|------------------------------------------------------------|
| <kbd>Ctrl</kbd> + <kbd>C</kbd>                    | <kbd>⌘</kbd> + <kbd>C</kbd>                | Copy selected rows or cells to the clipboard.              |
| <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>H</kbd> | <kbd>⌘</kbd> + <kbd>⇧</kbd> + <kbd>H</kbd> | Copy selected rows or cells with headers to the clipboard. |

<b>Editing</b>

| Windows                             | Mac                             | Actions                                                                                                                      |
|-------------------------------------|---------------------------------|------------------------------------------------------------------------------------------------------------------------------|
| <kbd>F2</kbd>                       | <kbd>F2</kbd>                   | Start editing the selected row (Normal/Dialog) or the selected cell (Batch).                                                 |
| <kbd>Enter</kbd>                    | <kbd>Enter</kbd>                | Save the form (Normal/Dialog) or save the current cell and start editing the next row cell (Batch).                          |
| <kbd>Insert</kbd>                   | <kbd>⌥</kbd> + <kbd>Enter</kbd> | Create a new add form based on the NewRowPosition.                                                                           |
| <kbd>Delete</kbd>                   | <kbd>Delete</kbd>               | Delete the selected record.                                                                                                  |
| <kbd>Tab</kbd>                      | <kbd>Tab</kbd>                  | Navigate to the next editable cell (Normal/Dialog) or save the current cell and start editing the next cell (Batch).         |
| <kbd>Shift</kbd> + <kbd>Tab</kbd>   | <kbd>⇧</kbd> + <kbd>Tab</kbd>   | Navigate to the previous editable cell (Normal/Dialog) or save the current cell and start editing the previous cell (Batch). |
| <kbd>Shift</kbd> + <kbd>Enter</kbd> | <kbd>⇧</kbd> + <kbd>Enter</kbd> | Save the current cell and start editing the previous row cell (Batch).                                                       |

<b>Filtering</b>

| Windows                       | Mac                         | Actions                                                                     |
|-------------------------------|-----------------------------|-----------------------------------------------------------------------------|
| <kbd>Alt</kbd> + <kbd>↓</kbd> | <kbd>⌥</kbd> + <kbd>↓</kbd> | Open the filter menu (Excel, menu, or checkbox) when its header is focused. |

<b>Column Menu</b>

| Windows                       | Mac                           | Actions                                          |
|-------------------------------|-------------------------------|--------------------------------------------------|
| <kbd>Alt</kbd> + <kbd>↓</kbd> | <kbd>Alt</kbd> + <kbd>↓</kbd> | Open the column menu when its header is focused. |

<b>Reordering</b>

| Windows | Mac | Actions |
| ----- | ----- | ----- |
| <kbd>Ctrl</kbd> + <kbd>←</kbd> / <kbd>→</kbd> | <kbd>⌘</kbd> + <kbd>←</kbd> / <kbd>→</kbd> | Reorder the focused header column to the left or right. |

<b>Sorting</b>

| Windows                                       | Mac                                        | Actions                                                 |
|-----------------------------------------------|--------------------------------------------|---------------------------------------------------------|
| <kbd>Ctrl</kbd> + <kbd>←</kbd> / <kbd>→</kbd> | <kbd>⌘</kbd> + <kbd>←</kbd> / <kbd>→</kbd> | Reorder the focused header column to the left or right. |
<br>

> On Mac devices, the <kbd>Command</kbd> and <kbd>Control</kbd> keys can be interchanged based on system settings. When this switch is active, use the <kbd>Command</kbd> key in place of <kbd>Control</kbd>, and <kbd>Control</kbd> in place of <kbd>Command</kbd> for keyboard interactions.
For example:

- To group columns when a header is focused, use <kbd>Command + Space</kbd>.
- To expand visible groups, use <kbd>Ctrl + Down Arrow</kbd>.

## Custom Keyboard Navigation

Custom keyboard navigation in the Syncfusion® Blazor DataGrid changes the keys used to run grid actions, such as navigation, sorting, grouping, editing, and copying. A default shortcut can be replaced with a new key combination, or a default keyboard action can be disabled. Actions without a custom setting keep the default shortcuts.

To customize keyboard shortcuts, assign a `GridCustomKeyboardShortcuts` object to the **KeyboardShortcuts** property of the `SfGrid` component. Shortcuts can be configured for actions in the **DataCell**, **Header**, **EditCell**, **GroupRow**, **DetailRow**, and **Common** categories. Each category matches the grid area where the action runs.

| Category | Grid area |
|----------|-----------|
| **DataCell** | Focused data cells. |
| **Header** | Focused header cells. |
| **EditCell** | Cells in edit mode. |
| **GroupRow** | Focused group caption rows. |
| **DetailRow** | Focused rows with a detail template. |
| **Common** | Grid-wide actions, such as print, copy, and paste. |

### Default keyboard shortcuts

The following tables list the actions in each category and the default shortcuts.

**DataCell**

| Action | Windows | Mac | Description |
|--------|---------|-----|---|
| NavigateUp | <kbd>Shift</kbd> + <kbd>Enter</kbd> | <kbd>⇧</kbd> + <kbd>Enter</kbd> | Move focus to the cell above. |
| NavigateDown | <kbd>Enter</kbd> / <kbd>↓</kbd> / <kbd>Shift</kbd> + <kbd>↓</kbd> | <kbd>Enter</kbd> / <kbd>↓</kbd> / <kbd>⇧</kbd> + <kbd>↓</kbd> | Move focus to the cell below. |
| NavigateLeft | <kbd>Shift</kbd> + <kbd>Tab</kbd> | <kbd>⇧</kbd> + <kbd>Tab</kbd> | Move focus to the previous cell. |
| NavigateRight | <kbd>Tab</kbd> / <kbd>→</kbd> / <kbd>Shift</kbd> + <kbd>→</kbd> | <kbd>Tab</kbd> / <kbd>→</kbd> / <kbd>⇧</kbd> + <kbd>→</kbd> | Move focus to the next cell. |
| NavigateRowStart | <kbd>Home</kbd> | <kbd>Fn</kbd> + <kbd>←</kbd> | Move focus to the first cell in the current row. |
| NavigateRowEnd | <kbd>End</kbd> | <kbd>Fn</kbd> + <kbd>→</kbd> | Move focus to the last cell in the current row. |
| NavigateGridStart | <kbd>Ctrl</kbd> + <kbd>Home</kbd> | <kbd>⌘</kbd> + <kbd>Fn</kbd> + <kbd>←</kbd> | Move focus to the first cell in the grid. |
| NavigateGridEnd | <kbd>Ctrl</kbd> + <kbd>End</kbd> | <kbd>⌘</kbd> + <kbd>Fn</kbd> + <kbd>→</kbd> | Move focus to the last cell in the grid. |
| StartEdit | <kbd>F2</kbd> | <kbd>F2</kbd> | Begin editing the focused cell. |
| AddRecord | <kbd>Insert</kbd> | <kbd>⌥</kbd> + <kbd>Enter</kbd> | Add a new row. |
| DeleteRecord | <kbd>Delete</kbd> | <kbd>Delete</kbd> | Delete the focused row or selected rows. |
| SelectAll | <kbd>Ctrl</kbd> + <kbd>A</kbd> | <kbd>⌘</kbd> + <kbd>A</kbd> | Select all rows. |
| PageUp | <kbd>PageUp</kbd> | <kbd>PageUp</kbd> | Move to the previous page. |
| PageDown | <kbd>PageDown</kbd> | <kbd>PageDown</kbd> | Move to the next page. |
| Undo | <kbd>Ctrl</kbd> + <kbd>Z</kbd> | <kbd>⌘</kbd> + <kbd>Z</kbd> | Undo the last edit operation. |
| Redo | <kbd>Ctrl</kbd> + <kbd>Y</kbd> | <kbd>⌘</kbd> + <kbd>⇧</kbd> + <kbd>Z</kbd> | Redo the last undone operation. |

**Header**

| Action | Windows | Mac | Description |
|--------|---------|-----|---|
| SortColumn | <kbd>Enter</kbd> / <kbd>Ctrl</kbd> + <kbd>Enter</kbd> | <kbd>Enter</kbd> / <kbd>⌘</kbd> + <kbd>Enter</kbd> | Sort the focused column. |
| ToggleHeaderCheckbox | <kbd>Space</kbd> | <kbd>Space</kbd> | Select or clear all rows using the header checkbox. |
| MoveFocusToFirstRow | <kbd>Alt</kbd> + <kbd>W</kbd> | <kbd>⌥</kbd> + <kbd>W</kbd> | Move focus to the first data row. |
| NavigateLeft | <kbd>Shift</kbd> + <kbd>Tab</kbd> | <kbd>⇧</kbd> + <kbd>Tab</kbd> | Move focus to the previous header cell. |
| NavigateRight | <kbd>Tab</kbd> | <kbd>Tab</kbd> | Move focus to the next header cell. |
| GroupColumn | <kbd>Ctrl</kbd> + <kbd>Space</kbd> | <kbd>⌘</kbd> + <kbd>Space</kbd> | Group or ungroup the focused column. |
| ReorderColumnLeft | <kbd>Ctrl</kbd> + <kbd>←</kbd> | <kbd>⌘</kbd> + <kbd>←</kbd> | Move the focused column to the left. |
| ReorderColumnRight | <kbd>Ctrl</kbd> + <kbd>→</kbd> | <kbd>⌘</kbd> + <kbd>→</kbd> | Move the focused column to the right. |
| FocusFilterBar | <kbd>↓</kbd> | <kbd>↓</kbd> | Move focus to the filter bar. |
| OpenColumnMenu | <kbd>Alt</kbd> + <kbd>↓</kbd> | <kbd>⌥</kbd> + <kbd>↓</kbd> | Open the column menu. |
| OpenFilterMenu | <kbd>Alt</kbd> + <kbd>↓</kbd> | <kbd>⌥</kbd> + <kbd>↓</kbd> | Open the filter menu for the focused column. |

**EditCell**

| Action | Windows | Mac | Description |
|--------|---------|-----|---|
| Escape | <kbd>Escape</kbd> | <kbd>Escape</kbd> | Cancel the current edit. |
| EditEndAndTabNext | <kbd>Tab</kbd> | <kbd>Tab</kbd> | Save the edit and move to the next editable cell. |
| EditEndAndShiftTabPrev | <kbd>Shift</kbd> + <kbd>Tab</kbd> | <kbd>⇧</kbd> + <kbd>Tab</kbd> | Save the edit and move to the previous editable cell. |

**GroupRow**

| Action | Windows | Mac | Description |
|--------|---------|-----|---|
| ExpandGroup | <kbd>→</kbd> | <kbd>→</kbd> | Expand the focused group. |
| CollapseGroup | <kbd>←</kbd> | <kbd>←</kbd> | Collapse the focused group. |
| ExpandAllGroup | <kbd>Ctrl</kbd> + <kbd>↓</kbd> | <kbd>⌘</kbd> + <kbd>↓</kbd> | Expand all groups. |
| CollapseAllGroup | <kbd>Ctrl</kbd> + <kbd>↑</kbd> | <kbd>⌘</kbd> + <kbd>↑</kbd> | Collapse all groups. |

**DetailRow**

| Action | Windows | Mac | Description |
|--------|---------|-----|---|
| ExpandDetailRow | <kbd>Enter</kbd> / <kbd>Alt</kbd> + <kbd>↓</kbd> | <kbd>Enter</kbd> / <kbd>⌥</kbd> + <kbd>↓</kbd> | Expand the focused detail row. |
| CollapseDetailRow | <kbd>Enter</kbd> / <kbd>Alt</kbd> + <kbd>↑</kbd> | <kbd>Enter</kbd> / <kbd>⌥</kbd> + <kbd>↑</kbd> | Collapse the focused detail row. |
| ExpandAllDetailRows | <kbd>Ctrl</kbd> + <kbd>↓</kbd> | <kbd>⌘</kbd> + <kbd>↓</kbd> | Expand all detail rows. |
| CollapseAllDetailRows | <kbd>Ctrl</kbd> + <kbd>↑</kbd> | <kbd>⌘</kbd> + <kbd>↑</kbd> | Collapse all detail rows. |

**Common**

| Action | Windows | Mac | Description |
|--------|---------|-----|---|
| Print | <kbd>Ctrl</kbd> + <kbd>P</kbd> | <kbd>⌘</kbd> + <kbd>P</kbd> | Open the browser print dialog. |
| Copy | <kbd>Ctrl</kbd> + <kbd>C</kbd> | <kbd>⌘</kbd> + <kbd>C</kbd> | Copy selected cells to the clipboard. |
| CopyWithHeaders | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>H</kbd> | <kbd>⌘</kbd> + <kbd>⇧</kbd> + <kbd>H</kbd> | Copy selected cells along with the column headers. |
| Paste | <kbd>Ctrl</kbd> + <kbd>V</kbd> | <kbd>⌘</kbd> + <kbd>V</kbd> | Paste clipboard content into the grid. |

### Assign custom keyboard shortcuts

The `GridCustomKeyboardShortcuts` object contains one dictionary for each category, such as **Header** or **DataCell**. Each dictionary maps a `GridKeyboardAction` value to a key combination string, such as `"Alt+S"` or `"Ctrl+Shift+H"`. When the mapped keys are pressed in the matching grid area, the DataGrid runs the mapped action.

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}
@using Syncfusion.Blazor.Grids

<SfGrid DataSource="@GridData"
    AllowPaging="true"
    AllowSorting="true"
    AllowGrouping="true"
    AllowReordering="true"
    AllowSelection="true"
    AllowFiltering="true"
    Toolbar="@(new List<string>() { "Add", "Edit", "Delete", "Update", "Cancel" })"
    KeyboardShortcuts="@Shortcuts"
    Height="400">
    <GridEditSettings AllowEditing="true" AllowAdding="true" AllowDeleting="true" Mode="EditMode.Batch"></GridEditSettings>
    <GridFilterSettings Type="FilterType.Menu"></GridFilterSettings>
    <GridColumns>
        <GridColumn Type="ColumnType.CheckBox" Width="50"></GridColumn>
        <GridColumn Field="@nameof(OrderData.OrderID)" HeaderText="Order ID" IsPrimaryKey="true" Width="120" />
        <GridColumn Field="@nameof(OrderData.CustomerID)" HeaderText="Customer Name" Width="150" />
        <GridColumn Field="@nameof(OrderData.ShipCity)" HeaderText="Ship City" Width="120" />
        <GridColumn Field="@nameof(OrderData.OrderDate)" HeaderText="Order Date" Format="d" Width="140" />
        <GridColumn Field="@nameof(OrderData.ShipName)" HeaderText="Ship Name" Width="160" />
    </GridColumns>
</SfGrid>

@code {

    public List<OrderData> GridData { get; set; }

    protected override void OnInitialized()
    {
        GridData = OrderData.GetAllRecords();
    }

    private GridCustomKeyboardShortcuts Shortcuts { get; } = new()
    {
        Header = new Dictionary<GridKeyboardAction, string>
        {
            { GridKeyboardAction.NavigateLeft, "Alt+J" },
            { GridKeyboardAction.NavigateRight, "Alt+L" },
            { GridKeyboardAction.SortColumn, "Alt+S" },
            { GridKeyboardAction.GroupColumn, "Alt+G" },
            { GridKeyboardAction.ReorderColumnLeft, "Ctrl+J" },
            { GridKeyboardAction.ReorderColumnRight, "Ctrl+L" },
            { GridKeyboardAction.ToggleHeaderCheckbox, "Alt+H" },
            { GridKeyboardAction.MoveFocusToFirstRow, "Alt+R" },
            { GridKeyboardAction.OpenColumnMenu, "Alt+M" },
            { GridKeyboardAction.OpenFilterMenu, "Ctrl+F" }
        },
        DataCell = new Dictionary<GridKeyboardAction, string>
        {
            { GridKeyboardAction.NavigateUp, "Alt+I" },
            { GridKeyboardAction.NavigateDown, "Alt+K" },
            { GridKeyboardAction.NavigateLeft, "Alt+J" },
            { GridKeyboardAction.NavigateRight, "Alt+L" },
            { GridKeyboardAction.NavigateRowStart, "Alt+U" },
            { GridKeyboardAction.NavigateRowEnd, "Alt+O" },
            { GridKeyboardAction.NavigateGridStart, "Ctrl+U" },
            { GridKeyboardAction.NavigateGridEnd, "Ctrl+O" },
            { GridKeyboardAction.StartEdit, "Alt+E" },
            { GridKeyboardAction.AddRecord, "Alt+A" },
            { GridKeyboardAction.DeleteRecord, "Alt+D" },
        },
        GroupRow = new Dictionary<GridKeyboardAction, string>
        {
            { GridKeyboardAction.ExpandGroup, "Alt+C" },
            { GridKeyboardAction.CollapseGroup, "Alt+V" },
            { GridKeyboardAction.ExpandAllGroup, "Ctrl+C" },
            { GridKeyboardAction.CollapseAllGroup, "Ctrl+V" }
        },
        EditCell = new Dictionary<GridKeyboardAction, string>
        {
            { GridKeyboardAction.Escape, "Alt+B" }
        },
        Common = new Dictionary<GridKeyboardAction, string>
        {
            { GridKeyboardAction.Copy, "Ctrl+U" },
            { GridKeyboardAction.CopyWithHeaders, "Ctrl+I" },
        }
    };
}
{% endhighlight %}
{% highlight c# tabtitle="OrderData.cs" %}
public class OrderData
{
    public static List<OrderData> Orders = new List<OrderData>();

    public OrderData() { }

    public OrderData(int? OrderID, string CustomerID, string ShipCity, string ShipName, DateTime? OrderDate)
    {
        this.OrderID = OrderID;
        this.CustomerID = CustomerID;
        this.ShipCity = ShipCity;
        this.ShipName = ShipName;
        this.OrderDate = OrderDate;
    }

    public static List<OrderData> GetAllRecords()
    {
        if (Orders.Count() == 0)
        {
            int OrderID = 10247;
            for (int i = 1; i < 2; i++)
            {
                Orders.Add(new OrderData(OrderID + 1, "VINET", "Reims", "Vins et alcools Chevali", new DateTime(2026, 1, 1)));
                Orders.Add(new OrderData(OrderID + 2, "TOMSP", "Münster", "Toms Spezialitäten", new DateTime(2026, 1, 2)));
                Orders.Add(new OrderData(OrderID + 3, "HANAR", "Rio de Janeiro", "Hanari Carnes", new DateTime(2026, 1, 3)));
                Orders.Add(new OrderData(OrderID + 4, "VICTE", "Lyon", "Victuailles en stock", new DateTime(2026, 1, 4)));
                Orders.Add(new OrderData(OrderID + 5, "SUPRD", "Charleroi", "Suprêmes délices", new DateTime(2026, 1, 5)));
                Orders.Add(new OrderData(OrderID + 6, "HANAR", "Lyon", "Hanari Carnes", new DateTime(2026, 1, 6)));
                Orders.Add(new OrderData(OrderID + 7, "CHOPS", "Rio de Janeiro", "Chop-suey Chinese", new DateTime(2026, 1, 7)));
                Orders.Add(new OrderData(OrderID + 8, "ERNSH", "Münster", "Richter Supermarkt", new DateTime(2026, 1, 8)));
                Orders.Add(new OrderData(OrderID + 9, "WELLI", "Reims", "Wellington Import", new DateTime(2026, 1, 9)));
                OrderID += 9;
            }
        }
        return Orders;
    }

    public int? OrderID { get; set; }
    public string CustomerID { get; set; }
    public string ShipCity { get; set; }
    public string ShipName { get; set; }
    public DateTime? OrderDate { get; set; }
}
{% endhighlight %}
{% endtabs %}

N> A single action can respond to more than one key combination. For example, the `NavigateDown` action in the **DataCell** category responds to <kbd>Enter</kbd>, <kbd>↓</kbd>, and <kbd>Shift</kbd> + <kbd>↓</kbd> by default.

### Disable default keyboard actions

Disabling a default keyboard action stops the action from running when the default keys are pressed. To disable an action, map the matching `GridKeyboardAction` value to `string.Empty` in the category dictionary.

The following example disables the default sorting and grouping shortcuts in the **Header** category.

| Action | Default shortcut (Windows) | Default shortcut (Mac) | Result |
|--------|----------------------------|------------------------|--------|
| `GridKeyboardAction.SortColumn` | <kbd>Enter</kbd> / <kbd>Ctrl</kbd> + <kbd>Enter</kbd> | <kbd>Enter</kbd> / <kbd>⌘</kbd> + <kbd>Enter</kbd> | Sorting from a focused header cell is disabled. |
| `GridKeyboardAction.GroupColumn` | <kbd>Ctrl</kbd> + <kbd>Space</kbd> | <kbd>⌘</kbd> + <kbd>Space</kbd> | Grouping from a focused header cell is disabled. |

Other header shortcuts, such as navigation, column reordering, and opening the filter menu, continue to use the default keys.

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}
@using Syncfusion.Blazor.Grids

<SfGrid DataSource="@GridData"
    AllowPaging="true"
    AllowSorting="true"
    AllowGrouping="true"
    AllowReordering="true"
    AllowSelection="true"
    AllowFiltering="true"
    @ref="Grid"
    Toolbar="@(new List<string>() { "Add", "Edit", "Delete", "Update", "Cancel" })"
    KeyboardShortcuts="@Shortcuts"
    Height="400">
    <GridEditSettings AllowEditing="true" AllowAdding="true" AllowDeleting="true"></GridEditSettings>
    <GridFilterSettings Type="FilterType.Menu"></GridFilterSettings>
    <GridSelectionSettings CheckboxOnly="true"></GridSelectionSettings>
    <GridColumns>
        <GridColumn Type="ColumnType.CheckBox" Width="50"></GridColumn>
        <GridColumn Field="@nameof(OrderData.OrderID)" HeaderText="Order ID" IsPrimaryKey="true" Width="120" />
        <GridColumn Field="@nameof(OrderData.CustomerID)" HeaderText="Customer Name" Width="150" />
        <GridColumn Field="@nameof(OrderData.ShipCity)" HeaderText="Ship City" Width="120" />
        <GridColumn Field="@nameof(OrderData.OrderDate)" HeaderText="Order Date" Format="d" Width="140" />
        <GridColumn Field="@nameof(OrderData.ShipName)" HeaderText="Ship Name" Width="160" />
    </GridColumns>
</SfGrid>

@code {
    private SfGrid<OrderData> Grid { get; set; } = default!;

    public List<OrderData> GridData { get; set; }

    protected override void OnInitialized()
    {
        GridData = OrderData.GetAllRecords();
    }

    private GridCustomKeyboardShortcuts Shortcuts { get; } = new()
    {
        Header = new Dictionary<GridKeyboardAction, string>
        {
            { GridKeyboardAction.SortColumn, string.Empty },
            { GridKeyboardAction.GroupColumn, string.Empty }
        }
    };
}
{% endhighlight %}
{% highlight c# tabtitle="OrderData.cs" %}
public class OrderData
{
    public static List<OrderData> Orders = new List<OrderData>();

    public OrderData() { }

    public OrderData(int? OrderID, string CustomerID, string ShipCity, string ShipName, DateTime? OrderDate)
    {
        this.OrderID = OrderID;
        this.CustomerID = CustomerID;
        this.ShipCity = ShipCity;
        this.ShipName = ShipName;
        this.OrderDate = OrderDate;
    }

    public static List<OrderData> GetAllRecords()
    {
        if (Orders.Count() == 0)
        {
            int OrderID = 10247;
            for (int i = 1; i < 2; i++)
            {
                Orders.Add(new OrderData(OrderID + 1, "VINET", "Reims", "Vins et alcools Chevali", new DateTime(2026, 1, 1)));
                Orders.Add(new OrderData(OrderID + 2, "TOMSP", "Münster", "Toms Spezialitäten", new DateTime(2026, 1, 2)));
                Orders.Add(new OrderData(OrderID + 3, "HANAR", "Rio de Janeiro", "Hanari Carnes", new DateTime(2026, 1, 3)));
                Orders.Add(new OrderData(OrderID + 4, "VICTE", "Lyon", "Victuailles en stock", new DateTime(2026, 1, 4)));
                Orders.Add(new OrderData(OrderID + 5, "SUPRD", "Charleroi", "Suprêmes délices", new DateTime(2026, 1, 5)));
                Orders.Add(new OrderData(OrderID + 6, "HANAR", "Lyon", "Hanari Carnes", new DateTime(2026, 1, 6)));
                Orders.Add(new OrderData(OrderID + 7, "CHOPS", "Rio de Janeiro", "Chop-suey Chinese", new DateTime(2026, 1, 7)));
                Orders.Add(new OrderData(OrderID + 8, "ERNSH", "Münster", "Richter Supermarkt", new DateTime(2026, 1, 8)));
                Orders.Add(new OrderData(OrderID + 9, "WELLI", "Reims", "Wellington Import", new DateTime(2026, 1, 9)));
                OrderID += 9;
            }
        }
        return Orders;
    }

    public int? OrderID { get; set; }
    public string CustomerID { get; set; }
    public string ShipCity { get; set; }
    public string ShipName { get; set; }
    public DateTime? OrderDate { get; set; }
}
{% endhighlight %}
{% endtabs %}

## Dragging Movements

WCAG 2.2 Success Criterion 2.5.7, [Dragging Movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements), requires a single-pointer alternative for any function that uses dragging, unless dragging is essential. Users who cannot drag can use the following alternatives in the Blazor DataGrid.

| Task | Drag-based method | Alternative without dragging |
|------|-------------------|------------------------------|
| Group a column | Drag the header to the group drop area. | Open the [Column Menu](https://help.syncfusion.com/grid-sdk/blazor/data-grid/column-menu) and select **Group**, or press <kbd>Ctrl</kbd> + <kbd>Space</kbd> on the focused header. |
| Ungroup a column | Drag the grouped header out of the group drop area. | Open the Column Menu and select **Ungroup**. |
| Reorder a column | Drag the header to a new position. | Press <kbd>Ctrl</kbd> + <kbd>←</kbd> or <kbd>Ctrl</kbd> + <kbd>→</kbd> on the focused header, or add a custom context menu item that calls the reorder API (see below). |
| Reorder a row | Drag the row handle. | Call the `ReorderRowAsync` method. This requires `AllowRowDragAndDrop` to be enabled. |

### Reorder columns from the context menu

The default context menu does not include a column or row reorder item. To add one, define a custom item in the `ContextMenuItems` property. In the `ContextMenuItemClicked` handler, call a reorder API. The example below adds a **Move column to first position** command to the column header context menu. The command calls the `ReorderColumnByTargetIndexAsync` method, which moves the column to the index you pass. For more details, see [Reorder columns via programmatically](https://help.syncfusion.com/grid-sdk/blazor/data-grid/column-reorder#reorder-columns-via-programmatically).

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}

@using Syncfusion.Blazor.Grids

<SfGrid @ref="Grid" DataSource="@Orders" AllowReordering="true" Height="315"
        ContextMenuItems="@(new List<object>() { "Copy", new ContextMenuItemModel { Text = "Move column to first position", Target = ".e-headercell", Id = "movecolumnfirst" } })">
    <GridEvents ContextMenuItemClicked="OnContextMenuClick" TValue="OrderData"></GridEvents>
    <GridColumns>
        <GridColumn Field="@nameof(OrderData.OrderID)" HeaderText="Order ID" Width="120"></GridColumn>
        <GridColumn Field="@nameof(OrderData.CustomerID)" HeaderText="Customer Name" Width="150"></GridColumn>
        <GridColumn Field="@nameof(OrderData.ShipCity)" HeaderText="Ship City" Width="120"></GridColumn>
    </GridColumns>
</SfGrid>

@code {
    private SfGrid<OrderData>? Grid;

    private async Task OnContextMenuClick(ContextMenuClickEventArgs<OrderData> args)
    {
        if (args.Item.Id == "movecolumnfirst" && args.Column != null)
        {
            await Grid!.ReorderColumnByTargetIndexAsync(args.Column.Field, 0);
        }
    }
}

{% endhighlight %}
{% endtabs %}

> **Note:** `OrderData` is your data model with the `OrderID`, `CustomerID`, and `ShipCity` properties. Use the same model in the `DataSource` property.

## Ensuring accessibility

The Blazor DataGrid is validated for accessibility using [axe-core](https://www.nuget.org/packages/Deque.AxeCore.Playwright) integrated with Playwright tests.
Accessibility compliance can be evaluated using the interactive [sample](https://blazor.syncfusion.com/accessibility/datagrid), which demonstrates the Blazor Data Grid's behavior with accessibility tools and validation steps.

## See also

* [Accessibility in Blazor component](https://blazor.syncfusion.com/documentation/common/accessibility)
