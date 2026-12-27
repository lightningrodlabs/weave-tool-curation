import { defineDevCollectiveToolList } from "@theweave/moss-types";

export default defineDevCollectiveToolList({
  developerCollective: {
    id: "lightningrodlabs",
    name: "Lightningrod Labs",
    description: "Nurturing The Holochain Ecosystem",
    icon: "https://lightningrodlabs.org/lrl_logo.png",
    contact: {
      website: "https://lightningrodlabs.org",
    },
  },
  tools: [
    {
      id: "matthme.presence",
      versionBranch: "0.15.x",
      title: "Presence",
      subtitle: "Video Calls",
      description: "## Overview\n\nPresence is a peer-to-peer video call and screen sharing tool. WebRTC connections are negotiated directly between participants, with TURN-relay support for restrictive networks and a Holochain-signal audio fallback when WebRTC fails.\n\n## Features\n\n- Multi-party video calls with screen sharing\n- Circle and rectangle viewport modes, plus hide-self\n- Separate, resizable screen-share pane\n- Connection status indicators and TURN-relay detection\n- Asset sharing into rooms\n- Pluggable module system (Stack for raise-hand ordering, count-down timer, etc.)\n- Reset media tracks on the fly\n- Holochain-signals-based audio fallback when WebRTC is blocked",
      icon: "https://github.com/matthme/presence/blob/main/ui/icon.png?raw=true",
      tags: ["video calls", "screen sharing"],
      versions: [
        {
          version: "0.15.0",
          url: "https://github.com/lightningrodlabs/presence/releases/download/v0.15.0/presence.webhapp",
          hashes: {
            happSha256:
              "e707d8960e209e58043ea54cdf8347b5e5ba2b797613bbf41fca7e905d8823db",
            webhappSha256:
              "4e55edf3de7cf232509f46be1757b89374551fcd543ed57a8db22f8dfde0c975",
            uiSha256:
              "d255e4bd71a8bd75f58b176c063821f33f128bf4116fa0132c33476cf8b2a948",
          },
          changelog: "First release of the Holochain 0.7 line, for Moss 0.16. Same feature set as 0.14.9. The Holochain 0.7 DNA upgrade changed the network: 0.15.0 agents cannot see or join rooms with agents on any 0.14.x version, so groups should upgrade together.",
          releasedAt: 1786118333507,
        },
        {
          version: "0.15.1",
          url: "https://github.com/lightningrodlabs/presence/releases/download/v0.15.1/presence.webhapp",
          hashes: {
            happSha256:
              "e707d8960e209e58043ea54cdf8347b5e5ba2b797613bbf41fca7e905d8823db",
            webhappSha256:
              "a8f4b56ec5d44f65fb9026f128510ff51a3bd2d9c1f9d5ba76cde096016b9ba1",
            uiSha256:
              "924a6ad8793ce2418746928c24231e803a15db523c2daab1389c05eb804b7caa",
          },
          changelog: "Connection reliability fixes, based on diagnostics from calls where every connection kept dropping on 0.15.0.\n\n- Two peers that reconnect at the same time no longer discard each other's offers for good. Reconnects back off exponentially, and a connection that runs out of retries fails cleanly and is rebuilt.\n- Audio and video over Holochain signals adapt their send rate to the measured round-trip time, and voice frames are batched. Together with removing duplicate ICE candidates, this means much less signal traffic on poor networks.\n- A total signal outage no longer empties the room. Peers are held present for up to 30 seconds, which ends the bursts of chimes and flapping tiles during network blips.\n- Connection and diagnostics timeouts scale with the signal round-trip time.\n- The profiles library is updated, and zome post-commit handlers use local gets.",
          releasedAt: 1786650680747,
        },
        {
          version: "0.15.2",
          url: "https://github.com/lightningrodlabs/presence/releases/download/v0.15.2/presence.webhapp",
          hashes: {
            happSha256:
              "e707d8960e209e58043ea54cdf8347b5e5ba2b797613bbf41fca7e905d8823db",
            webhappSha256:
              "a199ce46934548d2f21ff6f955c5b33df61479a27a85f7c387bce1ca6e6320a9",
            uiSha256:
              "367e183cc1ccbb8a2ac2139b8d4f109cd5018d22d1fefcaf5530024c56568983",
          },
          changelog: "The 0.15.0 and 0.15.1 builds bundled an older WebRTC library by mistake, so the reconnection fixes announced in 0.15.1 were not active.\n\n- This is the first build that really has those fixes: the mutual-reconnect deadlock, exponential backoff, ICE candidate deduplication and clean failure when retries run out. A build-time check keeps the bundled library version from diverging again.\n- Exported diagnostics include per-peer receive statistics for video over signals, and shared snapshots carry 5 times more history.\n- The nickname now shows when a profile has no avatar image.",
          releasedAt: 1787677069129,
        },
        {
          version: "0.15.3",
          url: "https://github.com/lightningrodlabs/presence/releases/download/v0.15.3/presence.webhapp",
          hashes: {
            happSha256:
              "e707d8960e209e58043ea54cdf8347b5e5ba2b797613bbf41fca7e905d8823db",
            webhappSha256:
              "8d0d29f0bb69d0c995e73ce22f1307bb027f69c00232e848297de1011c6dc37a",
            uiSha256:
              "02e1bb16113ef3313290ee2f251e1e55d526d9b7a677cdc04faa2600a5bc98bc",
          },
          changelog: "- Video no longer appears frozen after a call switches from signal-carried video to a direct WebRTC connection. An old frame of the low-bandwidth video could stay painted over the live video until the pane was rebuilt.\n- Live WebRTC video is now always drawn above the low-bandwidth video, which could briefly cover it even in a normal switch.",
          releasedAt: 1787766971909,
        },
        {
          version: "0.15.4",
          url: "https://github.com/lightningrodlabs/presence/releases/download/v0.15.4/presence.webhapp",
          hashes: {
            happSha256:
              "e707d8960e209e58043ea54cdf8347b5e5ba2b797613bbf41fca7e905d8823db",
            webhappSha256:
              "a7d34c69915419cd09dea881ac7b229a21d68bb1f5794d4798e662c1ab8a2cbc",
            uiSha256:
              "287a6112bf6ec60fa1fbc449587667c341784accacd48940073027a9c244fa4a",
          },
          changelog: "- Voice no longer stays silent in one direction, for up to a minute, after a switch from a direct WebRTC connection back to signal-carried audio. A restarted voice stream is picked up immediately, and stale packets from an old stream are dropped instead of replayed.\n\nPeers on an older 0.15.x version keep the old behavior when they send.",
          releasedAt: 1787775984535,
        },
        {
          version: "0.15.5",
          url: "https://github.com/lightningrodlabs/presence/releases/download/v0.15.5/presence.webhapp",
          hashes: {
            happSha256:
              "e707d8960e209e58043ea54cdf8347b5e5ba2b797613bbf41fca7e905d8823db",
            webhappSha256:
              "7674a30c8cee209ae2c5db339da9755ec4beb9ba6054a3f6fff52f4af54cbc01",
            uiSha256:
              "083fea1bfeb7e108c616e9477b7db3177f28634d68180e00c441ca1d62b051fc",
          },
          changelog: "- A microphone or camera that stops working outside the app (permission revoked, unplugged, taken by another app) is re-opened automatically. Before, it stayed dead until you left and rejoined the room.\n- Video no longer fails to start with a peer whose capabilities were still in flight when you joined.\n- Problems are now shown instead of failing silently: the microphone and camera buttons mark an unavailable device and say whether Presence is still retrying, peer tiles say what connection is being established, and a room banner appears while the Holochain signal carrier is down.",
          releasedAt: 1788355222979,
        },
        {
          version: "0.15.6",
          url: "https://github.com/lightningrodlabs/presence/releases/download/v0.15.6/presence.webhapp",
          hashes: {
            happSha256:
              "e707d8960e209e58043ea54cdf8347b5e5ba2b797613bbf41fca7e905d8823db",
            webhappSha256:
              "22cbef8c3e0e5b6d70cd20d99c72a9bb50ec98516e704242577ec2249129ceb2",
            uiSha256:
              "4d3764bf471423a1c5113b46adc35def0e2f80870ef0359358c094b413844a1f",
          },
          changelog: "Maintenance release with no user-visible changes. The connection and presence code is restructured, which makes future connection fixes safer to make and easier to review.",
          releasedAt: 1788553508356,
        },
      ],
    },
    {
      id: "matthme.presence",
      versionBranch: "0.16.x",
      title: "Presence",
      subtitle: "Video Calls",
      description: "## Overview\n\nPresence is a peer-to-peer video call and screen sharing tool. WebRTC connections are negotiated directly between participants, with TURN-relay support for restrictive networks and a Holochain-signal audio fallback when WebRTC fails.\n\n## Features\n\n- Multi-party video calls with screen sharing\n- Circle and rectangle viewport modes, plus hide-self\n- Separate, resizable screen-share pane\n- Connection status indicators and TURN-relay detection\n- Asset sharing into rooms\n- Pluggable module system (Stack for raise-hand ordering, count-down timer, etc.)\n- Reset media tracks on the fly\n- Holochain-signals-based audio fallback when WebRTC is blocked",
      icon: "https://github.com/matthme/presence/blob/main/ui/icon.png?raw=true",
      tags: ["video calls", "screen sharing"],
      versions: [
        {
          version: "0.16.0",
          url: "https://github.com/lightningrodlabs/presence/releases/download/v0.16.0/presence.webhapp",
          hashes: {
            happSha256:
              "8308bf4f503e149d769a2088d614e7c7fdc216228307a96e100e086dbdd99079",
            webhappSha256:
              "dab90c473ca38fcc1f74541f731fb9fae1eac00118773ac620af2c2ee4221c60",
            uiSha256:
              "9ac2748e6c95e3fbd84159c5d2b55047b14e8f3144519e8245f1fe51688b672c",
          },
          changelog: "First release of a new Presence line, for Moss 0.16. Requires Moss 0.16.0-dev.7 or later. Presence 0.16.x is a separate Tool from 0.15.x in Moss and does not connect to 0.15.x rooms: a group adds Presence 0.16 as a new Tool, and its members join the rooms there.\n\nWhat is new:\n\n- Stable tile order: each person keeps the same place in the grid, in the order people first joined the room. Everyone sees the same order, and it stays the same from call to call.\n- Include audio playing on your computer, for example a video, in what the room hears from you: choose \"Include audio from…\" in the list of microphones. This works with your microphone off.\n- AI transcription on your own computer: Moss turns your speech into text locally, and Presence sends the text to the others in the room. Needs the Moss transcription service.\n- Transcripts of your past visits to a room: open them from the room card in the lobby, or from the screen before you enter a room.\n\nOn an older Moss, the computer-audio and transcription options do not appear.",
          releasedAt: 1790361317000,
        },
        {
          version: "0.16.1",
          url: "https://github.com/lightningrodlabs/presence/releases/download/v0.16.1/presence.webhapp",
          hashes: {
            happSha256:
              "8308bf4f503e149d769a2088d614e7c7fdc216228307a96e100e086dbdd99079",
            webhappSha256:
              "63e8851c406b900809c844458e3ff6f71bf16f1ebd2bd89c716089c8e657d58c",
            uiSha256:
              "5b5f8aeb0f0b60540e112f38402a47599f368554d913b75f31898d73c5373414",
          },
          changelog: "- A person's tile says what you can hear and see. It no longer says \"establishing connection\" or \"reconnecting\" while you can hear them. It shows \"no audio — reconnecting…\" when you have not heard them for a few seconds, and \"can't connect — try Reconnect\" after 30 seconds.\n- A tile shows \"connecting video…\" while video is starting, and \"video paused — slow connection\" when someone's camera is on but their connection is too slow to send video. Your camera button shows the same notice when your connection is too slow to send yours.\n- In circle view, tiles no longer turn into ovals for a moment while a connection starts or recovers.\n- The sound level bar no longer stays stuck at the last level when someone turns their microphone off; it is hidden while their microphone is off.\n\nDuring the update: someone still on 0.16.0 sees a 0.16.1 person's tile as black video, instead of their picture, while that person's camera is off. This goes away when both are on 0.16.1.",
          releasedAt: 1790948998000,
        },
        {
          version: "0.16.2",
          url: "https://github.com/lightningrodlabs/presence/releases/download/v0.16.2/presence.webhapp",
          hashes: {
            happSha256:
              "8308bf4f503e149d769a2088d614e7c7fdc216228307a96e100e086dbdd99079",
            webhappSha256:
              "3218a1ca44dbb369799322ded3d7bff3b8c98059901ae9b6345a985db44ae3bc",
            uiSha256:
              "b7615d8394cb64e06f40b3f092fd9a7da9e3ef2ab90339579cf133d95076255d",
          },
          changelog: "- Slow connections are given time to finish. When a video connection takes a long time to set up, for example over a long distance or a congested network, Presence no longer gives up on it while it is still making progress and starts over. Audio and the low-bandwidth video keep working the whole time. A connection that is truly stuck is still restarted on the same schedule as before.\n- Exported logs record how long each connection attempt took and how it ended, so slow or failed connections can be diagnosed.\n\nA connection that keeps retrying without ever succeeding now waits until the connection layer gives up (up to several minutes on a very slow link) before Presence starts a fresh attempt; audio and low-bandwidth video continue meanwhile.",
          releasedAt: 1790955080000,
        },
        {
          version: "0.16.3",
          url: "https://github.com/lightningrodlabs/presence/releases/download/v0.16.3/presence.webhapp",
          hashes: {
            happSha256:
              "8308bf4f503e149d769a2088d614e7c7fdc216228307a96e100e086dbdd99079",
            webhappSha256:
              "3f134a55a0ec11dd164f6078a76b25324b660aa3d69daadbc9dd23b265804644",
            uiSha256:
              "a1065cdf0b5d750c7a0f75b8a47f97b551793468c076be598d15e5633fa79cb2",
          },
          changelog: "Changes in the window that lists a room's saved transcripts:\n\n- It opens centered in the window. Opened from the home page, it could appear partly off screen.\n- Transcript text is left-aligned. It was centered when opened from the home page.\n- Escape works: while reading a transcript it goes back to the list, like the Back button, and from the list it closes the window.",
          releasedAt: 1791294878000,
        },
        {
          version: "0.16.4",
          url: "https://github.com/lightningrodlabs/presence/releases/download/v0.16.4/presence.webhapp",
          hashes: {
            happSha256:
              "8308bf4f503e149d769a2088d614e7c7fdc216228307a96e100e086dbdd99079",
            webhappSha256:
              "898c157f04856aa855eb9068ef5b08d2402bd2cc263a93a7b23eb2ef662b57aa",
            uiSha256:
              "c0e1e998480bb5c860380c3dfc7cca3c7a5cd986ed7742a9d1f251e47eb9dd11",
          },
          changelog: "- Draw on a shared screen or a shared asset. Every share tile has a tool strip at its bottom-left: a pen, eight colors, undo my last stroke, clear mine, and, on your own share, clear all. Anyone in the room can draw, and everyone sees every drawing in the author's color. Someone who joins later sees the drawings that exist. Drawings stay until their author removes them, the sharer clears them, or the share stops.\n- On a screen share, a stroke is placed relative to the video image, so people whose tiles letterbox the share differently see the mark on the same spot. On a shared asset, it is placed relative to the tile.\n\nPeople on 0.16.0 to 0.16.3 see no drawings, and a share from one of those versions cannot be cleared by its owner. Everything else keeps working together as before.",
          releasedAt: 1791580197000,
        },
      ],
    },
    {
      id: "matthme.presence",
      versionBranch: "0.17.x",
      title: "Presence",
      subtitle: "Video Calls",
      description: "## Overview\n\nPresence is a peer-to-peer video call and screen sharing tool. WebRTC connections are negotiated directly between participants, with TURN-relay support for restrictive networks and a Holochain-signal audio fallback when WebRTC fails.\n\n## Features\n\n- Multi-party video calls with screen sharing\n- Circle and rectangle viewport modes, plus hide-self\n- Separate, resizable screen-share pane\n- Connection status indicators and TURN-relay detection\n- Asset sharing into rooms\n- Pluggable module system (Stack for raise-hand ordering, count-down timer, etc.)\n- Reset media tracks on the fly\n- Holochain-signals-based audio fallback when WebRTC is blocked",
      icon: "https://github.com/matthme/presence/blob/main/ui/icon.png?raw=true",
      tags: ["video calls", "screen sharing"],
      versions: [
        {
          version: "0.17.0",
          url: "https://github.com/lightningrodlabs/presence/releases/download/v0.17.0/presence.webhapp",
          hashes: {
            happSha256:
              "c743e150f26cd432cf8fcda57444a0f87a1d7c7bfc289b87f2869055fcfbd6c7",
            webhappSha256: "233fc9b88fcc21caf0b4201abf054037e26267a82f9a30b37e670255aa3f7f39",
            uiSha256: "854257637e2e2d8db863d5f55420f10a3baaa89153933a9c78e06e12a51a402f",
          },
          changelog: "Presence on Holochain 0.7.1, for Moss 0.16.0-rc.1 and later. New network: 0.17.x agents cannot see rooms from 0.16.x or earlier, so groups should upgrade together. Call signalling now uses Holochain direct signals, which cut message latency by about a factor of three.",
          releasedAt: 1792241443000,
        },
        {
          version: "0.17.1",
          url: "https://github.com/lightningrodlabs/presence/releases/download/v0.17.1/presence.webhapp",
          hashes: {
            happSha256:
              "c743e150f26cd432cf8fcda57444a0f87a1d7c7bfc289b87f2869055fcfbd6c7",
            webhappSha256: "e52c9753ab98c95b4950ee22c1d6b89c29bf4e74fe244742ed543cd67b4f02ed",
            uiSha256: "6f1850b7be45c0a6f8e3c335e9df34e07bb8eef45c5cbffad01a84de92aa8423",
          },
          changelog: "- The microphone menu has an Audio Output section, where you choose which speaker or headset plays the call, the shared voice and the join and leave chimes.\n- On Moss builds that report whether system-audio capture is available, the \"Include audio from…\" entry no longer appears where it cannot work.",
          releasedAt: 1793032250000,
        },
        {
          version: "0.17.2",
          url: "https://github.com/lightningrodlabs/presence/releases/download/v0.17.2/presence.webhapp",
          hashes: {
            happSha256:
              "c743e150f26cd432cf8fcda57444a0f87a1d7c7bfc289b87f2869055fcfbd6c7",
            webhappSha256: "b8c335abee52dabc310035d8a50d9a2be2a13f7968560e65b08302110d2530c2",
            uiSha256: "1a009ccceb49779f97f4f1d0d700307af9e2b1b52ca7a75f39f193cf9557c949",
          },
          changelog: "- Calls over signals are steadier: voice frames that arrive out of order are put back in order, video adapts its frame rate and size to the link, and video stops before voice when the link degrades.\n- Fixes a WebRTC reconnect loop that could drop a healthy call.\n- Reconnects after a network change settle faster.\n- Each tile has a connection panel.\n- Exported logs can cover up to 3 hours.\n\nBest with Moss 0.16.0-rc.7 or later. Rooms that mix 0.17.1 and 0.17.2 work, but 0.17.1 listeners lose some voice quality over signals, so groups should update together.",
          releasedAt: 1796065676000,
        },
        {
          version: "0.17.3",
          url: "https://github.com/lightningrodlabs/presence/releases/download/v0.17.3/presence.webhapp",
          hashes: {
            happSha256:
              "c743e150f26cd432cf8fcda57444a0f87a1d7c7bfc289b87f2869055fcfbd6c7",
            webhappSha256: "4cfda8cf58f989115af87f45e0f36f5957f9bdd042143c2841e89176c16b5bf7",
            uiSha256: "c5c431384952b78d3a89106d417ab356de47d4e39bba33edfe8687432d786b63",
          },
          changelog: "- On a WebRTC call, a stall of the room's signal connection no longer shows \"Your connection dropped\". It shows that room updates are delayed and that audio and video are not affected.\n- Muting the microphone while sharing system audio keeps the share audible to participants on signals.\n- A microphone that stops working no longer sends silent voice.\n- Voice and video over signals now run from the shared signals-media package.",
          releasedAt: 1796246279000,
        },
        {
          version: "0.17.4",
          url: "https://github.com/lightningrodlabs/presence/releases/download/v0.17.4/presence.webhapp",
          hashes: {
            happSha256:
              "c743e150f26cd432cf8fcda57444a0f87a1d7c7bfc289b87f2869055fcfbd6c7",
            webhappSha256: "61403d898bbdda48afbcd35b6153b9e85c4eea96273b86c44a6a1d9ba1f12e09",
            uiSha256: "5b129f3bef13e71a1a700ea0a25872b949512419e2b53ed16152a62dd9687234",
          },
          changelog: "- You can share a portion of the screen, chosen in the picker before the share starts (in a Moss that has the area picker).\n- Video over signals has a rate per participant: a participant on a slow link gets fewer frames and no longer lowers the frame rate for the others.\n- A paused video keeps its last frame.\n- A peer that turns its camera off no longer causes the connection to be rebuilt.\n- A stalled signal connection no longer closes working WebRTC links.\n- Connection details show the TURN relay per pair.",
          releasedAt: 1796931889000,
        },
        {
          version: "0.17.5",
          url: "https://github.com/lightningrodlabs/presence/releases/download/v0.17.5/presence.webhapp",
          hashes: {
            happSha256:
              "c743e150f26cd432cf8fcda57444a0f87a1d7c7bfc289b87f2869055fcfbd6c7",
            webhappSha256: "7a5c05669b475caa4ca3fe82ce4fa105c1ed6f7291c17320a41b056b9d266050",
            uiSha256: "db1ace3e6391ddd8b95789fdf25eff40fbb653dc8846c09c3270611e03642cae",
          },
          changelog: "- You can search your transcripts. The transcripts dialog has a search field, and transcripts appear in the Moss search bar with the date of each match. Search covers the transcripts recorded on this device.\n- Share tiles have a header strip, and you can hide a share on your own screen.\n- You can mute a participant for yourself.\n- Tiles, the toolbar and the panel button fit narrow and tall windows better.\n- A double click on a tile no longer leaves it large and unclickable.\n- In a room with members who are not in the call, updates no longer wait for members who cannot be reached.",
          releasedAt: 1797266560000,
        },
        {
          version: "0.17.6",
          url: "https://github.com/lightningrodlabs/presence/releases/download/v0.17.6/presence.webhapp",
          hashes: {
            happSha256:
              "c743e150f26cd432cf8fcda57444a0f87a1d7c7bfc289b87f2869055fcfbd6c7",
            webhappSha256: "bddfc516169ff7503ceef8217c426278798b4e2770fa6c36f18c12e3152c6cb9",
            uiSha256: "d43f141106d310c8f1c7500f2c2b49566ae6c59b9965e5c6f1a8ccb23ed6430b",
          },
          changelog: "A participant on 0.17.5, or in Moss with the Hearth off, does not see Hearth messages.\n\n- Each room has a chat side panel, the Hearth: text, images, files on request, mentions and dictation. History stays on each device, for 1 to 30 days. In Moss the Hearth is off by default; turn it on in the call settings (gear) menu.\n- You can stop receiving camera video for yourself, and senders stop sending it to you.\n- Blocking works both ways: a blocked participant's voice, video and connection requests are dropped, and your screen share to them stops.\n- A camera that another app holds now fails after 5 seconds with a message, instead of showing a black tile.\n- The online-agents row in the lobby no longer flashes when you leave a room.",
          releasedAt: 1797431872000,
        },
      ],
    },
    {
      id: "ziptest",
      versionBranch: "0.6.x",
      title: "ZipTest",
      subtitle: "Simple performance testing",
      description:
        "## Overview\n\nZipTest measures how well a Holochain network carries traffic between the peers of a group. Run a batch of remote signals and watch the acknowledgements come back, or create a batch of entries and watch how long they take to propagate to everyone else.\n\n## Features\n\n- Signal tests with a configurable message count and delay, reporting how many were sent, how many were acknowledged, and how many each peer received\n- Entry tests that create batches of entries and track how long they take to propagate across the group\n- Results broken down per peer, so a slow link between two group members is visible\n\n## Status\n\nExperimental. ZipTest is a diagnostic tool for measuring a network, not a collaboration tool.",
      icon: "https://github.com/holochain/ziptest/releases/download/ziptest-v0.3.0/ziptest_icon.png",
      tags: ["testing"],
      versions: [
        {
          version: "0.6.0-dev.0",
          hashes: {
            happSha256:
              "4da017a73dee5e857448b9075a801e23029ab58d4acee50a1f9ae6d7557bb8f3",
            webhappSha256:
              "271367169b5ab3e8ec73ae8bd9118b841d000733a5315fbf39dbd0c7a27bde1e",
            uiSha256:
              "5482b628a3ebf2189ea27897471b6a5bb691f9c87290245524b7f3cece3090dd",
          },
          url: "https://github.com/holochain/ziptest/releases/download/v0.6.0-dev.0/ziptest.webhapp",
          changelog: "Update to Holochain 0.7.0",
          releasedAt: 1785789192013,
        },
      ],
    },
    {
      id: "ziptest",
      versionBranch: "0.7.x",
      title: "ZipTest",
      subtitle: "Simple performance testing",
      description:
        "## Overview\n\nZipTest measures how well a Holochain network carries traffic between the peers of a group. Run a batch of remote signals and watch the acknowledgements come back, or create a batch of entries and watch how long they take to propagate to everyone else.\n\n## Features\n\n- Signal tests with a configurable message count and delay, reporting how many were sent, how many were acknowledged, and how many each peer received\n- Entry tests that create batches of entries and track how long they take to propagate across the group\n- Results broken down per peer, so a slow link between two group members is visible\n\n## Status\n\nExperimental. ZipTest is a diagnostic tool for measuring a network, not a collaboration tool.",
      icon: "https://github.com/holochain/ziptest/releases/download/ziptest-v0.3.0/ziptest_icon.png",
      tags: ["testing"],
      versions: [
        {
          version: "0.7.0",
          url: "https://github.com/holochain/ziptest/releases/download/v0.7.0/ziptest.webhapp",
          hashes: {
            happSha256:
              "60b36e75bdd3676a623eec8a554a036f7c9cce88564b8872c9c3fb140a60528a",
            webhappSha256: "e25571ec6fb757b63ec215fa0e6f1ac565448bc5f83644a19ea9f3855d52c147",
            uiSha256: "2f75a51dd0140cf9005c4b7d8b19dd09405f938b69895cf31b1bb5a1060cee89",
          },
          changelog: "ZipTest on Holochain 0.7.1, for Moss 0.16.0-rc.1 and later. New network: 0.7.x agents cannot see test bunches or streams from 0.6.x or earlier, so groups should upgrade together. There is no export/import, so nothing carries across.",
          releasedAt: 1792243290000,
        },
      ],
    },
    {
      id: "ark",
      versionBranch: "0.1.x",
      title: "Ark",
      subtitle: "An archive for a community's written record",
      description: "## Overview\n\nArk is an archive for a community's written record — meeting minutes, decisions and reports — held by the group rather than on a server that one person administers. Documents are immutable, as everywhere in Holochain, but amendable: amending publishes a new version and keeps the old, so the record shows both what it says now and what it used to say.\n\n## Features\n\n- Folder tree held as links, separate from the documents, so reorganising never touches a document\n- Amendable documents with version history\n- Full-text search across the whole archive, in the browser — ranked results with snippets, quoted phrases, prefix terms and exclusions\n- Attachments, indexed alongside the documents that carry them\n- Import a directory of markdown with YAML front matter; export the archive back out as the same format\n- Paste from Google Docs, converted to markdown\n- Documents can be added to the Moss pocket and embedded elsewhere\n\n## Status\n\nExperimental. This is an early release and the DNA may change.",
      icon: "https://github.com/lightningrodlabs/ark/blob/main/ui/icon.png?raw=true",
      tags: ["archive", "documents", "minutes", "experimental"],
      versions: [
        {
          version: "0.1.0",
          url: "https://github.com/lightningrodlabs/ark/releases/download/ark-v0.1.0-hc0.7/ark.webhapp",
          hashes: {
            happSha256:
              "191336d70eaeedb0af1102b8284037c53a0c95ca19c8cd63815bff4e63fcb113",
            webhappSha256:
              "bb1689f94c8aacad2a399cee4df165574a4669d1fa747b57b5613f4bcda2f312",
            uiSha256:
              "decec05a50521a48ccb2504103f9448a63a9622d9008e2c147eaa0d275e4f034",
          },
          changelog: "First release. Experimental: an early build of the Holochain 0.7 line, for Moss 0.16. Same feature set as the 0.15 build, on a different DNA — the two lines are separate networks and cannot see each other.",
          releasedAt: 1787250536000,
        },
        {
          version: "0.1.1",
          url: "https://github.com/lightningrodlabs/ark/releases/download/ark-v0.1.1-hc0.7/ark.webhapp",
          hashes: {
            happSha256:
              "191336d70eaeedb0af1102b8284037c53a0c95ca19c8cd63815bff4e63fcb113",
            webhappSha256:
              "a23424488d9e3be7c7ab35d98a81defaff6acbc3bb52121a4348258879b141e7",
            uiSha256:
              "f177f121bf936b191ed690eb031fab72ab4fc49fc0892c91b4af0017d678e3d6",
          },
          changelog: "- Importing a large archive works. Picking a folder read every markdown file at once, which failed without a message. Reads are now limited and retried, a failure names the file, and a long run of failures stops the import early.\n- You can pick individual files as well as a whole folder.",
          releasedAt: 1787255794000,
        },
        {
          version: "0.1.2",
          url: "https://github.com/lightningrodlabs/ark/releases/download/ark-v0.1.2-hc0.7/ark.webhapp",
          hashes: {
            happSha256:
              "191336d70eaeedb0af1102b8284037c53a0c95ca19c8cd63815bff4e63fcb113",
            webhappSha256:
              "db7d341bb5258cb1a1ffbf681c71934637ced1eb7a4bdb40ab1408f6164e866b",
            uiSha256:
              "204d7c50b5ca645f012d92600be5191c25070ea0357c6b23bb801e5b222f9f7a",
          },
          changelog: "- Search returns exact matches by default. Near matches appear only when nothing matched exactly. They are labelled, and the word that matched is highlighted in both the result and the document.\n- A new Near matches setting offers \"Only when nothing matches\" (default), \"Always\" and \"Never\". \"Always\" also finds misspellings in the archive, listed after the exact matches.\n- Search results continue past the first fifty.\n- The Filters control is a toggle that shows when a filter is active.",
          releasedAt: 1787266339000,
        },
      ],
    },
    {
      id: "ark",
      versionBranch: "0.2.x",
      title: "Ark",
      subtitle: "An archive for a community's written record",
      description: "## Overview\n\nArk is an archive for a community's written record — meeting minutes, decisions and reports — held by the group rather than on a server that one person administers. Documents are immutable, as everywhere in Holochain, but amendable: amending publishes a new version and keeps the old, so the record shows both what it says now and what it used to say.\n\n## Features\n\n- Folder tree held as links, separate from the documents, so reorganising never touches a document\n- Amendable documents with version history\n- Full-text search across the whole archive, in the browser — ranked results with snippets, quoted phrases, prefix terms and exclusions\n- Attachments, indexed alongside the documents that carry them\n- Import a directory of markdown with YAML front matter; export the archive back out as the same format\n- Paste from Google Docs, converted to markdown\n- Documents can be added to the Moss pocket and embedded elsewhere\n\n## Status\n\nExperimental. This is an early release and the DNA may change.",
      icon: "https://github.com/lightningrodlabs/ark/blob/main/ui/icon.png?raw=true",
      tags: ["archive", "documents", "minutes", "experimental"],
      versions: [
        {
          version: "0.2.0",
          url: "https://github.com/lightningrodlabs/ark/releases/download/v0.2.0/ark.webhapp",
          hashes: {
            happSha256:
              "6884dd985f23bbf18f33ea71f7ab5f97ff19d939cc939ca7c6500c6ebedfb563",
            webhappSha256: "5e386fea1ff4a9302bb91fdc1f63506ad9462e6552eedc848707b80fe8cbb42c",
            uiSha256: "6430c49e3a9146052dfd169073b2193da92e78c045e95236d06a47040f7684df",
          },
          changelog: "Ark on Holochain 0.7.1, for Moss 0.16.0-rc.1 and later. New network: 0.2.x agents cannot see documents from 0.1.x, so groups should upgrade together. Use Export on the 0.1.x install and Import on 0.2.x to carry documents across.",
          releasedAt: 1792244434000,
        },
        {
          version: "0.2.1",
          url: "https://github.com/lightningrodlabs/ark/releases/download/v0.2.1/ark.webhapp",
          hashes: {
            happSha256:
              "6884dd985f23bbf18f33ea71f7ab5f97ff19d939cc939ca7c6500c6ebedfb563",
            webhappSha256: "fddaf99d1f728ecdebbcdb0db3ced9aa3af817f902ce5d701c5f1878e23a69ee",
            uiSha256: "5819299ba41174b173001482dabc5610bfd43e0ea1e6ce2a161880c19d536043",
          },
          changelog: "- Import a HackMD export: tags and other front matter are kept, dates come from the file time, and a flat export can be filed into one folder.\n- Empty \"Untitled\" notes are ignored by default on import.\n- Search by tag: a tag picker in Filters, and clickable tags on each document.",
          releasedAt: 1796397295000,
        },
        {
          version: "0.2.2",
          url: "https://github.com/lightningrodlabs/ark/releases/download/v0.2.2/ark.webhapp",
          hashes: {
            happSha256:
              "6884dd985f23bbf18f33ea71f7ab5f97ff19d939cc939ca7c6500c6ebedfb563",
            webhappSha256: "2f7c80bd72524f0adb65df5bdb8bb44b3940d93f736ec44736f46682a2fb7a26",
            uiSha256: "a471249e75684fd1b39ef85cd8123abc731f28c12c491d5f7fb5fa38cf682eaf",
          },
          changelog: "- Moss search finds documents by their text and attachments, and lists every place each document matches.\n- Opening a match shows the document with the search words marked, scrolled to that match.",
          releasedAt: 1796930364000,
        },
      ],
    },
    {
      id: "whatsnext",
      versionBranch: "0.1.x",
      title: "WhatsNext",
      subtitle: "Decide together what to do next",
      description: "## Overview\n\nWhatsNext helps a small group decide what to do next. Each person scores a short list of items alone, from several points of view called frames, before they see the scores of anyone else. The tool then shows where the group agrees and where it does not, so the discussion goes to the disagreements, and people can score again. It is made for groups of 5 to 50 people and lists of 5 to 20 items.\n\n## Features\n\n- Five stages with a progress bar: collect, score, reveal, re-score and final\n- Scores from 1 to 5 with a reason, hidden from others until a steward reveals them\n- A grid that marks each item and frame as aligned, mixed or split, with every score and reason one click away\n- Importance sliders for the frames, and a ranked list by the weights of the group, your own weights, or a what-if\n- Templates that set up the frames for features by user type, pain points and content\n- A prioritization can be added to the Moss pocket, and Moss search finds prioritizations and their items\n- An About dialog that gives the research behind each design choice\n\n## Status\n\nExperimental. This is an early release and the DNA may change. Scores are public entries on the network: the tool hides them until the reveal, but does not encrypt them.",
      icon: "https://github.com/lightningrodlabs/whatsnext/blob/main/ui/icon.png?raw=true",
      tags: ["prioritization", "decision making", "planning", "experimental"],
      versions: [
        {
          version: "0.1.0",
          url: "https://github.com/lightningrodlabs/whatsnext/releases/download/v0.1.0/whatsnext.webhapp",
          hashes: {
            happSha256:
              "c3120a297224c304910be5d3ced0c58c165e950d2b56df0031ad48a6c9e3f001",
            webhappSha256: "a91eefbc02d7ca59fb70221e09118990ede32bc1efb29a7751bcc5a0475aa702",
            uiSha256: "69f33ed3a051390fd8cb273d73b04482bf1b137700ae7baef8a09b5cf2f8cfcc",
          },
          changelog: "First release. Experimental: for Holochain 0.7.1 and Moss 0.16.",
          releasedAt: 1797380634000,
        },
      ],
    },
    {
      id: "tempo",
      versionBranch: "0.1.x",
      title: "Tempo",
      subtitle: "A shared calendar for your group",
      description: "## Overview\n\nTempo is a shared calendar for a Moss group. People put events on it, invite others and answer yes, maybe or no. Each group has its own calendar, and the cross-group view shows the calendars of all your groups in one place.\n\n## Features\n\n- Day, week and month views, where you drag an event to move it or resize it\n- Repeating events that keep their time in their own time zone across daylight saving changes, with a change to one occurrence, the following ones or all\n- Invitations answered with yes, maybe or no, and Moss notifications when you are scheduled and before an event starts\n- A rule for who can change an event: anyone, the invited people or only its creator\n- Blocked time, and a find-a-time view that shows when the invited people are busy\n- Tags, each colored by you\n- A cross-group view with a filter by group and by person\n- Import and export of .ics files\n- Events and weeks can be added to the Moss pocket and attached to other assets, and Moss search finds events\n- Assets attached to the calendar of a group, for everyone in it\n- Light and dark display that follows the Moss theme\n\n## Status\n\nExperimental. This is an early release and the DNA may change. Events are public entries on the network of the group.",
      icon: "https://github.com/lightningrodlabs/tempo/blob/main/ui/icon.png?raw=true",
      tags: ["calendar", "scheduling", "events", "experimental"],
      versions: [
        {
          version: "0.1.0",
          url: "https://github.com/lightningrodlabs/tempo/releases/download/v0.1.0/tempo.webhapp",
          hashes: {
            happSha256:
              "fafa6171b25ac795ac7f65c9eb6b2d8c56191ef5049f728927a31ea72f3838ba",
            webhappSha256: "e23fb5bf7e2b5c990445f40702050329d0e403a38c9f68e278facdeacfe19682",
            uiSha256: "c855e56c19f7a813739011f894dd8ce6ae7e454aceb1d39f8b78ab1bf1469172",
          },
          changelog: "First release. Experimental: for Holochain 0.7.1 and Moss 0.16.",
          releasedAt: 1797965924000,
        },
        {
          version: "0.1.1",
          url: "https://github.com/lightningrodlabs/tempo/releases/download/v0.1.1/tempo.webhapp",
          hashes: {
            happSha256:
              "fafa6171b25ac795ac7f65c9eb6b2d8c56191ef5049f728927a31ea72f3838ba",
            webhappSha256: "5176760c22e97c100c4fee2555e19336af2fc7a3fc9b564ed684b8ae8fc5d840",
            uiSha256: "653923852eee53d3f9ee14962a69dcd102c948f4f70210a4e04dd982cc71e98b",
          },
          changelog: "Tempo follows the Moss theme, and a calendar can hold assets.\n\n- Theme: light or dark, with the colors of your Moss theme.\n- Assets on the calendar: a strip next to the pocket button holds assets for the whole group. Anyone in the group can add or remove them. In the cross-group view, the strip shows the assets of your home group.\n- The filter button is now at the right edge of the toolbar.",
          releasedAt: 1798085029000,
        },
      ],
    },
    {
      id: "notebooks",
      versionBranch: "0.7.x",
      title: "Notebooks",
      subtitle: "Collaborative MarkDown editor",
      description: "## Overview\n\nNotebooks is a real-time collaborative Markdown editor with built-in versioning. Multiple participants can edit the same document together with live cursors and choose between raw Markdown or a rich text view.\n\n## Features\n\n- Real-time multi-user editing with live participant cursors\n- Markdown and rich text (ProseMirror) editing modes\n- Rich text image support\n- Adjustable Markdown editor width\n- Undo/redo and tab key support in rich text\n- Participant online/offline indicators\n- Built-in version control of documents",
      icon: "https://github.com/lightningrodlabs/notebooks/releases/download/v0.6.0/notebooks_logo.png",
      tags: ["markdown", "real-time editor"],
      versions: [
        {
          version: "0.7.0",
          url: "https://github.com/lightningrodlabs/notebooks/releases/download/v0.7.0/notebooks.webhapp",
          hashes: {
            happSha256:
              "3939d93004e996412c616c2582e01b20368372402ba50c86a2d1c7188ba5141a",
            webhappSha256: "9955c6acd66ef84532337f83487e9f8f5d4ec6e2d763c2a86d179f366008210f",
            uiSha256: "8d7b122007f0b21f873db490b832f4bff4acc3d8369a6ee3bfc57ebf5af12100",
          },
          changelog: "First release of the Holochain 0.7 line, for Moss 0.16. New network: 0.7.x agents cannot see notes from any 0.6.x version, so groups should upgrade together. Use Settings \u2192 Export/Import to carry notes across.",
          releasedAt: 1788807604000,
        },
      ],
    },
    {
      id: "notebooks",
      versionBranch: "0.8.x",
      title: "Notebooks",
      subtitle: "Collaborative MarkDown editor",
      description: "## Overview\n\nNotebooks is a real-time collaborative Markdown editor with built-in versioning. Multiple participants can edit the same document together with live cursors and choose between raw Markdown or a rich text view.\n\n## Features\n\n- Real-time multi-user editing with live participant cursors\n- Markdown and rich text (ProseMirror) editing modes\n- Comments on any span of text, with replies, resolution, @-mentions and assignment\n- Moss notifications when you are mentioned or assigned\n- Search across all notes, and within a note, jumping to each hit\n- Rich text image support\n- Adjustable Markdown editor width\n- Undo/redo and tab key support in rich text\n- Participant online/offline indicators\n- Built-in version control of documents",
      icon: "https://github.com/lightningrodlabs/notebooks/releases/download/v0.6.0/notebooks_logo.png",
      tags: ["markdown", "real-time editor"],
      versions: [
        {
          version: "0.8.0",
          url: "https://github.com/lightningrodlabs/notebooks/releases/download/v0.8.0/notebooks.webhapp",
          hashes: {
            happSha256:
              "31b8f460bd662c5ec56e55936c04906404ac1a7ba742f8248505ed271b405d22",
            webhappSha256: "929fc6cd9abcf86dbea53aa0d3acae5e13730ae1084b388182779d1636a1be3b",
            uiSha256: "a47ccc998df15ba85b96e462970af9e0263310d04874da5b66d99f3f55d48773",
          },
          changelog: "Notebooks on Holochain 0.7.1, for Moss 0.16.0-rc.1 and later. New network: 0.8.x agents cannot see notes from 0.7.x or earlier, so groups should upgrade together. Use Settings \u2192 Export/Import to carry notes across; imports accept exports from every earlier release.\n\n- Comments: select text and add a comment, reply, resolve or reopen, @-mention people and assign comments to them. Mentions and assignments arrive as Moss notifications that open the note. Comments travel with Export/Import.\n- Search: find text across all notes from the list, or within the open note from its toolbar; each hit jumps into the editor.\n- Notes are stored as Automerge text, so concurrent edits merge character by character.",
          releasedAt: 1792170913000,
        },
      ],
    },
    {
      id: "notebooks",
      versionBranch: "0.9.x",
      title: "Notebooks",
      subtitle: "Collaborative MarkDown editor",
      description: "## Overview\n\nNotebooks is a real-time collaborative Markdown editor with built-in versioning. Multiple participants can edit the same document together with live cursors and choose between raw Markdown or a rich text view.\n\n## Features\n\n- Real-time multi-user editing with live participant cursors\n- Markdown and rich text editing modes\n- Mermaid diagrams in Markdown notes\n- Light and dark display that follows the Moss theme\n- Tags on notes, and a tag filter on the list\n- Comments on any span of text, with replies, resolution, @-mentions and assignment\n- Suggesting mode: edits become suggestions that anyone can accept or reject\n- Moss notifications when you are mentioned or assigned\n- Search across all notes, within a note and from Moss's search, jumping to each hit\n- Performant with thousands of notes\n- Import of Markdown files, from a zip, a folder or single files (a HackMD export, for example)\n- Export and import of all notes, with their tags and comments\n- Rich text image support\n- Adjustable Markdown editor width\n- Undo/redo and tab key support in rich text\n- Participant online/offline indicators\n- Built-in version control of documents",
      icon: "https://github.com/lightningrodlabs/notebooks/releases/download/v0.6.0/notebooks_logo.png",
      tags: ["markdown", "real-time editor"],
      versions: [
        {
          version: "0.9.0",
          url: "https://github.com/lightningrodlabs/notebooks/releases/download/v0.9.0/notebooks.webhapp",
          hashes: {
            happSha256:
              "e54b938fe0c5778770d6ee1e43b39c5ce20c5e981f12564bcba710f1ac9d9825",
            webhappSha256: "f8ff60f15de0fe65bea9623b4814ad4531a3ba085ac00fa9dbea26975db322a8",
            uiSha256: "f89184cec2bcb9d67770fab84f49008d452ad0e02f5409f3f0ae56377a4c7f04",
          },
          changelog: "Notebooks for thousands of notes, with tags and Markdown import. New network: 0.9.x agents cannot see notes from 0.8.x or earlier, so groups should upgrade together. To carry notes across, restore any archived notes you want to keep, then use Settings \u2192 Export in 0.8.x and Settings \u2192 Import in 0.9.x.\n\n- Scale: the list, search and notifications read a local index of the notes, so a group with thousands of notes opens quickly and searches all of them.\n- Tags: add tags to a note, filter the list by tag, and click a tag to see the notes that carry it. Tags travel with Export/Import.\n- Markdown import: pick a zip, a folder or single .md files. A title and tags in YAML front matter are used, and notes are created oldest first.\n- Settings: choose how a note opens (edit, both or view) and the type for a new note, turn Moss notifications on or off, and rebuild the note index. The list remembers its sort order.\n- A note shows its text at once while it connects, and the Markdown preview no longer misplaces task-list checkboxes.",
          releasedAt: 1796650952000,
        },
        {
          version: "0.9.1",
          url: "https://github.com/lightningrodlabs/notebooks/releases/download/v0.9.1/notebooks.webhapp",
          hashes: {
            happSha256:
              "e54b938fe0c5778770d6ee1e43b39c5ce20c5e981f12564bcba710f1ac9d9825",
            webhappSha256: "2b3f51ef8cbcb69e4721b4f027ae43f7b2468cc6ec3dad1d3116bb628f0881cb",
            uiSha256: "700115149d4098f54c28fcfd48e8fcf900b30f67469bc4d1a9ee7dc412c9abc2",
          },
          changelog: "Suggesting mode, as in Google Docs. People still on 0.9.0 see pending suggestions as ordinary text and each suggestion as an empty comment, so groups should update together.\n\n- Suggesting mode: switch a note from Editing to Suggesting and your edits become suggestions. Added text shows in green and deleted text in red struck through, each with a card in the margin where anyone can accept, reject or reply. It works in both editors; in rich text it covers text changes, not formatting.\n- Another person's selected text now shows in a light version of their color.\n- Undo and redo in the Markdown editor are fixed.\n- Comments made in the Markdown editor now highlight the right text in rich text. Comments made earlier in rich text shift one character to the left.",
          releasedAt: 1796759068000,
        },
        {
          version: "0.9.2",
          url: "https://github.com/lightningrodlabs/notebooks/releases/download/v0.9.2/notebooks.webhapp",
          hashes: {
            happSha256:
              "e54b938fe0c5778770d6ee1e43b39c5ce20c5e981f12564bcba710f1ac9d9825",
            webhappSha256: "12d15a5970fa143167388f1227f17ba1e2c5e2ceaba807b79fe51c0ff72af2fc",
            uiSha256: "ddfd50b78695aea96d334c83f6810cf3028c8ab4ac0c6e9fb4a8b7418f1791b0",
          },
          changelog: "Moss search finds the text of notes.\n\n- Moss search: a result shows the note and the lines where the text matched. Opening a match opens the note with that match selected. This needs a Moss with the new search (Weave API 0.7.0-rc.6); an earlier Moss also finds notes by their text but shows only the note's name.\n- Updated to the latest Weave API and syn.",
          releasedAt: 1796916487256,
        },
        {
          version: "0.9.3",
          url: "https://github.com/lightningrodlabs/notebooks/releases/download/v0.9.3/notebooks.webhapp",
          hashes: {
            happSha256:
              "e54b938fe0c5778770d6ee1e43b39c5ce20c5e981f12564bcba710f1ac9d9825",
            webhappSha256: "1d12abb20fdcc7c0d39cc4c8015791731f85d64b8d1da67328b762628f2ddc11",
            uiSha256: "7e53a28c26a95415f2d06ab7558965c886eb3f041818ada9528d43b34bca96b7",
          },
          changelog: "Moss search can sort notes by time.\n\n- Moss search: each result now says when the note last changed, so Moss can list it by time among the results of other Tools. This needs a Moss with Weave API 0.7.0-rc.7 or later.\n- Results from Notebooks are in order of time, with the most recently changed note first. Before, notes with a match in the title came first.\n- Updated to the latest Weave API.",
          releasedAt: 1797265880000,
        },
        {
          version: "0.9.4",
          url: "https://github.com/lightningrodlabs/notebooks/releases/download/v0.9.4/notebooks.webhapp",
          hashes: {
            happSha256:
              "e54b938fe0c5778770d6ee1e43b39c5ce20c5e981f12564bcba710f1ac9d9825",
            webhappSha256: "375a2bd64fd0c83be2a795c3a9390679abb291248eabf9bd028db0186bf8a1bf",
            uiSha256: "081cb6f5de30a5513d89880e9997eb1a4176cd6581817d30da082f0307184103",
          },
          changelog: "Notebooks follows the Moss theme and draws Mermaid diagrams.\n\n- Theme: light or dark, with the colors of your Moss theme.\n- Diagrams: a `mermaid` code block in a Markdown note shows as a diagram in the preview. The rich text editor and earlier versions show it as code.\n- Archived notes open from the list to read only, without joining the note's live session. Each has an Unarchive button.\n- The bar at the bottom is gone, so an open note has the full height. Create Note, About and Settings are at the top of the list.\n- Tables in the preview have borders and a shaded header.\n- Comments and suggestions made in the split view now go to the text you selected. Before, they could go to a different section.\n- Opening the first comment no longer scrolls its card out of view, and the rich text editor has one scroll bar.",
          releasedAt: 1797534464000,
        },
      ],
    },
    {
      id: "emergence",
      versionBranch: "0.6.x",
      title: "Emergence",
      subtitle: "Conference and event management",
      description: "## Overview\n\nEmergence is a peer-to-peer tool for organizing conferences, unconferences, and events. It coordinates sessions, spaces, and attendees while letting participants take collaborative notes in-session.\n\n## Features\n\n- Session creation and scheduling across time slots\n- Physical space and room management\n- Attendee sign-ups and interest tracking per session\n- Collaborative note-taking on each session\n- Steward role for event coordinators\n- Designed for distributed, in-person events",
      icon: "https://github.com/holochain-apps/emergence/releases/download/v0.5.0/emergence_icon.png",
      tags: ["conference", "events", "scheduling", "notes", "collaboration"],
      versions: [
        {
          version: "0.6.0",
          url: "https://github.com/holochain-apps/emergence/releases/download/v0.6.0/emergence.webhapp",
          hashes: {
            happSha256:
              "45d72b1f50afae97e950938c18dba8ec1d1f549da521754b80c081a6ea794c28",
            webhappSha256: "70d4994ca01a733fcd6e1225e908cb11cd09df119161266c5ce8e90cf95f0c37",
            uiSha256: "9082ddb50b6a51a5cb87a03ee7ab5a53e4007302df7b0d79331d887aaa77e942",
          },
          changelog: "First release of the Holochain 0.7 line, for Moss 0.16. New network: 0.6.x agents cannot see sessions, spaces or notes from any 0.5.x version, so groups should upgrade together. Use the Admin panel\u2019s Import/Export to carry event data across.",
          releasedAt: 1788809424000,
        },
      ],
    },
    {
      id: "emergence",
      versionBranch: "0.7.x",
      title: "Emergence",
      subtitle: "Conference and event management",
      description: "## Overview\n\nEmergence is a peer-to-peer tool for organizing conferences, unconferences, and events. It coordinates sessions, spaces, and attendees while letting participants take collaborative notes in-session.\n\n## Features\n\n- Session creation and scheduling across time slots\n- Physical space and room management\n- Attendee sign-ups and interest tracking per session\n- Collaborative note-taking on each session\n- Steward role for event coordinators\n- Designed for distributed, in-person events",
      icon: "https://github.com/holochain-apps/emergence/releases/download/v0.5.0/emergence_icon.png",
      tags: ["conference", "events", "scheduling", "notes", "collaboration"],
      versions: [
        {
          version: "0.7.0",
          url: "https://github.com/holochain-apps/emergence/releases/download/v0.7.0/emergence.webhapp",
          hashes: {
            happSha256:
              "d058cc33b6375e4f4b3ff313cf5149d5d09667c0a3380f9f3af9af6b2913e485",
            webhappSha256: "2def6e3ae3ea8b964ca22f723278dc4bdd5f77734ccd2fb87374076e36ccf8a6",
            uiSha256: "a8f88626b7395b2c701fe28e1873307a53c9afc80946f26099899369b5c3947e",
          },
          changelog: "Emergence on Holochain 0.7.1, for Moss 0.16.0-rc.1 and later. New network: 0.7.x agents cannot see data from 0.6.x or earlier, so groups should upgrade together. Use the Admin pane\u2019s Export on the 0.6.x install and its Import on 0.7.x to carry contents across. Import re-authors everything as the importing agent.",
          releasedAt: 1792242621000,
        },
      ],
    },
    {
      id: "kando",
      versionBranch: "0.18.x",
      title: "KanDo",
      subtitle: "Real-time KanBan boards",
      description: "## Overview\n\nKanDo is a real-time collaborative KanBan board for lightweight project tracking. Everyone in the group sees and edits the same board live, with rich card details for organizing work.\n\n## Features\n\n- Real-time multi-user board editing\n- Cards with comments, labels, categories, and checklists\n- Markdown support in card descriptions and comments\n- Filter cards by assigned member\n- Archived column toggle\n- Add checklist items directly from the new-card dialog\n- Unified profiles across Weave groups\n- Android-compatible build",
      icon: "https://theweave.social/images/kando_icon.png",
      tags: ["kanban", "project management"],
      versions: [
        {
          version: "0.18.0",
          url: "https://github.com/holochain-apps/kando/releases/download/v0.18.0/kando.webhapp",
          hashes: {
            happSha256:
              "f29edf473aed3d4f659f135bf95735c99c6e7b3484730400cc64e97fe2a5199a",
            webhappSha256: "81661ef9582eba015e2cbb7f96953ff73786fe9dfec4b6e450abcafa3cce12d2",
            uiSha256: "a47112ef4a195f83622d001937ebd0c8f973eb3496d71fbacf0168f084844b9c",
          },
          changelog: "First release of the Holochain 0.7 line, for Moss 0.16. New network: 0.18.x agents cannot see boards from any 0.17.x version, so groups should upgrade together. Use Settings \u2192 Export All Boards / Import Boards to carry boards across.",
          releasedAt: 1788812120000,
        },
      ],
    },
    {
      id: "kando",
      versionBranch: "0.19.x",
      title: "KanDo",
      subtitle: "Real-time KanBan boards",
      description: "## Overview\n\nKanDo is a real-time collaborative KanBan board for lightweight project tracking. Everyone in the group sees and edits the same board live, with rich card details for organizing work.\n\n## Features\n\n- Real-time multi-user board editing\n- My focus: your Active and Next cards from every group in one list, to choose what to work on\n- Column statuses: Backlog, Next, Active and Done\n- Notification presets, from only what needs you to everything\n- Follows the Moss theme, light and dark\n- Cards with comments, labels, categories, and checklists\n- Markdown support in card descriptions and comments\n- Filter cards by assigned member\n- Archived column toggle\n- Add checklist items directly from the new-card dialog\n- Unified profiles across Weave groups\n- Android-compatible build",
      icon: "https://theweave.social/images/kando_icon.png",
      tags: ["kanban", "project management"],
      versions: [
        {
          version: "0.19.0",
          url: "https://github.com/holochain-apps/kando/releases/download/v0.19.0/kando.webhapp",
          hashes: {
            happSha256:
              "f35797b1f5e5e3f37bcb90e338af57a52ffec41e3f5e79830f67a3c84b0491d6",
            webhappSha256: "6ecbe59f045bea7bd9d0ccca9bcc64d170d98d76200a1a398655761c27c06280",
            uiSha256: "4cece16a53ea0d9e205d53f0166b14c25acf3edd65cb27bfb43e8763202bb267",
          },
          changelog: "KanDo on Holochain 0.7.1, for Moss 0.16.0-rc.1 and later. New network: 0.19.x agents cannot see boards from 0.18.x or earlier, so groups should upgrade together. Use Settings \u2192 Export All Boards / Import Boards to carry boards across.",
          releasedAt: 1792178475000,
        },
        {
          version: "0.19.1",
          url: "https://github.com/holochain-apps/kando/releases/download/v0.19.1/kando.webhapp",
          hashes: {
            happSha256:
              "f35797b1f5e5e3f37bcb90e338af57a52ffec41e3f5e79830f67a3c84b0491d6",
            webhappSha256: "9a4684d7b4c9c9393d311afc4191a4a09ea5ae68004fd6f6def37ea85bf8a8df",
            uiSha256: "b1d8d4f5d4330e755e0a6868e650269dd98e9da88c209a4d288e8b83e746bfcd",
          },
          changelog: "- Assigning someone to a card now notifies them by default. Earlier versions left this notification off unless it was turned on in Settings.",
          releasedAt: 1796769752000,
        },
        {
          version: "0.19.2",
          url: "https://github.com/holochain-apps/kando/releases/download/v0.19.2/kando.webhapp",
          hashes: {
            happSha256:
              "f35797b1f5e5e3f37bcb90e338af57a52ffec41e3f5e79830f67a3c84b0491d6",
            webhappSha256: "741dc2e1785a381c7203cee00fe90917d52dcc0e792b7fcba049378f90207e69",
            uiSha256: "5a9d1db8271c470a52135af8d3feb73a0ffdb36c4282bb597f73a392d2b4a851",
          },
          changelog: "- Moss search finds board, card and column names and text in card descriptions, comments and checklists, and shows each match in context.\n- A board open in two windows, for example a Moss tab and an embedded view, stays in sync.",
          releasedAt: 1796927954433,
        },
        {
          version: "0.19.3",
          url: "https://github.com/holochain-apps/kando/releases/download/v0.19.3/kando.webhapp",
          hashes: {
            happSha256:
              "f35797b1f5e5e3f37bcb90e338af57a52ffec41e3f5e79830f67a3c84b0491d6",
            webhappSha256: "1e2a8e4b78e46568fc8787211cad71d817267fe42a2b00228d6eaae35589eea4",
            uiSha256: "500deda37ad48cec5819ec7cbfbd04db6d8e190dcee1e700f8e9e546821f6013",
          },
          changelog: "- KanDo now tells Moss search when each board, card and column last changed, so Moss can list the most recent results first.",
          releasedAt: 1797265943000,
        },
        {
          version: "0.19.4",
          url: "https://github.com/holochain-apps/kando/releases/download/v0.19.4/kando.webhapp",
          hashes: {
            happSha256:
              "f35797b1f5e5e3f37bcb90e338af57a52ffec41e3f5e79830f67a3c84b0491d6",
            webhappSha256: "8223f83d2be34d366f18197cd6cef352474bf695f54936e18f23e0acd33146c2",
            uiSha256: "55f0e5214b179f311f1d697c4eca48aead4ce6ce6562c5c117874e6ba2eac7c4",
          },
          changelog: "- My focus, a new cross-group view, lists the cards assigned to you, or made by you and assigned to no one, from the Active and Next columns of every group. Filter it by group and board, and Moss marks the groups it shows.\n- Each column has a status: Backlog, Next, Active or Done. New columns get one from their position, and Edit Board changes it.\n- Quieter notifications. Choose a preset (Only what needs me, My cards, Everything or Off) or set custom levels per event, for your cards and for other cards. Only a move into an Active column alerts by default. Mute a board, or limit it to your cards, from its menu.\n- KanDo follows the Moss theme, light and dark.\n- The footer buttons are now in the header.\n- Attachments and the pocket button use the Moss asset strip and pocket elements.",
          releasedAt: 1798254418000,
        },
      ],
    },
    {
      id: "talking-stickies",
      versionBranch: "0.16.x",
      title: "TalkingStickies",
      subtitle: "Real-time stickies boards",
      description: "## Overview\n\nTalkingStickies is a real-time collaborative stickies board for ideation, retros, brainstorming, and shared note-taking. Drop stickies, organize them into groups, and watch collaborators move them around live.\n\n## Features\n\n- Real-time multi-user sticky boards\n- Multiple boards per group\n- Color-coded stickies and grouping\n- Live participant indicators\n- Lightweight, fast collaboration powered by Syn\n- Peer-to-peer, no central server",
      icon: "https://github.com/holochain-apps/talking-stickies/releases/download/v0.12.0-rc.0/talking-stickies_icon.png",
      tags: ["notes", "stickies", "ideation", "boards"],
      versions: [
        {
          version: "0.16.0",
          url: "https://github.com/holochain-apps/talking-stickies/releases/download/v0.16.0/talking-stickies.webhapp",
          hashes: {
            happSha256:
              "54b29d444ac5dbccd810c0680fe00db89c98757e09d0a639aeaa0bcd67c8f00a",
            webhappSha256: "1dcfd725ffd5637ec0757d6d761a8f540bc718c8eea9893ed1ee79cd3cbdd201",
            uiSha256: "cb8f7d2d3ab59c64eb3901db29b3858333c96d0a69419c96e0302336410b0ed7",
          },
          changelog: "First release of the Holochain 0.7 line, for Moss 0.16. New network: 0.16.x agents cannot see boards or stickies from any 0.15.x version, so groups should upgrade together. Use the board menu’s Export and the About dialog’s Import to carry boards across.\n\n- Fixes Moss search, which failed on every query on the 0.15.x line.",
          releasedAt: 1788812986000,
        },
      ],
    },
    {
      id: "talking-stickies",
      versionBranch: "0.17.x",
      title: "TalkingStickies",
      subtitle: "Real-time stickies boards",
      description: "## Overview\n\nTalkingStickies is a real-time collaborative stickies board for ideation, retros, brainstorming, and shared note-taking. Drop stickies, organize them into groups, and watch collaborators move them around live.\n\n## Features\n\n- Real-time multi-user sticky boards\n- Multiple boards per group\n- Color-coded stickies and grouping\n- Live participant indicators\n- Lightweight, fast collaboration powered by Syn\n- Peer-to-peer, no central server",
      icon: "https://github.com/holochain-apps/talking-stickies/releases/download/v0.12.0-rc.0/talking-stickies_icon.png",
      tags: ["notes", "stickies", "ideation", "boards"],
      versions: [
        {
          version: "0.17.0",
          url: "https://github.com/holochain-apps/talking-stickies/releases/download/v0.17.0/talking-stickies.webhapp",
          hashes: {
            happSha256:
              "3aa4e7a3cbc8ffc2ca2cac436fe6f168e283632295354cc3a3689fddaa9ab529",
            webhappSha256: "eb24aad117b8b354b8254f9d7740eca7db694fb8cf7873ceaa20ad60ec90aa7d",
            uiSha256: "329978d269b1e5d172173463ddbe6081538418c9c39cd7bbdc60c8635d6da871",
          },
          changelog: "TalkingStickies on Holochain 0.7.1, for Moss 0.16.0-rc.1 and later. New network: 0.17.x agents cannot see boards or stickies from 0.16.x or earlier, so groups should upgrade together. Use the board menu\u2019s Export and the About dialog\u2019s Import to carry boards across.",
          releasedAt: 1792178178000,
        },
        {
          version: "0.17.1",
          url: "https://github.com/holochain-apps/talking-stickies/releases/download/v0.17.1/talking-stickies.webhapp",
          hashes: {
            happSha256:
              "3aa4e7a3cbc8ffc2ca2cac436fe6f168e283632295354cc3a3689fddaa9ab529",
            webhappSha256: "6c3a64a6a4b603413a34e402b43bdcd04b6e5172e1b028e85e7289d41055701c",
            uiSha256: "6bc8ae8d66fe1a5c1dfb72268031e058d730f76e749d533b643d5c0f2b5f3e9e",
          },
          changelog: "- Moss search finds board names, board descriptions, sticky groups and stickies, with the most recently changed results first.\n- Links on boards and stickies use the Moss asset strip: add, open and remove assets in place, with undo. Sticky faces show asset chips in place of full previews.\n- The add-to-pocket button uses the standard Moss icon.\n- The toolbar logo button opens the About dialog. The bug report button is now in that dialog.\n- No extra page scroll bar when a board is open.",
          releasedAt: 1798292214000,
        },
      ],
    },
    {
      id: "gamez",
      versionBranch: "0.10.x",
      title: "Gamez",
      subtitle: "Customizable tabletop games",
      description: "## Overview\n\nGamez is a flexible platform for designing and playing customizable tabletop games with friends. Build your own boards, pieces, and rules \u2014 or play games other people have made.\n\n## Features\n\n- Author custom board games with configurable boards and pieces\n- Real-time multi-player game state\n- Reusable game templates\n- Asset and element support for rich game pieces\n- Peer-to-peer play with no central server",
      icon: "https://github.com/holochain-apps/gamez/releases/download/v0.9.2/icon.png",
      tags: ["games", "entertainment", "tabletop"],
      versions: [
        {
          version: "0.10.0",
          url: "https://github.com/holochain-apps/gamez/releases/download/v0.10.0/gamez.webhapp",
          hashes: {
            happSha256:
              "5fdbe24f794e54b866814997d0ea8bd5aec63f20dbdc22fa5b85fe2dfd7e346a",
            webhappSha256: "30208d4a392bc5469596ff0748d3234c83c90f23c70446b5f3050a81309e4af2",
            uiSha256: "ea9a878a33d8762050d809dae7f479b3137d1ad19b373ee5930bc4d5b41872c2",
          },
          changelog: "First release of the Holochain 0.7 line, for Moss 0.16. New network: 0.10.x agents cannot see game spaces from any 0.9.x version, so groups should upgrade together. Use the Export command in a game’s ⋯ menu on the old install and Import at the top right of the Library panel on the new one to carry a game space across.\n\n- Board-definition validation is enforced for the first time. It was silently inactive on 0.9.x.",
          releasedAt: 1788882247000,
        },
      ],
    },
    {
      id: "gamez",
      versionBranch: "0.11.x",
      title: "Gamez",
      subtitle: "Customizable tabletop games",
      description: "## Overview\n\nGamez is a flexible platform for designing and playing customizable tabletop games with friends. Build your own boards, pieces, and rules \u2014 or play games other people have made.\n\n## Features\n\n- Author custom board games with configurable boards and pieces\n- Real-time multi-player game state\n- Reusable game templates\n- Asset and element support for rich game pieces\n- Peer-to-peer play with no central server",
      icon: "https://github.com/holochain-apps/gamez/releases/download/v0.9.2/icon.png",
      tags: ["games", "entertainment", "tabletop"],
      versions: [
        {
          version: "0.11.0",
          url: "https://github.com/holochain-apps/gamez/releases/download/v0.11.0/gamez.webhapp",
          hashes: {
            happSha256:
              "a8492b6d8fe9b7de8b6b86a9a15aa72b3fe698d9f35ac720183e88670c9fb0ce",
            webhappSha256: "ad3b3d64e7fb390a202214596cc195719c8e986b684dbcc9383bd8bd8e0f10c0",
            uiSha256: "808133821657ac3d442ff0bd9a79110400a65655f67fbae4e35e7ef083c4f367",
          },
          changelog: "Gamez on Holochain 0.7.1, for Moss 0.16.0-rc.1 and later. New network: 0.11.x agents cannot see game spaces from 0.10.x or earlier, so groups should upgrade together. Use the Export command in a game\u2019s \u22ef menu on the old install and Import at the top right of the Library panel on the new one to carry a game space across.",
          releasedAt: 1792181451000,
        },
      ],
    },
    {
      id: "whosin",
      versionBranch: "0.3.x",
      title: "Who's In?",
      subtitle: "Scheduling events and tracking agreements",
      description: "## Overview\n\nWho's In? is a distributed tool for event planning, task management, and tracking group commitments. It helps groups coordinate who's doing what, by when \u2014 without a central scheduler.\n\n## Features\n\n- Event scheduling with attendee sign-ups\n- Task assignments and tracking\n- Agreement and commitment tracking\n- Calendar-style coordination\n- Weave Asset integration for shared event objects\n- Peer-to-peer coordination across the group",
      icon: "https://github.com/lightningrodlabs/whos-in/blob/0.1.2/we_dev/whosin.png?raw=true",
      tags: ["collaboration", "scheduling", "calendar", "events", "task management", "governance", "collective action"],
      versions: [
        {
          version: "0.3.0",
          url: "https://github.com/lightningrodlabs/whos-in/releases/download/v0.3.0/whosin.webhapp",
          hashes: {
            happSha256:
              "ae5481b224e24c90cc478543604031a09d0b85ac0ee3b948a88d450dc1cce445",
            webhappSha256: "e76a07ecbef4b1cd8765b9b4092597abed71e45af4a24ed2a36d38d265ea857e",
            uiSha256: "09324cac30c9c673144e017570fca171287a180e91f45bde80a09c1f2f8ab0c5",
          },
          changelog: "First release of the Holochain 0.7 line, for Moss 0.16. New network: 0.3.x agents cannot see coordinations from any 0.2.x version, so groups should upgrade together.\n\n- Fixes a startup error that could leave you without a starter availability record.\n- The cross-group view is now a read-only merged calendar of your own coordinations across groups.",
          releasedAt: 1788895155000,
        },
      ],
    },
    {
      id: "whosin",
      versionBranch: "0.4.x",
      title: "Who's In?",
      subtitle: "Scheduling events and tracking agreements",
      description: "## Overview\n\nWho's In? is a distributed tool for event planning, task management, and tracking group commitments. It helps groups coordinate who's doing what, by when \u2014 without a central scheduler.\n\n## Features\n\n- Event scheduling with attendee sign-ups\n- Task assignments and tracking\n- Agreement and commitment tracking\n- Calendar-style coordination\n- Weave Asset integration for shared event objects\n- Peer-to-peer coordination across the group",
      icon: "https://github.com/lightningrodlabs/whos-in/blob/0.1.2/we_dev/whosin.png?raw=true",
      tags: ["collaboration", "scheduling", "calendar", "events", "task management", "governance", "collective action"],
      versions: [
        {
          version: "0.4.0",
          url: "https://github.com/lightningrodlabs/whos-in/releases/download/v0.4.0/whosin.webhapp",
          hashes: {
            happSha256:
              "e195943c41cb415412c49cdf64168f7880dfeb38d8b0a8974428acb87daceb18",
            webhappSha256: "c7482934f8794a2b012efeeec33e46a7a87312a525b5ac0b07a45d13eca298b6",
            uiSha256: "0acd4fa6d269afe9b95f97a7ded04dbf67cbd0f5af4883b9ea5ca205ceac52f0",
          },
          changelog: "Who's In on Holochain 0.7.1, for Moss 0.16.0-rc.1 and later. New network: 0.4.x agents cannot see coordinations from 0.3.x or earlier, so groups should upgrade together. There is no export/import, so coordinations do not carry across.",
          releasedAt: 1792187220000,
        },
      ],
    },
    {
      id: "spreadsheets",
      versionBranch: "0.3.x",
      title: "Spreadsheets",
      subtitle: "Real-time collaborative spreadsheets",
      description: "## Overview\n\nSpreadsheets is a real-time collaborative spreadsheet tool. Edit cells together with live updates from other participants \u2014 no central server required.\n\n## Features\n\n- Real-time multi-user spreadsheet editing\n- Live cell-level synchronization\n- CSV import\n- Responsive UI suitable for shared sessions\n- Peer-to-peer collaboration powered by Syn",
      icon: "https://github.com/lightningrodlabs/sweet/blob/spreadsheets-only/weave/xylem.png?raw=true",
      tags: ["spreadsheet", "collaboration", "real-time"],
      versions: [
        {
          version: "0.3.0",
          url: "https://github.com/lightningrodlabs/sweet/releases/download/v0.3.0/calcy.webhapp",
          hashes: {
            happSha256:
              "95d8d4fe8c5457a436e825da8ca8a565df8f24f870b147e2c6043a44ee981e22",
            webhappSha256: "1fca718d91b72c8a4ff822976069ac97bbe052483f5e35d913c312ff065c5151",
            uiSha256: "5a4ea8c3c7f5ffb264db8ff7f37756403a9713c7a81e0d9cfa056ad30b440dcd",
          },
          changelog: "First release of the Holochain 0.7 line, for Moss 0.16. New network: 0.3.x agents cannot see boards from any 0.2.x version, so groups should upgrade together. Use a board’s ⋯ menu → Export, or the About dialog’s Export All Documents, then Import Boards on the 0.3.x side.\n\n- The Univer spreadsheet engine is upgraded.\n- Fixes Moss search and the board export dialog.",
          releasedAt: 1788899432000,
        },
      ],
    },
    {
      id: "spreadsheets",
      versionBranch: "0.4.x",
      title: "Spreadsheets",
      subtitle: "Real-time collaborative spreadsheets",
      description: "## Overview\n\nSpreadsheets is a real-time collaborative spreadsheet tool. Edit cells together with live updates from other participants \u2014 no central server required.\n\n## Features\n\n- Real-time multi-user spreadsheet editing\n- Live cell-level synchronization\n- CSV import\n- Responsive UI suitable for shared sessions\n- Peer-to-peer collaboration powered by Syn",
      icon: "https://github.com/lightningrodlabs/sweet/blob/spreadsheets-only/weave/xylem.png?raw=true",
      tags: ["spreadsheet", "collaboration", "real-time"],
      versions: [
        {
          version: "0.4.0",
          url: "https://github.com/lightningrodlabs/sweet/releases/download/v0.4.0/calcy.webhapp",
          hashes: {
            happSha256:
              "8b01c8666d8cfe64c27706e38add078ad9a16d1b80f86d496c3b9c06a866e430",
            webhappSha256: "cb57147c406e131342326c1f2d61bf6029d37747dd6c7ba9783cefc8c62ecf09",
            uiSha256: "7bbf566599a128b22caa5700252c099228827b03409a4c26cbfa48d2da1243c4",
          },
          changelog: "Spreadsheets on Holochain 0.7.1, for Moss 0.16.0-rc.1 and later. New network: 0.4.x agents cannot see boards from 0.3.x or earlier, so groups should upgrade together. Use a board\u2019s \u22ef menu \u2192 Export, or the About dialog\u2019s Export All Documents, then Import Boards on the 0.4.x side.",
          releasedAt: 1792179800000,
        },
      ],
    },
    {
      id: "converge",
      versionBranch: "0.4.x",
      title: "Converge",
      subtitle: "A group decision-making tool",
      description: "## Overview\n\nConverge is a group decision-making tool inspired by Convergent Facilitation (from *The Highest Common Denominator* by Miki Kashtan). Instead of debating whole proposals, groups surface and align on the underlying criteria a good solution must meet \u2014 making it easier to reach decisions everyone can live with.\n\n## Features\n\n- Criteria-first deliberations\n- Proposal scoring against shared criteria\n- Background updating for live deliberations\n- Embeddable deliberation views\n- Designed for NVC, DCAN, and governance contexts\n- Peer-to-peer collaboration",
      icon: "https://github.com/lightningrodlabs/converge/blob/main/weave/converge.png?raw=true",
      tags: ["collaboration", "problem-solving", "brainstorming", "convergent facilitation", "nvc", "dcan", "governance", "decision making"],
      versions: [
        {
          version: "0.4.0",
          url: "https://github.com/lightningrodlabs/converge/releases/download/v0.4.0/converge.webhapp",
          hashes: {
            happSha256:
              "e3af9d78f6d8d29b2b8da40e0f6fe996fc28b7b1c868fa44f0ed317f2dadf7a7",
            webhappSha256: "7ecbad1f46ae6f9f4fb95a5bc3890d457c03ddd773fd86f33b48691354db2c26",
            uiSha256: "cb851db7d57cd1bed3323dbc0e2fb1123ada4ec7c0151d601a6c3d0e0942e284",
          },
          changelog: "First release of the Holochain 0.7 line, for Moss 0.16. New network: 0.4.x agents cannot see deliberations from any 0.3.x version, so groups should upgrade together.\n\n- Editing and deleting now work. The integrity zome previously rejected every entry update and delete, so the edit and delete buttons failed with a validation error.",
          releasedAt: 1788900389000,
        },
      ],
    },
    {
      id: "converge",
      versionBranch: "0.5.x",
      title: "Converge",
      subtitle: "A group decision-making tool",
      description: "## Overview\n\nConverge is a group decision-making tool inspired by Convergent Facilitation (from *The Highest Common Denominator* by Miki Kashtan). Instead of debating whole proposals, groups surface and align on the underlying criteria a good solution must meet \u2014 making it easier to reach decisions everyone can live with.\n\n## Features\n\n- Criteria-first deliberations\n- Proposal scoring against shared criteria\n- Background updating for live deliberations\n- Embeddable deliberation views\n- Designed for NVC, DCAN, and governance contexts\n- Peer-to-peer collaboration",
      icon: "https://github.com/lightningrodlabs/converge/blob/main/weave/converge.png?raw=true",
      tags: ["collaboration", "problem-solving", "brainstorming", "convergent facilitation", "nvc", "dcan", "governance", "decision making"],
      versions: [
        {
          version: "0.5.0",
          url: "https://github.com/lightningrodlabs/converge/releases/download/v0.5.0/converge.webhapp",
          hashes: {
            happSha256:
              "a9415ae769bd2e544ba9b8256e6a0296e7c010041b7157a92493e7b79dec7d7a",
            webhappSha256: "5b9ab73c242c9489ed4b75ec060d2ba31701e44bf38fcbc41713297084fa2801",
            uiSha256: "b0a9e38f9a702a4bf375b45e887478e80a589f3250de1579f21d3d0e47bcdccf",
          },
          changelog: "Converge on Holochain 0.7.1, for Moss 0.16.0-rc.1 and later. New network: 0.5.x agents cannot see deliberations from 0.4.x or earlier, so groups should upgrade together. There is no export/import, so deliberations do not carry across.",
          releasedAt: 1792183706000,
        },
      ],
    },
    {
      id: "datatub",
      versionBranch: "0.11.x",
      title: "DataTub",
      subtitle: "Airtable-like data management",
      description: "## Overview\n\nDataTub is an Airtable-style data management tool for collaborative tables. Build structured datasets with typed columns and arrange records in different views suitable for your team\u0027s workflow.\n\n## Features\n\n- Custom tables with typed columns\n- Multiple view types and custom displays\n- Real-time collaborative editing\n- Template gallery for common use cases\n- Major UI for arranging and filtering records\n- Peer-to-peer storage with no central database",
      icon: "https://github.com/lightningrodlabs/tables/blob/main-0.6/weave/datatub2.png?raw=true",
      tags: ["data", "management", "collaboration"],
      versions: [
        {
          version: "0.11.0",
          url: "https://github.com/lightningrodlabs/tables/releases/download/v0.11.0/tables.webhapp",
          hashes: {
            happSha256:
              "8c4e9a5d29eb3f59cd0a93a8f40c7a64fafe61a56a505eae623c9a99027e6840",
            webhappSha256: "b56d11256ab4153b815e347aa4e9afc40ded765b714385cbebbe4e1b56507322",
            uiSha256: "82bcbf49fcd47c42ad122b934ff6a9fd502355cb9b9c49a60e6817ca5438a5a9",
          },
          changelog: "First release of the Holochain 0.7 line, for Moss 0.16. New network: 0.11.x agents cannot see tables from any 0.10.x version, so groups should upgrade together. Use a board\u2019s \u22ef menu \u2192 Export, and Import on the 0.11.x side, to carry data across.",
          releasedAt: 1788904771000,
        },
      ],
    },
    {
      id: "datatub",
      versionBranch: "0.12.x",
      title: "DataTub",
      subtitle: "Airtable-like data management",
      description: "## Overview\n\nDataTub is an Airtable-style data management tool for collaborative tables. Build structured datasets with typed columns and arrange records in different views suitable for your team\u0027s workflow.\n\n## Features\n\n- Custom tables with typed columns\n- Multiple view types and custom displays\n- Real-time collaborative editing\n- Template gallery for common use cases\n- Major UI for arranging and filtering records\n- Peer-to-peer storage with no central database",
      icon: "https://github.com/lightningrodlabs/tables/blob/main-0.6/weave/datatub2.png?raw=true",
      tags: ["data", "management", "collaboration"],
      versions: [
        {
          version: "0.12.0",
          url: "https://github.com/lightningrodlabs/tables/releases/download/v0.12.0/tables.webhapp",
          hashes: {
            happSha256:
              "d9851c6cd15dcb20352db180ad6e2fccd492a3a92b0133d64939b4effbc8fd7d",
            webhappSha256: "ac17a7ca9a9b0e53fb98578fe56741ace0f4a09e9ef67aae9be95f8c5bc68dad",
            uiSha256: "b946277ba4e6c566afc0a22a92ef04cd9efec26fea395b7b76c9376e64e85dbf",
          },
          changelog: "DataTub on Holochain 0.7.1, for Moss 0.16.0-rc.1 and later. New network: 0.12.x agents cannot see tables from 0.11.x or earlier, so groups should upgrade together. Use a board\u2019s \u22ef menu \u2192 Export on 0.11.x, and the About dialog\u2019s Import from json on 0.12.x, to carry data across.",
          releasedAt: 1792180006000,
        },
      ],
    },
    {
      id: "glass-bead-game",
      versionBranch: "0.4.x",
      title: "Glass Bead Game",
      subtitle: "A turn-based game of co-creation which, like brainstorming, facilitates the generation of creative ideas.",
      description: "## Overview\n\nThe Glass Bead Game is a turn-based game of co-creation that, like brainstorming, facilitates the generation of creative ideas. It focuses on making space for every player to contribute and encourages deep listening for collaborative meaning-making \u2014 and it's really fun.\n\nThis incarnation of the Glass Bead Game was originally developed by James and Gnoman for [weco.io](https://www.weco.io/s/all/about).\n\n## Features\n\n- Turn-based co-creative gameplay\n- Round structure that ensures every player contributes\n- Topic-driven creative play\n- Lightweight, low-stakes ideation tool\n- Designed to support deep listening and meaning-making\n- Multiplayer over Holochain \u2014 no host or central server",
      icon: "https://github.com/lightningrodlabs/glass-bead-game/releases/download/v0.3.0/game.png",
      tags: ["games"],
      versions: [
        {
          version: "0.4.0",
          url: "https://github.com/lightningrodlabs/glass-bead-game/releases/download/v0.4.0/glassbeadgame.webhapp",
          hashes: {
            happSha256:
              "45999d1a812c7de718f49a974fe667ca1d8ca1d8599cc4e468b0fdc85faeac68",
            webhappSha256: "33086a5b7a48ce71970b40047646a97c1251e1665918df3a60d31e5dbe0224a9",
            uiSha256: "d0eb769a34d822f22d4fff73355aeb13edabe4a72e0ca58625822b4bdaf7f0af",
          },
          changelog: "First release of the Holochain 0.7 line, for Moss 0.16. New network: 0.4.x agents cannot see games from any 0.3.x version, so groups should upgrade together.",
          releasedAt: 1788905178000,
        },
      ],
    },
    {
      id: "glass-bead-game",
      versionBranch: "0.5.x",
      title: "Glass Bead Game",
      subtitle: "A turn-based game of co-creation which, like brainstorming, facilitates the generation of creative ideas.",
      description: "## Overview\n\nThe Glass Bead Game is a turn-based game of co-creation that, like brainstorming, facilitates the generation of creative ideas. It focuses on making space for every player to contribute and encourages deep listening for collaborative meaning-making \u2014 and it's really fun.\n\nThis incarnation of the Glass Bead Game was originally developed by James and Gnoman for [weco.io](https://www.weco.io/s/all/about).\n\n## Features\n\n- Turn-based co-creative gameplay\n- Round structure that ensures every player contributes\n- Topic-driven creative play\n- Lightweight, low-stakes ideation tool\n- Designed to support deep listening and meaning-making\n- Multiplayer over Holochain \u2014 no host or central server",
      icon: "https://github.com/lightningrodlabs/glass-bead-game/releases/download/v0.3.0/game.png",
      tags: ["games"],
      versions: [
        {
          version: "0.5.0",
          url: "https://github.com/lightningrodlabs/glass-bead-game/releases/download/v0.5.0/glassbeadgame.webhapp",
          hashes: {
            happSha256:
              "99dcc62d252ae8e8b30fe6c7b2a3f74b4daef3b7ad8a9a9fa363a25761573fc8",
            webhappSha256: "3fa15cf4d6b0686d31c8cdefe5c6300d1b30d81207dbe4a3e73f40ef050d9198",
            uiSha256: "863d546e49bf6a6d02097a161be75866d2236c269e3da4b494a0d3747cf07616",
          },
          changelog: "Glass Bead Game on Holochain 0.7.1, for Moss 0.16.0-rc.1 and later. New network: 0.5.x agents cannot see games from 0.4.x or earlier, so groups should upgrade together. There is no export/import, so games do not carry across.",
          releasedAt: 1792183927000,
        },
      ],
    },
    {
      id: "files",
      versionBranch: "1.7.x",
      title: "Files",
      subtitle: "File sharing & sending",
      description: "## Overview\n\nFiles lets group members share documents privately or publicly. It supports both one-to-one transfers and DHT-backed public shares, with full visibility into delivery state.\n\n## Features\n\n- Share files publicly with the whole group via the DHT\n- Send files privately to specific members\n- Accept or decline incoming transfers\n- Personal tags on any file, group tags when sharing\n- Sortable file list with a single actions menu per file\n- Activity timeline of file history, distributions, and deliveries\n- Real-time notifications for new shares, completed transfers, and uploads\n- Source-chain storage usage tracking\n- Scan for incomplete parcels and re-upload missing files",
      icon: "https://github.com/lightningrodlabs/files/releases/download/we-applet-rc/icon.png",
      tags: ["file", "storage"],
      versions: [
        {
          version: "1.7.0",
          url: "https://github.com/lightningrodlabs/files/releases/download/v1.7.0/files-we_applet.webhapp",
          hashes: {
            happSha256:
              "39a19e21a77cb86d0d3d7b1af1f6e49ae84a1c1969e9a5f7c856f817ec959634",
            webhappSha256: "b4f5efa5e1807b64255b7b6e6a9bc501d90dc38bbc61c3819722544d7e58ceac",
            uiSha256: "0294de99fd8a00af46571b91b0c9d312e31c41ac3f65cfbbf0bd3a464f3e701a",
          },
          changelog: "First release of the Holochain 0.7 line, for Moss 0.16. New network: 1.7.x agents cannot see files shared from any 1.4.x version, so groups should upgrade together. Files do not carry across, so share again anything the group still needs.\n\n- Group and personal tags are in one column, and a personal tag can go on any file, including one shared by someone else.\n- The file list is sortable.\n- Every file action is behind one menu.\n- Unshare is renamed to Archive.",
          releasedAt: 1788976457688,
        },
      ],
    },
    {
      id: "files",
      versionBranch: "1.8.x",
      title: "Files",
      subtitle: "File sharing & sending",
      description: "## Overview\n\nFiles lets group members share documents privately or publicly. It supports both one-to-one transfers and DHT-backed public shares, with full visibility into delivery state.\n\n## Features\n\n- Share files publicly with the whole group via the DHT\n- Send files privately to specific members\n- Accept or decline incoming transfers\n- Personal tags on any file, group tags when sharing\n- Sortable file list with a single actions menu per file\n- Activity timeline of file history, distributions, and deliveries\n- Real-time notifications for new shares, completed transfers, and uploads\n- Source-chain storage usage tracking\n- Scan for incomplete parcels and re-upload missing files",
      icon: "https://github.com/lightningrodlabs/files/releases/download/we-applet-rc/icon.png",
      tags: ["file", "storage"],
      versions: [
        {
          version: "1.8.0",
          url: "https://github.com/lightningrodlabs/files/releases/download/v1.8.0/files-we_applet.webhapp",
          hashes: {
            happSha256:
              "c8c59ee5f86073fb50e2b1cde2331d2bf266a0889c422fd416b0ee76860d9e70",
            webhappSha256: "684755dedc05158168b9e26dfcba4dd56a53b2719ef0c3beec74809db5db17a0",
            uiSha256: "5b89ba866fc2f5a2d34e52db4f70444b701d562d0a2e62365eb73fc675a93fde",
          },
          changelog: "Files on Holochain 0.7.1, for Moss 0.16.0-rc.1 and later. New network: 1.8.x agents cannot see files from 1.7.x or earlier, so groups should upgrade together. There is no export/import, so files have to be shared again.",
          releasedAt: 1792244070000,
        },
      ],
    },
    {
      id: "vines",
      versionBranch: "1.29.x",
      title: "Vines",
      subtitle: "Group conversations and DMs",
      description: "## Overview\n\nVines is a flexible, channel-based chat and direct-messaging tool for groups. It offers a familiar Discord/Slack-style conversation experience reimagined for peer-to-peer use, with rich asset-aware messaging.\n\n## Features\n\n- Group channels and direct messages\n- Threaded replies and emoji reactions\n- File uploads and Weave Asset attachments\n- Discord import for migrating existing conversations\n- Channel moderation and deletion by moderators\n- Multi-language localizations (de, es, it, ja, nl, pt, tr)\n- Peer online status and message delivery indicators\n- Network health panel and import/export summaries",
      icon: "https://github.com/lightningrodlabs/vines/releases/download/we-applet-rc/icon.png",
      tags: ["chat"],
      versions: [
        {
          version: "1.29.0",
          url: "https://github.com/lightningrodlabs/vines/releases/download/v1.29.0/vines-we_applet.webhapp",
          hashes: {
            happSha256:
              "919db6de4be6a42a548f2f3b0132ed925c350309459f1773006e4553bf29f5bf",
            webhappSha256: "135c1c92d5840bfe4673635576456fd02de9a8a2731ca6f6e4f4eefc9342c165",
            uiSha256: "91ee8abb302a86fba98571de4cbd523ca23a7ad8af8e437c4efe00eb16bb5783",
          },
          changelog: "First release of the Holochain 0.7 line, for Moss 0.16. New network: 1.29.x agents cannot see conversations from any 1.28.x version, so groups should upgrade together. Conversations do not carry across by themselves: export channels in 1.28.x and import them into 1.29.0. This release adds:\n\n- An image viewer with a title, close button and download, and download buttons on attachments.\n- Replying and reacting from a channel's asset view.\n- Message lists that stay on the newest message without fighting the reader.\n- Far fewer network calls when opening a channel.\n- Peers and network health in the Settings menu.\n- Search results newest first.\n- A first-run question before the import options.",
          releasedAt: 1789066148000,
        },
      ],
    },
    {
      id: "vines",
      versionBranch: "1.31.x",
      title: "Vines",
      subtitle: "Group conversations and DMs",
      description: "## Overview\n\nVines is a flexible, channel-based chat and direct-messaging tool for groups. It offers a familiar Discord/Slack-style conversation experience reimagined for peer-to-peer use, with rich asset-aware messaging.\n\n## Features\n\n- Group channels and direct messages\n- Threaded replies and emoji reactions\n- File uploads and Weave Asset attachments, in channels and DMs\n- Voice messages and editable messages in DMs\n- Stewarded instances, where only stewards shape categories and channels\n- Channels dragged between categories and reordered\n- Discord import for migrating existing conversations\n- Channel moderation and deletion by moderators\n- Multi-language localizations (de, es, fr, it, ja, nl, pt, tr)\n- Peer online status and message delivery indicators\n- Network health panel and import/export summaries",
      icon: "https://github.com/lightningrodlabs/vines/releases/download/v1.31.0/icon.png",
      tags: ["chat"],
      versions: [
        {
          version: "1.31.0",
          url: "https://github.com/lightningrodlabs/vines/releases/download/v1.31.0/vines-we_applet.webhapp",
          hashes: {
            happSha256:
              "c05daa8e188a86eb3dfc6529259c28a1852a2776a2eb0fd9bd49af73c645d7b4",
            webhappSha256: "7d27122486f0c7de3d2ceb79b7305e233f57663deec686bbedf377bc14cfc7a1",
            uiSha256: "be36417c5491fc80caf4297899c36d503c52ad897d3a03b1cb3408c613986392",
          },
          changelog: "New network on Holochain 0.7.1: 1.31.x agents cannot see threads from 1.30.x or earlier, so groups should upgrade together. Use Export on the 1.30.x install and Import on 1.31.x to carry content across. This release adds:\n\n- Stewarded instances. When you add Vines to a group in Moss 0.16.0-rc.4 or later, you can make it stewarded and pick stewards; then only stewards create categories and channels or move channels between them.\n- Files, voice messages, Weave Asset links and editing in DMs. DM files are stored privately and delivered to the other person.\n- Moving a channel to another category by dragging it.\n- A new look: a soft-paper theme, a new logo, collapsible sidebar sections that keep unread channels in view, and resizable panels.",
          releasedAt: 1793733269000,
        },
        {
          version: "1.31.1",
          url: "https://github.com/lightningrodlabs/vines/releases/download/v1.31.1/vines-we_applet.webhapp",
          hashes: {
            happSha256:
              "c05daa8e188a86eb3dfc6529259c28a1852a2776a2eb0fd9bd49af73c645d7b4",
            webhappSha256: "7bda74549dd4e4fe2baff9d716937c33450d4d46eda7fb80ae9508fabca18d92",
            uiSha256: "3831f54c0280aff2f45ca48a2c9dc6e38529184131ecc044a2afca2dc0819610",
          },
          changelog: "- The Stewarded switch is replaced by a choice of who shapes the structure: everyone, the group's stewards, the installer, or either of those two plus members you pick.\n- Channels can be renamed from their menu; in a stewarded instance only an author who is also a steward can rename.",
          releasedAt: 1793737842000,
        },
      ],
    },
    {
      id: "vines",
      versionBranch: "1.32.x",
      title: "Vines",
      subtitle: "Group conversations and DMs",
      description: "## Overview\n\nVines is a flexible, channel-based chat and direct-messaging tool for groups. It offers a familiar Discord/Slack-style conversation experience reimagined for peer-to-peer use, with rich asset-aware messaging.\n\n## Features\n\n- Group channels and direct messages\n- Unified view: direct messages and unread channels of all your groups in one place\n- Follows the Moss theme, light and dark\n- Threaded replies and emoji reactions\n- File uploads and Weave Asset attachments, in channels and DMs\n- Voice messages and editable messages in DMs\n- Stewarded instances, where only stewards shape categories and channels\n- Channels dragged between categories and reordered\n- Discord import for migrating existing conversations\n- Channel moderation and deletion by moderators\n- Multi-language localizations (de, es, fr, it, ja, nl, pt, tr)\n- Peer online status and message delivery indicators\n- Network health panel and import/export summaries",
      icon: "https://github.com/lightningrodlabs/vines/releases/download/v1.31.0/icon.png",
      tags: ["chat"],
      versions: [
        {
          version: "1.32.0",
          url: "https://github.com/lightningrodlabs/vines/releases/download/v1.32.0/vines-we_applet.webhapp",
          hashes: {
            happSha256:
              "107dd61922bab75485c5b0d50e9265225da6305f1ccb0d7ed768e4b894a6430b",
            webhappSha256: "e2a3743572bb7971a2806e3fd2896f96cf382496e288360bdb2e2a6c495dd212",
            uiSha256: "217faafb0c437ece17cd0541ff05e9182c7b338fee7430fb668d7fe2313a1818",
          },
          changelog: "Updated for Moss 0.16. This release adds:\n\n- @all mentions reach everyone in the group, including peers who were offline when the message was sent.\n- Notifications default to All messages.\n- The profile's language picker lists languages by name instead of country flags. Vines follows Moss's language until you choose one, and switches language without a reload.\n- Vines no longer takes the typing cursor from a Moss dialog.\n- Quick reactions from a message's hover bar, and a message shows a new reaction at once.\n- Stewarded instances. When you add Vines to a group, you choose who shapes the structure: everyone, the group's stewards, the installer, or either of those two plus members you pick.\n- Channels can be renamed from their menu; in a stewarded instance only an author who is also a steward can rename.\n- Files, voice messages, Weave Asset links and editing in DMs. DM files are stored privately and delivered to the other person.\n- Moving a channel to another category by dragging it.\n- A new look: a soft-paper theme, a new logo, collapsible sidebar sections that keep unread channels in view, and resizable panels.",
          releasedAt: 1796744150000,
        },
        {
          version: "1.32.1",
          url: "https://github.com/lightningrodlabs/vines/releases/download/v1.32.1/vines-we_applet.webhapp",
          hashes: {
            happSha256:
              "107dd61922bab75485c5b0d50e9265225da6305f1ccb0d7ed768e4b894a6430b",
            webhappSha256: "ba909c3964698b022269a2643cb0b238aa8226954d3d8c9a09c7218074e020f8",
            uiSha256: "0f558849bb04bc53336f8a46b5dfba1b49eb86178940cd2c6536ed2a2937f11f",
          },
          changelog: "- Message times follow your computer's time zone when your profile has none, as with a profile made in Moss, instead of showing UTC.",
          releasedAt: 1796770159000,
        },
        {
          version: "1.32.2",
          url: "https://github.com/lightningrodlabs/vines/releases/download/v1.32.2/vines-we_applet.webhapp",
          hashes: {
            happSha256:
              "107dd61922bab75485c5b0d50e9265225da6305f1ccb0d7ed768e4b894a6430b",
            webhappSha256: "fd14c611ac6d29f2879f1854ba5bf4d4e620a2612b316a929151afa73a8319cb",
            uiSha256: "1be5f49b73abff3b601ea9a5e8cfefc63fb1d743c02876a14a9b346adcd53a04",
          },
          changelog: "- Moss search finds Vines threads by name and messages by their text, and opening a result shows the thread at that message.\n- Chat rows use a smaller avatar in narrow windows.",
          releasedAt: 1796935966000,
        },
        {
          version: "1.32.3",
          url: "https://github.com/lightningrodlabs/vines/releases/download/v1.32.3/vines-we_applet.webhapp",
          hashes: {
            happSha256:
              "107dd61922bab75485c5b0d50e9265225da6305f1ccb0d7ed768e4b894a6430b",
            webhappSha256: "d1ccd2101187e826475228d27bd64d1761c6fb8e969fc31e2fdec3d98bf48048",
            uiSha256: "cff684ba05d3ce9e7057a71874e8bde71b0337aeb3fd13e10e9de088188106fa",
          },
          changelog: "- The unified view brings the messages of all your groups together: one row and one conversation per person, and the unread channels of every group. The button at the top right opens it.\n- In the unified view, the message box names the group you write to. In a channel, it opens only after you choose \"Reply in\" that group.\n- Vines follows the Moss theme, light and dark.\n- Messages that arrived while you were offline now show up by themselves, and stay unread until you read them.\n- Search finds messages in channels you have not opened yet, and Moss search lists the most recent results first.\n- In the Peers list, Hide is a separate button, works for one group at a time and can be undone. People hidden before this version are shown again.\n- All eight translations are complete, and a language change no longer needs a reload.\n- Assets and the pocket button use the Moss icons.",
          releasedAt: 1798339277000,
        },
      ],
    },
    {
      id: "farmhack",
      versionBranch: "0.2.x",
      title: "FarmHack",
      subtitle: "Library for open sharing of ag solutions, methods and tools.",
      description: "## Overview\n\nFarmHack is an open, peer-to-peer library for sharing agricultural tools, methods, and solutions among farmers and ag innovators. Seeded with imported tool data, the library lets contributors claim entries, extend them, and add their own creations.\n\n## Features\n\n- Browse and search a community library of farm tools\n- Import of seeded/scraped tool data\n- Claim imported tools and add provenance\n- Create new tool entries with descriptions and resources\n- Activity feed showing community contributions\n- Member profiles",
      icon: "https://github.com/lightningrodlabs/farmhack/releases/download/v0.1.0/farmhack_icon.png",
      tags: ["tools", "library", "agriculture"],
      versions: [
        {
          version: "0.2.0",
          url: "https://github.com/lightningrodlabs/farmhack/releases/download/v0.2.0/farmhack.webhapp",
          hashes: {
            happSha256:
              "d5de3bf0b3e27ca2ee58f3366e1b612339cf70d3380ee006027464cfdbeefa20",
            webhappSha256: "95ab688795fcd9dae47ece51e3f0cf18f33eb1a1a0a8538e3f275215824a91b0",
            uiSha256: "f31cdac54b2cb76fec3a6519f1eab5d1cbd62702578af8a14ceaa1914a549124",
          },
          changelog: "First release of the Holochain 0.7 line, for Moss 0.16. New network: 0.2.x agents cannot see tools, notes or relations from any 0.1.x version, so groups should upgrade together. Use the Admin pane\u2019s Export on the 0.1.x install and its Import on 0.2.x to carry contents across \u2014 note that import re-authors everything as the importing agent.",
          releasedAt: 1789066293000,
        },
      ],
    },
    {
      id: "farmhack",
      versionBranch: "0.3.x",
      title: "FarmHack",
      subtitle: "Library for open sharing of ag solutions, methods and tools.",
      description: "## Overview\n\nFarmHack is an open, peer-to-peer library for sharing agricultural tools, methods, and solutions among farmers and ag innovators. Seeded with imported tool data, the library lets contributors claim entries, extend them, and add their own creations.\n\n## Features\n\n- Browse and search a community library of farm tools\n- Import of seeded/scraped tool data\n- Claim imported tools and add provenance\n- Create new tool entries with descriptions and resources\n- Activity feed showing community contributions\n- Member profiles",
      icon: "https://github.com/lightningrodlabs/farmhack/releases/download/v0.1.0/farmhack_icon.png",
      tags: ["tools", "library", "agriculture"],
      versions: [
        {
          version: "0.3.0",
          url: "https://github.com/lightningrodlabs/farmhack/releases/download/v0.3.0/farmhack.webhapp",
          hashes: {
            happSha256:
              "c3212f6f9ec901c2fbabbed494cb60eb863152fed6754d439f286409f2684a80",
            webhappSha256: "c5dcd58851b36f3e749842e1c24338aca6bdb62be75f808ec4abd5700288e6f1",
            uiSha256: "60910048dd12c4cb3959459e02f515cdf9bbd13d988c1411494f707e3ff3adfc",
          },
          changelog: "FarmHack on Holochain 0.7.1, for Moss 0.16.0-rc.1 and later. New network: 0.3.x agents cannot see tools, notes or relations from 0.2.x or earlier, so groups should upgrade together. Use the Admin pane\u2019s Export on the 0.2.x install and its Import on 0.3.x to carry contents across. Import re-authors everything as the importing agent.",
          releasedAt: 1792188161000,
        },
      ],
    },
    {
      id: "slate",
      versionBranch: "0.5.x",
      title: "Slate",
      subtitle: "Real-time collaborative whiteboard",
      description: "## Overview\n\nSlate is a real-time collaborative whiteboard for sketching, diagramming, and brainstorming. Draw shapes, write text, and ideate together with live multi-user editing.\n\n## Features\n\n- Real-time multi-user editing: every change propagates, including undo, deletions and style edits\n- Concurrent edits to the same element merge property by property\n- Free-form drawing, shapes, and text, built on Excalidraw\n- Multiple boards per group\n- Peer-to-peer, no central server\n- Lightweight syncing powered by Syn",
      icon: "https://github.com/lightningrodlabs/slate/releases/download/v0.4.0/icon.png",
      tags: ["collaboration", "real-time", "drawing"],
      versions: [
        {
          version: "0.5.0",
          url: "https://github.com/lightningrodlabs/slate/releases/download/v0.5.0/slate.webhapp",
          hashes: {
            happSha256:
              "a7ee901bb9435b3f9125da390fe6f1cda0c4cd522736b2b801a7582b021ebcf6",
            webhappSha256: "3775aa186b5d02ffff1f3b920b249c62f7810eb29ccfafab32a4d186af1a7cbd",
            uiSha256: "7034e73ba23bd7cf98950505503c11205ed7f5a77440616c8700f245dc8edeb8",
          },
          changelog: "First release of the Holochain 0.7 line, for Moss 0.16. New network: 0.5.x agents cannot see boards from any 0.4.x version, so groups should upgrade together. Use the About dialog's Export All Boards / Import Boards to carry boards across.\n\n- The canvas is upgraded to Excalidraw 0.18.\n- Synchronization is rebuilt: undo, deletions and style changes propagate, and concurrent edits to the same element merge instead of overwriting each other.\n- Pencil strokes no longer flood the document.",
          releasedAt: 1789149387000,
        },
      ],
    },
    {
      id: "slate",
      versionBranch: "0.6.x",
      title: "Slate",
      subtitle: "Real-time collaborative whiteboard",
      description: "## Overview\n\nSlate is a real-time collaborative whiteboard for sketching, diagramming, and brainstorming. Draw shapes, write text, and ideate together with live multi-user editing.\n\n## Features\n\n- Real-time multi-user editing: every change propagates, including undo, deletions and style edits\n- Concurrent edits to the same element merge property by property\n- Free-form drawing, shapes, and text, built on Excalidraw\n- Multiple boards per group\n- Peer-to-peer, no central server\n- Lightweight syncing powered by Syn",
      icon: "https://github.com/lightningrodlabs/slate/releases/download/v0.4.0/icon.png",
      tags: ["collaboration", "real-time", "drawing"],
      versions: [
        {
          version: "0.6.0",
          url: "https://github.com/lightningrodlabs/slate/releases/download/v0.6.0/slate.webhapp",
          hashes: {
            happSha256:
              "de01cec7b15b63fa46c3ca839301e6ff4987fac21a570a6b518a1b873e4ed181",
            webhappSha256: "db10c2668a0315073e16880df253c9d0963c370aedbd24272f07a90468cf08ea",
            uiSha256: "7346fb926f2df2e0d426f791afed77f916ac05fc3d9514f2552a96018139934a",
          },
          changelog: "Slate on Holochain 0.7.1, for Moss 0.16.0-rc.1 and later. New network: 0.6.x agents cannot see boards from 0.5.x or earlier, so groups should upgrade together. Use the About dialog\u2019s Export All Boards / Import Canvases to carry boards across.",
          releasedAt: 1792182720000,
        },
      ],
    },
    {
      id: "acorn",
      versionBranch: "13.0.x",
      title: "Acorn",
      subtitle: "State-of-Affairs Trees for Project Management",
      description: "## Overview\n\nAcorn is a peer-to-peer project management application designed as an agile alternative to scrum for distributed software teams. It uses \"State-of-Affairs Trees\" — visual outcome hierarchies — to plan, track, and coordinate work without a central server.\n\n## Features\n\n- Outcome trees that visualize goals and sub-goals\n- Assignments, tags, time estimates, and GitHub links per outcome\n- Achievement status tracking and progress visualization\n- Multiple project workspaces\n- Real-time updates between teammates\n- Open-source, peer-to-peer, no central server",
      icon: "https://github.com/lightningrodlabs/acorn/blob/v11.1.0-alpha/weave-tool/acorn-app-icon-512px.png?raw=true",
      tags: ["project-management"],
      versions: [
        {
          version: "13.0.0",
          url: "https://github.com/lightningrodlabs/acorn/releases/download/v13.0.0/acorn.webhapp",
          hashes: {
            happSha256:
              "5efe3ec814c8bbd70cfcaef07819749c5aa5fe1f9e7e67e5ca09b47dfbb3901d",
            webhappSha256: "49cd1e4eeb62c0ca2f5baa6960847c61cd2e35bc662c6851430b76f6de703302",
            uiSha256: "7140b7a82b717fe53e98b042fe8609977bf090ee462169cb942ad1ac5c878098",
          },
          changelog: "First release of the Holochain 0.7 line, for Moss 0.16. New network: 13.0.x agents cannot see projects from any 12.x version, so groups should upgrade together. Projects do not carry across by themselves: export projects in 12.x and import them into 13.0.\n\n- Edits and presence stay live between teammates without a reload.\n- Entry points are reliable to set and clear while editing a card.\n- You can edit and delete your own comments.\n- The newest comment stays in view.\n- \"Switch to\" in a card's asset view opens that card in Acorn.",
          releasedAt: 1789160648000,
        },
      ],
    },
    {
      id: "acorn",
      versionBranch: "14.0.x",
      title: "Acorn",
      subtitle: "State-of-Affairs Trees for Project Management",
      description: "## Overview\n\nAcorn is a peer-to-peer project management application designed as an agile alternative to scrum for distributed software teams. It uses \"State-of-Affairs Trees\" — visual outcome hierarchies — to plan, track, and coordinate work without a central server.\n\n## Features\n\n- Outcome trees that visualize goals and sub-goals\n- Assignments, tags, time estimates, and GitHub links per outcome\n- Achievement status tracking and progress visualization\n- Multiple project workspaces\n- Real-time updates between teammates\n- Open-source, peer-to-peer, no central server",
      icon: "https://github.com/lightningrodlabs/acorn/blob/v11.1.0-alpha/weave-tool/acorn-app-icon-512px.png?raw=true",
      tags: ["project-management"],
      versions: [
        {
          version: "14.0.0",
          url: "https://github.com/lightningrodlabs/acorn/releases/download/v14.0.0/acorn.webhapp",
          hashes: {
            happSha256:
              "12763151f6e53a49b52a20970a811fd10db0363de648b886fdde4c58dda4751f",
            webhappSha256: "55a8604117cdb613b07383e8392b3e15fded24c2b347426f3f7bd20944282a82",
            uiSha256: "bf9dd6742294b7e246ac4ae0d8c3d3bd97f16da3b615a049bae36bcf2b490730",
          },
          changelog: "Acorn on Holochain 0.7.1, for Moss 0.16.0-rc.1 and later. New network: 14.0.x agents cannot see projects from 13.0.x or earlier, so groups should upgrade together. To keep a project, Export it on 13.0.x and import the JSON into a project created on 14.0.x.",
          releasedAt: 1792244628000,
        },
      ],
    },
  ],
});