# Townxel

<p align="center">
  <img src="assets/townxel.png" alt="Townxel" width="300">
</p>

Townxel is a pixel art map-planning game built with HTML, CSS and JavaScript. Build your town on a 10 × 10 grid over 16 rounds. Each round brings a random terrain card, with difficulty and scoring conditions changing as the game progresses. Make the most of the available space and complete your duties to achieve the highest score. After completing all 16 rounds, place your finished village on a restricted map of Scandinavia and give it a name.

## How to play

There are four basic terrain types: **village, farmland, forest and water**. The map also contains fixed mountains and a road. Their positions change between games and the number of mountains depends on the selected mode.

1. Check the card's terrain piece and placement conditions.
2. Click or tap an empty cell to place the piece.
3. Before confirming, you can rotate, flip, move, or undo the piece.
4. When you are happy with the placement, press **Confirm**. This locks in the move and draws the next card.
5. Work toward completing the three town duties throughout the game.

Confirmed placements cannot be moved or undone. Each piece is placed as a single move; its cells cannot be distributed individually.

**Only cells sharing an edge count as neighbors.** Diagonal contact does not award adjacency bonuses or connect terrain groups. However, some pieces may contain diagonally arranged or disconnected cells.

### Card stages

| Rounds | Card tier | Shapes | Bonus per qualifying new cell | Penalty for violating a condition |
|---|---|---|---|---|
| 1–4 | Basic | Small pieces of 1–2 cells | +5 | −2, −3, or −4 |
| 5–12 | Medium | More varied pieces, normally 2–4 cells | +3, +4, or +5 | −4, −5, or −6 |
| 13–16 | Hard | Larger or more complex pieces, normally 5–6 cells | +4, +5, or +6 | −8, −9, or −10 |

Each of the first four cards has a different basic terrain type. **The first card is for placement only; it neither awards nor deducts points.** Its terrain remains on the map and can contribute to adjacency conditions and duties in later moves.

### Placement, bonuses and penalties

After the first card, each cell in a normal terrain piece earns **1 terrain point**, provided the placement does not violate the card's conditions.

- If a condition is violated, the piece earns no points for its cell count and the card's printed penalty applies.
- Even if multiple conditions on the same card are violated, the printed penalty applies only once per placement.
- Any independently earned bonus is retained.
- Bonuses are calculated **separately for each qualifying new cell**.
- Touching several qualifying neighbors does not multiply a single cell's bonus.
- Bonuses are evaluated against the map before placement. Cells added together in the same move do not award bonuses to one another.

For example, a three-cell piece that only violates a −6-point penalty condition scores **−6 points**. It does not earn +3 terrain points to offset the penalty. If two different new cells meet a bonus condition, both receive the card's bonus.

Card conditions do not block placement; violating them incurs a penalty. **Occupied cells and positions outside the map cannot be used.**

In the normal preview, green indicates a valid placement, orange indicates a placement that incurs a penalty and red indicates that the piece does not fit. Expert mode shows geometric validity only: **green means it fits and red means it cannot be placed**. Penalty conditions do not turn the preview orange.

### Controls

| Control | Function |
|---|---|
| Click / tap the map | Place the terrain piece at the selected position. |
| Click / tap another cell | Move the unconfirmed piece to a new position. |
| **R — Rotate** | Rotate the piece by 90°. |
| **F — Flip** | Mirror the piece horizontally. |
| **S — Undo** | Remove the unconfirmed placement. |
| **Confirm** | Lock in the placement and advance to the next round. |
| **Pass the card** | Skip the card and advance to the next round if you have passes remaining. |
| **Give up** | End the game after accepting the confirmation prompt. |

On touchscreens, use the on-screen buttons to rotate, flip and undo. You cannot pass while a placement is pending; undo it first. The first card cannot be passed.

### Mode rules

| Feature | Relax | Standard | Expert |
|---|---|---|---|
| Fixed mountains | 5 | 8 | 12 |
| Pass allowance | Unlimited | 3 | 1 |
| Cost per pass | 0 | −5 | −8 |
| Rotation | Unlimited | 5 rounds | 3 rounds |
| Flipping | Unlimited | 5 rounds | 3 rounds |
| Undo | Unlimited | 6 total uses | 4 total uses |
| Target range per duty | 2–3 | 3–4 | 4–6 |

Rotation and flipping allowances are counted **by round, not by click** and are tracked independently. Once you rotate during a round, you can rotate as often as you like for the rest of that round without spending another allowance. Flipping works the same way.

In Standard and Expert modes, each undo spends one use. Undoing does not refund rotation or flipping allowances. A rotation or flip rejected because the piece does not fit at its current position does not consume an allowance. Remaining allowances appear beside the controls.

### Town duties

