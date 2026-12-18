import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say, logger }) => {
    logger.info('member_joined_channel fired:', event);
    logger.info('expected channel:', process.env.CHANNEL_ID);
    if (event.channel === process.env.CHANNEL_ID) {
        await say(`Welcome <@${event.user}> its warm over here!`);
    }
});

    await app.start(process.env.PORT || 3000);

    app.logger.info('Slack bot is running!');
})();