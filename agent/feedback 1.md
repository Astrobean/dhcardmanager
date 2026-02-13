# Colors

The primary color is purple. Some times a gradient may be used, going from dark purple to purple.
Purple= #22135f
Dark purple = #1a162f

The accent color, used primarily for box-borders and buttons is Yellow
Yellow = #e7c74b

Interactive elements other than buttons often have a purple background with cyan text.
Cyan = #83cdc2

Text on a dark background should be white, and vice versa.

# Editor
The card that is being edited should be in the middle of the screen. Most edits should be made inside of the card using interactive elements and input fields. Cards come in various types. The type determines the type of divider in the middle of each card. All cards have the following appearance unless otherwise specified:

- A top half and a bottom half, split down the middle by a divider. Each card type has its own divider, found in the assets folder.
- Top half:
 - A banner at the top-left, slightly off-set from the left. Use assets/banner.webp for this.
 - If it is a domain card: A stress-cost at the top-right, slightly off-set from the top and the right.
 - An image as a background for the entire top half. The user should be able to drag and drop an image onto the top half to add or change it. While an image is present, the user should be able to intuitively control its positioning by dragging the image, and its zoom levels using a slider. The slider should be located next to the top half of the card. There should also be a Lock-button in place, which would disable moving the image. This is useful for keeping the image in place while editing the text.
- Bottom half:
 - A title in all-caps, using the font-family Eveleth Clean.
 - Body text, using the font-family Overpass.
- Footer, very small:
 - On the left a quill icon (see assets folder), followed by an editable text field with the placeholder text "Artist Name".
 - On the right, the uneditable text "Daggerheart™ Compatible. Terms at Daggerheart.com" followed the logo (see assets/dh-cgl-logo.webp).