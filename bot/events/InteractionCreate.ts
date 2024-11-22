import { ButtonInteraction, ChatInputCommandInteraction, ModalSubmitInteraction, StringSelectMenuInteraction } from "discord.js"
import { Console, Discord } from "../Index"
import { CloseTicket, CreateTicket, OpenTicket, ThrowQuestionModal } from "../utils/TicketHandler"
import { NavrhHandleModalSend, NavrhHandleUpdate } from "../utils/NavrhManager"

interface TicketRequest {
    userId: string,
    guildId: string,
    category: string
}

type UserId = string

const TicketRequests: Map<UserId, TicketRequest> = new Map()

export default () => {
    Console.logDebug(`[Event] InteractionCreate event byl načten`)
    Discord.on("interactionCreate", async (Interaction) => {
        // Zpracováváme příkazy
        if (Interaction.isCommand()) {
            if (Discord.Commands.get(Interaction.commandName)) {
                const CommandInteraction = Interaction as ChatInputCommandInteraction

                Discord.Commands.get(Interaction.commandName)?.Callback(CommandInteraction)
            }
        }

        // Tlačítka
        if (Interaction.isButton()) {
            const ButtonInteraction = Interaction as ButtonInteraction
            
            if(ButtonInteraction.customId === "CloseTicket") {
                await CloseTicket(ButtonInteraction)
            }
            if(ButtonInteraction.customId === "OpenTicket") {
                await OpenTicket(ButtonInteraction)
            }
            if(ButtonInteraction.customId.startsWith("Navrh-Like")) {
                await NavrhHandleUpdate(ButtonInteraction)
            }
            if(ButtonInteraction.customId.startsWith("Navrh-Dislike")) {
                await NavrhHandleUpdate(ButtonInteraction)
            }
        }

        // Select Menu
        if (Interaction.isStringSelectMenu()) {
            const SelectMenuInteraction = Interaction as StringSelectMenuInteraction

            // Ticket Create
            if (SelectMenuInteraction.customId === "TicketCreationSelector" && SelectMenuInteraction.values[0].startsWith("CreateTicket_")) {
                TicketRequests.set(SelectMenuInteraction.user.id, {
                    userId: SelectMenuInteraction.user.id,
                    guildId: SelectMenuInteraction.guildId || "",
                    category: SelectMenuInteraction.values[0].split("_")[1]
                })

                await ThrowQuestionModal(SelectMenuInteraction)
            }
        }

        // Modal
        if (Interaction.isModalSubmit()) {
            const ModalInteraction = Interaction as ModalSubmitInteraction
            const SelectMenuInteraction = Interaction as unknown as StringSelectMenuInteraction

            if (ModalInteraction.customId.startsWith("TicketQuestionModal")) {
                if (TicketRequests.get(ModalInteraction.user.id)) {
                    const Response = ModalInteraction.fields.getTextInputValue("TicketQuestionInput")
                    await CreateTicket(SelectMenuInteraction, Response, TicketRequests.get(ModalInteraction.user.id), ModalInteraction)
                    TicketRequests.delete(ModalInteraction.user.id)
                } else {
                    return
                }
            }
            if (ModalInteraction.customId.startsWith("NavrhQuestionModal")) {
                const Response = ModalInteraction.fields.getTextInputValue("NavrhQuestionInput")
                await NavrhHandleModalSend(ModalInteraction, Response)
            }
        }
    })
}