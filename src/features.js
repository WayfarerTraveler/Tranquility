/*
 * Tranquility feature definitions, shared by the content script and the popup.
 *
 * Each feature has:
 *   key       storage key, also used as the <html data-tq-KEY> attribute
 *   label     text shown in the popup
 *   group     popup section
 *   default   initial value
 *   css       selectors hidden while the feature is on. A selector that
 *             starts with "&" is attached to <html> itself (used for page
 *             scoping via data-tq-page); anything else is a descendant.
 *
 * Desktop YouTube uses ytd-* elements, mobile (m.youtube.com) uses ytm-*.
 * Each rule is emitted separately, so a selector that a browser rejects
 * never disables the rest.
 */
"use strict";

var TQ_FEATURES = [
  /* ---------------------------------------------------------------- Feeds */
  {
    key: "hideHomeFeed",
    label: "Hide Home Feed",
    group: "Feeds",
    default: false,
    css: [
      // desktop
      'ytd-browse[page-subtype="home"] #primary',
      'ytd-browse[page-subtype="home"] ytd-rich-grid-renderer',
      'ytd-browse[page-subtype="home"] #chips-wrapper',
      'ytd-browse[page-subtype="home"] ytd-feed-filter-chip-bar-renderer',
      // mobile
      '&[data-tq-page="home"] ytm-browse ytm-rich-grid-renderer',
      '&[data-tq-page="home"] ytm-browse ytm-section-list-renderer',
      '&[data-tq-page="home"] ytm-browse ytm-feed-filter-chip-bar-renderer',
      '&[data-tq-page="home"] ytm-browse .chip-bar',
    ],
  },
  {
    key: "hideShorts",
    label: "Hide Shorts",
    group: "Feeds",
    default: true,
    css: [
      // desktop shelves and items
      "ytd-reel-shelf-renderer",
      "ytd-rich-shelf-renderer[is-shorts]",
      "ytd-rich-section-renderer:has(ytd-rich-shelf-renderer[is-shorts])",
      'ytd-rich-item-renderer:has(a[href^="/shorts/"])',
      'ytd-video-renderer:has(a[href^="/shorts/"])',
      'ytd-grid-video-renderer:has(a[href^="/shorts/"])',
      'ytd-compact-video-renderer:has(a[href^="/shorts/"])',
      'grid-shelf-view-model:has(a[href^="/shorts/"])',
      // A whole section (to drop its "Shorts" header) only when it holds no
      // other results: on search pages every result shares one section.
      'ytd-item-section-renderer:has(grid-shelf-view-model a[href^="/shorts/"]):not(:has(a[href^="/watch"], a[href^="/playlist"], a[href^="/@"], a[href^="/channel/"]))',
      // desktop navigation
      'ytd-guide-entry-renderer:has(a[title="Shorts"])',
      'ytd-guide-entry-renderer:has(a[href^="/shorts"])',
      'ytd-mini-guide-entry-renderer[aria-label="Shorts"]',
      'ytd-mini-guide-entry-renderer:has(a[href^="/shorts"])',
      'yt-tab-shape[tab-title="Shorts"]',
      // mobile
      "ytm-reel-shelf-renderer",
      "ytm-shorts-lockup-view-model",
      "ytm-shorts-lockup-view-model-v2",
      "ytm-rich-section-renderer:has(ytm-shorts-lockup-view-model)",
      "ytm-rich-section-renderer:has(ytm-shorts-lockup-view-model-v2)",
      "ytm-rich-section-renderer:has(ytm-reel-shelf-renderer)",
      'ytm-rich-item-renderer:has(a[href^="/shorts/"])',
      'ytm-video-with-context-renderer:has(a[href^="/shorts/"])',
      'ytm-compact-video-renderer:has(a[href^="/shorts/"])',
      'ytm-item-section-renderer:has(grid-shelf-view-model a[href^="/shorts/"]):not(:has(a[href^="/watch"], a[href^="/playlist"], a[href^="/@"], a[href^="/channel/"]))',
      "ytm-pivot-bar-item-renderer:has(.pivot-shorts)",
    ],
  },
  {
    key: "hideMixes",
    label: "Hide Mixes",
    group: "Feeds",
    default: true,
    css: [
      // YouTube now links ordinary videos as "&list=RD<id>&start_radio=1"
      // too, so a radio link alone does not mean Mix. A Mix is a collection
      // (stacked thumbnail) whose list ID starts with RD. RDCLAK lists are
      // album playlists, not Mixes.
      "ytd-radio-renderer",
      "ytd-compact-radio-renderer",
      'yt-lockup-view-model:has(yt-collections-stack):has(a[href*="list=RD"]):not(:has(a[href*="list=RDCLAK"]))',
      'ytd-rich-item-renderer:has(yt-collections-stack):has(a[href*="list=RD"]):not(:has(a[href*="list=RDCLAK"]))',
      // mobile
      "ytm-radio-renderer",
      "ytm-compact-radio-renderer",
      'ytm-rich-item-renderer:has(ytm-radio-renderer, ytm-compact-radio-renderer)',
      'ytm-rich-item-renderer:has(yt-collections-stack):has(a[href*="list=RD"]):not(:has(a[href*="list=RDCLAK"]))',
    ],
  },
  {
    key: "hidePlayables",
    label: "Block YouTube Playables",
    hint: "Hides games everywhere and sends /playables pages back to Home",
    group: "Feeds",
    default: true,
    css: [
      // game cards and the shelves/sections that hold them
      "mini-game-card-view-model",
      "ytd-rich-section-renderer:has(mini-game-card-view-model)",
      'ytd-rich-section-renderer:has(a[href^="/playables"])',
      "ytd-rich-item-renderer:has(mini-game-card-view-model)",
      'ytd-rich-item-renderer:has(a[href^="/playables"])',
      "ytd-horizontal-card-list-renderer:has(mini-game-card-view-model)",
      "grid-shelf-view-model:has(mini-game-card-view-model)",
      "ytd-item-section-renderer:has(> #contents > :is(grid-shelf-view-model, ytd-horizontal-card-list-renderer) mini-game-card-view-model)",
      // sidebar entries
      'ytd-guide-entry-renderer:has(a[href^="/playables"])',
      'ytd-mini-guide-entry-renderer:has(a[href^="/playables"])',
      // mobile
      "ytm-rich-section-renderer:has(mini-game-card-view-model)",
      'ytm-rich-section-renderer:has(a[href^="/playables"])',
      "ytm-rich-item-renderer:has(mini-game-card-view-model)",
      'ytm-rich-item-renderer:has(a[href^="/playables"])',
      "ytm-item-section-renderer:has(grid-shelf-view-model mini-game-card-view-model)",
      'ytm-compact-link-renderer:has(a[href^="/playables"])',
    ],
  },
  {
    key: "hideHomePosts",
    label: "Hide Posts on Home",
    hint: "Channel posts (text, images, polls) in the Home feed",
    group: "Feeds",
    default: true,
    css: [
      // desktop: the "Latest posts" shelf, and single posts in the grid
      'ytd-browse[page-subtype="home"] ytd-rich-section-renderer:has(:is(ytd-post-renderer, ytd-backstage-post-thread-renderer, ytd-backstage-post-renderer, ytd-shared-post-renderer))',
      'ytd-browse[page-subtype="home"] ytd-rich-item-renderer:has(:is(ytd-post-renderer, ytd-backstage-post-thread-renderer, ytd-backstage-post-renderer, ytd-shared-post-renderer))',
      // mobile
      '&[data-tq-page="home"] ytm-rich-section-renderer:has(:is(ytm-post-renderer, ytm-backstage-post-thread-renderer, ytm-backstage-post-renderer, ytm-shared-post-renderer))',
      '&[data-tq-page="home"] ytm-rich-item-renderer:has(:is(ytm-post-renderer, ytm-backstage-post-thread-renderer, ytm-backstage-post-renderer, ytm-shared-post-renderer))',
    ],
  },
  {
    key: "hideSearchShelves",
    label: "Hide Inapt Search Results",
    hint: "“People also watched”, “For you” and other off-topic shelves in search",
    group: "Feeds",
    default: true,
    css: [
      "ytd-search ytd-shelf-renderer",
      "ytd-search ytd-horizontal-card-list-renderer",
      "ytd-search ytd-vertical-list-renderer",
      "ytd-search ytd-reel-shelf-renderer",
      "ytd-search grid-shelf-view-model",
      "ytd-search ytd-movie-renderer",
      '&[data-tq-page="search"] ytm-search ytm-shelf-renderer',
      '&[data-tq-page="search"] ytm-search ytm-horizontal-card-list-renderer',
      '&[data-tq-page="search"] ytm-search ytm-vertical-list-renderer',
      '&[data-tq-page="search"] ytm-search ytm-reel-shelf-renderer',
      '&[data-tq-page="search"] ytm-search grid-shelf-view-model',
    ],
  },

  /* ----------------------------------------------------------- Watch page */
  {
    key: "hideSidebar",
    label: "Hide Video Sidebar",
    hint: "Everything to the right of the video",
    group: "Watch page",
    default: false,
    css: [
      "ytd-watch-flexy #secondary",
      "ytd-watch-flexy #secondary-inner",
      // mobile has no sidebar; the same content sits below the video
      "ytm-single-column-watch-next-results-renderer ytm-item-section-renderer[section-identifier='related-items']",
      "ytm-single-column-watch-next-results-renderer ytm-item-section-renderer[data-content-type='related']",
      "ytm-watch-next-secondary-results-renderer",
    ],
  },
  {
    key: "hideRecommended",
    label: "Hide Recommended",
    group: "Watch page",
    default: true,
    css: [
      "ytd-watch-flexy #related",
      "ytd-watch-next-secondary-results-renderer",
      "ytm-single-column-watch-next-results-renderer ytm-item-section-renderer[section-identifier='related-items']",
      "ytm-single-column-watch-next-results-renderer ytm-item-section-renderer[data-content-type='related']",
      "ytm-watch-next-secondary-results-renderer",
    ],
  },
  {
    key: "hideLiveChat",
    label: "Hide Live Chat",
    group: "Watch page",
    default: false,
    css: [
      "ytd-watch-flexy #chat",
      "ytd-watch-flexy #chat-container",
      "ytd-live-chat-frame",
      "ytm-live-chat-renderer",
      "ytm-live-chat-frame",
      'ytm-engagement-panel-section-list-renderer[panel-target-id*="live-chat"]',
    ],
  },
  {
    key: "hidePlaylist",
    label: "Hide Playlist",
    group: "Watch page",
    default: false,
    css: [
      "ytd-watch-flexy ytd-playlist-panel-renderer",
      "ytd-watch-flexy #playlist",
      "ytm-playlist-panel-renderer",
      "ytm-playlist-panel-entry-point",
    ],
  },
  {
    key: "hideFundraiser",
    label: "Hide Fundraiser",
    group: "Watch page",
    default: true,
    css: [
      "ytd-donation-shelf-renderer",
      "ytd-donation-unavailable-renderer",
      "#donation-shelf",
      "ytm-donation-shelf-renderer",
    ],
  },
  {
    key: "hideMerch",
    label: "Hide Merch, Tickets, Offers",
    group: "Watch page",
    default: true,
    css: [
      "ytd-merch-shelf-renderer",
      "ytd-ticket-shelf-renderer",
      "#ticket-shelf",
      "ytd-offer-module-renderer",
      "#offer-module",
      "ytd-product-list-renderer",
      "ytm-merch-shelf-renderer",
      "ytm-ticket-shelf-renderer",
      "ytm-offer-module-renderer",
    ],
  },
  {
    key: "hideComments",
    label: "Hide Comments",
    group: "Watch page",
    default: false,
    css: [
      "ytd-comments#comments",
      "ytd-watch-flexy #comments",
      'ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-comments-section"]',
      "ytm-comment-section-renderer",
      "ytm-comments-entry-point-header-renderer",
      // newer mobile layout: a comment preview in an unlabelled section
      "comments-entry-point-teaser-view-model",
      "ytm-item-section-renderer:has(comments-entry-point-teaser-view-model)",
      'ytm-engagement-panel-section-list-renderer[panel-target-id="engagement-panel-comments-section"]',
      'ytm-item-section-renderer[section-identifier="comments-entry-point"]',
      // the comment button on a Short
      'ytd-reel-video-renderer #comments-button',
      'reel-action-bar-view-model button-view-model:has([aria-label*="omment"])',
    ],
  },
  {
    key: "hideAskAI",
    label: "Hide AI Ask YouTube",
    hint: "Gemini “Ask” buttons, AI summaries and “Ask YouTube” in search",
    group: "Watch page",
    default: true,
    css: [
      // watch page Ask button, desktop (on mobile it is moved away below)
      '&:not([data-tq-mobile]) .you-chat-entrypoint-button',
      '&:not([data-tq-mobile]) yt-button-view-model:has(> .you-chat-entrypoint-button)',
      "yt-player-quick-action-buttons > button-view-model.you-chat-entrypoint-button",
      '.ytp-suggested-action-badge[aria-label="Ask about this video"]',
      // "Ask questions" section and AI summary in the description
      "yt-video-description-youchat-section-view-model",
      "#video-summary.ytd-structured-description-content-renderer",
      // Ask in the video's … menu
      'ytd-menu-service-item-renderer:has([d^="M480-80q0-83-31.5-156T363-363q-54-54"])',
      'yt-list-item-view-model:has([d^="M1 12c6.075 0 11 4.925 11 11 0-6.075"])',
      // "Ask YouTube" in the search box and search results
      'yt-searchbox [client-ve-type="307188"]',
      "yt-searchbox .ytSearchboxComponentAiSuggestionsContainer",
      ".ytSearchboxComponentAiSuggestionsContainer",
      'yt-chip-cloud-chip-renderer[chip-style="STYLE_AI_MODE_CHIP"]',
      // home page "Ask for videos any way you like"
      "ytd-talk-to-recs-flow-renderer",
    ],
    // On mobile, display:none on this button breaks the action bar layout,
    // so it is moved out of view instead.
    style: [
      [
        "&[data-tq-mobile] .you-chat-entrypoint-button",
        "position: absolute !important; left: -100px !important; opacity: 0 !important; pointer-events: none !important",
      ],
    ],
  },
  {
    key: "hideVideoInfo",
    label: "Hide Video Info",
    hint: "Title, channel, buttons and description below the video",
    group: "Watch page",
    default: false,
    css: [
      "ytd-watch-flexy ytd-watch-metadata",
      "ytd-watch-flexy #info",
      "ytd-watch-flexy #meta",
      "ytm-slim-video-metadata-section-renderer",
      "ytm-slim-video-information-renderer",
      "ytm-slim-owner-renderer",
      "ytm-slim-video-action-bar-renderer",
      "ytm-video-description-header-renderer",
      'ytm-item-section-renderer[section-identifier="slim-video-metadata"]',
    ],
  },

  /* --------------------------------------------------------------- Player */
  {
    key: "hideEndScreenFeed",
    label: "Hide End Screen Feed",
    hint: "The grid of videos when a video ends",
    group: "Player",
    default: true,
    css: [
      ".html5-endscreen",
      ".ytp-endscreen-content",
      ".videowall-endscreen",
      ".ytp-endscreen-previous",
      ".ytp-endscreen-next",
      ".ytp-pause-overlay",
      ".ytm-autonav-endscreen",
    ],
    // The fullscreen "more videos" grid. Its peeking/active state is a class
    // on the player itself, so the player must never be display:none'd here.
    // The grid is made invisible instead, and the peek layout variables are
    // zeroed so YouTube does not shift or scale the video to make room.
    style: [
      [
        ".ytp-fullscreen-grid, .ytp-fullscreen-grid-stills-container," +
          " .ytp-fullscreen-grid-hover-overlay, .ytp-fullscreen-grid-hover-overlay-chevron",
        "opacity: 0 !important; pointer-events: none !important",
      ],
      [
        ".html5-video-player.ytp-fullscreen",
        "--ytp-grid-scroll-percentage: 0 !important;" +
          " --ytp-grid-peek-height: 0px !important;" +
          " --ytp-grid-peek-gradient: 0 !important;" +
          " --ytp-controls-peek-height: 0px !important;" +
          " --ytp-controls-peek-percent: 0 !important",
      ],
      [
        ".ytp-fullscreen:is(.ytp-fullscreen-grid-peeking, .ytp-fullscreen-grid-active) .ytp-gradient-top," +
          " .ytp-fullscreen:is(.ytp-fullscreen-grid-peeking, .ytp-fullscreen-grid-active) .ytp-gradient-bottom",
        "opacity: 0 !important",
      ],
    ],
  },
  {
    key: "hideEndScreenCards",
    label: "Hide End Screen Cards",
    hint: "Video and channel tiles the creator places over the last seconds",
    group: "Player",
    default: true,
    css: [
      ".ytp-ce-element",
      ".ytp-ce-covering-overlay",
      ".ytp-ce-element-shadow",
      ".ytp-ce-hide-button-container", // YouTube's own "Hide" button for the tiles
      ".ytp-cards-button",
      ".ytp-cards-teaser",
    ],
  },
  {
    key: "disableAnnotations",
    label: "Disable Annotations",
    hint: "Info cards, watermarks and interactive overlays",
    group: "Player",
    default: true,
    css: [
      ".annotation",
      ".video-annotations",
      ".ytp-iv-video-content",
      ".iv-branding",
      ".iv-promo",
      ".branding-img-container",
      ".ytp-cards-teaser",
      ".ytp-cards-button",
    ],
  },
  {
    key: "disableAutoplay",
    label: "Disable Autoplay",
    hint: "Turns off the player’s autoplay switch and cancels the up-next countdown",
    group: "Player",
    default: true,
    css: [
      ".ytp-autonav-endscreen-countdown-overlay",
      ".ytp-upnext",
    ],
  },

  /* ----------------------------------------------------------- Navigation */
  {
    key: "hideHeader",
    label: "Hide Top Header",
    group: "Navigation",
    default: false,
    css: [
      "#masthead-container",
      "ytd-masthead",
      "ytm-mobile-topbar-renderer",
      "header.mobile-topbar-header",
      "#header-bar",
    ],
    // extra declarations (selector, declarations) so the page moves up
    style: [
      ["ytd-app", "--ytd-masthead-height: 0px !important"],
      ["ytd-page-manager, #page-manager.ytd-app", "margin-top: 0 !important"],
      ["ytd-watch-flexy[full-bleed-player] #full-bleed-container", "margin-top: 0 !important"],
      ["tp-yt-app-drawer #guide-content, #guide-wrapper", "padding-top: 0 !important; top: 0 !important"],
      ["ytm-app, .page-container", "padding-top: 0 !important; margin-top: 0 !important"],
    ],
  },
  {
    key: "hideNotifications",
    label: "Hide Notifications",
    group: "Navigation",
    default: true,
    css: [
      "ytd-notification-topbar-button-renderer",
      'ytd-guide-entry-renderer:has(a[href^="/feed/notifications"])',
      "ytm-notification-topbar-button-renderer",
      'ytm-mobile-topbar-renderer a[href^="/feed/notifications"]',
      'ytm-mobile-topbar-renderer :is(button, ytm-button-renderer):has([aria-label*="otification"])',
      'ytm-mobile-topbar-renderer :is(button, ytm-button-renderer)[aria-label*="otification"]',
    ],
  },
  {
    key: "hideMicButton",
    label: "Hide Microphone Button",
    hint: "Voice search next to the search box",
    group: "Navigation",
    default: true,
    css: [
      "#voice-search-button",
      ".ytSearchboxComponentVoiceSearchWrapper",
      ".mobile-topbar-header-voice-search-button",
      ".search-bar-entry-point-voice-search-button",
    ],
  },
  {
    key: "hideCreateButton",
    label: "Hide Create+ Button",
    group: "Navigation",
    default: true,
    css: [
      // desktop: the masthead button just before the notifications bell
      "#buttons.ytd-masthead > ytd-button-renderer:has(+ ytd-notification-topbar-button-renderer)",
      'ytd-masthead #buttons ytd-button-renderer:has(button[aria-label="Create"])',
      'ytd-masthead ytd-topbar-menu-button-renderer:has(button[aria-label="Create"])',
      // mobile bottom bar "+"
      "ytm-pivot-bar-create-item-renderer",
      "ytm-pivot-bar-item-renderer:has(.pivot-create)",
    ],
  },
  {
    key: "hideExplore",
    label: "Hide Explore, Trending",
    hint: "Sidebar Explore section: Music, Movies & TV, Live, Gaming…",
    group: "Navigation",
    default: true,
    css: [
      // The sidebar's Explore section (Trending was removed by YouTube in 2025).
      // Its first entries are always rendered: Music, Movies & TV, Live.
      // Gaming, Podcasts etc. sit under "Show more" and may not be in the DOM.
      // The :not(:has(Home, Subscriptions, You, History)) guard keeps the
      // top sections safe even if YouTube moves one of these links into them.
      'ytd-guide-section-renderer:has(a[href^="/feed/storefront"]):not(:has(a[href="/"], a[href^="/feed/subscriptions"], a[href^="/feed/you"], a[href^="/feed/history"]))',
      'ytd-guide-section-renderer:has(a[href="/channel/UC-9-kyTW8ZkZNDHQJ6FgpwQ"]):not(:has(a[href="/"], a[href^="/feed/subscriptions"], a[href^="/feed/you"], a[href^="/feed/history"]))',
      'ytd-guide-section-renderer:has(a[href="/channel/UC4R8DWoMoI7CAwX8_LjQHig"]):not(:has(a[href="/"], a[href^="/feed/subscriptions"], a[href^="/feed/you"], a[href^="/feed/history"]))',
      'ytd-guide-section-renderer:has(a[href^="/gaming"]):not(:has(a[href="/"], a[href^="/feed/subscriptions"], a[href^="/feed/you"], a[href^="/feed/history"]))',
      'ytd-guide-section-renderer:has(a[href^="/feed/trending"]):not(:has(a[href="/"], a[href^="/feed/subscriptions"], a[href^="/feed/you"], a[href^="/feed/history"]))',
      'ytd-guide-section-renderer:has(a[href^="/feed/explore"]):not(:has(a[href="/"], a[href^="/feed/subscriptions"], a[href^="/feed/you"], a[href^="/feed/history"]))',
      // single entries, wherever YouTube moves them. Signed in, the Explore
      // links sit inside a collapsed "More" entry in the top section, so the
      // section rules above never apply there.
      'ytd-guide-entry-renderer:has(a[href^="/feed/storefront"])',
      'ytd-guide-entry-renderer:has(a[href="/channel/UC-9-kyTW8ZkZNDHQJ6FgpwQ"])',
      'ytd-guide-entry-renderer:has(a[href="/channel/UC4R8DWoMoI7CAwX8_LjQHig"])',
      'ytd-guide-entry-renderer:has(a[href^="/feed/charts"])',
      'ytd-guide-entry-renderer:has(a[href^="/gaming"])',
      'ytd-guide-entry-renderer:has(a[href^="/podcasts"])',
      'ytd-guide-entry-renderer:has(a[href^="/feed/explore"])',
      'ytd-guide-entry-renderer:has(a[href^="/feed/trending"])',
      'ytd-mini-guide-entry-renderer:has(a[href^="/feed/explore"])',
      'ytd-mini-guide-entry-renderer:has(a[href^="/feed/trending"])',
      "ytm-pivot-bar-item-renderer:has(.pivot-explore)",
      "ytm-pivot-bar-item-renderer:has(.pivot-trending)",
      'ytm-compact-link-renderer:has(a[href^="/feed/explore"])',
      'ytm-compact-link-renderer:has(a[href^="/feed/trending"])',
    ],
  },
  {
    key: "hideMoreFromYouTube",
    label: "Hide More from YouTube",
    hint: "Links to Premium, Music, Kids and other YouTube products",
    group: "Navigation",
    default: true,
    css: [
      // The whole "More from YouTube" section. Signed in, YouTube can also put
      // a product link (e.g. YouTube Music) in the top section next to Home,
      // so every section rule carries the Home/Subscriptions/You/History guard.
      'ytd-guide-section-renderer:has(a[href^="https://music.youtube.com"]):not(:has(a[href="/"], a[href^="/feed/subscriptions"], a[href^="/feed/you"], a[href^="/feed/history"]))',
      'ytd-guide-section-renderer:has(a[href*="youtubekids.com"]):not(:has(a[href="/"], a[href^="/feed/subscriptions"], a[href^="/feed/you"], a[href^="/feed/history"]))',
      'ytd-guide-section-renderer:has(a[href^="https://tv.youtube.com"]):not(:has(a[href="/"], a[href^="/feed/subscriptions"], a[href^="/feed/you"], a[href^="/feed/history"]))',
      // single product links, wherever they sit (full and collapsed sidebar)
      'ytd-guide-entry-renderer:has(a[href^="https://music.youtube.com"])',
      'ytd-guide-entry-renderer:has(a[href*="youtubekids.com"])',
      'ytd-guide-entry-renderer:has(a[href^="https://tv.youtube.com"])',
      'ytd-guide-entry-renderer:has(a[href="/premium"])',
      'ytd-guide-entry-renderer:has(a[href^="/labs"])',
      'ytd-mini-guide-entry-renderer:has(a[href^="https://music.youtube.com"])',
      'ytd-guide-section-renderer:has(a[href="/premium"]):not(:has(a[href="/"], a[href^="/feed/subscriptions"], a[href^="/feed/you"], a[href^="/feed/history"]))',
      'ytd-guide-section-renderer:has(a[href^="/labs"]):not(:has(a[href="/"], a[href^="/feed/subscriptions"], a[href^="/feed/you"], a[href^="/feed/history"]))',
    ],
  },
  {
    key: "hideSubscriptions",
    label: "Hide Subscriptions",
    hint: "Subscription list, links and feed",
    group: "Navigation",
    default: false,
    css: [
      'ytd-guide-section-renderer:has(a[href^="/feed/channels"])',
      // the channel list: a collapsible section headed by the Subscriptions link
      'ytd-guide-collapsible-section-entry-renderer:has(#endpoint[href^="/feed/subscriptions"])',
      'ytd-guide-collapsible-section-entry-renderer:has(#endpoint[href^="/feed/subscriptions"]) ~ ytd-guide-collapsible-entry-renderer',
      // when that list is its own sidebar section, hide the section (never the one with Home)
      'ytd-guide-section-renderer:has(ytd-guide-collapsible-section-entry-renderer #endpoint[href^="/feed/subscriptions"]):not(:has(a[href="/"]))',
      'ytd-guide-entry-renderer:has(a[href^="/feed/subscriptions"])',
      'ytd-mini-guide-entry-renderer:has(a[href^="/feed/subscriptions"])',
      'ytd-browse[page-subtype="subscriptions"] #primary',
      "ytm-pivot-bar-item-renderer:has(.pivot-subs)",
      '&[data-tq-page="subscriptions"] ytm-browse ytm-section-list-renderer',
      '&[data-tq-page="subscriptions"] ytm-browse ytm-rich-grid-renderer',
    ],
  },
];

var TQ_GROUPS = ["Feeds", "Watch page", "Player", "Navigation"];

function tqDefaults() {
  var d = { enabled: true };
  TQ_FEATURES.forEach(function (f) {
    d[f.key] = f.default;
  });
  return d;
}
