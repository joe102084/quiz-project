# Coffee Personality Quiz - Requirements

## Personality → Coffee Pairings (4 results)

| Personality | Coffee | Tagline |
|------------|--------|---------|
| Bold Adventurer | Double Espresso | "You live for intensity" |
| Cozy Classic | Medium Roast Drip | "Comfort in every cup" |
| Social Butterfly | Cappuccino | "Coffee is better with company" |
| Night Owl | Red Eye (coffee + espresso shot) | "Sleep is optional" |

## Result Display
- **Single recommendation** - show only the top personality match
- Example: "You're a Bold Adventurer! Your coffee: Double Espresso"

## Visual Style
- **Warm & Cozy** (Style 4)
- Earth tones, soft gradients, inviting feel
- Serif headings (Playfair Display), serif body (Lora)
- Colors: warm browns, creams, soft coffee tones
- Rounded cards with subtle shadows
- Dot-style progress indicator

## Images
- Each result has a corresponding photo in `public/`:
  - `bold-adventurer.jpg` - Espresso shot
  - `cozy-classic.jpg` - Cozy coffee mug
  - `social-butterfly.jpg` - Cappuccino with latte art
  - `night-owl.jpg` - Dark moody coffee

## Icons
- No icons on answer options - text only, clean look

## Quiz Questions (5 questions, lifestyle & preferences vibe)

### Q1: Your ideal Saturday morning looks like...
- Hiking a new trail at sunrise → Bold Adventurer
- Curled up with a book and a warm blanket → Cozy Classic
- Brunch with friends at the new spot → Social Butterfly
- Finally sleeping in past noon → Night Owl

### Q2: You're planning a vacation. You pick...
- A solo backpacking trip somewhere you've never been → Bold Adventurer
- A cabin in the mountains with no agenda → Cozy Classic
- A group trip to a buzzing city → Social Butterfly
- A late-night food tour in Tokyo → Night Owl

### Q3: It's Friday night. You're most likely...
- Trying that new rock climbing gym → Bold Adventurer
- Home cooking a comfort meal from scratch → Cozy Classic
- Hosting a dinner party → Social Butterfly
- At a late-night live music show → Night Owl

### Q4: Pick a superpower:
- Super strength → Bold Adventurer
- Time manipulation (slow down cozy moments) → Cozy Classic
- Telepathy (know what everyone's thinking) → Social Butterfly
- Night vision → Night Owl

### Q5: Your go-to comfort food is...
- Something spicy and intense → Bold Adventurer
- Mac and cheese or homemade soup → Cozy Classic
- Whatever everyone else is sharing → Social Butterfly
- Pizza at 2am → Night Owl

## Quiz Logic
- Each answer maps to one personality
- Tally up answers across all 5 questions
- Display the personality with the highest count
- In case of tie, pick the first one matched

## Tech
- Next.js
- JavaScript
- Responsive design (works on mobile and desktop)
