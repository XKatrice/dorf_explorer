import { calculateScore } from "./scoring.js?v=a9d86285dc93";
import { saveGame, loadGameForEditing } from "./storage.js?v=a9d86285dc93";
import { initialiseCampaign } from "./campaign.js?v=a9d86285dc93";
import { initialiseSpecials } from "./specials.js?v=a9d86285dc93";
import { initialiseCardNavigation } from "./card-navigation.js?v=a9d86285dc93";
import { initialiseFlags } from "./flags.js?v=a9d86285dc93";
import { initialiseCampaignTracker, initialiseMovementSummary } from "./campaign-tracker.js?v=a9d86285dc93";
import { initialiseScoreValidation } from "./validation.js?v=a9d86285dc93";
import { initialiseManualAchievements } from "./manual-achievements.js?v=a9d86285dc93";
initialiseCampaign().catch(error => {
    const history = document.getElementById("saved-games-list");
    if (history) history.textContent = error.message;
});
initialiseCampaignTracker();
initialiseMovementSummary();

const editingGame = loadGameForEditing();
initialiseSpecials(editingGame);
initialiseFlags();
initialiseScoreValidation();
initialiseCardNavigation();
initialiseManualAchievements();



const saveButton = document.getElementById("save-game");

if (saveButton) {
    saveButton.addEventListener("click", saveGame);
}

const scoreInputs = document.querySelectorAll(".score-input");

scoreInputs.forEach(function (input) {
    input.addEventListener("input", calculateScore);






});
