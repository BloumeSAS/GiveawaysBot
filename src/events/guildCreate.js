const { getSettings } = require('../utils/settingsManager');
const { updateActivity } = require('../utils/activityManager');

/**
 * Handles guildCreate events.
 * Fired when the bot joins a new server.
 * @param {import('@bloume/chat').BloumeChat} client 
 * @param {import('@bloume/chat').Guild} guild The guild joined
 */
module.exports = async (client, guild) => {
  try {
    if (!guild) return;

    const serverId = guild.id;
    console.log(`========================================`);
    console.log(`📥 [GuildJoin] Le bot a rejoint un nouveau serveur !`);
    console.log(`🆔 ID du Serveur : ${serverId}`);
    console.log(`👤 Nom du Serveur : ${guild.name || 'Inconnu'}`);
    
    // Initialize settings file under data/<serverId>.json
    getSettings(serverId);
    
    // Update bot activity to reflect new server count
    updateActivity(client);

    console.log(`⚙️ [GuildJoin] Configuration initialisée avec succès.`);
    console.log(`========================================`);
  } catch (error) {
    console.error("[GuildJoin Error] Erreur lors de la gestion du join du bot :", error);
  }
};
