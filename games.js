// Add a game by adding one object, one per line, to the GAMES array below.
// "colour" is the pastel used for the card's top band; text on cards stays dark.
// Games live at games.stavros.io/<slug>/, served from the same origin as this
// page, so "url" and "icon" are root-relative paths. The deploy workflow copies
// each game's files into dist/<slug>/, so this repo still keeps no copies.
const GAMES = [
  { slug: "quarto", name: "Quarto", url: "/quarto/", icon: "/quarto/icon.svg", repo: "https://github.com/skorokithakis/quarto", description: "The two-player board game, online or against the computer.", colour: "#f0e6d2" },
  { slug: "soclover", name: "So Clover!", url: "/soclover/", icon: "/soclover/favicon.svg", repo: "https://github.com/skorokithakis/soclover", description: "The cooperative word game for 2 to 16 players, each on their own phone.", colour: "#a0dcb0" },
  { slug: "justone", name: "Just One", url: "/justone/", icon: "/justone/icon.svg", repo: "https://github.com/skorokithakis/justone", description: "A companion app for the cooperative party game Just One.", colour: "#ffb3ba" },
];
