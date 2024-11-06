import { ChatInputCommandInteraction, TextChannel, EmbedBuilder, ModalSubmitInteraction, ActionRowBuilder, TextInputBuilder, ModalBuilder, TextInputStyle, ButtonBuilder, ButtonStyle, ButtonInteraction } from "discord.js"
import { randomBytes } from "node:crypto"
import { NavrhSchema } from "../database/NavrhSchema"

export async function ShowNavrhModal(Interaction: ChatInputCommandInteraction) {
    const Modal = new ModalBuilder()
        .setCustomId(`NavrhQuestionModal`)
        .setTitle(`Návrh`)

    const QuestionInput = new TextInputBuilder()
        .setCustomId(`NavrhQuestionInput`)
        .setLabel(`Jaký je tvůj návrh?`)
        .setStyle(TextInputStyle.Paragraph)
        .setMaxLength(500)
        .setMinLength(10)
        .setRequired(true)

    const Row = new ActionRowBuilder<TextInputBuilder>()
    Row.addComponents(QuestionInput)

    Modal.addComponents(Row)

    await Interaction.showModal(Modal)
}

export async function NavrhHandleModalSend(ModalInteraction: ModalSubmitInteraction, Response: string) {
    await ModalInteraction.reply({content: "Pracuji na tvém návrhu...", ephemeral: true})

    const SuggestionId = randomBytes(3).toString("hex")

    const LikeButton = new ButtonBuilder()
        .setCustomId(`Navrh-Like-${SuggestionId}`)
        .setEmoji(`<:like:1297832811633578045>`)
        .setStyle(ButtonStyle.Secondary)
        .setLabel("Like")

    const DislikeButton = new ButtonBuilder()
        .setCustomId(`Navrh-Dislike-${SuggestionId}`)
        .setEmoji(`<:dislike:1297832809670381620>`)
        .setStyle(ButtonStyle.Secondary)
        .setLabel("Dislike")

    const Row = new ActionRowBuilder<ButtonBuilder>()
        .addComponents(LikeButton, DislikeButton)

    const NavrhEmbed = new EmbedBuilder()
        .setTitle(`Návrh #${SuggestionId}`)
        .setAuthor({ name: ModalInteraction.user.displayName, iconURL: ModalInteraction.user.displayAvatarURL({ forceStatic: false, size: 128 }) })
        .setTimestamp()
        .setDescription([
            `\`\`\``,
            `${Response}`,
            `\`\`\``,
            `\u200b`,
            `<:like:1297832811633578045> 0 | <:dislike:1297832809670381620> 0`
        ].join("\n"))
        .setColor("#d4180b")
        .setFooter({ iconURL: ModalInteraction.guild?.iconURL({ forceStatic: false, size: 128 }) || undefined, text: `Crime RolePlay` })
        .setThumbnail(ModalInteraction.user.displayAvatarURL({ forceStatic: false, size: 256 }) || null)

    const Channel = ModalInteraction.channel as TextChannel
    const Message = await Channel.send({ embeds: [NavrhEmbed], components: [Row] }).catch((e) => { if (e) return })

    if (Message) {
        ModalInteraction.editReply({ content: `Tvůj návrh se nachází v <#${Message.channelId}>!` }).catch((e) => {
            if (e) {
                ModalInteraction.reply({ content: `Tvůj návrh se nachází v <#${Message.channelId}>!` }).catch((e) => {
                    if (e) return
                })
            }
        })

        await NavrhSchema.create({
            messageId: Message ? Message.id : "",
            authorId: ModalInteraction.user.id,
            channelId: Message.channelId,
            author: {
                displayName: ModalInteraction.user.displayName,
                avatarUrl: ModalInteraction.user.displayAvatarURL({ forceStatic: false })
            },
            guildId: ModalInteraction.guildId,
            suggestionId: SuggestionId,
            suggestion: Response,
            createdAt: new Date(),
            interactions: {
                likes: 0,
                dislikes: 0
            }
        })
    } else {
        ModalInteraction.editReply({ content: `Jejda, nepovedlo se mi vytvořit tvůj návrh. Zkus to prosím později.` }).catch((e) => {
            if (e) {
                ModalInteraction.reply({ content: `Jejda, nepovedlo se mi vytvořit tvůj návrh. Zkus to prosím později.` }).catch((e) => {
                    if (e) return
                })
            }
        })
    }
}
export async function NavrhHandleUpdate(Interaction: ButtonInteraction) {
    const InteractionType = Interaction.customId.split("-")[1]
    const SuggestionId = Interaction.customId.split("-")[2]

    console.log(InteractionType, SuggestionId)

    const NavrhData = await NavrhSchema.findOne({ suggestionId: SuggestionId })

    if (NavrhData) {
        const NewNavrhData = await NavrhSchema.findOneAndUpdate(
            { suggestionId: SuggestionId, "interactions.userId": Interaction.user.id }, // najdem suggestion id
            {
                $set: // povinne prepiseme data predchozi interakce na nove data
                {
                    "interactions": {
                        interaction: InteractionType,
                        userId: Interaction.user.id,
                        author: {
                            displayName: Interaction.user.displayName,
                            displayAvatarURL: Interaction.user.displayAvatarURL({ forceStatic: false, size: 128 })
                        }
                    }
                }
            },
            { new: true, upsert: true }
        )

        if (NewNavrhData) {
            const NavrhCreator = Interaction.guild?.members.cache.get(NavrhData.authorId)

            const LikeButton = new ButtonBuilder()
                .setCustomId(`Navrh-Like-${SuggestionId}`)
                .setEmoji(`<:like:1297832811633578045>`)
                .setStyle(ButtonStyle.Secondary)
                .setLabel("Like")

            const DislikeButton = new ButtonBuilder()
                .setCustomId(`Navrh-Dislike-${SuggestionId}`)
                .setEmoji(`<:dislike:1297832809670381620>`)
                .setStyle(ButtonStyle.Secondary)
                .setLabel("Dislike")

            const Row = new ActionRowBuilder<ButtonBuilder>()
                .addComponents(LikeButton, DislikeButton)

            const NavrhEmbed = new EmbedBuilder()
                .setTitle(`Návrh #${NavrhData.suggestionId}`)
                .setAuthor({ name: NavrhCreator ? NavrhCreator.user.displayName : NavrhData.author?.displayName || `N/A ${NavrhData.authorId}`, iconURL: NavrhCreator ? NavrhCreator.user.displayAvatarURL({ forceStatic: false, size: 128 }) : NavrhData.author?.avatarUrl })
                .setTimestamp()
                .setDescription([
                    `\`\`\``,
                    `${NavrhData.suggestion}`,
                    `\`\`\``,
                    `\u200b`,
                    `<:like:1297832811633578045> ${NewNavrhData?.interactions?.filter((Interaction) => Interaction.interaction === "Like").length} | <:dislike:1297832809670381620> ${NewNavrhData?.interactions?.filter((Interaction) => Interaction.interaction === "Dislike").length}`
                ].join("\n"))
                .setColor("#d4180b")
                .setFooter({ iconURL: Interaction.guild?.iconURL({ forceStatic: false, size: 128 }) || undefined, text: `Crime RolePlay` })
                .setThumbnail(Interaction.user.displayAvatarURL({ forceStatic: false, size: 256 }) || null)

            const Channel = Interaction.channel as TextChannel
            const Message = await Channel.messages.fetch(NavrhData.messageId)
            if (Message) {
                Message.edit({ embeds: [NavrhEmbed], components: [Row] }).catch((e) => { if (e) return })
                await Interaction.reply({
                    content: `Děkujeme za tvojí reakci, <@${Interaction.user.id}>`,
                    ephemeral: true
                })
            }
        } else {
            return Interaction.reply({ content: `Omlouvám se ti, ale nemůžu zpracovat tvojí reakci na návrh. Zkus to prosím znovu později.`, ephemeral: true })
        }
    } else {
        return Interaction.reply({ content: `Návrh nebyl nalezen.`, ephemeral: true })
    }
}