Each game selects **three duties** from a pool of 15. The selected duties do not repeat themes. This check considers both the terrain being counted and its neighbor or map-edge requirement. For example, choosing a waterside village duty prevents another water-themed or village-themed duty from appearing in the same set.

| Duty | Cells counted |
|---|---|
| Waterside homes | Village cells adjacent to water |
| Irrigated fields | Farmland cells adjacent to water |
| Riverside woods | Forest cells adjacent to water |
| A living woodland | Cells in the largest edge-connected forest group |
| Woodland homes | Village cells adjacent to forest |
| Sheltered fields | Farmland cells adjacent to forest |
| Mountain woods | Forest cells adjacent to mountains |
| Highland homes | Village cells adjacent to mountains |
| Mountain springs | Water cells adjacent to mountains |
| On the road | Village cells adjacent to the fixed road |
| Roadside fields | Farmland cells adjacent to the fixed road |
| Roadside woods | Forest cells adjacent to the fixed road |
| Frontier homes | Village cells on the map's edge |
| Frontier fields | Farmland cells on the map's edge |
| Boundary waters | Water cells on the map's edge |

Targets are chosen as integers within the mode's range. Each qualifying cell counts once toward a duty, even if it has multiple qualifying neighbors.

| Target | Duty reward |
|---|---|
| 2 | +8 |
| 3 | +9 |
| 4 | +12 |
| 5 | +15 |
| 6 | +18 |

Completing all three duties awards an **additional +20 points**. Duties do not reset each round; their progress updates as the map develops.

### Ending the game

A normal game ends after 16 rounds. Passing also consumes a round. The game may end early if no different, placeable piece or rescue shape can be found.

The final score for a normal finish is:

**Terrain points + card bonuses + completed duty rewards + all-three-duties bonus − card and pass penalties**

If you confirm that you want to give up, **your final score becomes 0**. The results report shows the round and card stage at which you gave up, along with your remaining rotation, flipping, undo and pass allowances. Clicking outside the results report returns you to the main menu.

The game contains eastereggs.

## Place your village in Scandinavia

Completing all 16 rounds unlocks **Place your village** on the results report. This option does not appear after giving up or ending early because no piece can be placed. Completing all three duties is not required to unlock it.

The new screen has a fixed-width **Your village** sidebar on the left and an interactive **OpenLayers** map on the right. On narrow phone screens, the sidebar moves above the map so both sections remain usable.

### Village preview and area

The sidebar shows a horizontal, isometric preview of the finished board. Terrain positions match the final game layout, including the fixed road and mountains. The preview is drawn from the board data and existing terrain images rather than generated as a different village.

The area list counts occupied cells by terrain type and sorts them from largest to smallest. **Each occupied cell represents 1 km².** For example, 12 forest cells appear as 12 km² of forest. Empty cells are not included in these totals. Mine appears only when at least one mine cell was actually placed; a missing or passed Mine card does not produce a zero-value entry.

The entire 10 × 10 board occupies a **10 × 10 km footprint**, including its empty cells. The sum of occupied terrain areas can therefore be less than the full 100 km² footprint.

### Choosing a location

1. Pan and zoom to find a location in **Norway, Sweden or Denmark**.
2. Click or tap inland to place the village. The complete square footprint must fit inside a permitted land polygon; checking only its center is not enough.
3. Once a valid position is chosen, the map zooms to the village and opens the naming panel.
4. Use **Change location** to choose another position or **Show region** to return to the regional overview.

The view is restricted to the Scandinavian region. Horizontal world wrapping and map rotation are disabled. Finland is shown for geographic context but is not a permitted placement country.

### Naming the village

After placement, the map section is blurred and a naming panel appears over it. The uploaded `assets/nametable.png` provides the sign artwork, with the village name written over it. The input sits beside the sign and updates its text as you type.

Names may contain up to **28 characters** and must include a letter or number. After confirmation, the name appears in the sidebar and above the village on the map. **Rename** opens the naming panel again. The **TR / EN** button remains available during naming and preserves the entered name when the language changes.

This stage does not add rounds or change the game's final score. The chosen location and name are not uploaded or saved as a separate map record. They are not shared with other players.

## Map generation and the seed system

A new game starts by selecting a difficulty. `menu.js` generates a starting number between 1 and 2,147,483,646 using:

```js
const newMap = 1 + Math.floor(Math.random() * 2147483646);
```

This number is passed to `init(seed, mode)` in `game.js`. The `rng(seed)` function produces the same sequence of pseudorandom numbers from the same starting number. Map generation and in-game selections use this sequence.

The map is prepared in this order:

1. Create an empty array with 10 rows and 10 columns.
2. Choose row 4, 5, 6, or 7 for the road. Fill the entire selected row with 10 road cells, from left to right.
3. Place 5, 8, or 12 mountains according to the mode. Choose a random row and column for each candidate.
4. Reject occupied cells. Mountains cannot occupy the road's row or the rows immediately above and below it. Mountains may be adjacent to one another.
5. Determine the order of the first four terrain types, the medium-stage rounds with diagonal shapes, the card condition plans and the town duties.

