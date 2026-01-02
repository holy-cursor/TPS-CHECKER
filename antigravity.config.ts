// antigravity.config.ts
import { defineProject } from '@google/antigravity/config';
import { reactAgent } from './agents/react-specialist';

export default defineProject({
    name: "My Vibe App",

    // This is where you register your custom squad
    agents: {
        // The "default" agent is what answers general chat
        default: reactAgent,

        // Or keep it as a specialist you call by name
        squad: [reactAgent]
    }
});