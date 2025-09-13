const getARandomNumber = (max, min) => {
  return Math.random() * (max - min) + min;
};
const app = Vue.createApp({
  data() {
    return {
      monsterHealth: 100,
      playerHealth: 100,
      currentRound: 0,
      winner: null,
      logMessages: [],
    };
  },
  computed: {
    monsterHealthBar() {
      if (this.monsterHealth < 0) {
        return { width: "0%" };
      }
      return { width: this.monsterHealth + "%" };
    },
    playerHealthBar() {
      if (this.playerHealth < 0) {
        return { width: "0%" };
      }
      return { width: this.playerHealth + "%" };
    },
    mySpecialAttack() {
      return this.currentRound % 3 !== 0;
    },
  },
  watch: {
    monsterHealth(value) {
      if (this.playerHealth <= 0 && value <= 0) {
        this.winner = "draw";
      } else if (value <= 0) {
        this.winner = "player";
      }
    },
    playerHealth(value) {
      if (this.monsterHealth <= 0 && value <= 0) {
        this.winner = "draw";
      } else if (value <= 0) {
        this.winner = "monster";
      }
    },
  },
  methods: {
    monsterAttack() {
      this.currentRound++;
      const attackValue = getARandomNumber(12, 5);
      this.monsterHealth -= attackValue;
      this.playerAttack();
      this.logMessage("Player", " attack ", attackValue);
    },
    playerAttack() {
      const attackValue = getARandomNumber(15, 8);
      this.playerHealth -= attackValue;
      this.logMessage("Monster", " attack ", attackValue);
    },
    specialAttack() {
      this.currentRound++;
      const attackValue = getARandomNumber(25, 10);
      this.monsterHealth -= attackValue;
      this.playerAttack();
      this.logMessage("Player", " attack ", attackValue);
    },
    playerHeal() {
      this.currentRound++;
      const healValue = getARandomNumber(20, 8);
      if (this.playerHealth + healValue > 100) {
        this.playerHealth = 100;
      } else {
        this.playerHealth += healValue;
      }
      this.playerAttack();
      this.logMessage("Player", " heal ", healValue);
    },
    startNewGame() {
      this.monsterHealth = 100;
      this.playerHealth = 100;
      this.currentRound = 0;
      this.winner = null;
      this.logMessages = [];
    },
    surrender() {
      this.winner = " monster ";
    },
    logMessage(who, what, value) {
      this.logMessages.unshift({
        actionBy: who,
        actionType: what,
        actionValue: value,
      });
    },
  },
});
app.mount("#game");