The mountain placement loop has a limit of 1,000 attempts. Once generated, the road and mountains cannot be changed by the player.

Starting a new game with the same seed and mode reproduces the initial map. However, this does not mean that two games played with different moves will keep drawing identical cards. Later card selection also checks board occupancy and remaining rotation and flipping allowances. Random selections share the same number sequence, so changes to the eligible card pool can affect later outcomes.

The seed is not shown to the player. A new seed is selected for each new game; no separate uniqueness registry prevents different games from generating the same map.

## Card and shape selection

### Predefined shape pools

Shapes are not generated from scratch each round. `SHAPE_POOLS` defines eight variants for each card tier. Combining four terrain types with three tiers produces **96 normal card records**:

**4 terrain types × 8 variants × 3 tiers**

A shape is stored as coordinates relative to its anchor cell. For example:

```js
[[0, 0], [0, 1], [1, 1]]
```

This list describes a three-cell L-shaped piece. When the player selects an anchor cell on the map, the relative coordinates are added to that position. Rotation uses `(x, y) → (−y, x)` and flipping uses `(x, y) → (−x, y)`. The coordinates are then normalized relative to the piece's top-left boundary.

The basic stage has no diagonal shapes. Three of the eight medium-stage rounds are selected for diagonal or disconnected shapes; the remaining rounds use connected pieces. A special card may replace the normal card in one of these rounds.

### Card draw restrictions

Before selecting a random card, `draw()` filters the candidates:

- The card's tier must match the current round.
- During the first four rounds, the terrain type must follow the previously shuffled order.
- The same normal card ID cannot be drawn twice in one game. This does not prevent different cards from having similar titles.
- In the medium and hard stages, a card cannot repeat the immediately preceding shape. Rotated and mirrored versions count as the same shape.
- In Relax and Standard modes, draws of the same terrain type normally require a round-index difference of at least three. Expert mode requires a difference of at least two.
- The piece must fit somewhere on the map using the remaining rotation and flipping allowances.

After checking eligibility, a random card is selected from the resulting list. All 96 cards therefore do not have an equal chance of appearing on every round; selection happens within that round's eligible pool.

### When the map becomes crowded

If the initial candidate pool produces no card, the terrain repetition interval is relaxed. If there is still no eligible card, the game searches for a smaller rescue piece that differs from the previous shape. Rescue shapes are tested in a predefined order rather than selected randomly. A rescue card still receives the normal point and condition generation for its tier. If no different, eligible shape can be found, the game ends.

## Card text and scoring randomness

Card names come from the predefined `TITLES` list. Each card variant has a fixed title, displayed when that card is selected. The terrain's short description comes from `STORIES`.

Placement and bonus sentences are assembled from the selected conditions. Examples include reaching the road, reaching the map's edge, or avoiding contact with a particular terrain type.

When a card is drawn, `setCardPoints()` determines its bonus and penalty once. Values are selected from the integer ranges for that tier. For example, a medium card's bonus is calculated as:

```js
3 + Math.floor(random() * 3) // 3, 4, or 5
```

These values are stored in the card's data. Moving, rotating, flipping, or undoing the piece does not reroll its points.

### Planning the number of conditions

At the start of the game, `makePlans()` plans condition counts for each stage:

- A card's bonus can cover one, two, or three qualifying neighbor types. Each stage allows at most four cards using two types and at most two cards using three types. The basic stage's first card is excluded from this plan and awards no points.
- Basic cards receive one penalty condition, except for the first card.
- In the medium stage, at most two cards can receive two penalty conditions; none receive three.
- In the hard stage, Relax and Standard allow at most one card with two penalty conditions. Expert plans one or two such cards.
- Hard cards with three penalty conditions do not appear in Relax. Standard allows at most one and Expert allows at most two.

These limits prevent every card from having many conditions. If a special card replaces a normal round, the normal conditions planned for that round are not used.

Conditions are selected from a shuffled candidate list. A card cannot require reaching the road while also prohibiting contact with it. Terrain types that must be avoided are excluded from that card's bonus list, so the same adjacency is not both prohibited and rewarded.

<details>
<summary>Technical behavior of the special card</summary>

Mine is a 1 × 1 special card generated separately from the normal 96-card pool. On each round from 10 through 16, a separate probability check is made if Mine has not appeared yet and an empty cell remains.

| Mode | Chance per eligible round | Placement reward |
|---|---|---|
| Relax | 3% | +12 |
| Standard | 2% | +10 |
| Expert | 1% | +9 |

