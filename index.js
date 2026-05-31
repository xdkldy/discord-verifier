const { Client, GatewayIntentBits, ButtonBuilder, ButtonStyle, ActionRowBuilder, Events } = require("discord.js");

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers]
});

client.once("ready", () => {
  console.log("Bot listo");
});

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isButton()) return;

  if (interaction.customId === "verify") {
    const role = interaction.guild.roles.cache.find(r => r.name === "Verified");

    if (!role) {
      return interaction.reply({ content: "No existe el rol Verified", ephemeral: true });
    }

    await interaction.member.roles.add(role);

    await interaction.reply({
      content: "✔ Verificado correctamente",
      ephemeral: true
    });
  }
});

client.login(process.env.TOKEN);
