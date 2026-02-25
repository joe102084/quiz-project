export type PersonalityType =
  | "bold-adventurer"
  | "cozy-classic"
  | "social-butterfly"
  | "night-owl"

export interface Personality {
  id: PersonalityType
  name: string
  coffee: string
  tagline: string
  description: string
  image: string
}

export interface Question {
  text: string
  options: {
    label: string
    personality: PersonalityType
  }[]
}

export const personalities: Record<PersonalityType, Personality> = {
  "bold-adventurer": {
    id: "bold-adventurer",
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity",
    description:
      "You crave bold flavors and new experiences. A double espresso matches your fearless energy — strong, concentrated, and ready for anything.",
    image: "/bold-adventurer.jpg",
  },
  "cozy-classic": {
    id: "cozy-classic",
    name: "Cozy Classic",
    coffee: "Medium Roast Drip",
    tagline: "Comfort in every cup",
    description:
      "You find joy in life's simple pleasures. A perfectly brewed medium roast is your warm hug in a mug — reliable, comforting, and always just right.",
    image: "/cozy-classic.jpg",
  },
  "social-butterfly": {
    id: "social-butterfly",
    name: "Social Butterfly",
    coffee: "Cappuccino",
    tagline: "Coffee is better with company",
    description:
      "You light up every room you walk into. A cappuccino is your perfect match — layered, lively, and best enjoyed while catching up with friends.",
    image: "/social-butterfly.jpg",
  },
  "night-owl": {
    id: "night-owl",
    name: "Night Owl",
    coffee: "Red Eye",
    tagline: "Sleep is optional",
    description:
      "You come alive when the sun goes down. A Red Eye — coffee with an espresso shot — fuels your late-night adventures and creative streaks.",
    image: "/night-owl.jpg",
  },
}

export const questions: Question[] = [
  {
    text: "Your ideal Saturday morning looks like...",
    options: [
      { label: "Hiking a new trail at sunrise", personality: "bold-adventurer" },
      {
        label: "Curled up with a book and a warm blanket",
        personality: "cozy-classic",
      },
      {
        label: "Brunch with friends at the new spot",
        personality: "social-butterfly",
      },
      { label: "Finally sleeping in past noon", personality: "night-owl" },
    ],
  },
  {
    text: "You're planning a vacation. You pick...",
    options: [
      {
        label: "A solo backpacking trip somewhere you've never been",
        personality: "bold-adventurer",
      },
      {
        label: "A cabin in the mountains with no agenda",
        personality: "cozy-classic",
      },
      {
        label: "A group trip to a buzzing city",
        personality: "social-butterfly",
      },
      { label: "A late-night food tour in Tokyo", personality: "night-owl" },
    ],
  },
  {
    text: "It's Friday night. You're most likely...",
    options: [
      {
        label: "Trying that new rock climbing gym",
        personality: "bold-adventurer",
      },
      {
        label: "Home cooking a comfort meal from scratch",
        personality: "cozy-classic",
      },
      { label: "Hosting a dinner party", personality: "social-butterfly" },
      { label: "At a late-night live music show", personality: "night-owl" },
    ],
  },
  {
    text: "Pick a superpower:",
    options: [
      { label: "Super strength", personality: "bold-adventurer" },
      {
        label: "Time manipulation (slow down cozy moments)",
        personality: "cozy-classic",
      },
      {
        label: "Telepathy (know what everyone's thinking)",
        personality: "social-butterfly",
      },
      { label: "Night vision", personality: "night-owl" },
    ],
  },
  {
    text: "Your go-to comfort food is...",
    options: [
      { label: "Something spicy and intense", personality: "bold-adventurer" },
      {
        label: "Mac and cheese or homemade soup",
        personality: "cozy-classic",
      },
      {
        label: "Whatever everyone else is sharing",
        personality: "social-butterfly",
      },
      { label: "Pizza at 2am", personality: "night-owl" },
    ],
  },
]
