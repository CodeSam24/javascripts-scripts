const playerName = "Ava";
const level = 7;
const wins = 18;
const losses = 6;
const gamesPlayed = wins + losses; 
const winRate = wins/gamesPlayed * 100;

console.log("=== Player Card ===");
console.log("Player: " + playerName);
console.log("level: " + level);
console.log("Record: " + wins, losses ,"loses");
console.log("Games played: " + gamesPlayed);
console.log("Win rate: " + winRate ,"%");
console.log("Next level: " + (level + 1));