These are the probabilities checked on **each eligible round**, not the overall chances for an entire game. When the card appears, `mineDrawn` is set; even if the card is passed, it cannot appear again during that game. It replaces that round's normal card rather than adding another round.

Mine has no penalty or adjacency requirement. Placing it in an empty cell is enough to earn its reward; it does not also receive +1 terrain point. The reward is awarded upon confirmation. Mine is not added to the random bonus and penalty terrain lists used by normal cards.

</details>

## On-screen tutorial

The **How to Play** button opens a step-by-step guide on the game screen instead of a text-only explanation. The background turns gray while the element being explained remains in color.

The tutorial covers the map, terrain preview, sample placement, rotation, flipping, undo and confirmation, followed by cards, duties, score, rounds, passing and giving up. Interactive steps use the actual game controls. The bottom-right button lets you advance or skip an interactive step.

The tutorial creates a separate practice state. Practice moves are not written to the real game's save and the previous game and screen are restored upon exit. The top-right **TR / EN** button remains available during the tutorial and switching languages preserves the current step.

## Geographic map implementation

`settlement.js` takes a copy of the completed game state, counts its terrain cells and renders the board into a canvas. A second canvas creates the isometric sidebar preview. The original top-down board image is placed on the map with an OpenLayers static image layer, preserving the final arrangement.

The geographic stage uses **ETRS89 / LAEA Europe (EPSG:3035)**, an equal-area projection with meter units. Each displayed board cell measures 1,000 × 1,000 projected meters, giving it an area of 1 km². The image extent is a 10,000 × 10,000-meter square centered on the selected location. **Proj4js** registers the projection with OpenLayers, which reprojects the background tiles as needed.

Country boundaries are bundled in `assets/scandinavia.geojson` and loaded into a vector layer. Placement checks the complete footprint against a permitted country polygon. It rejects footprints whose corners fall outside the polygon, whose edges cross a boundary or which enclose a polygon hole. The data uses generalized Natural Earth boundaries for game placement.

The regional bounds are defined as **4°–32° E and 53.5°–71.8° N**. The view has an extent constraint, limited zoom and disabled rotation. Tile and vector sources use `wrapX: false`, so the map cannot repeat endlessly from side to side.

| Component | Source / role |
|---|---|
| OpenLayers 10.6.1 | Map display, interaction, layers and overlays |
| Proj4js 2.12.1 | Coordinate transformations for EPSG:3035 |
| Natural Earth 1:10m country boundaries | Bundled regional outlines and placement checks |
| OpenStreetMap | Detailed background tiles with visible attribution |

OpenLayers, Proj4js and the boundary file are included in the project. Detailed OpenStreetMap tiles require an internet connection. If tiles are unavailable, the bundled regional outline layer can still be used. Dependency licenses and data sources are listed in `THIRD_PARTY.md` and the license files in `vendor/`.

## Files

| File / folder | Purpose |
|---|---|
| `index.html` | Page structure, embedded CSS, game layout, tutorial styling and village atlas styling |
| `game.js` | Map generation, seeded random numbers, cards, shapes, scoring, duties and game controls |
| `menu.js` | Main menu, difficulty selection, new seed generation and screen navigation |
| `config.js` | Image paths, including the naming sign and bug report recipient |
| `i18n.js` | Turkish and English interface text, language preference and protection for user-entered village names |
| `tutorial.js` | Tutorial sequence, highlighted areas and practice transitions |
| `settlement.js` | Completed-game atlas, village rendering, terrain area totals, placement validation and naming |
| `assets/` | Terrain, card, logo and menu images, plus the naming sign and regional boundaries |
| `assets/nametable.png` | Uploaded artwork used behind the village name |
| `assets/scandinavia.geojson` | Regional country polygons used for display and placement validation |
| `vendor/` | Bundled OpenLayers and Proj4js files, CSS and dependency licenses |
| `THIRD_PARTY.md` | Map library licenses and geographic data sources |
| `KURULUM_TR.md` | Turkish setup instructions and an overview of the village placement update |

## Running the game

The game runs in a browser and requires no build step or database setup. Keep `index.html`, the JavaScript files and both the `assets/` and `vendor/` folders together. For local testing, serve this folder with a static web server rather than opening the HTML file directly; the atlas loads its boundary data with `fetch()`.

For GitHub Pages, `index.html` must be directly inside the selected publishing directory. Keep the `assets/` and `vendor/` folders intact; filenames and capitalization must match the paths used in the code. Extract the ZIP before uploading the files. GitHub Pages does not run a game stored only inside a ZIP archive.

When the browser permits it, the confirmed game state and language preference are stored in `localStorage` on the same device and browser. This storage is not a shared online leaderboard. Tutorial practice moves do not modify this save.

The atlas keeps the completed game unchanged. Village location and naming exist only in the active atlas session and are not added to the local game save.
