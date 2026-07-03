# Changelog

## v1.3.0 (2026-07-03)

### Added
- **Per-Item Output Coloring** — Output items that were affected by transformations are now displayed in green text using an HTML-rendered view (replaces plain textarea), making affected items visually distinct
- **Red Affected Items in Input** — Affected item line numbers are highlighted in red with a prominent red dot and red background strip in the line gutter; input editor gets a red left border when items are affected
- **Default TXT Format** — Save format default changed to TXT for quick text report exports

### Changed
- **Output Display** — Replaced readonly textarea with a styled div that renders each item as a colored span; affected items appear green while keeping the original delimited format visible
- **Affected Item Tracking** — New output-side tracking (`outputAffected`) maps which final items were modified by transformations, enabling per-item color coding
- **Save Report** — Default export format is now TXT

## v1.2.0 (2026-07-03)

### Added
- **Settings Collapsed by Default** — Settings & Transformations panel now starts minimized for cleaner initial view
- **Operations Pre-selected** — All transformations are enabled by default except Reverse List, for one-click processing
- **Checked Label Highlighting** — When a transformation checkbox is checked, its label becomes bold with a unified highlight color (theme primary) for clear visual feedback
- **Red-flagged Affected Items in Input** — Line numbers of items modified by transformations are marked with a red dot (●) in the input gutter for quick identification
- **Green Output Text** — Transformed output displays in green text to visually confirm processing is complete
- **Enhanced Affected Item Details in Report** — Saved reports now include detailed lists of affected items with original positions

### Changed
- **Dark/Light Toggle Icon** — More colorful icon with glow effect (amber in light mode, indigo in dark mode) for better visibility
- **Reset Defaults** — Reset now matches new defaults (all operations on except Reverse List)

## v1.1.0 (2026-07-02)

### Added
- **Row Numbers** — Line number gutter in the input textarea, synced with scroll and content
- **Delimited → Column Transform** — New "Delim → Col" button that splits delimited output back into column/row data in the input area
- **Collapsible Settings Panel** — Settings & Transformations section is now collapsible via a toggle button (+/−)
- **Color-coded Operations** — Each transformation has a distinct color in the report for quick visual identification
- **Detailed Change Tracking** — Report now shows which specific lines/items were affected by Remove Line Breaks, Remove Paragraph Breaks, Remove Extra Spaces, Remove All Whitespace, and Remove Duplicates operations
- **Dark Mode** — Toggle between Light and Dark themes using the sun/moon button in the header; preference is saved in localStorage
- **Interactive Report Rows** — Click on operations in the report to expand/collapse detailed change information

### Changed
- **Header** — Added version number display, dark mode toggle, and Delim → Col button
- **Input Panel** — Redesigned with line number gutter and operation-specific color accents
- **Output Panel** — Green-accented border for visual distinction
- **Report Section** — Color-coded rows, expandable details, improved visual hierarchy
- **Layout** — Improved spacing, responsive behavior, and interactive feedback

### Fixed
- Debounce timing for input transformation

## v1.0.0 (2026-07-02)

### Features
- **Input Parsing** — Two input modes: Rows (each line = one item) and Columns (split & flatten by delimiter)
- **Output Delimiter** — Comma, Tab, Pipe, Semicolon, Space, Newline, or Custom delimiter with live preview
- **Remove Line Breaks** — Strips `\n`/`\r` characters from within items
- **Remove Paragraph Breaks** — Deletes empty/blank lines from the list
- **Remove Extra Spaces** — Collapses multiple consecutive spaces/tabs into single spaces
- **Remove All Whitespace** — Strips every whitespace character from all items
- **Remove Duplicates** — Eliminates duplicate items with optional case-insensitive matching
- **Reverse List** — Reverses the order of all items
- **Item Prefix/Suffix** — Prepends/appends custom text to every item
- **List Prefix/Suffix** — Prepends/appends custom text to the entire output string
- **Auto-copy to Clipboard** — Automatically copies transformed output to clipboard on change (toggleable)
- **Manual Copy** — One-click copy button with visual confirmation
- **Transformation Report** — Live report table showing each operation with before/after counts and change summary
- **Save Report** — Export transformation report as CSV, XLSX (via SheetJS CDN), or TXT
- **Reset** — Clears all data, resets all settings to defaults
- **Keyboard Shortcut** — `Ctrl+Enter` to copy output
- **Toast Notifications** — Non-intrusive feedback for copy, save, and reset actions
- **Input/Output Stats** — Live line/character/item counts for both panes
- **Responsive Layout** — Adapts to narrow screens with stacked panes
- **Offline-ready** — Core functionality works fully offline; XLSX export requires internet
