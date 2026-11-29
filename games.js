// Add a game by adding one object, one per line, to the GAMES array below.
// "colour" is the pastel used for the card's top band; text on cards stays dark.
// The slug is reserved for when each game lives at games.stavros.io/<slug>.
// Icon files are hotlinked from each game's own domain on purpose: this repo
// does not keep copies of them.
const GAMES = [
  { slug: "quarto", name: "Quarto", url: "https://quarto.stavros.io", icon: "https://quarto.stavros.io/icon.svg", repo: "https://github.com/skorokithakis/quarto", description: "The two-player board game, online or against the computer.", colour: "#f0e6d2" },
  { slug: "soclover", name: "So Clover!", url: "https://soclover.stavros.io", icon: "https://soclover.stavros.io/favicon.svg", repo: "https://github.com/skorokithakis/soclover", description: "The cooperative word game for 2 to 16 players, each on their own phone.", colour: "#a0dcb0" },
  { slug: "justone", name: "Just One", url: "https://justone.stavros.io", icon: "https://justone.stavros.io/icon.svg", repo: "https://github.com/skorokithakis/justone", description: "A companion app for the cooperative party game Just One.", colour: "#ffb3ba" },
];
