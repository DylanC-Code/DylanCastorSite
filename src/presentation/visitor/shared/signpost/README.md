# presentation/visitor/shared/signpost

The signpost with the gentleman at its foot: a post, two boards pointing
left and right, a caption and an arrow under each. Drawn twice: `Signpost`
(1000 × 340) and `SignpostPhone` (340 × 396). The flicker page shows it as a
drawing; the page shown for an unknown address (404) makes its boards links.

Accepts: a `SignpostViewModel`: the two boards' words, their captions, the
drawing's label, and optionally the two addresses the boards lead to. With
links, each board, its caption and its arrow are one link; under the pointer
or with keyboard focus the board slides 6px the way it points (not with
reduced motion), and focus draws its outline in the accent
(`signpostWays.css`).

Refuses: a third board, a link on one board only, a moving gentleman.
