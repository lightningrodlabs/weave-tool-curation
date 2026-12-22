import { defineCurationLists } from "@theweave/moss-types";
import { themes } from "./themes-0.16.js";

const curations = defineCurationLists({
  curator: {
    name: "Lightningrod Labs",
    description: "The official curation of Tools from Lightningrod Labs",
    contact: {
      website: "https://lightningrodlabs.org",
    },
    icon: "https://lightningrodlabs.org/lrl_logo.png",
  },
  curationLists: {
    default: {
      name: "Default Curation List",
      description: "Default Curation List of Lightningrod Labs",
      tags: [],
      tools: [
        {
          toolListUrl:
            "https://lightningrodlabs.org/weave-tool-curation/0.16/tool-list-0.16.json",
          toolId: "matthme.presence",
          versionBranch: "0.17.x",
          tags: ["video calls", "screen sharing"],
        },
        {
          toolListUrl:
            "https://lightningrodlabs.org/weave-tool-curation/0.16/tool-list-0.16.json",
          toolId: "ziptest",
          versionBranch: "0.7.x",
          tags: ["testing"],
          visiblity: "low",
        },
        {
          toolListUrl:
            "https://lightningrodlabs.org/weave-tool-curation/0.16/tool-list-0.16.json",
          toolId: "ark",
          versionBranch: "0.2.x",
          tags: ["archive", "documents", "minutes", "experimental"],
        },
        {
          toolListUrl:
            "https://lightningrodlabs.org/weave-tool-curation/0.16/tool-list-0.16.json",
          toolId: "whatsnext",
          versionBranch: "0.1.x",
          tags: ["prioritization", "decision making", "planning", "experimental"],
        },
        {
          toolListUrl:
            "https://lightningrodlabs.org/weave-tool-curation/0.16/tool-list-0.16.json",
          toolId: "tempo",
          versionBranch: "0.1.x",
          tags: ["calendar", "scheduling", "events", "experimental"],
        },
        {
          toolListUrl:
            "https://lightningrodlabs.org/weave-tool-curation/0.16/tool-list-0.16.json",
          toolId: "notebooks",
          versionBranch: "0.9.x",
          tags: ["markdown", "real-time editor"],
        },
        {
          toolListUrl:
            "https://lightningrodlabs.org/weave-tool-curation/0.16/tool-list-0.16.json",
          toolId: "slate",
          versionBranch: "0.6.x",
          tags: ["collaboration", "real-time", "drawing"],
        },
        {
          toolListUrl:
            "https://lightningrodlabs.org/weave-tool-curation/0.16/tool-list-0.16.json",
          toolId: "emergence",
          versionBranch: "0.7.x",
          tags: ["conference", "events", "scheduling", "notes", "collaboration"],
          visiblity: "low",
        },
        {
          toolListUrl:
            "https://lightningrodlabs.org/weave-tool-curation/0.16/tool-list-0.16.json",
          toolId: "kando",
          versionBranch: "0.19.x",
          tags: ["kanban", "project management"],
        },
        {
          toolListUrl:
            "https://lightningrodlabs.org/weave-tool-curation/0.16/tool-list-0.16.json",
          toolId: "talking-stickies",
          versionBranch: "0.17.x",
          tags: ["notes", "stickies", "ideation", "boards"],
        },
        {
          toolListUrl:
            "https://lightningrodlabs.org/weave-tool-curation/0.16/tool-list-0.16.json",
          toolId: "gamez",
          versionBranch: "0.11.x",
          tags: ["games", "entertainment", "tabletop"],
        },
        {
          toolListUrl:
            "https://lightningrodlabs.org/weave-tool-curation/0.16/tool-list-0.16.json",
          toolId: "whosin",
          versionBranch: "0.4.x",
          tags: ["collaboration", "scheduling", "calendar", "events", "task management", "governance", "collective action"],
        },
        {
          toolListUrl:
            "https://lightningrodlabs.org/weave-tool-curation/0.16/tool-list-0.16.json",
          toolId: "converge",
          versionBranch: "0.5.x",
          tags: ["collaboration", "problem-solving", "brainstorming", "convergent facilitation", "nvc", "dcan", "governance", "decision making"],
        },
        {
          toolListUrl:
            "https://lightningrodlabs.org/weave-tool-curation/0.16/tool-list-0.16.json",
          toolId: "glass-bead-game",
          versionBranch: "0.5.x",
          tags: ["games"],
        },
        {
          toolListUrl:
            "https://lightningrodlabs.org/weave-tool-curation/0.16/tool-list-0.16.json",
          toolId: "spreadsheets",
          versionBranch: "0.4.x",
          tags: ["spreadsheet", "collaboration", "real-time"],
        },
        {
          toolListUrl:
            "https://lightningrodlabs.org/weave-tool-curation/0.16/tool-list-0.16.json",
          toolId: "datatub",
          versionBranch: "0.12.x",
          tags: ["data", "management", "collaboration"],
        },
        {
          toolListUrl:
            "https://lightningrodlabs.org/weave-tool-curation/0.16/tool-list-0.16.json",
          toolId: "files",
          versionBranch: "1.8.x",
          tags: ["file", "storage"],
        },
        {
          toolListUrl:
            "https://lightningrodlabs.org/weave-tool-curation/0.16/tool-list-0.16.json",
          toolId: "vines",
          versionBranch: "1.32.x",
          tags: ["chat"],
        },
        {
          toolListUrl:
            "https://lightningrodlabs.org/weave-tool-curation/0.16/tool-list-0.16.json",
          toolId: "acorn",
          versionBranch: "14.0.x",
          tags: ["project-management"],
        },
        {
          toolListUrl:
            "https://lightningrodlabs.org/weave-tool-curation/0.16/tool-list-0.16.json",
          toolId: "farmhack",
          versionBranch: "0.3.x",
          tags: ["tools", "library", "agriculture"],
          visiblity: "low",
        },
      ],
    },
  },
});

export default { ...curations, themes };
