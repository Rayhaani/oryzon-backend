/* PRIVACY helper: privacy-filtered listener first, plain query as fallback (e.g. index not created yet). */
window.nxFallbackSub = window.nxFallbackSub || function (primary, fallback, next, errCb) {
    var un = null, dead = false;
    un = primary.onSnapshot(next, function (err) {
        console.warn('[privacy] filtered listener failed, using the plain query:', err && err.code);
        if (dead) return;
        try { un && un(); } catch (e) {}
        un = fallback.onSnapshot(next, errCb);
    });
    return function () { dead = true; try { un && un(); } catch (e) {} };
};
/* group.js is wrapped in a function scope so its top-level const/let never clash with chats.js / other SPA page scripts.
   Every function is re-exported to window below because the markup uses inline onclick="..." handlers. */
(function () {
    if (typeof groupRef === 'function') window.groupRef = groupRef;
    if (typeof nxGetUserProfile === 'function') window.nxGetUserProfile = nxGetUserProfile;
    if (typeof nxEnsureNeuralMenuDOM === 'function') window.nxEnsureNeuralMenuDOM = nxEnsureNeuralMenuDOM;
    if (typeof nxPrepareNeuralMenu === 'function') window.nxPrepareNeuralMenu = nxPrepareNeuralMenu;
    if (typeof nxDiagnoseScroll === 'function') window.nxDiagnoseScroll = nxDiagnoseScroll;
    if (typeof nxUnlockScroll === 'function') window.nxUnlockScroll = nxUnlockScroll;
    if (typeof formatMemberCount === 'function') window.formatMemberCount = formatMemberCount;
    if (typeof nxCacheKey === 'function') window.nxCacheKey = nxCacheKey;
    if (typeof nxCachePut === 'function') window.nxCachePut = nxCachePut;
    if (typeof nxCacheGet === 'function') window.nxCacheGet = nxCacheGet;
    if (typeof nxSetAvatar === 'function') window.nxSetAvatar = nxSetAvatar;
    if (typeof nxRenderCachedMessages === 'function') window.nxRenderCachedMessages = nxRenderCachedMessages;
    if (typeof nxApplyGroup === 'function') window.nxApplyGroup = nxApplyGroup;
    if (typeof initRealGroup === 'function') window.initRealGroup = initRealGroup;
    if (typeof showToast === 'function') window.showToast = showToast;
    if (typeof copyGroupLink === 'function') window.copyGroupLink = copyGroupLink;
    if (typeof openInviteOverlay === 'function') window.openInviteOverlay = openInviteOverlay;
    if (typeof closeInviteOverlay === 'function') window.closeInviteOverlay = closeInviteOverlay;
    if (typeof switchInviteTab === 'function') window.switchInviteTab = switchInviteTab;
    if (typeof toggleInviteSearchBar === 'function') window.toggleInviteSearchBar = toggleInviteSearchBar;
    if (typeof runInviteSearch === 'function') window.runInviteSearch = runInviteSearch;
    if (typeof renderInviteList === 'function') window.renderInviteList = renderInviteList;
    if (typeof sendInvite === 'function') window.sendInvite = sendInvite;
    if (typeof fmtClockTime === 'function') window.fmtClockTime = fmtClockTime;
    if (typeof fmtRelative === 'function') window.fmtRelative = fmtRelative;
    if (typeof fmtDayLabel === 'function') window.fmtDayLabel = fmtDayLabel;
    if (typeof escapeHtml === 'function') window.escapeHtml = escapeHtml;
    if (typeof closeSheet === 'function') window.closeSheet = closeSheet;
    if (typeof openSheetEl === 'function') window.openSheetEl = openSheetEl;
    if (typeof openGroupInfo === 'function') window.openGroupInfo = openGroupInfo;
    if (typeof closeGroupInfo === 'function') window.closeGroupInfo = closeGroupInfo;
    if (typeof switchGiTab === 'function') window.switchGiTab = switchGiTab;
    if (typeof renderGiMembersTab === 'function') window.renderGiMembersTab = renderGiMembersTab;
    if (typeof renameGroupPrompt === 'function') window.renameGroupPrompt = renameGroupPrompt;
    if (typeof openGroupStatistics === 'function') window.openGroupStatistics = openGroupStatistics;
    if (typeof toggleGiOptionsMenu === 'function') window.toggleGiOptionsMenu = toggleGiOptionsMenu;
    if (typeof toggleChatLockMenu === 'function') window.toggleChatLockMenu = toggleChatLockMenu;
    if (typeof toggleAutoTranslateMenu === 'function') window.toggleAutoTranslateMenu = toggleAutoTranslateMenu;
    if (typeof toggleLowDataMenu === 'function') window.toggleLowDataMenu = toggleLowDataMenu;
    if (typeof toggleVoiceA11yMenu === 'function') window.toggleVoiceA11yMenu = toggleVoiceA11yMenu;
    if (typeof switchMode === 'function') window.switchMode = switchMode;
    if (typeof playVoiceMsg === 'function') window.playVoiceMsg = playVoiceMsg;
    if (typeof nxVoOpened === 'function') window.nxVoOpened = nxVoOpened;
    if (typeof nxVoMark === 'function') window.nxVoMark = nxVoMark;
    if (typeof closeMediaViewer === 'function') window.closeMediaViewer = closeMediaViewer;
    if (typeof openMediaViewer === 'function') window.openMediaViewer = openMediaViewer;
    if (typeof openViewOnce === 'function') window.openViewOnce = openViewOnce;
    if (typeof addPendingMedia === 'function') window.addPendingMedia = addPendingMedia;
    if (typeof removePendingMedia === 'function') window.removePendingMedia = removePendingMedia;
    if (typeof renderChatFlow === 'function') window.renderChatFlow = renderChatFlow;
    if (typeof detectLinkSafety === 'function') window.detectLinkSafety = detectLinkSafety;
    if (typeof renderChatMessage === 'function') window.renderChatMessage = renderChatMessage;
    if (typeof pressStart === 'function') window.pressStart = pressStart;
    if (typeof pressEnd === 'function') window.pressEnd = pressEnd;
    if (typeof openMsgTray === 'function') window.openMsgTray = openMsgTray;
    if (typeof closeMsgTray === 'function') window.closeMsgTray = closeMsgTray;
    if (typeof reactToMessage === 'function') window.reactToMessage = reactToMessage;
    if (typeof trayReply === 'function') window.trayReply = trayReply;
    if (typeof cancelReply === 'function') window.cancelReply = cancelReply;
    if (typeof trayForward === 'function') window.trayForward = trayForward;
    if (typeof trayCopy === 'function') window.trayCopy = trayCopy;
    if (typeof trayStar === 'function') window.trayStar = trayStar;
    if (typeof trayPin === 'function') window.trayPin = trayPin;
    if (typeof trayDelete === 'function') window.trayDelete = trayDelete;
    if (typeof renderPinnedBar === 'function') window.renderPinnedBar = renderPinnedBar;
    if (typeof scrollToPinned === 'function') window.scrollToPinned = scrollToPinned;
   if (typeof jumpToMessage === 'function') window.jumpToMessage = jumpToMessage;
    if (typeof nxDoUnpin === 'function') window.nxDoUnpin = nxDoUnpin;
    if (typeof unpinMessage === 'function') window.unpinMessage = unpinMessage;
    if (typeof nxEnsurePinUi === 'function') window.nxEnsurePinUi = nxEnsurePinUi;
    if (typeof openPinDialog === 'function') window.openPinDialog = openPinDialog;
    if (typeof closePinDialog === 'function') window.closePinDialog = closePinDialog;
    if (typeof confirmPin === 'function') window.confirmPin = confirmPin;
    if (typeof openPinMenu === 'function') window.openPinMenu = openPinMenu;
    if (typeof closePinMenu === 'function') window.closePinMenu = closePinMenu;
    if (typeof typingRowHTML === 'function') window.typingRowHTML = typingRowHTML;
    if (typeof simulateIncomingTyping === 'function') window.simulateIncomingTyping = simulateIncomingTyping;
    if (typeof stopIncomingTyping === 'function') window.stopIncomingTyping = stopIncomingTyping;
    if (typeof openChatSearch === 'function') window.openChatSearch = openChatSearch;
    if (typeof closeChatSearch === 'function') window.closeChatSearch = closeChatSearch;
    if (typeof runChatSearch === 'function') window.runChatSearch = runChatSearch;
    if (typeof jumpToMessage === 'function') window.jumpToMessage = jumpToMessage;
    if (typeof handleDockInput === 'function') window.handleDockInput = handleDockInput;
    if (typeof smartSuggestFor === 'function') window.smartSuggestFor = smartSuggestFor;
    if (typeof useSmartSuggestion === 'function') window.useSmartSuggestion = useSmartSuggestion;
    if (typeof triggerAttach === 'function') window.triggerAttach = triggerAttach;
    if (typeof pushOutgoingMessage === 'function') window.pushOutgoingMessage = pushOutgoingMessage;
    if (typeof sendRealGroupMessage === 'function') window.sendRealGroupMessage = sendRealGroupMessage;
    if (typeof loadRealChatMessages === 'function') window.loadRealChatMessages = loadRealChatMessages;
    if (typeof sendDockMessage === 'function') window.sendDockMessage = sendDockMessage;
    if (typeof openPaySheet === 'function') window.openPaySheet = openPaySheet;
    if (typeof submitEscrowPayment === 'function') window.submitEscrowPayment = submitEscrowPayment;
    if (typeof triggerSOS === 'function') window.triggerSOS = triggerSOS;
    if (typeof openAjoTracker === 'function') window.openAjoTracker = openAjoTracker;
    if (typeof renderAjoList === 'function') window.renderAjoList = renderAjoList;
    if (typeof markMyContributionPaid === 'function') window.markMyContributionPaid = markMyContributionPaid;
    if (typeof openEmojiPicker === 'function') window.openEmojiPicker = openEmojiPicker;
    if (typeof setEmojiCat === 'function') window.setEmojiCat = setEmojiCat;
    if (typeof renderEmojiGrid === 'function') window.renderEmojiGrid = renderEmojiGrid;
    if (typeof insertEmoji === 'function') window.insertEmoji = insertEmoji;
    if (typeof startVoiceRecording === 'function') window.startVoiceRecording = startVoiceRecording;
    if (typeof stopVoiceRecording === 'function') window.stopVoiceRecording = stopVoiceRecording;
    if (typeof cancelVoiceRecording === 'function') window.cancelVoiceRecording = cancelVoiceRecording;
    if (typeof toggleEcosystem === 'function') window.toggleEcosystem = toggleEcosystem;
    if (typeof toggleDotsMenu === 'function') window.toggleDotsMenu = toggleDotsMenu;
    if (typeof boostGroup === 'function') window.boostGroup = boostGroup;
    if (typeof toggleMuteGroup === 'function') window.toggleMuteGroup = toggleMuteGroup;
    if (typeof cycleChatTheme === 'function') window.cycleChatTheme = cycleChatTheme;
    if (typeof clearGroupHistory === 'function') window.clearGroupHistory = clearGroupHistory;
    if (typeof toggleMembersModal === 'function') window.toggleMembersModal = toggleMembersModal;
    if (typeof switchMemberTab === 'function') window.switchMemberTab = switchMemberTab;
    if (typeof renderMemberList === 'function') window.renderMemberList = renderMemberList;
    if (typeof renderPendingList === 'function') window.renderPendingList = renderPendingList;
    if (typeof promoteMember === 'function') window.promoteMember = promoteMember;
    if (typeof removeMember === 'function') window.removeMember = removeMember;
    if (typeof approveRequest === 'function') window.approveRequest = approveRequest;
    if (typeof nxLeaveGroup === 'function') window.nxLeaveGroup = nxLeaveGroup;
    if (typeof nxDeleteGroup === 'function') window.nxDeleteGroup = nxDeleteGroup;
    if (typeof rejectRequest === 'function') window.rejectRequest = rejectRequest;
    if (typeof nxLoadMoreMembers === 'function') window.nxLoadMoreMembers = nxLoadMoreMembers;
    if (typeof nxToggleApprove === 'function') window.nxToggleApprove = nxToggleApprove;
    if (typeof openGroupPermissions === 'function') window.openGroupPermissions = openGroupPermissions;
    if (typeof openGroupSchedule === 'function') window.openGroupSchedule = openGroupSchedule;
    if (typeof gsAskMore === 'function') window.gsAskMore = gsAskMore;
    if (typeof buildPostContent === 'function') window.buildPostContent = buildPostContent;
    if (typeof renderPollWidget === 'function') window.renderPollWidget = renderPollWidget;
    if (typeof votePoll === 'function') window.votePoll = votePoll;
    if (typeof renderDealWidget === 'function') window.renderDealWidget = renderDealWidget;
    if (typeof buyWithEscrow === 'function') window.buyWithEscrow = buyWithEscrow;
    if (typeof renderEventWidget === 'function') window.renderEventWidget = renderEventWidget;
    if (typeof renderFeedPosts === 'function') window.renderFeedPosts = renderFeedPosts;
    if (typeof renderRealGroupFeedPosts === 'function') window.renderRealGroupFeedPosts = renderRealGroupFeedPosts;
    if (typeof openComposer === 'function') window.openComposer = openComposer;
    if (typeof closeComposer === 'function') window.closeComposer = closeComposer;
    if (typeof setComposerType === 'function') window.setComposerType = setComposerType;
    if (typeof validateComposer === 'function') window.validateComposer = validateComposer;
    if (typeof initComposerBgScroll === 'function') window.initComposerBgScroll = initComposerBgScroll;
    if (typeof scrollBgRowToStart === 'function') window.scrollBgRowToStart = scrollBgRowToStart;
    if (typeof selectBgSwatch === 'function') window.selectBgSwatch = selectBgSwatch;
    if (typeof renderComposerMetaChips === 'function') window.renderComposerMetaChips = renderComposerMetaChips;
    if (typeof openTagPicker === 'function') window.openTagPicker = openTagPicker;
    if (typeof toggleTagUser === 'function') window.toggleTagUser = toggleTagUser;
    if (typeof removeTagChip === 'function') window.removeTagChip = removeTagChip;
    if (typeof openFeelingPicker === 'function') window.openFeelingPicker = openFeelingPicker;
    if (typeof selectFeeling === 'function') window.selectFeeling = selectFeeling;
    if (typeof removeFeelingChip === 'function') window.removeFeelingChip = removeFeelingChip;
    if (typeof toggleLocationField === 'function') window.toggleLocationField = toggleLocationField;
    if (typeof updateLocationChip === 'function') window.updateLocationChip = updateLocationChip;
    if (typeof removeLocationChip === 'function') window.removeLocationChip = removeLocationChip;
    if (typeof openAddGroupsOverlay === 'function') window.openAddGroupsOverlay = openAddGroupsOverlay;
    if (typeof renderAddGroupsList === 'function') window.renderAddGroupsList = renderAddGroupsList;
    if (typeof toggleGroupCheckbox === 'function') window.toggleGroupCheckbox = toggleGroupCheckbox;
    if (typeof closeAddGroupsOverlay === 'function') window.closeAddGroupsOverlay = closeAddGroupsOverlay;
    if (typeof saveGroupSelection === 'function') window.saveGroupSelection = saveGroupSelection;
    if (typeof triggerGalleryPicker === 'function') window.triggerGalleryPicker = triggerGalleryPicker;
    if (typeof handleComposerFileSelect === 'function') window.handleComposerFileSelect = handleComposerFileSelect;
    if (typeof removeComposerMedia === 'function') window.removeComposerMedia = removeComposerMedia;
    if (typeof submitComposer === 'function') window.submitComposer = submitComposer;
    if (typeof submitRealGroupPost === 'function') window.submitRealGroupPost = submitRealGroupPost;
    if (typeof viewGroupHighlight === 'function') window.viewGroupHighlight = viewGroupHighlight;
    if (typeof renderGroupStory === 'function') window.renderGroupStory = renderGroupStory;
    if (typeof nextGroupStory === 'function') window.nextGroupStory = nextGroupStory;
    if (typeof prevGroupStory === 'function') window.prevGroupStory = prevGroupStory;
    if (typeof closeGroupStoryViewer === 'function') window.closeGroupStoryViewer = closeGroupStoryViewer;
    if (typeof nxGroupHeaderEl === 'function') window.nxGroupHeaderEl = nxGroupHeaderEl;
    if (typeof updateFeedHeaderState === 'function') window.updateFeedHeaderState = updateFeedHeaderState;
    if (typeof onFeedScrollNX === 'function') window.onFeedScrollNX = onFeedScrollNX;
    if (typeof onWindowScrollNX === 'function') window.onWindowScrollNX = onWindowScrollNX;
    if (typeof onAnyScrollCaptureNX === 'function') window.onAnyScrollCaptureNX = onAnyScrollCaptureNX;
    if (typeof onPageShowNX === 'function') window.onPageShowNX = onPageShowNX;
    if (typeof onVisibilityChangeNX === 'function') window.onVisibilityChangeNX = onVisibilityChangeNX;
    if (typeof nxEnsureMediaUpload === 'function') window.nxEnsureMediaUpload = nxEnsureMediaUpload;
    if (typeof nxPatchUi === 'function') window.nxPatchUi = nxPatchUi;
    if (typeof initPage === 'function') window.initPage = initPage;
    if (typeof destroyPage === 'function') window.destroyPage = destroyPage;
    if (typeof toggleAttachMenu === 'function') window.toggleAttachMenu = toggleAttachMenu;
    if (typeof closeAttachMenu === 'function') window.closeAttachMenu = closeAttachMenu;
    if (typeof createPollMessage === 'function') window.createPollMessage = createPollMessage;
    if (typeof createChecklistMessage === 'function') window.createChecklistMessage = createChecklistMessage;
    if (typeof shareMusicMessage === 'function') window.shareMusicMessage = shareMusicMessage;
    if (typeof nxGroupPostDiscuss === 'function') window.nxGroupPostDiscuss = nxGroupPostDiscuss;
    if (typeof nxGroupPostPin === 'function') window.nxGroupPostPin = nxGroupPostPin;
    if (typeof nxGroupCanPin === 'function') window.nxGroupCanPin = nxGroupCanPin;
    if (typeof nxFocusPostInFeed === 'function') window.nxFocusPostInFeed = nxFocusPostInFeed;
    if (typeof trayPostToFeed === 'function') window.trayPostToFeed = trayPostToFeed;
    if (typeof nxOpenGiMedia === 'function') window.nxOpenGiMedia = nxOpenGiMedia;
    if (typeof nxRenderGiMedia === 'function') window.nxRenderGiMedia = nxRenderGiMedia;
    if (typeof nxThreadReply === 'function') window.nxThreadReply = nxThreadReply;
    if (typeof nxUpdateBadges === 'function') window.nxUpdateBadges = nxUpdateBadges;
    try { Object.defineProperty(window, 'recSeconds', { get: function () { return recSeconds; }, configurable: true }); } catch (e) {}
/* ============================================================
   GROUP.JS — extracted from group.html for SPA compatibility
   ------------------------------------------------------------
   Loaded once via router.js PAGE_SCRIPTS['group.html']. All
   top-level function declarations stay GLOBAL on purpose (this
   is a normal script, not a module) because the markup uses
   ~180 onclick="..." attributes that resolve names from the
   global scope — do NOT wrap this file in an IIFE.

   Lifecycle: initPage()/destroyPage() are registered with
   NexusRouter.registerPage('group.html', ...) at the bottom.
   initPage() re-derives ?group=slug + the logged-in user and
   re-subscribes Firestore listeners EVERY time this page is
   navigated into (so switching from one group straight to
   another works without a full reload). destroyPage() tears
   down snapshot listeners, window/document listeners, and any
   active timer so nothing leaks or double-fires on re-entry.
   ============================================================ */
   // ERUDA LOADER — retry if a previous script load failed
(function nxLoadEruda() {
    if (window.eruda) {
        try {
            window.eruda.init();
        } catch (e) {
            console.warn('Eruda initialization failed:', e);
        }
        return;
    }

    // Remove an old loader that may have failed.
    var oldLoader = document.getElementById('nx-eruda-loader');
    if (oldLoader) oldLoader.remove();

    var s = document.createElement('script');
    s.id = 'nx-eruda-loader';
    s.src = 'https://cdn.jsdelivr.net/npm/eruda';
    s.async = true;

    s.onload = function () {
        if (window.eruda) {
            try {
                window.eruda.init();
            } catch (e) {
                console.error('Eruda initialization failed:', e);
            }
        }
    };

    s.onerror = function () {
        console.error('Eruda failed to load. It can retry on the next page visit.');
        s.remove();
    };

    document.head.appendChild(s);
})();

        // ============================================================
        // FIREBASE + REAL GROUP IDENTITY (oryzon-50ea4)
        // ============================================================
        const firebaseConfig = {
            apiKey: "AIzaSyDExSOnFbN-wJbT1UFgB-kBs37bEa3KiWc",
            authDomain: "oryzon-50ea4.firebaseapp.com",
            databaseURL: "https://oryzon-50ea4-default-rtdb.firebaseio.com",
            projectId: "oryzon-50ea4",
            storageBucket: "oryzon-50ea4.firebasestorage.app",
            messagingSenderId: "782106742622",
            appId: "1:782106742622:web:902d512bfe42dd4cf289cf",
            measurementId: "G-K5085DLL2W"
        };
        if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
        const auth = firebase.auth();
        const db = firebase.firestore();
        if (typeof window.db === 'undefined') window.db = db; // post-card-template.js comments overlay reads the global `db`
        const MEDIA_UPLOAD_ENDPOINT = 'https://oryzon-backend-ed1q.onrender.com/upload';
        const FieldValue = firebase.firestore.FieldValue;

        // SPA NOTE: these used to be `const`, read ONCE at native page load.
        // Under router.js, group.js loads once but init() can run again for a
        // different ?group=slug (or a different user), so they are now `let`
        // and re-derived fresh on every initPage() call below.
        let currentUsername = null;
        let nxGrpAuthResolve;
        let nxGrpAuthPromise;

        let groupSlug = null;
        // NOTE: the "gi-loading" class already hides the demo title/count
        // elements via CSS (added in <head>) before this script even runs —
        // no JS-based clearing needed here anymore. Under SPA nav the class
        // is re-applied manually in initPage() since that CSS lives in the
        // <head>-loaded group.css, but the class itself is toggled on <html>.
        let groupData = null;
        let isGroupAdmin = false;
        let groupUnsub = null;
        let groupPostsUnsub = null;
        let groupMessagesUnsub = null;
        let groupFeedLoaded = false;

        // ---- Chat <-> Feed unification state ----
        const NX_POST_ACTIVITY_DAYS = 7;   // feed posts of the last N days also appear as small activity rows inside chat
        const NX_POST_ACTIVITY_MAX = 30;   // ...but never more than this many rows
        let nxPostIndex = {};              // postId -> { id, username, fullName, text, mediaUrl, mediaType, mediaItems, time, sourceMessageId }
        let nxFeedPostsData = null;        // last posts snapshot (real group) — lets the feed repaint when the pin changes
        let nxPostActivitySig = '';
        let nxPendingPostFocus = null;
        let nxFocusTimer = null;
        let nxGiMediaItems = [];
        let pendingPostRef = null;         // post being discussed — attached to the next chat message
        let pinnedPost = null;             // { id, title, thumb, thumbType } when the group pin is a feed post
        let nxThreads = {};                // postId -> [ { id, author, text, parentId, time } ]  (post comments = nexus_contributions)
        let nxThreadUnsubs = [];
        let nxThreadSig = '';
        let pendingThreadPostId = null;    // next dock message is a COMMENT on this post, not a chat message

        function groupRef() { return db.collection('groups').doc(groupSlug); }

        // ---- Blank avatar (daidai da yanda social.html ke nunawa) ----
        const NX_BLANK_AVATAR = "data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2740%27 height=%2740%27%3E%3C/svg%3E";

        function nxIsBlankPic(u) { return !u || u === NX_BLANK_AVATAR || /dicebear\.com/i.test(u) || /^data:image\/svg\+xml/i.test(u) && !/<image|%3Cimage/i.test(u); }
        function nxRealPic(profile) {
            let mine = '';
            try { mine = localStorage.getItem('userProfilePic') || ''; } catch (e) {}
            if (!nxIsBlankPic(mine)) return mine;
            return (profile && !nxIsBlankPic(profile.pic)) ? profile.pic : '';
        }

        // ---- Full name lookup (users/{username}) tare da cache ----
        const nxProfileCache = {};
        let groupRenderToken = 0;
        async function nxGetUserProfile(username) {
            if (!username) return {};
            if (nxProfileCache[username]) return nxProfileCache[username];
            try {
                const snap = await db.collection('users').doc(username).get();
                const d = snap.exists ? (snap.data() || {}) : {};
                const out = { fullName: d.fullName || d.fullname || d.full_name || d.name || d.displayName || '',
                              pic: d.userProfilePic || d.profilePic || d.photoURL || d.avatar || d.avatarUrl || '' };
                nxProfileCache[username] = out;
                return out;
            } catch (e) {
                console.warn('nxGetUserProfile failed for', username, e);
                nxProfileCache[username] = { fullName: '', pic: '', done: true };
                return nxProfileCache[username];
            }
        }

        // ============================================================
        // POST MENU (openNeuralMenu) — a social.html ne kadai #neuralBottomMenu ya wanzu,
        // kuma social.js ne ke da aikin openNeuralMenu(). A group page, sheet din ba ya nan
        // (sheet.offsetWidth => null error, shiru) kuma social.js bazai loda ba idan an bude
        // group kai tsaye. Wannan yana tabbatar da duka biyun.
        // ============================================================
        function nxEnsureNeuralMenuDOM() {
            // Sheet din ya zauna A CIKIN page din group (kamar social.html), ba a <body> ba.
            const host = (document.getElementById('feedView') || {}).parentElement || document.body;
            let sheet = document.getElementById('neuralBottomMenu');
            if (sheet && sheet.parentElement !== host) { sheet.remove(); sheet = null; }
            if (!sheet) {
                sheet = document.createElement('div');
                sheet.id = 'neuralBottomMenu';
                sheet.className = 'neural-bottom-sheet';
                sheet.innerHTML = '<div class="sheet-grid" id="nodeActionsGrid"></div>';
                host.appendChild(sheet);
            } else if (!document.getElementById('nodeActionsGrid')) {
                sheet.innerHTML = '<div class="sheet-grid" id="nodeActionsGrid"></div>';
            }
            // Idan social.css bai loda a wannan page ba, sheet din bashi da salo — saka na gaggawa
            if (getComputedStyle(sheet).position !== 'fixed' && !document.getElementById('nx-neural-fallback-style')) {
                const st = document.createElement('style');
                st.id = 'nx-neural-fallback-style';
                st.textContent = `
                    .neural-bottom-sheet { position: fixed; top: -9999px; left: -9999px; width: max-content;
                        min-width: 50vw; max-width: 90vw; background: rgba(245, 245, 247, 0.35);
                        backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
                        border: 1px solid rgba(255, 255, 255, 0.12); border-radius: 14px; padding: 6px;
                        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3); z-index: 999999;
                        transition: opacity 0.2s ease; opacity: 0; pointer-events: none; }
                    .neural-bottom-sheet.is-open { opacity: 1; pointer-events: all; }
                    .neural-bottom-sheet .sheet-grid { display: flex; flex-direction: column; gap: 0px; }
                    .neural-bottom-sheet .sheet-item { display: flex; align-items: center; gap: 12px; padding: 8px 12px;
                        border-radius: 10px; text-decoration: none; background: transparent; transition: all 0.2s ease; white-space: nowrap; }
                    .neural-bottom-sheet .sheet-item:active { background: rgba(0, 0, 0, 0.05); border-left: 2px solid #00f2fe; padding-left: 16px; }
                    .neural-bottom-sheet .sheet-icon { font-size: 16px; width: 20px; text-align: center; opacity: 0.8; flex-shrink: 0; color: rgba(0, 0, 0, 0.7); }
                    .neural-bottom-sheet .sheet-text { font-family: 'Inter', sans-serif; color: rgba(0, 0, 0, 0.85); font-size: 0.875rem; font-weight: 550; white-space: nowrap; }
                    .neural-bottom-sheet .sheet-item:active .sheet-text { color: #000000; }`;
                document.head.appendChild(st);
            }
            return sheet;
        }
        function nxPrepareNeuralMenu() {
            // social.js yana amfani da global `currentUser` (daga nexus-core.js). Idan wannan
            // page bata loda nexus-core.js ba, a bashi daraja don kada ya jefa ReferenceError.
            if (typeof currentUser === 'undefined') window.currentUser = currentUsername;
            nxEnsureNeuralMenuDOM();
            if (typeof window.openNeuralMenu !== 'function' && !document.getElementById('nx-social-js-loader')) {
                const sc = document.createElement('script');
                sc.id = 'nx-social-js-loader';
                sc.src = 'social.js?v=2';
                sc.onerror = () => console.warn('social.js could not be loaded for the post menu');
                document.head.appendChild(sc);
            }
        }

        // ---- Bincike: idan page bai yi scrolling ba, wannan yana fada dalilin a Eruda console ----
        function nxDiagnoseScroll(tag) {
            try {
                const rows = [];
                const chain = [];
                let el = document.getElementById('feedView') || document.body;
                while (el) { chain.push(el); el = el.parentElement; }
                chain.forEach(n => {
                    const cs = getComputedStyle(n);
                    rows.push({
                        el: n.tagName.toLowerCase() + (n.id ? '#' + n.id : '') + (n.className && typeof n.className === 'string' ? '.' + n.className.trim().split(/\s+/).join('.') : ''),
                        overflowY: cs.overflowY, position: cs.position, height: cs.height,
                        scrollH: n.scrollHeight, clientH: n.clientHeight, touchAction: cs.touchAction, pointerEvents: cs.pointerEvents
                    });
                });
                const top = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2);
                console.log('[NX-SCROLL-DIAG ' + tag + '] element at screen centre:', top && (top.tagName + '#' + top.id + '.' + top.className));
                console.table(rows);
            } catch (e) { console.warn('nxDiagnoseScroll failed', e); }
        }

        // ---- Scroll unlock: yana share duk wani lock da page na baya ya bari ----
        function nxUnlockScroll() {
            const b = document.body, h = document.documentElement;
            ['nx-video-immersive-active', 'modal-open', 'no-scroll', 'overflow-hidden', 'scroll-locked'].forEach(c => {
                b.classList.remove(c); h.classList.remove(c);
            });
            ['overflow', 'overflowY', 'height', 'maxHeight', 'position', 'top', 'width', 'touchAction', 'pointerEvents'].forEach(k => {
                b.style[k] = ''; h.style[k] = '';
            });
            // Idan wani abu (router/CSS) ya bar `overflow:hidden` daga stylesheet (ba inline ba),
            // inline style din ba zai isa ba — a tilasta shi kawai idan ya kulle.
            [h, b].forEach(n => {
                const cs = getComputedStyle(n);
                if (cs.overflowY === 'hidden' && n.scrollHeight > n.clientHeight + 1) {
                    n.style.setProperty('overflow-y', 'auto', 'important');
                }
                if (cs.touchAction === 'none') n.style.setProperty('touch-action', 'auto', 'important');
            });
            // Wani overlay mara ganuwa (fixed, cika screen) da ya rage daga page na baya
            // zai iya toshe touch — cire pointer-events daga overlays da suke a rufe.
            document.querySelectorAll('.nexcm-overlay:not(.nexcm-open), .nexus-overlay, .page-overlay:not(.Active)').forEach(o => {
                if (getComputedStyle(o).display === 'none') return;
                o.style.setProperty('pointer-events', 'none', 'important');
            });
        }
        function formatMemberCount(n) {
            if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
            if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
            return (n || 0).toString();
        }

       // ---- Offline cache: show the last known group + messages instantly, then refresh from Firestore ----
        const NX_BLANK_IMG = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
        function nxCacheKey(kind) { return 'nx_grp_' + kind + '_' + groupSlug; }
        function nxSafeSet(k, v) {
            // localStorage is limited (~5MB). When it is full a plain setItem fails silently and the content copy would stop updating —
            // free the cheapest-to-rebuild data first (snapshots, then older content copies) and retry.
            try { localStorage.setItem(k, v); return true; } catch (e) {}
            var steps = [/^nx_ov_/, /^nx_pf_/, /^nx_pc_/, /^nx_grp_[fm]_/];
            for (var s = 0; s < steps.length; s++) {
                try {
                    for (var i = localStorage.length - 1; i >= 0; i--) { var n = localStorage.key(i); if (n && n !== k && steps[s].test(n)) localStorage.removeItem(n); }
                    localStorage.setItem(k, v); return true;
                } catch (e2) {}
            }
            return false;
        }
        // DIAGNOSTICS (silent unless localStorage.nx_diag === '1'): writes to the TOP window's console so eruda shows it.
        function dg(tag, msg, data) { try { var f = (window.parent && window.parent !== window && window.parent.NXD) || window.NXD; if (f) f(tag, msg, data); } catch (e) {} }
        function nxCachePut(kind, val) { try { var _s = JSON.stringify(val); var _ok = nxSafeSet(nxCacheKey(kind), _s); if (!_ok) dg('group', 'cache SAVE FAILED (storage full?) kind=' + kind, { bytes: _s.length * 2 }); } catch (e) {} }
        function nxCacheGet(kind) { try { return JSON.parse(localStorage.getItem(nxCacheKey(kind)) || 'null'); } catch (e) { return null; } }
        function nxPlain(o) { return JSON.parse(JSON.stringify(o, function (k, v) { var r = this[k]; if (r && typeof r === 'object') { if (typeof r.toMillis === 'function') return r.toMillis(); if (r instanceof Date) return r.getTime(); } return v; })); }
        function nxSetAvatar(img, url) {
            if (!img) return;
            img.alt = '';
            img.classList.toggle('avatar-empty', !url);
            img.src = url || NX_BLANK_IMG;
        }
        function nxRenderCachedMessages() {
            const cm = nxCacheGet('m');
            if (!cm || !cm.length) return;
            chatMessages = cm.map(m => ({ ...m, time: new Date(m.time) }));
            renderChatFlow();
        }
        function nxApplyGroup(gd) {
            groupData = gd;
            isGroupAdmin = !!(currentUsername && (groupData.creatorUsername === currentUsername || (groupData.adminUsernames || []).includes(currentUsername)));
            if (nxMembersReady) nxRebuildMemberRows();   // an admin was added/removed — refresh the roles on screen
            gxInit();
            try { fmOnGroup(gd); } catch (e) { console.warn('[family]', e); }
            nxApplyRoles();

            const name = groupData.name;
            const memberLabel = formatMemberCount(groupData.memberCount || 0) + ' members';
            document.getElementById('groupTitleChat').textContent = name;
            document.getElementById('groupSubtitleChat').textContent = '● ' + memberLabel;
            document.getElementById('groupTitleFeed').textContent = name;
            document.getElementById('groupNameFeed').textContent = name;
            document.getElementById('groupMetaFeed').textContent = (groupData.privacy === 'private' ? 'Private group' : 'Public group') + ' · ' + memberLabel;
            document.getElementById('giGroupNameLabel').textContent = name;
            document.getElementById('giMetaText').textContent = memberLabel;
            const nxCnt = formatMemberCount(groupData.memberCount || 0);
            const nxAud = document.getElementById('composerAudienceLabel'); if (nxAud) nxAud.textContent = name + ' · ' + (groupData.privacy === 'private' ? 'Members' : 'Everyone');
            const nxTabAll = document.getElementById('tabAll'); if (nxTabAll) nxTabAll.textContent = 'All Members (' + nxCnt + ')';
            const nxStackCnt = document.querySelector('.stack-count'); if (nxStackCnt) nxStackCnt.textContent = '+' + nxCnt;
            const nxInvSub = document.querySelector('#inviteMembersOverlay .invite-subtitle'); if (nxInvSub) nxInvSub.textContent = name;
            nxSetAvatar(document.getElementById('groupAvatarChat'), groupData.avatarUrl);
            nxSetAvatar(document.getElementById('giAvatarImg'), groupData.avatarUrl);
            if (groupData.coverUrl) document.getElementById('groupCoverFeed').src = groupData.coverUrl;

            document.documentElement.classList.remove('gi-loading');
            updateFeedHeaderState();

            if ('pinnedItem' in gd) nxApplyGroupPin(gd.pinnedItem);
            if (!groupFeedLoaded) { renderFeedPosts(); groupFeedLoaded = true; }
            loadRealChatMessages();
        }

       async function initRealGroup() {
            if (!groupSlug) return; // no ?group= — keep the built-in demo content as local preview

            // Highlights are demo content only until real group highlights exist: never show stock photos in a real group.
            { const hl = document.querySelector('.smart-box-highlights'); if (hl) hl.style.display = 'none'; }

            // No stock photo while the real group's avatar is still unknown.
            nxSetAvatar(document.getElementById('groupAvatarChat'), '');
            nxSetAvatar(document.getElementById('giAvatarImg'), '');

            // Last known group + messages first (works offline, no blank page).
            const cachedGroup = nxCacheGet('g');
            dg('group', 'cache g=' + (cachedGroup ? 'HIT' : 'MISS') + ' m=' + (nxCacheGet('m') ? 'HIT(' + nxCacheGet('m').length + ')' : 'MISS') + ' f=' + (nxCacheGet('f') ? 'HIT(' + nxCacheGet('f').length + ')' : 'MISS'));
            if (cachedGroup) { nxRenderCachedMessages(); nxApplyGroup(cachedGroup); }

            groupUnsub = groupRef().onSnapshot(doc => {
                dg('group', 'LIVE group snapshot', { fromCache: !!(doc.metadata && doc.metadata.fromCache), exists: doc.exists });
                if (!doc.exists) {
                    // From cache = we are offline / not sure yet. Only a server answer means "really missing".
                    if (doc.metadata && doc.metadata.fromCache) { document.documentElement.classList.remove('gi-loading'); return; }
                    document.documentElement.classList.remove('gi-loading');
                    showToast('This group doesn\'t exist yet', 'fa-triangle-exclamation');
                    return;
                }
                const gd = doc.data();
                nxCachePut('g', { name: gd.name, memberCount: gd.memberCount || 0, privacy: gd.privacy || 'public', avatarUrl: gd.avatarUrl || '', coverUrl: gd.coverUrl || '', creatorUsername: gd.creatorUsername || '', adminUsernames: gd.adminUsernames || [], pinnedItem: gd.pinnedItem || null, type: gd.type || '', elders: gd.elders || [], treasurer: gd.treasurer || '', famCycle: gd.famCycle || null, famCycleNext: gd.famCycleNext || null });
                nxApplyGroup(gd);
            }, err => {
                console.error('group listener error:', err);
                document.documentElement.classList.remove('gi-loading');
                showToast('No connection — showing saved chats', 'fa-wifi');
            });

            // Auto-join: viewing a real group makes you a member. Runs separately, never blocks the display.
            try {
                const authUser = await nxGrpAuthPromise;
                if (!authUser) return;
                const memberRef = groupRef().collection('members').doc(currentUsername);
                const memberSnap = await memberRef.get();
                if (!memberSnap.exists) {
                    // Server answer only: never create member docs for a group that does not exist.
                    let gd = groupData;
                    if (!gd) { const gs = await groupRef().get(); gd = gs.exists ? gs.data() : null; }
                    if (!gd) return;
                    const staff = gd.creatorUsername === currentUsername || (gd.adminUsernames || []).includes(currentUsername);
                    if (gd.type === 'family' && !staff) {
                        // Family groups are joined through relatives: vouches and an elder, never silently.
                        if (!groupData) groupData = gd;
                        setTimeout(() => { try { fmOpenJoin(); } catch (e) { console.warn('[family] join', e); } }, 300);
                        return;
                    }
                    if (nxNeedsApproval(gd) && !staff) {
                        // Approval is on: ask the admins instead of joining.
                        const reqRef = groupRef().collection('joinRequests').doc(currentUsername);
                        const reqSnap = await reqRef.get();
                        if (!reqSnap.exists) {
                            await reqRef.set({ requestedAt: FieldValue.serverTimestamp() });
                            showToast('Request sent — an admin will review it', 'fa-hourglass-half');
                        }
                        return;
                    }
                    await memberRef.set({ joinedAt: FieldValue.serverTimestamp(), role: 'member' });
                    await db.collection('users').doc(currentUsername).collection('myGroups').doc(groupSlug)
                        .set({ joinedAt: FieldValue.serverTimestamp() });
                    await groupRef().update({ memberCount: FieldValue.increment(1) }).catch(() => {});
                }
            } catch (e) { console.warn('auto-join skipped (offline?):', e && e.message); }
            nxInitFeedToggle();
       }

        // ============================================================
        // 0. UTILITIES
        // ============================================================
        function showToast(msg, icon = 'fa-circle-check') {
            const stack = document.getElementById('toastStack');
            const t = document.createElement('div');
            t.className = 'nx-toast';
            t.innerHTML = `<i class="fa-solid ${icon}"></i><span>${msg}</span>`;
            stack.appendChild(t);
            requestAnimationFrame(() => t.classList.add('show'));
            setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 2800);
        }
        function copyGroupLink() {
            const link = 'https://rayhaani.github.io/Oryzon/group/northern-innovators-2026';
            if (navigator.clipboard) navigator.clipboard.writeText(link).catch(() => {});
            showToast('Invite link copied to clipboard', 'fa-link');
        }
        // ---- Invite Members overlay ----
        let currentInviteTab = 'friends';
        const inviteFriends = [
            { id: 'f1', name: 'Usman Bin Sani', pic: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80', invited: false },
            { id: 'f2', name: 'Aliyu NG', pic: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80', invited: false },
            { id: 'f3', name: 'Sanusi Ashiru', pic: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80', invited: false },
            { id: 'f4', name: 'Shehu Hashimu', pic: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80', invited: false }
        ];
        const inviteSuggested = [
            { id: 's1', name: 'Mubarak Lawal', pic: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80', invited: false },
            { id: 's2', name: 'Abubakar Sadeeq', pic: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=100&auto=format&fit=crop&q=80', invited: false },
            { id: 's3', name: 'Amina Yusuf', pic: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80', invited: false }
        ];
        const inviteFollowers = [
            { id: 'fl1', name: 'Halima Bello', pic: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80', invited: false },
            { id: 'fl2', name: 'Tijjani Yusuf', pic: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80', invited: false },
            { id: 'fl3', name: 'Rukayya Ahmad', pic: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80', invited: false }
        ];
        const inviteGroups = [
            { id: 'g1', name: 'Local Traders Circle', pic: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80', invited: false },
            { id: 'g2', name: 'City Business Network', pic: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80', invited: false },
            { id: 'g3', name: 'Tech Founders', pic: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80', invited: false }
        ];
        function openInviteOverlay() {
            document.getElementById('inviteMembersOverlay').classList.add('active');
            document.getElementById('inviteSearchBarContainer').classList.remove('active');
            document.querySelector('#inviteMembersOverlay .invite-subtitle').textContent = groupData.name;
            nxSetAvatar(document.querySelector('#inviteMembersOverlay .invite-group-avatar'), groupData.avatarUrl || groupData.coverUrl || '');
            switchInviteTab('friends');
        }
        function closeInviteOverlay() {
            document.getElementById('inviteMembersOverlay').classList.remove('active');
        }
        function switchInviteTab(tab) {
            currentInviteTab = tab;
            document.querySelectorAll('.invite-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
            const list = tab === 'friends' ? inviteFriends : tab === 'suggested' ? inviteSuggested : tab === 'followers' ? inviteFollowers : inviteGroups;
            renderInviteList(list);
        }
        function toggleInviteSearchBar() {
            const bar = document.getElementById('inviteSearchBarContainer');
            const input = document.getElementById('inviteSearchInput');
            bar.classList.toggle('active');
            if (bar.classList.contains('active')) {
                input.focus();
            } else {
                input.value = '';
                switchInviteTab(currentInviteTab);
            }
        }
        function runInviteSearch(q) {
            const all = [...inviteFriends, ...inviteSuggested, ...inviteFollowers, ...inviteGroups];
            const filtered = q.trim() ? all.filter(f => f.name.toLowerCase().includes(q.toLowerCase())) : all;
            renderInviteList(filtered);
        }
        function renderInviteList(list) {
            document.getElementById('inviteListBody').innerHTML = list.length ? list.map(f => `
                <div class="invite-row">
                    <img src="${f.pic}">
                    <div class="ir-name">${f.name}</div>
                    <button class="ir-invite-btn ${f.invited ? 'invited' : ''}" onclick="sendInvite('${f.id}', this)">${f.invited ? 'Invited' : 'Invite'}</button>
                </div>`).join('') : `<p style="color:var(--text-sub); font-size:12.5px; text-align:center; padding:40px 0;">No results found</p>`;
        }
        function sendInvite(id, btn) {
            const f = [...inviteFriends, ...inviteSuggested, ...inviteFollowers, ...inviteGroups].find(x => x.id === id);
            if (f) f.invited = true;
            btn.textContent = 'Invited';
            btn.classList.add('invited');
            showToast('Invitation sent to ' + (f ? f.name : 'friend'), 'fa-user-plus');
        }
        function fmtClockTime(d) { return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }).toLowerCase(); }
        function fmtRelative(d) {
            const diff = Math.floor((Date.now() - d.getTime()) / 1000);
            if (diff < 60) return 'Just now';
            if (diff < 3600) return Math.floor(diff / 60) + 'm';
            if (diff < 86400) return Math.floor(diff / 3600) + 'h';
            return Math.floor(diff / 86400) + 'd';
        }
        function fmtDayLabel(d) {
            const today = new Date(); today.setHours(0,0,0,0);
            const y = new Date(today); y.setDate(y.getDate() - 1);
            const dd = new Date(d); dd.setHours(0,0,0,0);
            if (dd.getTime() === today.getTime()) return 'Today';
            if (dd.getTime() === y.getTime()) return 'Yesterday';
            return d.toLocaleDateString([], { day: 'numeric', month: 'long', year: 'numeric' });
        }
        function escapeHtml(s) {
            return (s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
        }
        function closeSheet(id) { document.getElementById(id).classList.remove('active'); }
        function openSheetEl(id) { document.getElementById(id).classList.add('active'); }

        // ============================================================
        // 1. GROUP INFO OVERLAY (Telegram-style)
        // ============================================================
        function openGroupInfo() {
            const ov = document.getElementById('groupInfoOverlay');
            // Full-bleed photo layout only when the group really has a profile picture; otherwise the normal layout.
            const hasPhoto = !!(typeof groupData !== 'undefined' && groupData && groupData.avatarUrl);
            const gImg = document.getElementById('giAvatarImg');
            ov.classList.toggle('gi-photo', hasPhoto);
            if (hasPhoto && gImg) gImg.onerror = () => { gImg.onerror = null; ov.classList.remove('gi-photo'); };
            ov.classList.add('active');
            ov.scrollTop = 0;
            switchGiTab('members');
        }
        function closeGroupInfo() {
            document.getElementById('groupInfoOverlay').classList.remove('active');
            toggleGiOptionsMenu(false);
        }
        function switchGiTab(tab) {
            document.querySelectorAll('.gi-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
            document.querySelectorAll('.gi-tab-panel').forEach(p => p.classList.remove('active'));
            document.getElementById('giPanel' + tab.charAt(0).toUpperCase() + tab.slice(1)).classList.add('active');
            if (tab === 'members') renderGiMembersTab();
            if (tab === 'media') nxRenderGiMedia();
        }
        async function renderGiMembersTab() {
            const panel = document.getElementById('giPanelMembers');
            if (groupSlug && !groupMembers.length) panel.innerHTML = '<div class="gi-empty-tab">Loading members…</div>';
            await nxEnsureMembers();
            if (!document.getElementById('giPanelMembers').classList.contains('active')) return;
            if (!groupMembers.length) { panel.innerHTML = '<div class="gi-empty-tab">No members yet.</div>'; return; }
            panel.innerHTML = groupMembers.map(m => `
                <div class="gi-member-row">
                    <img src="${nxMemberPic(m)}" class="${m.pic ? '' : 'avatar-empty'}" alt="">
                    <div>
                        <div class="gmr-name">${escapeHtml(m.name)}</div>
                        <div class="gmr-status">${m.username ? '@' + escapeHtml(m.username) : ''}</div>
                    </div>
                    ${m.role !== 'Member' ? `<span class="gmr-role">${m.role}</span>` : ''}${typeof fmMemberBadge==='function'?fmMemberBadge(m):''}
                </div>`).join('') + nxMoreMembersHtml();
        }
        function renameGroupPrompt() {
            const current = document.getElementById('giGroupNameLabel').textContent;
            const next = prompt('Rename group:', current);
            if (next && next.trim()) {
                document.getElementById('giGroupNameLabel').textContent = next.trim();
                document.querySelectorAll('.group-title, .fb-header-title').forEach(el => el.textContent = next.trim());
                showToast('Group renamed', 'fa-pen');
            }
        }
        function openGroupStatistics() {
            showToast('Group Statistics: 12.4K members · 318 posts this month · 92% weekly active', 'fa-chart-line');
        }

        // ---- Group Info's own "..." dropdown menu ----
        function toggleGiOptionsMenu(show) {
            const menu = document.getElementById('giOptionsMenu');
            const backdrop = document.getElementById('giOptionsBackdrop');
            const next = (show === undefined) ? !menu.classList.contains('active') : show;
            menu.classList.toggle('active', next);
            backdrop.classList.toggle('active', next);
        }
        let chatLockOn = false, autoTranslateOn = false, lowDataOn = false, voiceA11yOn = false;
        function toggleChatLockMenu() {
            chatLockOn = !chatLockOn;
            document.getElementById('chatLockMenuState').textContent = chatLockOn ? 'On' : 'Off';
            document.getElementById('chatLockMenuIcon').className = chatLockOn ? 'fa-solid fa-lock' : 'fa-solid fa-lock-open';
            showToast(chatLockOn ? 'App lock is on for this chat on this device' : 'App lock is off', 'fa-lock');
        }
        function toggleAutoTranslateMenu() {
            autoTranslateOn = !autoTranslateOn;
            document.getElementById('autoTranslateMenuState').textContent = autoTranslateOn ? 'On' : 'Off';
            showToast(autoTranslateOn ? 'Auto-translate is now ON for this chat' : 'Auto-translate turned off', 'fa-globe');
        }
        function toggleLowDataMenu() {
            lowDataOn = !lowDataOn;
            document.getElementById('lowDataMenuState').textContent = lowDataOn ? 'On' : 'Off';
            showToast(lowDataOn ? 'Low-data mode enabled — optimized for weak networks' : 'Low-data mode disabled', 'fa-wifi');
        }
        function toggleVoiceA11yMenu() {
            voiceA11yOn = !voiceA11yOn;
            document.getElementById('voiceA11yMenuState').textContent = voiceA11yOn ? 'On' : 'Off';
            showToast(voiceA11yOn ? 'Voice accessibility mode enabled' : 'Voice accessibility mode disabled', 'fa-microphone-lines');
        }

        // ============================================================
        // 2. MODE SWITCHING
        // ============================================================
        let feedRendered = false;

              function switchMode(mode) {
            document.documentElement.classList.remove('preload-feed');
            localStorage.setItem('nexus_group_mode', mode);
            const isChat = mode === 'chat';

            const hlChat = document.getElementById('headerLeftChat');
            const hlFeed = document.getElementById('headerLeftFeed');
            const chatFlow = document.getElementById('chat-flow');
            const dockContainer = document.getElementById('dockContainer');
            const feedView = document.getElementById('feedView');
            const pinnedBar = document.getElementById('pinnedBar');
            const toggleChatBtn = document.getElementById('toggleChatBtn');
            const toggleFeedBtn = document.getElementById('toggleFeedBtn');
            const modeThumb = document.getElementById('modeThumb');

            if (hlChat) hlChat.style.display = isChat ? 'flex' : 'none';
            if (hlFeed) hlFeed.style.display = isChat ? 'none' : 'flex';

            if (chatFlow) chatFlow.style.display = isChat ? 'flex' : 'none';
            if (dockContainer) dockContainer.style.display = isChat ? 'flex' : 'none';
            if (feedView) feedView.style.display = isChat ? 'none' : 'flex';
            if (pinnedBar) pinnedBar.classList.toggle('active', isChat && nxHasPin());
            
            const header = document.querySelector('header');
            if (isChat) {
                if (header) header.classList.remove('header-feed-transparent');
            } else {
                updateFeedHeaderState();
                requestAnimationFrame(updateFeedHeaderState);
            }
            if (toggleChatBtn) toggleChatBtn.classList.toggle('active', isChat);
            if (toggleFeedBtn) toggleFeedBtn.classList.toggle('active', !isChat);
            if (modeThumb) modeThumb.style.transform = isChat ? 'translateX(100%)' : 'translateX(0%)';

            nxUpdateBadges();
            if (!isChat && !feedRendered) {
                renderFeedPosts();
                feedRendered = true;
            }
              }
   
        // ============================================================
        // 3. CHAT ENGINE — single renderer for every bubble (fixes the
        //    "different timestamp style" bug for good).
        // ============================================================
        let chatMessages = [
            { id: 'c1', from: 'them', name: 'Ali_Developer', role: 'Chairman / CEO', roleClass: 'role-ceo', verified: true,
              avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=80',
              text: 'Great news — the full 2026 rollout schedule for the Super Community Platform is locked in.',
              time: new Date(Date.now() - 1000 * 60 * 60 * 6), reactions: { '👍': 4, '🔥': 2 }, starred: false },
            { id: 'c2', from: 'them', name: 'MmnAfrah Networker', role: 'P.R.O', roleClass: 'role-pro', verified: true,
              avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&auto=format&fit=crop&q=80',
              text: 'Here is a quick voice update from admin:', voice: { duration: '0:42' },
              time: new Date(Date.now() - 1000 * 60 * 60 * 4), reactions: {}, starred: false },
            { id: 'c3', from: 'me', text: 'This new header and typing bar design looks incredible — cleanest group experience I have used.',
              time: new Date(Date.now() - 1000 * 60 * 60 * 2), reactions: {}, starred: false, status: 'read' }
        ];
        let replyTarget = null;
        let pinnedMessageId = null;
        let activeTrayMsgId = null;
        let __voiceAudio = null, __voiceBtn = null;
        function playVoiceMsg(btn, url) {
            const PLAY = '<i class="fa-solid fa-play"></i>', PAUSE = '<i class="fa-solid fa-pause"></i>';
            if (__voiceAudio && __voiceBtn === btn && !__voiceAudio.paused) { __voiceAudio.pause(); btn.innerHTML = PLAY; return; }
            if (__voiceAudio) { __voiceAudio.pause(); if (__voiceBtn) __voiceBtn.innerHTML = PLAY; }
            __voiceAudio = new Audio(url); __voiceBtn = btn;
            btn.innerHTML = PAUSE;
            __voiceAudio.onended = () => { btn.innerHTML = PLAY; };
            __voiceAudio.play().catch(() => { btn.innerHTML = PLAY; showToast('Could not play voice message', 'fa-triangle-exclamation'); });
        }
        function nxVoOpened(id) { try { return JSON.parse(localStorage.getItem('nx_vo_opened') || '[]').indexOf(id) !== -1; } catch (e) { return false; } }
        function nxVoMark(id) { try { const a = JSON.parse(localStorage.getItem('nx_vo_opened') || '[]'); if (a.indexOf(id) === -1) { a.push(id); localStorage.setItem('nx_vo_opened', JSON.stringify(a.slice(-300))); } } catch (e) {} }
        let __voAudio = null;
     // Safety net: the typing bar (#dockContainer) is borrowed by the media viewer and must always come
     // home. If anything ever left it detached, hidden or offset in Chat mode, put it back.
     function nxEnsureDock() {
         try {
             const d = document.getElementById('dockContainer');
             if (!d || document.getElementById('mediaViewer')) return;
             const pc = document.getElementById('page-content');
             if (pc && !pc.contains(d)) pc.appendChild(d);
             const cf = document.getElementById('chat-flow');
             const isChat = !cf || cf.style.display !== 'none';
             if (isChat && d.style.display === 'none' && !document.documentElement.classList.contains('preload-feed')) d.style.display = 'flex';
             if (d.style.bottom) d.style.bottom = '';
             if (d.style.zIndex) d.style.zIndex = '';
         } catch (e) {}
     }
     if (!window.__nxDockGuard) {
         window.__nxDockGuard = true;
         ['pageshow', 'focus', 'resize', 'orientationchange'].forEach(ev => window.addEventListener(ev, () => setTimeout(nxEnsureDock, 60)));
         document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(nxEnsureDock, 60); });
     }
     function closeMediaViewer(noPop) {
    if (__voAudio) { try { __voAudio.pause(); } catch (e) {} __voAudio = null; }
    const v = document.getElementById('mediaViewer');
    if (v) {
        if (v._fs) document.removeEventListener('fullscreenchange', v._fs);
        const dock = document.getElementById('dockContainer');
        if (dock && v._dockHome) {
            dock.style.zIndex = '';
           dock.style.bottom = '';
            if (v._vv && window.visualViewport) { window.visualViewport.removeEventListener('resize', v._vv); window.visualViewport.removeEventListener('scroll', v._vv); }
            v._dockHome.insertBefore(dock, v._dockNext && v._dockNext.parentNode === v._dockHome ? v._dockNext : null);
            const inp = document.getElementById('dockInput'); if (inp) inp.placeholder = v._ph || 'Message...';
            if (v._autoReply && replyTarget && replyTarget.id === v._autoReply) cancelReply();
        }
        v.remove();
        try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
        // The viewer owns ONE history entry. Whenever it is closed by anything other than the
        // browser's own back (popstate), give that entry back exactly once — otherwise the next
        // Back press leaves the whole group.
        if (!noPop && !v._popping && history.state && history.state.nxViewer) {
            v._popping = true;
            window.__nxSkipViewerPop = true;
            setTimeout(function () { window.__nxSkipViewerPop = false; }, 800);
            history.back();
        }
        setTimeout(nxEnsureDock, 0);
    }
}
function openMediaViewer(id, idx, opts) {
    opts = opts || {};
    try {
        const m = chatMessages.find(x => x.id === id);
        if (!m) return;
        const items = (m.mediaArr && m.mediaArr.length) ? m.mediaArr
            : m.image ? [{ type: 'image', mediaUrl: m.image }] : m.video ? [{ type: 'video', mediaUrl: m.video }] : [];
        if (!items.length) return;
        const mine = m.from === 'me';
        const isVO = !!opts.viewOnce;
        // Receiver: sau daya kawai. Sender: koyaushe zai iya budewa.
        if (isVO && !mine && nxVoOpened(id)) return;

        closeMediaViewer(true);
        const d = m.time instanceof Date ? m.time : new Date(m.time);
        const when = d.toLocaleDateString([], { day: 'numeric', month: 'long' }) + ', ' + d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).toLowerCase();
        const who = mine ? 'You' : (m.name || 'Member');
        const iconCss = 'width:40px;height:40px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:18px;cursor:pointer;';
        const caption = m.text ? `<div id="mvCaption" style="position:absolute;left:0;right:0;bottom:${isVO ? 0 : 74}px;z-index:3;padding:36px 18px 10px;color:#fff;font-size:15px;line-height:1.35;text-align:left;background:linear-gradient(0deg,rgba(0,0,0,0.7),transparent);"><div id="mvCapText" style="display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word;white-space:pre-wrap;">${escapeHtml(m.text)}</div><span id="mvCapMore" style="display:none;position:absolute;right:18px;bottom:10px;font-weight:700;padding-left:30px;background:linear-gradient(90deg,transparent,rgba(0,0,0,0.85) 40%);">Read more</span></div>` : '';

        const v = document.createElement('div');
        v.id = 'mediaViewer';
        v.style.cssText = 'position:fixed;inset:0;width:100%;z-index:100030;background:#000;font-family:Inter,sans-serif;overflow:hidden;';
        v.innerHTML = `
           <div id="mvBar" style="position:absolute;top:0;left:0;right:0;z-index:4;display:flex;align-items:center;gap:12px;padding:calc(env(safe-area-inset-top, 0px) + 8px) 12px 22px;background:linear-gradient(180deg,rgba(0,0,0,0.75),transparent);color:#fff;">

                <button id="mvBack" type="button" aria-label="Back"
                    style="flex:0 0 32px;width:32px;height:40px;padding:0;border:0;background:transparent;color:#fff;display:flex;align-items:center;justify-content:center;">
                    <svg width="26" height="26" viewBox="0 0 24 24"
                        fill="none" stroke="currentColor" stroke-width="2"
                        stroke-linecap="round" stroke-linejoin="round">
                        <path d="M15 18l-6-6 6-6"></path>
                    </svg>
                </button>

                <div style="flex:1;min-width:0;">
                    <div style="font-size:17px;font-weight:600;">
                        ${escapeHtml(who)}
                    </div>
                    <div style="font-size:13px;opacity:0.75;margin-top:2px;">
                        ${when}
                    </div>
                </div>

                ${isVO ? '' : `
                    <div style="${iconCss}" id="mvDownload">
                        <i class="fa-solid fa-download"></i>
                    </div>
                    <div style="${iconCss}" id="mvForward">
                        <svg width="24" height="24" viewBox="0 0 24 24"
                            fill="none" stroke="#fff" stroke-width="2"
                            stroke-linecap="round" stroke-linejoin="round">
                            <path d="M3 18v-1a6 6 0 0 1 6-6h6"/>
                            <path d="M14 6l5 5-5 5"/>
                            <path d="M18 6l4 5-4 5"/>
                        </svg>
                    </div>
                    <div style="${iconCss}" id="mvStatus">
                        <svg width="24" height="24" viewBox="0 0 24 24"
                            fill="none" stroke="#fff" stroke-width="2"
                            stroke-linecap="round">
                            <circle cx="11" cy="13" r="8"/>
                            <circle cx="11" cy="13" r="3.5"/>
                            <path d="M20 2v6M17 5h6"/>
                        </svg>
                    </div>
                    <div style="${iconCss}" id="mvMore">
                        <i class="fa-solid fa-ellipsis-vertical"></i>
                    </div>
                `}
            </div> 
            
            <div id="mvStrip" style="position:absolute;inset:0;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none;">
    ${items.map(it => `<div style="flex:0 0 100%;width:100%;height:100%;scroll-snap-align:center;display:flex;align-items:center;justify-content:center;">${it.type === 'video'
     ? `<video src="${it.mediaUrl}" ${isVO ? 'controlsList="nodownload noplaybackrate" disablePictureInPicture' : ''} controls autoplay playsinline preload="auto" style="max-width:100%;max-height:100%;width:100%;height:100%;object-fit:contain;background:#000;"></video>`
        : `<img src="${it.mediaUrl}" alt="" style="max-width:100%;max-height:100%;width:100%;height:100%;object-fit:contain;">`}</div>`).join('')}
</div>
            
            ${caption}`;
       v.style.opacity = '1';
document.body.appendChild(v);
       const strip = v.querySelector('#mvStrip');

const getSlideWidth = () =>
    strip.clientWidth || window.innerWidth || 1;

if (idx) {
    strip.scrollLeft = idx * getSlideWidth();
}
const cur = () => Math.max(
    0,
    Math.min(
        items.length - 1,
        Math.round(strip.scrollLeft / getSlideWidth())
    )
);

// Reveal viewer only when the selected media is ready.
        let mvHasRevealed = false;
        let mvRevealTimer;

        const revealViewer = () => {
            if (mvHasRevealed || !v.isConnected) return;

            mvHasRevealed = true;
            clearTimeout(mvRevealTimer);
            v.style.opacity = '1';
        };

        const selectedSlide =
            strip.children[Math.max(0, Math.min(items.length - 1, Number(idx) || 0))];

        const selectedMedia =
            selectedSlide && selectedSlide.querySelector('img, video');

        if (!selectedMedia) {
            revealViewer();

        } else if (selectedMedia.tagName === 'IMG') {

            if (selectedMedia.complete && selectedMedia.naturalWidth > 0) {
                revealViewer();
            } else {
                selectedMedia.addEventListener('load', revealViewer, { once: true });
                selectedMedia.addEventListener('error', revealViewer, { once: true });

                if (typeof selectedMedia.decode === 'function') {
                    selectedMedia.decode()
                        .then(revealViewer)
                        .catch(() => {});
                }
            }

        } else {

            if (selectedMedia.readyState >= 2) {
                revealViewer();
            } else {
                selectedMedia.addEventListener('loadeddata', revealViewer, { once: true });
                selectedMedia.addEventListener('canplay', revealViewer, { once: true });
                selectedMedia.addEventListener('error', revealViewer, { once: true });
            }
        }

        // Safety fallback if the browser never fires a media-ready event.
        mvRevealTimer = setTimeout(revealViewer, 5000);
       const vToast = (msg) => {
            const old = v.querySelector('#mvToast'); if (old) old.remove();
            const t = document.createElement('div');
            t.id = 'mvToast';
            t.textContent = msg;
            t.style.cssText = 'position:absolute;left:50%;bottom:90px;transform:translateX(-50%);z-index:10;background:rgba(235,235,240,0.96);color:#111;font:500 14px Inter,sans-serif;padding:10px 20px;border-radius:999px;white-space:nowrap;pointer-events:none;';
            v.appendChild(t);
            setTimeout(() => t.remove(), 2200);
        };
        const dl = v.querySelector('#mvDownload');
        if (dl) dl.onclick = async () => {
            const it = items[cur()];
            const name = (it.type === 'video' ? 'video_' : 'photo_') + Date.now() + (it.type === 'video' ? '.mp4' : '.jpg');
            const trigger = (href) => { const a = document.createElement('a'); a.href = href; a.download = name; document.body.appendChild(a); a.click(); a.remove(); };
            try {
                const blob = await (await fetch(it.mediaUrl, { cache: 'no-store', mode: 'cors' })).blob();
                const u = URL.createObjectURL(blob);
                trigger(u);
                setTimeout(() => URL.revokeObjectURL(u), 4000);
                vToast('Saved to gallery');
            } catch (e) {
                trigger(it.mediaUrl);
                vToast('Download started');
            }
        };
        const fw = v.querySelector('#mvForward');
        if (fw) fw.onclick = () => { activeTrayMsgId = id; trayForward(); closeMediaViewer(); };
       const stBtn = v.querySelector('#mvStatus');
        if (stBtn) stBtn.onclick = () => vToast('Status sharing coming soon');
        const mm = v.querySelector('#mvMore');
        if (mm) mm.onclick = () => {
            const oldMenu = v.querySelector('#mvMenu');
            if (oldMenu) { oldMenu.remove(); const ob = v.querySelector('#mvMenuBg'); if (ob) ob.remove(); return; }
            const bg = document.createElement('div');
            bg.id = 'mvMenuBg'; bg.style.cssText = 'position:absolute;top:0;left:0;right:0;bottom:0;z-index:8;';
            const menu = document.createElement('div');
            menu.id = 'mvMenu'; menu.className = 'dots-dropdown-menu active'; menu.style.cssText = 'position:absolute;top:60px;right:8px;z-index:9;';
            menu.innerHTML = `
                <div class="dots-menu-item" data-act="share"><i class="fa-solid fa-share-nodes"></i> Share</div>
                <div class="dots-menu-item" data-act="star"><i class="fa-solid fa-star"></i> ${m.starred ? 'Unstar' : 'Star'}</div>
                <div class="dots-menu-item" data-act="show"><i class="fa-solid fa-message"></i> Show in chat</div>
                <div class="dots-menu-divider"></div>
                <div class="dots-menu-item danger" data-act="delete"><i class="fa-solid fa-trash"></i> Delete</div>
                <div class="dots-menu-item danger" data-act="report"><i class="fa-solid fa-flag"></i> Report</div>`;
            const closeMenu = () => { menu.remove(); bg.remove(); };
            bg.onclick = closeMenu;
            menu.onclick = (e) => {
                const row = e.target.closest('[data-act]'); if (!row) return;
                const act = row.dataset.act; closeMenu();
                activeTrayMsgId = id;
                if (act === 'share') {
                    const cu = items[cur()].mediaUrl;
                    if (navigator.share) navigator.share({ url: cu }).catch(() => {});
                    else { try { navigator.clipboard.writeText(cu); } catch (e2) {} vToast('Link copied'); }
                } else if (act === 'star') { trayStar(); vToast(m.starred ? 'Starred' : 'Removed from starred'); }
                else if (act === 'show') {
    v._closing = true;

    closeMediaViewer();

    setTimeout(() => {
        jumpToMessage(id);
    }, 150);
                }
                else if (act === 'delete') { if (confirm('Delete this message?')) { trayDelete(); v._closing = true; history.back(); } }
                else if (act === 'report') { vToast('Report sent'); }
            };
            v.appendChild(bg); v.appendChild(menu);
        };
        strip.addEventListener('click', (e) => { if (e.target.tagName === 'VIDEO') return; const bar = v.querySelector('#mvBar'); if (!bar) return; bar.style.display = bar.style.display === 'none' ? 'flex' : 'none'; });
        const capEl = v.querySelector('#mvCaption');
        if (capEl) {
            const ct = v.querySelector('#mvCapText'), more = v.querySelector('#mvCapMore');
            if (ct.scrollHeight > ct.clientHeight + 1) {
                more.style.display = 'block'; capEl.style.cursor = 'pointer';
                capEl.onclick = () => { ct.style.webkitLineClamp = 'unset'; ct.style.display = 'block'; ct.style.maxHeight = '38vh'; ct.style.overflowY = 'auto'; more.style.display = 'none'; };
            }
        }
        // Voice na view-once: yana yin playing kai tsaye idan viewer ya bude
        if (isVO && m.voice && m.voice.url) {
            __voAudio = new Audio(m.voice.url);
            __voAudio.play().catch(() => {});
        }
const closeViewerFromButton = () => {
            const viewer = document.getElementById('mediaViewer');
            if (!viewer) return;
            viewer._closing = true;
            closeMediaViewer();   // gives back its single history entry itself
        };

        const backButton = v.querySelector('#mvBack');
        if (backButton) {
            backButton.addEventListener('click', (event) => {
                event.preventDefault();
                event.stopPropagation();
                closeViewerFromButton();
            });
        }
        if (!(history.state && history.state.nxViewer)) history.pushState({ nxViewer: 1 }, '', location.href);
       if (!isVO) {
            const dock = document.getElementById('dockContainer');
            const inp = document.getElementById('dockInput');
            if (dock) {
                v._dockHome = dock.parentNode; v._dockNext = dock.nextSibling;
                v._ph = inp ? inp.placeholder : '';
                v.appendChild(dock);
                dock.style.zIndex = '6';
                if (inp) inp.placeholder = 'Reply';
                replyTarget = m; v._autoReply = m.id;
               if (window.visualViewport) {
                    v._vv = () => { const vv = window.visualViewport; const off = Math.max(0, window.innerHeight - vv.height - vv.offsetTop); dock.style.bottom = off + 'px'; const c = v.querySelector('#mvCaption'); if (c) c.style.bottom = (74 + off) + 'px'; };
                    window.visualViewport.addEventListener('resize', v._vv);
                    window.visualViewport.addEventListener('scroll', v._vv);
               }
            }
       }
        v._opts = opts;

        // Alama "Opened" bayan viewer ya zauna a allo (jinkiri don kada re-render ya raba shi)
        if (isVO && !mine) {
            setTimeout(() => {
                if (!document.getElementById('mediaViewer')) return;
                nxVoMark(id);
                if (groupSlug) {
                    groupRef().collection('messages').doc(id)
                        .update({ viewedBy: FieldValue.arrayUnion(currentUsername) })
                        .catch(e => console.error('view-once mark failed:', e));
                }
            }, 1500);
            }
    } catch (err) {
        console.error('openMediaViewer error:', err);
        closeMediaViewer();
        showToast('Could not open: ' + (err && err.message ? err.message : 'error'), 'fa-triangle-exclamation');
    }
}
        function openViewOnce(id) { openMediaViewer(id, 0, { viewOnce: true }); }
                if (!window.__nxViewerBound) {
            window.__nxViewerBound = true;
            window.NexusOverlay = window.NexusOverlay || {};
            const prevOpen = window.NexusOverlay.isOpen;
            window.NexusOverlay.isOpen = function () { return !!document.getElementById('mediaViewer') || !!window.__nxSkipViewerPop || (prevOpen ? prevOpen.apply(this, arguments) : false); };
            
            window.addEventListener('popstate', function (e) {
               if (window.__nxSkipViewerPop) {
                    // keep the flag up until every popstate listener (incl. the router's) has seen it
                    setTimeout(function () { window.__nxSkipViewerPop = false; }, 0);
                    e.stopImmediatePropagation();
                    e.preventDefault();
                    return;
               }
                const v = document.getElementById('mediaViewer');
                if (!v) return;
                // TSAYAR DA ROUTER DAGA FITA: Wannan yana hana router daga daukar popstate na viewer a matsayin fita daga group
                e.stopImmediatePropagation();
                e.preventDefault();
                v._closing = true;
                setTimeout(function () { 
                    closeMediaViewer(true);
                    if (typeof renderChatFlow === 'function') {
                        const cf = document.getElementById('chat-flow');
                        const y = window.scrollY, ct = cf ? cf.scrollTop : 0;
                        renderChatFlow();
                        window.scrollTo(0, y); if (cf) cf.scrollTop = ct;
                    }
                }, 0);
            }, true);
                }
   
        let pendingMedia = [];
        function addPendingMedia(info) {
            const p = { id: 'p' + Date.now() + Math.random().toString(36).slice(2, 6), localUrl: info.localUrl, localUrls: info.localUrls || null, text: info.text || '', viewOnce: !!info.viewOnce, state: 'sending', time: new Date() };
            pendingMedia.push(p);
            renderChatFlow();
            return {
                id: p.id,
                sent: () => { if (!groupSlug) removePendingMedia(p.id); else setTimeout(() => removePendingMedia(p.id), 20000); },
                fail: () => { p.state = 'failed'; renderChatFlow(); }
            };
        }
        function removePendingMedia(id) {
            const n = pendingMedia.length;
            pendingMedia = pendingMedia.filter(p => p.id !== id);
            if (pendingMedia.length !== n) renderChatFlow();
        }
      function renderChatFlow() {
            const flow = document.getElementById('chat-flow');
            if (!flow) return;
            const seenIds = new Set(chatMessages.map(x => x.clientId).filter(Boolean));
            pendingMedia = pendingMedia.filter(p => !seenIds.has(p.id));
            // chat messages + small "posted in the feed" rows, merged by time
            const items = chatMessages.map(m => ({ kind: 'msg', m: m, t: +m.time }));
            nxChatPostEvents().forEach(p => items.push({ kind: 'post', p: p, t: +p.time }));
            items.sort((a, b) => a.t - b.t);
            let html = '';
            let lastDay = null;
            let lastSender = null;
            items.forEach((it, i) => {
                const when = it.kind === 'msg' ? it.m.time : it.p.time;
                const dayLbl = fmtDayLabel(when);
                if (dayLbl !== lastDay) { html += `<div class="day-divider"><span>${dayLbl}</span></div>`; lastDay = dayLbl; lastSender = null; }
                if (it.kind === 'post') { html += nxThreadCardHTML(it.p); lastSender = null; return; }
                const m = it.m;
                if (m.sys) { html += '<div class="day-divider"><span>' + escapeHtml(m.text) + '</span></div>'; lastSender = null; return; }
                const grouped = lastSender === m.from && !m.replyTo && !m.forwarded;
                const nxItem = items[i + 1];
                const nx = (nxItem && nxItem.kind === 'msg') ? nxItem.m : null;
                const nextGrouped = !!nx && nx.from === m.from && !nx.replyTo && !nx.forwarded && fmtDayLabel(nx.time) === dayLbl;
                const pos = grouped ? (nextGrouped ? 'middle' : 'last') : (nextGrouped ? 'first' : 'single');
                html += renderChatMessage(m, grouped, pos);
                lastSender = m.from;
            });
            pendingMedia.forEach(p => {
                html += renderChatMessage({ id: p.id, from: 'me', image: p.localUrls ? null : p.localUrl, pendingUrls: p.localUrls, text: p.text, time: p.time, reactions: {}, status: 'sending', pendingState: p.state, viewOnce: p.viewOnce }, false, 'single');
            });
            flow.innerHTML = html;
            if (typingIndicatorActive) flow.insertAdjacentHTML('beforeend', typingRowHTML());
            flow.scrollTop = flow.scrollHeight;
            renderPinnedBar();
      }

        function detectLinkSafety(text) {
            if (!text) return '';
            const hasLink = /https?:\/\/|www\./i.test(text);
            if (!hasLink) return '';
            const suspicious = /bit\.ly|free-?money|claim.*prize|verify.*account.*now|win.*lottery/i.test(text);
            return suspicious
                ? `<div class="msg-safety-badge warn"><i class="fa-solid fa-triangle-exclamation"></i> Nexus Safety Scan flagged this link as risky</div>`
                : `<div class="msg-safety-badge"><i class="fa-solid fa-shield-halved"></i> Link scanned — looks safe</div>`;
        }

        const NX_TICK_SVG = '<svg viewBox="0 0 16 10" aria-hidden="true"><path d="M1 5.2l3 3L10.3 1.4M6 7.8l1 1L14.3 1.4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        const NX_CLOCK_SVG = '<svg viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="4.8" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M6 3.4V6l1.8 1.1" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>';
        function renderChatMessage(m, grouped, pos) {
            const isOut = m.from === 'me';
            const reactionsHtml = Object.keys(m.reactions || {}).length
                ? `<div class="msg-reactions">${Object.entries(m.reactions).map(([e,c]) => `<span class="msg-reaction-pill">${e} ${c}</span>`).join('')}</div>` : '';
            const replyHtml = m.replyTo ? (() => {
                const rt = chatMessages.find(x => x.id === m.replyTo);
                if (!rt) return '';
                const rm = (rt.mediaArr && rt.mediaArr[0]) || (rt.image ? { type: 'image', mediaUrl: rt.image } : rt.video ? { type: 'video', mediaUrl: rt.video } : null);
                const rmCount = (rt.mediaArr && rt.mediaArr.length > 1) ? rt.mediaArr.length : 0;
                const label = rt.text ? escapeHtml(rt.text) : rt.voice ? '🎤 Voice message' : rm ? (rm.type === 'video' ? 'Video' : (rmCount ? rmCount + ' Photos' : 'Photo')) : rt.postRef ? ('Post by @' + escapeHtml(rt.postRef.username || '')) : '';
                const icon = rm ? `<i class="fa-solid ${rm.type === 'video' ? 'fa-video' : 'fa-camera'}"></i>` : '';
                const thumb = (rm && !rt.viewOnce) ? `<span class="rq-thumb">${rm.type === 'video' ? `<video src="${rm.mediaUrl}#t=0.1" preload="metadata" muted playsinline></video>` : `<img src="${rm.mediaUrl}" alt="">`}</span>` : '';
                return `<div class="msg-reply-quote" onclick="event.stopPropagation(); jumpToMessage('${rt.id}')"><span class="rq-main"><span class="rq-name">${rt.from === 'me' ? 'You' : rt.name}</span><span class="rq-text">${icon} ${label}</span></span>${thumb}</div>`;
            })() : '';
            const fwdHtml = m.forwarded ? `<div class="msg-forwarded-tag"><i class="fa-solid fa-share"></i> Forwarded</div>` : '';
            const voiceHtml = m.voice ? `
                <div class="voice-card">
                    <button class="play-btn" onclick="${m.voice.url ? `playVoiceMsg(this, '${m.voice.url}')` : `showToast('Playing voice message...', 'fa-play')`}"><i class="fa-solid fa-play"></i></button>
                    <div class="waveform">${[8,16,12,20,10,14,6,18,9].map(h => `<bar style="height:${h}px"></bar>`).join('')}</div>
                    <span class="speed-btn" onclick="this.textContent = this.textContent==='1x' ? '1.5x' : this.textContent==='1.5x' ? '2x' : '1x'">1x</span>
                </div>` : '';
            const safetyHtml = detectLinkSafety(m.text);
            const starFlag = m.starred ? `<i class="fa-solid fa-star msg-star-flag"></i>` : '';
            const ticks = isOut ? (m.status === 'sending' ? `<span class="msg-ticks sending">${NX_CLOCK_SVG}</span>` : `<span class="msg-ticks ${m.status === 'read' ? 'read' : ''}">${NX_TICK_SVG}</span>`) : '';
            const timeStr = fmtClockTime(m.time);

            // ---- media (same structure as chat-interior: edge-to-edge media-wrap, time overlay, caption below) ----
            const hasGrid = !!((m.mediaArr && m.mediaArr.length) || (m.pendingUrls && m.pendingUrls.length));
            const isVO = !!(m.viewOnce && (m.image || m.video));
            const hasMedia = hasGrid || !!(m.image || m.video);
            const capText = m.text || '';
            const timeOverlay = capText ? '' : `<span class="media-time-overlay">${timeStr}${ticks}</span>`;
            const pendOverlay = m.pendingState === 'sending' ? '<div class="media-sending"><div class="media-spinner"></div></div>'
                : (m.pendingState === 'failed' ? '<div class="media-sending media-failed">Failed — tap to remove</div>' : '');
            const openFn = (i) => m.pendingState === 'failed' ? `removePendingMedia('${m.id}')` : `openMediaViewer('${m.id}', ${i})`;
            let mediaHtml = '';
            if (isVO) {
                const label = m.image ? 'Photo' : 'Video';
                const voDone = !isOut && (((m.viewedBy || []).indexOf(currentUsername) !== -1) || nxVoOpened(m.id));
                const clickable = m.pendingState === 'failed' ? `onclick="removePendingMedia('${m.id}')"` : (m.pendingState === 'sending' || voDone ? '' : `onclick="openViewOnce('${m.id}')"`);
                const text = m.pendingState === 'sending' ? 'Sending…' : m.pendingState === 'failed' ? 'Failed — tap to remove' : voDone ? 'Opened' : label;
                mediaHtml = `<div class="vo-tile ${voDone ? 'vo-dead' : ''}" ${clickable}><span class="vo-ico">1</span><span class="vo-label">${text}</span><span class="vo-time">${timeStr}${ticks}</span></div>`;
            } else if (hasGrid) {
                const items = (m.mediaArr && m.mediaArr.length) ? m.mediaArr : m.pendingUrls.map(u => ({ type: 'image', mediaUrl: u }));
                const n = items.length;
                const cls = n === 1 ? 'n1' : n === 2 ? 'n2' : n === 3 ? 'n3' : 'n4plus';
                const shown = cls === 'n4plus' ? items.slice(0, 4) : items;
                const extra = n > 4 ? n - 4 : 0;
                const cells = shown.map((it, i) => {
                    const isVideo = it.type === 'video';
                    const el = isVideo ? `<video src="${it.mediaUrl}#t=0.1" preload="metadata" muted playsinline style="pointer-events:none;"></video>` : `<img src="${it.mediaUrl}" alt="">`;
                    const badge = isVideo ? '<span class="video-indicator"><i class="fa-solid fa-video"></i></span>' : '';
                    const more = (extra > 0 && i === 3) ? `<div class="more-overlay">+${extra}</div>` : '';
                    return `<div class="gi" onclick="${openFn(i)}">${el}${badge}${more}</div>`;
                }).join('');
                mediaHtml = `<div class="img-grid ${cls}">${cells}${timeOverlay}${pendOverlay}</div>`;
            } else if (m.image) {
                mediaHtml = `<div class="media-wrap" onclick="${openFn(0)}"><img src="${m.image}" alt="">${timeOverlay}${pendOverlay}</div>`;
            } else if (m.video) {
                mediaHtml = `<div class="media-wrap" onclick="${openFn(0)}"><video src="${m.video}#t=0.1" preload="metadata" muted playsinline style="pointer-events:none;"></video><span class="video-indicator"><i class="fa-solid fa-video"></i></span>${timeOverlay}${pendOverlay}</div>`;
            }

            const postRefHtml = m.postRef ? nxPostRefCardHTML(m.postRef) : '';
            const feedTagHtml = m.feedPostId ? `<div class="msg-feed-tag" onclick="event.stopPropagation(); nxFocusPostInFeed('${escapeHtml(m.feedPostId)}')"><i class="fa-solid fa-newspaper"></i> Posted to feed</div>` : '';

            const headerHtml = (!isOut && !grouped) ? `
                <div class="msg-header">
                    <span class="sender-name">${m.name} ${m.verified ? `<i class="fa-solid fa-circle-check" style="color:var(--neon-cyan); font-size:11px;"></i>` : ''}</span>
                    <span class="role-tag ${m.roleClass}">${m.role}</span>
                </div>` : '';

            const bodyHtml = hasMedia
                ? `${fwdHtml}${replyHtml}${isVO ? '' : voiceHtml}${mediaHtml}${(capText && !isVO) ? `<div class="media-caption">${escapeHtml(capText)}<span class="msg-time-inline">${timeStr}${ticks}</span></div>` : ''}${feedTagHtml}`
                : `${fwdHtml}${replyHtml}${postRefHtml}${escapeHtml(m.text || '')}${voiceHtml}${safetyHtml}${feedTagHtml}<span class="msg-time-inline">${timeStr}${ticks}</span>`;

            return `
            <div class="msg-row ${isOut ? 'outgoing' : 'incoming'} ${grouped ? 'grouped-follow' : ''} pos-${pos || 'single'}" data-id="${m.id}" style="position:relative;" onmousedown="pressStart('${m.id}')" onmouseup="pressEnd()" onmouseleave="pressEnd()" ontouchstart="pressStart('${m.id}')" ontouchend="pressEnd()">
               ${!isOut ? (m.avatar ? `<img class="msg-avatar" src="${m.avatar}" alt="">` : `<span class="msg-avatar msg-avatar-empty"></span>`) : ''}
                <div class="msg-card ${(hasMedia && !isVO) ? 'media-card' : ''}">
                    ${starFlag}
                    ${headerHtml}
                    <div class="msg-body">
                     ${bodyHtml}
                    </div>
                    ${reactionsHtml}
                </div>
            </div>`;
        }

        let pressTimer = null;
        function pressStart(id) { pressTimer = setTimeout(() => openMsgTray(id), 420); }
        function pressEnd() { clearTimeout(pressTimer); }

        function openMsgTray(id) {
            activeTrayMsgId = id;
            const m = chatMessages.find(x => x.id === id);
            if (!m) return;
            document.getElementById('trayEmojiRow').innerHTML = ['👍','❤️','😂','😮','😢','🙏'].map(e => `<span onclick="reactToMessage('${id}','${e}')">${e}</span>`).join('');
            document.getElementById('trayStarLabel').textContent = m.starred ? 'Unstar' : 'Star';
            document.getElementById('trayPinLabel').textContent = (pinnedMessageId === id) ? 'Unpin' : 'Pin';
            const pfAct = document.getElementById('trayPostFeedAction');
            if (pfAct) {
                pfAct.style.display = nxCanPostToFeed(m) ? '' : 'none';
                const pfLbl = document.getElementById('trayPostFeedLabel');
                if (pfLbl) pfLbl.textContent = m.feedPostId ? 'View feed post' : 'Post to feed';
            }
            const tray = document.getElementById('msgActionTray');
            const row = document.querySelector(`.msg-row[data-id="${id}"]`);
            const rect = row.getBoundingClientRect();
            tray.style.top = Math.min(rect.top, window.innerHeight - 340) + 'px';
            tray.style.left = (m.from === 'me' ? Math.max(rect.right - 210, 10) : rect.left) + 'px';
            tray.classList.add('active');
            document.getElementById('msgActionBackdrop').classList.add('active');
            if (navigator.vibrate) navigator.vibrate(15);
        }
        function closeMsgTray() {
            document.getElementById('msgActionTray').classList.remove('active');
            document.getElementById('msgActionBackdrop').classList.remove('active');
        }
        function reactToMessage(id, emoji) {
            const m = chatMessages.find(x => x.id === id);
            if (!m) return;
            m.reactions = m.reactions || {};
            const prev = m.myReaction;
            if (prev) {
                m.reactions[prev] = (m.reactions[prev] || 1) - 1;
                if (m.reactions[prev] <= 0) delete m.reactions[prev];
            }
            if (prev === emoji) { m.myReaction = null; }
            else { m.reactions[emoji] = (m.reactions[emoji] || 0) + 1; m.myReaction = emoji; }
            closeMsgTray();
            renderChatFlow();
        }
        function trayReply() {
            const m = chatMessages.find(x => x.id === activeTrayMsgId);
            if (!m) return;
            replyTarget = m;
            document.getElementById('rcName').textContent = m.from === 'me' ? 'You' : m.name;
            pendingPostRef = null; pendingThreadPostId = null;
            document.getElementById('rcText').textContent = m.text || (m.voice ? '🎤 Voice message' : m.postRef ? ('Post by @' + (m.postRef.username || '')) : 'Media');
            document.getElementById('replyComposerBar').classList.add('active');
            document.getElementById('dockInput').focus();
            closeMsgTray();
        }
        function cancelReply() { replyTarget = null; pendingPostRef = null; pendingThreadPostId = null; document.getElementById('replyComposerBar').classList.remove('active'); const _di = document.getElementById('dockInput'); if (_di && _di.placeholder === 'Write a comment…') _di.placeholder = 'Message...'; }
        function trayForward() {
            const m = chatMessages.find(x => x.id === activeTrayMsgId);
            closeMsgTray();
            if (!m) return;
            const fwd = { ...m, id: 'c' + Date.now(), from: 'me', time: new Date(), forwarded: true, replyTo: null, reactions: {}, status: 'sent', feedPostId: null };
            chatMessages.push(fwd);
            renderChatFlow();
            showToast('Message forwarded', 'fa-share');
        }
        function trayCopy() {
            const m = chatMessages.find(x => x.id === activeTrayMsgId);
            closeMsgTray();
            if (!m) return;
            if (navigator.clipboard && m.text) navigator.clipboard.writeText(m.text).catch(() => {});
            showToast('Message copied', 'fa-copy');
        }
        function trayStar() {
            const m = chatMessages.find(x => x.id === activeTrayMsgId);
            closeMsgTray();
            if (!m) return;
            m.starred = !m.starred;
            renderChatFlow();
            showToast(m.starred ? 'Message starred' : 'Removed from starred', 'fa-star');
        }
        function trayPin() {
            const id = activeTrayMsgId;
            closeMsgTray();
            if (!nxCanPin()) return;
            if (pinnedMessageId === id) { nxDoUnpin(); return; }
            openPinDialog(id, 'message');
        }
        function trayDelete() {
            const id = activeTrayMsgId;
            closeMsgTray();
            chatMessages = chatMessages.filter(x => x.id !== id);
            if (pinnedMessageId === id) pinnedMessageId = null;
            renderChatFlow();
            showToast('Message deleted', 'fa-trash');
        }
        let pinExpiresAt = 0, pinChosenMs = 604800000, pinTargetId = null, pinTargetKind = 'message';
        function nxHasPin() { return !!(pinnedMessageId || pinnedPost); }
        function nxExpirePinIfNeeded() {
            if (nxHasPin() && pinExpiresAt && Date.now() > pinExpiresAt) { pinnedMessageId = null; pinnedPost = null; pinExpiresAt = 0; }
        }
        function nxCanPin() {
            if (groupSlug && !isGroupAdmin) { showToast('Only group admins can pin — a pin is shared with every member', 'fa-lock'); return false; }
            return true;
        }
        function nxGroupCanPin() { return !groupSlug || !!isGroupAdmin; }
        function renderPinnedBar() {
            const bar = document.getElementById('pinnedBar');
            nxExpirePinIfNeeded();
            nxRenderFeedPinnedStrip();
            if (!bar) return;
            if (!nxHasPin()) { bar.classList.remove('active'); return; }
            let title, first = null, viewOnce = false;
            if (pinnedPost) {
                title = 'Post · ' + pinnedPost.title;
                first = pinnedPost.thumb ? { type: pinnedPost.thumbType || 'image', mediaUrl: pinnedPost.thumb } : null;
            } else {
                const m = chatMessages.find(x => x.id === pinnedMessageId);
                if (!m) { bar.classList.remove('active'); return; }
                first = (m.mediaArr && m.mediaArr[0]) || (m.image ? { type: 'image', mediaUrl: m.image } : m.video ? { type: 'video', mediaUrl: m.video } : null);
                viewOnce = !!m.viewOnce;
                title = m.text ? m.text
                    : (m.mediaArr && m.mediaArr.length > 1) ? (m.mediaArr.length + ' Photos')
                    : m.image ? 'Photo' : m.video ? 'Video' : m.voice ? 'Voice message'
                    : m.postRef ? ('Post by @' + (m.postRef.username || '')) : 'Message';
            }
            document.getElementById('pinnedBarText').textContent = title;
            let th = document.getElementById('pinnedBarThumb');
            if (!th) { th = document.createElement('div'); th.id = 'pinnedBarThumb'; th.className = 'pb-thumb'; bar.appendChild(th); }
            th.style.display = (first && !viewOnce) ? 'block' : 'none';
            th.innerHTML = (first && !viewOnce) ? (first.type === 'video' ? `<video src="${first.mediaUrl}#t=0.1" preload="metadata" muted playsinline></video>` : `<img src="${first.mediaUrl}" alt="">`) : '';
            const isChatMode = document.getElementById('chat-flow').style.display !== 'none';
            bar.classList.toggle('active', isChatMode);
        }
           function scrollToPinned() {
            if (pinnedPost) { nxFocusPostInFeed(pinnedPost.id); return; }
            if (!pinnedMessageId) return;
            const row = document.querySelector(`.msg-row[data-id="${pinnedMessageId}"]`);
            if (row) row.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        function nxDoUnpin() {
            if (!nxCanPin()) return;
            const wasPost = !!pinnedPost;
            pinnedMessageId = null; pinnedPost = null; pinExpiresAt = 0;
            nxPersistPin();
            renderChatFlow();
            nxRepaintFeedPins();
            showToast(wasPost ? 'Post unpinned' : 'Message unpinned', 'fa-circle-check');
        }
        function unpinMessage() { nxDoUnpin(); }
        function nxEnsurePinUi() {
            const host = document.getElementById('msgActionTray').parentElement;
            if (!document.getElementById('pinDlgBackdrop')) {
                host.insertAdjacentHTML('beforeend', `
                <div id="pinDlgBackdrop"><div class="pin-dlg">
                    <div class="pin-dlg-title">Choose how long your pin lasts</div>
                    <div class="pin-dlg-sub">You can unpin at any time.</div>
                    <div class="pin-opt" data-ms="86400000"><span class="pin-radio"></span><span>24 hours</span></div>
                    <div class="pin-opt on" data-ms="604800000"><span class="pin-radio"></span><span>7 days</span></div>
                    <div class="pin-opt" data-ms="2592000000"><span class="pin-radio"></span><span>30 days</span></div>
                    <div class="pin-dlg-actions"><span id="pinDlgCancel">Cancel</span><span id="pinDlgOk">Pin</span></div>
                </div></div>
                <div class="dots-menu-backdrop" id="pinMenuBackdrop"></div>
                <div class="dots-dropdown-menu" id="pinMenu">
                    <div class="dots-menu-item" id="pinMenuUnpin">Unpin</div>
                    <div class="dots-menu-item" id="pinMenuGo">Go to message</div>
                </div>`);
                const bd = document.getElementById('pinDlgBackdrop');
                bd.addEventListener('click', (e) => { if (e.target === bd) closePinDialog(); });
                bd.querySelectorAll('.pin-opt').forEach(o => o.addEventListener('click', () => {
                    bd.querySelectorAll('.pin-opt').forEach(x => x.classList.remove('on'));
                    o.classList.add('on'); pinChosenMs = +o.dataset.ms;
                }));
                document.getElementById('pinDlgCancel').addEventListener('click', closePinDialog);
                document.getElementById('pinDlgOk').addEventListener('click', confirmPin);
                document.getElementById('pinMenuBackdrop').addEventListener('click', closePinMenu);
                document.getElementById('pinMenuUnpin').addEventListener('click', () => { closePinMenu(); nxDoUnpin(); });
                document.getElementById('pinMenuGo').addEventListener('click', () => { closePinMenu(); scrollToPinned(); });
            }
            const bar = document.getElementById('pinnedBar');
            if (bar) bar.onclick = openPinMenu;
        }
        function openPinDialog(id, kind) {
            nxEnsurePinUi();
            pinTargetId = id; pinTargetKind = kind || 'message'; pinChosenMs = 604800000;
            const bd = document.getElementById('pinDlgBackdrop');
            bd.querySelectorAll('.pin-opt').forEach(x => x.classList.toggle('on', +x.dataset.ms === pinChosenMs));
            bd.classList.add('active');
        }
        function closePinDialog() { const bd = document.getElementById('pinDlgBackdrop'); if (bd) bd.classList.remove('active'); }
        function confirmPin() {
            const label = { 86400000: '24 hours', 604800000: '7 days', 2592000000: '30 days' }[pinChosenMs] || '7 days';
            if (!nxCanPin()) { closePinDialog(); return; }
            if (pinTargetKind === 'post') {
                const p = nxPostIndex[pinTargetId];
                if (!p) { closePinDialog(); showToast('That post is no longer available', 'fa-circle-info'); return; }
                pinnedMessageId = null;
                pinnedPost = { id: p.id, title: nxShortTitle(p), thumb: p.mediaUrl || '', thumbType: p.mediaType || 'image' };
            } else {
                pinnedPost = null;
                pinnedMessageId = pinTargetId;
            }
            pinExpiresAt = Date.now() + pinChosenMs;
            closePinDialog();
            nxPersistPin();
            renderChatFlow();
            nxRepaintFeedPins();
            showToast((pinnedPost ? 'Post' : 'Message') + ' pinned for ' + label, 'fa-circle-check');
        }
        function openPinMenu() {
            if (!pinnedMessageId) return;
            nxEnsurePinUi();
            const bar = document.getElementById('pinnedBar');
            const menu = document.getElementById('pinMenu');
            const goItem = document.getElementById('pinMenuGo');
            if (goItem) goItem.textContent = pinnedPost ? 'Go to post' : 'Go to message';
            menu.style.top = (bar.getBoundingClientRect().bottom + 6) + 'px';
            menu.classList.add('active');
            document.getElementById('pinMenuBackdrop').classList.add('active');
        }
        function closePinMenu() {
            document.getElementById('pinMenu').classList.remove('active');
            document.getElementById('pinMenuBackdrop').classList.remove('active');
        }
        let typingIndicatorActive = false;
        function typingRowHTML() {
            return `<div class="typing-row" id="typingRow"><div class="typing-bubble"><div class="dot"></div><div class="dot"></div><div class="dot"></div></div></div>`;
        }
        function simulateIncomingTyping() {
            typingIndicatorActive = true;
            const flow = document.getElementById('chat-flow');
            flow.insertAdjacentHTML('beforeend', typingRowHTML());
            flow.scrollTop = flow.scrollHeight;
        }
        function stopIncomingTyping() {
            typingIndicatorActive = false;
            const row = document.getElementById('typingRow');
            if (row) row.remove();
        }

        function openChatSearch() {
            document.getElementById('chatSearchOverlay').classList.add('active');
            document.getElementById('chatSearchInput').value = '';
            document.getElementById('chatSearchInput').placeholder = 'Search chat & posts...';
            document.getElementById('chatSearchResults').innerHTML = '';
            setTimeout(() => document.getElementById('chatSearchInput').focus(), 150);
        }
        function closeChatSearch() { document.getElementById('chatSearchOverlay').classList.remove('active'); }
        function nxHighlight(text, q) {
            const re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
            return String(text).split(re).map((part, i) => i % 2 === 1 ? '<mark>' + escapeHtml(part) + '</mark>' : escapeHtml(part)).join('');
        }
        function runChatSearch(q) {
            const box = document.getElementById('chatSearchResults');
            const term = (q || '').trim();
            if (!term) { box.innerHTML = ''; return; }
            const needle = term.toLowerCase();
            const hits = [];
            chatMessages.forEach(m => {
                if (m.text && m.text.toLowerCase().includes(needle)) {
                    hits.push({ kind: 'chat', id: m.id, name: m.from === 'me' ? 'You' : (m.name || 'Member'), text: m.text, time: m.time });
                }
            });
            Object.keys(nxPostIndex).forEach(k => {
                const p = nxPostIndex[k];
                const hay = ((p.text || '') + ' ' + (p.username || '') + ' ' + (p.fullName || '')).toLowerCase();
                if (hay.includes(needle)) {
                    hits.push({
                        kind: 'post', id: p.id,
                        name: p.fullName ? (p.fullName + ' (@' + p.username + ')') : ('@' + p.username),
                        text: p.text || (p.mediaUrl ? (p.mediaType === 'video' ? '🎥 Video post' : '📷 Photo post') : 'Post'),
                        time: p.time
                    });
                }
            });
            hits.sort((a, b) => +b.time - +a.time);
            box.innerHTML = hits.length ? hits.map(h => {
                const go = h.kind === 'chat' ? `closeChatSearch(); jumpToMessage('${escapeHtml(h.id)}')` : `closeChatSearch(); nxFocusPostInFeed('${escapeHtml(h.id)}')`;
                const snip = h.text.length > 220 ? h.text.slice(0, 220) + '…' : h.text;
                return `
                <div class="search-result-row" onclick="${go}">
                    <div class="sr-name">${escapeHtml(h.name)} <span class="sr-tag ${h.kind}">${h.kind === 'chat' ? 'Chat' : 'Post'}</span></div>
                    <div class="sr-text">${nxHighlight(snip, term)}</div>
                </div>`;
            }).join('') : `<p style="color:var(--text-sub); font-size:12.5px; text-align:center; padding:20px;">No results found</p>`;
        }
        function jumpToMessage(id) {
            switchMode('chat');
            setTimeout(() => {
                const row = document.querySelector(`.msg-row[data-id="${id}"]`);
                if (row) { row.scrollIntoView({ behavior: 'smooth', block: 'center' }); row.style.background = 'rgba(253,224,141,0.12)'; setTimeout(() => row.style.background = '', 1200); }
            }, 80);
        }

        // ============================================================
        // 4. TYPING BAR — slim redesign + high-impact quick actions
        // ============================================================
        function handleDockInput(el) {
            el.style.height = 'auto';
            el.style.height = (el.scrollHeight) + 'px';

            const suggestChip = document.getElementById('smartSuggestChip');
            if (!suggestChip) return;
            if (el.value.trim().length > 0) {
                const s = smartSuggestFor(el.value);
                if (s) { document.getElementById('smartSuggestText').textContent = s; suggestChip.style.display = 'flex'; }
                else suggestChip.style.display = 'none';
            } else {
                suggestChip.style.display = 'none';
            }
        }
        function smartSuggestFor(draft) {
            const t = draft.trim().toLowerCase();
            if (t.endsWith('?')) return 'Ask & get an instant AI-suggested reply';
            if (t.length > 2 && t.length < 40) return 'Add more detail ✍️';
            return null;
        }
        function useSmartSuggestion() {
            const input = document.getElementById('dockInput');
            input.value += ' ';
            handleDockInput(input);
            input.focus();
        }

        function triggerAttach(kind) {
            switch (kind) {
                case 'image':
                case 'camera': {
                    const url = prompt('Paste an image URL (or cancel):');
                    if (url) pushOutgoingMessage({ image: url, text: '' });
                    break;
                }
                case 'document':
                    pushOutgoingMessage({ text: '📄 Document.pdf — 1.2MB' });
                    showToast('File sent', 'fa-file');
                    break;
                case 'location':
                    pushOutgoingMessage({ text: '📍 Shared current location (Live Location)' });
                    break;
                case 'pay':
                    openPaySheet();
                    break;
                case 'sos':
                    triggerSOS();
                    break;
                case 'contact':
                    pushOutgoingMessage({ text: '👤 Contact Card: Ali_Developer' });
                    break;
            }
        }
        function pushOutgoingMessage(extra) {
            if (groupSlug) {
                sendRealGroupMessage(extra);
                return;
            }
            const m = { id: 'c' + Date.now(), from: 'me', time: new Date(), reactions: {}, starred: false, status: 'sent', ...extra };
            if (replyTarget) { m.replyTo = replyTarget.id; cancelReply(); }
            chatMessages.push(m);
            renderChatFlow();
            setTimeout(() => { m.status = 'read'; renderChatFlow(); }, 1400);
        }
        // "Most active" in the Groups Directory: stamp the group at most once a minute from this device.
        let nxLastActStamp = 0;
        function nxTouchGroupActivity() {
            if (Date.now() - nxLastActStamp < 60000) return;
            nxLastActStamp = Date.now();
            groupRef().update({ lastActivityAt: FieldValue.serverTimestamp() }).catch(() => {});
        }
        async function sendRealGroupMessage(extra) {
            const gxKind = gxKindOf(extra);
            const gxG = gxGate('chat', gxKind);
            if (!gxG && fm.urgentUntil && fm.urgentUntil > Date.now()) { extra = Object.assign({ urgent: true }, extra || {}); fm.urgentUntil = 0; }
            if (gxG) { gxShowNotice(gxG, 3000); return; }
            const replyToId = replyTarget ? replyTarget.id : null;
            if (replyTarget) cancelReply();
            try {
                const authUser = await nxGrpAuthPromise;
                if (!authUser) { showToast('You need to be signed in', 'fa-triangle-exclamation'); return; }
                await groupRef().collection('messages').add(Object.assign({
                    senderUsername: currentUsername,
                    timestamp: FieldValue.serverTimestamp(),
                    replyTo: replyToId,
                    kind: gxKind
                }, extra));
                gx.lastSent.chat = Date.now();
                gsCountPost('chat');
                nxTouchGroupActivity();
            } catch (e) {
                console.error('sendRealGroupMessage error:', e);
                showToast('Could not send — try again', 'fa-triangle-exclamation');
            }
        }
        function loadRealChatMessages() {
            if (groupMessagesUnsub) return; // already listening
            groupMessagesUnsub = groupRef().collection('messages').orderBy('timestamp', 'asc').onSnapshot(snapshot => {
               dg('group', 'LIVE messages snapshot', { n: snapshot.size, fromCache: !!(snapshot.metadata && snapshot.metadata.fromCache) });
               if (snapshot.metadata && snapshot.metadata.fromCache && snapshot.empty) return; // offline: keep what is on screen
               chatMessages = snapshot.docs.map(d => {
                    const data = d.data();
                    return {
                        id: d.id,
                        from: data.senderUsername === currentUsername ? 'me' : 'them',
                        name: data.senderUsername,
                        role: (groupData && groupData.creatorUsername === data.senderUsername) ? 'Owner' : 'Member',
                        roleClass: 'role-member',
                        verified: false,
                        avatar: data.senderAvatar || '',
                        text: data.text || '',
                        image: data.image || null,
                        clientId: data.clientId || null,
                        video: data.video || null,
                        mediaArr: data.mediaArr || null,
                        voice: data.voice || null,
                        viewOnce: !!data.viewOnce,
                        viewedBy: data.viewedBy || [],
                        time: data.timestamp && data.timestamp.toDate ? data.timestamp.toDate() : new Date(),
                        reactions: {},
                        starred: false,
                        replyTo: data.replyTo || null,
                        sys: data.sys === true,
                        type: data.type || null,
                        postRef: data.postRef || null,
                        feedPostId: data.feedPostId || null,
                        status: 'read'
                    };
                });
                nxCachePut('m', chatMessages.slice(-80).map(m => ({ ...m, time: +m.time })));
                nxUpdateBadges();
                nxRefreshGiMediaIfOpen();
                renderChatFlow();
            }, err => console.error('group messages listener error:', err));
        }
        function sendDockMessage() {
           if (typeof captionModeActive !== 'undefined' && captionModeActive) { confirmCaptionSend(); return; }
            const input = document.getElementById('dockInput');
            const text = input.value.trim();
            if (pendingThreadPostId) { // a COMMENT on the post (not a chat message)
                if (!text) return;
                const tid = pendingThreadPostId;
                cancelReply();
                nxSendThreadComment(tid, text);
                input.value = '';
                handleDockInput(input);
                return;
            }
            const postRef = pendingPostRef;
            if (!text && !postRef) return;
            if (postRef) {
                pendingPostRef = null;
                document.getElementById('replyComposerBar').classList.remove('active');
                pushOutgoingMessage({ text: text, type: 'post_ref', postRef: postRef, preview: '📰 Post by @' + (postRef.username || '') });
            } else {
                pushOutgoingMessage({ text });
            }
           const _mv = document.getElementById('mediaViewer');
if (_mv) {
    _mv._closing = true;
    closeMediaViewer();
    showToast('Sending reply…', 'fa-paper-plane');
}
            input.value = '';
            handleDockInput(input);
           const _sc = document.getElementById('smartSuggestChip'); if (_sc) _sc.style.display = 'none'; 
        }
        
        // ---- HIGH-IMPACT: in-chat Escrow payment ----
        async function openPaySheet() {
            await nxEnsureMembers();
            const sel = document.getElementById('payRecipient');
            sel.innerHTML = groupMembers.filter(m => m.name !== 'You' && m.username !== currentUsername).map(m => `<option value="${escapeHtml(m.username || m.name)}">${escapeHtml(m.name)}</option>`).join('');
            document.getElementById('payAmount').value = '';
            document.getElementById('payNote').value = '';
            openSheetEl('paySheet');
        }
        function submitEscrowPayment() {
            const to = document.getElementById('payRecipient').value;
            const amount = document.getElementById('payAmount').value.trim();
            const note = document.getElementById('payNote').value.trim();
            if (!amount) { showToast('Enter an amount first', 'fa-triangle-exclamation'); return; }
            closeSheet('paySheet');
            pushOutgoingMessage({ text: `🔒 Escrow payment of ${amount} sent to ${to}${note ? ' — ' + note : ''}. Funds released only after confirmation.` });
            showToast('Payment locked in Escrow', 'fa-vault');
        }

        // ---- HIGH-IMPACT: Emergency SOS ----
        function triggerSOS() {
            if (!confirm('Send an emergency SOS alert with your live location to all group admins right now?')) return;
            pushOutgoingMessage({ text: '🚨 EMERGENCY SOS — this member needs urgent help. Live location shared with all admins.' });
            showToast('SOS sent to all group admins with your location', 'fa-triangle-exclamation');
        }

        // ---- HIGH-IMPACT: Group Contribution / Ajo Tracker ----
        let ajoContributors = [
            { name: 'Ali_Developer', pic: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80', paid: true },
            { name: 'MmnAfrah Networker', pic: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80', paid: true },
            { name: 'Zainab_TrustID', pic: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80', paid: false },
            { name: 'Ibrahim_Khan', pic: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80', paid: false },
            { name: 'You', pic: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=100&auto=format&fit=crop&q=80', paid: false }
        ];
        function openAjoTracker() {
            document.getElementById('ajoNextPayout').textContent = 'Ibrahim_Khan';
            renderAjoList();
            openSheetEl('ajoSheet');
        }
        function renderAjoList() {
            document.getElementById('ajoListBody').innerHTML = ajoContributors.map(c => `
                <div class="ajo-row">
                    <img src="${c.pic}">
                    <div class="ajo-name">${c.name}</div>
                    <div class="ajo-status ${c.paid ? 'paid' : 'pending'}">${c.paid ? 'Paid' : 'Pending'}</div>
                </div>`).join('');
        }
        function markMyContributionPaid() {
            const me = ajoContributors.find(c => c.name === 'You');
            if (me) me.paid = true;
            renderAjoList();
            showToast('Your contribution has been marked as paid', 'fa-sack-dollar');
        }

        // ---- COMPREHENSIVE EMOJI PICKER (category tabs, large sets) ----
        const EMOJI_CATEGORIES = [
            { key: 'smileys', icon: '😀', label: 'Smileys & People', set: '😀 😃 😄 😁 😆 😅 😂 🤣 🙂 🙃 😉 😊 😇 🥰 😍 🤩 😘 😗 😚 😙 😋 😛 😜 🤪 😝 🤑 🤗 🤭 🤫 🤔 🤐 🤨 😐 😑 😶 😏 😒 🙄 😬 🤥 😌 😔 😪 🤤 😴 😷 🤒 🤕 🤢 🤮 🤧 🥵 🥶 🥴 😵 🤯 🤠 🥳 😎 🤓 🧐 😕 😟 🙁 😮 😯 😲 😳 🥺 😦 😧 😨 😰 😥 😢 😭 😱 😖 😣 😞 😓 😩 😫 🥱 😤 😡 😠 🤬 😈 👿 💀 👻 👽 🤖 💩 😺 😸 😹 😻 😼 😽 🙀 😿 😾 👶 🧒 👦 👧 🧑 👨 👩 🧓 👴 👵'.split(' ') },
            { key: 'gestures', icon: '👋', label: 'Gestures & Body', set: '👋 🤚 🖐️ ✋ 🖖 👌 🤌 🤏 ✌️ 🤞 🤟 🤘 🤙 👈 👉 👆 🖕 👇 ☝️ 👍 👎 ✊ 👊 🤛 🤜 👏 🙌 👐 🤲 🤝 🙏 ✍️ 💅 🤳 💪 🦾 🦵 🦿 🦶 👂 🦻 👃 🧠 🫀 🫁 🦷 🦴 👀 👁️ 👅 👄 💋 🩸'.split(' ') },
            { key: 'animals', icon: '🐶', label: 'Animals & Nature', set: '🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐨 🐯 🦁 🐮 🐷 🐽 🐸 🐵 🙈 🙉 🙊 🐒 🐔 🐧 🐦 🐤 🐣 🐥 🦆 🦅 🦉 🦇 🐺 🐗 🐴 🦄 🐝 🪱 🐛 🦋 🐌 🐞 🐜 🪰 🪳 🦟 🦗 🕷️ 🕸️ 🦂 🐢 🐍 🦎 🦖 🦕 🐙 🦑 🦐 🦞 🦀 🐡 🐠 🐟 🐬 🐳 🐋 🦈 🐊 🐅 🐆 🦓 🦍 🦧 🐘 🦛 🦏 🐪 🐫 🦒 🦘 🐃 🐂 🐄 🐎 🐖 🐏 🐑 🦙 🐐 🦌 🐕 🐩 🐈 🐓 🦃 🦤 🦚 🦜 🦢 🦩 🕊️ 🐇 🦝 🦨 🦡 🦫 🦦 🦥 🐁 🐀 🐿️ 🦔 🌵 🎄 🌲 🌳 🌴 🪵 🌱 🌿 ☘️ 🍀 🎍 🪴 🎋 🍃 🍂 🍁 🍄 🌾 💐 🌷 🌹 🥀 🌺 🌸 🌼 🌻 🌞 🌝 🌛 🌜 🌚 🌕 🌖 🌗 🌘 🌑 🌒 🌓 🌔 🌙 🌎 🌍 🌏 🪐 💫 ⭐ 🌟 ✨ ⚡ ☄️ 💥 🔥 🌪️ 🌈 ☀️ 🌤️ ⛅ 🌥️ ☁️ 🌦️ 🌧️ ⛈️ 🌩️ 🌨️ ❄️ ☃️ ⛄ 🌬️ 💨 💧 💦 🌊'.split(' ') },
            { key: 'food', icon: '🍔', label: 'Food & Drink', set: '🍏 🍎 🍐 🍊 🍋 🍌 🍉 🍇 🍓 🫐 🍈 🍒 🍑 🥭 🍍 🥥 🥝 🍅 🍆 🥑 🥦 🥬 🥒 🌶️ 🫑 🌽 🥕 🫒 🧄 🧅 🥔 🍠 🥐 🥯 🍞 🥖 🥨 🧀 🥚 🍳 🧈 🥞 🧇 🥓 🥩 🍗 🍖 🦴 🌭 🍔 🍟 🍕 🫓 🥪 🥙 🧆 🌮 🌯 🫔 🥗 🥘 🫕 🥫 🍝 🍜 🍲 🍛 🍣 🍱 🥟 🦪 🍤 🍙 🍚 🍘 🍥 🥠 🥮 🍢 🍡 🍧 🍨 🍦 🥧 🧁 🍰 🎂 🍮 🍭 🍬 🍫 🍿 🍩 🍪 🌰 🥜 🍯 🥛 🍼 🫖 ☕ 🍵 🧃 🥤 🧋 🍶 🍺 🍻 🥂 🍷 🥃 🍸 🍹 🧉 🍾 🧊'.split(' ') },
            { key: 'travel', icon: '✈️', label: 'Travel & Places', set: '🚗 🚕 🚙 🚌 🚎 🏎️ 🚓 🚑 🚒 🚐 🛻 🚚 🚛 🚜 🛵 🏍️ 🛺 🚲 🛴 🚨 🚔 🚍 🚘 🚖 🚡 🚠 🚟 🚃 🚋 🚞 🚝 🚄 🚅 🚈 🚂 🚆 🚇 🚊 🚉 ✈️ 🛫 🛬 🛩️ 💺 🛰️ 🚀 🛸 🚁 🛶 ⛵ 🚤 🛥️ 🛳️ ⛴️ 🚢 ⚓ 🪝 ⛽ 🚧 🚦 🚥 🗺️ 🗿 🗽 🗼 🏰 🏯 🏟️ 🎡 🎢 🎠 ⛲ ⛱️ 🏖️ 🏝️ 🏜️ 🌋 ⛰️ 🏔️ 🗻 🏕️ ⛺ 🏠 🏡 🏘️ 🏚️ 🏗️ 🏭 🏢 🏬 🏣 🏤 🏥 🏦 🏨 🏪 🏫 🏩 💒 🏛️ ⛪ 🕌 🕍 🛕 🕋 ⛩️ 🌁 🌃 🏙️ 🌄 🌅 🌆 🌇 🌉 ♨️'.split(' ') },
            { key: 'activities', icon: '⚽', label: 'Activities', set: '⚽ 🏀 🏈 ⚾ 🥎 🎾 🏐 🏉 🎱 🪀 🏓 🏸 🏒 🏑 🥍 🏏 🪃 🥅 ⛳ 🪁 🏹 🎣 🤿 🥊 🥋 🎽 🛹 🛼 🛷 ⛸️ 🥌 🎿 ⛷️ 🏂 🪂 🏋️ 🤼 🤸 ⛹️ 🤺 🤾 🏌️ 🏇 🧘 🏄 🏊 🤽 🚣 🧗 🚵 🚴 🏆 🥇 🥈 🥉 🏅 🎖️ 🏵️ 🎗️ 🎫 🎟️ 🎪 🤹 🎭 🩰 🎨 🎬 🎤 🎧 🎼 🎹 🥁 🪘 🎷 🎺 🪗 🎸 🪕 🎻 🎲 ♟️ 🎯 🎳 🎮 🎰 🧩'.split(' ') },
            { key: 'objects', icon: '💡', label: 'Objects', set: '⌚ 📱 💻 ⌨️ 🖥️ 🖨️ 🖱️ 🖲️ 🕹️ 🗜️ 💽 💾 💿 📀 📼 📷 📸 📹 🎥 📽️ 🎞️ 📞 ☎️ 📟 📠 📺 📻 🎙️ 🎚️ 🎛️ 🧭 ⏱️ ⏲️ ⏰ 🕰️ ⌛ ⏳ 📡 🔋 🪫 🔌 💡 🔦 🕯️ 🪔 🧯 🛢️ 💸 💵 💴 💶 💷 🪙 💰 💳 💎 ⚖️ 🪜 🧰 🪛 🔧 🔨 ⚒️ 🛠️ ⛏️ 🪓 🪚 🔩 ⚙️ 🪤 🧱 ⛓️ 🧲 🔫 💣 🧨 🪃 🔪 🗡️ ⚔️ 🛡️ 🚬 ⚰️ 🪦 ⚱️ 🏺 🔮 📿 🧿 💈 ⚗️ 🔭 🔬 🕳️ 🩹 🩺 💊 💉 🩸 🧬 🦠 🧫 🧪 🌡️ 🧹 🪠 🧺 🧻 🚽 🚰 🚿 🛁 🛀 🧴 🪒 🧽 🧼 🪥 🧷 🧵 🪡 🧶 🪢 👓 🕶️ 🥽 🥼 🦺 👔 👕 👖 🧣 🧤 🧥 🧦 👗 👘 🥻 🩱 🩲 🩳 👙 👚 👛 👜 👝 🎒 🩴 👞 👟 🥾 🥿 👠 👡 🩰 👢 👑 👒 🎩 🎓 🧢 🪖 ⛑️ 📿 💄 💍 💼'.split(' ') },
            { key: 'symbols', icon: '❤️', label: 'Symbols', set: '❤️ 🧡 💛 💚 💙 💜 🖤 🤍 🤎 💔 ❣️ 💕 💞 💓 💗 💖 💘 💝 💟 ☮️ ✝️ ☪️ 🕉️ ☸️ ✡️ 🔯 🕎 ☯️ ☦️ 🛐 ⛎ ♈ ♉ ♊ ♋ ♌ ♍ ♎ ♏ ♐ ♑ ♒ ♓ 🆔 ⚛️ 🉑 ☢️ ☣️ 📴 📳 🈶 🈚 🈸 🈺 🈷️ ✴️ 🆚 💮 🉐 ㊙️ ㊗️ 🈴 🈵 🈹 🈲 🅰️ 🅱️ 🆎 🆑 🅾️ 🆘 ❌ ⭕ 🛑 ⛔ 📛 🚫 💯 💢 ♨️ 🚷 🚯 🚳 🚱 🔞 📵 🚭 ❗ ❕ ❓ ❔ ‼️ ⁉️ 🔅 🔆 〽️ ⚠️ 🚸 🔱 ⚜️ 🔰 ♻️ ✅ 🈯 💹 ❇️ ✳️ ❎ 🌐 💠 Ⓜ️ 🌀 💤 🏧 🚾 ♿ 🅿️ 🈳 🈂️ 🛂 🛃 🛄 🛅'.split(' ') },
            { key: 'flags', icon: '🏳️', label: 'Flags', set: '🏳️ 🏴 🏁 🚩 🏳️‍🌈 🏳️‍⚧️ 🇺🇳 🇳🇬 🇺🇸 🇬🇧 🇨🇦 🇫🇷 🇩🇪 🇮🇹 🇪🇸 🇵🇹 🇧🇷 🇲🇽 🇮🇳 🇨🇳 🇯🇵 🇰🇷 🇷🇺 🇿🇦 🇰🇪 🇬🇭 🇪🇬 🇸🇦 🇦🇪 🇹🇷 🇦🇺 🇳🇿 🇸🇬 🇮🇩 🇲🇾 🇹🇭 🇻🇳 🇵🇭 🇵🇰 🇧🇩 🇳🇱 🇧🇪 🇨🇭 🇸🇪 🇳🇴 🇩🇰 🇫🇮 🇵🇱 🇬🇷 🇮🇪'.split(' ') }
        ];
        let currentEmojiCat = 0;
        function openEmojiPicker() {
            document.getElementById('emojiCatTabs').innerHTML = EMOJI_CATEGORIES.map((c,i) => `<div class="emoji-cat-tab ${i===currentEmojiCat?'active':''}" onclick="setEmojiCat(${i})">${c.icon}</div>`).join('');
            renderEmojiGrid();
            openSheetEl('emojiBackdrop');
        }
        function setEmojiCat(i) {
            currentEmojiCat = i;
            document.querySelectorAll('.emoji-cat-tab').forEach((el, idx) => el.classList.toggle('active', idx === i));
            renderEmojiGrid();
        }
        function renderEmojiGrid() {
            const cat = EMOJI_CATEGORIES[currentEmojiCat];
            document.getElementById('emojiGrid').innerHTML = cat.set.map(e => `<span onclick="insertEmoji('${e}')">${e}</span>`).join('');
        }
        function insertEmoji(e) {
            const input = document.getElementById('dockInput');
            input.value += e;
            handleDockInput(input);
        }

        let recTimer = null, recSeconds = 0;
        let demoTypingTimeout = null, demoMsgTimeout = null;
        function startVoiceRecording() {
            recSeconds = 0;
            document.getElementById('recordBar').classList.add('active');
            document.getElementById('dockInput').style.display = 'none';
            recTimer = setInterval(() => {
                recSeconds++;
                const m = String(Math.floor(recSeconds / 60)).padStart(2, '0');
                const s = String(recSeconds % 60).padStart(2, '0');
                document.getElementById('recordTime').textContent = `${m}:${s}`;
            }, 1000);
        }
        function stopVoiceRecording(send) {
            if (!document.getElementById('recordBar').classList.contains('active')) return;
            clearInterval(recTimer);
            document.getElementById('recordBar').classList.remove('active');
            document.getElementById('dockInput').style.display = 'block';
            if (send && recSeconds > 0) {
                pushOutgoingMessage({ text: '', voice: { duration: document.getElementById('recordTime').textContent } });
                showToast('Voice message sent', 'fa-microphone');
            }
        }
        function cancelVoiceRecording() { stopVoiceRecording(false); }

        function toggleEcosystem(show) {
            const modal = document.getElementById('ecosystemModal');
            if (show) modal.classList.add('active');
            else modal.classList.remove('active');
        }

        // ---- Telegram-style header dropdown menu ----
        function toggleDotsMenu(show) {
            const menu = document.getElementById('dotsDropdownMenu');
            const backdrop = document.getElementById('dotsMenuBackdrop');
            const next = (show === undefined) ? !menu.classList.contains('active') : show;
            menu.classList.toggle('active', next);
            backdrop.classList.toggle('active', next);
        }
        function boostGroup() {
            showToast('🚀 Group boosted! ' + ((document.getElementById('giGroupNameLabel') || {}).textContent || 'Your group') + ' just leveled up.', 'fa-bolt');
        }
        let groupMuted = false;
        function toggleMuteGroup() {
            groupMuted = !groupMuted;
            document.getElementById('muteMenuIcon').className = groupMuted ? 'fa-solid fa-volume-xmark' : 'fa-solid fa-volume-high';
            document.getElementById('muteMenuLabel').textContent = groupMuted ? 'Unmute' : 'Mute';
            const pmL = document.getElementById('giPhotoMuteLbl'), pmI = document.getElementById('giPhotoMuteIcon');
            if (pmL) pmL.textContent = groupMuted ? 'Unmute' : 'Mute';
            if (pmI) pmI.className = groupMuted ? 'fa-solid fa-bell-slash' : 'fa-solid fa-bell';
            showToast(groupMuted ? 'Notifications muted for this group' : 'Notifications unmuted', groupMuted ? 'fa-volume-xmark' : 'fa-volume-high');
        }
        // ---- "Hide from my feed" / "Show in my feed" (default: shown) ----
        // Stored as hideFromFeed on users/{me}/myGroups/{group}; the home feed reads it.
        let groupFeedHidden = false;
        function nxPaintFeedItem() {
            const l = document.getElementById('feedMenuLabel'), i = document.getElementById('feedMenuIcon');
            if (l) l.textContent = groupFeedHidden ? 'Show in my feed' : 'Hide from my feed';
            if (i) i.className = groupFeedHidden ? 'fa-solid fa-eye' : 'fa-solid fa-eye-slash';
        }
        function nxEnsureFeedMenuItem() {
            if (document.getElementById('feedMenuItem')) return;
            const mu = document.getElementById('muteMenuItem'); if (!mu || !mu.parentNode) return;
            const d = document.createElement('div');
            d.className = 'dots-menu-item'; d.id = 'feedMenuItem';
            d.setAttribute('onclick', 'toggleDotsMenu(false); toggleGroupFeed();');
            d.innerHTML = '<i class="fa-solid fa-eye-slash" id="feedMenuIcon"></i><span id="feedMenuLabel">Hide from my feed</span>';
            mu.parentNode.insertBefore(d, mu.nextSibling);
        }
        async function nxInitFeedToggle() {
            groupFeedHidden = false; nxEnsureFeedMenuItem(); nxPaintFeedItem();
            try {
                const s = await db.collection('users').doc(currentUsername).collection('myGroups').doc(groupSlug).get();
                groupFeedHidden = !!(s.exists && s.data().hideFromFeed);
            } catch (e) { /* offline: keep the default */ }
            nxPaintFeedItem();
        }
        function nxCacheFeedOff(kind, id, hidden, user) {
            try {
                const k = 'nx_feed_comm_' + user, o = JSON.parse(localStorage.getItem(k) || '{}'), f = 'o' + kind, s = new Set(o[f] || []);
                if (hidden) s.add(id); else s.delete(id);
                o[f] = [...s]; localStorage.setItem(k, JSON.stringify(o));
            } catch (e) { /* ignore */ }
        }
        async function toggleGroupFeed() {
            const next = !groupFeedHidden;
            try {
                await db.collection('users').doc(currentUsername).collection('myGroups').doc(groupSlug).update({ hideFromFeed: next });
                groupFeedHidden = next; nxPaintFeedItem(); nxCacheFeedOff('g', groupSlug, next, currentUsername);
                showToast(next ? 'This group\u2019s posts are now hidden from your feed' : 'This group\u2019s posts will show in your feed', next ? 'fa-eye-slash' : 'fa-eye');
            } catch (e) { showToast('Could not update. Try again.', 'fa-triangle-exclamation'); }
        }
        window.toggleGroupFeed = toggleGroupFeed;
        const CHAT_THEMES = [
            { name: 'Gold (Default)', cyan: '#fde08d' },
            { name: 'Ocean Blue', cyan: '#4fb0ff' },
            { name: 'Emerald', cyan: '#34d399' }
        ];
        let currentThemeIndex = 0;
        function cycleChatTheme() {
            currentThemeIndex = (currentThemeIndex + 1) % CHAT_THEMES.length;
            const theme = CHAT_THEMES[currentThemeIndex];
            document.documentElement.style.setProperty('--neon-cyan', theme.cyan);
            document.documentElement.style.setProperty('--neon-purple', theme.cyan);
            showToast(`Chat theme changed to ${theme.name}`, 'fa-palette');
        }
        function clearGroupHistory() {
            if (!confirm('Clear all message history in this group? This cannot be undone.')) return;
            chatMessages = [];
            pinnedMessageId = null;
            renderChatFlow();
            showToast('Chat history cleared', 'fa-broom');
        }

        // ============================================================
        // 5. MEMBER MANAGEMENT & MODERATION — real data
        //    groups/{slug}/members/{username}      -> who is in the group
        //    groups/{slug}  creatorUsername + adminUsernames -> Owner / Admin
        //    groups/{slug}/joinRequests/{username} -> private groups only
        //    No ?group= (local preview) keeps the built-in demo people.
        // ============================================================
        const NX_MEMBERS_PAGE = 100;
        const NX_DEMO_MEMBERS = [
            { id: 'm1', name: 'Ali_Developer', role: 'Owner', pic: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80' },
            { id: 'm2', name: 'MmnAfrah Networker', role: 'Admin', pic: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80' },
            { id: 'm3', name: 'Zainab_TrustID', role: 'Member', pic: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80' },
            { id: 'm4', name: 'Ibrahim_Khan', role: 'Member', pic: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80' },
            { id: 'm5', name: 'You', role: 'Member', pic: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=100&auto=format&fit=crop&q=80' }
        ];
        const NX_DEMO_PENDING = [
            { id: 'p1', name: 'Sadiq_Investor', pic: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80' },
            { id: 'p2', name: 'Amina_Trader', pic: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80' },
            { id: 'p3', name: 'Bashir_Ops', pic: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80' }
        ];
        const groupMembers = [];      // rows: { id, username, name, role: 'Owner'|'Admin'|'Member', pic }
        const pendingRequests = [];   // rows: { id, username, name, pic }
        let nxMemberDocs = [];        // usernames from the members listener, oldest first
        let nxMembersUnsub = null, nxMembersReady = null, nxMembersLimit = NX_MEMBERS_PAGE, nxMembersHasMore = false;
        let nxJoinReqsUnsub = null, nxMemberToken = 0, nxReqToken = 0;
        const nxBusy = new Set();

        function nxStopMembersListeners() {
            if (nxMembersUnsub) { try { nxMembersUnsub(); } catch (e) {} nxMembersUnsub = null; }
            if (nxJoinReqsUnsub) { try { nxJoinReqsUnsub(); } catch (e) {} nxJoinReqsUnsub = null; }
            nxMembersReady = null; nxMemberToken++; nxReqToken++;
        }
        function nxResetMembersState() {
            nxStopMembersListeners();
            nxMemberDocs = []; nxMembersLimit = NX_MEMBERS_PAGE; nxMembersHasMore = false; nxBusy.clear();
            groupMembers.splice(0, groupMembers.length);
            pendingRequests.splice(0, pendingRequests.length);
            if (!groupSlug) {
                groupMembers.push(...NX_DEMO_MEMBERS.map(m => ({ ...m })));
                pendingRequests.push(...NX_DEMO_PENDING.map(p => ({ ...p })));
            }
            nxPaintPendingBadge();
        }
        function nxPaintPendingBadge() {
            const b = document.getElementById('pendingCountBadge');
            if (!b) return;
            b.textContent = pendingRequests.length;
            b.style.display = pendingRequests.length ? '' : 'none';
        }
        // "Approve new members": the group's own switch; until an admin sets it, private groups ask and public groups do not.
        function nxNeedsApproval(gd) { return typeof gd.approveMembers === 'boolean' ? gd.approveMembers : gd.privacy === 'private'; }
        function nxApproveToggleHtml() {
            if (!groupSlug || !nxIAmStaff()) return '';
            const on = groupData ? nxNeedsApproval(groupData) : false;
            return '<div class="gx-appr"><div class="gx-at">Approve new members<div class="gx-as">' + (on ? 'People ask to join and an admin decides' : 'Anyone can join straight away') + '</div></div><div class="sw' + (on ? ' on' : '') + '" onclick="nxToggleApprove()"></div></div>';
        }
        function nxToggleApprove() {
            if (!groupSlug || !nxIAmStaff() || !groupData) return;
            const next = !nxNeedsApproval(groupData);
            groupData.approveMembers = next;
            groupRef().update({ approveMembers: next }).catch(e => { console.warn('approve switch not saved:', e && e.message); showToast('Could not save — try again', 'fa-triangle-exclamation'); });
            renderPendingList();
        }
        function nxMemberPic(m) { return (m && m.pic) ? escapeHtml(m.pic) : NX_BLANK_IMG; }
        function nxIAmOwner() { return !groupSlug || !!(groupData && groupData.creatorUsername === currentUsername); }
        function nxIAmStaff() { return !groupSlug || !!isGroupAdmin; }
        function nxMoreMembersHtml() {
            return nxMembersHasMore ? '<div class="gi-empty-tab" style="padding:16px; cursor:pointer;" onclick="nxLoadMoreMembers()">Show more</div>' : '';
        }

        // Rows = owner + admins (always shown, on top) + the members of the current page.
        async function nxRebuildMemberRows() {
            const token = ++nxMemberToken;
            const gd = groupData || nxCacheGet('g') || {};
            const admins = (gd.adminUsernames || []).filter(u => u && u !== gd.creatorUsername);
            const names = [...new Set([gd.creatorUsername, ...admins, ...nxMemberDocs].filter(Boolean))];
            const profiles = await Promise.all(names.map(u => nxGetUserProfile(u)));
            if (token !== nxMemberToken) return;   // a newer rebuild already started
            const rows = names.map((u, i) => {
                const pf = profiles[i] || {};
                return {
                    id: u, username: u,
                    name: pf.fullName || u,
                    role: u === gd.creatorUsername ? 'Owner' : (admins.includes(u) ? 'Admin' : 'Member'),
                    pic: nxIsBlankPic(pf.pic) ? '' : pf.pic
                };
            });
            const order = { Owner: 0, Admin: 1, Member: 2 };
            rows.sort((a, b) => order[a.role] - order[b.role]);   // stable: members keep joined-first order
            groupMembers.splice(0, groupMembers.length, ...rows);
            nxRepaintMembers();
        }
        function nxRenderStack() {
            const st = document.querySelector('.group-avatar-stack'); if (!st) return;
            const cnt = st.querySelector('.stack-count');
            st.querySelectorAll('img, .nx-av').forEach(e => e.remove());
            groupMembers.slice(0, 5).forEach(m => {
                const im = document.createElement('img');
                im.alt = m.name || ''; im.className = m.pic ? '' : 'avatar-empty'; im.src = m.pic || NX_BLANK_IMG;
                st.insertBefore(im, cnt);
            });
        }
        function nxRepaintMembers() {
            nxRenderStack();
            if (document.getElementById('groupInfoOverlay').classList.contains('active') && document.getElementById('giPanelMembers').classList.contains('active')) renderGiMembersTab();
            if (document.getElementById('membersModal').classList.contains('active')) renderMemberList();
        }
        function nxEnsureMembers() {
            if (!groupSlug) return Promise.resolve();
            if (nxMembersReady) return nxMembersReady;
            nxMembersReady = new Promise(resolve => {
                let first = true;
                const done = () => { if (first) { first = false; resolve(); } };
                nxMembersUnsub = groupRef().collection('members').orderBy('joinedAt').limit(nxMembersLimit).onSnapshot(snap => {
                    nxMemberDocs = snap.docs.map(d => d.id);
                    nxMembersHasMore = snap.size >= nxMembersLimit;
                    nxRebuildMemberRows().then(done, done);
                }, err => { console.error('members listener error:', err); done(); });
            });
            return nxMembersReady;
        }
        function nxLoadMoreMembers() {
            nxMembersLimit += NX_MEMBERS_PAGE;
            if (nxMembersUnsub) { try { nxMembersUnsub(); } catch (e) {} nxMembersUnsub = null; }
            nxMembersReady = null;
            nxEnsureMembers();
        }
        function nxStartJoinRequests() {
            if (!groupSlug || nxJoinReqsUnsub || !isGroupAdmin || !groupData) return;
            nxJoinReqsUnsub = groupRef().collection('joinRequests').orderBy('requestedAt').limit(100).onSnapshot(async snap => {
                const token = ++nxReqToken;
                const names = snap.docs.map(d => d.id);
                const profiles = await Promise.all(names.map(u => nxGetUserProfile(u)));
                if (token !== nxReqToken) return;
                pendingRequests.splice(0, pendingRequests.length, ...names.map((u, i) => {
                    const pf = profiles[i] || {};
                    return { id: u, username: u, name: pf.fullName || u, pic: nxIsBlankPic(pf.pic) ? '' : pf.pic };
                }));
                nxPaintPendingBadge();
                renderPendingList();
            }, err => console.error('join requests listener error:', err));
        }
        function nxFail(e) {
            console.error('member action failed:', e);
            showToast('Could not complete that — check your connection and try again', 'fa-triangle-exclamation');
        }

        function toggleMembersModal(show) {
            const modal = document.getElementById('membersModal');
            if (show) {
                modal.classList.add('active');
                renderMemberList();
                renderPendingList();
                nxEnsureMembers().then(renderMemberList);
                nxStartJoinRequests();
            } else {
                modal.classList.remove('active');
            }
        }

        function switchMemberTab(tab) {
            const isAll = tab === 'all';
            document.getElementById('tabAll').classList.toggle('active', isAll);
            document.getElementById('tabPending').classList.toggle('active', !isAll);
            document.getElementById('memberListPanel').style.display = isAll ? 'block' : 'none';
            document.getElementById('pendingListPanel').style.display = isAll ? 'none' : 'block';
        }

        function renderMemberList() {
            const roleClassMap = { Owner: 'role-ceo', Admin: 'role-mod', Member: 'role-member' };
            const owner = nxIAmOwner(), staff = nxIAmStaff();
            if (groupSlug && !groupMembers.length) {
                document.getElementById('memberListPanel').innerHTML = '<p style="color:var(--text-sub); font-size:12.5px; text-align:center; padding:20px 0;">Loading members…</p>';
                return;
            }
            document.getElementById('memberListPanel').innerHTML = groupMembers.map(m => {
                const mine = !!m.username && m.username === currentUsername;
                let btns = '';
                if (!mine && m.role !== 'Owner') {
                    if (owner) btns += `<button class="member-action-btn" onclick="promoteMember('${m.id}')">${m.role === 'Admin' ? 'Remove Admin' : 'Make Admin'}</button>`;
                    if (owner || (staff && m.role === 'Member')) btns += `<button class="member-action-btn danger" onclick="removeMember('${m.id}')">Remove</button>`;
                }
                return `
                <div class="member-row">
                    <img src="${nxMemberPic(m)}" class="${m.pic ? '' : 'avatar-empty'}" alt="">
                    <div class="member-row-info">
                        <div class="member-row-name">${escapeHtml(m.name)}</div>
                        <div class="member-row-role role-tag ${roleClassMap[m.role]}">${m.role}</div>
                    </div>
                    ${btns}
                </div>`;
            }).join('') + nxMoreMembersHtml();
        }

        function renderPendingList() {
            const panel = document.getElementById('pendingListPanel');
            if (pendingRequests.length === 0) {
                panel.innerHTML = nxApproveToggleHtml() + `<p style="color:var(--text-sub); font-size:12.5px; text-align:center; padding:20px 0;">No one is waiting for approval right now.</p>`;
                return;
            }
            const staff = nxIAmStaff();
            panel.innerHTML = nxApproveToggleHtml() + pendingRequests.map(p => `
                <div class="member-row">
                    <img src="${nxMemberPic(p)}" class="${p.pic ? '' : 'avatar-empty'}" alt="">
                    <div class="member-row-info">
                        <div class="member-row-name">${escapeHtml(p.name)}</div>
                        <div class="member-row-role">Requested to join the group</div>
                    </div>
                    ${staff ? `<button class="member-action-btn approve" onclick="approveRequest('${p.id}')">Approve</button>
                    <button class="member-action-btn danger" onclick="rejectRequest('${p.id}')">Decline</button>` : ''}
                </div>
            `).join('');
        }

        async function promoteMember(id) {
            if (!nxIAmOwner()) return;                       // only the Owner manages admins
            const m = groupMembers.find(x => x.id === id);
            if (!m || m.role === 'Owner') return;
            if (!groupSlug) { m.role = m.role === 'Admin' ? 'Member' : 'Admin'; renderMemberList(); return; }
            if (nxBusy.has(id)) return;
            nxBusy.add(id);
            try {
                await groupRef().update({
                    adminUsernames: m.role === 'Admin' ? FieldValue.arrayRemove(m.username) : FieldValue.arrayUnion(m.username)
                });                                          // the group listener repaints the roles
            } catch (e) { nxFail(e); }
            nxBusy.delete(id);
        }

        async function removeMember(id) {
            const m = groupMembers.find(x => x.id === id);
            if (!m || m.role === 'Owner' || m.username === currentUsername) return;
            if (!(nxIAmOwner() || (nxIAmStaff() && m.role === 'Member'))) return;   // admins can remove members, only the Owner removes admins
            if (!groupSlug) { groupMembers.splice(groupMembers.indexOf(m), 1); renderMemberList(); return; }
            if (!confirm('Remove ' + m.name + ' from this group?')) return;
            if (nxBusy.has(id)) return;
            nxBusy.add(id);
            try {
                const memberRef = groupRef().collection('members').doc(m.username);
                const wasMember = (await memberRef.get()).exists;
                const batch = db.batch();
                batch.delete(memberRef);
                batch.delete(db.collection('users').doc(m.username).collection('myGroups').doc(groupSlug));
                const upd = {};
                if (wasMember) upd.memberCount = FieldValue.increment(-1);
                if (m.role === 'Admin') upd.adminUsernames = FieldValue.arrayRemove(m.username);
                if (Object.keys(upd).length) batch.update(groupRef(), upd);
                await batch.commit();
            } catch (e) { nxFail(e); }
            nxBusy.delete(id);
        }

        function nxExitGroup() {
            try {
                if (window.NexusRouter && NexusRouter.navigateTo) NexusRouter.navigateTo('chats.html');
                else location.href = 'chats.html';
            } catch (e) { location.href = 'chats.html'; }
        }

        async function nxLeaveGroup() {
            if (!groupSlug || !currentUsername) { showToast('You have left the group', 'fa-right-from-bracket'); return; }
            if (nxIAmOwner()) { showToast('The owner cannot leave. Transfer ownership first, or delete the group.', 'fa-triangle-exclamation'); return; }
            if (!confirm('Leave this group?')) return;
            if (nxBusy.has('leave')) return;
            nxBusy.add('leave');
            try {
                const memberRef = groupRef().collection('members').doc(currentUsername);
                const wasMember = (await memberRef.get()).exists;
                const batch = db.batch();
                batch.delete(memberRef);
                batch.delete(db.collection('users').doc(currentUsername).collection('myGroups').doc(groupSlug));
                const upd = {};
                if (wasMember) upd.memberCount = FieldValue.increment(-1);
                if ((groupData.adminUsernames || []).includes(currentUsername)) upd.adminUsernames = FieldValue.arrayRemove(currentUsername);
                if (Object.keys(upd).length) batch.update(groupRef(), upd);
                await batch.commit();
                showToast('You have left the group', 'fa-right-from-bracket');
                nxExitGroup();
            } catch (e) { nxFail(e); }
            nxBusy.delete('leave');
        }

        async function nxDeleteGroup() {
            if (!groupSlug) { showToast('Group deleted', 'fa-trash'); return; }
            if (!nxIAmOwner()) { showToast('Only the owner can delete this group', 'fa-triangle-exclamation'); return; }
            if (!confirm('Delete this group for everyone? This cannot be undone.')) return;
            if (nxBusy.has('delete')) return;
            nxBusy.add('delete');
            try {
                // members first (the rules need the group document to still exist), then the group itself
                const mSnap = await groupRef().collection('members').get();
                const docs = mSnap.docs;
                for (let i = 0; i < docs.length; i += 200) {
                    const batch = db.batch();
                    docs.slice(i, i + 200).forEach(d => {
                        batch.delete(d.ref);
                        batch.delete(db.collection('users').doc(d.id).collection('myGroups').doc(groupSlug));
                    });
                    await batch.commit();
                }
                await db.collection('users').doc(currentUsername).collection('myGroups').doc(groupSlug).delete().catch(() => {});
                await groupRef().delete();
                showToast('Group deleted', 'fa-trash');
                nxExitGroup();
            } catch (e) { nxFail(e); }
            nxBusy.delete('delete');
        }

        async function approveRequest(id) {
            const idx = pendingRequests.findIndex(x => x.id === id);
            if (idx === -1) return;
            if (!groupSlug) {
                const [approved] = pendingRequests.splice(idx, 1);
                groupMembers.push({ id: approved.id, name: approved.name, role: 'Member', pic: approved.pic });
                nxPaintPendingBadge(); renderPendingList();
                return;
            }
            if (!nxIAmStaff() || nxBusy.has('r:' + id)) return;
            nxBusy.add('r:' + id);
            try {
                const memberRef = groupRef().collection('members').doc(id);
                const already = (await memberRef.get()).exists;
                const batch = db.batch();
                if (!already) {
                    batch.set(memberRef, { joinedAt: FieldValue.serverTimestamp(), role: 'member' });
                    batch.set(db.collection('users').doc(id).collection('myGroups').doc(groupSlug), { joinedAt: FieldValue.serverTimestamp() });
                    batch.update(groupRef(), { memberCount: FieldValue.increment(1) });
                }
                batch.delete(groupRef().collection('joinRequests').doc(id));
                await batch.commit();                        // the requests listener repaints the list
            } catch (e) { nxFail(e); }
            nxBusy.delete('r:' + id);
        }

        async function rejectRequest(id) {
            const idx = pendingRequests.findIndex(x => x.id === id);
            if (idx === -1) return;
            if (!groupSlug) { pendingRequests.splice(idx, 1); nxPaintPendingBadge(); renderPendingList(); return; }
            if (!nxIAmStaff() || nxBusy.has('r:' + id)) return;
            nxBusy.add('r:' + id);
            try { await groupRef().collection('joinRequests').doc(id).delete(); }
            catch (e) { nxFail(e); }
            nxBusy.delete('r:' + id);
        }

        // ============================================================
        // 6. FEED ENGINE — pulls every post card directly from
        //    post-card-template.js (window.generatePostHTML). This file
        //    only supplies post DATA in the schema that template expects
        //    (id, username, userProfilePic, mediaUrl, mediaType, content,
        //    timestamp, likesCount, commentsCount, pinned, isAdmin,
        //    translatable, boosted) — the card markup itself is never
        //    rebuilt here.
        // ============================================================
        let feedPosts = [
            { id: 'p1', username: 'Ali_Developer', isAdmin: true,
              userProfilePic: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
              mediaUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&auto=format&fit=crop&q=80', mediaType: 'image',
              baseText: "The full 2026 rollout schedule for the Super Community Platform is locked in. Thank you to every member who contributed to getting us here.",
              timestamp: new Date(Date.now() - 1000 * 60 * 42), likesCount: 318, commentsCount: 47, pinned: true },
            { id: 'p2', username: 'MmnAfrah',
              userProfilePic: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80',
              baseText: "This week's admin meeting — which time works best for you?",
              poll: { options: [{ label: 'Morning (9AM)', votes: 62 }, { label: 'Afternoon (4PM)', votes: 91 }, { label: 'Evening (8PM)', votes: 33 }], myVote: null },
              timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5), likesCount: 44, commentsCount: 19 },
            { id: 'p3', username: 'Zainab_TrustID', translatable: true,
              userProfilePic: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80',
              mediaUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=900&auto=format&fit=crop&q=80', mediaType: 'image',
              baseText: 'TrustID Audit has just been renewed for all verified sellers. Sealed iPhone 15 Pro available now —',
              deal: { title: 'iPhone 15 Pro — Sealed', price: '$830' },
              timestamp: new Date(Date.now() - 1000 * 60 * 60 * 26), likesCount: 89, commentsCount: 11 },
            { id: 'p4', username: 'Ibrahim_Khan',
              userProfilePic: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
              mediaUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=900&auto=format&fit=crop&q=80', mediaType: 'image',
              baseText: "Photos from last week's launch event. Thank you to everyone who came out!",
              timestamp: new Date(Date.now() - 1000 * 60 * 60 * 50), likesCount: 56, commentsCount: 6 }
        ];

        // Builds the final `content` HTML handed to window.generatePostHTML():
        // base text + (optional) poll / deal / event widget, freshly
        // rendered every time so poll votes and other state stay live.
        function buildPostContent(post) {
            let html = escapeHtml(post.baseText || '');
            if (post.feeling) html = `<div class="post-meta-line">${post.feeling.emoji} feeling ${escapeHtml(post.feeling.label)}</div>` + html;
            if (post.location) html += `<div class="post-meta-line"><i class="fa-solid fa-location-dot"></i> ${escapeHtml(post.location)}</div>`;
            if (post.taggedUsers && post.taggedUsers.length) html += `<div class="post-meta-line">with ${post.taggedUsers.map(t => escapeHtml(t.name)).join(', ')}</div>`;
            if (post.sourceMessageId) html += `<div class="post-meta-line nx-from-chat" onclick="event.stopPropagation(); jumpToMessage('${escapeHtml(post.sourceMessageId)}')"><i class="fa-solid fa-comments"></i> From chat · view in chat</div>`;
            if (post.poll) html += renderPollWidget(post);
            if (post.deal) html += renderDealWidget(post);
            if (post.event) html += renderEventWidget(post);
            return html;
        }

        function renderPollWidget(post) {
            const total = post.poll.options.reduce((a, o) => a + o.votes, 0) || 1;
            return `<div class="poll-wrap">
                ${post.poll.options.map((o, i) => {
                    const pct = Math.round(o.votes / total * 100);
                    const voted = post.poll.myVote === i;
                    return `<div class="poll-option ${voted ? 'voted' : ''}" onclick="votePoll('${post.id}', ${i})">
                        <div class="poll-fill" style="width:${post.poll.myVote !== null ? pct : 0}%"></div>
                        <div class="poll-label-row"><span>${voted ? '✓ ' : ''}${o.label}</span><span>${post.poll.myVote !== null ? pct + '%' : ''}</span></div>
                    </div>`;
                }).join('')}
                <div class="poll-total">${total} vote${total === 1 ? '' : 's'}</div>
            </div>`;
        }
        function votePoll(id, idx) {
            const post = feedPosts.find(p => p.id === id);
            if (!post || post.poll.myVote !== null) return;
            post.poll.options[idx].votes++;
            post.poll.myVote = idx;
            renderFeedPosts();
        }

        function renderDealWidget(post) {
            return `<div class="deal-card">
                <div><div class="dc-price">${post.deal.price}</div><div class="dc-label">${post.deal.title} · Escrow Protected</div></div>
                <button class="deal-escrow-btn" onclick="event.stopPropagation(); buyWithEscrow('${post.id}')">Buy (Escrow)</button>
            </div>`;
        }
        function buyWithEscrow(id) {
            showToast('Escrow-protected purchase started. Your money is safe until you confirm delivery.', 'fa-vault');
        }

        function renderEventWidget(post) {
            return `<div class="deal-card" style="background:rgba(59,130,246,0.08); border-color:rgba(59,130,246,0.3);">
                <div><div class="dc-price" style="color:#60a5fa; font-size:13.5px;"><i class="fa-solid fa-calendar-days"></i> ${post.event.title}</div><div class="dc-label">${post.event.date}</div></div>
                <button class="deal-escrow-btn" style="background:#3b82f6; color:#fff;" onclick="event.stopPropagation(); showToast('You are marked as interested in this event.', 'fa-calendar-check')">Interested</button>
            </div>`;
        }

        function renderFeedPosts() {
            if (groupSlug) {
                renderRealGroupFeedPosts();
                return;
            }
            const container = document.getElementById('timeline-area');
            nxExpirePinIfNeeded();
            nxIndexPosts(feedPosts);
            nxRefreshChatActivity();
            const nxPinId = pinnedPost ? pinnedPost.id : null;
            const sorted = feedPosts.map(p => ({ ...p, pinned: p.pinned === true || p.id === nxPinId })).sort((a, b) => (b.pinned === true) - (a.pinned === true) || b.timestamp - a.timestamp);
            container.innerHTML = sorted.map(post => window.generatePostHTML({ ...post, content: buildPostContent(post) })).join('');
            if (typeof window.postCard_observeVideos === 'function') {
                window.postCard_observeVideos();
            }
        }

        // Real Firestore-backed Timeline — same global 'posts' collection the
        // homepage/profile timeline and pages.html use, filtered by groupId.
        // Scope note: poll/deal/event composer types stay local-only (not
        // persisted) — real group posts here are plain text + optional image.
        function renderRealGroupFeedPosts() {
            if (groupPostsUnsub) return; // already listening
            // Last known feed first: painted from the local copy before any network answer, then replaced by live data.
            try {
                const cf = nxCacheGet('f');
                if (cf && cf.length && !nxFeedPostsData) {
                    nxFeedPostsData = cf;
                    nxIndexPosts(cf);
                    nxPaintRealFeed();
                    nxAfterPostsChanged();
                }
            } catch (e) { console.warn('cached feed skipped:', e && e.message); }
            groupPostsUnsub = window.nxFallbackSub(
                db.collection('posts').where('groupId', '==', groupSlug).where('authorPrivate', '==', false).orderBy('timestamp', 'desc'),
                db.collection('posts').where('groupId', '==', groupSlug).orderBy('timestamp', 'desc'),
                async snapshot => {
                    dg('group', 'LIVE feed snapshot', { n: snapshot.size, fromCache: !!(snapshot.metadata && snapshot.metadata.fromCache) });
                    const container = document.getElementById('timeline-area');
                    if (!container) return;
                    const token = ++groupRenderToken;
                    if (snapshot.empty) {
                        if (snapshot.metadata && snapshot.metadata.fromCache) return;   // not sure yet — keep what is on screen
                        nxCachePut('f', []);
                        nxFeedPostsData = [];
                        nxIndexPosts([]);
                        container.innerHTML = '<div style="padding:30px 16px;color:rgba(255,255,255,0.5);font-size:13px;text-align:center;">No posts yet — be the first to post!</div>';
                        nxAfterPostsChanged();
                        return;
                    }
                    const posts = snapshot.docs
                        .map(d => Object.assign({}, d.data(), { id: d.id }))
                        .filter(post => !post.productId);

                    // Debo full name na kowane mai post (idan post din bai riga ya dauke shi ba)
                    const names = [...new Set(posts.filter(p => !p.fullName).map(p => p.username))];
                    await Promise.all(names.map(nxGetUserProfile));
                    if (token !== groupRenderToken || !document.getElementById('timeline-area')) return; // snapshot mafi sabo ya riga ya iso

                    posts.forEach(p => {
                        const prof = nxProfileCache[p.username] || {};
                        p.fullName = p.fullName || prof.fullName || '';
                    });
                    nxFeedPostsData = posts;
                    try { nxCachePut('f', nxPlain(posts.slice(0, 25))); } catch (e) {}
                    nxIndexPosts(posts);
                    nxPaintRealFeed();
                    nxAfterPostsChanged();
                }, err => console.error('group posts listener error:', err));
        }

        // ============================================================
        // 6b. CHAT <-> FEED UNIFICATION LAYER
        // ------------------------------------------------------------
        // One group, two views of the same conversation:
        //  - a feed post can be discussed in chat   (post_ref message)
        //  - a chat message can be posted to feed   (posts doc with sourceMessageId)
        //  - one pin for the whole group (a message OR a post), stored on the group doc
        //  - one search and one Media tab across chat + feed
        //  - unread badges on the Feed / Chat switch + small "posted in the feed" rows in chat
        // ============================================================
        function nxResetUnifiedState() {
            nxPostIndex = {}; nxFeedPostsData = null; nxPostActivitySig = '';
            nxPendingPostFocus = null; clearTimeout(nxFocusTimer); nxFocusTimer = null;
            nxThreads = {}; nxThreadSig = ''; pendingThreadPostId = null; nxThreadUnsubs.forEach(u => { try { u(); } catch (e) {} }); nxThreadUnsubs = [];
            nxGiMediaItems = []; pendingPostRef = null; pinnedPost = null; pinExpiresAt = 0; pinTargetKind = 'message';
            window.nxGroupPageActive = true; // post-card-template.js shows the group-only buttons while this is true
            ['badgeFeed', 'badgeChat'].forEach(id => {
                const b = document.getElementById(id);
                if (b) { b.textContent = ''; b.classList.remove('show'); }
            });
        }

        function nxPlainText(html) {
            if (!html) return '';
            try { return (new DOMParser().parseFromString(String(html), 'text/html').body.textContent || '').replace(/\s+/g, ' ').trim(); }
            catch (e) { return String(html).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(); }
        }
        function nxShortTitle(p) {
            const t = p.text || (p.mediaUrl ? (p.mediaType === 'video' ? 'Video' : 'Photo') : 'Post');
            return t.length > 80 ? t.slice(0, 80) + '…' : t;
        }
        function nxIndexPosts(posts) {
            const idx = {};
            (posts || []).forEach(p => {
                const ts = p.timestamp && p.timestamp.toDate ? p.timestamp.toDate() : (p.timestamp ? new Date(p.timestamp) : new Date());
                const items = typeof window.postCard_normalizeMediaItems === 'function'
                    ? window.postCard_normalizeMediaItems(p)
                    : (p.mediaUrl ? [{ url: p.mediaUrl, type: p.mediaType || 'image' }] : []);
                idx[p.id] = {
                    id: p.id,
                    username: p.username || '',
                    fullName: p.fullName || '',
                    text: nxPlainText(p.content || p.text || p.baseText || ''),
                    mediaUrl: items[0] ? items[0].url : null,
                    mediaType: items[0] ? items[0].type : null,
                    mediaItems: items,
                    time: ts,
                    sourceMessageId: p.sourceMessageId || null
                };
            });
            nxPostIndex = idx;
        }

        // ---- Real feed paint (pinned post first, "from chat" link, group pin) ----
        function nxRealPostContent(p) {
            let html = p.content || p.text || '';
            if (p.sourceMessageId) {
                html += `<div class="post-meta-line nx-from-chat" onclick="event.stopPropagation(); jumpToMessage('${escapeHtml(p.sourceMessageId)}')"><i class="fa-solid fa-comments"></i> From chat${p.sourceUsername && p.sourceUsername !== p.username ? ' · @' + escapeHtml(p.sourceUsername) : ''} · view in chat</div>`;
            }
            return html;
        }
        const nxNeedPics = {};
        let nxPicBusy = false;
        async function nxResolveMissingPics() {
            if (nxPicBusy) return;
            const names = Object.keys(nxNeedPics).filter(n => !nxProfileCache[n] || !nxProfileCache[n].done);
            if (!names.length) return;
            nxPicBusy = true;
            try {
                await Promise.all(names.map(async n => {
                    delete nxNeedPics[n];
                    const pr = await nxGetUserProfile(n);
                    if (pr) pr.done = true;
                }));
            } finally { nxPicBusy = false; }
            if (groupSlug) nxPaintRealFeed();
        }
        function nxPaintRealFeed() {
            const container = document.getElementById('timeline-area');
            if (!container || !nxFeedPostsData || !nxFeedPostsData.length) return;
            nxExpirePinIfNeeded();
            const pinId = pinnedPost ? pinnedPost.id : null;
            const ordered = nxFeedPostsData
                .map(p => ({ p: p, pin: !!p.pinned || p.id === pinId }))
                .sort((a, b) => (b.pin ? 1 : 0) - (a.pin ? 1 : 0)); // stable: newest-first is kept inside each group
            container.innerHTML = ordered.map(o => {
                const post = o.p;
                let pic = !nxIsBlankPic(post.userProfilePic) ? post.userProfilePic : '';
                if (!pic) {
                    if (post.username === currentUsername) pic = nxRealPic(nxProfileCache[post.username]);
                    else if (nxProfileCache[post.username]) pic = nxRealPic(nxProfileCache[post.username]);
                }
                if (!pic) { pic = NX_BLANK_AVATAR; if (post.username) nxNeedPics[post.username] = 1; }
                try {
                    return window.generatePostHTML(Object.assign({}, post, {
                        pinned: o.pin,
                        content: nxRealPostContent(post),
                        userProfilePic: pic
                    }));
                } catch (e) {
                    // one bad post must never blank the whole feed
                    console.error('post render failed', post.id, e);
                    try { return window.generatePostHTML(Object.assign({}, post, { pinned: false, content: escapeHtml(nxPlainText(post.content || post.text || '')), userProfilePic: pic })); }
                    catch (e2) { return ''; }
                }
            }).join('');
            if (typeof window.postCard_observeVideos === 'function') window.postCard_observeVideos();
            if (typeof window.postCard_restoreLikes === 'function') window.postCard_restoreLikes(container);
            updateFeedHeaderState();
            nxResolveMissingPics();
        }
        function nxRepaintFeedPins() {
            if (groupSlug) nxPaintRealFeed();
            else renderFeedPosts();
        }
        function nxAfterPostsChanged() {
            nxUpdateBadges();
            nxRefreshChatActivity();
            nxRefreshGiMediaIfOpen();
            nxSyncThreadListeners();
            if (nxPendingPostFocus) nxTryFocusPost();
        }

        // ---- Chat: "posted in the feed" activity rows ----
        function nxChatPostEvents() {
            const cutoff = Date.now() - NX_POST_ACTIVITY_DAYS * 86400000;
            return Object.keys(nxPostIndex).map(k => nxPostIndex[k])
                .sort((a, b) => +b.time - +a.time)
                .slice(0, NX_POST_ACTIVITY_MAX)
                .map(p => {
                    const cs = nxThreads[p.id] || [];
                    const lastC = cs.length ? cs[cs.length - 1].time : null;
                    return Object.assign({}, p, { act: (lastC && +lastC > +p.time) ? lastC : p.time });
                })
                .filter(p => p.time && +p.act >= cutoff);
        }
        // A feed post + ALL of its comments, shown as one thread inside the chat.
        // Comments written here go to the post's comments (nexus_contributions), never to chat messages.
        function nxThreadCardHTML(p) {
            const id = escapeHtml(p.id);
            const cs = nxThreads[p.id] || [];
            // The post itself is an ordinary chat bubble holding the same card as "Discuss in chat"
            const m = {
                id: 'post_' + p.id,
                from: p.username === currentUsername ? 'me' : 'them',
                name: p.username || 'unknown',
                role: (groupData && groupData.creatorUsername === p.username) ? 'Owner' : 'Member',
                roleClass: 'role-member',
                avatar: '',
                text: '',
                time: p.time,
                reactions: {},
                status: 'read',
                postRef: { postId: p.id, username: p.username, fullName: p.fullName, text: p.text, mediaUrl: p.mediaUrl, mediaType: p.mediaType, headLabel: 'Posted in feed' }
            };
            const bubble = renderChatMessage(m, false, 'single').replace('class="msg-row', 'class="msg-row nx-post-row');
            const shown = cs.slice(-3);
            const rows = shown.map(c => `<div class="ct-comment${c.parentId ? ' reply' : ''}"><b>${c.author === currentUsername ? 'You' : '@' + escapeHtml(c.author)}</b> ${escapeHtml(c.text)}<span class="ct-time">${fmtClockTime(c.time)}</span></div>`).join('');
            const more = cs.length > 3 ? `<div class="ct-more" onclick="nxFocusPostInFeed('${id}', { comments: true })">View all ${cs.length} comments</div>` : '';
            // bubble + its comments are ONE unit (same width, same left edge); each part keeps its own background
            return `<div class="chat-thread ${m.from === 'me' ? 'out' : 'in'}" data-post="${id}">
                ${bubble}
                <div class="ct-block">
                    ${cs.length ? `<div class="ct-comments">${more}${rows}</div>` : ''}
                    <div class="ct-actions"><span onclick="nxThreadReply('${id}')"><i class="fa-regular fa-comment"></i> ${cs.length ? 'Reply to this post' : 'Comment on this post'}</span></div>
                </div>
            </div>`;
        }
        function nxRefreshChatActivity() {
            const sig = nxChatPostEvents().map(p => { const cs = nxThreads[p.id] || []; return p.id + ':' + p.text.length + ':' + (p.mediaUrl ? 1 : 0) + ':' + cs.length + ':' + (cs.length ? cs[cs.length - 1].id : ''); }).join('|');
            if (sig === nxPostActivitySig) return;
            nxPostActivitySig = sig;
            const flow = document.getElementById('chat-flow');
            if (!flow) return;
            const nearBottom = flow.scrollHeight - flow.scrollTop - flow.clientHeight < 80;
            const prev = flow.scrollTop;
            renderChatFlow();
            if (!nearBottom) flow.scrollTop = prev; // do not yank someone who is reading older messages
        }
        function nxThreadReply(postId) {
            const p = nxPostIndex[postId];
            if (!p) return;
            cancelReply();
            pendingThreadPostId = postId;
            document.getElementById('rcName').textContent = 'Comment on post by ' + (p.fullName || ('@' + p.username));
            document.getElementById('rcText').textContent = p.text || (p.mediaUrl ? (p.mediaType === 'video' ? '🎥 Video' : '📷 Photo') : 'Post');
            document.getElementById('replyComposerBar').classList.add('active');
            const di = document.getElementById('dockInput');
            if (di) { di.placeholder = 'Write a comment…'; di.focus(); }
        }
        async function nxSendThreadComment(postId, text) {
            if (!groupSlug) {
                (nxThreads[postId] = nxThreads[postId] || []).push({ id: 'l' + Date.now(), author: currentUsername, text: text, parentId: null, time: new Date() });
                nxRefreshChatActivity();
                return;
            }
            try {
                const authUser = await nxGrpAuthPromise;
                if (!authUser) { showToast('You need to be signed in', 'fa-triangle-exclamation'); return; }
                await db.collection('nexus_contributions').add({
                    author: currentUsername, text: text, postId: postId, parentId: null,
                    timestamp: FieldValue.serverTimestamp(), likes: 0
                });
            } catch (e) {
                console.error('comment error:', e);
                showToast('Could not post the comment — try again', 'fa-triangle-exclamation');
            }
        }
        // one listener per 10 posts (Firestore "in" limit) — keeps every post's comments live inside chat
        function nxSyncThreadListeners() {
            if (!groupSlug) return;
            const ids = Object.keys(nxPostIndex).map(k => nxPostIndex[k]).sort((a, b) => +b.time - +a.time).slice(0, NX_POST_ACTIVITY_MAX).map(p => p.id);
            const sig = ids.join('|');
            if (sig === nxThreadSig) return;
            nxThreadSig = sig;
            nxThreadUnsubs.forEach(u => { try { u(); } catch (e) {} });
            nxThreadUnsubs = [];
            for (let i = 0; i < ids.length; i += 10) {
                const chunk = ids.slice(i, i + 10);
                nxThreadUnsubs.push(db.collection('nexus_contributions').where('postId', 'in', chunk).onSnapshot(snap => {
                    chunk.forEach(id => { nxThreads[id] = []; });
                    snap.forEach(d => {
                        const x = d.data();
                        const t = x.timestamp && x.timestamp.toDate ? x.timestamp.toDate() : new Date();
                        (nxThreads[x.postId] = nxThreads[x.postId] || []).push({ id: d.id, author: x.author || '', text: x.text || '', parentId: x.parentId || null, time: t });
                    });
                    chunk.forEach(id => nxThreads[id].sort((a, b) => +a.time - +b.time));
                    nxUpdateBadges();
                    nxRefreshChatActivity();
                }, err => console.warn('thread listener error:', err && err.message)));
            }
        }

        // ---- Chat: post_ref card (a feed post shown inside a chat bubble) ----
        function nxPostRefCardHTML(ref) {
            const id = escapeHtml(ref.postId || '');
            const name = ref.fullName ? escapeHtml(ref.fullName) : '@' + escapeHtml(ref.username || 'unknown');
            const text = ref.text ? escapeHtml(ref.text.length > 160 ? ref.text.slice(0, 160) + '…' : ref.text) : '';
            const url = ref.mediaUrl ? escapeHtml(ref.mediaUrl) : '';
            const thumb = url
                ? (ref.mediaType === 'video'
                    ? `<div class="prc-thumb"><video src="${url}#t=0.1" preload="metadata" muted playsinline></video><span class="prc-play"><i class="fa-solid fa-play"></i></span></div>`
                    : `<div class="prc-thumb"><img src="${url}" alt=""></div>`)
                : '';
            return `<div class="post-ref-card" onclick="event.stopPropagation(); nxFocusPostInFeed('${id}')">
                ${thumb}
                <div class="prc-body">
                    <div class="prc-head"><i class="fa-solid fa-newspaper"></i> ${ref.headLabel ? escapeHtml(ref.headLabel) : 'Post by ' + name}</div>
                    ${text ? `<div class="prc-text">${text}</div>` : ''}
                    <div class="prc-actions"><span onclick="event.stopPropagation(); nxFocusPostInFeed('${id}')">View post</span><span onclick="event.stopPropagation(); nxFocusPostInFeed('${id}', { comments: true })">Comments</span></div>
                </div>
            </div>`;
        }

        // ---- Feed -> Chat: "Discuss in chat" ----
        function nxGroupPostDiscuss(postId) {
            const p = nxPostIndex[postId];
            if (!p) { showToast('Post is still loading — try again', 'fa-circle-info'); return; }
            cancelReply();
            pendingPostRef = {
                postId: p.id,
                username: p.username || '',
                fullName: p.fullName || '',
                text: (p.text || '').slice(0, 280),
                mediaUrl: p.mediaUrl || null,
                mediaType: p.mediaType || null
            };
            document.getElementById('rcName').textContent = 'Discussing post by ' + (p.fullName || ('@' + p.username));
            document.getElementById('rcText').textContent = p.text || (p.mediaUrl ? (p.mediaType === 'video' ? '🎥 Video' : '📷 Photo') : 'Post');
            document.getElementById('replyComposerBar').classList.add('active');
            switchMode('chat');
            setTimeout(() => { const i = document.getElementById('dockInput'); if (i) i.focus(); }, 150);
        }

        // ---- Chat -> Feed: "Post to feed" (message tray) ----
        function nxMessageMediaItems(m) {
            if (m.mediaArr && m.mediaArr.length) return m.mediaArr.map(i => ({ mediaUrl: i.mediaUrl, type: i.type || 'image' })).filter(i => i.mediaUrl);
            if (m.image) return [{ mediaUrl: m.image, type: 'image' }];
            if (m.video) return [{ mediaUrl: m.video, type: 'video' }];
            return [];
        }
        function nxCanPostToFeed(m) {
            if (!m || m.viewOnce || m.voice || m.postRef || m.pendingState) return false;
            if (m.feedPostId) return true;
            if (groupSlug && m.from !== 'me' && !isGroupAdmin) return false;
            return !!((m.text && m.text.trim()) || nxMessageMediaItems(m).length);
        }
        async function trayPostToFeed() {
            const m = chatMessages.find(x => x.id === activeTrayMsgId);
            closeMsgTray();
            if (!m) return;
            if (m.feedPostId) { nxFocusPostInFeed(m.feedPostId); return; }
            if (!nxCanPostToFeed(m)) { showToast('This message cannot be posted to the feed', 'fa-circle-info'); return; }
            const items = nxMessageMediaItems(m);
            const first = items[0] || null;
            const caption = (m.text || '').trim();

            if (!groupSlug) { // local preview mode
                const post = { id: 'p' + Date.now(), username: 'You', userProfilePic: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=100&auto=format&fit=crop&q=80',
                    baseText: caption, timestamp: new Date(), likesCount: 0, commentsCount: 0, sourceMessageId: m.id };
                if (first) { post.mediaUrl = first.mediaUrl; post.mediaType = first.type; }
                if (items.length > 1) post.mediaUrls = items.map(i => ({ url: i.mediaUrl, type: i.type }));
                feedPosts.unshift(post);
                m.feedPostId = post.id;
                renderFeedPosts();
                renderChatFlow();
                showToast('Posted to the feed', 'fa-newspaper');
                return;
            }

            try {
                const authUser = await nxGrpAuthPromise;
                if (!authUser) { showToast('You need to be signed in', 'fa-triangle-exclamation'); return; }
                const myProfile = await nxGetUserProfile(currentUsername);
                const doc = {
                    groupId: groupSlug,
                    groupPrivacy: (groupData && groupData.privacy === 'private') ? 'private' : 'public',   // feed shows private-group posts to members only
                    authorPrivate: false,   // a group post is seen by the group, not by the author's profile audience
                    username: currentUsername,
                    fullName: myProfile.fullName || '',
                    userProfilePic: nxRealPic(myProfile),
                    content: escapeHtml(caption).replace(/\n/g, '<br>'),
                    mediaUrl: first ? first.mediaUrl : null,
                    mediaType: first ? first.type : null,
                    background: null, taggedUsers: null, location: null, feeling: null, poll: null, deal: null, event: null,
                    likesCount: 0, commentsCount: 0, pinned: false,
                    authorUsername: currentUsername,
                    sourceMessageId: m.id,
                    sourceUsername: m.name || currentUsername,
                    timestamp: FieldValue.serverTimestamp()
                };
                if (items.length > 1) doc.mediaUrls = items.map(i => ({ url: i.mediaUrl, type: i.type }));
                const ref = await db.collection('posts').add(doc);
                m.feedPostId = ref.id;
                renderChatFlow();
                groupRef().collection('messages').doc(m.id).update({ feedPostId: ref.id }).catch(e => console.warn('feedPostId link not saved:', e && e.message));
                showToast('Posted to the feed', 'fa-newspaper');
            } catch (e) {
                console.error('trayPostToFeed error:', e);
                showToast('Could not post to the feed — check Firestore rules for /posts', 'fa-triangle-exclamation');
            }
        }

        // ---- Jump to a post in the feed (from chat card, search, pin, media tab...) ----
        function nxFocusPostInFeed(postId, opts) {
            if (!postId) return;
            try { closeChatSearch(); closeGroupInfo(); } catch (e) {}
            switchMode('feed');
            nxPendingPostFocus = { id: String(postId), comments: !!(opts && opts.comments), tries: 0 };
            nxTryFocusPost();
        }
        function nxTryFocusPost() {
            clearTimeout(nxFocusTimer); nxFocusTimer = null;
            const t = nxPendingPostFocus;
            if (!t) return;
            const area = document.getElementById('timeline-area');
            const card = area ? area.querySelector('.post-card[data-post-id="' + t.id.replace(/"/g, '\\"') + '"]') : null;
            if (card) {
                nxPendingPostFocus = null;
                requestAnimationFrame(() => {
                    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    card.classList.add('nx-post-flash');
                    setTimeout(() => card.classList.remove('nx-post-flash'), 2000);
                    if (t.comments && typeof window.handleCommentBtn === 'function') setTimeout(() => window.handleCommentBtn(t.id), 550);
                });
                return;
            }
            if (++t.tries > 24) { nxPendingPostFocus = null; showToast('This post is no longer available', 'fa-circle-info'); return; }
            nxFocusTimer = setTimeout(nxTryFocusPost, 250);
        }

        // ---- One group-wide pin (message OR post) ----
        function nxGroupPostPin(postId) {
            if (!nxCanPin()) return;
            if (pinnedPost && pinnedPost.id === postId) { nxDoUnpin(); return; }
            if (!nxPostIndex[postId]) { showToast('Post is still loading — try again', 'fa-circle-info'); return; }
            openPinDialog(postId, 'post');
        }
        function nxApplyGroupPin(item) {
            const before = (pinnedPost ? 'p:' + pinnedPost.id : '') + '|' + (pinnedMessageId || '');
            if (item && item.expiresAt && Date.now() > item.expiresAt) item = null;
            if (!item) { pinnedMessageId = null; pinnedPost = null; pinExpiresAt = 0; }
            else if (item.kind === 'post') {
                pinnedMessageId = null;
                pinnedPost = { id: item.id, title: item.title || 'Post', thumb: item.thumb || '', thumbType: item.thumbType || 'image' };
                pinExpiresAt = item.expiresAt || 0;
            } else {
                pinnedPost = null;
                pinnedMessageId = item.id;
                pinExpiresAt = item.expiresAt || 0;
            }
            const after = (pinnedPost ? 'p:' + pinnedPost.id : '') + '|' + (pinnedMessageId || '');
            renderPinnedBar();
            if (before !== after) nxRepaintFeedPins();
        }
        function nxPersistPin() {
            if (!groupSlug) return; // local preview — nothing to share
            let item = null;
            if (pinnedPost) item = { kind: 'post', id: pinnedPost.id, title: pinnedPost.title, thumb: pinnedPost.thumb || '', thumbType: pinnedPost.thumbType || 'image', expiresAt: pinExpiresAt, by: currentUsername };
            else if (pinnedMessageId) item = { kind: 'message', id: pinnedMessageId, expiresAt: pinExpiresAt, by: currentUsername };
            groupRef().update({ pinnedItem: item }).catch(e => {
                console.warn('pin not shared:', e && e.message);
                showToast('Pinned on this device only — could not share the pin with the group', 'fa-triangle-exclamation');
            });
        }
        function nxPinnedStripHTML() {
            nxExpirePinIfNeeded();
            if (!pinnedMessageId) return '';
            const m = chatMessages.find(x => x.id === pinnedMessageId);
            if (!m) return '';
            const label = m.text ? m.text
                : (m.mediaArr && m.mediaArr.length > 1) ? (m.mediaArr.length + ' Photos')
                : m.image ? 'Photo' : m.video ? 'Video' : m.voice ? 'Voice message'
                : m.postRef ? ('Post by @' + (m.postRef.username || '')) : 'Message';
            return `<div class="feed-pinned-strip" onclick="jumpToMessage('${escapeHtml(m.id)}')">
                <i class="fa-solid fa-thumbtack"></i>
                <div class="fps-body"><div class="fps-title">Pinned in chat · ${escapeHtml(m.from === 'me' ? 'You' : (m.name || 'Member'))}</div><div class="fps-text">${escapeHtml(label)}</div></div>
                <i class="fa-solid fa-comments fps-go"></i>
            </div>`;
        }
        function nxRenderFeedPinnedStrip() {
            const area = document.getElementById('feed-pin-area');
            if (area) area.innerHTML = nxPinnedStripHTML();
        }

        // ---- Unread badges on the Feed / Chat switch ----
        function nxSeenKey(kind) { return 'nx_grp_seen_' + kind + '_' + (groupSlug || 'demo'); }
        function nxGetSeen(kind) { try { return +localStorage.getItem(nxSeenKey(kind)) || 0; } catch (e) { return 0; } }
        function nxSetSeen(kind, ts) { try { localStorage.setItem(nxSeenKey(kind), String(ts || Date.now())); } catch (e) {} }
        function nxCurrentMode() {
            const cf = document.getElementById('chat-flow');
            return (cf && cf.style.display === 'none') ? 'feed' : 'chat';
        }
        function nxSetBadge(el, n) {
            el.textContent = n > 9 ? '9+' : (n > 0 ? String(n) : '');
            el.classList.toggle('show', n > 0);
        }
        function nxUpdateBadges() {
            const bf = document.getElementById('badgeFeed'), bc = document.getElementById('badgeChat');
            if (!bf || !bc) return;
            const mode = nxCurrentMode();
            const now = Date.now();
            let chatSeen = nxGetSeen('chat'), feedSeen = nxGetSeen('feed');
            if (!chatSeen) { chatSeen = now; nxSetSeen('chat', now); }   // first ever visit: nothing is "new"
            if (!feedSeen) { feedSeen = now; nxSetSeen('feed', now); }
            let nChat = 0, nFeed = 0;
            if (mode === 'chat') nxSetSeen('chat', now);
            else {
                nChat = chatMessages.filter(m => m.from === 'them' && +m.time > chatSeen).length;
                Object.keys(nxThreads).forEach(id => nxThreads[id].forEach(c => { if (c.author !== currentUsername && +c.time > chatSeen) nChat++; }));
            }
            if (mode === 'feed') nxSetSeen('feed', now);
            else nFeed = Object.keys(nxPostIndex).map(k => nxPostIndex[k]).filter(p => p.username !== currentUsername && +p.time > feedSeen).length;
            nxSetBadge(bc, nChat);
            nxSetBadge(bf, nFeed);
        }

        // ---- Group Info > Media: photos/videos from chat AND feed ----
        function nxCollectGroupMedia() {
            const out = [];
            chatMessages.forEach(m => {
                if (m.viewOnce) return;
                nxMessageMediaItems(m).forEach((it, i) => out.push({ src: 'chat', id: m.id, idx: i, type: it.type, url: it.mediaUrl, time: m.time }));
            });
            Object.keys(nxPostIndex).forEach(k => {
                const p = nxPostIndex[k];
                (p.mediaItems || []).forEach((it, i) => out.push({ src: 'post', id: p.id, idx: i, type: it.type || 'image', url: it.url, time: p.time }));
            });
            out.sort((a, b) => +b.time - +a.time);
            return out;
        }
        function nxRenderGiMedia() {
            const grid = document.getElementById('giMediaGrid');
            if (!grid) return;
            const items = nxCollectGroupMedia();
            if (!items.length && !groupSlug) return; // local preview keeps its sample photos
            nxGiMediaItems = items;
            if (!items.length) {
                grid.innerHTML = '<div class="gi-empty-tab" style="grid-column:1/-1;"><i class="fa-solid fa-image" style="font-size:22px; display:block; margin-bottom:10px; opacity:0.5;"></i>No media shared in this group yet.</div>';
                return;
            }
            grid.innerHTML = items.map((it, n) => `<div class="gi-media-cell" onclick="nxOpenGiMedia(${n})">${
                it.type === 'video'
                    ? `<video src="${escapeHtml(it.url)}#t=0.1" preload="metadata" muted playsinline></video><span class="gmc-vid"><i class="fa-solid fa-video"></i></span>`
                    : `<img src="${escapeHtml(it.url)}" alt="" loading="lazy">`
            }${it.src === 'post' ? '<span class="gmc-tag">POST</span>' : ''}</div>`).join('');
        }
        function nxRefreshGiMediaIfOpen() {
            const panel = document.getElementById('giPanelMedia');
            if (panel && panel.classList.contains('active')) nxRenderGiMedia();
        }
        function nxOpenGiMedia(n) {
            const it = nxGiMediaItems[n];
            if (!it) return;
            closeGroupInfo();
            if (it.src === 'chat') { switchMode('chat'); setTimeout(() => openMediaViewer(it.id, it.idx), 120); }
            else nxFocusPostInFeed(it.id);
        }

        // ---- composer: creates a new post using the SAME schema above,
        //      then hands it straight to window.generatePostHTML() ----
       // ---- composer state ----
        let composerType = 'text';
        let composerSelectedBg = 'default';
        let composerTaggedUsers = [];
        let composerLocation = '';
        let composerFeeling = null;
        let composerSelectedGroups = new Set();
        let addGroupsCache = null;

        const feelingOptions = [
            { emoji: '😊', label: 'happy' }, { emoji: '🥰', label: 'loved' }, { emoji: '😢', label: 'sad' },
            { emoji: '🎉', label: 'celebrating' }, { emoji: '💪', label: 'motivated' }, { emoji: '😴', label: 'tired' },
            { emoji: '🙏', label: 'grateful' }, { emoji: '🔥', label: 'excited' }, { emoji: '🤔', label: 'thoughtful' }
        ];

        function openComposer(type) {
            { const g = gxGate('feed', 'text'); if (g) { const t = gsToastFor(g, 'feed'); showToast(t[0], t[1]); return; } }
    document.getElementById('composerUserName').textContent = groupSlug ? currentUsername : 'You';
    document.getElementById('composerAvatar').removeAttribute('src');
           document.getElementById('composerPage').classList.add('active');
            if (type) setComposerType(type);
            initComposerBgScroll();
            setTimeout(() => document.getElementById('composerText').focus(), 150);
        }
        function closeComposer() {
            document.getElementById('composerPage').classList.remove('active');
            document.getElementById('composerText').value = '';
            document.getElementById('composerLocationInput').value = '';
            document.getElementById('composerLocationField').classList.remove('active');
            composerTaggedUsers = []; composerLocation = ''; composerFeeling = null;
            composerSelectedGroups = new Set();
            document.getElementById('cpGroupCountBadge').textContent = '0';
            document.getElementById('cpGroupCountBadge').classList.remove('show');
            selectBgSwatch('default', document.querySelector('.composer-bg-swatch[data-bg="default"]'));
            removeComposerMedia();
            renderComposerMetaChips();
            setComposerType('text');
        }
        function setComposerType(type) {
            if (type === 'poll') { const g = gxGate('feed', 'polls'); if (g && g.type === 'kind') { showToast('Sending polls isn’t allowed in this group', 'fa-ban'); return; } }
            composerType = type;
            ['Poll', 'Deal', 'Event', 'Location'].forEach(f => {
                const field = document.getElementById('composer' + f + 'Field');
                if (field) field.classList.toggle('active', f.toLowerCase() === type);
            });
            validateComposer();
        }
        function validateComposer() {
    const text = document.getElementById('composerText').value.trim();
    const isEmpty = text.length === 0;
    document.getElementById('composerPostBtn').disabled = isEmpty;
    document.getElementById('composerPostBtnTop').disabled = isEmpty;
        }
        function initComposerBgScroll() {
            const row = document.getElementById('composerBgRow');
            const backBtn = document.getElementById('composerBgBackBtn');
            row.onscroll = () => backBtn.classList.toggle('show', row.scrollLeft > 20);
        }
        function scrollBgRowToStart() {
            document.getElementById('composerBgRow').scrollTo({ left: 0, behavior: 'smooth' });
        }
        window.currentUserIsPremium = window.currentUserIsPremium || false; // TODO: wire to real subscription/tier field on the user doc
        const composerBgMap = {
            grad1: 'linear-gradient(135deg,#7b2ff7,#f107a3)', grad2: 'linear-gradient(135deg,#ff416c,#ff4b2b)',
            grad3: 'linear-gradient(135deg,#0f0c29,#302b63,#24243e)', grad4: 'linear-gradient(135deg,#4b1248,#f0729b)',
            grad5: 'linear-gradient(135deg,#8e2de2,#4a00e0)', grad6: 'linear-gradient(135deg,#f7971e,#ffd200)',
            grad7: 'linear-gradient(135deg,#00c6ff,#0072ff)', grad8: 'linear-gradient(180deg,#1a1006,#7a5210,#ffd76a)',
            grad9: 'linear-gradient(135deg,#11998e,#38ef7d)', grad10: 'linear-gradient(135deg,#ee0979,#ff6a00)',
            grad11: 'linear-gradient(135deg,#360033,#0b8793)', grad12: 'linear-gradient(135deg,#1e3c72,#2a5298)',
            grad13: 'linear-gradient(135deg,#e53935,#e35d5b)',
            prem1: 'linear-gradient(135deg,#ffd700,#ff8c00,#8b0000)', prem2: 'linear-gradient(135deg,#c0c0c0,#8a2be2,#000000)',
            prem3: 'linear-gradient(135deg,#00f5a0,#00d9f5,#7000ff)'
        };
        function selectBgSwatch(id, el, isPremium) {
            if (isPremium && !window.currentUserIsPremium) {
                showToast('This background is for Premium members only', 'fa-crown');
                return;
            }
            composerSelectedBg = id;
            document.querySelectorAll('.composer-bg-swatch').forEach(s => s.classList.remove('active'));
            if (el) el.classList.add('active');
            const ta = document.getElementById('composerText');
            if (id === 'default') {
                ta.classList.remove('bg-mode');
                ta.style.background = 'transparent';
            } else {
                ta.classList.add('bg-mode');
                ta.style.background = composerBgMap[id] || 'transparent';
            }
        }
        function renderComposerMetaChips() {
            const row = document.getElementById('composerMetaChipRow');
            let html = '';
            if (composerFeeling) html += `<div class="cmc-chip">${composerFeeling.emoji} feeling ${composerFeeling.label}<i class="fa-solid fa-xmark cmc-remove" onclick="removeFeelingChip()"></i></div>`;
            if (composerLocation) html += `<div class="cmc-chip"><i class="fa-solid fa-location-dot"></i> ${escapeHtml(composerLocation)}<i class="fa-solid fa-xmark cmc-remove" onclick="removeLocationChip()"></i></div>`;
            composerTaggedUsers.forEach(t => {
                html += `<div class="cmc-chip"><i class="fa-solid fa-user-tag"></i> ${escapeHtml(t.name)}<i class="fa-solid fa-xmark cmc-remove" onclick="removeTagChip('${t.id}')"></i></div>`;
            });
            row.innerHTML = html;
        }
        // ---- Tag people ----
        async function openTagPicker() {
            await nxEnsureMembers();
            const pool = groupSlug
                ? groupMembers.filter(m => m.username !== currentUsername)
                : groupMembers;
            document.getElementById('tagPickerBody').innerHTML = pool.length ? pool.map(m => {
                const tagged = composerTaggedUsers.some(t => t.id === m.id);
                return `<div class="invite-row">
                    <img src="${nxMemberPic(m)}" class="${m.pic ? '' : 'avatar-empty'}">
                    <div class="ir-name">${escapeHtml(m.name)}</div>
                    <button class="ir-invite-btn ${tagged ? 'invited' : ''}" onclick="toggleTagUser('${m.id}', '${escapeHtml(m.name).replace(/'/g, "\\'")}', '${nxMemberPic(m)}', this)">${tagged ? 'Tagged' : 'Tag'}</button>
                </div>`;
            }).join('') : `<p style="color:var(--text-sub); font-size:12.5px; text-align:center; padding:40px 0;">No members to tag yet</p>`;
            openSheetEl('tagPickerSheet');
        }
        function toggleTagUser(id, name, pic, btn) {
            const idx = composerTaggedUsers.findIndex(t => t.id === id);
            if (idx > -1) {
                composerTaggedUsers.splice(idx, 1);
                btn.textContent = 'Tag'; btn.classList.remove('invited');
            } else {
                composerTaggedUsers.push({ id, name, pic });
                btn.textContent = 'Tagged'; btn.classList.add('invited');
            }
            renderComposerMetaChips();
        }
        function removeTagChip(id) {
            composerTaggedUsers = composerTaggedUsers.filter(t => t.id !== id);
            renderComposerMetaChips();
        }
        // ---- Feeling / activity ----
        function openFeelingPicker() {
            document.getElementById('feelingGrid').innerHTML = feelingOptions.map(f => `
                <div class="feeling-item ${composerFeeling && composerFeeling.label === f.label ? 'active' : ''}" onclick="selectFeeling('${f.emoji}', '${f.label}')">
                    <span class="fi-emoji">${f.emoji}</span><span class="fi-label">${f.label}</span>
                </div>`).join('');
            openSheetEl('feelingPickerSheet');
        }
        function selectFeeling(emoji, label) {
            composerFeeling = { emoji, label };
            closeSheet('feelingPickerSheet');
            renderComposerMetaChips();
        }
        function removeFeelingChip() { composerFeeling = null; renderComposerMetaChips(); }
        // ---- Location ----
        function toggleLocationField() {
            const field = document.getElementById('composerLocationField');
            field.classList.toggle('active');
            if (field.classList.contains('active')) document.getElementById('composerLocationInput').focus();
        }
        function updateLocationChip() {
            composerLocation = document.getElementById('composerLocationInput').value.trim();
            renderComposerMetaChips();
        }
        function removeLocationChip() {
            composerLocation = '';
            document.getElementById('composerLocationInput').value = '';
            document.getElementById('composerLocationField').classList.remove('active');
            renderComposerMetaChips();
        }
        // ---- Add groups (real data: users/{me}/myGroups) ----
        async function openAddGroupsOverlay() {
            document.getElementById('addGroupsOverlay').classList.add('active');
            if (addGroupsCache) { renderAddGroupsList(addGroupsCache); return; }
            try {
                const authUser = await nxGrpAuthPromise;
                if (!authUser) { showToast('You need to be signed in', 'fa-triangle-exclamation'); return; }
                const mySnap = await db.collection('users').doc(currentUsername).collection('myGroups').get();
                const slugs = mySnap.docs.map(d => d.id).filter(s => s !== groupSlug);
                const groupDocs = await Promise.all(slugs.map(s => db.collection('groups').doc(s).get()));
                addGroupsCache = groupDocs.filter(d => d.exists).map(d => ({
                    slug: d.id,
                    name: d.data().name || d.id,
                    avatarUrl: d.data().avatarUrl || 'https://api.dicebear.com/7.x/shapes/svg?seed=' + encodeURIComponent(d.id),
                    memberCount: d.data().memberCount || 0
                }));
                renderAddGroupsList(addGroupsCache);
            } catch (e) {
                console.error('openAddGroupsOverlay error:', e);
                document.getElementById('addGroupsListBody').innerHTML = `<p style="color:var(--text-sub); font-size:12.5px; text-align:center; padding:40px 0;">Could not load your groups</p>`;
            }
        }
        function renderAddGroupsList(list) {
            document.getElementById('addGroupsListBody').innerHTML = list.length ? list.map(g => `
                <div class="cgo-row">
                    <img src="${g.avatarUrl}">
                    <div class="cgo-info">
                        <div class="cgo-name">${escapeHtml(g.name)}</div>
                        <div class="cgo-meta">${g.memberCount} member${g.memberCount === 1 ? '' : 's'}</div>
                    </div>
                    <input type="checkbox" ${composerSelectedGroups.has(g.slug) ? 'checked' : ''} onchange="toggleGroupCheckbox('${g.slug}')">
                </div>`).join('') : `<p style="color:var(--text-sub); font-size:12.5px; text-align:center; padding:40px 0;">You are not a member of any other groups yet</p>`;
        }
        function toggleGroupCheckbox(slug) {
            if (composerSelectedGroups.has(slug)) composerSelectedGroups.delete(slug);
            else composerSelectedGroups.add(slug);
        }
        function closeAddGroupsOverlay() {
            document.getElementById('addGroupsOverlay').classList.remove('active');
        }
        function saveGroupSelection() {
            const count = composerSelectedGroups.size;
            const badge = document.getElementById('cpGroupCountBadge');
            badge.textContent = count;
            badge.classList.toggle('show', count > 0);
            closeAddGroupsOverlay();
        }
        // ---- submit ----
        // ---- Photo/Video — real device gallery + Firebase Storage upload ----
        let composerUploadedMediaUrl = null;
        let composerUploadedMediaType = null;
        function triggerGalleryPicker() {
            { const g = gxGate('feed', 'photos'); if (g && g.type === 'kind') { showToast('Sending media isn’t allowed in this group', 'fa-ban'); return; } }
            document.getElementById('composerFileInput').click();
        }
        async function handleComposerFileSelect(event) {
            const file = event.target.files[0];
            if (!file) return;
            const isVideo = file.type.startsWith('video/');
            const preview = document.getElementById('composerMediaPreview');
            const img = document.getElementById('composerMediaImg');
            const vid = document.getElementById('composerMediaVideo');
            const localUrl = URL.createObjectURL(file);
            preview.classList.add('active');
            if (isVideo) {
                vid.src = localUrl; vid.style.display = 'block'; img.style.display = 'none';
            } else {
                img.src = localUrl; img.style.display = 'block'; vid.style.display = 'none';
            }
            document.getElementById('cmpUploadingBar').style.display = 'flex';
            try {
                const authUser = await nxGrpAuthPromise;
                if (!authUser) { showToast('You need to be signed in', 'fa-triangle-exclamation'); return; }
                const idToken = await authUser.getIdToken();
                const formData = new FormData();
                formData.append('file', file);
                formData.append('type', 'posts');
                formData.append('username', currentUsername);
                const res = await fetch(MEDIA_UPLOAD_ENDPOINT, {
                    method: 'POST',
                    headers: { 'Authorization': 'Bearer ' + idToken },
                    body: formData
                });
                const rawText = await res.text();
                console.log('UPLOAD RESPONSE', res.status, rawText.slice(0, 300));
                let data;
                try { data = JSON.parse(rawText); }
                catch (parseErr) { throw new Error('Server returned HTML (status ' + res.status + ')'); }
                if (!res.ok || !data.success) throw new Error(data.error || 'Upload failed');
                composerUploadedMediaUrl = data.url || data.mediaUrl || data.secure_url || null;
                if (!composerUploadedMediaUrl) throw new Error('No URL in server response');
                composerUploadedMediaType = isVideo ? 'video' : 'image';
               validateComposer();
            } catch (e) {
                console.error('media upload error:', e);
                showToast('Upload failed: ' + e.message, 'fa-triangle-exclamation');
                removeComposerMedia();
            } finally {
                document.getElementById('cmpUploadingBar').style.display = 'none';
            }
        }
        function removeComposerMedia() {
            composerUploadedMediaUrl = null;
            composerUploadedMediaType = null;
            document.getElementById('composerFileInput').value = '';
            document.getElementById('composerMediaPreview').classList.remove('active');
            document.getElementById('composerMediaImg').style.display = 'none';
            document.getElementById('composerMediaVideo').style.display = 'none';
        }
        // ---- submit ----
        function submitComposer() {
            const text = document.getElementById('composerText').value.trim();
            if (!text) return;

            const extra = {
                background: composerSelectedBg !== 'default' ? composerSelectedBg : null,
                taggedUsers: composerTaggedUsers,
                location: composerLocation || null,
                feeling: composerFeeling
            };

            if (groupSlug && composerUploadedMediaUrl) {
                submitRealGroupPost(text, composerUploadedMediaUrl, extra, composerUploadedMediaType);
                return;
            }
            if (groupSlug && composerType === 'text') {
                submitRealGroupPost(text, null, extra);
                return;
            }
            if (groupSlug && composerType === 'poll') {
                const opts = [document.getElementById('pollOpt1').value, document.getElementById('pollOpt2').value, document.getElementById('pollOpt3').value].filter(Boolean);
                extra.poll = { options: (opts.length ? opts : ['Yes', 'No']).map(l => ({ label: l, votes: 0 })), voters: [] };
                submitRealGroupPost(text, null, extra);
                return;
            }
            if (groupSlug && composerType === 'deal') {
                extra.deal = { title: document.getElementById('dealTitle').value || 'New item', price: document.getElementById('dealPrice').value || '—' };
                submitRealGroupPost(text, null, extra);
                return;
            }
            if (groupSlug && composerType === 'event') {
                extra.event = { title: document.getElementById('eventTitle').value || 'New Event', date: document.getElementById('eventDate').value || '' };
                submitRealGroupPost(text, null, extra);
                return;
            }

            const post = {
                id: 'p' + Date.now(),
                username: 'You',
                userProfilePic: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=100&auto=format&fit=crop&q=80',
                baseText: text,
                timestamp: new Date(),
                likesCount: 0,
                commentsCount: 0,
                background: extra.background,
                taggedUsers: extra.taggedUsers.length ? extra.taggedUsers : null,
                location: extra.location,
                feeling: extra.feeling
            };
            if (composerUploadedMediaUrl) {
                post.mediaUrl = composerUploadedMediaUrl;
                post.mediaType = composerUploadedMediaType;
            }
            if (composerType === 'poll') {
                const opts = [document.getElementById('pollOpt1').value, document.getElementById('pollOpt2').value, document.getElementById('pollOpt3').value].filter(Boolean);
                post.poll = { options: (opts.length ? opts : ['Yes', 'No']).map(l => ({ label: l, votes: 0 })), myVote: null };
            } else if (composerType === 'deal') {
                post.deal = { title: document.getElementById('dealTitle').value || 'New item', price: document.getElementById('dealPrice').value || '—' };
            } else if (composerType === 'event') {
                post.event = { title: document.getElementById('eventTitle').value || 'New Event', date: document.getElementById('eventDate').value || '' };
            }
            feedPosts.unshift(post);
            closeComposer();
            renderFeedPosts();
            showToast('Your post is live!', 'fa-circle-check');
        }
        async function submitRealGroupPost(text, mediaUrl, extra = {}, mediaType) {
            { const g = gxGate('feed', mediaUrl ? 'photos' : (extra && extra.poll ? 'polls' : 'text')); if (g) { const t = gsToastFor(g, 'feed'); showToast(t[0], t[1]); return; } }
            try {
                const authUser = await nxGrpAuthPromise;
                if (!authUser) { showToast('You need to be signed in', 'fa-triangle-exclamation'); return; }
                const targetGroups = [groupSlug, ...composerSelectedGroups];
                const myProfile = await nxGetUserProfile(currentUsername);
                const nxPriv = {};   // privacy of every group this post goes to (own group from memory, the others read once)
                await Promise.all(targetGroups.map(async gid => {
                    if (gid === groupSlug) { nxPriv[gid] = (groupData && groupData.privacy === 'private') ? 'private' : 'public'; return; }
                    try { const gs = await db.collection('groups').doc(gid).get(); nxPriv[gid] = (gs.exists && gs.data().privacy === 'private') ? 'private' : 'public'; }
                    catch (e) { nxPriv[gid] = 'private'; }   // unknown -> safest
                }));
                await Promise.all(targetGroups.map(gid => db.collection('posts').add({
                    groupId: gid,
                    groupPrivacy: nxPriv[gid],
                    authorPrivate: false,
                    username: currentUsername,
                    fullName: myProfile.fullName || '',
                    userProfilePic: nxRealPic(myProfile),
                    content: text,
                    mediaUrl: mediaUrl || null,
                    mediaType: mediaUrl ? (mediaType || 'image') : null,
                    background: extra.background || null,
                    taggedUsers: extra.taggedUsers && extra.taggedUsers.length ? extra.taggedUsers : null,
                    location: extra.location || null,
                    feeling: extra.feeling || null,
                    poll: extra.poll || null,
                    deal: extra.deal || null,
                    event: extra.event || null,
                    likesCount: 0,
                    commentsCount: 0,
                    pinned: false,
                    authorUsername: currentUsername,
                    timestamp: FieldValue.serverTimestamp()
                })));
                gx.lastSent.feed = Date.now();
                gsCountPost('feed');
                closeComposer();
                removeComposerMedia();
                if (targetGroups.length > 1) showToast('Posted to ' + targetGroups.length + ' groups', 'fa-circle-check');
            } catch (e) {
                console.error('submitRealGroupPost error:', e);
                showToast('Could not publish — check Firestore rules for /posts', 'fa-triangle-exclamation');
            }
        }

        // ============================================================
        // 7. STORY / HIGHLIGHT VIEWER
        // ============================================================
        const groupHighlights = [
            { img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&auto=format&fit=crop&q=80', label: 'Launch' },
            { img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=900&auto=format&fit=crop&q=80', label: 'Deals' },
            { img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=900&auto=format&fit=crop&q=80', label: 'Events' },
            { img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&auto=format&fit=crop&q=80', label: 'Tech' }
        ];
        let currentStoryIndex = 0;

        function viewGroupHighlight(index) {
            currentStoryIndex = index;
            renderGroupStory();
            document.getElementById('storyViewerOverlay').style.display = 'block';
        }
        function renderGroupStory() {
            const story = groupHighlights[currentStoryIndex];
            document.getElementById('storyUsername').textContent = story.label + ' — ' + ((document.getElementById('giGroupNameLabel') || {}).textContent || 'Group');
            document.getElementById('storyTime').textContent = fmtRelative(new Date(Date.now() - 1000*60*60*(currentStoryIndex+2)));
            const wrap = document.getElementById('storyMediaWrap');
            const existing = wrap.querySelector('.story-slide');
            if (existing) existing.remove();
            const slide = document.createElement('div');
            slide.className = 'story-slide';
            slide.innerHTML = `<img src="${story.img}">`;
            wrap.insertBefore(slide, wrap.firstChild);
        }
        function nextGroupStory() {
            if (currentStoryIndex < groupHighlights.length - 1) { currentStoryIndex++; renderGroupStory(); }
            else closeGroupStoryViewer();
        }
        function prevGroupStory() {
            if (currentStoryIndex > 0) { currentStoryIndex--; renderGroupStory(); }
        }
        function closeGroupStoryViewer() {
            document.getElementById('storyViewerOverlay').style.display = 'none';
        }

        // ============================================================
        // 8. FEED HEADER TRANSPARENCY ON SCROLL
        // ============================================================
        function nxGroupHeaderEl() {
            // Yana daukar header din wannan group KAI TSAYE (ba document.querySelector('header')
            // ba, wanda a SPA zai iya kama wani header na daban).
            const left = document.getElementById('headerLeftFeed');
            return (left && left.closest('header')) || document.querySelector('header');
        }
        function updateFeedHeaderState() {
            const header = nxGroupHeaderEl();
            const chatFlow = document.getElementById('chat-flow');
            if (!header || !chatFlow) return;
            if (chatFlow.style.display !== 'none') return; // chat mode — ba a taba header ba

            // Header yana bayyana ne KAWAI idan sunan group (a cikin feed) ya kai gefen
            // header din — ba lambar pixel ta kafaffiya ba, don haka yana aiki ko wane
            // element ne ke scrolling (window ko feedView).
            const nameEl = document.getElementById('groupNameFeed');
            let pastName;
            if (nameEl && nameEl.offsetParent !== null) {
                pastName = nameEl.getBoundingClientRect().top <= header.offsetHeight;
            } else {
                const feedView = document.getElementById('feedView');
                const y = Math.max((feedView && feedView.scrollTop) || 0, window.scrollY || 0, document.documentElement.scrollTop || 0);
                pastName = y >= 120;
            }
            header.classList.toggle('header-feed-transparent', !pastName);
        }

        // ============================================================
        // 9. INIT / DESTROY  (SPA lifecycle — router.js calls these)
        // ------------------------------------------------------------
        // Everything that used to run once at native <script> execution
        // time now runs inside initPage(), so it re-runs correctly every
        // time the router navigates INTO group.html (including switching
        // straight from one ?group=slug to another without a full reload).
        // destroyPage() undoes anything that would otherwise leak or go
        // stale (Firestore listeners, window/document listeners, timers).
        // ============================================================
        function onFeedScrollNX() { updateFeedHeaderState(); }
        function onWindowScrollNX() { updateFeedHeaderState(); }
        // Capture-phase: scroll events ba sa bubbling, don haka wannan yana kama scroll
        // na KOWANE element (window, feedView, ko wani wrapper) — ko da element din an
        // maye gurbinsa bayan SPA navigation.
        function onAnyScrollCaptureNX() { updateFeedHeaderState(); }
        let nxInitTimers = [];
        function onPageShowNX() { updateFeedHeaderState(); }
        function onVisibilityChangeNX() { if (!document.hidden) updateFeedHeaderState(); }

        function nxEnsureMediaUpload() {
            const ready = () => {
                window.mediaUploadAdapter = {
                    inputEl: () => document.getElementById('dockInput'),
                    roomId: () => groupSlug || 'group',
                    recipientLabel: () => (groupData && groupData.name) || 'Group',
                    send: (payload) => (groupSlug ? sendRealGroupMessage(payload) : Promise.resolve(pushOutgoingMessage(payload))),
                    addPending: (info) => addPendingMedia(info)
                };
                if (typeof initMediaUpload === 'function') initMediaUpload();
                else showToast('Photo module did not load', 'fa-triangle-exclamation');
            };
            if (typeof initMediaUpload === 'function') { ready(); return; }
            const s = document.createElement('script');
            s.src = 'media-upload.js?v=' + Date.now();
            s.onload = ready;
            s.onerror = ready;
            document.body.appendChild(s);
        }
       function nxPatchUi() {
            const rb = document.getElementById('rotateBtnCap');
            if (rb && !rb.dataset.svg) {
                rb.dataset.svg = '1';
                rb.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M7.47 21.49C4.2 19.93 1.86 16.76 1.5 13H0c.51 6.16 5.66 11 11.95 11 .23 0 .44-.02.66-.03L8.8 20.15l-1.33 1.34zM12.05 0c-.23 0-.44.02-.66.04l3.81 3.81 1.33-1.33C19.8 4.07 22.14 7.24 22.5 11H24c-.51-6.16-5.66-11-11.95-11zM16 14h2V8c0-1.11-.9-2-2-2h-6v2h6v6zm-8 2V4H6v2H4v2h2v8c0 1.1.89 2 2 2h8v2h2v-2h2v-2H8z"/></svg>';
            }
            nxEnsurePinUi();
            // long-press must open OUR menu only: no browser text-selection / copy-share card
            const fl = document.getElementById('chat-flow');
            if (fl && !fl.dataset.noctx) { fl.dataset.noctx = '1'; fl.addEventListener('contextmenu', (e) => e.preventDefault()); }
        }

        function initPage() {
            // Re-derive per-navigation identity fresh every time.
            currentUsername = localStorage.getItem('nexus_user_session');
            if (!currentUsername) { window.location.href = 'login.html'; return; }
            // Share duk scroll lock da page na baya ya bari — yanzu, da kuma bayan
            // router ya gama saka HTML/CSS (rAF + 350ms), don kada wani abu ya sake kulle shi.
            nxUnlockScroll();
            nxInitTimers.forEach(clearTimeout); nxInitTimers = [];
            requestAnimationFrame(() => { nxUnlockScroll(); updateFeedHeaderState(); });
            nxInitTimers.push(setTimeout(() => { nxUnlockScroll(); updateFeedHeaderState(); }, 350));
            nxInitTimers.push(setTimeout(updateFeedHeaderState, 900));
            nxInitTimers.push(setTimeout(() => nxDiagnoseScroll('after-init'), 1500));
            nxPrepareNeuralMenu();
            nxPatchUi();
            nxResetUnifiedState();

            nxGrpAuthPromise = new Promise(resolve => { nxGrpAuthResolve = resolve; });
            auth.onAuthStateChanged(user => { nxGrpAuthResolve(user); });

            groupSlug = new URLSearchParams(window.location.search).get('group');
            document.documentElement.classList.toggle('gi-loading', !!groupSlug);

            // Reset per-group/per-visit state so leftovers from a previous
            // group (or a previous visit) can't bleed into this one.
            try { fmStop(); fm.slug = null; var _fo = document.getElementById('fmOv'); if (_fo) _fo.classList.remove('active'); } catch (e) {}
            groupData = null;
            isGroupAdmin = false;
            nxResetMembersState();
            groupFeedLoaded = false;
            feedRendered = false;
            replyTarget = null;
            pinnedMessageId = null;
            activeTrayMsgId = null;
            typingIndicatorActive = false;
            currentEmojiCat = 0;
            groupMuted = false;
            currentThemeIndex = 0;
            composerType = 'text';
            composerSelectedBg = 'default';
            composerTaggedUsers = [];
            composerLocation = '';
            composerFeeling = null;
            composerSelectedGroups = new Set();
            addGroupsCache = null;
            composerUploadedMediaUrl = null;
            composerUploadedMediaType = null;
            currentStoryIndex = 0;
            if (recTimer) { clearInterval(recTimer); recTimer = null; }
            recSeconds = 0;

            document.addEventListener('scroll', onAnyScrollCaptureNX, { passive: true, capture: true });
            window.addEventListener('scroll', onWindowScrollNX, { passive: true });
            // Hardening: re-check header state whenever the tab/page becomes visible
            // again (covers browser tab-resume / back-forward-cache restores, where
            // no scroll event fires but the header could otherwise show stale state).
            window.addEventListener('pageshow', onPageShowNX);
            document.addEventListener('visibilitychange', onVisibilityChangeNX);

            // initial paint: chat is the default view, render it through the unified renderer.
            // Skip the demo/hardcoded messages when this is a REAL group (?group=slug) —
            // only show them in local preview mode so real groups don't flash demo content
            // before Firestore data loads.
            // Header texts start EMPTY in group.html (no hardcoded group name can ever flash).
            // Local preview (no ?group=) gets its demo texts here; a real group gets its own name
            // from the cache / Firestore in initRealGroup().
            (function nxHeaderTexts() {
                const T = {
                    groupTitleChat: 'Northern Innovators Hub 2026', groupSubtitleChat: '● 12.4K members',
                    groupTitleFeed: 'Northern Innovators Hub 2026', giGroupNameLabel: 'Northern Innovators Hub 2026',
                    giMetaText: '12.4K members', groupNameFeed: 'Northern Innovators Hub 2026',
                    groupMetaFeed: 'Public group · 12.4K members',
                    composerAudienceLabel: 'Northern Innovators Hub 2026 · Everyone', tabAll: 'All Members (12.4K)'
                };
                Object.keys(T).forEach(id => { const el = document.getElementById(id); if (el) el.textContent = groupSlug ? '' : T[id]; });
                const inv = document.querySelector('.invite-subtitle'); if (inv) inv.textContent = groupSlug ? '' : 'Northern Innovators Hub 2026';
                const sc = document.querySelector('.stack-count'); if (sc) sc.textContent = groupSlug ? '' : '+12.4K';
            })();
            if (!groupSlug) {
                renderChatFlow();
            } else {
                chatMessages = [];
            }
            if (!groupSlug) { nxIndexPosts(feedPosts); nxRefreshChatActivity(); }
            initRealGroup();
            // one realistic "is typing…" demo cycle so the indicator is visibly wired up
            // — only in local preview (no ?group=); a real group shouldn't get a fake message injected.
            
     if (!groupSlug) {
                demoTypingTimeout = setTimeout(() => {
                    const cf = document.getElementById('chat-flow');
                    if (cf && cf.style.display !== 'none') {
                        simulateIncomingTyping();
                        demoMsgTimeout = setTimeout(() => {
                            stopIncomingTyping();
                            chatMessages.push({ id: 'c' + Date.now(), from: 'them', name: 'Zainab_TrustID', role: 'Member', roleClass: 'role-member', verified: false,
                                avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&auto=format&fit=crop&q=80',
                                text: 'This update looks fantastic — great work everyone! 🔥', time: new Date(), reactions: {}, starred: false });
                            renderChatFlow();
                        }, 2600);
                    }
                }, 4000);
     }
            const savedMode = localStorage.getItem('nexus_group_mode');
            if (savedMode === 'feed') {
                switchMode('feed');
            }

            // Zuwa daga chats.html avatar-popup (message icon) tare da
            // ?autofocus=1 — wannan yana doke saved 'nexus_group_mode' din
            // (ko da an bar Feed tab a baya), yana tilasta Chat mode, sannan
            // ya bude keyboard din kai tsaye akan typing bar (#dockInput).
            if (new URLSearchParams(window.location.search).get('autofocus') === '1') {
                switchMode('chat');
                requestAnimationFrame(() => {
                    const dockInput = document.getElementById('dockInput');
                    if (dockInput) dockInput.focus();
                });
            }
        nxEnsureMediaUpload();
        }
        // ============================================================
        // GX — GROUP PERMISSIONS (Phase 5)
        // groups/{id}.access = { feed: CFG, chat: CFG }
        // CFG = { mode:'open'|'selected'|'closed', users:[username], until:ms|0,
        //         perms:{photos,voice,files,polls,stickers}  (false = off for members),
        //         exc:{ voice:[username], ... }  (keep a permission that is off for everyone),
        //         slow: seconds }
        // Owner and admins are never limited. Time-limited closing ends by itself when `until` passes.
        // ============================================================
        const GX_KINDS = [
            ['photos', 'Photos & videos', 'fa-image', 'media'],
            ['voice', 'Voice messages', 'fa-microphone', 'media'],
            ['files', 'Files', 'fa-file-lines', 'media'],
            ['polls', 'Polls', 'fa-square-poll-horizontal', 'inter'],
            ['stickers', 'Stickers & GIFs', 'fa-face-smile', 'inter']
        ];
        const GX_SLOW = [0, 10, 30, 60, 300, 3600];
        const GX_SLOW_LABEL = ['Off', '10s', '30s', '1m', '5m', '1h'];
        const gx = { tab: null, open: { media: true, inter: true, pace: true }, chips: null, sheet: null, q: '', sel: [], lastSent: { feed: 0, chat: 0 }, timer: null, notice: null, noticeTimer: null, cleaned: {} };

        function gxCfg(tab) {
            const a = (groupData && groupData.access && groupData.access[tab]) || {};
            return {
                mode: a.mode || 'open',
                users: Array.isArray(a.users) ? a.users : [],
                until: +a.until || 0,
                perms: Object.assign({ photos: true, voice: true, files: true, polls: true, stickers: true }, a.perms || {}),
                exc: a.exc || {},
                slow: +a.slow || 0
            };
        }
        function gxMode(cfg) { return (cfg.mode !== 'open' && cfg.until && Date.now() >= cfg.until) ? 'open' : cfg.mode; }
        function gxStaff() { return !groupSlug || !!isGroupAdmin; }
        // null = allowed, otherwise { type, msg, wait }
        function gxGate(tab, kind) {
            if (!groupSlug) return null;
            const gsD = gsDecideNow(tab);
            if (gsD.block) return gsD.block;
            { const rg = (typeof fmRespectGate === 'function') ? fmRespectGate() : null; if (rg && tab === 'chat') return rg; }
            if (gxStaff()) return null;
            const cfg = gxCfg(tab), mode = gxMode(cfg);
            if (!gsD.allow && (mode === 'closed' || (mode === 'selected' && !cfg.users.includes(currentUsername)))) return { type: 'closed' };
            if (kind && kind !== 'text' && cfg.perms[kind] === false && !((cfg.exc[kind] || []).includes(currentUsername))) return { type: 'kind', kind };
            if (cfg.slow) {
                const wait = Math.ceil((gx.lastSent[tab] + cfg.slow * 1000 - Date.now()) / 1000);
                if (wait > 0) return { type: 'slow', wait };
            }
            return null;
        }
        function gxKindOf(extra) {
            if (!extra) return 'text';
            if (extra.voice) return 'voice';
            if (extra.sticker || extra.gif) return 'stickers';
            if (extra.image || extra.video || (extra.mediaArr && extra.mediaArr.length)) return 'photos';
            const t = String(extra.text || '');
            if (t.indexOf('📄') === 0) return 'files';
            if (t.indexOf('📊') === 0) return 'polls';
            return 'text';
        }
        function gxWaitLabel(s) { return s >= 60 ? Math.floor(s / 60) + 'm ' + String(s % 60).padStart(2, '0') + 's' : s + 's'; }

        // ---------- the bar (always inside the typing-bar position) ----------
        function gxBarHtml(g) {
            const gd = t => '<b class="gd">' + t + '</b>';
            { const gb = gsBlockText(g); if (gb) return gb; }
            if (g.type === 'respect') return ['fa-hourglass-half', gd(escapeHtml(g.who || 'An elder')) + ' spoke first · you can reply in ' + gd(g.wait + 's') + (fmResp().emergency ? ' · <u class="rt-urg" onclick="fmRespectUrgent()">Send urgent message</u>' : '')];
            if (g.type === 'closed') return ['fa-lock', 'Only ' + gd('admins') + ' can send messages'];
            if (g.type === 'slow') return ['fa-hourglass-half', 'Slow mode · wait ' + gd(gxWaitLabel(g.wait))];
            if (g.kind === 'polls') return ['fa-ban', 'Sending polls isn’t allowed in this group'];
            if (g.kind === 'stickers') return ['fa-ban', 'Sending stickers isn’t allowed in this group'];
            return ['fa-ban', 'Sending media isn’t allowed in this group'];
        }
        function gxShowNotice(g, ms) {
            gx.notice = g;
            clearTimeout(gx.noticeTimer);
            gx.noticeTimer = ms ? setTimeout(() => { gx.notice = null; gxRefreshBar(); }, ms) : null;
            gxRefreshBar();
        }
        function gxRefreshBar() {
            const dock = document.getElementById('dockContainer');
            if (!dock) return;
            const mount = dock.querySelector('[data-nx-composer-bar="group"]') || dock.querySelector(':scope > .composer-bar');
            let bar = document.getElementById('gxBar');
            if (!groupSlug) { if (bar) bar.remove(); if (mount) mount.style.display = ''; gsRefreshStrip(true); return; }
            // what to show: a standing state first (closed / slow), else a short notice after a blocked tap
            let g = gxGate('chat', 'text');
            if (!g && gx.notice) g = gx.notice;
            if (!g) { if (bar) bar.style.display = 'none'; if (mount) mount.style.display = ''; gsRefreshStrip(false); gxDecorateAttach(); return; }
            gsRefreshStrip(true);
            if (g.type === 'quiet' && g.show === 'hide') { if (bar) bar.style.display = 'none'; if (mount) mount.style.display = 'none'; gxDecorateAttach(); return; }
            if (!bar) {
                bar = document.createElement('div');
                bar.id = 'gxBar';
                bar.className = 'gx-bar';
                if (mount && mount.parentNode) mount.parentNode.insertBefore(bar, mount.nextSibling); else dock.appendChild(bar);
            }
            const h = gxBarHtml(g);
            const html = '<i class="fa-solid ' + h[0] + '"></i><span>' + h[1] + '</span>';
            if (bar.dataset.h !== html) { bar.innerHTML = html; bar.dataset.h = html; }
            bar.style.display = 'flex';
            if (mount) mount.style.display = 'none';
            gxDecorateAttach();
        }
        const GX_ATTACH = { Gallery: 'photos', File: 'files', Poll: 'polls' };
        function gxDecorateAttach() {
            document.querySelectorAll('#attachMenu .tg-attach-item').forEach(it => {
                const lab = (it.querySelector('span') || {}).textContent;
                const kind = GX_ATTACH[lab];
                if (!kind) return;
                const g = (groupSlug && !gxStaff()) ? gxGate('chat', kind) : null;
                const locked = !!(g && g.type === 'kind');
                it.classList.toggle('gx-locked', locked);
                let b = it.querySelector('.gx-lockb');
                if (locked) {
                    const ic = it.querySelector('.tg-attach-icon');
                    if (!b) { b = document.createElement('i'); b.className = 'fa-solid fa-lock gx-lockb'; it.appendChild(b); }
                    if (ic) { b.style.left = (ic.offsetLeft + ic.offsetWidth - 16) + 'px'; b.style.top = (ic.offsetTop - 2) + 'px'; }
                } else if (b) b.remove();
                it.dataset.gxKind = kind;
            });
        }
        // a blocked tap on the attach sheet or the mic shows the notice in the bar position
        function gxIntercept(e) {
            if (!groupSlug || gxStaff()) return;
            const item = e.target.closest && e.target.closest('#attachMenu .tg-attach-item.gx-locked');
            if (item) {
                e.stopPropagation(); e.preventDefault();
                gxShowNotice({ type: 'kind', kind: item.dataset.gxKind }, 3000);
                return;
            }
            const mic = e.target.closest && e.target.closest('#micTrigger');
            if (mic) {
                const g = gxGate('chat', 'voice');
                if (g && g.type === 'kind') { e.stopPropagation(); e.preventDefault(); gxShowNotice(g, 3000); }
            }
        }
        function gxTick() {
            if (!groupSlug) return;
            gsTick();
            gxRefreshBar();
            if (gxStaff()) gxCleanExpired();
            const ov = document.getElementById('gxOv');
            if (ov && ov.classList.contains('active')) gxRenderMain();
        }
        // admin's device tidies a finished timed closing (the server scheduler does the same for everyone)
        function gxCleanExpired() {
            ['feed', 'chat'].forEach(tab => {
                const cfg = gxCfg(tab);
                if (cfg.mode !== 'open' && cfg.until && Date.now() >= cfg.until + 2000 && !gx.cleaned[tab + cfg.until]) {
                    gx.cleaned[tab + cfg.until] = 1;
                    gxSave(tab, { mode: 'open', until: 0 });
                }
            });
        }

        // ---------- saving ----------
        function gxSave(tab, patch) {
            if (!groupSlug || !gxStaff()) return;
            const up = {};
            Object.keys(patch).forEach(k => {
                up['access.' + tab + '.' + k] = patch[k];
                if (!groupData.access) groupData.access = {};
                if (!groupData.access[tab]) groupData.access[tab] = {};
                const parts = k.split('.');
                let o = groupData.access[tab];
                for (let i = 0; i < parts.length - 1; i++) { o[parts[i]] = o[parts[i]] || {}; o = o[parts[i]]; }
                o[parts[parts.length - 1]] = patch[k];
            });
            groupRef().update(up).catch(e => { console.warn('permissions not saved:', e && e.message); showToast('Could not save — try again', 'fa-triangle-exclamation'); });
            gxRenderMain();
            gxRefreshBar();
        }

        // ---------- screen ----------
        function gxIc(i, sz) { return '<div style="width:' + sz + 'px;height:' + sz + 'px;border-radius:' + (sz * .35) + 'px;background:rgba(227,196,141,.14);display:flex;align-items:center;justify-content:center;flex-shrink:0" class="gd"><i class="fa-solid ' + i + '" style="font-size:' + (sz * .4) + 'px"></i></div>'; }
        function gxXc(n) { return '<span class="chip sm" style="margin-right:6px;background:rgba(227,196,141,.14);color:#E3C48D"><i class="fa-solid fa-user-plus" style="font-size:10px;margin-right:5px"></i>' + n + '</span>'; }
        function gxSw(on) { return '<div class="sw' + (on ? ' on' : '') + '"></div>'; }
        const GX_G = 'background:linear-gradient(135deg,#d9b877,#a9783f);color:#1a1205';
        function gxLeft(until) {
            const m = Math.ceil((until - Date.now()) / 60000);
            if (m < 60) return Math.max(m, 1) + ' min';
            if (m < 1440) { const h = Math.floor(m / 60), mm = m % 60; return mm ? h + 'h ' + mm + 'm' : h + ' hour' + (h > 1 ? 's' : ''); }
            const d = new Date(until);
            return d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' }) + ' ' + d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', hour12: false });
        }
        function gxCard(cfg) {
            const mode = gxMode(cfg), k = mode === 'open' ? 0 : mode === 'selected' ? 1 : 2;
            const n = cfg.users.length;
            const timed = mode !== 'open' && cfg.until;
            const M = {
                0: ['fa-lock-open', 'Posting is open', 'Everyone in the group can post', 'rgba(34,197,94,.14)', '#4ade80'],
                1: ['fa-user-check', 'Posting is limited', 'Only ' + n + ' selected member' + (n === 1 ? '' : 's') + ' can post' + (timed ? ' · reopens in ' + gxLeft(cfg.until) : ''), 'rgba(227,196,141,.14)', '#E3C48D'],
                2: ['fa-lock', 'Posting is closed', timed ? 'Reopens in ' + gxLeft(cfg.until) : 'Members cannot post. You still can.', 'rgba(239,68,68,.14)', '#ff6b6b']
            }[k];
            const tri = '<div style="display:flex;background:rgba(255,255,255,.06);border-radius:18px;padding:4px;height:56px">' +
                [['fa-lock-open', 'Open', 'open'], ['fa-user-check', 'Selected', 'selected'], ['fa-lock', 'Closed', 'closed']].map((x, i) =>
                    '<div data-gx="mode:' + x[2] + '" style="flex:1;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font-size:12px;font-weight:700;' + (i === k ? GX_G : 'color:#8a8f9a') + '"><i class="fa-solid ' + x[0] + '"></i>' + x[1] + '</div>').join('') + '</div>';
            const chips = (gx.chips && gx.chips === mode && k > 0)
                ? '<div style="display:flex;gap:6px;margin-top:12px;justify-content:space-between">' + ['Until I reopen', '1 hour', '8 hours', 'Custom'].map((x, i) =>
                    '<span data-gx="chip:' + i + '" style="height:40px;padding:0 11px;border-radius:20px;display:inline-flex;align-items:center;font-size:13px;font-weight:700;white-space:nowrap;' + (i === 0 ? GX_G : 'background:rgba(255,255,255,.06);color:#c9ccd3') + '">' + x + '</span>').join('') + '</div>'
                : '';
            return '<div class="cd pd" style="text-align:center;padding:20px 14px 14px"><div style="display:inline-flex;width:52px;height:52px;border-radius:50%;background:' + M[3] + ';align-items:center;justify-content:center;color:' + M[4] + '"><i class="fa-solid ' + M[0] + '" style="font-size:20px"></i></div><div style="font-size:19px;font-weight:800;margin:10px 0 2px">' + M[1] + '</div><div class="mut" style="font-size:13px;margin-bottom:16px">' + M[2] + '</div>' + tri + chips + '</div>';
        }
        function gxAcc(key, title, icon, sub, body) {
            const open = gx.open[key];
            return '<div class="cd"><div class="row" data-gx="acc:' + key + '" style="min-height:58px">' + gxIc(icon, 36) + '<div class="tx"><b>' + title + '</b><div class="sub">' + sub + '</div></div><i class="fa-solid fa-chevron-' + (open ? 'up' : 'down') + ' mut" style="font-size:12px"></i></div>' + (open ? body : '') + '</div>';
        }
        function gxRow(cfg, k) {
            const n = (cfg.exc[k[0]] || []).length;
            return '<div class="row" data-gx="row:' + k[0] + '"><i class="fa-solid ' + k[2] + ' ic"></i><div class="tx">' + k[1].replace('&', '&amp;') + '</div>' + (n ? gxXc(n) : '') + '<div data-gx="sw:' + k[0] + '" class="sw' + (cfg.perms[k[0]] ? ' on' : '') + '"></div></div>';
        }
        function gxOffList(cfg, group, names) {
            const off = GX_KINDS.filter(k => k[3] === group && cfg.perms[k[0]] === false).map(k => names[k[0]]);
            return off.length ? off.join(', ') + ' off' : 'All allowed';
        }
        function gxMain(cfg) {
            const mediaOff = gxOffList(cfg, 'media', { photos: 'Photos', voice: 'Voice', files: 'Files' });
            const interOff = gxOffList(cfg, 'inter', { polls: 'Polls', stickers: 'Stickers' });
            const si = Math.max(0, GX_SLOW.indexOf(cfg.slow));
            const slow = '<div class="pd" style="padding-top:4px"><div style="display:flex;justify-content:space-between;font-size:12px;font-weight:600;color:#8a8f9a">' + GX_SLOW_LABEL.map((x, k) => '<span class="' + (k === si ? 'gd' : '') + '">' + x + '</span>').join('') + '</div><div data-gx="slowtrack" style="margin-top:10px;height:4px;border-radius:2px;background:rgba(255,255,255,.12);position:relative;touch-action:none"><div style="position:absolute;left:0;width:' + (si * 20) + '%;height:4px;background:#C09060;border-radius:2px"></div><div style="position:absolute;left:calc(' + (si * 20) + '% - 9px);top:-7px;width:18px;height:18px;border-radius:50%;background:#E3C48D"></div></div></div>';
            return gxCard(cfg) +
                gxAcc('media', 'Media', 'fa-photo-film', mediaOff, GX_KINDS.filter(k => k[3] === 'media').map(k => gxRow(cfg, k)).join('')) +
                gxAcc('inter', 'Interaction', 'fa-comments', interOff, GX_KINDS.filter(k => k[3] === 'inter').map(k => gxRow(cfg, k)).join('')) +
                gxAcc('pace', 'Pace', 'fa-hourglass-half', si ? 'Slow mode ' + GX_SLOW_LABEL[si] : 'Slow mode off', slow) +
                '<div class="note">Exceptions keep a permission even when it is off for everyone. Tap a permission to choose them.</div>';
        }
        function gxEnsureOv() {
            let ov = document.getElementById('gxOv');
            if (ov) return ov;
            ov = document.createElement('div');
            ov.id = 'gxOv';
            ov.className = 'gx-ov';
            ov.innerHTML = '<div class="gx-scroll"><div class="hd"><i class="fa-solid fa-arrow-left" data-gx="close"></i><span class="t">Permissions</span><i class="fa-solid fa-check ok" data-gx="close"></i></div><div class="seg" id="gxSeg"></div><div id="gxMain"></div></div><div id="gxSheet"></div>';
            (document.getElementById('page-content') || document.body).appendChild(ov);
            ov.addEventListener('click', gxClick);
            ov.addEventListener('input', gxInput);
            ov.addEventListener('pointerdown', gxPointer);
            return ov;
        }
        function gxRenderMain() {
            const main = document.getElementById('gxMain');
            if (!main) return;
            document.getElementById('gxSeg').innerHTML = ['feed', 'chat'].map(t => '<span data-gx="tab:' + t + '" class="' + (gx.tab === t ? 'on' : '') + '">' + (t === 'feed' ? 'Feed' : 'Chat') + '</span>').join('');
            main.innerHTML = gxMain(gxCfg(gx.tab));
        }
        function openGroupPermissions() {
            if (!groupSlug || !gxStaff()) return;
            gx.tab = gx.tab || (localStorage.getItem('nexus_group_mode') === 'feed' ? 'feed' : 'chat');
            gx.chips = null; gx.sheet = null;
            const ov = gxEnsureOv();
            gxRenderMain();
            document.getElementById('gxSheet').innerHTML = '';
            ov.classList.add('active');
            nxEnsureMembers();
        }
        function closeGroupPermissions() {
            const ov = document.getElementById('gxOv');
            if (ov) ov.classList.remove('active');
            gx.sheet = null;
        }

        // ---------- member picker (Who can post / exceptions) ----------
        function gxPeople() { return groupMembers.filter(m => m.username && m.role === 'Member'); }
        function gxSheetHtml() {
            const s = gx.sheet;
            if (!s) return '';
            const q = gx.q.trim().toLowerCase();
            const list = gxPeople().filter(m => !q || (m.name || '').toLowerCase().includes(q) || (m.username || '').toLowerCase().includes(q));
            const title = s.type === 'who' ? 'Who can post' : s.label;
            const search = '<div style="margin:0 14px 10px;height:36px;border-radius:18px;background:rgba(255,255,255,.06);display:flex;align-items:center;gap:10px;padding:0 14px;font-size:14px"><i class="fa-solid fa-magnifying-glass" style="font-size:13px;color:#9aa0ab"></i><input id="gxQ" type="text" class="gx-q" placeholder="Search members" autocomplete="off" value="' + escapeHtml(gx.q) + '">' + (gx.q ? '<i data-gx="qclear" class="fa-solid fa-circle-xmark" style="font-size:14px;color:#6f7480"></i>' : '') + '</div>';
            const rows = list.map(m => '<div class="ci" data-gx="pick:' + escapeHtml(m.username) + '"><div class="nx-av"><img src="' + nxMemberPic(m) + '" class="' + (m.pic ? '' : 'avatar-empty') + '" alt=""></div><div class="m"><div class="n">' + escapeHtml(m.name) + '</div><div class="u">@' + escapeHtml(m.username) + '</div></div><div class="ck' + (gx.sel.includes(m.username) ? ' on' : '') + '">' + (gx.sel.includes(m.username) ? '<i class="fa-solid fa-check"></i>' : '') + '</div></div>').join('');
            return '<div class="scrim" data-gx="scrim"></div><div class="sheet"><div class="gr"></div><div class="st2">' + escapeHtml(title) + ' <span class="gd" style="font-size:14px;margin-left:6px">' + gx.sel.length + ' selected</span></div>' + search + '<div class="cd gx-plist" style="background:rgba(255,255,255,.055);padding:4px 0;margin-bottom:10px">' + (rows || '<div class="gi-empty-tab" style="padding:18px">No members found.</div>') + '</div><div style="padding:0 14px"><div class="btn" data-gx="done" style="height:48px">Done</div></div></div>';
        }
        function gxOpenSheet(s) {
            gx.sheet = s; gx.q = '';
            nxEnsureMembers().then(() => { document.getElementById('gxSheet').innerHTML = gxSheetHtml(); });
            document.getElementById('gxSheet').innerHTML = gxSheetHtml();
        }
        function gxCloseSheet() { gx.sheet = null; gx.q = ''; document.getElementById('gxSheet').innerHTML = ''; }

        // ---------- events ----------
        function gxClick(e) {
            const t = e.target.closest('[data-gx]');
            if (!t) return;
            const [a, v] = t.dataset.gx.split(':');
            const tab = gx.tab, cfg = gxCfg(tab);
            if (a === 'close') return closeGroupPermissions();
            if (a === 'tab') { gx.tab = v; gx.chips = null; return gxRenderMain(); }
            if (a === 'acc') { gx.open[v] = !gx.open[v]; return gxRenderMain(); }
            if (a === 'mode') {
                if (v === 'open') { gx.chips = null; return gxSave(tab, { mode: 'open', until: 0 }); }
                if (v === 'closed') { gx.chips = 'closed'; return gxSave(tab, { mode: 'closed', until: 0 }); }
                gx.sel = cfg.users.slice();
                gx.prev = { mode: cfg.mode, until: cfg.until };
                if (cfg.mode !== 'selected') gxSave(tab, { mode: 'selected', until: 0 });
                return gxOpenSheet({ type: 'who' });
            }
            if (a === 'chip') {
                const i = +v;
                const mode = gxMode(cfg);
                gx.chips = null;
                if (i === 0) return gxSave(tab, { until: 0 });
                if (i === 3) return gxCustomUntil(tab);
                return gxSave(tab, { until: Date.now() + (i === 1 ? 3600000 : 8 * 3600000) });
            }
            if (a === 'sw') {
                e.stopPropagation();
                return gxSave(tab, { ['perms.' + v]: !cfg.perms[v] });
            }
            if (a === 'row') {
                const k = GX_KINDS.find(x => x[0] === v);
                gx.sel = (cfg.exc[v] || []).slice();
                return gxOpenSheet({ type: 'exc', kind: v, label: k ? k[1] : v });
            }
            if (a === 'pick') {
                const i = gx.sel.indexOf(v);
                if (i >= 0) gx.sel.splice(i, 1); else gx.sel.push(v);
                const q = document.getElementById('gxQ');
                const pos = q ? q.selectionStart : 0, had = q && document.activeElement === q;
                document.getElementById('gxSheet').innerHTML = gxSheetHtml();
                if (had) { const q2 = document.getElementById('gxQ'); q2.focus(); q2.setSelectionRange(pos, pos); }
                return;
            }
            if (a === 'qclear') { gx.q = ''; document.getElementById('gxSheet').innerHTML = gxSheetHtml(); const q = document.getElementById('gxQ'); if (q) q.focus(); return; }
            if (a === 'scrim') {
                const s = gx.sheet;
                gxCloseSheet();
                // cancelled before anybody was chosen: go back to how posting was
                if (s && s.type === 'who' && gx.prev && !cfg.users.length && gx.prev.mode !== 'selected') gxSave(tab, { mode: gx.prev.mode, until: gx.prev.until });
                return;
            }
            if (a === 'done') {
                const s = gx.sheet;
                if (!s) return;
                const sel = gx.sel.slice();
                gxCloseSheet();
                if (s.type === 'who') { gx.chips = 'selected'; return gxSave(tab, { mode: 'selected', users: sel, until: 0 }); }
                return gxSave(tab, { ['exc.' + s.kind]: sel });
            }
        }
        function gxInput(e) {
            if (e.target.id !== 'gxQ') return;
            gx.q = e.target.value;
            const pos = e.target.selectionStart;
            document.getElementById('gxSheet').innerHTML = gxSheetHtml();
            const q = document.getElementById('gxQ');
            q.focus(); q.setSelectionRange(pos, pos);
        }
        function gxPointer(e) {
            const tr = e.target.closest && e.target.closest('[data-gx="slowtrack"]');
            if (!tr) return;
            const set = ev => {
                const r = tr.getBoundingClientRect();
                const i = Math.max(0, Math.min(5, Math.round(((ev.clientX - r.left) / r.width) * 5)));
                if (gxCfg(gx.tab).slow !== GX_SLOW[i]) gxSave(gx.tab, { slow: GX_SLOW[i] });
            };
            set(e);
            const mv = ev => { const t2 = document.querySelector('[data-gx="slowtrack"]'); if (t2) { const r = t2.getBoundingClientRect(); const i = Math.max(0, Math.min(5, Math.round(((ev.clientX - r.left) / r.width) * 5))); if (gxCfg(gx.tab).slow !== GX_SLOW[i]) gxSave(gx.tab, { slow: GX_SLOW[i] }); } };
            const up = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); };
            window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
        }
        // "Custom": the phone's own date-and-time picker
        function gxCustomUntil(tab) {
            const inp = document.createElement('input');
            inp.type = 'datetime-local';
            inp.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
            document.body.appendChild(inp);
            const done = () => setTimeout(() => inp.remove(), 300);
            inp.addEventListener('change', () => {
                const ms = inp.value ? new Date(inp.value).getTime() : 0;
                if (ms > Date.now()) gxSave(tab, { until: ms });
                done();
            });
            inp.addEventListener('blur', done);
            try { inp.showPicker ? inp.showPicker() : inp.click(); } catch (e) { inp.click(); }
        }

        // ---------- wiring ----------
        // Role-based visibility: .nx-staff = owner/admins only, .nx-owner = group owner only.
        function nxApplyRoles() {
            const staff = nxIAmStaff(), owner = nxIAmOwner();
            document.querySelectorAll('.nx-staff').forEach(el => el.classList.toggle('nx-hide', !staff));
            document.querySelectorAll('.nx-owner').forEach(el => el.classList.toggle('nx-hide', !owner));
        }
        function gxOnGroup() {
            nxApplyRoles();
            const item = document.getElementById('gxMenuPerm');
            if (item) item.style.display = (groupSlug && gxStaff()) ? '' : 'none';
            const item2 = document.getElementById('gxMenuSched');
            if (item2) item2.style.display = (groupSlug && gxStaff()) ? '' : 'none';
            if (groupSlug) gsListen();
            gxRefreshBar();
            const ov = document.getElementById('gxOv');
            if (ov && ov.classList.contains('active')) { if (!gxStaff()) closeGroupPermissions(); else gxRenderMain(); }
        }
        function gxInit() {
            if (!gx.timer) gx.timer = setInterval(gxTick, 1000);
            if (!gx.bound) {
                gx.bound = true;
                document.addEventListener('click', gxIntercept, true);
                document.addEventListener('mousedown', gxIntercept, true);
                document.addEventListener('touchstart', gxIntercept, true);
            }
            gxOnGroup();
        }
        function gxDestroy() {
            clearInterval(gx.timer); gx.timer = null;
            clearTimeout(gx.noticeTimer); gx.notice = null;
            if (gx.bound) {
                gx.bound = false;
                document.removeEventListener('click', gxIntercept, true);
                document.removeEventListener('mousedown', gxIntercept, true);
                document.removeEventListener('touchstart', gxIntercept, true);
            }
            const ov = document.getElementById('gxOv'); if (ov) ov.remove();
            const bar = document.getElementById('gxBar'); if (bar) bar.remove();
            gx.sheet = null; gx.chips = null; gx.tab = null; gx.lastSent = { feed: 0, chat: 0 }; gx.cleaned = {};
        }

        // ===== schedule engine (shared with the server) =====
        // ============================================================
        // Access-schedule engine — pure functions, no DOM, no Firebase.
        // The same file runs in the app (inlined) and on the server (require).
        // Every time is read in the GROUP's own IANA time zone (sched.tz).
        // ============================================================
        const GS_DAY = 86400000;
        const gsFmt = {};
        function gsValidTz(tz) { try { new Intl.DateTimeFormat('en-US', { timeZone: tz }); return tz; } catch (e) { return 'UTC'; } }
        function gsParts(ms, tz) {
            tz = gsValidTz(tz || 'UTC');
            const f = gsFmt[tz] || (gsFmt[tz] = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }));
            const o = {};
            f.formatToParts(new Date(ms)).forEach(p => { if (p.type !== 'literal') o[p.type] = +p.value; });
            const wd = (new Date(Date.UTC(o.year, o.month - 1, o.day)).getUTCDay() + 6) % 7; // 0 = Monday
            return { y: o.year, m: o.month, d: o.day, h: o.hour % 24, mi: o.minute, wd };
        }
        // local wall-clock time in tz -> epoch ms
        function gsZoned(y, m, d, h, mi, tz) {
            const want = Date.UTC(y, m - 1, d, h, mi);
            let g = want;
            for (let i = 0; i < 3; i++) { const p = gsParts(g, tz); g += want - Date.UTC(p.y, p.m - 1, p.d, p.h, p.mi); }
            return g;
        }
        function gsMin(hhmm) { const a = String(hhmm || '0:0').split(':'); return (+a[0] || 0) * 60 + (+a[1] || 0); }
        function gsPad(n) { return String(n).padStart(2, '0'); }
        function gsDateKey(ms, tz) { const p = gsParts(ms, tz); return p.y + '-' + gsPad(p.m) + '-' + gsPad(p.d); }
        // midnight (in tz) of the day that contains ms, plus n days
        function gsDayStart(ms, tz, n) { const p = gsParts(ms, tz); const t = new Date(Date.UTC(p.y, p.m - 1, p.d + (n || 0))); return gsZoned(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate(), 0, 0, tz); }
        function gsAt(ms, tz, n, hhmm) { const p = gsParts(ms, tz); const t = new Date(Date.UTC(p.y, p.m - 1, p.d + (n || 0))); const mm = gsMin(hhmm); return gsZoned(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate(), Math.floor(mm / 60), mm % 60, tz); }
        function gsIsoWeek(ms, tz) { const p = gsParts(ms, tz); const d = new Date(Date.UTC(p.y, p.m - 1, p.d)); const n = (d.getUTCDay() + 6) % 7; d.setUTCDate(d.getUTCDate() - n + 3); const f = new Date(Date.UTC(d.getUTCFullYear(), 0, 4)); return 1 + Math.round(((d - f) / GS_DAY - 3 + ((f.getUTCDay() + 6) % 7)) / 7); }

        // ---------- quiet hours ----------
        function gsQuietSchedules(q) { return (q && q.sch) || []; }
        // is `ms` inside a closed stretch of one schedule?
        function gsSchClosed(s, ms, tz) {
            if (!s || !s.on) return null;
            const p = gsParts(ms, tz), nowM = p.h * 60 + p.mi, a = gsMin(s.from), b = gsMin(s.to), days = s.days || [0, 1, 2, 3, 4, 5, 6];
            const open = s.type === 'open';
            if (open) { // chat is open only inside the window, on the chosen days
        if (!days.includes(p.wd)) return null;
        const inside = a < b ? (nowM >= a && nowM < b) : (nowM >= a || nowM < b);
        return inside ? null : s;
            }
            if (a < b) return (days.includes(p.wd) && nowM >= a && nowM < b) ? s : null;
            if (nowM >= a) return days.includes(p.wd) ? s : null;                 // evening part belongs to today
            if (nowM < b) return days.includes((p.wd + 6) % 7) ? s : null;        // morning part belongs to yesterday
            return null;
        }
        function gsQuietNow(q, ms, tz) {
            if (!q || !q.on) return null;
            if (q.holidays && (q.holidayList || []).includes(gsDateKey(ms, tz))) return null;
            for (const s of gsQuietSchedules(q)) { const c = gsSchClosed(s, ms, tz); if (c) return c; }
            return null;
        }
        // when does chat open again (scan minute by minute, at most 8 days)
        function gsReopenAt(q, ms, tz) {
            let t = Math.floor(ms / 60000) * 60000 + 60000;
            for (let i = 0; i < 8 * 1440; i++, t += 60000) if (!gsQuietNow(q, t, tz)) return t;
            return 0;
        }

        // ---------- presentations + moments (a "session" = one person may post between from and to) ----------
        function gsMomentHits(m, dayMs, tz) {
            const p = gsParts(dayMs, tz), dk = p.y + '-' + gsPad(p.m) + '-' + gsPad(p.d);
            const b = String(m.date || '').split('-').map(Number);
            if (b.length < 3 || !b[0]) return false;
            if (m.repeat === 'weekly') { const base = gsParts(gsZoned(b[0], b[1], b[2], 12, 0, tz), tz).wd; return p.wd === base && dk >= m.date; }
            if (m.repeat === 'monthly') return p.d === b[2] && dk >= m.date;
            if (m.repeat === 'yearly') return p.d === b[2] && p.m === b[1] && dk >= m.date;
            return dk === m.date;
        }
        function gsSessionsOnDay(S, dayMs, tz) {
            const out = [], p = gsParts(dayMs, tz), dk = p.y + '-' + gsPad(p.m) + '-' + gsPad(p.d);
            const pres = S && S.pres;
            if (pres && pres.on) (pres.slots || []).forEach(sl => {
        if (!(sl.days || []).includes(p.wd)) return;
        const ext = ((pres.ext || {})[sl.id + '|' + dk] || 0) * 60000;
        const key = sl.id + '|' + dk;
        if (sl.once && sl.once !== dk) return;
        if ((pres.skipped || {})[key] || (pres.ended || {})[key]) return;
        out.push({ key, kind: 'slot', id: sl.id, user: (pres.over || {})[key] || sl.user, from: gsAt(dayMs, tz, 0, sl.from), to: gsAt(dayMs, tz, 0, sl.to) + ext, title: '' });
            });
            const mom = S && S.mom;
            if (mom && mom.on) (mom.list || []).forEach(m => {
        if (!gsMomentHits(m, dayMs, tz)) return;
        const ext = ((mom.ext || {})[m.id + '|' + dk] || 0) * 60000;
        const key = m.id + '|' + dk;
        if ((mom.skipped || {})[key] || (mom.ended || {})[key]) return;
        out.push({ key, kind: 'moment', id: m.id, user: (mom.over || {})[key] || m.user, from: gsAt(dayMs, tz, 0, m.from || '09:00'), to: gsAt(dayMs, tz, 0, m.to || '10:00') + ext, title: m.title || '' });
            });
            return out.sort((a, b) => a.from - b.from);
        }
        function gsSessionNow(S, ms, tz) {
            for (const off of [-1, 0]) { // yesterday's session may run past midnight
        const list = gsSessionsOnDay(S, gsDayStart(ms, tz, off) + 3600000, tz);
        const hit = list.find(x => ms >= x.from && ms < x.to);
        if (hit) return hit;
            }
            return null;
        }
        function gsSessionsNext(S, ms, tz, n, days) {
            const out = [];
            for (let i = 0; i < (days || 370) && out.length < n; i++) {
        gsSessionsOnDay(S, gsDayStart(ms, tz, i) + 3600000, tz).forEach(x => { if (x.from > ms && out.length < n) out.push(x); });
            }
            return out;
        }

        // ---------- rotation: { on, cur, until, queue:[usernames after cur], days, repeat, random, remind } ----------
        function gsRotAt(r, ms) {
            if (!r || !r.on || !r.cur) return null;
            let cur = r.cur, until = +r.until || 0, q = (r.queue || []).slice(), g = 0;
            const per = (r.days || 7) * GS_DAY;
            while (until && ms >= until && g++ < 800) {
        if (!q.length) { if (!r.repeat) return { ended: true, cur: null, until, queue: [] }; q.push(cur); }
        const nx = q.shift(); if (r.repeat) q.push(cur); cur = nx; until += per;
            }
            return { cur, until, queue: q, ended: false };
        }
        function gsRotPlan(r, ms, n) {
            const s = gsRotAt(r, ms); if (!s || s.ended) return [];
            const out = [{ user: s.cur, until: s.until }];
            let q = s.queue.slice(), cur = s.cur, until = s.until; const per = (r.days || 7) * GS_DAY;
            for (let i = 1; i < n; i++) {
        if (!q.length) { if (!r.repeat) break; q.push(cur); }
        const nx = q.shift(); if (r.repeat) q.push(cur); cur = nx; until += per; out.push({ user: cur, until });
            }
            return out;
        }

        // ---------- vendor ads: { on, def, v:[{user, p:[7]}], used:{ 'YYYY-MM-DD': { user: n } } } ----------
        function gsVenP(V, v) { const d = V && V.def != null ? +V.def : 2; return v.p || [d, d, d, d, d, 0, 0]; }
        function gsVenQuota(V, user, ms, tz) {
            if (!V || !V.on) return null;
            const v = (V.v || []).find(x => x.user === user); if (!v) return null;
            const p = gsParts(ms, tz), allowed = +(gsVenP(V, v)[p.wd] || 0);
            const used = +((((V.used || {})[gsDateKey(ms, tz)]) || {})[user] || 0);
            return { allowed, used, left: Math.max(0, allowed - used) };
        }
        function gsVenTotals(V) {
            const v = (V && V.v) || [], days = [0, 1, 2, 3, 4, 5, 6].map(d => v.reduce((a, x) => a + (+(gsVenP(V, x)[d]) || 0), 0));
            return { vendors: v.filter(x => gsVenP(V, x).some(n => +n > 0)).length, days, max: Math.max(0, ...days) };
        }
        function gsVenOpenNow(V, ms, tz) {
            if (!V || !V.on) return [];
            return (V.v || []).map(x => Object.assign({ user: x.user }, gsVenQuota(V, x.user, ms, tz))).filter(x => x.allowed > 0 && x.left > 0);
        }

        // ---------- the one answer the app and the server both use ----------
        // returns { block, allow, info }
        //   block: null | { type:'quiet'|'pres'|'rot'|'ven', ... }   (this person cannot post now)
        //   allow: true when a schedule names this person for this moment (overrides a closed/selected base)
        //   info : something to show in the bar even when posting is allowed (presenter is live, vendor quota)
        function gsDecide(S, user, staff, ms, tz) {
            const res = { block: null, allow: false, info: null };
            if (!S) return res;
            const q = S.quiet && S.quiet.on ? gsQuietNow(S.quiet, ms, tz) : null;
            if (q && !(staff && S.quiet.admins !== false)) { res.block = { type: 'quiet', until: gsReopenAt(S.quiet, ms, tz), name: q.name || '', show: S.quiet.show || 'read' }; return res; }
            if (staff) return res;
            const now = gsSessionNow(S, ms, tz), gated = (S.pres && S.pres.on) || (S.mom && S.mom.on);
            if (gated) {
        if (now && now.user === user) { res.allow = true; res.info = { type: 'live', until: now.to, kind: now.kind }; }
        else if (now) { res.block = { type: 'pres', mode: 'other', user: now.user, until: now.to }; return res; }
        else {
            // only block when this group really uses sessions as its way of opening (a presentation schedule with slots)
            const hasAny = ((S.pres && S.pres.on && (S.pres.slots || []).length) || (S.mom && S.mom.on && (S.mom.list || []).length));
            if (hasAny) { const nx = gsSessionsNext(S, ms, tz, 1, 14)[0]; res.block = { type: 'pres', mode: 'next', user: nx ? nx.user : '', start: nx ? nx.from : 0 }; return res; }
        }
            }
            const rot = S.rot && S.rot.on ? gsRotAt(S.rot, ms) : null;
            if (rot && !rot.ended) {
        if (rot.cur === user) { res.allow = true; res.info = res.info || { type: 'turn', until: rot.until }; }
        else { res.block = { type: 'rot', user: rot.cur, until: rot.until }; return res; }
            }
            const vq = gsVenQuota(S.ven, user, ms, tz);
            if (vq) {
        if (vq.left > 0) res.info = res.info || { type: 'ven', left: vq.left, allowed: vq.allowed };
        else { res.block = { type: 'ven', allowed: vq.allowed, used: vq.used }; return res; }
            }
            return res;
        }

        // ---------- reminders (the server calls this every minute) ----------
        // returns [{ key, user, title, body, at }] for events whose time falls in (from, to]
        function gsDueReminders(S, tab, from, to, tz) {
            const out = [], R = (S && S.rem) || {};
            if (!R.on) return out;
            const before = (+R.before || 10) * 60000, label = tab === 'feed' ? 'Feed' : 'Chat';
            const push = (key, user, at, title, body) => { if (user && at > from && at <= to) out.push({ key: tab + '|' + key, user, at, title, body }); };
            for (let i = -1; i <= 1; i++) {
        gsSessionsOnDay(S, gsDayStart(to, tz, i) + 3600000, tz).forEach(x => {
            if (R.start !== false) push('pre|' + x.key, x.user, x.from - before, 'Your slot starts in ' + Math.round(before / 60000) + ' min', label + ' · ' + gsPad(gsParts(x.from, tz).h) + ':' + gsPad(gsParts(x.from, tz).mi));
            if (R.open !== false) push('open|' + x.key, x.user, x.from, label + ' is open for you', 'Closes at ' + gsPad(gsParts(x.to, tz).h) + ':' + gsPad(gsParts(x.to, tz).mi));
            if (R.close !== false) push('close|' + x.key, x.user, x.to - 5 * 60000, '5 minutes left', 'Wrap up your last post');
        });
            }
            const rot = S.rot && S.rot.on ? gsRotAt(S.rot, to) : null;
            if (rot && !rot.ended && rot.queue.length) {
        const rb = (+S.rot.remind || 60) * 60000;
        push('rot|' + rot.until, rot.queue[0], rot.until - rb, 'Your turn is coming', label + ' · opens for you soon');
            }
            return out;
        }
        // rotation write-back for the server: returns the new stored fields when a turn has ended
        function gsRotAdvance(r, ms, shuffle) {
            if (!r || !r.on || !r.cur || !r.until || ms < r.until) return null;
            const s = gsRotAt(r, ms); if (!s) return null;
            if (s.ended) return { on: false, cur: '', queue: [], until: 0 };
            let queue = s.queue;
            if (r.random && shuffle) queue = shuffle(queue.slice());
            return { cur: s.cur, until: s.until, queue };
        }
        // the open/closed picture of one tab, for server rules:  { mode:'open'|'closed'|'only', users:[...] }
        function gsLive(S, tab, members, ms, tz) {
            const closedAll = gsDecide(S, '\u0000nobody', false, ms, tz);
            const q = S && S.quiet && S.quiet.on ? gsQuietNow(S.quiet, ms, tz) : null;
            if (q) return { mode: 'closed', users: [] };
            const sess = gsSessionNow(S, ms, tz);
            const rot = S && S.rot && S.rot.on ? gsRotAt(S.rot, ms) : null;
            if ((S && ((S.pres && S.pres.on && (S.pres.slots || []).length) || (S.mom && S.mom.on && (S.mom.list || []).length)))) return sess ? { mode: 'only', users: [sess.user] } : { mode: 'closed', users: [] };
            if (rot && !rot.ended) return { mode: 'only', users: [rot.cur] };
            return { mode: 'open', users: [] };
        }

        // ============================================================
        // GS — ACCESS SCHEDULE (Phase 5)
        // groups/{id}.sched = { tz, feed:S, chat:S }   (schedOn:true is set so the server scheduler can find the group)
        // S = { rot, quiet, pres, ven, mom, rem }  — see the engine above for every field.
        // The engine (above) decides who may post right now; the server runs the same engine every minute.
        // ============================================================
        const gs = { tab: null, screen: 'home', stack: [], sheet: null, mom: { sel: '', day: '', month: '' }, pres: { view: 0, edit: null }, ven: { view: 0, day: 0, idx: 0, pillT: 0 }, quiet: { sel: '' }, rot: { sel: 1 }, wiz: null, live: { confirm: false }, pick: [], q: '', profiles: {}, timer: null, flash: null, cache: {}, sent: {} };
        const GS_TZS = ['UTC', 'Pacific/Auckland', 'Australia/Sydney', 'Asia/Tokyo', 'Asia/Shanghai', 'Asia/Singapore', 'Asia/Jakarta', 'Asia/Dhaka', 'Asia/Kolkata', 'Asia/Karachi', 'Asia/Dubai', 'Europe/Istanbul', 'Africa/Nairobi', 'Africa/Cairo', 'Africa/Johannesburg', 'Africa/Lagos', 'Africa/Accra', 'Europe/Paris', 'Europe/London', 'America/Sao_Paulo', 'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles'];
        const GS_G = 'background:linear-gradient(135deg,#d9b877,#a9783f);color:#1a1205';
        const GS_WD = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const GS_MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const GS_MONFULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

        function gsTz() { return gsValidTz((groupData && groupData.sched && groupData.sched.tz) || (Intl.DateTimeFormat().resolvedOptions().timeZone) || 'UTC'); }
        function gsS(tab) { return (groupData && groupData.sched && groupData.sched[tab]) || {}; }
        function gsTzLabel(tz) {
            const p = gsParts(Date.now(), tz), off = (Date.UTC(p.y, p.m - 1, p.d, p.h, p.mi) - Math.floor(Date.now() / 60000) * 60000) / 60000;
            const sign = off < 0 ? '-' : '+', a = Math.abs(off), h = Math.floor(a / 60), m = a % 60;
            return tz.split('/').pop().replace(/_/g, ' ') + ' (UTC' + sign + h + (m ? ':' + gsPad(m) : '') + ')';
        }
        function gsHM(ms) { const p = gsParts(ms, gsTz()); return gsPad(p.h) + ':' + gsPad(p.mi); }
        function gsHM12(ms) { const p = gsParts(ms, gsTz()), h = p.h % 12 || 12; return h + ':' + gsPad(p.mi) + ' ' + (p.h < 12 ? 'AM' : 'PM'); }
        function gsDayLabel(ms) { const p = gsParts(ms, gsTz()); return GS_WD[p.wd] + ' ' + p.d + ' ' + GS_MON[p.m - 1]; }
        function gsShort(ms) { const p = gsParts(ms, gsTz()); return p.d + ' ' + GS_MON[p.m - 1]; }
        function gsIn(ms, from) {
            const m = Math.max(0, Math.ceil((ms - (from || Date.now())) / 60000));
            if (m < 60) return m + 'm';
            if (m < 1440) return Math.floor(m / 60) + 'h ' + gsPad(m % 60) + 'm';
            const d = Math.floor(m / 1440); return d + (d === 1 ? ' day' : ' days');
        }
        function gsLeftMin(ms) { return Math.max(1, Math.ceil((ms - Date.now()) / 60000)); }
        function gsFirst(u) { const m = gsMember(u); return String(m.name || u).split(' ')[0]; }

        // ---------- people ----------
        function gsMember(u) {
            const m = groupMembers.find(x => x.username === u);
            if (m) return m;
            if (gs.profiles[u]) return gs.profiles[u];
            if (u && !gs.profiles['_' + u]) { gs.profiles['_' + u] = 1; nxGetUserProfile(u).then(pf => { gs.profiles[u] = { username: u, name: (pf && pf.fullName) || u, pic: pf && !nxIsBlankPic(pf.pic) ? pf.pic : '' }; gsRender(); }).catch(() => {}); }
            return { username: u, name: u, pic: '' };
        }
        function gsAv(u, sz) { const m = gsMember(u); return '<div class="nx-av" style="--nx-av:' + sz + 'px"><img src="' + nxMemberPic(m) + '" class="' + (m.pic ? '' : 'avatar-empty') + '" alt=""></div>'; }
        function gsSw(on, a) { return '<div' + (a ? ' data-gs="' + a + '"' : '') + ' class="sw' + (on ? ' on' : '') + '"></div>'; }
        function gsCk(on) { return '<div class="ck' + (on ? ' on' : '') + '">' + (on ? '<i class="fa-solid fa-check"></i>' : '') + '</div>'; }
        function gsRow(ic, t, right, sub, a) { return '<div class="row"' + (a ? ' data-gs="' + a + '"' : '') + '><i class="fa-solid ' + ic + ' ic"></i><div class="tx">' + t + (sub ? '<div class="sub">' + sub + '</div>' : '') + '</div>' + (right || '') + '</div>'; }
        function gsHd(t, right) { return '<div class="hd"><i class="fa-solid fa-arrow-left" data-gs="back"></i><span class="t">' + t + '</span>' + (right || '<i class="fa-solid fa-check ok" data-gs="close"></i>') + '</div>'; }
        function gsSeg() { return '<div class="seg">' + ['feed', 'chat'].map(t => '<span data-gs="tab:' + t + '" class="' + (gs.tab === t ? 'on' : '') + '">' + (t === 'feed' ? 'Feed' : 'Chat') + '</span>').join('') + '</div>'; }
        function gsCi(u, n, sub, right, a) { return '<div class="ci"' + (a ? ' data-gs="' + a + '"' : '') + '>' + gsAv(u, 48) + '<div class="m"><div class="n">' + escapeHtml(n) + '</div><div class="u">' + sub + '</div></div>' + (right || '') + '</div>'; }
        function gsChips(arr, i, a) { return '<div style="display:flex;gap:8px;padding:0 14px 12px;overflow:hidden">' + arr.map((x, k) => '<span data-gs="' + a + ':' + k + '" class="chip' + (k === i ? ' on' : '') + '">' + x + '</span>').join('') + '</div>'; }
        function gsBtn(t, a, ic, cls) { return '<div class="btn d g" data-gs="' + a + '"' + (cls ? ' style="' + cls + '"' : '') + '>' + (ic ? '<i class="fa-solid ' + ic + '"></i>' : '') + t + '</div>'; }
        function gsIcn(i, sz) { return gxIc(i, sz); }

        // ---------- saving ----------
        function gsSave(tab, patch) {
            if (!groupSlug || !gxStaff()) return;
            if (!groupData.sched) groupData.sched = {};
            const up = { schedOn: true };
            Object.keys(patch).forEach(k => {
                const full = k === 'tz' ? 'sched.tz' : 'sched.' + tab + '.' + k;
                up[full] = patch[k];
                const parts = full.split('.').slice(1);
                let o = groupData.sched;
                for (let i = 0; i < parts.length - 1; i++) { if (typeof o[parts[i]] !== 'object' || o[parts[i]] === null) o[parts[i]] = {}; o = o[parts[i]]; }
                o[parts[parts.length - 1]] = patch[k];
            });
            groupData.schedOn = true;
            groupRef().update(up).catch(e => { console.warn('schedule not saved:', e && e.message); showToast('Could not save — try again', 'fa-triangle-exclamation'); });
            gsRender(); gxRefreshBar();
        }
        function gsNid(p) { return p + Math.random().toString(36).slice(2, 8); }
        function gsLog(tab, text, ic) {
            const act = (gsS(tab).pres && gsS(tab).pres.act || []).slice(-30);
            act.push({ t: Date.now(), ic: ic || 'fa-lock-open', x: text });
            return act;
        }

        // ---------- shared pieces ----------
        const GS_LIVE = () => {
            const tab = gs.tab, S = gsS(tab), now = gsSessionNow(S, Date.now(), gsTz());
            return now;
        };
        function gsLivePill(tab) {
            const s = gsSessionNow(gsS(tab), Date.now(), gsTz()); if (!s) return '';
            return '<div data-gs="go:live" style="display:flex;align-items:center;gap:10px;margin:0 14px 12px;padding:8px 14px 8px 8px;border-radius:30px;background:rgba(34,197,94,.12)">' + gsAv(s.user, 34) + '<div style="flex:1;font-size:13.5px"><b>' + escapeHtml(gsFirst(s.user)) + '</b> is live</div><span style="color:#4ade80;font-size:12px;font-weight:700">until ' + gsHM(s.to) + '</span></div>';
        }
        const GS_DIAL_ICO = '<svg width="44" height="44" viewBox="0 0 44 44"><circle cx="22" cy="22" r="17" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="6"/><circle cx="22" cy="22" r="17" fill="none" stroke="#C09060" stroke-width="6" stroke-linecap="round" stroke-dasharray="35.6 106.8" transform="rotate(60 22 22)"/></svg>';
        function gsRingAv(u, frac) {
            const d = Math.max(0, Math.min(1, frac)) * 125.66;
            return '<div style="position:relative;width:44px;height:44px"><div class="nx-av" style="position:absolute;left:7px;top:7px;--nx-av:30px"><img src="' + nxMemberPic(gsMember(u)) + '" class="' + (gsMember(u).pic ? '' : 'avatar-empty') + '" alt=""></div><svg width="44" height="44" viewBox="0 0 44 44"><circle cx="22" cy="22" r="20" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="2"/><circle cx="22" cy="22" r="20" fill="none" stroke="#E3C48D" stroke-width="2" stroke-dasharray="' + d.toFixed(1) + ' 126" transform="rotate(-90 22 22)"/></svg></div>';
        }
        function gsDaysText(days) {
            if (!days || days.length === 7) return 'Every day';
            if (days.length === 5 && [0, 1, 2, 3, 4].every(d => days.includes(d))) return 'Mon – Fri';
            if (!days.length) return 'No days';
            return days.slice().sort().map(d => GS_WD[d]).join(', ');
        }

        // ============ HOME ============
        function gsCardsHtml(tab) {
            const S = gsS(tab), tz = gsTz(), now = Date.now();
            const rot = S.rot && S.rot.on ? gsRotAt(S.rot, now) : null;
            const sch = ((S.quiet && S.quiet.sch) || []);
            const q1 = sch.find(s => s.on) || sch[0];
            const nx = gsSessionsNext(Object.assign({}, S, { mom: null }), now, tz, 1, 14)[0] || gsSessionNow(S, now, tz);
            const pu = new Set(((S.pres && S.pres.slots) || []).map(x => x.user)).size;
            const T = gsVenTotals(S.ven);
            const nm = (S.mom && S.mom.on) ? gsSessionsNext({ mom: S.mom }, now, tz, 1)[0] : null;
            const per = ((S.rot && S.rot.days) || 7) * 86400000;
            const M = [
                ['Rotation', 'rot', rot && !rot.ended ? gsFirst(rot.cur) + ' · until ' + gsDayLabel(rot.until) : 'Off', rot && !rot.ended ? gsRingAv(rot.cur, 1 - (rot.until - now) / per) : gsIcn('fa-rotate', 44)],
                ['Quiet hours', 'quiet', S.quiet && S.quiet.on && q1 ? q1.from + ' – ' + q1.to + ' ' + gsDaysText(q1.days).toLowerCase() : 'Off', GS_DIAL_ICO],
                ['Presentation schedule', 'pres', S.pres && S.pres.on && pu ? (nx ? GS_WD[gsParts(nx.from, tz).wd] + ' ' + gsHM(nx.from) + ' · ' : '') + pu + ' presenter' + (pu === 1 ? '' : 's') : 'Off', gsIcn('fa-chalkboard-user', 44)],
                ['Vendor posts', 'ven', S.ven && S.ven.on && T.vendors ? T.vendors + ' vendor' + (T.vendors === 1 ? '' : 's') + ' · ' + (T.days.filter(n => n > 0).every(n => n === T.max) ? '' : 'up to ') + T.max + ' post' + (T.max === 1 ? '' : 's') + ' a day' : 'Off', gsIcn('fa-store', 44)],
                ['Moments', 'mom', S.mom && S.mom.on && nm ? 'Next: ' + gsShort(nm.from) + ' · ' + escapeHtml(nm.title) : 'Off', gsIcn('fa-calendar-day', 44)],
                ['Reminders', 'rem', S.rem && S.rem.on ? (+S.rem.before || 10) + ' min before' : 'Off', gsIcn('fa-bell', 44)]
            ];
            return M.map(c => '<div class="cd" data-gs="go:' + c[1] + '" style="margin:0 14px 10px"><div class="row" style="min-height:64px">' + c[3] + '<div class="tx" style="margin-left:4px"><b>' + c[0] + '</b><div class="sub">' + c[2] + '</div></div>' + '<i class="fa-solid fa-chevron-right mut" style="font-size:12px"></i>' + '</div></div>').join('');
        }
        function gsHome() { return gsHd('Access schedule') + gsSeg() + gsLivePill(gs.tab) + gsT('Modes') + gsCardsHtml(gs.tab); }
        function gsT(t, r) { return '<div class="ttl" style="padding-left:30px' + (r ? ';display:flex;justify-content:space-between;padding-right:30px' : '') + '">' + t + (r || '') + '</div>'; }

        // ============ ROTATION (design S1) ============
        function gsWheel(R, now) {
            const plan = gsRotPlan(R, now, 6), n = plan.length || 1, W = 300, s = 48, c = W / 2, rad = W / 2 - s / 2 - 6;
            const per = (R.days || 7) * 86400000, st = gsRotAt(R, now);
            const frac = st && !st.ended ? Math.max(0, Math.min(1, 1 - (st.until - now) / per)) : 0;
            const seg = 360 / n, gap = n > 1 ? 7 : 0;
            const arc = (a0, a1, col) => { const p = a => [c + rad * Math.cos((a - 90) * Math.PI / 180), c + rad * Math.sin((a - 90) * Math.PI / 180)]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return '<path d="M' + x0.toFixed(2) + ' ' + y0.toFixed(2) + ' A' + rad + ' ' + rad + ' 0 ' + ((a1 - a0) > 180 ? 1 : 0) + ' 1 ' + x1.toFixed(2) + ' ' + y1.toFixed(2) + '" fill="none" stroke="' + col + '" stroke-width="4" stroke-linecap="round"/>'; };
            let ring = '';
            for (let k = 0; k < n; k++) {
                const a0 = k * seg + gap / 2, a1 = (k + 1) * seg - gap / 2;
                ring += arc(a0, a1, 'rgba(255,255,255,.1)');
                if (k === 0 && frac > 0) ring += arc(a0, a0 + (a1 - a0) * frac, '#E3C48D');
            }
            const ang = k => { const a = (k / n) * 2 * Math.PI - Math.PI / 2; return [c + rad * Math.cos(a) - s / 2, c + rad * Math.sin(a) - s / 2]; };
            const center = '<span class="st live">NOW</span><div style="font-size:19px;font-weight:800;margin-top:6px">' + escapeHtml(gsFirst(st.cur)) + '</div><div class="gd" style="font-size:12px;margin-top:2px">until ' + gsDayLabel(st.until) + ', ' + gsHM(st.until) + '</div>';
            return '<div style="position:relative;width:' + W + 'px;height:' + W + 'px;margin:6px auto"><svg width="' + W + '" height="' + W + '" style="position:absolute;left:0;top:0">' + ring + '</svg><div style="position:absolute;left:' + (c - 72) + 'px;top:' + (c - 46) + 'px;width:144px;text-align:center">' + center + '</div>' +
                plan.map((p, k) => { const [x, y] = ang(k); return '<div style="position:absolute;left:' + x + 'px;top:' + y + 'px;opacity:' + (k ? .55 : 1) + '">' + gsAv(p.user, s) + '</div>'; }).join('') + '</div>';
        }
        function gsRotActs() {
            return '<div style="border-top:1px solid rgba(255,255,255,.06)">' + [['fa-right-left', 'Swap with someone', '', 'swap'], ['fa-forward', 'Skip this turn', '', 'skip'], ['fa-user-slash', 'Remove from rotation', 'color:#ff6b6b', 'remove']].map(a => '<div class="row" data-gs="rot:' + a[3] + '" style="min-height:46px;' + a[2] + '"><i class="fa-solid ' + a[0] + ' ic" style="' + a[2] + '"></i><div class="tx" style="font-size:14px">' + a[1] + '</div></div>').join('') + '</div>';
        }
        function gsRotTl(R, now) {
            const plan = gsRotPlan(R, now, 5), tz = gsTz();
            return '<div style="padding:0 14px">' + plan.map((p, k) => {
                const start = k === 0 ? 0 : p.until - ((R.days || 7) * 86400000);
                const open = k === gs.rot.sel && k > 0;
                return '<div style="display:flex;gap:12px"><div style="display:flex;flex-direction:column;align-items:center"><div style="width:12px;height:12px;border-radius:50%;margin-top:24px;' + (k === 0 ? 'background:#E3C48D;box-shadow:0 0 0 4px rgba(227,196,141,.2)' : 'border:2px solid #555') + '"></div><div style="flex:1;width:2px;background:rgba(255,255,255,.1)"></div></div><div class="cd" style="flex:1;margin:0 0 10px;padding:4px 0"><div data-gs="rot:sel:' + k + '"><div class="mut" style="font-size:11px;font-weight:700;padding:8px 16px 0">' + (k === 0 ? 'NOW · UNTIL ' + gsDayLabel(p.until).toUpperCase() + ', ' + gsHM(p.until) : 'WEEK ' + gsIsoWeek(start, tz) + ' · ' + gsShort(start).toUpperCase()) + '</div><div class="ci">' + gsAv(p.user, 48) + '<div class="m"><div class="n">' + escapeHtml(gsMember(p.user).name) + '</div><div class="u">@' + escapeHtml(p.user) + '</div></div></div></div>' + (open ? gsRotActs() : '') + '</div></div>';
            }).join('') + '</div>';
        }
        const GS_REM_OPTS = [[15, '15 min'], [60, '1 hour'], [360, '6 hours'], [1440, '1 day']];
        function gsRemLabel(m) { const o = GS_REM_OPTS.find(x => x[0] === m); return o ? o[1] : m + ' min'; }
        function gsRotSet(R, now) {
            const n = (R.queue || []).length + 1;
            return '<div class="cd">' + gsRow('fa-bell', 'Remind person before', '<span class="val">' + gsRemLabel(+R.remind || 60) + '</span>', '', 'rot:remind') + gsRow('fa-shuffle', 'Random order', gsSw(!!R.random, 'rot:random')) + gsRow('fa-calendar-check', 'Next 8 weeks planned', '<span class="val">View</span><i class="fa-solid fa-chevron-right mut" style="font-size:11px"></i>', '', 'rot:view') + gsRow('fa-repeat', 'Repeats after ' + n + ' week' + (n === 1 ? '' : 's'), gsSw(!!R.repeat, 'rot:repeat')) + '</div>';
        }
        function gsRotPlan8(R, now) {
            const plan = gsRotPlan(R, now, 8), tz = gsTz(), per = (R.days || 7) * 86400000, n = (R.queue || []).length + 1;
            if (!plan.length) return '';
            const cells = plan.map((p, i) => { const st = i === 0 ? p.until - per : p.until - per; return '<div style="border-radius:14px;padding:10px 0;text-align:center;background:' + (i === 0 ? 'linear-gradient(135deg,#d9b877,#a9783f)' : 'rgba(255,255,255,.055)') + '"><div style="font-size:10px;font-weight:700;opacity:.7;color:' + (i === 0 ? '#1a1205' : '#8a8f9a') + '">W' + gsIsoWeek(st, tz) + '</div><div style="display:flex;justify-content:center;margin:6px 0 4px">' + gsAv(p.user, 34) + '</div><div style="font-size:11px;font-weight:700;color:' + (i === 0 ? '#1a1205' : '#f2f2f2') + '">' + escapeHtml(gsFirst(p.user)) + '</div></div>'; }).join('');
            const last = plan[plan.length - 1];
            return '<div id="gsPlan8"><div class="ttl" style="padding-left:30px">Next 8 weeks planned</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:0 14px 12px">' + cells + '</div>' + (R.repeat ? '<div class="note" style="margin-top:-6px"><i class="fa-solid fa-repeat gd"></i> Repeats after ' + n + ' week' + (n === 1 ? '' : 's') + ' · cycle restarts ' + gsDayLabel(plan[Math.min(n, plan.length - 1)].until - per) + '</div>' : '<div class="note" style="margin-top:-6px">The rotation ends after the last turn.</div>') + '</div>';
        }
        function gsRotation() {
            const S = gsS(gs.tab), R = S.rot || {}, now = Date.now(), st = R.on ? gsRotAt(R, now) : null;
            if (!st || st.ended) {
                return gsHd('Rotation') + gsSeg() + '<div class="cd pd" style="text-align:center;padding:26px 18px">' + gsIcn('fa-rotate', 52).replace('display:flex', 'display:inline-flex') + '<div style="font-size:19px;font-weight:800;margin:12px 0 4px">One person at a time</div><div class="mut" style="font-size:13px;margin-bottom:16px">Pick the members. Each one gets the ' + (gs.tab === 'feed' ? 'feed' : 'chat') + ' for a week, in turn.</div>' + gsBtn('Choose members', 'rot:add', 'fa-user-plus') + '</div>';
            }
            return gsHd('Rotation') + gsSeg() + gsWheel(R, now) + gsRotTl(R, now) + gsRotSet(R, now) + gsRotPlan8(R, now) + '<div style="padding:0 14px 14px">' + gsBtn('Add member', 'rot:add', 'fa-user-plus') + '</div>';
        }
        function gsRotStart(users) {
            // first turn begins now and runs until the next Monday 00:00 (group time); every later turn is one full week
            const tz = gsTz(), now = Date.now(), p = gsParts(now, tz);
            const until = gsDayStart(now, tz, 7 - p.wd);
            return { on: true, cur: users[0], queue: users.slice(1), until, days: 7, repeat: true, random: false, remind: 60 };
        }
        function gsRotClick(a, v, S) {
            const R = Object.assign({}, S.rot || {}), now = Date.now();
            const st = R.on ? gsRotAt(R, now) : null;
            if (a === 'add') { gs.pick = st && !st.ended ? [st.cur].concat(st.queue) : []; return gsOpenSheet({ type: 'rotAdd', title: 'Rotation members' }); }
            if (!st || st.ended) return;
            if (a === 'sel') { gs.rot.sel = +v; return gsRender(); }
            const k = gs.rot.sel;
            const list = [st.cur].concat(st.queue);
            const plan = gsRotPlan(R, now, 6);
            const target = plan[k] && plan[k].user;
            if (a === 'random') return gsSave(gs.tab, { 'rot.random': !R.random });
            if (a === 'repeat') return gsSave(gs.tab, { 'rot.repeat': !R.repeat });
            if (a === 'view') { const el = document.getElementById('gsPlan8'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
            if (a === 'remind') { const i = GS_REM_OPTS.findIndex(o => o[0] === (+R.remind || 60)); return gsSave(gs.tab, { 'rot.remind': GS_REM_OPTS[(i + 1) % GS_REM_OPTS.length][0] }); }
            if (!target || k === 0) return;
            if (a === 'skip') { const q = st.queue.filter(u => u !== target); q.push(target); return gsSave(gs.tab, { 'rot.cur': st.cur, 'rot.queue': q, 'rot.until': st.until }); }
            if (a === 'remove') { const q = st.queue.filter(u => u !== target); gs.rot.sel = 1; if (!q.length) return gsSave(gs.tab, { 'rot': { on: false } }); return gsSave(gs.tab, { 'rot.cur': st.cur, 'rot.queue': q, 'rot.until': st.until }); }
            if (a === 'swap') { gs.pick = []; return gsOpenSheet({ type: 'rotSwap', title: 'Swap ' + gsFirst(target) + ' with', target }); }
        }

        // ============ QUIET HOURS (design W1) ============
        function gsPt(h, R, c) { const a = (h / 24) * 2 * Math.PI - Math.PI / 2; return [c + R * Math.cos(a), c + R * Math.sin(a)]; }
        function gsDialHtml(from, to, S, drag) {
            S = S || 240; const c = S / 2, R = S / 2 - 22, C = 2 * Math.PI * R, fh = gsMin(from) / 60, th = gsMin(to) / 60;
            const dur = ((th - fh) + 24) % 24 || 24, len = C * dur / 24, [x1, y1] = gsPt(fh, R, c), [x2, y2] = gsPt(th, R, c);
            const ticks = [0, 6, 12, 18].map(h => { const [x, y] = gsPt(h, R - 24, c); return '<text x="' + x + '" y="' + (y + 4) + '" fill="#6f7480" font-size="11" font-weight="700" text-anchor="middle" font-family="system-ui">' + gsPad(h) + '</text>'; }).join('');
            const dm = Math.round(dur * 60), dt = dm % 60 ? Math.floor(dm / 60) + 'h ' + (dm % 60) + 'm' : Math.floor(dm / 60) + ' hours';
            return '<div data-gs="dial" style="position:relative;width:' + S + 'px;height:' + S + 'px;margin:6px auto;touch-action:none"><svg width="' + S + '" height="' + S + '"><defs><linearGradient id="gsdg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6c98f"/><stop offset="1" stop-color="#b8864a"/></linearGradient></defs><circle cx="' + c + '" cy="' + c + '" r="' + R + '" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="20"/><circle cx="' + c + '" cy="' + c + '" r="' + R + '" fill="none" stroke="url(#gsdg)" stroke-width="20" stroke-linecap="round" stroke-dasharray="' + len + ' ' + C + '" transform="rotate(' + (fh / 24 * 360 - 90) + ' ' + c + ' ' + c + ')"/>' + ticks + '<circle data-gs="h:from" cx="' + x1 + '" cy="' + y1 + '" r="14" fill="#1b1b1f" stroke="#E3C48D" stroke-width="2.5"/><circle data-gs="h:to" cx="' + x2 + '" cy="' + y2 + '" r="14" fill="#1b1b1f" stroke="#E3C48D" stroke-width="2.5"/></svg><div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none"><i class="fa-solid fa-moon gd" style="font-size:22px"></i><b style="font-size:28px;margin-top:4px">' + dt + '</b><div class="mut" style="font-size:12px;margin-top:2px">' + from + ' – ' + to + '</div></div></div>';
        }
        function gsQuietBoxes(s) {
            const open = s.type === 'open';
            return '<div style="display:flex;gap:12px;padding:0 14px 12px;align-items:center"><div class="cd" data-gs="time:from" style="flex:1;margin:0;padding:12px;text-align:center"><div class="mut" style="font-size:11px;font-weight:700"><i class="fa-solid fa-' + (open ? 'sun' : 'moon') + '" style="margin-right:5px"></i>' + (open ? 'OPENS' : 'CLOSES') + '</div><div style="font-size:26px;font-weight:800;margin-top:4px">' + s.from + '</div></div><i class="fa-solid fa-arrow-right mut"></i><div class="cd" data-gs="time:to" style="flex:1;margin:0;padding:12px;text-align:center"><div class="mut" style="font-size:11px;font-weight:700"><i class="fa-solid fa-' + (open ? 'moon' : 'sun') + '" style="margin-right:5px"></i>' + (open ? 'CLOSES' : 'OPENS') + '</div><div style="font-size:26px;font-weight:800;margin-top:4px">' + s.to + '</div></div></div>';
        }
        function gsQuietBar24(Q, tz) {
            const now = Date.now(), p = gsParts(now, tz), pct = (p.h * 60 + p.mi) / 1440 * 100, d0 = gsDayStart(now, tz, 0);
            let segs = [], cur = null;
            for (let m = 0; m <= 1440; m += 5) { const closed = m < 1440 && !!gsQuietNow(Object.assign({}, Q, { on: true }), gsAt(d0 + 3600000, tz, 0, gsPad(Math.floor(m / 60)) + ':' + gsPad(m % 60)), tz); if (closed && cur === null) cur = m; if (!closed && cur !== null) { segs.push([cur, m]); cur = null; } }
            const open = !gsQuietNow(Q, now, tz);
            return '<div class="cd pd"><div style="display:flex;justify-content:space-between;font-size:12px" class="mut"><span class="mut">Today</span><span class="gd">' + (open ? 'open now' : 'closed now') + '</span></div><div style="margin-top:8px;position:relative;height:12px;border-radius:4px;background:rgba(255,255,255,.1)">' + segs.map(s => '<div style="position:absolute;left:' + (s[0] / 14.4) + '%;width:' + ((s[1] - s[0]) / 14.4) + '%;top:0;bottom:0;background:#C09060;border-radius:4px"></div>').join('') + '<div style="position:absolute;left:' + pct + '%;top:-4px;width:2px;height:20px;background:#fff"></div></div><div style="display:flex;justify-content:space-between;font-size:10.5px;color:#6f7480;margin-top:6px"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div></div>';
        }
        function gsQuietBarHtml(Q, now) {
            const q = gsQuietNow(Q, now, gsTz()); const until = q ? gsReopenAt(Q, now, gsTz()) : 0;
            return '<div style="height:46px;border-radius:26px;background:rgba(255,255,255,.06);display:flex;align-items:center;justify-content:center;gap:10px;color:#9aa0ab;font-size:14px;padding:0 16px;white-space:nowrap"><i class="fa-solid fa-moon" style="font-size:13px"></i>' + (until ? 'Chat reopens at <b class="gd">' + gsHM(until) + '</b> · in ' + gsIn(until, now) : 'Chat is open') + '</div>';
        }
        function gsQuietPreview(Q) {
            const gname = (groupData && groupData.name) || 'Group', n = (groupData && groupData.memberCount) || 0;
            const sch = (Q.sch || []).find(s => s.on) || (Q.sch || [])[0];
            const hide = Q.show === 'hide';
            const memberBar = hide ? '' : gsQuietBarHtml(Object.assign({}, Q, { on: true, sch: sch ? [Object.assign({}, sch, { on: true })] : [] }), sch ? gsAt(Date.now(), gsTz(), 0, sch.type === 'open' ? sch.to : sch.from) + 20 * 60000 : Date.now());
            return '<div class="cd" style="padding:12px 12px 14px"><div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><div class="nx-av" style="--nx-av:34px"><img src="' + escapeHtml((groupData && groupData.avatarUrl) || NX_BLANK_IMG) + '" class="' + ((groupData && groupData.avatarUrl) ? '' : 'avatar-empty') + '" alt=""></div><div><b style="font-size:13px">' + escapeHtml(gname) + '</b><div class="gd" style="font-size:11px">' + n.toLocaleString() + ' members</div></div><span class="chip sm" style="margin-left:auto;background:rgba(227,196,141,.14);color:#E3C48D">Member view</span></div><div style="background:#262626;border-radius:16px;padding:8px 12px;max-width:220px;font-size:13px"><b style="font-size:11.5px;color:#8a8f9a">Zainab</b><div>Good night everyone</div></div><div style="text-align:center;margin:10px 0"><span style="background:rgba(255,255,255,.07);border-radius:10px;padding:4px 10px;font-size:11px;color:#8a8f9a;font-weight:600">Quiet hours started · ' + (sch ? (sch.type === 'open' ? sch.to : sch.from) : '—') + '</span></div>' + memberBar + '</div>';
        }
        function gsQuiet() {
            const S = gsS(gs.tab), Q = S.quiet || { on: false, sch: [] }, tz = gsTz();
            const sch = Q.sch || [];
            let sel = sch.find(s => s.id === gs.quiet.sel) || sch[0];
            if (sel) gs.quiet.sel = sel.id;
            const master = '<div class="cd">' + gsRow('fa-moon', 'Quiet hours', gsSw(!!Q.on, 'q:master'), 'Chat closes automatically') + '</div>';
            if (!sel) return gsHd('Quiet hours') + gsSeg() + master + '<div class="cd pd" style="text-align:center;padding:22px 16px">' + gsBtn('Add schedule', 'q:add', 'fa-plus') + '</div>';
            const list = '<div class="cd">' + sch.map(s => '<div class="row" data-gs="q:sel:' + s.id + '" style="min-height:60px;' + (s.id === sel.id ? 'background:rgba(227,196,141,.07)' : '') + '"><div class="tx"><b>' + escapeHtml(s.name) + '</b><div class="sub">' + (s.type === 'open' ? 'Open ' + s.from + ' – ' + s.to : s.from + ' – ' + s.to) + ' · ' + gsDaysText(s.days) + '</div></div>' + gsSw(!!s.on, 'q:sw:' + s.id) + '</div>').join('') + '<div class="row" data-gs="q:add" style="min-height:48px;justify-content:center;color:#E3C48D;font-weight:700"><i class="fa-solid fa-plus" style="margin-right:8px"></i>Add schedule</div></div>';
            const days = '<div class="cd">' + gsRow('fa-calendar-days', 'Repeat', '<span class="val">' + gsDaysText(sel.days) + '</span><i class="fa-solid fa-chevron-right mut" style="font-size:11px"></i>', '', 'q:days') + '</div>';
            const rules = '<div class="cd">' + gsRow('fa-globe', 'Time zone', '<span class="val">' + gsTzLabel(tz) + '</span>', '', 'q:tz') + gsRow('fa-calendar-xmark', 'Skip public holidays', gsSw(!!Q.holidays, 'q:hol'), 'Chat stays open on holidays') + gsRow('fa-user-shield', 'Admins can still send', gsSw(Q.admins !== false, 'q:adm')) + '</div>';
            const closed = '<div class="cd">' + [['fa-eye', 'Members can read only', 'Message bar shows the reopening time', 'read'], ['fa-eye-slash', 'Hide message bar', 'Nothing is shown at the bottom', 'hide']].map(r => '<div class="row" data-gs="q:show:' + r[3] + '" style="min-height:58px"><i class="fa-solid ' + r[0] + ' ic"></i><div class="tx">' + r[1] + '<div class="sub">' + r[2] + '</div></div>' + gsCk((Q.show || 'read') === r[3]) + '</div>').join('') + '</div>';
            return gsHd('Quiet hours') + gsSeg() + master + gsT('Schedules') + list + gsT(escapeHtml(sel.name)) + '<div class="cd" style="padding-top:6px">' + gsDialHtml(sel.from, sel.to, 240) + '</div>' + gsQuietBoxes(sel) + days + gsT('Today') + gsQuietBar24(Q, tz) + gsT('Rules') + rules + gsT('While closed') + closed + gsT('Member view') + gsQuietPreview(Q);
        }
        function gsQuietClick(a, v, S) {
            const Q = Object.assign({ on: false, sch: [], admins: true, holidays: false, show: 'read' }, S.quiet || {});
            const sch = (Q.sch || []).map(s => Object.assign({}, s));
            const sel = sch.find(s => s.id === gs.quiet.sel);
            const put = () => gsSave(gs.tab, { 'quiet': Q });
            if (a === 'master') { Q.on = !Q.on; if (Q.on && !sch.length) { sch.push({ id: gsNid('q'), name: 'Night', from: '22:00', to: '06:00', days: [0, 1, 2, 3, 4, 5, 6], on: true, type: 'closed' }); gs.quiet.sel = sch[0].id; } Q.sch = sch; return put(); }
            if (a === 'sel') { gs.quiet.sel = v; return gsRender(); }
            if (a === 'sw') { const s = sch.find(x => x.id === v); if (s) s.on = !s.on; Q.sch = sch; return put(); }
            if (a === 'add') { const id = gsNid('q'); sch.push({ id, name: 'Schedule ' + (sch.length + 1), from: '12:30', to: '14:30', days: [0, 1, 2, 3, 4], on: true, type: 'closed' }); gs.quiet.sel = id; Q.sch = sch; if (!Q.on) Q.on = true; return put(); }
            if (a === 'hol') { Q.holidays = !Q.holidays; return put(); }
            if (a === 'adm') { Q.admins = !(Q.admins !== false); return put(); }
            if (a === 'show') { Q.show = v; return put(); }
            if (a === 'tz') return gsOpenSheet({ type: 'tz', title: 'Time zone' });
            if (a === 'days' && sel) return gsOpenSheet({ type: 'days', title: 'Repeat', id: sel.id });
            if (a === 'time' && sel) return gsPickTime(sel[v], t => { sel[v] = t; Q.sch = sch; put(); });
        }
        // the phone's own time picker
        function gsPickTime(cur, done) {
            const inp = document.createElement('input');
            inp.type = 'time'; inp.value = cur || '00:00';
            inp.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
            document.body.appendChild(inp);
            const end = () => setTimeout(() => inp.remove(), 300);
            inp.addEventListener('change', () => { if (inp.value) done(inp.value); end(); });
            inp.addEventListener('blur', end);
            try { inp.showPicker ? inp.showPicker() : inp.click(); } catch (e) { inp.click(); }
        }
        // drag a handle round the dial (steps of 15 minutes)
        function gsDialDrag(e) {
            const h = e.target.closest && e.target.closest('[data-gs="h:from"],[data-gs="h:to"]'); if (!h) return;
            const which = h.dataset.gs.split(':')[1], dial = h.closest('[data-gs="dial"]');
            const S = gsS(gs.tab), Q = Object.assign({}, S.quiet || {}), sch = (Q.sch || []).map(s => Object.assign({}, s)), sel = sch.find(s => s.id === gs.quiet.sel); if (!sel) return;
            e.preventDefault();
            const mv = ev => {
                const r = dial.getBoundingClientRect(), a = Math.atan2(ev.clientY - (r.top + r.height / 2), ev.clientX - (r.left + r.width / 2)) + Math.PI / 2;
                let mins = Math.round(((a / (2 * Math.PI) + 1) % 1) * 96) * 15 % 1440;
                sel[which] = gsPad(Math.floor(mins / 60)) + ':' + gsPad(mins % 60);
                Q.sch = sch; groupData.sched = groupData.sched || {}; groupData.sched[gs.tab] = Object.assign({}, S, { quiet: Q });
                gsRender();
            };
            const up = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); gsSave(gs.tab, { 'quiet': Q }); };
            window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
        }

        // ============ MOMENTS (design U1) ============
        const GS_TPL = [['fa-coins', 'Monthly report', 'Every 1st', { repeat: 'monthly', title: 'Monthly report' }], ['fa-microphone-lines', 'Weekly talk', 'Every Friday', { repeat: 'weekly', title: 'Weekly talk', fri: true }], ['fa-users', 'Annual meeting', 'Once a year', { repeat: 'yearly', title: 'Annual meeting' }], ['fa-rocket', 'Launch day', 'One time', { repeat: 'once', title: 'Launch day' }], ['fa-graduation-cap', 'Exam day', 'One time', { repeat: 'once', title: 'Exam day' }], ['fa-bullhorn', 'Announcement', 'Custom', { repeat: 'once', title: '' }]];
        const GS_REPEAT_TXT = { once: 'Once', weekly: 'Weekly', monthly: 'Monthly', yearly: 'Yearly' };
        function gsMomSub(m) { return GS_REPEAT_TXT[m.repeat || 'once'] + ' · ' + m.from; }
        function gsMomRepeatLong(m) {
            const b = String(m.date).split('-').map(Number);
            if (m.repeat === 'monthly') return 'Every ' + b[2] + (b[2] === 1 ? 'st' : b[2] === 2 ? 'nd' : b[2] === 3 ? 'rd' : 'th') + ' of the month';
            if (m.repeat === 'weekly') return 'Every ' + ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][gsParts(gsZoned(b[0], b[1], b[2], 12, 0, gsTz()), gsTz()).wd];
            if (m.repeat === 'yearly') return 'Every ' + b[2] + ' ' + GS_MON[b[1] - 1];
            return gsShort(gsZoned(b[0], b[1], b[2], 12, 0, gsTz()));
        }
        function gsMomCal(M, tz) {
            const now = Date.now(), np = gsParts(now, tz);
            const mon = gs.mom.month || (np.y + '-' + gsPad(np.m)), [y, mo] = mon.split('-').map(Number);
            const first = new Date(Date.UTC(y, mo - 1, 1)), lead = (first.getUTCDay() + 6) % 7, dim = new Date(Date.UTC(y, mo, 0)).getUTCDate();
            const sel = gs.mom.day || (np.y + '-' + gsPad(np.m) + '-' + gsPad(np.d));
            const has = {};
            for (let d = 1; d <= dim; d++) { const ms = gsZoned(y, mo, d, 12, 0, tz); if (gsSessionsOnDay({ mom: { on: true, list: M.list || [] } }, ms, tz).length) has[d] = 1; }
            let cells = '<div></div>'.repeat(lead);
            for (let d = 1; d <= dim; d++) {
                const dk = y + '-' + gsPad(mo) + '-' + gsPad(d), on = dk === sel;
                cells += '<div data-gs="mom:day:' + dk + '" style="height:36px;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;' + (on ? 'background:linear-gradient(135deg,#d9b877,#a9783f);color:#1a1205;font-weight:700' : '') + '">' + d + (has[d] && !on ? '<s style="width:5px;height:5px;border-radius:50%;background:#E3C48D;margin-top:2px"></s>' : '') + '</div>';
            }
            return '<div class="cd pd"><div style="display:flex;justify-content:space-between;font-weight:700;margin-bottom:10px"><i class="fa-solid fa-chevron-left mut" data-gs="mom:mon:-1" style="padding:0 8px"></i>' + GS_MONFULL[mo - 1] + ' ' + y + '<i class="fa-solid fa-chevron-right mut" data-gs="mom:mon:1" style="padding:0 8px"></i></div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center;font-size:13px">' + ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(x => '<div class="mut" style="font-size:11px;font-weight:700">' + x + '</div>').join('') + cells + '</div></div>';
        }
        function gsMomPrev(m, tz) {
            const nowMs = Date.now();
            for (let i = 1; i < 400; i++) { const dayMs = gsDayStart(nowMs, tz, -i) + 3600000; if (gsSessionsOnDay({ mom: { on: true, list: [m] } }, dayMs, tz).length) return dayMs; }
            return 0;
        }
        function gsMomDetail(M, tz) {
            const list = M.list || [], now = Date.now();
            const day = gs.mom.day, [y, mo, d] = (day || '0-0-0').split('-').map(Number);
            let ses = day ? gsSessionsOnDay({ mom: { on: true, list } }, gsZoned(y, mo, d, 12, 0, tz), tz)[0] : null;
            if (!ses) ses = gsSessionsNext({ mom: { on: true, list } }, now, tz, 1)[0];
            const m = ses && list.find(x => x.id === ses.id);
            if (!m) return '';
            const upcoming = gsSessionsNext({ mom: { on: true, list: [m] } }, ses.from - 60000, tz, 2).map(x => gsShort(x.from));
            const prev = gsMomPrev(m, tz);
            const inTxt = ses.from > now ? 'in ' + gsIn(ses.from) : (now < ses.to ? 'live now' : 'done');
            return '<div class="cd pd" style="padding:18px"><div style="display:flex;gap:12px;align-items:center"><div style="width:46px;height:46px;border-radius:14px;background:rgba(227,196,141,.14);display:flex;align-items:center;justify-content:center" class="gd"><i class="fa-solid fa-repeat"></i></div><div style="flex:1"><b style="font-size:16px">' + escapeHtml(m.title || 'Moment') + '</b><div class="mut" style="font-size:12.5px;margin-top:2px">' + gsMomRepeatLong(m) + ' · ' + m.from + ' to ' + m.to + '</div></div><i class="fa-solid fa-ellipsis mut" data-gs="mom:menu:' + m.id + '" style="padding:6px"></i></div><div style="display:flex;align-items:center;gap:10px;margin-top:16px">' + gsAv(m.user, 40) + '<div><b style="font-size:14px">' + escapeHtml(gsMember(m.user).name) + '</b><div class="mut" style="font-size:12px">@' + escapeHtml(m.user) + '</div></div><span class="st nx" style="margin-left:auto">' + inTxt + '</span></div><div style="border-top:1px solid rgba(255,255,255,.07);margin:14px -18px 0;padding-top:4px">' + gsRow('fa-forward', 'Next: ' + (upcoming.length > 1 && m.repeat !== 'once' ? upcoming[0] + ', then ' + upcoming[1] : upcoming[0] || '—')) + (prev ? gsRow('fa-clock-rotate-left', 'Last: ' + gsShort(prev) + ' · completed') : '') + gsRow('fa-bell', 'Remind before', '<span class="val">' + gsRemLabel(+m.remind || 60) + '</span>', '', 'mom:remind:' + m.id) + '</div></div>';
        }
        function gsMomTl(M, tz) {
            const list = M.list || [], seen = {}, up = gsSessionsNext({ mom: { on: true, list } }, Date.now(), tz, 400).filter(e => { const id = e.key.split('|')[0]; if (seen[id]) return false; seen[id] = 1; return true; }).slice(0, 4);
            if (!up.length) return '';
            return gsT('Upcoming') + '<div style="padding:0 14px">' + up.map((e, k) => '<div style="display:flex;gap:12px"><div style="display:flex;flex-direction:column;align-items:center"><div style="width:12px;height:12px;border-radius:50%;margin-top:26px;' + (k === 0 ? 'background:#E3C48D;box-shadow:0 0 0 4px rgba(227,196,141,.2)' : 'border:2px solid #555') + '"></div><div style="flex:1;width:2px;background:rgba(255,255,255,.1)"></div></div><div class="cd" data-gs="mom:pick:' + e.key.split('|')[1] + '" style="flex:1;margin:0 0 10px;padding:12px 16px;display:flex;align-items:center;gap:10px"><div style="flex:1"><div class="gd" style="font-size:12px;font-weight:700">' + gsShort(e.from) + (k === 0 ? ' · in ' + gsIn(e.from) : '') + '</div><div style="font-weight:700;margin:3px 0 2px">' + escapeHtml(e.title) + '</div><div class="mut" style="font-size:12px">' + gsMomSub(list.find(x => x.id === e.id) || { repeat: 'once', from: gsHM(e.from) }) + '</div></div>' + gsAv(e.user, 34) + '</div></div>').join('') + '</div>';
        }
        function gsMoments() {
            const S = gsS(gs.tab), M = S.mom || { list: [] }, tz = gsTz();
            const tpl = '<div class="ttl" style="padding-left:30px">Start from a template</div><div style="display:flex;gap:10px;padding:0 14px 12px;overflow:auto">' + GS_TPL.map((t, i) => '<div data-gs="mom:tpl:' + i + '" style="min-width:132px;border-radius:18px;padding:14px;background:rgba(255,255,255,.055);height:96px;display:flex;flex-direction:column;justify-content:space-between"><i class="fa-solid ' + t[0] + ' gd" style="font-size:19px"></i><div><b style="font-size:13px">' + t[1] + '</b><div class="mut" style="font-size:11.5px;margin-top:2px">' + t[2] + '</div></div></div>').join('') + '</div>';
            return gsHd('Moments') + gsSeg() + tpl + gsMomCal(M, tz) + gsMomDetail(M, tz) + gsMomTl(M, tz) + '<div style="padding:0 14px 14px">' + gsBtn('New moment', 'mom:new', 'fa-plus') + '</div>';
        }
        function gsMomClick(a, v, w, S) {
            const M = Object.assign({ on: true, list: [] }, S.mom || {}), tz = gsTz();
            if (a === 'day') { gs.mom.day = v + (w ? ':' + w : ''); return gsRender(); }
            if (a === 'pick') { gs.mom.day = v; return gsRender(); }
            if (a === 'mon') { const cur = (gs.mom.month || (() => { const p = gsParts(Date.now(), tz); return p.y + '-' + gsPad(p.m); })()).split('-').map(Number); const d = new Date(Date.UTC(cur[0], cur[1] - 1 + (+v), 1)); gs.mom.month = d.getUTCFullYear() + '-' + gsPad(d.getUTCMonth() + 1); return gsRender(); }
            if (a === 'new') return gsWizOpen('moment', {});
            if (a === 'tpl') { const t = GS_TPL[+v][3]; return gsWizOpen('moment', { title: t.title, mrep: t.repeat, date: t.fri ? gsNextWeekday(4) : undefined }); }
            if (a === 'menu') return gsOpenSheet({ type: 'momMenu', title: 'Moment', id: v });
            if (a === 'remind') { const m = (M.list || []).find(x => x.id === v); if (!m) return; const i = GS_REM_OPTS.findIndex(o => o[0] === (+m.remind || 60)); const list = M.list.map(x => x.id === v ? Object.assign({}, x, { remind: GS_REM_OPTS[(i + 1) % GS_REM_OPTS.length][0] }) : x); return gsSave(gs.tab, { 'mom.list': list, 'mom.on': true }); }
        }
        function gsNextWeekday(wd) { const tz = gsTz(), p = gsParts(Date.now(), tz), add = (wd - p.wd + 7) % 7 || 7; return gsDateKey(gsDayStart(Date.now(), tz, add) + 3600000, tz); }

        // ============ PRESENTATION (designs p1 / p2) ============
        function gsPresLive(S, tab) {
            const s = gsSessionNow(S, Date.now(), gsTz()); if (!s) return '';
            const pct = Math.max(0, Math.min(100, (Date.now() - s.from) / (s.to - s.from) * 100));
            return '<div class="cd pd" data-gs="go:live" style="padding:16px"><div style="display:flex;justify-content:space-between;align-items:center"><span class="st live">LIVE NOW</span><span class="mut" style="font-size:12.5px">closes ' + gsHM12(s.to) + '</span></div><div style="display:flex;gap:12px;align-items:center;margin:14px 0">' + gsAv(s.user, 52) + '<div><b style="font-size:16px">' + escapeHtml(gsMember(s.user).name) + '</b><div class="mut" style="font-size:12.5px">' + (tab === 'feed' ? 'Feed' : 'Chat') + ' is open for ' + (gsMember(s.user).name.split(' ')[0] === 'You' ? 'you' : 'them') + ' only</div></div></div><div class="pb"><s style="width:' + pct.toFixed(0) + '%"></s></div><div style="display:flex;justify-content:space-between;font-size:12px;margin-top:8px" class="mut"><span>' + gsHM(s.from) + '</span><b class="gd">' + gsLeftMin(s.to) + ' min left</b><span>' + gsHM(s.to) + '</span></div></div>';
        }
        function gsPresNext(S) {
            const nx = gsSessionsNext(S, Date.now(), gsTz(), 1, 14)[0]; if (!nx) return '';
            const today = gsDateKey(nx.from, gsTz()) === gsDateKey(Date.now(), gsTz());
            return '<div class="cd"><div class="row" style="min-height:60px"><div style="width:40px;height:40px;border-radius:14px;background:rgba(227,196,141,.14);display:flex;align-items:center;justify-content:center" class="gd"><i class="fa-solid fa-forward"></i></div><div class="tx" style="margin-left:2px"><div class="mut" style="font-size:11px;font-weight:700">NEXT UP</div><b>' + escapeHtml(gsMember(nx.user).name) + '</b> <span class="mut" style="font-size:13.5px">· ' + (today ? 'Today' : gsDayLabel(nx.from)) + ' ' + gsHM(nx.from) + '</span></div></div></div>';
        }
        function gsDayChips(set, n) { return '<div style="display:flex;gap:4px">' + ['M', 'T', 'W', 'T', 'F', 'S', 'S'].slice(0, n).map((d, k) => '<span style="width:22px;height:22px;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;' + (set.includes(k) ? GS_G : 'background:rgba(255,255,255,.07);color:#6f7480') + '">' + d + '</span>').join('') + '</div>'; }
        function gsPresMain(S) {
            const P = S.pres || {}, slots = P.slots || [], view = gs.pres.view;
            const wk = slots.some(x => (x.days || []).some(d => d > 4)) ? 7 : 5;
            const tog = '<div style="display:flex;background:rgba(255,255,255,.07);border-radius:16px;padding:3px;gap:2px">' + ['fa-list', 'fa-table-cells'].map((x, i) => '<span data-gs="pres:view:' + i + '" style="width:34px;height:28px;border-radius:13px;display:flex;align-items:center;justify-content:center;font-size:13px;' + (i === view ? GS_G : 'color:#8a8f9a') + '"><i class="fa-solid ' + x + '"></i></span>').join('') + '</div>';
            const head = '<div style="display:flex;align-items:center;justify-content:space-between;padding:0 30px 8px 30px"><div class="gd" style="font-weight:700;font-size:15px">' + (view ? 'Week' : 'Presenters') + '</div>' + tog + '</div>';
            let body;
            if (!slots.length) body = '<div class="cd pd" style="text-align:center;padding:22px 16px"><div class="mut" style="font-size:13.5px">No presenters yet. Add one and the ' + (gs.tab === 'feed' ? 'feed' : 'chat') + ' opens for them at the time you choose.</div></div>';
            else if (!view) body = '<div class="cd" style="padding:4px 0">' + slots.map(r => '<div class="ci" data-gs="pres:edit:' + r.id + '" style="gap:12px">' + gsAv(r.user, 48) + '<div class="m"><div class="n">' + escapeHtml(gsMember(r.user).name) + '</div></div><div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">' + gsDayChips(r.days || [], wk) + '<b class="gd" style="font-size:14px">' + r.from + '</b></div></div>').join('') + '</div>';
            else {
                const hrs = []; let h0 = 23, h1 = 0; slots.forEach(r => { h0 = Math.min(h0, Math.floor(gsMin(r.from) / 60)); h1 = Math.max(h1, Math.ceil(gsMin(r.to) / 60) - 1); });
                for (let h = Math.max(0, h0 - 0); h <= Math.min(23, Math.max(h1, h0 + 5)); h++) hrs.push(h);
                const cell = (d, h) => slots.find(r => (r.days || []).includes(d) && gsMin(r.from) < (h + 1) * 60 && gsMin(r.to) > h * 60);
                body = '<div class="cd pd" style="padding:14px 12px"><div style="display:grid;grid-template-columns:44px repeat(' + wk + ',1fr);gap:6px;align-items:center"><div></div>' + GS_WD.slice(0, wk).map(d => '<div class="mut" style="text-align:center;font-size:12.5px;font-weight:700">' + d + '</div>').join('') + hrs.map(h => '<div class="mut" style="font-size:12px">' + h + ':00</div>' + GS_WD.slice(0, wk).map((_, d) => { const r = cell(d, h); return r ? '<div data-gs="pres:edit:' + r.id + '" style="height:46px;border-radius:12px;background:linear-gradient(180deg,#5a4a35,#3a2f20);display:flex;align-items:center;justify-content:center;font-size:11.5px;font-weight:700;color:#E3C48D">' + escapeHtml(gsFirst(r.user)) + '</div>' : '<div data-gs="pres:cell:' + d + ':' + h + '" style="height:46px;border-radius:12px;background:rgba(255,255,255,.045)"></div>'; }).join('')).join('') + '</div></div>';
            }
            const foot = view ? '<div class="note">Tap an empty cell to add a presenter. Feed opens at the cell\'s start time and closes at its end.</div>'.replace('Feed', gs.tab === 'feed' ? 'Feed' : 'Chat') : '<div style="padding:4px 14px">' + gsBtn('Add presenter', 'pres:new', 'fa-plus') + '</div>';
            return head + body + foot;
        }
        function gsPresentation() {
            const S = gsS(gs.tab), P = S.pres || {};
            const auto = '<div class="cd">' + gsRow('fa-bolt', 'Automatic access', gsSw(!!P.on, 'pres:auto'), (gs.tab === 'feed' ? 'Feed' : 'Chat') + ' opens and closes by schedule') + '</div>';
            return gsHd('Presentation schedule') + gsSeg() + auto + gsPresLive(S, gs.tab) + gsPresNext(S) + gsPresMain(S);
        }
        function gsPresClick(a, v, w, S) {
            const P = Object.assign({ on: false, slots: [] }, S.pres || {});
            if (a === 'auto') return gsSave(gs.tab, { 'pres.on': !P.on });
            if (a === 'view') { gs.pres.view = +v; return gsRender(); }
            if (a === 'new') return gsWizOpen('slot', {});
            if (a === 'cell') return gsWizOpen('slot', { days: [+v], from: gsPad(+w) + ':00', to: gsPad((+w + 1) % 24) + ':00' });
            if (a === 'edit') { const r = (P.slots || []).find(x => x.id === v); if (r) return gsWizOpen('slot', { edit: r.id, user: r.user, days: (r.days || []).slice(), from: r.from, to: r.to, repeat: !r.once }); }
        }

        // ---------- the three-step wizard (design p2) ----------
        function gsWizOpen(kind, init) {
            const tz = gsTz(), today = gsDateKey(Date.now(), tz);
            gs.wiz = Object.assign({ kind, step: 1, user: '', days: [0], from: '10:00', to: '11:00', repeat: true, title: '', date: today, mrep: 'once' }, init);
            if (init.mrep == null && kind === 'moment') gs.wiz.mrep = 'once';
            if (kind === 'moment' && !init.from) { gs.wiz.from = '09:00'; gs.wiz.to = '10:00'; }
            gs.pick = gs.wiz.user ? [gs.wiz.user] : [];
            gs.q = '';
            gsGo('wiz');
            nxEnsureMembers().then(() => { if (gs.screen === 'wiz') gsRender(); });
        }
        function gsWizDurIdx(w) { const d = (gsMin(w.to) - gsMin(w.from) + 1440) % 1440; return [30, 60, 120].indexOf(d); }
        function gsWiz() {
            const w = gs.wiz; if (!w) return '';
            const mom = w.kind === 'moment';
            const prog = '<div style="display:flex;gap:6px;padding:0 16px 18px">' + [1, 2, 3].map(i => '<div style="flex:1;height:4px;border-radius:2px;background:' + (i <= w.step ? '#E3C48D' : 'rgba(255,255,255,.12)') + '"></div>').join('') + '</div>';
            const titles = { 1: [mom ? 'Who is it for?' : 'Who presents?', mom ? 'Choose the member who gets the ' + (gs.tab === 'feed' ? 'feed' : 'chat') + '.' : 'Choose a member for this slot.'], 2: [w.user ? (mom ? 'When does ' + gsFirst(w.user) + ' get access?' : 'When does ' + gsFirst(w.user) + ' present?') : 'When?', (gs.tab === 'feed' ? 'Feed' : 'Chat') + ' opens and closes by itself.'], 3: [mom ? 'Review moment' : 'Review slot', 'Everything runs by itself from the start time.'] }[w.step];
            const head = gsHd(mom ? 'New moment' : 'New slot', '<span class="mut" style="font-size:13px;font-weight:600">' + w.step + ' of 3</span>') + prog + '<div style="padding:0 18px"><div style="font-size:22px;font-weight:800">' + titles[0] + '</div><div class="mut" style="font-size:13.5px;margin:6px 0 16px">' + titles[1] + '</div></div>';
            let body = '', btn = 'Continue';
            if (w.step === 1) {
                const q = gs.q.trim().toLowerCase(), list = gxPeople().concat(groupMembers.filter(m => m.username && m.role !== 'Member')).filter(m => !q || (m.name || '').toLowerCase().includes(q) || m.username.toLowerCase().includes(q));
                body = '<div style="margin:0 14px 10px;height:36px;border-radius:18px;background:rgba(255,255,255,.06);display:flex;align-items:center;gap:10px;padding:0 14px;font-size:14px"><i class="fa-solid fa-magnifying-glass" style="font-size:13px;color:#9aa0ab"></i><input id="gsQ" type="text" class="gx-q" placeholder="Search members" autocomplete="off" value="' + escapeHtml(gs.q) + '"></div><div class="cd" style="padding:4px 0">' + (list.map(m => '<div class="ci" data-gs="wiz:user:' + escapeHtml(m.username) + '"><div class="nx-av"><img src="' + nxMemberPic(m) + '" class="' + (m.pic ? '' : 'avatar-empty') + '" alt=""></div><div class="m"><div class="n">' + escapeHtml(m.name) + '</div><div class="u">@' + escapeHtml(m.username) + '</div></div>' + gsCk(w.user === m.username) + '</div>').join('') || '<div class="gi-empty-tab" style="padding:18px">No members found.</div>') + '</div>';
            } else if (w.step === 2) {
                const chipS = (a, i, k) => '<div style="display:flex;gap:8px;padding:0 14px 12px">' + a.map((x, j) => '<span data-gs="wiz:' + k + ':' + j + '" style="height:40px;padding:0 14px;border-radius:20px;display:inline-flex;align-items:center;font-size:13.5px;font-weight:700;' + (j === i ? GS_G : 'background:rgba(255,255,255,.06);color:#c9ccd3') + '">' + x + '</span>').join('') + '</div>';
                const boxes = '<div style="display:flex;gap:12px;padding:0 14px 14px;align-items:center"><div class="cd" data-gs="wiz:time:from" style="flex:1;margin:0;padding:14px;text-align:center"><div class="mut" style="font-size:11px;font-weight:700">OPENS</div><div style="font-size:28px;font-weight:800;margin-top:4px">' + w.from + '</div></div><i class="fa-solid fa-arrow-right mut"></i><div class="cd" data-gs="wiz:time:to" style="flex:1;margin:0;padding:14px;text-align:center"><div class="mut" style="font-size:11px;font-weight:700">CLOSES</div><div style="font-size:28px;font-weight:800;margin-top:4px">' + w.to + '</div></div></div>';
                const durChips = chipS(['30 min', '1 hour', '2 hours', 'Custom'], gsWizDurIdx(w) < 0 ? 3 : gsWizDurIdx(w), 'dur');
                if (!mom) body = '<div style="display:flex;gap:6px;padding:0 14px 14px">' + ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, k) => '<div data-gs="wiz:day:' + k + '" style="flex:1;height:48px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-weight:700;' + (w.days.includes(k) ? GS_G : 'background:rgba(255,255,255,.055);color:#8a8f9a') + '">' + d + '</div>').join('') + '</div>' + boxes + durChips;
                else body = '<div class="cd">' + gsRow('fa-calendar-day', 'Date', '<span class="val">' + gsShort(gsZoned(...w.date.split('-').map(Number).concat([12, 0, gsTz()]))) + '</span><i class="fa-solid fa-chevron-right mut" style="font-size:11px"></i>', '', 'wiz:date') + '</div>' + boxes + durChips + chipS(['Once', 'Weekly', 'Monthly', 'Yearly'], ['once', 'weekly', 'monthly', 'yearly'].indexOf(w.mrep), 'mrep');
                if (!w.days.length && !mom) btn = 'Continue';
            } else {
                btn = 'Save ' + (mom ? 'moment' : 'slot');
                const dt = w.kind === 'slot' ? gsDaysText(w.days).replace('Every day', 'Every day') : gsShort(gsZoned(...w.date.split('-').map(Number).concat([12, 0, gsTz()])));
                body = '<div class="cd">' + (mom ? '<div class="row"><i class="fa-solid fa-pen ic"></i><div class="tx"><input id="gsTitle" class="gx-q" type="text" maxlength="60" placeholder="Title" value="' + escapeHtml(w.title) + '" style="width:100%;font-size:15px"></div></div>' : '') + gsRow('fa-user', mom ? 'Member' : 'Presenter', '<span class="val">' + escapeHtml(gsMember(w.user).name) + '</span>', '', 'wiz:step:1') + gsRow('fa-calendar-days', mom ? 'Date' : 'Days', '<span class="val">' + dt + '</span>', '', 'wiz:step:2') + gsRow('fa-clock', 'Time', '<span class="val">' + w.from + ' – ' + w.to + '</span>', '', 'wiz:step:2') + (mom ? gsRow('fa-repeat', 'Repeat', '<span class="val">' + GS_REPEAT_TXT[w.mrep] + '</span>', '', 'wiz:step:2') : gsRow('fa-repeat', 'Repeat every week', gsSw(w.repeat, 'wiz:repeat'))) + '</div>' + (w.edit ? '<div style="padding:4px 14px">' + gsBtn('Delete this ' + (mom ? 'moment' : 'slot'), 'wiz:delete', 'fa-trash', 'color:#ff6b6b') + '</div>' : '');
            }
            const ok = w.step === 1 ? !!w.user : w.step === 2 ? (mom || w.days.length > 0) : true;
            return head + body + '<div style="height:90px"></div><div class="bot" style="position:fixed"><div class="btn" data-gs="wiz:next" style="height:48px;' + (ok ? '' : 'opacity:.4') + '">' + btn + '</div></div>';
        }
        function gsWizClick(a, v, w2, S) {
            const w = gs.wiz; if (!w) return;
            if (a === 'user') { w.user = v; return gsRender(); }
            if (a === 'day') { const i = w.days.indexOf(+v); if (i >= 0) w.days.splice(i, 1); else w.days.push(+v); return gsRender(); }
            if (a === 'dur') { const m = [30, 60, 120][+v]; if (m) { const e = (gsMin(w.from) + m) % 1440; w.to = gsPad(Math.floor(e / 60)) + ':' + gsPad(e % 60); return gsRender(); } return gsPickTime(w.to, t => { w.to = t; gsRender(); }); }
            if (a === 'mrep') { w.mrep = ['once', 'weekly', 'monthly', 'yearly'][+v]; return gsRender(); }
            if (a === 'repeat') { w.repeat = !w.repeat; return gsRender(); }
            if (a === 'step') { w.step = +v; return gsRender(); }
            if (a === 'time') return gsPickTime(w[v], t => { w[v] = t; gsRender(); });
            if (a === 'date') { const inp = document.createElement('input'); inp.type = 'date'; inp.value = w.date; inp.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0'; document.body.appendChild(inp); const end = () => setTimeout(() => inp.remove(), 300); inp.addEventListener('change', () => { if (inp.value) { w.date = inp.value; gsRender(); } end(); }); inp.addEventListener('blur', end); try { inp.showPicker ? inp.showPicker() : inp.click(); } catch (e) { inp.click(); } return; }
            if (a === 'delete') {
                if (w.kind === 'slot') { const P = S.pres || {}; return gsFinishWiz(gs.tab, { 'pres.slots': (P.slots || []).filter(x => x.id !== w.edit) }); }
                const M = S.mom || {}; return gsFinishWiz(gs.tab, { 'mom.list': (M.list || []).filter(x => x.id !== w.edit) });
            }
            if (a === 'next') {
                if (w.step === 1) { if (!w.user) return; w.step = 2; return gsRender(); }
                if (w.step === 2) { if (w.kind === 'slot' && !w.days.length) return; w.step = 3; return gsRender(); }
                const t = document.getElementById('gsTitle'); if (t) w.title = t.value.trim();
                if (w.kind === 'slot') {
                    const P = S.pres || {}, slots = (P.slots || []).slice();
                    const rec = { id: w.edit || gsNid('s'), user: w.user, days: w.days.slice().sort(), from: w.from, to: w.to };
                    if (!w.repeat) rec.once = gsDateKey(gsNextOnDays(w.days, w.from), gsTz());
                    const i = slots.findIndex(x => x.id === rec.id); if (i >= 0) slots[i] = rec; else slots.push(rec);
                    return gsFinishWiz(gs.tab, { 'pres.slots': slots, 'pres.on': true });
                }
                if (!w.title) w.title = 'Moment';
                const M = S.mom || {}, list = (M.list || []).slice();
                const rec = { id: w.edit || gsNid('m'), title: w.title, repeat: w.mrep, date: w.date, from: w.from, to: w.to, user: w.user, remind: 60 };
                const i = list.findIndex(x => x.id === rec.id); if (i >= 0) { rec.remind = list[i].remind || 60; list[i] = rec; } else list.push(rec);
                return gsFinishWiz(gs.tab, { 'mom.list': list, 'mom.on': true });
            }
        }
        function gsNextOnDays(days, from) { const tz = gsTz(), now = Date.now(); for (let i = 0; i < 8; i++) { const ms = gsAt(now, tz, i, from); if (ms > now && days.includes(gsParts(ms, tz).wd)) return ms; } return now; }
        function gsFinishWiz(tab, patch) { gs.wiz = null; gsSave(tab, patch); gsBack(); }

        // ============ VENDOR ADS (designs r1 + s1) ============
        function gsVenInfo() { const S = gsS(gs.tab), V = S.ven || { on: false, def: 2, v: [] }; return { V: gsWithUsed(gs.tab, V) }; }
        function gsWithUsed(tab, V) { return Object.assign({}, V, { used: (gs.used && gs.used[tab]) || V.used || {} }); }
        function gsVenPill(open, i) {
            const v = open[i % open.length];
            return '<div data-pill="1" style="display:flex;align-items:center;gap:10px;padding:8px 14px 8px 8px;border-radius:30px;background:rgba(34,197,94,.12);height:50px;box-sizing:border-box;position:absolute;left:0;right:0;top:0;transition:transform .4s ease,opacity .4s ease">' + gsAv(v.user, 34) + '<div style="flex:1;font-size:13.5px"><b>' + escapeHtml(gsMember(v.user).name) + '</b> is open</div><span style="color:#4ade80;font-size:12px;font-weight:700">' + v.left + ' of ' + v.allowed + ' left</span></div>';
        }
        function gsVenOpen() { const { V } = gsVenInfo(); return gsVenOpenNow(V, Date.now(), gsTz()); }
        function gsVenBody() {
            const { V } = gsVenInfo(), tz = gsTz(), open = gsVenOpen(), T = gsVenTotals(V), v = V.v || [], def = V.def != null ? +V.def : 2;
            const dot = '<s style="width:8px;height:8px;border-radius:50%;background:#4ade80;display:inline-block"></s>';
            const strip = open.length ? '<div style="display:flex;gap:14px;padding:0 18px 12px;align-items:center;overflow:hidden"><span style="font-size:11px;font-weight:800;color:#4ade80;letter-spacing:.5px">OPEN NOW</span>' + open.map(o => '<div style="display:flex;align-items:center;gap:8px;position:relative">' + gsAv(o.user, 30) + '<b style="font-size:13.5px">' + escapeHtml(gsFirst(o.user)) + '</b>' + dot + '</div>').join('') + '</div>' : '';
            const pill = open.length ? '<div id="gsVenPill" style="position:relative;height:50px;margin:0 14px 12px;overflow:hidden;border-radius:30px">' + gsVenPill(open, gs.ven.idx) + '</div>' : '';
            const sw2 = '<div style="display:flex;justify-content:flex-end;padding:0 18px 12px"><div style="display:flex;background:rgba(255,255,255,.07);border-radius:16px;padding:3px;gap:2px">' + ['fa-calendar-day', 'fa-table-cells'].map((x, i) => '<span data-gs="ven:view:' + i + '" style="width:40px;height:28px;border-radius:13px;display:flex;align-items:center;justify-content:center;font-size:13px;' + (i === gs.ven.view ? GS_G : 'color:#8a8f9a') + '"><i class="fa-solid ' + x + '"></i></span>').join('') + '</div></div>';
            const add = '<div style="padding:0 14px 12px">' + gsBtn('Add vendor', 'ven:add', 'fa-plus') + '</div>';
            let body;
            if (!v.length) body = '<div class="cd pd" style="text-align:center;padding:22px 16px;margin-bottom:12px"><div class="mut" style="font-size:13.5px">No vendors yet.</div></div>' + add;
            else if (!gs.ven.view) {
                const di = gs.ven.day, cnt = d => v.filter(x => +gsVenP(V, x)[d] > 0).length;
                const tabs = '<div style="display:flex;gap:8px;padding:0 0 0 14px;overflow:auto;margin-bottom:14px">' + GS_WD.map((d, k) => '<div data-gs="ven:day:' + k + '" style="min-width:70px;height:80px;border-radius:20px;display:flex;flex-direction:column;align-items:center;justify-content:center;flex-shrink:0;' + (k === di ? GS_G : 'background:rgba(255,255,255,.055)') + '"><div style="font-size:12.5px;font-weight:700;opacity:' + (k === di ? .65 : .7) + ';' + (k === di ? '' : 'color:#c9ccd3') + '">' + d + '</div><div style="font-size:27px;font-weight:800;line-height:1.1">' + T.days[k] + '</div><div style="font-size:11px;font-weight:700;' + (k === di ? 'opacity:.65' : 'color:#9aa0ab') + '">' + cnt(k) + ' vendor' + (cnt(k) === 1 ? '' : 's') + '</div></div>').join('') + '</div>';
                const dayRows = v.filter(x => +gsVenP(V, x)[di] > 0);
                const lst = '<div class="gd" style="font-size:16px;font-weight:800;padding:0 30px 10px">' + ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][di] + ' · ' + T.days[di] + ' post' + (T.days[di] === 1 ? '' : 's') + ' total</div><div class="cd" style="padding:4px 0;margin-bottom:14px">' + (dayRows.map(x => '<div class="ci" data-gs="ven:posts:' + escapeHtml(x.user) + '" style="gap:12px">' + gsAv(x.user, 48) + '<div class="m"><div class="n" style="font-size:17px">' + escapeHtml(gsMember(x.user).name) + '</div></div><span style="height:32px;padding:0 12px;border-radius:12px;display:inline-flex;align-items:center;font-size:13.5px;font-weight:700;background:#3a3225;color:#E3C48D">' + gsVenP(V, x)[di] + ' post' + (+gsVenP(V, x)[di] === 1 ? '' : 's') + '</span></div>').join('') || '<div class="gi-empty-tab" style="padding:18px">No vendor posts this day.</div>') + '</div>';
                body = tabs + lst + add;
            } else {
                const cellh = (n, u, d) => '<div data-gs="ven:cell:' + escapeHtml(u) + ':' + d + '" style="height:34px;border-radius:11px;' + (n ? 'background:#3a3225;color:#E3C48D;font-weight:800;font-size:16px' : 'background:rgba(255,255,255,.045);color:#4a4e57;font-size:10px') + ';display:flex;align-items:center;justify-content:center">' + (n || '•') + '</div>';
                body = '<div class="cd pd" style="padding:14px 10px 12px"><div style="display:grid;grid-template-columns:104px repeat(7,1fr);gap:4px;align-items:center;row-gap:14px"><div></div>' + ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => '<div class="mut" style="text-align:center;font-weight:700;font-size:13px">' + d + '</div>').join('') + v.map(x => '<div style="display:flex;align-items:center;gap:8px">' + gsAv(x.user, 30) + '<b style="font-size:14.5px">' + escapeHtml(gsFirst(x.user)) + '</b></div>' + gsVenP(V, x).map((n, d) => cellh(+n, x.user, d)).join('')).join('') + '</div></div><div class="note">Numbers are posts allowed per day. Tap a cell to change it.</div>' + add;
            }
            const defc = '<div class="cd" style="margin-top:12px;margin-bottom:12px"><div style="display:flex;align-items:center;padding:20px 16px 20px 18px"><div style="flex:1"><div style="font-size:17px;font-weight:800;white-space:nowrap">Default for every vendor</div><div class="mut" style="font-size:13.5px;margin-top:3px">Posts per day</div></div><div class="stp" style="height:44px;border-radius:22px;background:rgba(255,255,255,.07)"><i data-gs="ven:def:-1" style="width:34px;color:#E3C48D;font-size:20px;font-style:normal">−</i><b style="min-width:26px;font-size:19px">' + def + '</b><i data-gs="ven:def:1" style="width:34px;color:#E3C48D;font-size:20px;font-style:normal">+</i></div></div></div>';
            return strip + pill + sw2 + body + defc;
        }
        function gsVendors() { return gsHd('Vendor ads') + gsSeg() + gsVenBody(); }
        function gsVenClick(a, v, w, S) {
            const V = Object.assign({ on: true, def: 2, v: [] }, S.ven || {}), list = (V.v || []).map(x => Object.assign({}, x));
            const def = +V.def; const put = patch => gsSave(gs.tab, patch);
            if (a === 'view') { gs.ven.view = +v; return gsRender(); }
            if (a === 'day') { gs.ven.day = +v; return gsRender(); }
            if (a === 'add') { gs.pick = []; return gsOpenSheet({ type: 'venAdd', title: 'Add vendors' }); }
            if (a === 'def') { const nd = Math.max(0, Math.min(20, def + (+v))); return put({ 'ven.def': nd, 'ven.on': true }); }
            if (a === 'cell') { const x = list.find(q => q.user === v); if (!x) return; const p = gsVenP(V, x).slice(); p[+w] = (+p[+w] + 1) % 6; x.p = p; return put({ 'ven.v': list, 'ven.on': true }); }
            if (a === 'posts') return gsOpenSheet({ type: 'venPosts', title: 'Posts per day', user: v });
        }

        // ============ LIVE SESSION (design X7) ============
        const GS_RULES = [['fa-pen', 'Let presenter finish current post', 'finish', 'sw', 'Closes right after it is sent'], ['fa-hourglass-end', 'Allow “Ask for more time”', 'askMore', 'sw', ''], ['fa-plus', 'Maximum extension', 'maxExt', 'val', ''], ['fa-user-check', 'Admin approves extensions', 'adminOk', 'sw', 'Off: approved automatically'], ['fa-forward', 'Skip slot if nobody joins in', 'skipAfter', 'val', '']];
        const GS_RULE_DEF = { finish: true, askMore: true, maxExt: 15, adminOk: false, skipAfter: 15 };
        function gsRules(S) { return Object.assign({}, GS_RULE_DEF, (S.pres && S.pres.rules) || {}); }
        function gsLive() {
            const S = gsS(gs.tab), tz = gsTz(), now = Date.now(), s = gsSessionNow(S, now, tz), R = gsRules(S);
            const badge = n => '<span style="background:#E3C48D;color:#1a1205;border-radius:9px;font-size:11px;font-weight:800;padding:1px 7px;margin-left:6px">' + n + '</span>';
            let hero;
            if (s) {
                const pct = Math.max(0, Math.min(100, (now - s.from) / (s.to - s.from) * 100));
                hero = '<div class="cd pd" style="padding:20px;text-align:center"><span class="st live">LIVE NOW</span><div style="display:flex;justify-content:center;margin:14px 0 8px">' + gsAv(s.user, 72) + '</div><b style="font-size:19px">' + escapeHtml(gsMember(s.user).name) + '</b><div class="mut" style="font-size:13px;margin:2px 0 14px">' + gsLeftMin(s.to) + ' min left · closes ' + gsHM12(s.to) + '</div><div class="pb"><s style="width:' + pct.toFixed(0) + '%"></s></div><div style="display:flex;margin-top:14px"><div class="btn d" data-gs="live:end" style="background:rgba(239,68,68,.16);color:#ff6b6b;font-size:14px;flex:1"><i class="fa-solid fa-stop"></i>End session</div></div></div>';
            } else hero = '<div class="cd pd" style="padding:20px;text-align:center"><span class="st dn">NO LIVE SESSION</span><div class="mut" style="font-size:13px;margin-top:12px">' + (gsSessionsNext(S, now, tz, 1, 14)[0] ? 'Next: ' + gsMember(gsSessionsNext(S, now, tz, 1, 14)[0].user).name + ' · ' + gsDayLabel(gsSessionsNext(S, now, tz, 1, 14)[0].from) + ' ' + gsHM(gsSessionsNext(S, now, tz, 1, 14)[0].from) : 'Nothing is scheduled.') + '</div></div>';
            const reqs = (gs.reqs || []).filter(r => r.tab === gs.tab);
            const req = r => {
                if (r.type === 'swap') return '<div class="cd pd" style="margin:0 14px 12px"><div style="display:flex;align-items:center;gap:10px">' + gsAv(r.user, 44) + '<i class="fa-solid fa-right-left gd"></i>' + gsAv(r.other || r.user, 44) + '<div style="margin-left:6px"><b style="font-size:14px">' + escapeHtml(gsFirst(r.user)) + ' ↔ ' + escapeHtml(gsFirst(r.other || r.user)) + '</b><div class="mut" style="font-size:12px">' + escapeHtml(r.when || '') + '</div></div></div>' + (r.note ? '<div class="mut" style="font-size:13px;margin:12px 0">“' + escapeHtml(r.note) + '”</div>' : '<div style="height:12px"></div>') + '<div style="display:flex;gap:10px"><div class="btn d g" data-gs="live:no:' + r.id + '" style="flex:1">Decline</div><div class="btn d" data-gs="live:yes:' + r.id + '" style="flex:1">Approve</div></div></div>';
                const mins = Math.min(+r.mins || 15, R.maxExt);
                return '<div class="cd pd" style="margin:0 14px 12px"><div style="display:flex;align-items:center;gap:12px">' + gsAv(r.user, 44) + '<div><b style="font-size:14px">' + escapeHtml(gsFirst(r.user)) + ' asks for more time</b><div class="mut" style="font-size:12px">' + gsIn(r.ts || now).replace(/^0m$/, 'now') + '</div></div></div><div style="display:flex;gap:8px;margin-top:14px">' + [5, 10, 15].filter(x => x <= R.maxExt).map(x => '<span data-gs="live:mins:' + r.id + ':' + x + '" class="chip' + (x === (r.pick || mins) ? ' on' : '') + '">+' + x + ' min</span>').join('') + '</div><div style="display:flex;gap:10px;margin-top:14px"><div class="btn d g" data-gs="live:no:' + r.id + '" style="flex:1">Decline</div><div class="btn d" data-gs="live:yes:' + r.id + '" style="flex:1">Approve</div></div></div>';
            };
            const today = gsSessionsOnDay(S, gsDayStart(now, tz, 0) + 3600000, tz).filter(x => x.from > now);
            const acts = '<div style="display:flex;width:156px;flex-shrink:0">' + [['fa-user-group', 'Swap', '#2a2a30', '#E3C48D', 'swap'], ['fa-plus', 'Extend', '#33290f', '#E3C48D', 'ext'], ['fa-ban', 'Skip', '#3a1a1a', '#ff6b6b', 'skip']].map(a => '<div data-gs="live:%K:' + a[4] + '" style="flex:1;background:' + a[2] + ';display:flex;align-items:center;justify-content:center;font-size:11.5px;font-weight:700;gap:6px;flex-direction:column;color:' + a[3] + '"><i class="fa-solid ' + a[0] + '"></i>' + a[1] + '</div>').join('') + '</div>';
            const up = today.length ? '<div class="cd" style="padding:4px 0">' + today.map(x => '<div style="display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none"><div style="flex:0 0 100%;min-width:0;scroll-snap-align:start"><div class="ci">' + gsAv(x.user, 48) + '<div class="m"><div class="n">' + escapeHtml(gsMember(x.user).name) + '</div><div class="u">' + gsHM(x.from) + ' – ' + gsHM(x.to) + '</div></div></div></div>' + acts.replace(/%K/g, x.key) + '</div>').join('') + '</div><div class="note">Swipe a slot to swap, extend or skip it.</div>' : '<div class="cd pd"><div class="mut" style="font-size:13px;text-align:center">No more sessions today.</div></div>';
            const rules = '<div class="cd"><div class="row" data-gs="live:rules" style="min-height:56px"><i class="fa-solid fa-sliders ic gd"></i><div class="tx"><b>Session rules</b></div><i class="fa-solid fa-chevron-' + (gs.live.rules === false ? 'down' : 'up') + ' mut" style="font-size:12px"></i></div>' + (gs.live.rules === false ? '' : GS_RULES.map(r => gsRow(r[0], r[1], r[3] === 'sw' ? gsSw(!!R[r[2]], 'live:rule:' + r[2]) : '<span class="val" data-gs="live:rule:' + r[2] + '">' + (R[r[2]] || 'Off') + (R[r[2]] ? ' min' : '') + '</span>', r[4] ? r[4] : '', r[3] === 'val' ? 'live:rule:' + r[2] : '')).join('')) + '</div><div class="note">Applies to Window and Moments sessions in both Feed and Chat.</div>';
            const act = (S.pres && S.pres.act || []).slice(-4).reverse();
            const ico = { 'fa-lock-open': '#4ade80', 'fa-plus': '#E3C48D', 'fa-lock': '#8a8f9a', 'fa-user-group': '#E3C48D' };
            const activity = act.length ? '<div class="cd" style="padding:4px 0">' + act.map(a => '<div class="row" style="min-height:46px"><i class="fa-solid ' + a.ic + ' ic" style="color:' + (ico[a.ic] || '#8a8f9a') + '"></i><div class="tx" style="font-size:13.5px">' + escapeHtml(a.x) + '</div><span class="mut" style="font-size:11.5px">' + gsHM(a.t) + '</span></div>').join('') + '</div>' : '';
            return gsHd('Live session') + gsSeg() + hero + (reqs.length ? gsT('Requests', badge(reqs.length)) + reqs.map(req).join('') + (reqs.some(r => r.type === 'swap') ? '<div class="note" style="padding-top:0">Swap requests reach you only after both people agree.</div>' : '') : '') + gsT('Up next') + up + rules + (activity ? gsT('Activity') + activity : '') +
                (gs.live.confirm ? '<div class="scrim" data-gs="live:keep"></div><div style="position:absolute;left:14px;right:14px;top:30%;z-index:101;background:#121214;border-radius:22px;padding:20px"><div style="font-size:17px;font-weight:700">End ' + escapeHtml(gsFirst(s ? s.user : '')) + '’s session now?</div><div class="mut" style="font-size:13.5px;margin:6px 0 16px;line-height:1.45">' + (today[0] ? escapeHtml(gsFirst(today[0].user)) + '’s slot still opens at ' + gsHM(today[0].from) + '.' : 'The ' + (gs.tab === 'feed' ? 'feed' : 'chat') + ' closes for them immediately.') + '</div><div id="gsSlide" style="height:48px;border-radius:24px;background:rgba(239,68,68,.12);position:relative;display:flex;align-items:center;justify-content:center;color:#ff8a80;font-weight:600;font-size:14px;touch-action:none"><div id="gsKnob" style="position:absolute;left:4px;top:4px;width:40px;height:40px;border-radius:50%;background:#ff6b6b;display:flex;align-items:center;justify-content:center;color:#1a0505"><i class="fa-solid fa-chevron-right"></i></div>Slide to end</div></div>' : '');
        }
        function gsLiveClick(a, v, w, S) {
            const tz = gsTz(), now = Date.now(), s = gsSessionNow(S, now, tz), P = Object.assign({ slots: [], ext: {}, skipped: {}, ended: {}, over: {} }, S.pres || {}), M = Object.assign({ list: [], ext: {}, skipped: {}, ended: {}, over: {} }, S.mom || {});
            const R = gsRules(S);
            const whichKey = k => (k && k.split('|')[0].charAt(0) === 'm') ? 'mom' : 'pres';
            if (a === 'end') { gs.live.confirm = true; return gsRender(); }
            if (a === 'keep') { gs.live.confirm = false; return gsRender(); }
            if (a === 'rules') { gs.live.rules = gs.live.rules === false ? true : false; return gsRender(); }
            if (a === 'rule') {
                if (v === 'maxExt') { const o = [5, 10, 15, 30], i = o.indexOf(R.maxExt); return gsSave(gs.tab, { 'pres.rules': Object.assign({}, R, { maxExt: o[(i + 1) % o.length] }) }); }
                if (v === 'skipAfter') { const o = [10, 15, 30, 0], i = o.indexOf(R.skipAfter); return gsSave(gs.tab, { 'pres.rules': Object.assign({}, R, { skipAfter: o[(i + 1) % o.length] }) }); }
                return gsSave(gs.tab, { 'pres.rules': Object.assign({}, R, { [v]: !R[v] }) });
            }
            const rq = (gs.reqs || []).find(r => r.id === v);
            if (a === 'mins' && rq) { rq.pick = +w; return gsRender(); }
            if (a === 'no' && rq) { gsReqDone(rq); return gsSave(gs.tab, { 'pres.act': gsLog(gs.tab, 'Declined ' + gsFirst(rq.user) + '’s request', 'fa-ban') }); }
            if (a === 'yes' && rq) {
                gsReqDone(rq);
                if (rq.type === 'swap' && rq.slotA && rq.slotB) {
                    const slots = (P.slots || []).map(x => Object.assign({}, x)), A = slots.find(x => x.id === rq.slotA), B = slots.find(x => x.id === rq.slotB);
                    if (A && B) { const t = A.user; A.user = B.user; B.user = t; return gsSave(gs.tab, { 'pres.slots': slots, 'pres.act': gsLog(gs.tab, gsFirst(rq.user) + ' and ' + gsFirst(rq.other) + ' swapped slots', 'fa-user-group') }); }
                    return;
                }
                const mins = Math.min(rq.pick || +rq.mins || 15, R.maxExt);
                if (s) { const w2 = whichKey(s.key), cur = (w2 === 'pres' ? P : M).ext || {}; return gsSave(gs.tab, { [w2 + '.ext']: Object.assign({}, cur, { [s.key]: (+cur[s.key] || 0) + mins }), 'pres.act': gsLog(gs.tab, gsFirst(rq.user) + ' extended by ' + mins + ' min', 'fa-plus') }); }
                return;
            }
            if (a === 'confirm') {
                gs.live.confirm = false;
                if (!s) return gsRender();
                const w2 = whichKey(s.key), cur = (w2 === 'pres' ? P : M).ended || {};
                return gsSave(gs.tab, { [w2 + '.ended']: Object.assign({}, cur, { [s.key]: true }), 'pres.act': gsLog(gs.tab, (gs.tab === 'feed' ? 'Feed' : 'Chat') + ' closed for ' + gsFirst(s.user), 'fa-lock') });
            }
            if (a === 'ext' || a === 'skip' || a === 'swap') {
                const key = v + (w ? ':' + w : ''), k = v; // key = "id|date"
                const w2 = whichKey(k);
                if (a === 'skip') { const cur = (w2 === 'pres' ? P : M).skipped || {}; return gsSave(gs.tab, { [w2 + '.skipped']: Object.assign({}, cur, { [k]: true }), 'pres.act': gsLog(gs.tab, 'Skipped a slot', 'fa-ban') }); }
                if (a === 'ext') { const cur = (w2 === 'pres' ? P : M).ext || {}; return gsSave(gs.tab, { [w2 + '.ext']: Object.assign({}, cur, { [k]: (+cur[k] || 0) + 15 }), 'pres.act': gsLog(gs.tab, 'Extended a slot by 15 min', 'fa-plus') }); }
                gs.pick = []; return gsOpenSheet({ type: 'swapSlot', title: 'Give this slot to', key: k });
            }
        }
        function gsReqDone(r) { gs.reqs = (gs.reqs || []).filter(x => x.id !== r.id); try { groupRef().collection('schedReqs').doc(r.id).delete(); } catch (e) {} }
        // slide-to-end
        function gsSlideStart(e) {
            const knob = e.target.closest && e.target.closest('#gsKnob'); if (!knob) return;
            const bar = document.getElementById('gsSlide'), max = bar.clientWidth - 48;
            const x0 = e.clientX; e.preventDefault();
            const mv = ev => { const dx = Math.max(0, Math.min(max, ev.clientX - x0)); knob.style.left = (4 + dx) + 'px'; };
            const up = ev => {
                window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up);
                if (ev.clientX - x0 >= max * 0.9) gsLiveClick('confirm', '', '', gsS(gs.tab)); else knob.style.left = '4px';
            };
            window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
        }

        // ============ REMINDERS (design z1) ============
        const GS_REM_STOPS = [5, 10, 30, 60];
        function gsReminders() {
            const S = gsS(gs.tab), R = Object.assign({ on: false, before: 10, start: true, open: true, close: true, push: true, msg: false }, S.rem || {});
            const i = Math.max(0, GS_REM_STOPS.indexOf(+R.before)), pct = i * 100 / 3, lab = ['5 min', '10 min', '30 min', '1 hour'];
            const master = '<div class="cd">' + gsRow('fa-bell', 'Remind slot owner', gsSw(R.on, 'rem:on'), 'Only the person whose slot is next') + '</div>';
            const slider = '<div class="cd pd"><div style="display:flex;justify-content:space-between;align-items:baseline"><b>Remind me before</b><b class="gd" style="font-size:20px">' + lab[i] + '</b></div><div data-gs="remtrack" style="margin-top:18px;position:relative;height:4px;border-radius:2px;background:rgba(255,255,255,.12);touch-action:none"><div style="width:' + pct + '%;height:4px;background:#C09060;border-radius:2px"></div><div style="position:absolute;left:calc(' + pct + '% - 10px);top:-8px;width:20px;height:20px;border-radius:50%;background:#E3C48D"></div></div><div style="display:flex;justify-content:space-between;font-size:11.5px;color:#8a8f9a;font-weight:600;margin-top:12px">' + lab.map((x, k) => '<span class="' + (k === i ? 'gd' : '') + '">' + x + '</span>').join('') + '</div></div>';
            const N = [['Before it starts', 'Slot starts soon', 'fa-bell', 'start'], ['When it opens', (gs.tab === 'feed' ? 'Feed' : 'Chat') + ' opens for you', 'fa-tower-broadcast', 'open'], ['Before it closes', 'Time is almost up', 'fa-hourglass-end', 'close']];
            const tl = gsT('When you are reminded') + '<div class="cd pd" style="padding:18px 16px 8px">' + N.map((n, k) => '<div style="display:flex;gap:14px"><div style="display:flex;flex-direction:column;align-items:center"><div style="width:34px;height:34px;border-radius:50%;background:rgba(227,196,141,.14);display:flex;align-items:center;justify-content:center" class="gd"><i class="fa-solid ' + n[2] + '" style="font-size:13px"></i></div>' + (k < 2 ? '<div style="flex:1;width:2px;background:rgba(255,255,255,.1);margin:4px 0"></div>' : '') + '</div><div style="flex:1;padding-bottom:16px;display:flex;align-items:center"><div style="flex:1"><b style="font-size:14px">' + n[0] + '</b><div class="mut" style="font-size:12px;margin-top:2px">' + n[1] + '</div></div>' + gsSw(R[n[3]] !== false, 'rem:' + n[3]) + '</div></div>').join('') + '</div>';
            const chan = '<div class="cd">' + gsRow('fa-mobile-screen', 'Push notification', gsSw(R.push !== false, 'rem:push')) + gsRow('fa-comment-dots', 'Message from the group', gsSw(!!R.msg, 'rem:msg')) + '</div>';
            const test = '<div style="padding:4px 14px"><div class="btn d g" data-gs="rem:test"><i class="fa-solid fa-paper-plane"></i>Send me a test reminder</div></div>';
            return gsHd('Reminders') + gsSeg() + master + slider + tl + chan + test;
        }
        function gsRemClick(a, v, S) {
            const R = Object.assign({ on: false, before: 10, start: true, open: true, close: true, push: true, msg: false }, S.rem || {});
            if (a === 'test') return gsSendTest();
            if (a === 'on' || a === 'start' || a === 'open' || a === 'close' || a === 'push' || a === 'msg') { const cur = a === 'on' || a === 'msg' ? !!R[a] : R[a] !== false; return gsSave(gs.tab, { ['rem.' + a]: !cur }); }
        }
        async function gsSendTest() {
            try {
                const tok = await firebase.auth().currentUser.getIdToken();
                const r = await fetch(MEDIA_UPLOAD_ENDPOINT.replace('/upload', '/send-push'), { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify({ username: currentUsername, title: 'Test reminder', body: ((groupData && groupData.name) || 'Your group') + ' · this is how your reminders look', data: { url: 'group.html?group=' + encodeURIComponent(groupSlug) } }) });
                showToast(r.ok ? 'Test reminder sent' : 'Could not send — try again', r.ok ? 'fa-paper-plane' : 'fa-triangle-exclamation');
            } catch (e) { showToast('Could not send — try again', 'fa-triangle-exclamation'); }
        }
        function gsRemPointer(e) {
            const tr = e.target.closest && e.target.closest('[data-gs="remtrack"]'); if (!tr) return;
            const set = ev => { const t2 = document.querySelector('[data-gs="remtrack"]'); const r = t2.getBoundingClientRect(); const i = Math.max(0, Math.min(3, Math.round(((ev.clientX - r.left) / r.width) * 3))); const cur = gsS(gs.tab).rem || {}; if ((+cur.before || 10) !== GS_REM_STOPS[i]) gsSave(gs.tab, { 'rem.before': GS_REM_STOPS[i] }); };
            set(e);
            const mv = ev => set(ev), up = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); };
            window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
        }

        // ============ SHEETS ============
        function gsSheetWrap(title, inner, btn) {
            return '<div class="scrim" data-gs="scrim"></div><div class="sheet"><div class="gr"></div><div class="st2">' + title + '</div>' + inner + (btn === false ? '' : '<div style="padding:' + (inner ? '0' : '0') + ' 14px"><div class="btn" data-gs="done" style="height:48px">' + (btn || 'Done') + '</div></div>') + '</div>';
        }
        function gsPeopleList(sel, multi, only, skip) {
            const q = gs.q.trim().toLowerCase();
            let list = groupMembers.filter(m => m.username && (!only || only.includes(m.username)) && !(skip || []).includes(m.username));
            list = list.filter(m => !q || (m.name || '').toLowerCase().includes(q) || m.username.toLowerCase().includes(q));
            const search = '<div style="margin:0 14px 10px;height:36px;border-radius:18px;background:rgba(255,255,255,.06);display:flex;align-items:center;gap:10px;padding:0 14px;font-size:14px"><i class="fa-solid fa-magnifying-glass" style="font-size:13px;color:#9aa0ab"></i><input id="gsSq" type="text" class="gx-q" placeholder="Search members" autocomplete="off" value="' + escapeHtml(gs.q) + '"></div>';
            const rows = list.map(m => '<div class="ci" data-gs="sp:' + escapeHtml(m.username) + '"><div class="nx-av"><img src="' + nxMemberPic(m) + '" class="' + (m.pic ? '' : 'avatar-empty') + '" alt=""></div><div class="m"><div class="n">' + escapeHtml(m.name) + '</div><div class="u">@' + escapeHtml(m.username) + '</div></div>' + (multi ? gsCk(sel.includes(m.username)) : '') + '</div>').join('');
            return search + '<div class="cd gx-plist" style="background:rgba(255,255,255,.055);padding:4px 0;margin-bottom:10px">' + (rows || '<div class="gi-empty-tab" style="padding:18px">No members found.</div>') + '</div>';
        }
        function gsSheetHtml() {
            const s = gs.sheet; if (!s) return '';
            const S = gsS(gs.tab);
            if (s.type === 'rotAdd') return gsSheetWrap(s.title + ' <span class="gd" style="font-size:14px;margin-left:6px">' + gs.pick.length + ' selected</span>', gsPeopleList(gs.pick, true), 'Done');
            if (s.type === 'venAdd') return gsSheetWrap(s.title + ' <span class="gd" style="font-size:14px;margin-left:6px">' + gs.pick.length + ' selected</span>', gsPeopleList(gs.pick, true, null, ((S.ven && S.ven.v) || []).map(x => x.user)), 'Add');
            if (s.type === 'rotSwap') { const st = gsRotAt(S.rot, Date.now()); return gsSheetWrap(s.title, gsPeopleList([], false, st.queue, [s.target]), false); }
            if (s.type === 'swapSlot') return gsSheetWrap(s.title, gsPeopleList([], false), false);
            if (s.type === 'tz') {
                const dev = Intl.DateTimeFormat().resolvedOptions().timeZone, cur = gsTz(), zones = [dev].concat(GS_TZS.filter(z => z !== dev));
                return gsSheetWrap(s.title, '<div class="cd gx-plist" style="background:rgba(255,255,255,.055);padding:4px 0;margin-bottom:10px">' + zones.map(z => '<div class="row" data-gs="tzpick:' + z + '" style="min-height:48px"><div class="tx">' + gsTzLabel(z) + (z === dev ? ' <span class="mut" style="font-size:12px">· this phone</span>' : '') + '</div>' + gsCk(z === cur) + '</div>').join('') + '</div>', false);
            }
            if (s.type === 'days') {
                const sch = ((S.quiet && S.quiet.sch) || []).find(x => x.id === s.id); if (!sch) return '';
                return gsSheetWrap(s.title, '<div style="display:flex;gap:6px;padding:0 14px 14px">' + ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, k) => '<div data-gs="dpick:' + k + '" style="flex:1;height:48px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-weight:700;' + ((sch.days || []).includes(k) ? GS_G : 'background:rgba(255,255,255,.055);color:#8a8f9a') + '">' + d + '</div>').join('') + '</div><div style="display:flex;gap:8px;padding:0 14px 12px">' + [['closed', 'Closes in this window'], ['open', 'Open only in this window']].map(x => '<span data-gs="dtype:' + x[0] + '" class="chip' + ((sch.type || 'closed') === x[0] ? ' on' : '') + '" style="flex:1">' + x[1] + '</span>').join('') + '</div><div style="padding:0 14px 12px"><div class="btn d g" data-gs="ddel" style="color:#ff6b6b"><i class="fa-solid fa-trash"></i>Delete schedule</div></div>');
            }
            if (s.type === 'venPosts') {
                const V = gsWithUsed(gs.tab, S.ven || {}), x = (V.v || []).find(q => q.user === s.user); if (!x) return '';
                const n = +gsVenP(V, x)[gs.ven.day];
                return gsSheetWrap(escapeHtml(gsMember(s.user).name) + ' · ' + ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][gs.ven.day], '<div style="display:flex;align-items:center;justify-content:center;padding:6px 14px 18px"><div class="stp" style="height:44px;border-radius:22px;background:rgba(255,255,255,.07)"><i data-gs="vp:-1" style="width:44px;color:#E3C48D;font-size:20px;font-style:normal">−</i><b style="min-width:60px;font-size:19px">' + n + ' post' + (n === 1 ? '' : 's') + '</b><i data-gs="vp:1" style="width:44px;color:#E3C48D;font-size:20px;font-style:normal">+</i></div></div><div style="padding:0 14px 12px"><div class="btn d g" data-gs="vrem" style="color:#ff6b6b"><i class="fa-solid fa-trash"></i>Remove vendor</div></div>');
            }
            if (s.type === 'momMenu') return gsSheetWrap(s.title, '<div class="cd" style="margin-bottom:10px">' + gsRow('fa-pen', 'Edit moment', '', '', 'mmenu:edit') + gsRow('fa-trash', 'Delete moment', '', '', 'mmenu:del').replace('class="row"', 'class="row" style="color:#ff6b6b"') + '</div>', false);
            return '';
        }
        function gsOpenSheet(s) { gs.sheet = s; gs.q = ''; nxEnsureMembers().then(() => { if (gs.sheet === s) gsRenderSheet(); }); gsRenderSheet(); }
        function gsCloseSheet() { gs.sheet = null; gs.q = ''; gsRenderSheet(); }
        function gsRenderSheet() { const el = document.getElementById('gsSheet'); if (el) { el.innerHTML = gsSheetHtml(); } }
        function gsSheetClick(a, v, w) {
            const S = gsS(gs.tab), s = gs.sheet; if (!s && a !== 'x') return;
            if (a === 'sp') {
                if (s.type === 'rotAdd' || s.type === 'venAdd') { const i = gs.pick.indexOf(v); if (i >= 0) gs.pick.splice(i, 1); else gs.pick.push(v); return gsKeepSearch(); }
                if (s.type === 'rotSwap') {
                    const st = gsRotAt(S.rot, Date.now()), q = st.queue.slice(), i = q.indexOf(s.target), j = q.indexOf(v); gsCloseSheet(); if (i < 0 || j < 0) return;
                    q[i] = v; q[j] = s.target; return gsSave(gs.tab, { 'rot.cur': st.cur, 'rot.queue': q, 'rot.until': st.until });
                }
                if (s.type === 'swapSlot') {
                    const k = s.key, w2 = k.split('|')[0].charAt(0) === 'm' ? 'mom' : 'pres', cur = (S[w2] && S[w2].over) || {};
                    gsCloseSheet(); return gsSave(gs.tab, { [w2 + '.over']: Object.assign({}, cur, { [k]: v }), 'pres.act': gsLog(gs.tab, 'Slot given to ' + gsFirst(v), 'fa-user-group') });
                }
            }
            if (a === 'scrim') return gsCloseSheet();
            if (a === 'done') {
                if (s.type === 'rotAdd') {
                    const picked = gs.pick.slice(); gsCloseSheet();
                    const R = S.rot || {}, st = R.on ? gsRotAt(R, Date.now()) : null;
                    if (!picked.length) return gsSave(gs.tab, { 'rot': { on: false } });
                    if (!st || st.ended) return gsSave(gs.tab, { 'rot': gsRotStart(picked) });
                    const all = [st.cur].concat(st.queue), keep = all.filter(u => picked.includes(u)), added = picked.filter(u => !all.includes(u)), order = keep.concat(added);
                    const cur = order.includes(st.cur) ? st.cur : order[0], queue = order.filter(u => u !== cur);
                    return gsSave(gs.tab, { 'rot.cur': cur, 'rot.queue': queue, 'rot.until': st.until });
                }
                if (s.type === 'venAdd') {
                    const picked = gs.pick.slice(); gsCloseSheet(); if (!picked.length) return;
                    const V = S.ven || {}, v = (V.v || []).concat(picked.map(u => ({ user: u })));
                    return gsSave(gs.tab, { 'ven.v': v, 'ven.on': true, 'ven.def': V.def != null ? V.def : 2 });
                }
                return gsCloseSheet();
            }
            if (a === 'tzpick') { gsCloseSheet(); return gsSave(gs.tab, { tz: v + (w ? ':' + w : '') }); }
            if (s.type === 'days') {
                const Q = Object.assign({}, S.quiet || {}), sch = (Q.sch || []).map(x => Object.assign({}, x)), x = sch.find(q => q.id === s.id); if (!x) return;
                if (a === 'dpick') { const d = x.days || []; x.days = d.includes(+v) ? d.filter(n => n !== +v) : d.concat([+v]); Q.sch = sch; return gsSave(gs.tab, { quiet: Q }); }
                if (a === 'dtype') { x.type = v; Q.sch = sch; return gsSave(gs.tab, { quiet: Q }); }
                if (a === 'ddel') { Q.sch = sch.filter(q => q.id !== s.id); gs.quiet.sel = ''; gsCloseSheet(); return gsSave(gs.tab, { quiet: Q }); }
            }
            if (s.type === 'venPosts') {
                const V = Object.assign({ def: 2, v: [] }, S.ven || {}), list = (V.v || []).map(x => Object.assign({}, x)), x = list.find(q => q.user === s.user); if (!x) return;
                if (a === 'vp') { const p = gsVenP(V, x).slice(), d = gs.ven.day; p[d] = Math.max(0, Math.min(20, +p[d] + (+v))); x.p = p; return gsSave(gs.tab, { 'ven.v': list }); }
                if (a === 'vrem') { gsCloseSheet(); return gsSave(gs.tab, { 'ven.v': list.filter(q => q.user !== s.user) }); }
            }
            if (s.type === 'momMenu' && a === 'mmenu') {
                const M = S.mom || {}, m = (M.list || []).find(x => x.id === s.id); gsCloseSheet(); if (!m) return;
                if (v === 'del') return gsSave(gs.tab, { 'mom.list': M.list.filter(x => x.id !== m.id) });
                return gsWizOpen('moment', { edit: m.id, title: m.title, user: m.user, date: m.date, from: m.from, to: m.to, mrep: m.repeat || 'once' });
            }
        }
        function gsKeepSearch() { const q = document.getElementById('gsSq'), pos = q ? q.selectionStart : 0, had = q && document.activeElement === q; gsRenderSheet(); if (had) { const q2 = document.getElementById('gsSq'); q2.focus(); q2.setSelectionRange(pos, pos); } }

        // ============ NAVIGATION + EVENTS ============
        const GS_TITLES = { home: gsHome, rot: gsRotation, quiet: gsQuiet, pres: gsPresentation, ven: gsVendors, mom: gsMoments, rem: gsReminders, live: gsLive, wiz: gsWiz };
        function gsEnsureOv() {
            let ov = document.getElementById('gsOv');
            if (ov) return ov;
            ov = document.createElement('div');
            ov.id = 'gsOv'; ov.className = 'gx-ov';
            ov.innerHTML = '<div class="gx-scroll" id="gsScroll"><div id="gsMain"></div></div><div id="gsSheet"></div>';
            (document.getElementById('page-content') || document.body).appendChild(ov);
            ov.addEventListener('click', gsClick);
            ov.addEventListener('input', gsInput);
            ov.addEventListener('pointerdown', e => { gsDialDrag(e); gsRemPointer(e); gsSlideStart(e); });
            return ov;
        }
        function gsRender() {
            const ov = document.getElementById('gsOv'); if (!ov || !ov.classList.contains('active')) return;
            const sc = document.getElementById('gsScroll'), top = sc.scrollTop;
            const f = GS_TITLES[gs.screen] || gsHome;
            document.getElementById('gsMain').innerHTML = f();
            gsRenderSheet();
            sc.scrollTop = top;
        }
        function gsGo(screen) { gs.stack.push(gs.screen); gs.screen = screen; gs.sheet = null; const sc = document.getElementById('gsScroll'); gsRender(); if (sc) sc.scrollTop = 0; }
        function gsBack() {
            if (gs.screen === 'wiz' && gs.wiz && gs.wiz.step > 1) { gs.wiz.step--; return gsRender(); }
            if (gs.screen === 'wiz') gs.wiz = null;
            if (!gs.stack.length) return closeGroupSchedule();
            gs.screen = gs.stack.pop(); gs.sheet = null; gs.live.confirm = false; gsRender();
        }
        function openGroupSchedule() {
            if (!groupSlug || !gxStaff()) return;
            gs.tab = gs.tab || (localStorage.getItem('nexus_group_mode') === 'feed' ? 'feed' : 'chat');
            gs.screen = 'home'; gs.stack = []; gs.sheet = null; gs.wiz = null; gs.live.confirm = false;
            const ov = gsEnsureOv(); ov.classList.add('active');
            gsRender(); nxEnsureMembers().then(() => gsRender());
            gsListen();
        }
        function closeGroupSchedule() { const ov = document.getElementById('gsOv'); if (ov) ov.classList.remove('active'); gs.sheet = null; gs.wiz = null; }
        function gsClick(e) {
            const t = e.target.closest('[data-gs]'); if (!t) return;
            const p = t.dataset.gs.split(':'), a = p[0], v = p[1], w = p[2], x = p[3], S = gsS(gs.tab);
            if (a === 'back') return gsBack();
            if (a === 'close') return closeGroupSchedule();
            if (a === 'tab') { gs.tab = v; return gsRender(); }
            if (a === 'go') return gsGo(v);
            if (['sp', 'scrim', 'done', 'tzpick', 'dpick', 'dtype', 'ddel', 'vp', 'vrem', 'mmenu'].includes(a)) return gsSheetClick(a, v, w);
            if (a === 'rot') return gsRotClick(v, w, S);
            if (a === 'q') return gsQuietClick(v, w, S);
            if (a === 'pres') return gsPresClick(v, w, x, S);
            if (a === 'wiz') return gsWizClick(v, w, x, S);
            if (a === 'ven') return gsVenClick(v, w, x, S);
            if (a === 'mom') return gsMomClick(v, w, x, S);
            if (a === 'live') return gsLiveClick(v, w, x, S);
            if (a === 'rem') return gsRemClick(v, w, S);
        }
        function gsInput(e) {
            const id = e.target.id;
            if (id === 'gsSq') { gs.q = e.target.value; return gsKeepSearch(); }
            if (id === 'gsQ') { gs.q = e.target.value; const pos = e.target.selectionStart; gsRender(); const q = document.getElementById('gsQ'); if (q) { q.focus(); q.setSelectionRange(pos, pos); } }
            if (id === 'gsTitle' && gs.wiz) gs.wiz.title = e.target.value;
        }

        // ============ LIVE DATA: member requests + vendor usage ============
        function gsListen() {
            if (!groupSlug || gs.unsub) return;
            gs.unsub = [];
            const day = gsDateKey(Date.now(), gsTz()); gs.day = day;
            if (!gs.used) gs.used = { feed: {}, chat: {} };
            if (gxStaff()) {
                gs.unsub.push(groupRef().collection('schedReqs').orderBy('ts').limit(50).onSnapshot(snap => { gs.reqs = snap.docs.map(d => Object.assign({ id: d.id }, d.data())); if (gs.screen === 'live') gsRender(); }, () => {}));
                gs.unsub.push(groupRef().collection('venUsage').where('date', '==', day).onSnapshot(snap => { gs.used = { feed: {}, chat: {} }; snap.docs.forEach(d => { const x = d.data(); if (!gs.used[x.tab]) return; (gs.used[x.tab][x.date] = gs.used[x.tab][x.date] || {})[x.user] = x.n || 0; }); gxRefreshBar(); }, () => {}));
            } else {
                ['feed', 'chat'].forEach(tab => gs.unsub.push(groupRef().collection('venUsage').doc(tab + '_' + day + '_' + currentUsername).onSnapshot(s => { const x = s.exists ? s.data() : null; gs.used[tab] = x ? { [day]: { [currentUsername]: x.n || 0 } } : {}; gxRefreshBar(); }, () => {})));
            }
        }
        function gsStopListen() { (gs.unsub || []).forEach(u => { try { u(); } catch (e) {} }); gs.unsub = null; }
        // a vendor's post uses one of today's ads
        function gsCountPost(tab) {
            if (!groupSlug) return;
            const S = gsS(tab), V = gsWithUsed(tab, S.ven || {}), q = gsVenQuota(V, currentUsername, Date.now(), gsTz()); if (!q) return;
            const day = gsDateKey(Date.now(), gsTz());
            gs.used[tab] = gs.used[tab] || {}; gs.used[tab][day] = gs.used[tab][day] || {}; gs.used[tab][day][currentUsername] = q.used + 1;
            groupRef().collection('venUsage').doc(tab + '_' + day + '_' + currentUsername).set({ tab, date: day, user: currentUsername, n: FieldValue.increment(1) }, { merge: true }).catch(e => console.warn('ad count not saved:', e && e.message));
            gxRefreshBar();
        }
        // the presenter asks for more time (an admin approves, or the server does when approval is off)
        function gsAskMore() {
            const S = gsS('chat'), s = gsSessionNow(S, Date.now(), gsTz()); if (!s || s.user !== currentUsername) return;
            groupRef().collection('schedReqs').add({ tab: 'chat', type: 'ext', user: currentUsername, mins: 15, key: s.key, ts: Date.now() }).then(() => showToast('Request sent', 'fa-paper-plane')).catch(() => showToast('Could not send — try again', 'fa-triangle-exclamation'));
        }
        function gsDecideNow(tab) {
            const S = Object.assign({}, gsS(tab)); if (S.ven) S.ven = gsWithUsed(tab, S.ven);
            return gsDecide(S, currentUsername, gxStaff(), Date.now(), gsTz());
        }
        // bar text for a blocked state (also used for the feed toasts)
        function gsBlockText(g) {
            if (g.type === 'quiet') return ['fa-moon', 'Chat reopens at <b class="gd">' + (g.until ? gsHM(g.until) : '—') + '</b>' + (g.until ? ' · in ' + gsIn(g.until) : '')];
            if (g.type === 'pres') return g.mode === 'next' ? (g.user ? ['fa-clock', escapeHtml(gsFirst(g.user)) + ' presents at <b class="gd">' + gsHM12(g.start) + '</b> · in ' + gsIn(g.start)] : ['fa-clock', 'No session is scheduled right now']) : ['fa-tower-broadcast', escapeHtml(gsFirst(g.user)) + ' is live until <b class="gd">' + gsHM12(g.until) + '</b>'];
            if (g.type === 'rot') return ['fa-rotate', 'It’s ' + escapeHtml(gsFirst(g.user)) + '’s turn until <b class="gd">' + gsDayLabel(g.until) + '</b>'];
            if (g.type === 'ven') return g.allowed ? ['fa-circle-check', 'You’ve used today’s ' + g.allowed + ' ad' + (g.allowed === 1 ? '' : 's') + ' · back <b class="gd">tomorrow</b>'] : ['fa-ban', 'You have no ads scheduled today'];
            return null;
        }
        function gsRefreshStrip(blocked) {
            const dock = document.getElementById('dockContainer'); let el = document.getElementById('gxStrip');
            if (!dock || !groupSlug) { if (el) el.remove(); return; }
            const info = (!blocked && !gxStaff()) ? gsDecideNow('chat').info : null;
            if (!info) { if (el) el.style.display = 'none'; return; }
            if (!el) {
                el = document.createElement('div'); el.id = 'gxStrip';
                const mount = dock.querySelector('[data-nx-composer-bar="group"]') || dock.querySelector(':scope > .composer-bar');
                if (mount && mount.parentNode) mount.parentNode.insertBefore(el, mount); else dock.appendChild(el);
            }
            const R = gsRules(gsS('chat')); let html;
            if (info.type === 'live' || info.type === 'turn') {
                const left = Math.ceil((info.until - Date.now()) / 60000);
                const chips = (info.type === 'live' && left <= 5 && R.askMore !== false) ? '<div style="display:flex;gap:8px;margin-bottom:8px"><span class="chip" style="background:rgba(227,196,141,.14);color:#E3C48D"><i class="fa-solid fa-hourglass-end" style="margin-right:6px"></i>' + Math.max(1, left) + ' min left</span><span class="chip" onclick="gsAskMore()"><i class="fa-solid fa-plus" style="margin-right:6px"></i>Ask for more time</span></div>' : '';
                html = chips + '<div class="gx-strip" style="color:#4ade80;background:rgba(34,197,94,.12)"><i class="fa-solid ' + (info.type === 'live' ? 'fa-tower-broadcast' : 'fa-rotate') + '"></i><span>' + (info.type === 'live' ? 'You’re live until <b class="gd">' + gsHM12(info.until) + '</b>' : 'It’s your turn until <b class="gd">' + gsDayLabel(info.until) + '</b>') + '</span></div>';
            } else html = '<div class="gx-strip" style="color:#9aa0ab;background:rgba(255,255,255,.06)"><i class="fa-solid fa-bullhorn"></i><span>' + info.left + ' of ' + info.allowed + ' ad' + (info.allowed === 1 ? '' : 's') + ' left today · <b class="gd">Post ad</b></span></div>';
            if (el.dataset.h !== html) { el.innerHTML = html; el.dataset.h = html; }
            el.style.display = 'block';
        }
        function gsToastFor(g, tab) {
            if (g.type === 'slow') return ['Slow mode · wait ' + gxWaitLabel(g.wait), 'fa-hourglass-half'];
            if (g.type === 'kind') return ['Sending ' + (g.kind === 'polls' ? 'polls' : g.kind === 'stickers' ? 'stickers' : 'media') + ' isn’t allowed in this group', 'fa-ban'];
            if (g.type === 'quiet') return [(tab === 'feed' ? 'Feed' : 'Chat') + ' reopens at ' + (g.until ? gsHM(g.until) : '—'), 'fa-moon'];
            if (g.type === 'pres') return g.mode === 'next' ? [g.user ? gsFirst(g.user) + ' presents at ' + gsHM12(g.start) : 'No session is scheduled right now', 'fa-clock'] : [gsFirst(g.user) + ' is live until ' + gsHM12(g.until), 'fa-tower-broadcast'];
            if (g.type === 'rot') return ['It’s ' + gsFirst(g.user) + '’s turn until ' + gsDayLabel(g.until), 'fa-rotate'];
            if (g.type === 'ven') return [g.allowed ? 'You’ve used today’s ' + g.allowed + ' ad' + (g.allowed === 1 ? '' : 's') : 'You have no ads scheduled today', 'fa-circle-check'];
            return ['Only admins can post here', 'fa-lock'];
        }
        // ---------- housekeeping ----------
        function gsTick() {
            if (!groupSlug) return;
            gs.sec = (gs.sec || 0) + 1;
            const ov = document.getElementById('gsOv'), shown = ov && ov.classList.contains('active');
            if (shown && gs.screen === 'ven' && !gs.ven.view) {
                const open = gsVenOpen();
                if (open.length > 1 && gs.sec % 3 === 0) gsRotatePill(open);
            }
            if (shown && gs.sec % 15 === 0 && ['home', 'live', 'pres', 'quiet', 'rot', 'mom', 'ven'].includes(gs.screen) && !gs.sheet && !gs.live.confirm && !gs.dragging) gsRender();
            if (gs.day && gs.day !== gsDateKey(Date.now(), gsTz())) { gsStopListen(); gsListen(); }
        }
        function gsRotatePill(open) {
            const box = document.getElementById('gsVenPill'); if (!box) return;
            gs.ven.idx = (gs.ven.idx + 1) % open.length;
            const cur = box.querySelector('[data-pill]');
            box.insertAdjacentHTML('beforeend', gsVenPill(open, gs.ven.idx).replace('top:0;', 'top:0;transform:translateY(24px);opacity:.45;'));
            const nx = box.lastElementChild; nx.getBoundingClientRect();
            if (cur) { cur.style.transform = 'translateY(-22px)'; cur.style.opacity = '.35'; setTimeout(() => cur.remove(), 420); }
            nx.style.transform = ''; nx.style.opacity = '';
        }
        function gsDestroy() {
            gsStopListen();
            const ov = document.getElementById('gsOv'); if (ov) ov.remove();
            const st = document.getElementById('gxStrip'); if (st) st.remove();
            gs.tab = null; gs.screen = 'home'; gs.stack = []; gs.sheet = null; gs.wiz = null; gs.used = null; gs.reqs = []; gs.day = '';
        }

         function destroyPage() {
            closeMediaViewer(true);
            if (groupUnsub) { groupUnsub(); groupUnsub = null; }
            nxStopMembersListeners();
            gxDestroy();
            gsDestroy();
            if (groupPostsUnsub) { groupPostsUnsub(); groupPostsUnsub = null; }
            if (groupMessagesUnsub) { groupMessagesUnsub(); groupMessagesUnsub = null; }
            if (recTimer) { clearInterval(recTimer); recTimer = null; }
            if (demoTypingTimeout) { clearTimeout(demoTypingTimeout); demoTypingTimeout = null; }
            if (demoMsgTimeout) { clearTimeout(demoMsgTimeout); demoMsgTimeout = null; }
        
            nxInitTimers.forEach(clearTimeout); nxInitTimers = [];
            document.removeEventListener('scroll', onAnyScrollCaptureNX, { capture: true });
            window.removeEventListener('scroll', onWindowScrollNX);
            groupRenderToken++;
            window.nxGroupPageActive = false;
            nxPendingPostFocus = null; clearTimeout(nxFocusTimer); nxFocusTimer = null;
            nxThreadUnsubs.forEach(u => { try { u(); } catch (e) {} }); nxThreadUnsubs = []; nxThreadSig = '';
            const hdr = nxGroupHeaderEl();
            if (hdr) hdr.classList.remove('header-feed-transparent');
            nxUnlockScroll();           
            window.removeEventListener('pageshow', onPageShowNX);
            document.removeEventListener('visibilitychange', onVisibilityChangeNX);

            // These anti-flash helper classes are group.html-specific hacks —
            // don't let them leak onto whichever page comes next.
            document.documentElement.classList.remove('gi-loading', 'preload-feed');
        }
        window.NexusRouter.registerPage('group.html', { init: initPage, destroy: destroyPage });

        // Native full page load (user opened group.html directly, not via
        // SPA nav) — router.js only auto-runs init() on SPA navigation, so
        // fire it once manually here if this IS the page that just loaded.
        if (window.NexusRouter.getCurrentPath() === 'group.html' && document.readyState === 'loading') {
            initPage();
        }
      function toggleAttachMenu() {
            document.getElementById('attachMenu').classList.toggle('open');
            document.getElementById('attachBackdrop').classList.toggle('open');
        }
        function closeAttachMenu() {
            document.getElementById('attachMenu').classList.remove('open');
            document.getElementById('attachBackdrop').classList.remove('open');
        }
        function createPollMessage() {
            const question = prompt('Write the poll question:');
            if (!question) return;
            const optionsRaw = prompt('Write the options, separated by commas (,):');
            if (!optionsRaw) return;
            const options = optionsRaw.split(',').map(s => s.trim()).filter(Boolean);
            if (options.length < 2) { alert('At least 2 options are required.'); return; }
            pushOutgoingMessage({ text: '📊 ' + question + ' (' + options.join(' / ') + ')' });
        }
        function createChecklistMessage() {
            const itemsRaw = prompt('Write checklist items, separated by commas (,):');
            if (!itemsRaw) return;
            const items = itemsRaw.split(',').map(s => s.trim()).filter(Boolean);
            if (!items.length) return;
            pushOutgoingMessage({ text: '✅ Checklist:\n' + items.map(i => '☐ ' + i).join('\n') });
        }
        function shareMusicMessage() {
            const track = prompt('Track name / artist:');
            if (!track) return;
            pushOutgoingMessage({ text: '🎵 ' + track });
        }
        // ============================================================
        // AVATARS — every avatar on this page is an exact copy of the
        // profile avatar (.nx-av: gold crescent ring + dark ring + photo,
        // initials when there is no photo).
        // ============================================================
        (function nxAvatarUpgrade() {
            var MAP = [
                ['.gi-hero > img', 128], ['.invite-group-avatar', 46], ['.group-avatar-stack img', 32],
                ['.composer-avatar-top', 32], ['.invite-row > img', 46], ['.gi-member-row > img', 48],
                ['.ajo-row > img', 34], ['.member-row > img', 38], ['.cgo-row > img', 44],
                ['img.msg-avatar', 26], ['span.msg-avatar-empty', 26], ['.story-header > img', 34],
                ['.post-avatar', 40]
            ];
            var SEL = MAP.map(function (m) { return m[0]; }).join(',');
            var NAME_SEL = '.ir-name,.gmr-name,.ajo-name,.member-row-name,.cgo-name,.msg-sender,.msg-name,.sender-name';
            function sizeOf(el) { for (var i = 0; i < MAP.length; i++) if (el.matches(MAP[i][0])) return MAP[i][1]; return 40; }
            function nameOf(el) {
                var n = el.getAttribute('alt') || '';
                if (!n) {
                    var card = el.closest('.post-card');
                    var q = card && card.querySelector('.post-fullname,.post-username');
                    if (!q) { var row = el.closest('.invite-row,.gi-member-row,.ajo-row,.member-row,.cgo-row,.msg-row'); q = row && row.querySelector(NAME_SEL); }
                    if (!q && el.id === 'storyUserAvatar') q = document.getElementById('storyUsername');
                    if (!q && el.id === 'composerAvatar') n = (typeof currentUsername === 'string' && currentUsername) || '';
                    if (!q && el.id === 'giAvatarImg') q = document.querySelector('.gi-hero .gi-name');
                    if (!q && el.id === 'groupAvatarChat') q = document.querySelector('.group-title');
                    if (q) n = q.textContent || '';
                }
                return (n || '').trim();
            }
            function initials(n) {
                var w = n.replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
                if (!w.length) return '';
                return ((w[0][0] || '') + (w.length > 1 ? (w[w.length - 1][0] || '') : '')).toUpperCase();
            }
            function isBlank(img) {
                var s = img.getAttribute('src') || '';
                return !s || s === NX_BLANK_IMG || s === NX_BLANK_AVATAR || img.classList.contains('avatar-empty') ||
                    /dicebear\.com/i.test(s) || /^data:image\/svg\+xml,%3Csvg xmlns=%27http:\/\/www\.w3\.org\/2000\/svg%27/i.test(s) || img.dataset.nxFail === '1' || (img.complete && img.naturalWidth === 0 && !!s);
            }
            function sync(img) {
                var w = img.parentNode;
                if (!w || !w.classList || !w.classList.contains('nx-av')) return;
                var ini = w.querySelector(':scope > .nx-ini');
                var blank = isBlank(img);
                if (!ini) { ini = document.createElement('div'); ini.className = 'nx-ini'; w.appendChild(ini); }
                ini.textContent = initials(nameOf(img));
                ini.style.display = blank ? '' : 'none';
                img.style.display = blank ? 'none' : '';
            }
            function wrap(el) {
                var p = el.parentNode;
                if (!p || (p.classList && p.classList.contains('nx-av'))) return;
                var cs = getComputedStyle(el);
                var w = document.createElement('div');
                w.className = 'nx-av nx-av-g';
                w.style.setProperty('--nx-av', sizeOf(el) + 'px');
                ['marginTop', 'marginRight', 'marginBottom', 'marginLeft', 'alignSelf'].forEach(function (k) {
                    var v = cs[k]; if (v && v !== '0px' && v !== 'auto' && v !== 'normal') w.style[k] = v;
                });
                if (el.classList.contains('post-avatar')) { w.style.position = 'absolute'; w.style.left = '0'; w.style.top = '0'; w.style.zIndex = '10'; }
                if (el.tagName === 'SPAN') {
                    var im = document.createElement('img'); im.alt = ''; p.insertBefore(w, el); w.appendChild(im); el.remove(); im.style.display = 'none';
                    sync(im); return;
                }
                el.style.margin = '0';
                p.insertBefore(w, el);
                w.appendChild(el);
                sync(el);
            }
            // Runs ONLY on the group page AND only when the .nx-av CSS is really loaded.
            // (This script stays alive after SPA navigation and its observer watches the whole
            //  document, so without these guards it wrapped avatars on every other page — and on
            //  this page when .nx-av has no CSS — which broke layout, clicks and the typing bar.)
            var mo = null, cssOk = false, cssAt = 0;
            function onGroupPage() { return !!document.getElementById('groupAvatarChat'); }
            function cssReady() {
                if (cssOk) return true;
                var now = Date.now(); if (now - cssAt < 1500) return false; cssAt = now;
                var t = document.createElement('div'); t.className = 'nx-av'; t.style.cssText = 'position:absolute;visibility:hidden;--nx-av:10px';
                document.body.appendChild(t);
                try { cssOk = getComputedStyle(t).width === '10px'; } catch (e) { cssOk = false; }
                t.remove(); if (mo) mo.takeRecords();
                return cssOk;
            }
            function run(root) {
                if (!onGroupPage() || !cssReady()) return;
                (root || document).querySelectorAll(SEL).forEach(wrap);
                var fr = (root || document).querySelectorAll('.avatar-frame:not(.nx-av)');
                fr.forEach(function (f) { f.classList.add('nx-av'); f.style.setProperty('--nx-av', '38px'); var i = f.querySelector('img'); if (i) { f.querySelectorAll(':scope > .nx-ini').forEach(function (x) { x.remove(); }); var ini = document.createElement('div'); ini.className = 'nx-ini'; f.appendChild(ini); sync2(f, i); } });
                (root || document).querySelectorAll('.nx-av > img').forEach(sync);
            }
            function sync2(f, i) { var ini = f.querySelector(':scope > .nx-ini'); var b = isBlank(i); ini.textContent = initials(nameOf(i)); ini.style.display = b ? '' : 'none'; i.style.display = b ? 'none' : ''; }
            var queued = false;
            function queue() { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; run(document); }); }
            document.addEventListener('error', function (e) { var t = e.target; if (t && t.tagName === 'IMG' && t.closest && t.closest('.nx-av')) { t.dataset.nxFail = '1'; queue(); } }, true);
            document.addEventListener('load', function (e) { var t = e.target; if (t && t.tagName === 'IMG' && t.dataset && t.dataset.nxFail) { delete t.dataset.nxFail; queue(); } }, true);
            mo = new MutationObserver(function () { queue(); }); mo.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'class'] });
            run(document);
        })();


        // ====================================================================
        //  FAMILY GROUP MODULE (Family fund)
        // ====================================================================

        // ====================================================================
        //  FAMILY GROUP MODULE
        //  Identity layer · Family fund · Contribute · Receipt · Aid request
        //  · Treasurer panel · Contribution-cycle change (all elders must agree)
        //  Everything lives under groups/{slug}: members/{u}.fam, famFund/summary,
        //  famLedger, famAid, famCycleProps, famVouchReqs, famReminders.
        // ====================================================================
        const FM_GOLD = '#E3C48D';
        const FM_BADGES = ['father', 'mother', 'son', 'daughter', 'uncle', 'aunt', 'cousin', 'grandparent', 'spouse', 'sibling'];
        const FM_BADGE_EN = { father: 'Father', mother: 'Mother', son: 'Son', daughter: 'Daughter', uncle: 'Uncle', aunt: 'Aunt', cousin: 'Cousin', grandparent: 'Grandparent', spouse: 'Spouse', sibling: 'Sibling' };
        // Badges are stored as a key and shown in the VIEWER's language (English when a language is not listed).
        const FM_BADGE_I18N = {
            fr: { father: 'Père', mother: 'Mère', son: 'Fils', daughter: 'Fille', uncle: 'Oncle', aunt: 'Tante', cousin: 'Cousin', grandparent: 'Grand-parent', spouse: 'Conjoint', sibling: 'Frère/Sœur' },
            es: { father: 'Padre', mother: 'Madre', son: 'Hijo', daughter: 'Hija', uncle: 'Tío', aunt: 'Tía', cousin: 'Primo', grandparent: 'Abuelo/a', spouse: 'Cónyuge', sibling: 'Hermano/a' },
            pt: { father: 'Pai', mother: 'Mãe', son: 'Filho', daughter: 'Filha', uncle: 'Tio', aunt: 'Tia', cousin: 'Primo', grandparent: 'Avô/Avó', spouse: 'Cônjuge', sibling: 'Irmão/Irmã' }
        };
        function fmBadgeLabel(key) {
            if (!key) return '';
            const lang = String(navigator.language || 'en').slice(0, 2).toLowerCase();
            return ((FM_BADGE_I18N[lang] || {})[key]) || FM_BADGE_EN[key] || '';
        }
        const FM_CATS = [['heart-pulse', 'Health'], ['graduation-cap', 'Education'], ['ring', 'Wedding'], ['briefcase', 'Business'], ['ellipsis', 'Other']];
        const FM_CUR = { USD: { sym: '$', name: 'USD $' }, EUR: { sym: '€', name: 'EUR €' }, GBP: { sym: '£', name: 'GBP £' } };
        const FM_FALLBACK_RATES = { USD: 1, EUR: 0.92, GBP: 0.79 };   // units of currency per 1 USD (used only when the live feed cannot be reached)
        const FM_CYCLES = { daily: 'Daily', weekly: 'Weekly', biweekly: 'Bi-weekly', monthly: 'Monthly' };
        const FM_CYCLE_ADV = { daily: 'every day', weekly: 'every week', biweekly: 'every 2 weeks', monthly: 'every month' };
        const FM_PER_YEAR = { daily: 365, weekly: 52, biweekly: 26, monthly: 12 };
        const FM_UNIT = { daily: 'days', weekly: 'weeks', biweekly: 'fortnights', monthly: 'months' };
        const FM_SILENT_DAYS = 7;
        const fmUnitN = (c, n) => n === 1 ? FM_UNIT[c].replace(/s$/, '') : FM_UNIT[c];

        const fm = {
            slug: null, unsub: [], periodUnsub: null, periodKey: null,
            screen: 'hub', stack: [], sheet: null,
            mem: {}, prof: {}, ledger: [], pledger: [], sum: {}, aid: [], props: [], vIn: [], vOut: [],
            mine: [], rates: null, ratesAt: 0, raf: 0, kin: {}, jr: [], lr: [], lrA: [], lrB: [], gver: 0,
            ui: {}   // per-screen draft state
        };
        const fmEsc = s => escapeHtml(String(s == null ? '' : s));
        const fmMe = () => currentUsername || '';
        const fmIsFamily = () => !!(groupSlug && groupData && groupData.type === 'family');
        const fmElders = () => ((groupData && groupData.elders) || []).filter(Boolean);
        const fmTreasurer = () => (groupData && groupData.treasurer) || '';
        const fmIsElder = () => fmElders().includes(fmMe());
        const fmIsTreasurer = () => fmTreasurer() === fmMe();
        const fmIsOwner = () => !!(groupData && groupData.creatorUsername === fmMe());
        const fmOv = () => document.getElementById('fmOv');
        const fmMoney = (n, cur) => (FM_CUR[cur || 'USD'] || FM_CUR.USD).sym + Math.round(Number(n) || 0).toLocaleString('en-US');
        const fmMoneyDec = (n, cur) => (FM_CUR[cur || 'USD'] || FM_CUR.USD).sym + (Number(n) || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        const fmShortMoney = n => { n = Number(n) || 0; return n >= 1e6 ? '$' + (n / 1e6).toFixed(n >= 1e8 ? 0 : 2).replace(/\.?0+$/, '') + 'M' : n >= 1e3 ? '$' + (n / 1e3).toFixed(0) + 'K' : '$' + n; };
        const fmIc = (n, extra) => '<i class="fa-solid fa-' + n + '"' + (extra ? ' style="' + extra + '"' : '') + '></i>';

        // ---------- calendar maths (dates are "YYYY-MM-DD" keys in the group's own time zone) ----------
        function fmTz() { if (groupData && groupData.famTz) return groupData.famTz; try { return gsTz(); } catch (e) { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } }
        function fmTodayKey(ms) { try { return gsDateKey(ms || Date.now(), fmTz()); } catch (e) { const d = new Date(ms || Date.now()); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); } }
        const fmKeyToDate = k => { const p = k.split('-').map(Number); return new Date(Date.UTC(p[0], p[1] - 1, p[2])); };
        const fmDateToKey = d => d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0');
        const fmAddDays = (k, n) => { const d = fmKeyToDate(k); d.setUTCDate(d.getUTCDate() + n); return fmDateToKey(d); };
        const fmDayDiff = (a, b) => Math.round((fmKeyToDate(b) - fmKeyToDate(a)) / 86400000);
        const FM_ANCHOR = '2024-01-01';   // a Monday — bi-weekly periods count from here
        function fmMonday(k) { const d = fmKeyToDate(k); return fmAddDays(k, -((d.getUTCDay() + 6) % 7)); }
        function fmPeriod(cycle, key) {
            key = key || fmTodayKey();
            let start, end, id;
            if (cycle === 'daily') { start = end = key; id = 'd' + key; }
            else if (cycle === 'weekly') { start = fmMonday(key); end = fmAddDays(start, 6); id = 'w' + start; }
            else if (cycle === 'biweekly') { const n = Math.floor(fmDayDiff(FM_ANCHOR, key) / 14); start = fmAddDays(FM_ANCHOR, n * 14); end = fmAddDays(start, 13); id = 'b' + start; }
            else { const p = key.split('-'); start = p[0] + '-' + p[1] + '-01'; const d = fmKeyToDate(start); d.setUTCMonth(d.getUTCMonth() + 1); d.setUTCDate(0); end = fmDateToKey(d); id = 'm' + p[0] + '-' + p[1]; }
            return { id, start, end, next: fmAddDays(end, 1), cycle };
        }
        function fmPrevPeriod(cycle, p) { return fmPeriod(cycle, fmAddDays(p.start, -1)); }
        const fmDayLabel = k => { const d = fmKeyToDate(k); return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }); };
        const fmShortDate = k => { const d = fmKeyToDate(k); return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }); };
        // The cycle in force right now: a change that all elders approved only starts when the old period has closed.
        function fmCycleNow() {
            const g = groupData || {};
            const base = g.famCycle || { cycle: 'monthly', amount: 10 };
            const nx = g.famCycleNext;
            if (nx && nx.effectiveKey && fmTodayKey() >= nx.effectiveKey) return { cycle: nx.cycle, amount: nx.amount };
            return { cycle: base.cycle || 'monthly', amount: base.amount || 10 };
        }
        function fmCyclePending() { const nx = groupData && groupData.famCycleNext; return nx && nx.effectiveKey && fmTodayKey() < nx.effectiveKey ? nx : null; }
        const fmCurPeriod = () => fmPeriod(fmCycleNow().cycle);

        // ---------- profile helpers ----------
        function fmWarm(list) {
            (list || []).filter(Boolean).forEach(u => {
                if (fm.prof[u] || String(u).indexOf('k_') === 0) return;
                fm.prof[u] = { fullName: '', pic: '', loading: true };
                nxGetUserProfile(u).then(p => { fm.prof[u] = p || {}; fmRepaint(); });
            });
        }
        const fmFam = u => (fm.mem[u] && fm.mem[u].fam) || {};
        function fmPhoto(u) { const f = fmFam(u); if (f.photo) return f.photo; const p = fm.prof[u]; return (p && !nxIsBlankPic(p.pic)) ? p.pic : ''; }
        function fmName(u) {
            if (String(u).indexOf('k_') === 0) return ((fm.kin || {})[u] || {}).name || 'Relative';
            const f = fmFam(u);
            if (f.chain && f.chain.length) return f.chain.slice(0, 2).join(' ');
            const p = fm.prof[u]; return (p && p.fullName) || u || '';
        }
        function fmFullChain(u) { const f = fmFam(u); return (f.chain && f.chain.length) ? f.chain : []; }
        const fmInitials = s => String(s || '?').trim().split(/\s+/).slice(0, 2).map(x => x[0] || '').join('').toUpperCase() || '?';
        function fmAv(u, size) {
            const ph = fmPhoto(u);
            return '<span class="fm-av" style="--s:' + (size || 44) + 'px">' + (ph ? '<img src="' + fmEsc(ph) + '" alt="" onerror="this.remove()">' : '') + '<b>' + fmEsc(fmInitials(fmName(u))) + '</b></span>';
        }
        function fmRoleOf(u) { if (u === fmTreasurer()) return 'Treasurer'; if (fmElders().includes(u)) return 'Elder'; if (groupData && groupData.creatorUsername === u) return 'Owner'; return ''; }
        function fmVerified(u) { return !!(fm.mem[u] && fm.mem[u].famVerified); }
        function fmMemberBadge(m) {
            if (!fmIsFamily() || !m) return '';
            const f = (fm.mem[m.username] && fm.mem[m.username].fam) || {};
            if (!f.badge && m.username === currentUsername) return '';
            f.verified = !!(fm.mem[m.username] && fm.mem[m.username].famVerified);
            // A self-chosen label ("Spouse") means nothing to other viewers until the family tree can express it
            // relative to the viewer ("Your mother"). Until then only the owner of the label sees it; others see the verified shield.
            const mine = m.username === currentUsername;
            if (!mine) { let lab = ''; try { lab = fmLabel(m.username); } catch (e) {} return (lab || f.verified) ? '<span class="fm-mini-badge">' + fmEsc(lab) + (f.verified ? (lab ? ' ' : '') + '<i class="fa-solid fa-shield-halved"></i>' : '') + '</span>' : ''; }
            return '<span class="fm-mini-badge">' + fmEsc(fmBadgeLabel(f.badge)) + (f.verified ? ' <i class="fa-solid fa-shield-halved"></i>' : '') + '</span>';
        }
        function fmRelatives() {
            // every member except me, with whatever family data they already have
            const set = new Set((typeof groupMembers !== 'undefined' ? groupMembers : []).map(m => m.username).filter(Boolean));
            Object.keys(fm.mem).forEach(u => set.add(u));
            set.delete(fmMe());
            return Array.from(set);
        }

        // ---------- money rates (live feed with a safe fallback) ----------
        async function fmLoadRates() {
            if (fm.rates && Date.now() - fm.ratesAt < 3600e3) return;
            fm.rates = fm.rates || Object.assign({}, FM_FALLBACK_RATES);
            fm.ratesLive = false;
            try {
                const r = await fetch('https://open.er-api.com/v6/latest/USD');
                const j = await r.json();
                if (j && j.rates && j.rates.GBP) { fm.rates = { USD: 1, GBP: j.rates.GBP, EUR: j.rates.EUR }; fm.ratesLive = true; }
            } catch (e) { /* keep the fallback table */ }
            fm.ratesAt = Date.now(); fmRepaint();
        }
        const fmRate = cur => (fm.rates || FM_FALLBACK_RATES)[cur] || 1;
        const fmConvert = (usd, cur) => usd * fmRate(cur);
        function fmRateText(cur) { if (cur === 'USD') return ''; return (fm.ratesLive ? 'live rate ' : 'rate ') + '$1 = ' + FM_CUR[cur].sym + fmRate(cur).toFixed(2); }

        // ---------- data listeners ----------
        function fmStop() { fm.unsub.forEach(u => { try { u(); } catch (e) {} }); fm.unsub = []; if (fm.periodUnsub) { try { fm.periodUnsub(); } catch (e) {} fm.periodUnsub = null; } fm.periodKey = null; }
        function fmStart() {
            if (!groupSlug) return;
            if (fm.slug !== groupSlug) { fmStop(); fm.slug = groupSlug; fm.kin = {}; fm.jr = []; fm.lr = []; fm.lrA = []; fm.lrB = []; fm.gver = 0; fm.mem = {}; fm.ledger = []; fm.pledger = []; fm.sum = {}; fm.aid = []; fm.aidPub = []; fm.aidEld = []; fm.aidMine = []; fm.aidFor = []; fm.props = []; fm.vIn = []; fm.vOut = []; fm.mine = []; fm.ui = {}; }
            const eKey = fmElders().join(',') + '|' + fmMe();
            if (fm.unsub.length && fm.eKey === eKey) return fmSubPeriod();
            if (fm.unsub.length) fmStop();
            fm.eKey = eKey;
            const g = groupRef();
            const on = (q, fn) => fm.unsub.push(q.onSnapshot(fn, e => console.warn('[family] listener', e && e.code)));
            on(g.collection('members').limit(500), s => { s.docChanges().forEach(c => { if (c.type === 'removed') delete fm.mem[c.doc.id]; else fm.mem[c.doc.id] = c.doc.data(); }); fm.gver++; fmWarm(Object.keys(fm.mem)); fmRepaint(); });
            on(g.collection('famKin'), s => { fm.kin = {}; s.docs.forEach(d => { fm.kin[d.id] = d.data(); }); fm.gver++; fmRepaint(); });
            on(g.collection('joinRequests').where('status', '==', 'pending').limit(50), s => { fm.jr = s.docs.map(d => Object.assign({ id: d.id }, d.data())); fmRepaint(); });
            { const lrm = () => { fm.lr = fm.lrA.concat(fm.lrB); fmRepaint(); };
              on(g.collection('famLinkReqs').where('to', '==', fmMe()).limit(40), s => { fm.lrA = s.docs.map(d => Object.assign({ id: d.id }, d.data())); lrm(); });
              on(g.collection('famLinkReqs').where('from', '==', fmMe()).limit(60), s => { fm.lrB = s.docs.map(d => Object.assign({ id: d.id }, d.data())); lrm(); }); }
            on(g.collection('famFund').doc('summary'), s => { fm.sum = s.exists ? s.data() : {}; fmRepaint(); });
            on(g.collection('famLedger').orderBy('ts', 'desc').limit(40), s => { fm.ledger = s.docs.map(d => Object.assign({ id: d.id }, d.data())); fmRepaint(); });
            const mergeAid = () => { const m = {}; [fm.aidPub, fm.aidEld, fm.aidMine, fm.aidFor].forEach(a => (a || []).forEach(x => { m[x.id] = x; })); fm.aid = Object.values(m).sort((a, b) => (b.createdMs || 0) - (a.createdMs || 0)).slice(0, 40); fmRepaint(); };
            const rows = s => s.docs.map(d => Object.assign({ id: d.id }, d.data()));
            on(g.collection('famAid').orderBy('createdAt', 'desc').limit(30), s => { fm.aidPub = rows(s); mergeAid(); });
            // "Elders only" requests live in their own collection: elders read all of it, everyone else only their own (rules enforce this)
            if (fmIsElder()) on(g.collection('famAidElders').orderBy('createdAt', 'desc').limit(30), s => { fm.aidEld = rows(s); mergeAid(); });
            else {
                on(g.collection('famAidElders').where('requesterUid', '==', (auth.currentUser || {}).uid || '-').limit(30), s => { fm.aidMine = rows(s); mergeAid(); });
                on(g.collection('famAidElders').where('forUid', '==', (auth.currentUser || {}).uid || '-').limit(30), s => { fm.aidFor = rows(s); mergeAid(); });
            }
            on(g.collection('famCycleProps').orderBy('createdAt', 'desc').limit(5), s => { fm.props = s.docs.map(d => Object.assign({ id: d.id }, d.data())); fmRepaint(); });
            on(g.collection('famLedger').where('for', '==', fmMe()).limit(120), s => { fm.mine = s.docs.map(d => Object.assign({ id: d.id }, d.data())); fmRepaint(); });
            on(g.collection('famVouchReqs').where('for', '==', fmMe()), s => { fm.vOut = s.docs.map(d => Object.assign({ id: d.id }, d.data())); fmRepaint(); });
            on(g.collection('famVouchReqs').where('by', '==', fmMe()), s => { fm.vIn = s.docs.map(d => Object.assign({ id: d.id }, d.data())); fmRepaint(); });
            fmSubPeriod();
            fmLoadRates();
        }
        // everything given in the CURRENT period (re-subscribed when the period rolls over)
        function fmSubPeriod() {
            const key = fmCurPeriod().id;
            if (fm.periodKey === key && fm.periodUnsub) return;
            if (fm.periodUnsub) { try { fm.periodUnsub(); } catch (e) {} }
            fm.periodKey = key;
            fm.periodUnsub = groupRef().collection('famLedger').where('period', '==', key).limit(1000).onSnapshot(s => { fm.pledger = s.docs.map(d => Object.assign({ id: d.id }, d.data())).filter(x => x.type === 'in'); fmRepaint(); }, e => console.warn('[family] period listener', e && e.code));
        }
        function fmRepaint() {
            if (fm.raf) return;
            fm.raf = requestAnimationFrame(() => { fm.raf = 0; const ov = fmOv(); if (ov && ov.classList.contains('active')) fmRender(true); });
        }
        const fmGaveThisPeriod = u => fm.pledger.some(x => x.for === u);
        function fmMyStreak(u) {
            // consecutive periods (counting back from now, today's unpaid period does not break it) in which `u` was covered
            const cyc = fmCycleNow().cycle, mine = new Set(fm.mine.concat(fm.ledger, fm.pledger).filter(x => x.type === 'in' && x.for === u).map(x => x.period));
            let p = fmCurPeriod(), n = 0;
            if (!mine.has(p.id)) p = fmPrevPeriod(cyc, p);
            for (let i = 0; i < 400 && mine.has(p.id); i++) { n++; p = fmPrevPeriod(cyc, p); }
            return n;
        }

        // ---------- overlay shell, navigation, events ----------
        const FA = {};            // click actions  data-fm="name:arg:arg2"
        const FS = {};            // screens
        function fmEnsureOv() {
            let ov = fmOv(); if (ov) return ov;
            ov = document.createElement('div'); ov.id = 'fmOv'; ov.className = 'fm-ov';
            ov.innerHTML = '<div class="fm-scroll" id="fmScroll"></div><div id="fmSheet"></div>' +
                '<input type="file" id="fmFileCam" accept="image/*" capture="user" hidden><input type="file" id="fmFileGal" accept="image/*" hidden><input type="file" id="fmFileProof" accept="image/*,application/pdf" hidden>';
            (document.getElementById('page-content') || document.body).appendChild(ov);
            ov.addEventListener('click', fmClick);
            ov.addEventListener('input', fmInput);
            ov.addEventListener('change', fmChange);
            ov.addEventListener('pointerdown', fmPointer);
            return ov;
        }
        function fmOpen(screen, arg) {
            if (!groupSlug) return showToast('Open a real group first', 'fa-triangle-exclamation');
            if (!fmIsFamily() && screen !== 'setup') return showToast('This is not a Family group yet', 'fa-people-roof');
            fmStart();
            const ov = fmEnsureOv();
            fm.screen = screen; fm.arg = arg || null; fm.stack = []; fm.sheet = null;
            fm.ui.id = null; fm.ui.con = null; fm.ui.tr = fm.ui.tr || { sel: {} };
            ov.classList.add('active'); fmRender(false, true);
        }
        function fmClose() { const ov = fmOv(); if (ov) ov.classList.remove('active'); fm.sheet = null; }
        function fmGo(screen, arg) { fm.stack.push({ screen: fm.screen, arg: fm.arg }); fm.screen = screen; fm.arg = arg || null; fm.sheet = null; fmRender(false, true); }
        function fmBack() { if (fm.sheet) { fm.sheet = null; return fmRender(true); } const p = fm.stack.pop(); if (!p) return fmClose(); fm.screen = p.screen; fm.arg = p.arg; fmRender(false, true); }
        function fmRender(soft, top) {
            const ov = fmOv(); if (!ov) return;
            const sc = document.getElementById('fmScroll');
            const ae = document.activeElement;
            if (soft && ae && sc.contains(ae) && /^(INPUT|TEXTAREA)$/.test(ae.tagName)) return;   // never steal focus while typing
            const y = top ? 0 : sc.scrollTop;
            let html = '';
            try { html = (FS[fm.screen] || FS.hub)(); } catch (e) { console.error('[family] render', fm.screen, e); html = '<div class="fm-pad">Something went wrong. <span data-fm="back">Go back</span></div>'; }
            sc.innerHTML = html;
            sc.scrollTop = y;
            document.getElementById('fmSheet').innerHTML = fm.sheet ? fmSheetHtml() : '';
            fmAfterRender();
        }
        function fmAfterRender() {
            if (fm.screen === 'receipt') fmDrawQr();
            if (fm.screen === 'cycle') fmCycleTick();
            if (fm.screen === 'tree') fmDrawTreeLines();
            if (fm.screen === 'key') fmDrawKeyQr();
        }
        function fmClick(e) {
            const t = e.target.closest('[data-fm]'); if (!t) return;
            const p = t.dataset.fm.split(':'), a = p[0];
            if (FA[a]) { e.stopPropagation(); FA[a](p[1], p[2], t, e); }
        }
        function fmInput(e) {
            const t = e.target, k = t.dataset && t.dataset.fmIn; if (!k) return;
            const u = fm.ui;
            if (k === 'story') { u.aid.story = t.value.slice(0, 500); const c = document.getElementById('fmStoryCnt'); if (c) c.textContent = u.aid.story.length + ' / 500'; return; }
            if (k === 'suamt') { u.su.amt = String(t.value).replace(/\D/g, '').slice(0, 9); return; }
            if (k === 'aidamt') { u.aid.amount = Math.max(0, parseInt(String(t.value).replace(/\D/g, ''), 10) || 0); return; }
            if (k === 'suamt') { u.su.amt = String(t.value).replace(/\D/g, '').slice(0, 9); return; }
            if (k === 'chain') { u.id.chain[+t.dataset.i] = t.value; return; }
            if (k === 'extra') { u.con.extra = Math.max(0, parseInt(String(t.value).replace(/\D/g, ''), 10) || 0); fmRefreshAmountOnly(); return; }
            if (k === 'trq' || k === 'jq') {
                const o = k === 'trq' ? fmTreeUi() : fmJn(), pos = t.selectionStart; o.q = t.value; clearTimeout(fm._qt);
                fm._qt = setTimeout(() => { fmRender(false); const i = document.querySelector('[data-fm-in="' + k + '"]'); if (i) { i.focus(); try { i.setSelectionRange(pos, pos); } catch (e) {} } }, 160); return;
            }
            if (k === 'mycity') { fmSaveLater('city', t.value.trim().slice(0, 60)); return; }
            if (k === 'myborn') { const y = parseInt(t.value, 10); if (y >= 1500 && y <= new Date().getFullYear()) fmSaveLater('birthYear', y); return; }
            if (k === 'kinname') { u.ak.name = t.value.slice(0, 60); const b = document.querySelector('[data-fm="kinsave"]'); if (b) b.classList.toggle('off', u.ak.busy || u.ak.name.trim().length < 2); return; }
            if (k === 'kinborn') { u.ak.born = t.value.replace(/\D/g, '').slice(0, 4); return; }
            if (k === 'jkey') { const j = fmJn(); j.key = t.value.toUpperCase().replace(/[^A-Z0-9-]/g, ''); const b = document.querySelector('[data-fm="jnext1"]'); if (b) b.classList.toggle('off', !(j.parent || j.key.length >= 8)); return; }
            if (k === 'jfirst' || k === 'jfamily' || k === 'jfather' || k === 'jgrand') { const j = fmJn(); j[k.slice(1)] = t.value.slice(0, 40); const b = document.querySelector('[data-fm="jsend"]'); if (b) b.classList.toggle('off', !(j.photo && j.first.trim() && j.family.trim() && j.gender) || j.busy); return; }
            if (k === 'rswait') { const v = +t.value; clearTimeout(fm._rw); fm._rw = setTimeout(() => { try { t.blur(); } catch (e) {} fmSaveResp({ wait: v }); }, 500); return; }
            if (k === 'search') { u.q = t.value; const l = document.getElementById('fmPickList'); if (l) l.innerHTML = fmPickRows(); return; }
        }
        function fmChange(e) {
            const t = e.target;
            if (t.id === 'fmFileCam' || t.id === 'fmFileGal') { const f = t.files && t.files[0]; t.value = ''; if (f) { if (fm.screen === 'join') fmJoinPhoto(f); else fmUploadPhoto(f); } }
            if (t.id === 'fmFileProof') { const f = t.files && t.files[0]; t.value = ''; if (f) fmUploadProof(f); }
        }
        // swipe-to-confirm (used for Contribute and Release funds)
        function fmPointer(e) {
            const knob = e.target.closest && e.target.closest('.fm-knob'); if (!knob) return;
            const track = knob.parentElement, act = track.dataset.fmSlide; if (!act || track.classList.contains('busy')) return;
            e.preventDefault();
            const x0 = e.clientX, max = track.clientWidth - knob.clientWidth - 8;
            const mv = ev => { const dx = Math.max(0, Math.min(max, ev.clientX - x0)); knob.style.transform = 'translateX(' + dx + 'px)'; track.style.setProperty('--p', (dx / max).toFixed(3)); };
            const up = ev => {
                window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
                const dx = Math.max(0, Math.min(max, ev.clientX - x0));
                if (dx >= max * 0.82) { knob.style.transform = 'translateX(' + max + 'px)'; track.classList.add('busy'); Promise.resolve(FA[act] && FA[act]()).finally(() => { track.classList.remove('busy'); fmRender(true); }); }
                else { knob.style.transition = 'transform .2s'; knob.style.transform = ''; track.style.setProperty('--p', 0); setTimeout(() => { knob.style.transition = ''; }, 220); }
            };
            window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
        }
        // ---------- shared UI builders ----------
        const fmHd = (title, sub, right) => '<div class="fm-hd"><i class="fa-solid fa-arrow-left" data-fm="back"></i><div class="fm-hdt"><b>' + fmEsc(title) + '</b>' + (sub ? '<span>' + fmEsc(sub) + '</span>' : '') + '</div>' + (right || '') + '</div>';
        const fmLab = t => '<div class="fm-lab">' + t + '</div>';
        const fmCard = (x, cls) => '<div class="fm-card' + (cls ? ' ' + cls : '') + '">' + x + '</div>';
        const fmChip = (t, on, act, extra) => '<span class="fm-chip' + (on ? ' on' : '') + '"' + (act ? ' data-fm="' + act + '"' : '') + (extra ? ' style="' + extra + '"' : '') + '>' + t + '</span>';
        const fmBtn = (t, kind, act, icon, extra) => '<div class="fm-btn ' + kind + '"' + (act ? ' data-fm="' + act + '"' : '') + (extra ? ' style="' + extra + '"' : '') + '>' + (icon ? fmIc(icon) : '') + t + '</div>';
        const fmBtns = (a, b) => '<div class="fm-btns">' + a + b + '</div>';
        function fmSlide(label, act, icon) { return '<div class="fm-slide" data-fm-slide="' + act + '" style="--p:0"><div class="fm-knob">' + fmIc(icon || 'hand-holding-heart') + '</div><span>' + label + ' ' + fmIc('angles-right') + '</span></div>'; }
        function fmRing(sz, big, small, note, frac) {
            const r = 88, c = 2 * Math.PI * r;
            return '<div class="fm-ring" style="width:' + sz + 'px;height:' + sz + 'px"><svg width="' + sz + '" height="' + sz + '" viewBox="0 0 200 200"><circle cx="100" cy="100" r="88" fill="none" stroke="#1d1d20" stroke-width="12"/><circle cx="100" cy="100" r="88" fill="none" stroke="' + FM_GOLD + '" stroke-width="12" stroke-linecap="round" stroke-dasharray="' + (c * Math.max(0, Math.min(1, frac))).toFixed(1) + ' 1000" transform="rotate(-90 100 100)"/></svg><div class="fm-ringin">' + big + (small ? '<div class="fm-ringsm">' + small + '</div>' : '') + (note ? '<div class="fm-note">' + note + '</div>' : '') + '</div></div>';
        }
        // modal sheet
        function fmSheetHtml() {
            const s = fm.sheet; if (!s) return '';
            let body = '';
            if (s.type === 'pick') body = '<div class="fm-sh-h"><b>' + fmEsc(s.title) + '</b>' + (s.multi ? '<span class="fm-donebtn" data-fm="pickdone">Done</span>' : '<i class="fa-solid fa-xmark" data-fm="sheetx"></i>') + '</div><div class="fm-search"><i class="fa-solid fa-magnifying-glass"></i><input data-fm-in="search" placeholder="Search" value="' + fmEsc(fm.ui.q || '') + '"></div><div id="fmPickList" class="fm-pick">' + fmPickRows() + '</div>';
            else if (s.type === 'vouch') body = fmVouchSheet(s);
            else if (s.type === 'cash') body = fmCashSheet();
            else if (s.type === 'chain') body = fmChainSheet(s);
            else if (s.type === 'addkin') body = fmAddKinSheet();
            else if (s.type === 'link') body = fmLinkSheet(s);
            else if (s.type === 'joinreq') body = fmJoinReqSheet();
            else if (s.type === 'confirm') body = '<div class="fm-sh-h"><b>' + fmEsc(s.title) + '</b><i class="fa-solid fa-xmark" data-fm="sheetx"></i></div><div class="fm-pad"><div class="fm-note" style="font-size:14px;line-height:1.5;margin-bottom:16px">' + s.text + '</div>' + fmBtns(fmBtn('Cancel', 'sec', 'sheetx'), fmBtn(fmEsc(s.ok), 'pri', s.act)) + '</div>';
            return '<div class="fm-scrim" data-fm="sheetx"></div><div class="fm-sheet">' + body + '</div>';
        }
        function fmPickRows() {
            const s = fm.sheet; if (!s || s.type !== 'pick') return '';
            const q = (fm.ui.q || '').toLowerCase();
            let list = s.items.slice(); fmWarm(list);
            list = list.filter(u => !q || (fmName(u) + ' ' + u).toLowerCase().includes(q));
            if (!list.length) return '<div class="fm-note" style="padding:24px;text-align:center">No one found</div>';
            return list.slice(0, 80).map(u => {
                const f = fmFam(u), on = (s.multi && (s.picked || []).includes(u)) || (!s.multi && s.current === u);
                return '<div class="fm-prow" data-fm="pick:' + fmEsc(u) + '">' + fmAv(u, 42) + '<div class="fm-n"><b>' + fmEsc(fmName(u)) + '</b><span>' + fmEsc((f.badge ? fmBadgeLabel(f.badge) + ' · ' : '') + '@' + u) + '</span></div>' + (on ? '<span class="fm-tick">' + fmIc('check') + '</span>' : '') + '</div>';
            }).join('');
        }
        function fmOpenPick(title, items, current, onPick, multi, picked) { fm.ui.q = ''; fm.sheet = { type: 'pick', title, items, current, onPick, multi: !!multi, picked: picked || [] }; fmRender(true); }
        FA.pick = u => { const s = fm.sheet; if (!s) return; if (s.multi) { const i = s.picked.indexOf(u); if (i >= 0) s.picked.splice(i, 1); else s.picked.push(u); fmRender(true); return; } const cb = s.onPick; fm.sheet = null; fmRender(true); if (cb) cb(u); };
        FA.pickdone = () => { const s = fm.sheet; if (!s) return; const cb = s.onPick, v = (s.picked || []).slice(); fm.sheet = null; fmRender(true); if (cb) cb(v); };
        FA.sheetx = () => { fm.sheet = null; fmRender(true); };
        FA.back = () => fmBack();
        FA.close = () => fmClose();
        FA.go = (s, a) => fmGo(s, a || null);

        // ---------- uploads ----------
        async function fmUploadFile(file) {
            const authUser = await nxGrpAuthPromise;
            if (!authUser) throw new Error('You need to be signed in');
            const idToken = await authUser.getIdToken();
            const fd = new FormData(); fd.append('file', file); fd.append('type', 'posts'); fd.append('username', currentUsername);
            const res = await fetch(MEDIA_UPLOAD_ENDPOINT, { method: 'POST', headers: { Authorization: 'Bearer ' + idToken }, body: fd });
            const txt = await res.text(); let data; try { data = JSON.parse(txt); } catch (e) { throw new Error('Server returned HTML (status ' + res.status + ')'); }
            if (!res.ok || !data.success) throw new Error(data.error || 'Upload failed');
            const url = data.url || data.mediaUrl || data.secure_url; if (!url) throw new Error('No URL in server response');
            return url;
        }
        async function fmUploadPhoto(file) {
            if (!/^image\//.test(file.type)) return showToast('Please choose a photo', 'fa-triangle-exclamation');
            fm.ui.id = fm.ui.id || fmIdDraft(); fm.ui.id.busy = true; fmRender(true);
            try { const url = await fmUploadFile(file); await fmSaveFam({ photo: url }); }
            catch (e) { showToast('Upload failed: ' + e.message, 'fa-triangle-exclamation'); }
            fm.ui.id.busy = false; fmRender(true);
        }
        async function fmUploadProof(file) {
            const a = fm.ui.aid; if (!a) return;
            a.busy = true; fmRender(true);
            try {
                const url = await fmUploadFile(file);
                const item = { name: file.name.slice(0, 40), url, kind: /pdf/i.test(file.type) ? 'pdf' : 'image' };
                if (a.id) { await fmApi('aid/proof', { id: a.id, item }); }
                else a.proof.push(item);
            } catch (e) { showToast('Upload failed: ' + e.message, 'fa-triangle-exclamation'); }
            a.busy = false; fmRender(true);
        }
        async function fmSaveFam(patch) {
            const cur = Object.assign({}, fmFam(fmMe()), patch);
            fm.mem[fmMe()] = Object.assign({}, fm.mem[fmMe()] || {}, { fam: cur });   // optimistic
            fm.gver++;
            await groupRef().collection('members').doc(fmMe()).set({ fam: patch }, { merge: true });
        }
        // every write that moves money, votes or trust goes through the server (Firestore rules keep fam* read-only)
        async function fmApi(path, body) {
            const au = await nxGrpAuthPromise; if (!au) throw new Error('You need to be signed in');
            const tok = await au.getIdToken();
            const res = await fetch(MEDIA_UPLOAD_ENDPOINT.replace('/upload', '/fam/' + path), { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify(Object.assign({ slug: groupSlug }, body || {})) });
            let j = {}; try { j = await res.json(); } catch (e) {}
            if (!res.ok || !j.success) { const e = new Error(j.error || 'Request failed (' + res.status + ')'); e.status = res.status; throw e; }
            return j;
        }

        // ====================================================================
        //  HUB  (Family fund · "The Spine")
        // ====================================================================
        const fmNode = (n, body, last) => '<div class="fm-node"><div class="fm-rail"><div class="fm-num">' + n + '</div>' + (last ? '' : '<div class="fm-line"></div>') + '</div><div class="fm-nbody">' + body + '</div></div>';
        function fmRiver() {
            const cyc = fmCycleNow().cycle; let p = fmCurPeriod(); const pts = [];
            for (let i = 0; i < 12; i++) { pts.unshift(Number((fm.sum || {})['col_' + p.id]) || 0); p = fmPrevPeriod(cyc, p); }
            const mx = Math.max.apply(null, pts.concat([1])), W = 300, H = 90, step = W / 11;
            const xy = pts.map((v, i) => [i * step, H - 8 - (v / mx) * (H - 22)]);
            let d = 'M' + xy[0][0] + ',' + xy[0][1];
            for (let i = 1; i < xy.length; i++) { const cx = (xy[i - 1][0] + xy[i][0]) / 2; d += ' C' + cx + ',' + xy[i - 1][1] + ' ' + cx + ',' + xy[i][1] + ' ' + xy[i][0] + ',' + xy[i][1]; }
            return '<svg class="fm-river" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none"><defs><linearGradient id="fmRg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + FM_GOLD + '" stop-opacity=".45"/><stop offset="1" stop-color="' + FM_GOLD + '" stop-opacity="0"/></linearGradient></defs><path d="' + d + ' L' + W + ',' + H + ' L0,' + H + ' Z" fill="url(#fmRg)"/><path d="' + d + '" fill="none" stroke="' + FM_GOLD + '" stroke-width="2.4" stroke-linecap="round"/></svg>';
        }
        function fmAidEff(a) {   // effective state of an aid request (silent elders are skipped after 7 days)
            const E = a.elders || fmElders(), votes = a.votes || {}, age = (Date.now() - (a.createdMs || Date.now())) / 86400000;
            const skipped = E.filter(e => !votes[e] && age >= FM_SILENT_DAYS);
            const active = E.filter(e => !skipped.includes(e));
            const rejected = E.some(e => votes[e] && votes[e].v === 'reject');
            const yes = active.filter(e => votes[e] && votes[e].v === 'approve').length;
            let state = a.status || 'open';
            if (state === 'open') { if (rejected) state = 'rejected'; else if (active.length && yes === active.length) state = 'approved'; }
            return { state, E, skipped, active, yes, rejected, daysLeft: Math.max(0, Math.ceil(FM_SILENT_DAYS - age)) };
        }
        function fmPending() {
            const me = fmMe(), out = [];
            if (fmIsElder()) {
                fm.aid.filter(a => (a.status || 'open') === 'open' && !(a.votes || {})[me] && fmAidEff(a).state === 'open').forEach(a => out.push({ t: 'aid', id: a.id, text: fmName(a.for) + ' needs ' + fmShortMoney(a.amount) + ' for ' + String(a.category || 'aid').toLowerCase() }));
                fm.props.filter(p => p.status === 'open' && !(p.votes || {})[me]).forEach(p => out.push({ t: 'prop', id: p.id, text: 'Cycle change to ' + FM_CYCLES[p.cycle] + ' · ' + fmMoney(p.amount) }));
            }
            if (fmIsTreasurer()) fm.aid.filter(a => fmAidEff(a).state === 'approved' && (a.status || 'open') !== 'disbursed').forEach(a => out.push({ t: 'release', id: a.id, text: fmMoney(a.amount) + ' ready to release to ' + fmName(a.for) }));
            fm.vIn.filter(r => r.status === 'pending').forEach(r => out.push({ t: 'vouch', id: r.id, text: fmName(r.for) + ' asks you to vouch for them' }));
            return out;
        }
        FS.hub = function () {
            const me = fmMe(), cyc = fmCycleNow(), per = fmCurPeriod(), sum = fm.sum || {};
            const gave = Number(sum['cnt_' + per.id]) || 0, col = Number(sum['col_' + per.id]) || 0, total = Math.max(groupData.memberCount || 0, gave, 1);
            const pct = Math.min(100, Math.round(gave / total * 100)), goal = cyc.amount * total;
            const mine = fmGaveThisPeriod(me), streak = fmMyStreak(me), f = fmFam(me);
            fmWarm([me].concat(fmElders(), [fmTreasurer()]));
            let top = '';
            if (!f.photo || !(f.chain && f.chain.length > 1) || !f.badge) top += '<div class="fm-banner" data-fm="go:identity">' + fmIc('id-card') + '<div class="fm-n"><b>Finish your family identity</b><span>A real photo, your name chain and your badge</span></div>' + fmIc('chevron-right') + '</div>';
            fmPending().slice(0, 4).forEach(p => { top += '<div class="fm-banner gold" data-fm="pend:' + p.t + ':' + fmEsc(p.id) + '">' + fmIc(p.t === 'vouch' ? 'user-check' : p.t === 'release' ? 'paper-plane' : 'bell') + '<div class="fm-n"><b>' + fmEsc(p.text) + '</b><span>' + (p.t === 'vouch' ? 'Tap to review' : p.t === 'release' ? 'Treasurer action' : 'Needs your decision') + '</span></div>' + fmIc('chevron-right') + '</div>'; });
            const pend = fmCyclePending();
            // 1 · balance
            const n1 = fmNode(1, fmLab('Fund balance') + '<div class="fm-big">' + fmMoney(sum.balance || 0) + '</div><div class="fm-statrow"><div><span>Given as aid</span><b>' + fmMoney(sum.aidOut || 0) + '</b></div><div><span>This ' + FM_UNIT[cyc.cycle].replace(/s$/, '') + '</span><b>' + fmShortMoney(col) + '</b></div></div>' + fmRiver());
            // 2 · period
            const n2 = fmNode(2, fmLab('THIS ' + FM_UNIT[cyc.cycle].replace(/s$/, '').toUpperCase()) + '<div class="fm-row2"><div><b class="fm-b20">' + gave.toLocaleString('en-US') + '</b> <span class="fm-note">of ' + total.toLocaleString('en-US') + ' gave</span></div><b class="fm-gold">' + pct + '%</b></div><div class="fm-bar"><i style="width:' + pct + '%"></i></div><div class="fm-note" style="margin-top:8px">' + fmShortMoney(col) + ' of ' + fmShortMoney(goal) + ' collected · closes ' + fmDayLabel(per.end) + '</div>');
            // 3 · streak
            let dots = ''; { const mineSet = new Set(fm.mine.concat(fm.pledger).filter(x => x.type === 'in' && x.for === me).map(x => x.period)); let p = per; const arr = []; for (let i = 0; i < 12; i++) { arr.unshift(mineSet.has(p.id)); p = fmPrevPeriod(cyc.cycle, p); } dots = arr.map(x => '<i class="' + (x ? 'on' : '') + '"></i>').join(''); }
            const n3 = fmNode(3, fmLab('Your streak') + '<div class="fm-streak">' + fmIc('fire') + '<b>' + streak + '</b><span>' + fmUnitN(cyc.cycle, streak) + ' in a row</span></div><div class="fm-dots">' + dots + '</div>');
            // 4 · aid
            const aids = fm.aid.filter(a => a.audience !== 'elders' || fmIsElder() || a.requester === me || a.for === me).slice(0, 4);
            const n4 = fmNode(4, fmLab('Aid requests') + (aids.length ? aids.map(a => { const e = fmAidEff(a); fmWarm([a.for]); return '<div class="fm-prow" data-fm="aid:' + fmEsc(a.id) + '">' + fmAv(a.for, 42) + '<div class="fm-n"><b>' + fmEsc(fmName(a.for)) + '</b><span>' + fmEsc(a.category || 'Aid') + ' · ' + fmMoney(a.amount) + '</span></div>' + fmAidChip(a.status === 'disbursed' ? 'disbursed' : e.state) + '</div>'; }).join('') : '<div class="fm-note">No requests right now.</div>') + '<div style="height:12px"></div>' + fmBtn('Ask for help', 'sec', 'aidnew', 'hand-holding-medical'));
            // 5 · latest
            const lat = fm.ledger.slice(0, 5);
            const n5 = fmNode(5, fmLab('Latest') + (lat.length ? lat.map(x => { fmWarm([x.by, x.for]); return '<div class="fm-prow" data-fm="receipt:' + fmEsc(x.id) + '"><div class="fm-mv ' + (x.type === 'in' ? 'in' : 'out') + '">' + fmIc(x.type === 'in' ? 'arrow-down' : 'arrow-up') + '</div><div class="fm-n"><b>' + fmEsc(fmName(x.by === x.for || x.type === 'out' ? x.for : x.by)) + '</b><span>' + fmEsc(x.type === 'out' ? (x.category || 'Aid') + ' aid' : (x.by !== x.for ? 'On behalf of ' + fmName(x.for) : x.source === 'cash' ? 'Cash gift' : 'Contribution')) + '</span></div><b class="' + (x.type === 'in' ? 'fm-grn' : '') + '">' + (x.type === 'in' ? '+' : '−') + fmMoney(x.amount) + '</b></div>'; }).join('') : '<div class="fm-note">Nothing yet.</div>'));
            // 6 · people & rules
            const staff = fmIsElder() || fmIsTreasurer() || fmIsOwner();
            const ppl = '<div class="fm-ppl">' + fmElders().concat([fmTreasurer()]).filter(Boolean).map(u => '<div>' + fmAv(u, 44) + '<b>' + fmEsc(fmName(u).split(' ')[0]) + '</b><span>' + (u === fmTreasurer() ? 'Treasurer' : 'Elder') + '</span></div>').join('') + '</div>';
            const n6 = fmNode(6, fmLab('Elders and treasurer') + (ppl || '<div class="fm-note">Not set yet.</div>') + '<div class="fm-listrow" data-fm="go:cycle">' + fmIc('rotate') + '<div class="fm-n"><b>Contribution cycle</b><span>' + FM_CYCLES[cyc.cycle] + ' · ' + fmMoney(cyc.amount) + (pend ? ' · changing ' + fmShortDate(pend.effectiveKey) : '') + ' · only elders can change it</span></div>' + fmIc('chevron-right') + '</div>'
                + (fmIsTreasurer() || fmIsElder() ? '<div class="fm-listrow" data-fm="go:treasurer">' + fmIc('vault') + '<div class="fm-n"><b>Treasurer panel</b><span>Collect, remind, release aid</span></div>' + fmIc('chevron-right') + '</div>' : '')
                + '<div class="fm-listrow" data-fm="go:identity">' + fmIc('id-card') + '<div class="fm-n"><b>My family identity</b><span>' + (fmVerified(me) ? 'Verified family member' : 'Photo, name, badge and vouches') + '</span></div>' + fmIc('chevron-right') + '</div>'
                + (fmIsOwner() ? '<div class="fm-listrow" data-fm="go:setup">' + fmIc('sliders') + '<div class="fm-n"><b>Family setup</b><span>Elders and treasurer</span></div>' + fmIc('chevron-right') + '</div>' : ''));
            // 7 · contribute (only members who have not given this period get the swipe)
            const n7 = fmNode(7, mine ? '<div class="fm-done">' + fmIc('circle-check') + '<div class="fm-n"><b>You are covered until ' + fmShortDate(per.next) + '</b><span>Thank you for giving this ' + FM_UNIT[cyc.cycle].replace(/s$/, '') + '</span></div></div>' + '<div style="height:10px"></div>' + fmBtn('Give for a relative', 'sec', 'contribute:rel', 'user-group') : fmSlide('Swipe to contribute', 'openContribute'), 1);
            return fmHd('Family fund', groupData.name) + top + n1 + n2 + n3 + n4 + n5 + n6 + n7 + '<div style="height:28px"></div>';
        };
        function fmAidChip(state) {
            const m = { open: ['hourglass-half', 'Open', ''], approved: ['check', 'Approved', 'ok'], rejected: ['xmark', 'Declined', 'bad'], disbursed: ['circle-check', 'Paid', 'ok'], withdrawn: ['ban', 'Withdrawn', ''] }[state] || ['hourglass-half', 'Open', ''];
            return '<span class="fm-st ' + m[2] + '">' + fmIc(m[0]) + ' ' + m[1] + '</span>';
        }
        FA.openContribute = () => { fm.ui.con = null; fmGo('contribute'); };
        FA.contribute = m => { fm.ui.con = null; fmGo('contribute'); if (m === 'rel') { fm.ui.con = fmConDraft(); fm.ui.con.mode = 'rel'; fmRender(true); } };
        FA.pend = (t, id) => { if (t === 'aid' || t === 'release') return fmGo('aid', id); if (t === 'prop') return fmGo('cycle'); if (t === 'vouch') { fm.sheet = { type: 'vouch', id }; fmRender(true); } };
        FA.receipt = id => fmGo('receipt', id);
        FA.aid = id => fmGo('aid', id);
        FA.aidnew = () => { fm.ui.aid = null; fmGo('aid', null); };

        // ====================================================================
        //  IDENTITY LAYER  (step bar · photo + badge orbit · name chain · vouches · seal)
        // ====================================================================
        function fmIdDraft() { const f = fmFam(fmMe()); return { busy: false, edit: false, chain: (f.chain && f.chain.length ? f.chain.slice() : ['', '', '', '']) }; }
        FS.identity = function () {
            const me = fmMe(), f = fmFam(me); fm.ui.id = fm.ui.id || fmIdDraft(); const d = fm.ui.id; fmWarm([me]);
            const nOk = fm.vOut.filter(r => r.status === 'vouched').length;
            const done = [!!f.photo, !!(f.badge && f.chain && f.chain.length > 1), nOk >= 2 || fmVerified(me), fmVerified(me)];
            const cur = done.indexOf(false);
            const steps = ['camera', 'pen', 'user-check', 'shield-halved'].map((ic, i) => '<div class="fm-stp ' + (done[i] ? 'done' : i === cur ? 'cur' : '') + '">' + fmIc(ic) + '</div>' + (i < 3 ? '<div class="fm-stl ' + (done[i] ? 'done' : '') + '"></div>' : '')).join('');
            const R = 41, orbit = FM_BADGES.map((k, i) => { const a = i / FM_BADGES.length * 2 * Math.PI - Math.PI / 2; return '<span class="fm-chip fm-orb' + (f.badge === k ? ' on' : '') + '" data-fm="badge:' + k + '" style="left:' + (50 + 40 * Math.cos(a)).toFixed(1) + '%;top:' + (50 + R * Math.sin(a)).toFixed(1) + '%">' + FM_BADGE_EN[k] + '</span>'; }).join('');
            const photoCard = fmCard(fmLab('1 · Real photo · 2 · Who are you to them?') + '<div class="fm-orbit">' + orbit + '<div class="fm-orbc">' + fmAv(me, 84) + (d.busy ? '<div class="fm-spin">' + fmIc('spinner fa-spin') + '</div>' : '') + '<div class="fm-cam" data-fm="gallery">' + fmIc('camera') + '</div></div></div><div class="fm-note" style="text-align:center;margin-bottom:12px">' + fmIc('language') + ' Shown in each viewer\'s language</div><div class="fm-2col">' + fmBtn('Take photo', 'pri', 'camera', 'camera') + fmBtn('Gallery', 'sec', 'gallery', 'image') + '</div><div class="fm-note" style="text-align:center;margin-top:10px">' + fmIc('face-smile') + ' Clear face, good light. Relatives will see it.</div>');
            let nameBody;
            if (d.edit) {
                const labels = ['Your name', 'Family name', "Father's name", "Grandfather's name"];
                nameBody = d.chain.map((v, i) => '<input class="fm-in" data-fm-in="chain" data-i="' + i + '" placeholder="' + (labels[i] || 'Ancestor ' + (i + 1)) + '" value="' + fmEsc(v) + '">').join('') + '<div class="fm-2col" style="margin-top:10px">' + fmBtn('Add ancestor', 'sec', 'chainadd', 'plus') + fmBtn('Save', 'pri', 'chainsave', 'check') + '</div>';
            } else {
                const ch = fmFullChain(me);
                nameBody = '<div class="fm-chainrow" data-fm="chainedit"><div class="fm-chain">' + (ch.length ? ch.map((n, i) => '<span class="' + (i ? 'mut' : '') + '">' + fmEsc(n) + '</span>' + (i < ch.length - 1 ? fmIc('angle-right') : '')).join('') : '<span class="mut">Add your name chain</span>') + '</div>' + fmIc('pen', 'color:' + FM_GOLD) + '</div>';
            }
            const nameCard = fmCard(fmLab('3 · Full name') + nameBody);
            const asked = new Set(fm.vOut.map(r => r.by));
            const rows = fm.vOut.map(r => { fmWarm([r.by]); return '<div class="fm-prow">' + fmAv(r.by, 42) + '<div class="fm-n"><b>' + fmEsc(fmName(r.by)) + '</b><span>' + fmEsc(fmFam(r.by).badge ? fmBadgeLabel(fmFam(r.by).badge) + ' · ' : '') + (r.status === 'vouched' ? 'vouched' : r.status === 'declined' ? 'declined' : 'asked') + '</span></div>' + (r.status === 'vouched' ? '<span class="fm-st ok">' + fmIc('check') + ' Vouched</span>' : r.status === 'declined' ? '<span class="fm-st bad">Declined</span>' : '<span class="fm-st">' + fmIc('clock') + ' Pending</span>') + '</div>'; }).join('');
            const vouchCard = fmCard(fmLab('4 · Vouched by 2 relatives') + (rows || '<div class="fm-note" style="margin-bottom:8px">Ask two relatives who know you to vouch for you.</div>') + '<div class="fm-note">' + fmIc('users') + ' ' + nOk + ' of 2 vouches received</div>' + (nOk < 2 ? '<div style="height:12px"></div>' + fmBtn('Ask a relative', 'sec', 'askvouch', 'user-plus') : ''));
            const sealCard = fmCard('<div class="fm-sealbox' + (fmVerified(me) ? ' on' : '') + '"><div class="fm-seal">' + fmIc('shield-halved') + '</div><b>Verified family member</b><span>' + (fmVerified(me) ? 'Relatives can trust this profile' : 'Unlocks once both relatives vouch') + '</span></div>');
            const ready = !!(f.photo && f.badge && f.chain && f.chain.length > 1);
            return fmHd('Your identity', groupData.name) + '<div class="fm-steps">' + steps + '</div>' + photoCard + nameCard + vouchCard + sealCard + '<div class="fm-btns" style="padding-bottom:24px">' + '<div class="fm-btn pri' + (ready ? '' : ' off') + '" data-fm="idfinish">Finish ' + fmIc('arrow-right') + '</div></div>';
        };
        FA.camera = () => { const i = document.getElementById('fmFileCam'); if (i) i.click(); };
        FA.gallery = () => { const i = document.getElementById('fmFileGal'); if (i) i.click(); };
        FA.badge = async k => { try { await fmSaveFam({ badge: k }); } catch (e) { showToast('Could not save', 'fa-triangle-exclamation'); } fmRender(true); };
        FA.chainedit = () => { fm.ui.id = fm.ui.id || fmIdDraft(); fm.ui.id.chain = fmFullChain(fmMe()).length ? fmFullChain(fmMe()).slice() : ['', '', '', '']; fm.ui.id.edit = true; fmRender(true); };
        FA.chainadd = () => { const c = fm.ui.id.chain; if (c.length < 8) c.push(''); fmRender(); };
        FA.chainsave = async () => {
            const c = fm.ui.id.chain.map(x => String(x || '').trim()).filter(Boolean).slice(0, 8);
            if (c.length < 2) return showToast('Add at least your name and your family name', 'fa-triangle-exclamation');
            try { await fmSaveFam({ chain: c }); fm.ui.id.edit = false; } catch (e) { showToast('Could not save', 'fa-triangle-exclamation'); }
            fmRender(true);
        };
        FA.idfinish = async () => {
            const f = fmFam(fmMe());
            if (!f.photo) return showToast('A real photo is required', 'fa-camera');
            if (!(f.chain && f.chain.length > 1)) return showToast('Add your name chain', 'fa-pen');
            if (!f.badge) return showToast('Choose who you are to them', 'fa-tag');
            try { await fmSaveFam({ done: true }); } catch (e) {}
            showToast('Identity saved', 'fa-id-card'); fmBack();
        };
        FA.askvouch = () => {
            const asked = new Set(fm.vOut.map(r => r.by));
            const items = fmRelatives().filter(u => !asked.has(u));
            fmOpenPick('Ask a relative to vouch', items, null, async u => {
                try { await fmApi('vouch/ask', { by: u }); showToast('Request sent', 'fa-user-check'); }
                catch (e) { showToast(e.message || 'Could not send the request', 'fa-triangle-exclamation'); }
            });
        };
        function fmVouchSheet(s) {
            const r = fm.vIn.find(x => x.id === s.id); if (!r) return '<div class="fm-pad fm-note">This request is no longer open.</div>';
            const u = r.for, f = fmFam(u); fmWarm([u]);
            return '<div class="fm-sh-h"><b>Vouch for a relative</b><i class="fa-solid fa-xmark" data-fm="sheetx"></i></div><div class="fm-pad" style="text-align:center">' + '<div style="display:flex;justify-content:center">' + fmAv(u, 92) + '</div><div style="font-size:19px;font-weight:800;margin-top:10px">' + fmEsc(fmName(u)) + '</div>' + (fmFullChain(u).length ? '<div class="fm-note">' + fmEsc(fmFullChain(u).join(' › ')) + '</div>' : '') + (f.badge ? '<div style="margin:10px 0">' + fmChip(fmEsc(fmBadgeLabel(f.badge)), 1) + '</div>' : '') + '<div class="fm-note" style="line-height:1.5;margin:8px 0 16px">Only vouch if you know this person and they are who they say they are.</div>' + fmBtns(fmBtn('Decline', 'sec', 'vouchdo:' + fmEsc(r.id) + ':no'), fmBtn('Vouch', 'pri', 'vouchdo:' + fmEsc(r.id) + ':yes', 'check')) + '</div>';
        }
        FA.vouchdo = async (id, yes) => {
            try { await fmApi('vouch/answer', { id, yes: yes === 'yes' }); showToast(yes === 'yes' ? 'Thank you for vouching' : 'Declined', yes === 'yes' ? 'fa-user-check' : 'fa-ban'); }
            catch (e) { showToast(e.message || 'Could not save', 'fa-triangle-exclamation'); }
            fm.sheet = null; fmRender(true);
        };

        // ====================================================================
        //  CONTRIBUTE  (accordion + numbered spine · For me | For a relative · route arc · swipe)
        // ====================================================================
        function fmConDraft() { return { open: { period: false, amount: false, rel: true, pay: true, streak: false }, mode: 'me', rel: null, cur: 'USD', method: 'card', extra: 0 }; }
        const FM_METHODS = [['credit-card', 'card', 'Card', 'Debit or credit card'], ['building-columns', 'bank', 'Bank transfer', 'Instant, any bank'], ['mobile-screen', 'mobile', 'Mobile money', 'MTN · Airtel · M-Pesa'], ['wallet', 'wallet', 'Family wallet', 'Top up anytime']];
        function fmPeriodLabel(p, cycle) {
            if (cycle === 'daily') return fmDayLabel(p.start);
            if (cycle === 'monthly') return fmKeyToDate(p.start).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
            return fmShortDate(p.start) + ' – ' + fmShortDate(p.end);
        }
        function fmAcc(n, key, icon, title, sub, body, last) {
            const u = fm.ui.con, open = !!u.open[key];
            return fmNode(n, '<div class="fm-acc"><div class="fm-acch" data-fm="tog:' + key + '"><div class="fm-ico">' + fmIc(icon) + '</div><div class="fm-n"><b>' + title + '</b><span>' + sub + '</span></div>' + fmIc(open ? 'chevron-up' : 'chevron-down') + '</div>' + (open ? '<div class="fm-accb">' + body + '</div>' : '') + '</div>', last);
        }
        FS.contribute = function () {
            const u = fm.ui.con = fm.ui.con || fmConDraft(), me = fmMe(), cyc = fmCycleNow(), per = fmCurPeriod();
            const target = u.mode === 'rel' ? u.rel : me, total = cyc.amount + (u.extra || 0), pay = fmConvert(total, u.cur);
            fmWarm([me, u.rel]); fmLoadRates();
            const gave = target ? fmGaveThisPeriod(target) : false;
            const periodBody = '<div class="fm-kv"><span>Cycle</span><b>' + FM_CYCLES[cyc.cycle] + '</b></div><div class="fm-kv"><span>Period</span><b>' + fmPeriodLabel(per, cyc.cycle) + '</b></div><div class="fm-kv"><span>Covers you until</span><b>' + fmDayLabel(per.next) + '</b></div>';
            const amtBody = '<div class="fm-kv"><span>Set by the elders</span><b>' + fmMoney(cyc.amount) + '</b></div>' + fmLab('Add something extra') + '<div class="fm-chips">' + [0, 5, 10, 50].map(x => fmChip(x ? '+' + fmMoney(x) : 'No extra', u.extra === x, 'conextra:' + x)).join('') + '</div><input class="fm-in" data-fm-in="extra" inputmode="numeric" placeholder="Other extra amount ($)" value="' + (u.extra && ![5, 10, 50].includes(u.extra) ? u.extra : '') + '">';
            const seg = '<div class="fm-seg"><div class="' + (u.mode === 'me' ? 'on' : '') + '" data-fm="conmode:me">For me</div><div class="' + (u.mode === 'rel' ? 'on' : '') + '" data-fm="conmode:rel">For a relative</div></div>';
            const curs = '<div class="fm-chips nowrap">' + Object.keys(FM_CUR).map(c => fmChip(FM_CUR[c].name, u.cur === c, 'concur:' + c, 'height:34px;padding:0 11px')).join('') + '</div>';
            let relBody = seg + '<div style="height:12px"></div>';
            if (u.mode === 'rel') relBody += '<div class="fm-listrow" data-fm="conpick">' + (u.rel ? fmAv(u.rel, 46) : '<div class="fm-ico">' + fmIc('user-plus') + '</div>') + '<div class="fm-n"><b>' + (u.rel ? fmEsc(fmName(u.rel)) : 'Choose a relative') + '</b><span>' + (u.rel ? fmEsc((fmFam(u.rel).badge ? fmBadgeLabel(fmFam(u.rel).badge) : '') + (gave ? ' · already covered' : '')) : 'Who are you giving for?') + '</span></div>' + fmIc('chevron-down') + '</div>';
            relBody += '<div style="height:12px"></div>' + curs;
            const payTxt = u.cur === 'USD' ? fmMoney(total) : fmMoneyDec(pay, u.cur);
            relBody += '<div class="fm-route">' + (u.mode === 'rel' ? '<div class="fm-routeav"><div>' + fmAv(me, 46) + '<span>You</span></div><svg viewBox="0 0 120 40" preserveAspectRatio="none"><path d="M2 36 Q60 -14 118 36" fill="none" stroke="' + FM_GOLD + '" stroke-width="2" stroke-dasharray="4 6"/><circle cx="60" cy="11" r="4" fill="' + FM_GOLD + '"/></svg><div>' + (u.rel ? fmAv(u.rel, 46) : '<span class="fm-av" style="--s:46px"><b>?</b></span>') + '<span>' + fmEsc(u.rel ? fmName(u.rel).split(' ')[0] : 'Relative') + '</span></div></div>' : '') + '<div class="fm-big" id="fmConAmt" style="font-size:34px">' + fmMoney(total) + '</div><div class="fm-note" id="fmConPay">' + (u.cur === 'USD' ? FM_CYCLES[cyc.cycle] + ' contribution' : 'you pay ' + payTxt + ' · ' + fmRateText(u.cur)) + '</div></div>';
            const relSub = u.mode === 'rel' ? (u.rel ? fmEsc(fmName(u.rel)) : 'Choose who you give for') : 'Giving for yourself';
            const payBody = FM_METHODS.map(m => '<div class="fm-prow" data-fm="conmethod:' + m[1] + '"><div class="fm-ico">' + fmIc(m[0]) + '</div><div class="fm-n"><b>' + m[2] + '</b><span>' + m[3] + '</span></div><i class="fm-radio' + (u.method === m[1] ? ' on' : '') + '"></i></div>').join('');
            const streak = fmMyStreak(me);
            const strBody = '<div class="fm-streak">' + fmIc('fire') + '<b>' + streak + '</b><span>' + fmUnitN(cyc.cycle, streak) + ' in a row</span></div><div class="fm-note" style="margin-top:6px">' + (fmGaveThisPeriod(me) ? 'Kept for this ' + FM_UNIT[cyc.cycle].replace(/s$/, '') + '.' : 'Give this ' + FM_UNIT[cyc.cycle].replace(/s$/, '') + ' to keep it going.') + '</div>';
            let action;
            if (u.mode === 'rel' && !u.rel) action = '<div class="fm-note" style="text-align:center;padding:6px 0 16px">Choose a relative to give for.</div>';
            else if (gave) action = '<div class="fm-done">' + fmIc('circle-check') + '<div class="fm-n"><b>' + (target === me ? 'You are covered until ' + fmShortDate(per.next) : fmEsc(fmName(target)) + ' is covered until ' + fmShortDate(per.next)) + '</b><span>Already given this ' + FM_UNIT[cyc.cycle].replace(/s$/, '') + '</span></div></div>';
            else action = fmSlide('Swipe to contribute', 'doContribute');
            return fmHd('Contribute', groupData.name) +
                fmAcc(1, 'period', 'calendar-day', 'This period', FM_CYCLES[cyc.cycle] + ' · due ' + fmDayLabel(per.next), periodBody) +
                fmAcc(2, 'amount', 'coins', 'Amount', fmMoney(total) + (u.extra ? ' · ' + fmMoney(u.extra) + ' extra' : ' · no extra'), amtBody) +
                fmAcc(3, 'rel', 'user-group', 'Give for someone else', relSub, relBody) +
                fmAcc(4, 'pay', 'credit-card', 'Payment method', (FM_METHODS.find(m => m[1] === u.method) || FM_METHODS[0])[2], payBody) +
                fmAcc(5, 'streak', 'fire', 'Your streak', streak + ' ' + fmUnitN(cyc.cycle, streak) + ' in a row', strBody, 1) +
                '<div class="fm-note" style="text-align:center;margin:14px 0 10px">' + fmIc('lock') + ' Only the elders can change the cycle.</div>' + action + '<div style="height:24px"></div>';
        };
        function fmRefreshAmountOnly() {
            const u = fm.ui.con, cyc = fmCycleNow(), total = cyc.amount + (u.extra || 0);
            const a = document.getElementById('fmConAmt'); if (a) a.textContent = fmMoney(total);
            const p = document.getElementById('fmConPay'); if (p && u.cur !== 'USD') p.textContent = 'you pay ' + fmMoneyDec(fmConvert(total, u.cur), u.cur) + ' · ' + fmRateText(u.cur);
        }
        FA.tog = k => { const u = fm.ui.con; u.open[k] = !u.open[k]; fmRender(true); };
        FA.conmode = m => { fm.ui.con.mode = m; fmRender(true); };
        FA.concur = c => { fm.ui.con.cur = c; fmRender(true); };
        FA.conmethod = m => { fm.ui.con.method = m; fmRender(true); };
        FA.conextra = n => { fm.ui.con.extra = +n; fmRender(true); };
        FA.conpick = () => fmOpenPick('Give for a relative', fmRelatives(), fm.ui.con.rel, u => { fm.ui.con.rel = u; fmRender(true); });
        // Payment gateway hook — Paystack / Flutterwave / wallet will plug in here. Until then a contribution is recorded as "recorded".
        async function fmPayment(p) { return { ok: true, status: 'recorded', gatewayRef: null }; }
        async function fmRecordIn(o) {
            const per = fmCurPeriod(), cyc = fmCycleNow(), label = fmPeriodLabel(per, cyc.cycle);
            let r;
            try {
                r = o.source === 'cash'
                    ? await fmApi('cash', { forUser: o.for, amount: o.amount, label })
                    : await fmApi('contribute', { forUser: o.for, extra: o.extra || 0, currency: o.cur || 'USD', payAmount: o.payAmount || o.amount, rate: (o.cur && o.cur !== 'USD') ? fmRate(o.cur) : 1, method: o.method || 'card', label });
            } catch (e) { if (e.status === 409) throw new Error('covered'); throw e; }
            const full = r.entry; fm.mine.push(full); fm.pledger.push(full); return full;
        }
        FA.doContribute = async () => {
            const u = fm.ui.con, me = fmMe(), cyc = fmCycleNow(), target = u.mode === 'rel' ? u.rel : me;
            if (!target) return showToast('Choose a relative first', 'fa-user-plus');
            if (fmGaveThisPeriod(target)) return showToast('Already covered for this period', 'fa-circle-check');
            const total = cyc.amount + (u.extra || 0);
            try {
                const pay = await fmPayment({ method: u.method, amount: total, currency: u.cur });
                if (!pay.ok) throw new Error('Payment failed');
                const rec = await fmRecordIn({ for: target, by: me, amount: total, extra: u.extra, cur: u.cur, payAmount: u.cur === 'USD' ? total : fmConvert(total, u.cur), method: u.method, source: 'app', gatewayRef: pay.gatewayRef });
                showToast('Contribution received', 'fa-hand-holding-heart');
                fm.screen = 'receipt'; fm.arg = rec.id; fm.ui.con = null; fmRender(false, true);
            } catch (e) { showToast(e.message === 'covered' ? 'Already covered for this period' : (e.message || 'Could not record the contribution'), 'fa-triangle-exclamation'); }
        };

        // ====================================================================
        //  RECEIPT  (streak ring + paper ticket)
        // ====================================================================
        function fmFindEntry(id) {
            return fm.mine.concat(fm.ledger, fm.pledger).find(x => x.id === id) || null;
        }
        FS.receipt = function () {
            const id = fm.arg, x = fmFindEntry(id);
            if (!x) { if (!fm.ui['rl_' + id]) { fm.ui['rl_' + id] = 1; groupRef().collection('famLedger').doc(id).get().then(s => { if (s.exists) fm.mine.push(Object.assign({ id }, s.data())); fmRepaint(); }).catch(() => {}); } return fmHd('Receipt', groupData.name) + '<div class="fm-pad fm-note">Loading receipt…</div>'; }
            fmWarm([x.by, x.for, fmTreasurer()]);
            const isIn = x.type === 'in', cyc = x.cycle || fmCycleNow().cycle;
            const ts = new Date(x.tsMs || Date.now()), when = ts.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: fmTz() }) + ' · ' + ts.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: fmTz() });
            const streak = isIn ? fmMyStreak(x.for) : 0, shown = Math.max(streak, 1);
            const ring = isIn ? '<div class="fm-rcring">' + fmRing(180, '<div class="fm-gt" style="font-size:54px;font-weight:800;line-height:1">' + streak + '</div>', fmUnitN(cyc, streak) + ' in a row', fmIc('fire') + ' streak kept', 1).replace('stroke-dasharray="', 'stroke-dasharray="' + '').replace(/stroke-dasharray="[^"]*"/, 'stroke-dasharray="' + (2 * Math.PI * 88 / Math.max(1, Math.min(shown, 24)) - 7).toFixed(2) + ' 7"') + '</div>' : '<div class="fm-seal" style="margin:6px auto">' + fmIc('hand-holding-dollar') + '</div>';
            const by = x.by, on = isIn && x.by !== x.for;
            const f = fmFam(by);
            const rows = (isIn ? '<div class="fm-rrow">' + fmAv(by, 40) + '<div class="fm-n"><span class="fm-lab2">Given by</span><b>' + fmEsc(fmName(by)) + (f.badge ? ' ' + fmChip(fmEsc(fmBadgeLabel(f.badge)), 0, '', 'height:22px;font-size:11px;padding:0 8px') : '') + '</b></div></div>' + (on ? '<div class="fm-rrow">' + fmAv(x.for, 40) + '<div class="fm-n"><span class="fm-lab2">On behalf of</span><b>' + fmEsc(fmName(x.for)) + '</b></div></div>' : '') : '<div class="fm-rrow">' + fmAv(x.for, 40) + '<div class="fm-n"><span class="fm-lab2">Paid to</span><b>' + fmEsc(fmName(x.for)) + '</b></div></div>')
                + '<div class="fm-kv"><span>Date</span><b>' + when + '</b></div>'
                + (isIn ? '<div class="fm-kv"><span>Method</span><b>' + fmEsc(x.source === 'cash' ? 'Cash, recorded by ' + fmName(x.by) : (FM_METHODS.find(m => m[1] === x.method) || ['', '', x.method])[2]) + '</b></div>' : '<div class="fm-kv"><span>Category</span><b>' + fmEsc(x.category || 'Aid') + '</b></div>')
                + (isIn && x.currency && x.currency !== 'USD' ? '<div class="fm-kv"><span>Paid</span><b>' + fmMoneyDec(x.payAmount, x.currency) + ' · $1 = ' + FM_CUR[x.currency].sym + Number(x.rate).toFixed(2) + '</b></div>' : '')
                + '<div class="fm-kv"><span>Reference</span><b>' + fmEsc(x.ref || x.id) + '</b></div>';
            const tr = fmTreasurer();
            const ticket = '<div class="fm-ticket" id="fmTicket"><div class="fm-tk-top">' + ring + '<div class="fm-note" style="margin-top:8px">Receipt · ' + (isIn ? 'contribution received' : 'aid released') + '</div><div class="fm-gt fm-tk-amt">' + fmMoney(x.amount) + '</div>' + (isIn ? '<div>' + fmChip(fmEsc(FM_CYCLES[cyc] + ' · ' + (x.periodLabel || '')), 0, '', 'height:28px;font-size:12px') + '</div>' : '') + '</div><div class="fm-notch"></div><div class="fm-tk-mid">' + rows + '</div><div class="fm-notch"></div><div class="fm-tk-bot"><div class="fm-seal sm">' + fmIc('seedling') + '</div><div class="fm-n"><div class="fm-sig">' + fmEsc(tr ? fmName(tr) : 'Treasurer') + '</div><span class="fm-lab2">Treasurer</span></div><div id="fmQr" class="fm-qr" data-q="' + fmEsc('GID|' + (x.ref || x.id) + '|' + x.amount + '|' + (x.period || '') + '|' + groupSlug) + '"></div></div></div>';
            return '<div class="fm-hd"><i class="fa-solid fa-xmark" data-fm="back"></i><div class="fm-hdt" style="text-align:center"><b class="fm-gold" style="letter-spacing:1.5px;font-size:15px">' + fmEsc(String(groupData.name || '').toUpperCase()) + '</b></div><i style="visibility:hidden" class="fa-solid fa-xmark"></i></div>' + ticket
                + (isIn ? '<div class="fm-done" style="margin:14px">' + fmIc('circle-check') + '<div class="fm-n"><b>You\'re covered until ' + fmShortDate(x.until || fmCurPeriod().next) + '</b></div></div>' : '')
                + '<div class="fm-acts"><div class="fm-btn pri" data-fm="rshare">' + fmIc('share-nodes') + 'Share</div><div class="fm-btn sec" data-fm="rimage">' + fmIc('image') + 'Save as image</div><div class="fm-btn sec" data-fm="rpdf">' + fmIc('file-pdf') + 'Download PDF</div></div><div style="height:24px"></div>';
        };
        function fmLoadScript(src) { return new Promise((res, rej) => { if (document.querySelector('script[data-fm-src="' + src + '"]')) return res(); const s = document.createElement('script'); s.src = src; s.dataset.fmSrc = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
        async function fmDrawQr() {
            const el = document.getElementById('fmQr'); if (!el || el.firstChild) return;
            try { await fmLoadScript('https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js'); const q = window.qrcode(0, 'M'); q.addData(el.dataset.q); q.make(); el.innerHTML = q.createSvgTag({ cellSize: 3, margin: 0, scalable: true }); }
            catch (e) { el.innerHTML = '<i class="fa-solid fa-qrcode" style="font-size:54px;color:' + FM_GOLD + '"></i>'; }
        }
        FA.rshare = async () => {
            const x = fmFindEntry(fm.arg); if (!x) return;
            const text = (groupData.name || 'Family fund') + ' · receipt ' + (x.ref || x.id) + ' · ' + fmMoney(x.amount) + ' · ' + (x.periodLabel || '');
            try { if (navigator.share) await navigator.share({ title: 'Receipt', text }); else { await navigator.clipboard.writeText(text); showToast('Receipt copied', 'fa-copy'); } } catch (e) {}
        };
        FA.rimage = async () => {
            try { await fmLoadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js'); const c = await window.html2canvas(document.getElementById('fmTicket'), { backgroundColor: '#050505', scale: 2 }); const a = document.createElement('a'); a.download = 'receipt-' + fm.arg + '.png'; a.href = c.toDataURL('image/png'); a.click(); }
            catch (e) { showToast('Could not save the image', 'fa-triangle-exclamation'); }
        };
        FA.rpdf = () => { document.body.classList.add('fm-printing'); setTimeout(() => { window.print(); setTimeout(() => document.body.classList.remove('fm-printing'), 600); }, 50); };

        // ====================================================================
        //  AID REQUEST  (Ring hero)
        // ====================================================================
        function fmAidDraft() { return { id: null, cat: 'Health', amount: 0, mode: 'me', rel: null, story: '', proof: [], aud: 'elders', busy: false }; }
        function fmTimeLeft(ms) {
            const m = Math.max(0, Math.floor(ms / 60000)), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60);
            return d ? d + 'd ' + h + 'h' : h + 'h ' + (m % 60) + 'm';
        }
        function fmSigned(E, votes, skipped) {
            return '<div class="fm-signed">' + E.map(e => {
                const v = (votes || {})[e], st = v ? (v.v === 'approve' ? 'ok' : 'bad') : (skipped.includes(e) ? 'skip' : 'wait');
                return '<div class="fm-sg ' + st + '">' + fmAv(e, 46) + '<i>' + fmIc(st === 'ok' ? 'check' : st === 'bad' ? 'xmark' : st === 'skip' ? 'forward' : 'ellipsis') + '</i><b>' + fmEsc(fmName(e).split(' ')[0]) + '</b><span>' + (st === 'ok' ? 'Agreed' : st === 'bad' ? 'Declined' : st === 'skip' ? 'Skipped' : 'Waiting') + '</span></div>';
            }).join('') + '</div>';
        }
        function fmLoadAidDoc(id) {
            const tryCol = col => groupRef().collection(col).doc(id).get().then(s => (s.exists ? s : null)).catch(() => null);
            tryCol('famAid').then(s => s || tryCol('famAidElders')).then(s => { if (s && !fm.aid.find(x => x.id === id)) { fm.aid.push(Object.assign({ id }, s.data())); fmRepaint(); } });
        }
        FS.aid = function () {
            const me = fmMe(), id = fm.arg;
            let a = id ? fm.aid.find(x => x.id === id) : null;
            if (id && !a) {
                if (!fm.ui['al_' + id]) { fm.ui['al_' + id] = 1; fmLoadAidDoc(id); }
                return fmHd('Aid request', groupData.name) + '<div class="fm-pad fm-note">Loading…</div>';
            }
            if (!a) { fm.ui.aid = fm.ui.aid || fmAidDraft(); return fmAidForm(fm.ui.aid); }
            fm.ui.aid = fm.ui.aid && fm.ui.aid.id === a.id ? fm.ui.aid : { id: a.id, proof: [], busy: false };
            return fmAidView(a);
        };
        function fmAidForm(d) {
            const me = fmMe(), target = d.mode === 'rel' ? d.rel : me;
            const E = fmElders().filter(e => e !== me && e !== target);
            fmWarm(E.concat([me, d.rel]));
            const ring = fmRing(150, '<b class="fm-b20" style="font-size:34px">0 of ' + E.length + '</b>', 'elders agree', fmIc('hourglass-half') + ' ' + FM_SILENT_DAYS + ' days left', 0);
            const rule = '<div class="fm-note fm-rule">' + fmIc('scale-balanced') + ' Every elder must approve. An elder silent for ' + FM_SILENT_DAYS + ' days is skipped and the rest decide.</div>';
            const ok = d.amount > 0 && d.story.trim().length >= 10 && (d.mode === 'me' || d.rel) && E.length > 0;
            return fmHd('Ask for help', groupData.name) +
                '<div class="fm-hero">' + ring + '</div>' +
                '<div class="fm-elrow">' + (E.length ? E.map(e => '<div>' + fmAv(e, 40) + '<span>' + fmEsc(fmName(e).split(' ')[0]) + '</span></div>').join('') : '<div class="fm-note">No elders are available to review this.</div>') + '</div>' + rule +
                fmCard(fmLab('Amount needed') + '<div class="fm-amtin"><span>$</span><input data-fm-in="aidamt" inputmode="numeric" placeholder="0" value="' + (d.amount || '') + '"></div>' + '<div class="fm-chips">' + FM_CATS.map(c => fmChip(fmIc(c[0]) + ' ' + c[1], d.cat === c[1], 'aidcat:' + c[1])).join('') + '</div>') +
                fmCard(fmLab('Who is it for') + '<div class="fm-seg"><div class="' + (d.mode === 'me' ? 'on' : '') + '" data-fm="aidmode:me">For myself</div><div class="' + (d.mode === 'rel' ? 'on' : '') + '" data-fm="aidmode:rel">For a relative</div></div>' +
                    (d.mode === 'rel' ? '<div class="fm-listrow" data-fm="aidpick" style="margin-top:12px">' + (d.rel ? fmAv(d.rel, 44) : '<div class="fm-ico">' + fmIc('user-plus') + '</div>') + '<div class="fm-n"><b>' + (d.rel ? fmEsc(fmName(d.rel)) : 'Choose a relative') + '</b><span>' + (d.rel ? 'You are asking on their behalf' : 'Who needs help?') + '</span></div>' + fmIc('chevron-down') + '</div>' : '')) +
                fmCard(fmLab('The story') + '<textarea class="fm-ta" data-fm-in="story" maxlength="500" placeholder="Tell the elders what happened and how the money will be used">' + fmEsc(d.story) + '</textarea><div class="fm-note" id="fmStoryCnt" style="text-align:right">' + d.story.length + ' / 500</div>') +
                fmCard(fmLab('Proof') + '<div class="fm-proof">' + d.proof.map((p, i) => '<div class="fm-pt">' + fmIc(p.kind === 'pdf' ? 'file-pdf' : 'image') + '<span>' + fmEsc(p.name) + '</span><i data-fm="aidrm:' + i + '">' + fmIc('xmark') + '</i></div>').join('') + '<div class="fm-pt add" data-fm="addproof">' + fmIc(d.busy ? 'spinner fa-spin' : 'plus') + '<span>Add</span></div></div>') +
                fmCard(fmLab('Shown to') + '<div class="fm-seg"><div class="' + (d.aud === 'elders' ? 'on' : '') + '" data-fm="aidaud:elders">Elders only</div><div class="' + (d.aud === 'family' ? 'on' : '') + '" data-fm="aidaud:family">Whole family</div></div>') +
                fmSteps(0) +
                '<div class="fm-pad">' + fmBtn('Submit request', ok ? 'pri' : 'pri off', ok ? 'aidsubmit' : '', 'paper-plane') + '</div><div style="height:20px"></div>';
        }
        function fmSteps(i) {
            const L = ['Submitted', 'Elders review', 'Approved', 'Disbursed'];
            return '<div class="fm-steps pg">' + L.map((t, k) => '<div class="fm-stp' + (k <= i ? ' on' : '') + '"><i>' + (k < i ? fmIc('check') : k + 1) + '</i><span>' + t + '</span></div>').join('<div class="fm-stl"></div>') + '</div>';
        }
        FA.aidcat = c => { fm.ui.aid.cat = c; fmRender(true); };
        FA.aidmode = m => { fm.ui.aid.mode = m; fmRender(true); };
        FA.aidaud = m => { fm.ui.aid.aud = m; fmRender(true); };
        FA.aidpick = () => fmOpenPick('Who is it for?', fmRelatives(), fm.ui.aid.rel, u => { fm.ui.aid.rel = u; fmRender(true); });
        FA.aidrm = i => { fm.ui.aid.proof.splice(+i, 1); fmRender(true); };
        FA.addproof = () => { const el = document.getElementById('fmFileProof'); if (el) el.click(); };
        FA.aidsubmit = async () => {
            const d = fm.ui.aid, me = fmMe(), target = d.mode === 'rel' ? d.rel : me;
            const E = fmElders().filter(e => e !== me && e !== target);
            if (!(d.amount > 0) || d.story.trim().length < 10 || !target || !E.length) return;
            try {
                const r = await fmApi('aid/submit', { forUser: target, category: d.cat, amount: d.amount, story: d.story.trim(), proof: d.proof, audience: d.aud });
                showToast('Request sent to the elders', 'fa-paper-plane');
                fm.ui.aid = null; fm.screen = 'aid'; fm.arg = r.id; fmRender(false, true);
            } catch (e) { showToast(e.message || 'Could not send the request', 'fa-triangle-exclamation'); }
        };
        function fmAidView(a) {
            const me = fmMe(), e = fmAidEff(a), E = e.E, votes = a.votes || {};
            fmWarm(E.concat([a.for, a.requester, fmTreasurer()]));
            const stage = a.status === 'disbursed' ? 3 : e.state === 'approved' ? 2 : e.state === 'open' ? 1 : 1;
            const ringTxt = e.state === 'rejected' ? 'Declined' : a.status === 'withdrawn' ? 'Withdrawn' : a.status === 'disbursed' ? 'Paid' : e.yes + ' of ' + e.active.length;
            const ring = fmRing(150, '<b class="fm-b20" style="font-size:' + (ringTxt.length > 6 ? 24 : 34) + 'px">' + ringTxt + '</b>', e.state === 'open' ? 'elders agree' : '', e.state === 'open' ? fmIc('hourglass-half') + ' ' + e.daysLeft + ' days left' : fmAidChip(a.status === 'disbursed' ? 'disbursed' : a.status === 'withdrawn' ? 'withdrawn' : e.state), e.active.length ? e.yes / e.active.length : 0);
            const raised = '';
            const canVote = e.state === 'open' && E.includes(me) && !votes[me] && a.status !== 'withdrawn';
            const mineReq = a.requester === me, tr = fmIsTreasurer() && me !== a.for && me !== a.requester;
            let act = '';
            if (canVote) act = fmBtns(fmBtn('Reject', 'sec', 'avote:reject', 'xmark'), fmBtn('Approve', 'pri', 'avote:approve', 'check'));
            else if (E.includes(me) && votes[me] && e.state === 'open') act = '<div class="fm-note" style="text-align:center">You ' + (votes[me].v === 'approve' ? 'approved' : 'rejected') + ' this request.</div>';
            if (e.state === 'approved' && a.status !== 'disbursed' && a.status !== 'withdrawn') act += tr ? fmSlide('Swipe to release ' + fmShortMoney(a.amount), 'release', 'paper-plane') : '<div class="fm-note" style="text-align:center">Approved. Waiting for the treasurer to release the money.</div>';
            if (mineReq && a.status === 'open' && e.state === 'open') act += fmBtns(fmBtn('Withdraw', 'sec', 'confirmwd', 'ban'), fmBtn('Add proof', 'pri', 'addproof', 'paperclip'));
            if (a.status === 'disbursed') act += fmBtn('View receipt', 'sec', 'receipt:out_' + fmEsc(a.id), 'receipt');
            return fmHd('Aid request', groupData.name) +
                '<div class="fm-hero">' + ring + '</div>' + fmSigned(E, votes, e.skipped) +
                '<div class="fm-note fm-rule">' + fmIc('scale-balanced') + ' Every elder must approve. An elder silent for ' + FM_SILENT_DAYS + ' days is skipped and the rest decide.</div>' +
                fmCard('<div class="fm-big" style="font-size:36px">' + fmMoney(a.amount) + '</div><div class="fm-chips" style="margin-top:8px">' + fmChip(fmEsc(a.category || 'Other'), 1) + '</div>' +
                    '<div class="fm-prow" style="margin-top:12px">' + fmAv(a.for, 44) + '<div class="fm-n"><span class="fm-lab2">Who is it for</span><b>' + fmEsc(fmName(a.for)) + '</b>' + (a.requester !== a.for ? '<span>Asked by ' + fmEsc(fmName(a.requester)) + '</span>' : '') + '</div></div>') +
                fmCard(fmLab('The story') + '<div class="fm-story">' + fmEsc(a.story || '') + '</div>') +
                ((a.proof || []).length ? fmCard(fmLab('Proof') + '<div class="fm-proof">' + a.proof.map(p => '<a class="fm-pt" href="' + fmEsc(p.url) + '" target="_blank" rel="noopener">' + fmIc(p.kind === 'pdf' ? 'file-pdf' : 'image') + '<span>' + fmEsc(p.name) + '</span></a>').join('') + '</div>') : '') +
                '<div class="fm-note" style="padding:0 18px">' + fmIc(a.audience === 'family' ? 'users' : 'lock') + ' Shown to ' + (a.audience === 'family' ? 'the whole family' : 'elders only') + '</div>' +
                fmSteps(stage) + '<div class="fm-pad">' + act + '</div><div style="height:20px"></div>';
        }
        FA.confirmwd = () => { fm.sheet = { type: 'confirm', title: 'Withdraw request?', text: 'The elders will no longer see this request as open.', ok: 'Withdraw', act: 'withdraw' }; fmRender(true); };
        FA.withdraw = async () => { fm.sheet = null; try { await fmApi('aid/withdraw', { id: fm.arg }); showToast('Request withdrawn', 'fa-ban'); } catch (e) { showToast(e.message || 'Could not withdraw', 'fa-triangle-exclamation'); } fmRender(true); };
        FA.avote = async v => {
            try { await fmApi('aid/vote', { id: fm.arg, v }); showToast(v === 'approve' ? 'You approved' : 'You rejected', v === 'approve' ? 'fa-check' : 'fa-xmark'); }
            catch (e) { showToast(e.message || 'Could not save your vote', 'fa-triangle-exclamation'); }
            fmRender(true);
        };
        FA.release = async () => {
            const id = fm.arg, a = fm.aid.find(x => x.id === id); if (!a) return;
            try { const r = await fmApi('aid/release', { id }); fm.mine.push(r.entry); showToast('Funds released', 'fa-paper-plane'); }
            catch (e) { showToast(e.message || 'Could not release the funds', 'fa-triangle-exclamation'); }
        };

        // ====================================================================
        //  TREASURER  (Roster)
        // ====================================================================
        function fmAllMembers() { return fmRelatives().concat([fmMe()]); }
        FS.treasurer = function () {
            if (!fmIsTreasurer() && !fmIsElder() && !fmIsOwner()) return fmHd('Treasurer', groupData.name) + '<div class="fm-pad fm-note">Only the treasurer and the elders can open this panel.</div>';
            const t = fm.ui.tr = fm.ui.tr || { sel: {} }, cyc = fmCycleNow(), per = fmCurPeriod(), sum = fm.sum || {}, canAct = fmIsTreasurer();
            const all = fmAllMembers(); fmWarm(all);
            const gave = Number(sum['cnt_' + per.id]) || 0, col = Number(sum['col_' + per.id]) || 0, total = Math.max(groupData.memberCount || 0, all.length, 1);
            const pct = Math.min(100, Math.round(gave / total * 100));
            const missing = all.filter(u => !fmGaveThisPeriod(u));
            const selN = missing.filter(u => t.sel[u]).length;
            const unit = FM_UNIT[cyc.cycle].replace(/s$/, '');
            const prog = fmCard(fmLab('THIS ' + unit.toUpperCase()) + '<div class="fm-row2"><div><b class="fm-b20">' + fmMoney(col) + '</b> <span class="fm-note">of ' + fmMoney(cyc.amount * total) + '</span></div><b class="fm-gold">' + pct + '%</b></div><div class="fm-bar"><i style="width:' + pct + '%"></i></div><div class="fm-note" style="margin-top:8px">' + gave + ' of ' + total + ' covered · closes ' + fmDayLabel(per.end) + '</div>');
            const list = fmCard('<div class="fm-row2"><div>' + fmLab('NOT YET GIVEN · ' + missing.length.toLocaleString('en-US')) + '</div>' + (canAct && missing.length ? '<span class="fm-link" data-fm="trall">' + (selN === missing.length ? 'None' : 'All') + '</span>' : '') + '</div>' +
                (missing.length ? missing.slice(0, 100).map(u => '<div class="fm-prow" ' + (canAct ? 'data-fm="trsel:' + fmEsc(u) + '"' : '') + '>' + fmAv(u, 40) + '<div class="fm-n"><b>' + fmEsc(fmName(u)) + '</b><span>' + fmEsc(fmFam(u).badge ? fmBadgeLabel(fmFam(u).badge) : '@' + u) + '</span></div>' + (canAct ? '<i class="fm-chk' + (t.sel[u] ? ' on' : '') + '">' + (t.sel[u] ? fmIc('check') : '') + '</i>' : '') + '</div>').join('') + (missing.length > 100 ? '<div class="fm-note" style="padding:10px 0">Showing the first 100.</div>' : '') : '<div class="fm-note">Everyone has given. Thank you!</div>'));
            const mv = fm.ledger.slice(0, 4);
            const moves = fmCard(fmLab('Latest money moves') + (mv.length ? mv.map(x => { fmWarm([x.by, x.for]); return '<div class="fm-prow" data-fm="receipt:' + fmEsc(x.id) + '"><div class="fm-mv ' + (x.type === 'in' ? 'in' : 'out') + '">' + fmIc(x.type === 'in' ? 'arrow-down' : 'arrow-up') + '</div><div class="fm-n"><b>' + fmEsc(fmName(x.for)) + '</b><span>' + (x.type === 'out' ? 'Aid released' : x.source === 'cash' ? 'Cash recorded' : 'Paid in app') + '</span></div><b class="' + (x.type === 'in' ? 'fm-pos' : 'fm-neg') + '">' + (x.type === 'in' ? '+' : '−') + fmShortMoney(x.amount) + '</b></div>'; }).join('') : '<div class="fm-note">Nothing yet.</div>'));
            const ready = fm.aid.filter(a => fmAidEff(a).state === 'approved' && a.status !== 'disbursed' && a.status !== 'withdrawn');
            const rel = ready.map(a => '<div class="fm-banner gold" data-fm="aid:' + fmEsc(a.id) + '">' + fmIc('paper-plane') + '<div class="fm-n"><b>' + fmMoney(a.amount) + ' aid approved</b><span>' + fmEsc(fmName(a.for)) + ' · awaiting release</span></div>' + fmIc('chevron-right') + '</div>').join('');
            const cy = '<div class="fm-card"><div class="fm-listrow" data-fm="go:cycle" style="margin:0">' + fmIc('rotate') + '<div class="fm-n"><b>Contribution cycle</b><span>' + FM_CYCLES[cyc.cycle] + ' · ' + fmMoney(cyc.amount) + '</span></div>' + fmIc('chevron-right') + '</div></div>';
            return fmHd('Treasurer', groupData.name) + prog + rel + list + moves + cy + '<div style="height:96px"></div>' +
                (canAct ? '<div class="fm-dock">' + fmBtn('Record cash', 'sec', 'trcash', 'money-bill-wave') + fmBtn('Remind ' + (selN || ''), selN ? 'pri' : 'pri off', selN ? 'trremind' : '', 'bell') + '</div>' : '');
        };
        FA.trsel = u => { const s = fm.ui.tr.sel; if (s[u]) delete s[u]; else s[u] = 1; fmRender(true); };
        FA.trall = () => { const s = fm.ui.tr.sel, miss = fmAllMembers().filter(u => !fmGaveThisPeriod(u)); const all = miss.every(u => s[u]); fm.ui.tr.sel = {}; if (!all) miss.forEach(u => { fm.ui.tr.sel[u] = 1; }); fmRender(true); };
        FA.trcash = () => {
            if (!fmIsTreasurer()) return;
            const miss = fmAllMembers().filter(u => !fmGaveThisPeriod(u)), sel = miss.filter(u => fm.ui.tr.sel[u]);
            const go = u => { fm.sheet = { type: 'cash', who: u, amt: String(fmCycleNow().amount) }; fmRender(true); };
            if (sel.length === 1) return go(sel[0]);
            if (!miss.length) return showToast('Everyone has already given', 'fa-circle-check');
            fmOpenPick('Cash received from', miss, null, go);
        };
        function fmCashSheet() {
            const s = fm.sheet, cyc = fmCycleNow(), n = parseInt(s.amt || '0', 10) || 0;
            const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '00', '0', 'del'];
            return '<div class="fm-sh-h"><b>Record cash</b><i class="fa-solid fa-xmark" data-fm="sheetx"></i></div><div class="fm-pad"><div class="fm-prow">' + fmAv(s.who, 44) + '<div class="fm-n"><b>' + fmEsc(fmName(s.who)) + '</b><span>' + FM_CYCLES[cyc.cycle] + ' · ' + fmMoney(cyc.amount) + ' due</span></div></div><div class="fm-big" style="text-align:center;margin:10px 0">' + fmMoney(n) + '</div><div class="fm-keys">' + keys.map(k => '<div data-fm="cashkey:' + k + '">' + (k === 'del' ? fmIc('delete-left') : k) + '</div>').join('') + '</div>' + fmBtn('Record ' + fmMoney(n) + ' cash', n >= cyc.amount ? 'pri' : 'pri off', n >= cyc.amount ? 'cashok' : '', 'check', 'margin-top:12px') + (n && n < cyc.amount ? '<div class="fm-note" style="text-align:center;margin-top:8px">The amount is below the ' + FM_CYCLES[cyc.cycle].toLowerCase() + ' contribution.</div>' : '') + '</div>';
        }
        FA.cashkey = k => { const s = fm.sheet; if (!s || s.type !== 'cash') return; s.amt = k === 'del' ? s.amt.slice(0, -1) : (s.amt + k).replace(/^0+/, '').slice(0, 9); fmRender(true); };
        FA.cashok = async () => {
            const s = fm.sheet, cyc = fmCycleNow(), n = parseInt(s.amt || '0', 10) || 0; if (!s || n < cyc.amount) return;
            try {
                const rec = await fmRecordIn({ for: s.who, by: fmMe(), amount: n, extra: n - cyc.amount, method: 'cash', source: 'cash' });
                delete fm.ui.tr.sel[s.who]; fm.sheet = null; showToast('Cash recorded', 'fa-money-bill-wave'); fm.screen = 'receipt'; fm.arg = rec.id; fm.stack.push({ screen: 'treasurer', arg: null }); fmRender(false, true);
            } catch (e) { showToast(e.message === 'covered' ? 'Already covered for this period' : 'Could not record the cash', 'fa-triangle-exclamation'); }
        };
        FA.trremind = async () => {
            const t = fm.ui.tr, users = fmAllMembers().filter(u => t.sel[u] && !fmGaveThisPeriod(u)); if (!users.length) return;
            try { const r = await fmApi('remind', { users }); fm.ui.tr.sel = {}; showToast(r.sent ? 'Reminder sent to ' + r.sent : 'They were reminded recently', 'fa-bell'); }
            catch (e) { showToast(e.message || 'Could not send the reminders', 'fa-triangle-exclamation'); }
            fmRender(true);
        };

        // ====================================================================
        //  CONTRIBUTION CYCLE  (Ballot ledger)
        // ====================================================================
        function fmCal(startKey, voteEnd, effKey) {
            const months = []; let d = fmKeyToDate(startKey);
            const last = fmKeyToDate(effKey);
            d = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1));
            while (d <= last && months.length < 3) { months.push(new Date(d)); d.setUTCMonth(d.getUTCMonth() + 1); }
            return '<div class="fm-cals">' + months.map(m => {
                const y = m.getUTCFullYear(), mo = m.getUTCMonth(), first = (m.getUTCDay() + 6) % 7, dim = new Date(Date.UTC(y, mo + 1, 0)).getUTCDate();
                let cells = ''; for (let i = 0; i < first; i++) cells += '<i></i>';
                for (let day = 1; day <= dim; day++) {
                    const k = y + '-' + String(mo + 1).padStart(2, '0') + '-' + String(day).padStart(2, '0');
                    const cls = k === effKey ? 'eff' : k === startKey ? 'now' : (k > startKey && k <= voteEnd) ? 'vote' : '';
                    cells += '<i class="' + cls + '">' + day + '</i>';
                }
                return '<div class="fm-cal"><b>' + m.toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }) + '</b><div class="fm-cg"><em>M</em><em>T</em><em>W</em><em>T</em><em>F</em><em>S</em><em>S</em>' + cells + '</div></div>';
            }).join('') + '<div class="fm-legend"><span><i class="vote"></i>Voting</span><span><i class="eff"></i>Starts</span></div></div>';
        }
        FS.cycle = function () {
            const me = fmMe(), now = fmCycleNow(), pend = fmCyclePending(), isE = fmIsElder();
            const prop = fm.props.find(p => p.status === 'open');
            fmWarm(fmElders());
            const head = fmHd('Contribution cycle', groupData.name);
            const info = '<div class="fm-note fm-rule">' + fmIc('scale-balanced') + ' Only elders can change the cycle, and every elder must approve. An elder silent for ' + FM_SILENT_DAYS + ' days is skipped.</div>';
            const nowCard = fmCard(fmLab('Now') + '<div class="fm-row2"><b class="fm-b20">' + FM_CYCLES[now.cycle] + '</b><b class="fm-gold">' + fmMoney(now.amount) + '</b></div>' + (pend ? '<div class="fm-note" style="margin-top:8px">' + fmIc('clock') + ' Changes to ' + FM_CYCLES[pend.cycle] + ' · ' + fmMoney(pend.amount) + ' on ' + fmDayLabel(pend.effectiveKey) + '</div>' : ''));
            if (prop) {
                const e = fmAidEff(prop), left = (prop.createdMs || Date.now()) + FM_SILENT_DAYS * 86400000 - Date.now(), canVote = e.E.includes(me) && !(prop.votes || {})[me];
                const effKey = fmCurPeriod().next, today = fmTodayKey(), vend = fmAddDays(fmTodayKey(prop.createdMs), FM_SILENT_DAYS);
                const yr = FM_PER_YEAR[prop.cycle] * prop.amount;
                return head + '<div class="fm-bar2">' + fmIc('check-to-slot') + '<b>VOTING OPEN</b><span>' + fmChip('Elders only', 0, '', 'height:24px;font-size:11px;padding:0 9px') + '</span></div>' +
                    '<div class="fm-hero">' + fmRing(150, '<b class="fm-b20" style="font-size:30px">' + (e.state === 'open' ? fmTimeLeft(Math.max(0, left)) : (e.state === 'approved' ? 'Approved' : 'Declined')) + '</b>', 'time to decide', e.yes + ' of ' + e.active.length + ' agree', e.active.length ? e.yes / e.active.length : 0) + '</div>' +
                    nowCard + fmCard(fmLab('Proposed') + '<div class="fm-row2"><b class="fm-b20">' + FM_CYCLES[prop.cycle] + '</b><b class="fm-gold">' + fmMoney(prop.amount) + '</b></div><div class="fm-statrow"><div><span>Per member / year</span><b>' + fmShortMoney(yr) + '</b></div><div><span>Family goal / year</span><b>' + fmShortMoney(yr * Math.max(groupData.memberCount || 1, 1)) + '</b></div></div>') +
                    fmCard(fmLab('Signed') + fmSigned(e.E, prop.votes, e.skipped)) + fmCard(fmLab('Timeline') + fmCal(today, vend < effKey ? vend : effKey, effKey)) +
                    fmCard(fmLab('What members will see') + '<div class="fm-notice">' + fmIc('bell') + '<span>From ' + fmDayLabel(effKey) + ', the family contribution is ' + fmMoney(prop.amount) + ' ' + FM_CYCLES[prop.cycle].toLowerCase() + '. Your current period is not affected.</span></div>') +
                    '<div class="fm-pad">' + (canVote ? fmBtns(fmBtn('Reject', 'sec', 'cyvote:reject', 'xmark'), fmBtn('Approve', 'pri', 'cyvote:approve', 'check')) : e.E.includes(me) ? '<div class="fm-note" style="text-align:center">You ' + ((prop.votes || {})[me] ? (prop.votes[me].v === 'approve' ? 'approved' : 'rejected') : 'have not voted') + '.</div>' : '<div class="fm-note" style="text-align:center">Only elders vote on this.</div>') + '</div><div style="height:20px"></div>';
            }
            if (!isE || pend) return head + nowCard + info + '<div class="fm-pad fm-note">' + (pend ? 'A change has already been approved.' : 'No change has been proposed.') + '</div>';
            const d = fm.ui.cy = fm.ui.cy || { cycle: now.cycle, amt: String(now.amount) };
            const n = parseInt(d.amt || '0', 10) || 0, yr = FM_PER_YEAR[d.cycle] * n, effKey = fmCurPeriod().next, today = fmTodayKey();
            const same = d.cycle === now.cycle && n === now.amount;
            const tabs = '<div class="fm-seg four">' + Object.keys(FM_CYCLES).map(c => '<div class="' + (d.cycle === c ? 'on' : '') + '" data-fm="cycle:' + c + '">' + FM_CYCLES[c] + '</div>').join('') + '</div>';
            const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '00', '0', 'del'];
            const steps = ['Elders vote for ' + FM_SILENT_DAYS + ' days', 'All elders approve (silent ones are skipped)', 'It starts on ' + fmDayLabel(effKey), 'Members are notified'];
            return head + '<div class="fm-bar2">' + fmIc('pen-to-square') + '<b>PROPOSE A CHANGE</b><span>' + fmChip('Elders only', 0, '', 'height:24px;font-size:11px;padding:0 9px') + '</span></div>' + nowCard +
                fmCard(fmLab('New cycle') + tabs + '<div class="fm-big" style="text-align:center;margin:14px 0">' + fmMoney(n) + '</div><div class="fm-keys">' + keys.map(k => '<div data-fm="cykey:' + k + '">' + (k === 'del' ? fmIc('delete-left') : k) + '</div>').join('') + '</div><div class="fm-statrow" style="margin-top:14px"><div><span>Per member / year</span><b>' + fmShortMoney(yr) + '</b></div><div><span>Family goal / year</span><b>' + fmShortMoney(yr * Math.max(groupData.memberCount || 1, 1)) + '</b></div></div>') +
                info + fmCard(fmLab('Timeline') + fmCal(today, fmAddDays(today, FM_SILENT_DAYS) < effKey ? fmAddDays(today, FM_SILENT_DAYS) : effKey, effKey)) +
                fmCard(fmLab('How it works') + steps.map((s, i) => '<div class="fm-step"><i>' + (i + 1) + '</i><span>' + s + '</span></div>').join('')) +
                fmCard(fmLab('What members will see') + '<div class="fm-notice">' + fmIc('bell') + '<span>From ' + fmDayLabel(effKey) + ', the family contribution is ' + fmMoney(n) + ' ' + FM_CYCLES[d.cycle].toLowerCase() + '.</span></div>') +
                '<div class="fm-pad">' + fmBtn('Send for approval', (n > 0 && !same) ? 'pri' : 'pri off', (n > 0 && !same) ? 'cypropose' : '', 'paper-plane') + '</div><div style="height:20px"></div>';
        };
        function fmCycleTick() {
            const prop = fm.props.find(p => p.status === 'open'); if (!prop || !fmIsElder() || fm.ui.cyFin === prop.id) return;
            const e = fmAidEff(prop);
            if (e.state === 'approved' || e.state === 'rejected') { fm.ui.cyFin = prop.id; fmApi('cycle/settle', { id: prop.id }).catch(() => { fm.ui.cyFin = null; }); }
        }
        FA.cycle = c => { fm.ui.cy.cycle = c; fmRender(true); };
        FA.cykey = k => { const d = fm.ui.cy; d.amt = k === 'del' ? d.amt.slice(0, -1) : (d.amt + k).replace(/^0+/, '').slice(0, 8); fmRender(true); };
        FA.cypropose = async () => {
            const d = fm.ui.cy, n = parseInt(d.amt || '0', 10) || 0; if (!(n > 0) || !fmIsElder()) return;
            try { await fmApi('cycle/propose', { cycle: d.cycle, amount: n }); fm.ui.cy = null; showToast('Sent to the elders', 'fa-paper-plane'); }
            catch (e) { showToast(e.message || 'Could not send the proposal', 'fa-triangle-exclamation'); }
            fmRender(true);
        };
        FA.cyvote = async v => {
            const prop = fm.props.find(p => p.status === 'open'); if (!prop) return;
            try { await fmApi('cycle/vote', { id: prop.id, v }); showToast(v === 'approve' ? 'You approved' : 'You rejected', v === 'approve' ? 'fa-check' : 'fa-xmark'); }
            catch (e) { showToast(e.message || 'Could not save your vote', 'fa-triangle-exclamation'); }
            fmRender(true);
        };

        // ====================================================================
        //  FAMILY SETUP  (owner only)
        // ====================================================================
        FS.setup = function () {
            if (!fmIsOwner()) return fmHd('Family setup', groupData.name) + '<div class="fm-pad fm-note">Only the group owner can change this.</div>';
            const g = groupData, d = fm.ui.su = fm.ui.su || { family: g.type === 'family', elders: (g.elders || []).slice(), tr: g.treasurer || '', cycle: (g.famCycle || {}).cycle || 'monthly', amt: String((g.famCycle || {}).amount || 10) };
            fmWarm(d.elders.concat([d.tr]));
            const ok = !d.family || (d.elders.length > 0 && d.tr);
            // avatar = the brand crescent avatar (.nx-av look), photo or initials
            const suAv = (u, s) => { const ph = fmPhoto(u); return '<span class="su-av" style="--s:' + s + 'px"><i>' + (ph ? '<img src="' + fmEsc(ph) + '" alt="" onerror="this.remove()">' : '') + '<em>' + fmEsc(fmInitials(fmName(u))) + '</em></i></span>'; };
            const first = n => String(n || '').trim().split(/\s+/)[0] || String(n || '');
            const chips = d.elders.map(u => '<span class="su-chip" data-fm="suelrm:' + fmEsc(u) + '">' + suAv(u, 28) + '<b>' + fmEsc(first(fmName(u))) + '</b>' + (u === currentUsername ? '<u>YOU</u>' : '') + '</span>').join('');
            const step = (n, title, body, stem) => '<div class="su-step"><div class="su-num su-br">' + n + '</div>' + (stem ? '<div class="su-stem"></div>' : '') + '<h3>' + title + '</h3>' + body + '</div>';
            const trBox = '<div class="su-box su-sel" data-fm="sutr">' + (d.tr ? suAv(d.tr, 32) + '<b>' + fmEsc(fmName(d.tr)) + '</b>' : '<b class="su-ph">Choose the treasurer</b>') + '<i class="fa-solid fa-chevron-down"></i></div>';
            const cyc = '<div class="su-box su-seg">' + Object.keys(FM_CYCLES).map(c => '<span class="' + (d.cycle === c ? 'on su-br' : '') + '" data-fm="sucycle:' + c + '">' + FM_CYCLES[c] + '</span>').join('') + '</div><div class="su-box su-amt"><span>Per member</span><label><em>\u20A6</em><input data-fm-in="suamt" inputmode="numeric" value="' + fmEsc(d.amt) + '"></label></div>';
            return '<div class="su-wrap"><div class="su-hd"><i class="fa-solid fa-arrow-left" data-fm="back"></i><b>Family setup</b></div>' +
                '<div class="su-card"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#E3C48D" stroke-width="1.8"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6"/><circle cx="17" cy="9" r="2.5"/></svg><div><b>Family group</b><small>Elders, fund and aid</small></div><i class="su-tg' + (d.family ? ' on su-br' : '') + '" data-fm="sufam"></i></div>' +
                (d.family ? step(1, 'Choose elders', '<div class="su-chips">' + chips + '<span class="su-add" data-fm="suelders">+ Add</span></div>', true) +
                    step(2, 'Pick a treasurer', trBox, !g.famCycle) +
                    (g.famCycle ? '' : step(3, 'Set the cycle', cyc, false)) : '') +
                '</div><div class="su-fab su-br' + (ok ? '' : ' off') + '"' + (ok ? ' data-fm="susave"' : '') + '><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>';
        };
        FA.suelrm = u => { const d = fm.ui.su; d.elders = d.elders.filter(x => x !== u); fmRender(true); };
        FA.sufam = () => { fm.ui.su.family = !fm.ui.su.family; fmRender(true); };
        FA.sucycle = c => { fm.ui.su.cycle = c; fmRender(true); };
        FA.suelders = () => fmOpenPick('Choose elders', fmAllMembers(), null, v => { fm.ui.su.elders = v; fmRender(true); }, true, fm.ui.su.elders.slice());
        FA.sutr = () => fmOpenPick('Choose the treasurer', fmAllMembers(), fm.ui.su.tr, u => { fm.ui.su.tr = u; fmRender(true); });
        FA.susave = async () => {
            const d = fm.ui.su, g = groupData; if (!fmIsOwner()) return;
            try {
                const upd = d.family ? { type: 'family', elders: d.elders, treasurer: d.tr } : { type: 'standard' };
                if (d.family && !g.famTz) upd.famTz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
                if (d.family && !g.famCycle) upd.famCycle = { cycle: d.cycle, amount: Math.max(1, parseInt(d.amt, 10) || 10), since: fmTodayKey() };
                await groupRef().update(upd); Object.assign(g, upd);
                showToast('Family setup saved', 'fa-people-roof'); fm.ui.su = null; fmOnGroup(g);
                if (d.family) { fmStart(); fm.screen = 'hub'; fm.stack = []; fmRender(false, true); } else fmClose();
            } catch (e) { showToast('Could not save the setup', 'fa-triangle-exclamation'); }
        };

        // ====================================================================
        //  HOOKS  (called from the existing group code)
        // ====================================================================
        function fmOnGroup(gd) {
            const fam = !!gd && gd.type === 'family';
            ['groupTitleChat', 'groupTitleFeed', 'giGroupNameLabel'].forEach(id => { const el = document.getElementById(id); if (el) el.classList.toggle('nx-gold', fam); });
            const owner = !!gd && gd.creatorUsername === currentUsername;
            [['fmMenuFund', fam], ['fmDotsFund', fam], ['fmMenuId', fam], ['fmMenuSetup', owner], ['fmMenuTree', fam], ['fmMenuCalc', fam], ['fmMenuFind', fam], ['fmMenuKey', fam], ['fmMenuResp', fam], ['fmDotsTree', fam]].forEach(p => { const el = document.getElementById(p[0]); if (el) el.style.display = p[1] ? '' : 'none'; });
            if (fam) { try { fmStart(); } catch (e) { console.warn('[family] start', e); } } else if (fm.slug === groupSlug) { fmStop(); }
            // just created as a Family group -> take the owner straight to Family setup (once)
            try {
                const q = new URLSearchParams(location.search);
                if (fam && owner && q.get('familysetup') === '1' && fm.setupShownFor !== groupSlug) {
                    fm.setupShownFor = groupSlug;
                    q.delete('familysetup'); const qs = q.toString();
                    try { history.replaceState(history.state, '', location.pathname + (qs ? '?' + qs : '') + location.hash); } catch (e) {}
                    setTimeout(() => { if (fmIsFamily() && !document.querySelector('#fmOv.active')) fmOpenSetup(); }, 500);
                }
            } catch (e) {}
        }
        function fmOpenHub() { fmOpen('hub'); }
        function fmOpenIdentity() { fmOpen('identity'); }
        function fmOpenSetup() { fm.ui.su = null; fmOpen('setup'); }

        // ====================================================================
        //  FAMILY TREE · RELATION LABELS · CALCULATOR · FINDER · JOIN FLOW · RESPECT MODE
        //  Data (all "claimed" by the person themselves, relatives vouch for it):
        //    members/{u}.fam   -> gender ('m'|'f'), father, mother, spouse (node ids), birthYear, city ("City, Country"), findable
        //    famKin/{k_…}      -> relatives who are not on Nexus (name, gender, father, mother, spouse, birthYear, deceased, addedBy)
        //    joinRequests/{u}  -> status, fam, vouches{}, viaKey, keyBy
        //    famLinkReqs/{id}  -> "I say you are my child / brother or sister" (the other person accepts)
        //    groups/{g}.respect-> { on, order:'generation'|'age', wait:8, emergency:true }
        // ====================================================================
        const FM_ORD = ['', 'first', 'second', 'third'];
        const fmOrd = n => FM_ORD[n] || (n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th'));
        const fmGreat = n => n > 0 ? 'great-'.repeat(n) : '';
        const fmCap = s => { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); };

        // ---------- the graph ----------
        function fmG() {
            if (fm._g && fm._gv === fm.gver) return fm._g;
            const N = {};
            Object.keys(fm.mem).forEach(u => {
                const f = fmFam(u);
                N[u] = { id: u, kind: 'm', name: '', gender: f.gender || '', parents: [f.father, f.mother].filter(Boolean), spouse: f.spouse || '', born: +f.birthYear || 0, city: f.city || '' };
            });
            Object.keys(fm.kin || {}).forEach(k => {
                const d = fm.kin[k] || {};
                N[k] = { id: k, kind: 'k', name: '', gender: d.gender || '', parents: [d.father, d.mother].filter(Boolean), spouse: d.spouse || '', born: +d.birthYear || 0, city: d.city || '', dead: !!d.deceased };
            });
            const kids = {};
            Object.values(N).forEach(n => {
                n.parents = n.parents.filter(p => N[p] && p !== n.id);
                n.parents.forEach(p => { (kids[p] = kids[p] || []).push(n.id); });
            });
            Object.values(N).forEach(n => {
                if (n.spouse && N[n.spouse] && n.spouse !== n.id) { if (!N[n.spouse].spouse) N[n.spouse].spouse = n.id; }
                else n.spouse = '';
            });
            fm._g = { N, kids }; fm._gv = fm.gver;
            return fm._g;
        }
        function fmUps(id) {
            const N = fmG().N, d = {}, pred = {};
            if (!N[id]) return { d, pred };
            d[id] = 0; let q = [id], seen = 1;
            while (q.length && seen < 600) {
                const nx = [];
                q.forEach(x => N[x].parents.forEach(p => { if (!(p in d)) { d[p] = d[x] + 1; pred[p] = x; nx.push(p); seen++; } }));
                q = nx;
            }
            return { d, pred };
        }
        function fmBlood(a, b) {
            const A = fmUps(a), B = fmUps(b); let best = null;
            Object.keys(A.d).forEach(x => { if (x in B.d) { const t = A.d[x] + B.d[x]; if (!best || t < best.t) best = { x, u: A.d[x], d: B.d[x], t }; } });
            if (best) { best.A = A; best.B = B; }
            return best;
        }
        function fmBloodPath(a, b, bl) {
            const up = []; let c = bl.x;
            while (c !== a && c != null) { up.push(c); c = bl.A.pred[c]; }
            up.push(a); up.reverse();
            const down = []; c = bl.x;
            while (c !== b && c != null) { c = bl.B.pred[c]; if (c != null) down.push(c); }
            return up.concat(down);
        }
        // what b is to a, e.g. "uncle", "second cousin once removed"
        function fmBloodTerm(a, b, bl) {
            const N = fmG().N, g = N[b].gender, P = (m, f, n) => g === 'm' ? m : g === 'f' ? f : n, u = bl.u, d = bl.d;
            if (u === 0 && d === 0) return 'you';
            if (u === 0) return d === 1 ? P('son', 'daughter', 'child') : fmGreat(d - 2) + 'grand' + P('son', 'daughter', 'child');
            if (d === 0) return u === 1 ? P('father', 'mother', 'parent') : fmGreat(u - 2) + 'grand' + P('father', 'mother', 'parent');
            if (u === 1 && d === 1) {
                const pa = N[a].parents, pb = N[b].parents, shared = pa.filter(p => pb.includes(p)).length;
                return (shared === 1 && (pa.length === 2 || pb.length === 2) ? 'half-' : '') + P('brother', 'sister', 'sibling');
            }
            if (u === 1) return d === 2 ? P('nephew', 'niece', 'niece or nephew') : fmGreat(d - 3) + 'grand' + P('nephew', 'niece', 'niece or nephew');
            if (d === 1) return fmGreat(u - 2) + P('uncle', 'aunt', 'aunt or uncle');
            const n = Math.min(u, d) - 1, r = Math.abs(u - d);
            return fmOrd(n) + ' cousin' + (r === 0 ? '' : r === 1 ? ' once removed' : r === 2 ? ' twice removed' : ' ' + r + ' times removed');
        }
        // full relation: { term, kind:'self'|'spouse'|'blood'|'inlaw', path:[ids], t, bl?, lvl }
        function fmRel(a, b) {
            const N = fmG().N; if (!N[a] || !N[b]) return null;
            if (a === b) return { term: 'you', kind: 'self', path: [a], t: 0, lvl: 0 };
            if (N[a].spouse === b || N[b].spouse === a) { const g = N[b].gender; return { term: g === 'm' ? 'husband' : g === 'f' ? 'wife' : 'spouse', kind: 'spouse', path: [a, b], t: 1, lvl: 0 }; }
            const bl = fmBlood(a, b);
            if (bl) return { term: fmBloodTerm(a, b, bl), kind: 'blood', bl, path: fmBloodPath(a, b, bl), t: bl.t, lvl: bl.d - bl.u };
            const g = N[b].gender, P = (m, f, n) => g === 'm' ? m : g === 'f' ? f : n;
            const sa = N[a].spouse;
            if (sa && sa !== b) {   // b is a relative of my spouse
                const b2 = fmBlood(sa, b);
                if (b2) {
                    const t = fmBloodTerm(sa, b, b2);
                    const term = /^(father|mother|parent|brother|sister|sibling|half-brother|half-sister|half-sibling)$/.test(t) ? t.replace('half-', '') + '-in-law' : /^(son|daughter|child)$/.test(t) ? 'step' + t : 'spouse\'s ' + t;
                    return { term, kind: 'inlaw', path: [a, sa].concat(fmBloodPath(sa, b, b2).slice(1)), t: 2 + b2.t, lvl: b2.d - b2.u };
                }
            }
            const sb = N[b].spouse;
            if (sb && sb !== a) {   // b is the spouse of one of my relatives
                const b3 = fmBlood(a, sb);
                if (b3) {
                    const t = fmBloodTerm(a, sb, b3);
                    const term = /^(brother|sister|sibling|half-brother|half-sister|half-sibling)$/.test(t) ? P('brother-in-law', 'sister-in-law', 'sibling-in-law') : /^(son|daughter|child)$/.test(t) ? P('son-in-law', 'daughter-in-law', 'child-in-law') : /^(uncle|aunt|aunt or uncle)$/.test(t) ? P('uncle', 'aunt', 'aunt or uncle') : 'spouse of your ' + t;
                    return { term, kind: 'inlaw', path: fmBloodPath(a, sb, b3).concat([b]), t: 2 + b3.t, lvl: b3.d - b3.u };
                }
            }
            return null;
        }
        const fmLabel = u => { if (u === fmMe()) return 'You'; const r = fmRel(fmMe(), u); return r ? 'Your ' + r.term : ''; };
        // one line explaining *how*, e.g. "Your father's brother"
        function fmHow(a, b, r) {
            if (!r || r.kind !== 'blood') return '';
            const N = fmG().N, bl = r.bl, p = r.path, g = N[b].gender;
            const t = x => { const q = fmRel(a, x); return q ? q.term : ''; };
            if (bl.d === 1 && bl.u === 2) return 'Your ' + t(p[1]) + '\'s ' + (g === 'm' ? 'brother' : g === 'f' ? 'sister' : 'sibling');
            if (bl.u === 1 && bl.d === 2) return 'Your ' + t(p[p.length - 2]).replace(/^half-/, '') + '\'s ' + (g === 'm' ? 'son' : g === 'f' ? 'daughter' : 'child');
            if (bl.u === 2 && bl.d === 2) return 'Child of your ' + t(p[1]) + '\'s sibling';
            return '';
        }

        // ---------- small helpers ----------
        const fmNodeIds = () => Object.keys(fmG().N);
        const fmIsKin = id => String(id).indexOf('k_') === 0;
        function fmLevelName(l) {
            return { '-3': 'Great-grandparents', '-2': 'Grandparents', '-1': 'Parents, uncles and aunts', '0': 'Your generation', '1': 'Children', '2': 'Grandchildren' }[String(l)] || (l < -3 ? 'Earlier generations' : 'Later generations');
        }
        function fmCountry(id) { const c = String((fmG().N[id] || {}).city || '').split(',').map(s => s.trim()).filter(Boolean); return c.length > 1 ? c[c.length - 1].toLowerCase() : ''; }
        function fmIsAbroad(id) { const mine = fmCountry(fmMe()), c = fmCountry(id); return !!(mine && c && mine !== c); }
        function fmChipMatch(id, f) {
            if (f === 'all') return true;
            const r = fmRel(fmMe(), id);
            if (f === 'close') return !!(r && r.t <= 2) || (r && r.kind === 'spouse');
            if (f === 'abroad') return fmIsAbroad(id);
            if (f === 'elders') return fmElders().includes(id);
            return true;
        }
        const fmShield = id => (fmIsKin(id) ? '' : (fmVerified(id) ? '<i class="fa-solid fa-shield-halved rt-sh"></i>' : ''));
        function fmRowSub(id) {
            const N = fmG().N[id] || {}, l = fmLabel(id) || 'Not linked yet';
            return fmEsc(l + (N.city ? ' · ' + N.city : '') + (N.dead ? ' · In memory' : ''));
        }

        // ---------- tree layout ----------
        function fmTreeData() {
            const me = fmMe(), G = fmG(), N = G.N, ids = new Set(), lvl = {};
            if (N[me]) ids.add(me);
            Object.keys(N).forEach(id => { if (id === me) return; const r = fmRel(me, id); if (r && r.kind === 'blood' && r.t <= 4) ids.add(id); });
            Array.from(ids).forEach(id => { const s = N[id].spouse; if (s && N[s]) ids.add(s); });
            ids.forEach(id => { const r = fmRel(me, id); if (r && r.lvl >= -3 && r.lvl <= 2) lvl[id] = r.lvl; });
            const rows = {};
            Object.keys(lvl).forEach(id => { (rows[lvl[id]] = rows[lvl[id]] || []).push(id); });
            const keys = Object.keys(rows).map(Number).sort((a, b) => a - b);
            let prevPos = {};
            const out = [];
            keys.forEach(L => {
                const used = new Set(), units = [];
                rows[L].forEach(id => {
                    if (used.has(id)) return;
                    used.add(id); const u = [id], s = N[id].spouse;
                    if (s && rows[L].includes(s) && !used.has(s)) { used.add(s); u.push(s); }
                    units.push(u);
                });
                const key = u => { const ps = []; u.forEach(id => N[id].parents.forEach(p => { if (p in prevPos) ps.push(prevPos[p]); })); return ps.length ? ps.reduce((a, b) => a + b, 0) / ps.length : 1e6; };
                units.sort((a, b) => (key(a) - key(b)) || fmNodeName(a[0]).localeCompare(fmNodeName(b[0])));
                const flat = []; units.forEach(u => u.forEach(id => flat.push(id)));
                const pos = {}; flat.forEach((id, i) => { pos[id] = i; });
                prevPos = pos;
                out.push({ lvl: L, ids: flat });
            });
            const shown = new Set(Object.keys(lvl));
            let related = 0; Object.keys(N).forEach(id => { if (id !== me && fmRel(me, id)) related++; });
            return { rows: out, shown, hidden: Math.max(0, related - (shown.size - (shown.has(me) ? 1 : 0))), related };
        }
        const fmNodeName = id => fmIsKin(id) ? ((fm.kin[id] || {}).name || 'Relative') : fmName(id);
        function fmTreeNode(id, f) {
            const me = id === fmMe(), lab = me ? 'You' : (fmLabel(id) || ''), dim = f !== 'all' && !fmChipMatch(id, f);
            const nm = fmNodeName(id).split(' ').slice(0, 2).join(' ');
            const av = fmAv(id, 48);
            return '<div class="rt-n' + (me ? ' me' : '') + (dim ? ' dim' : '') + '" data-id="' + fmEsc(id) + '" data-fm="chain:' + fmEsc(id) + '"><div class="rt-av">' + av + '</div><b>' + fmEsc(nm) + fmShield(id) + '</b><small>' + fmEsc(lab) + '</small></div>';
        }
        function fmDrawTreeLines() {
            const cv = document.getElementById('rtCanvas'), svg = document.getElementById('rtSvg'); if (!cv || !svg) return;
            const N = fmG().N, cr = cv.getBoundingClientRect(), pt = {};
            cv.querySelectorAll('.rt-n').forEach(el => { const a = el.querySelector('.rt-av').getBoundingClientRect(); pt[el.dataset.id] = { x: a.left + a.width / 2 - cr.left, top: a.top - cr.top, bot: a.bottom - cr.top, mid: a.top + a.height / 2 - cr.top, l: a.left - cr.left, r: a.right - cr.left }; });
            const d = [], done = new Set();
            Object.keys(pt).forEach(id => {
                const s = N[id].spouse;
                if (s && pt[s] && !done.has(s)) { done.add(id); const a = pt[id], b = pt[s]; if (Math.abs(a.mid - b.mid) < 4) d.push('<path d="M' + Math.min(a.r, b.r) + ' ' + a.mid + ' H' + Math.max(a.l, b.l) + '" stroke-dasharray="' + (N[id].parents.length || N[s].parents.length ? '0' : '3 4') + '"/>'); }
            });
            Object.keys(pt).forEach(id => {
                const ps = N[id].parents.filter(p => pt[p]); if (!ps.length) return;
                const c = pt[id]; let px, py;
                if (ps.length === 2 && Math.abs(pt[ps[0]].mid - pt[ps[1]].mid) < 4) { px = (pt[ps[0]].x + pt[ps[1]].x) / 2; py = pt[ps[0]].mid; } else { px = pt[ps[0]].x; py = pt[ps[0]].bot; }
                const my = c.top - 12 - (Math.round(px / 7) % 3) * 6;
                d.push('<path d="M' + px + ' ' + py + ' V' + my + ' H' + c.x + ' V' + c.top + '"/>');
            });
            svg.setAttribute('width', cv.scrollWidth); svg.setAttribute('height', cv.scrollHeight);
            svg.innerHTML = d.join('');
        }

        // ====================================================================
        //  SCREEN: family tree (Tree | List)
        // ====================================================================
        function fmTreeUi() { return fm.ui.tr2 = fm.ui.tr2 || { view: 'tree', f: 'all', q: '' }; }
        FS.tree = function () {
            const u = fmTreeUi(), me = fmMe(); fmWarm(Object.keys(fm.mem));
            const T = fmTreeData();
            const seg = '<div class="rt-seg ' + (u.view === 'tree' ? 'l' : 'r') + '"><span class="' + (u.view === 'tree' ? 'on' : '') + '" data-fm="trview:tree">' + fmIc('sitemap') + 'Tree</span><span class="' + (u.view === 'list' ? 'on' : '') + '" data-fm="trview:list">' + fmIc('list') + 'List</span></div>';
            const chips = '<div class="fm-chips nowrap rt-chips">' + [['all', 'Everyone'], ['close', 'Close family'], ['abroad', 'Abroad'], ['elders', 'Elders']].map(c => fmChip(c[1], u.f === c[0], 'trf:' + c[0])).join('') + '</div>';
            const pend = (fm.jr || []).filter(r => r.status === 'pending' && r.id !== me);
            const banner = pend.length ? '<div class="fm-card rt-banner" data-fm="joinreqs"><span class="rt-bi">' + fmIc('user-plus') + '</span><div class="fm-n"><b>' + pend.length + (pend.length === 1 ? ' person wants' : ' people want') + ' to join</b><span>Vouch for relatives you know</span></div>' + fmIc('chevron-right', 'color:var(--mu)') + '</div>' : '';
            let body = '';
            if (!fmG().N[me] || !fmFam(me).chain) {
                body = fmCard('<div class="fm-note" style="font-size:14px;line-height:1.5">Add your parents and spouse so your family can grow around you.</div><div style="height:12px"></div>' + fmBtn('Set up my family line', 'pri', 'go:myline', 'user-pen'));
            } else if (u.view === 'tree') {
                const rows = T.rows.map(r => '<div class="rt-rowlab">' + fmEsc(fmLevelName(r.lvl)) + '</div><div class="rt-row">' + r.ids.map(id => fmTreeNode(id, u.f)).join('') + '</div>').join('');
                body = '<div class="rt-scroll"><div class="rt-canvas" id="rtCanvas"><svg id="rtSvg" class="rt-svg"></svg>' + rows + '</div></div>' + (T.hidden ? '<div class="rt-more" data-fm="trview:list">' + T.hidden + ' more relatives · see all in List</div>' : '');
            } else {
                const q = u.q.toLowerCase(), groups = {}, un = [];
                fmNodeIds().forEach(id => {
                    if (id === me) return;
                    if (q && !(fmNodeName(id) + ' ' + fmLabel(id)).toLowerCase().includes(q)) return;
                    if (!fmChipMatch(id, u.f)) return;
                    const r = fmRel(me, id); if (!r) { un.push(id); return; }
                    const L = Math.max(-4, Math.min(3, r.lvl)); (groups[L] = groups[L] || []).push(id);
                });
                const row = id => { const n = fmG().N[id]; const el = fmElders().includes(id); return '<div class="fm-prow rt-lrow" data-fm="chain:' + fmEsc(id) + '">' + fmAv(id, 48) + '<div class="fm-n"><b>' + fmEsc(fmNodeName(id)) + fmShield(id) + '</b><span><em>' + fmEsc(fmLabel(id) || 'Not linked yet') + '</em>' + (n.city ? ' · ' + fmEsc(n.city) : '') + '</span></div>' + (el ? '<span class="rt-tag">Elder</span>' : '') + '</div>'; };
                let h = '<div class="fm-search rt-search">' + fmIc('magnifying-glass') + '<input data-fm-in="trq" placeholder="Search ' + T.related + ' relatives" value="' + fmEsc(u.q) + '"></div>';
                Object.keys(groups).map(Number).sort((a, b) => a - b).forEach(L => { h += '<div class="rt-sec">' + fmEsc(fmLevelName(L)) + ' · ' + groups[L].length + '</div><div class="rt-list">' + groups[L].sort((a, b) => fmNodeName(a).localeCompare(fmNodeName(b))).map(row).join('') + '</div>'; });
                if (un.length) h += '<div class="rt-sec">Not linked yet · ' + un.length + '</div><div class="rt-list">' + un.slice(0, 60).map(row).join('') + '</div>';
                if (!Object.keys(groups).length && !un.length) h += '<div class="fm-note" style="padding:28px;text-align:center">No one found</div>';
                body = h;
            }
            const foot = '<div class="rt-foot"><div class="fm-btns">' + fmBtn('Find on tree', 'sec', 'trfind', 'magnifying-glass') + fmBtn('Add relative', 'pri', 'addkin', 'user-plus', 'flex:1.4') + '</div></div>';
            return fmHd('Family tree', T.related + (T.related === 1 ? ' relative' : ' relatives'), seg) + chips + banner + body + '<div style="height:104px"></div>' + foot;
        };
        FA.trview = v => { fmTreeUi().view = v; fmRender(false, true); };
        FA.trf = f => { fmTreeUi().f = f; fmRender(true); };
        FA.trfind = () => {
            fmOpenPick('Find on tree', fmNodeIds(), null, id => {
                const u = fmTreeUi(); u.view = 'tree'; fmRender(false, true);
                setTimeout(() => { const el = document.querySelector('.rt-n[data-id="' + id.replace(/"/g, '') + '"]'); if (el) { el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'smooth' }); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1800); } else showToast('Not on the tree view yet. Try the List.', 'fa-circle-info'); }, 60);
            });
        };

        // ---------- sheet: chain of faces ----------
        function fmChainSheet(s) {
            const id = s.id, me = fmMe(), N = fmG().N[id]; if (!N) return '<div class="fm-pad fm-note">This person is no longer here.</div>';
            fmWarm([id]);
            const r = id === me ? { term: 'you', path: [me], kind: 'self' } : fmRel(me, id);
            const how = r && id !== me ? fmHow(me, id, r) : '';
            const chain = r && r.path.length > 1 ? (function () {
                let p = r.path.slice(); if (p.length > 5) p = [p[0], p[1], '…', p[p.length - 2], p[p.length - 1]];
                return '<div class="fm-card rt-chain" style="margin:14px 0 6px">' + p.map((x, i) => (x === '…' ? '<span class="rt-dots">…</span>' : '<div class="rt-cn">' + fmAv(x, 46) + '<small>' + fmEsc(x === me ? 'You' : fmNodeName(x).split(' ')[0]) + '</small></div>') + (i < p.length - 1 ? fmIc('chevron-right', 'color:#B8A06A;font-size:12px;margin-top:-16px') : '')).join('') + '</div>';
            })() : '';
            const el = fmElders().includes(id) ? '<span class="rt-tag">Elder</span>' : '';
            const kv = (ic, k, v) => '<div class="fm-prow" style="cursor:default;padding:6px 0">' + fmIc(ic, 'color:#E3C48D;width:22px;text-align:center') + '<div class="fm-n"><span style="margin:0">' + k + '</span><b style="font-weight:500">' + v + '</b></div></div>';
            const mem = !fmIsKin(id);
            return '<div class="fm-sh-h"><b></b><i class="fa-solid fa-xmark" data-fm="sheetx"></i></div><div class="fm-pad" style="text-align:center">' +
                '<div style="display:flex;justify-content:center">' + fmAv(id, 84) + '</div>' +
                '<div style="font-size:19px;font-weight:700;margin-top:12px">' + fmEsc(fmNodeName(id)) + fmShield(id) + '</div><div style="margin-top:6px">' + el + (N.dead ? '<span class="rt-tag">In memory</span>' : '') + '</div>' +
                (id === me ? '' : '<div class="fm-note" style="margin-top:14px">To you, ' + fmEsc(fmNodeName(id).split(' ')[0]) + ' is</div><div style="font-size:21px;font-weight:700;color:#E3C48D;margin-top:2px">' + fmEsc(r ? fmCap('Your ' + r.term) : 'Not linked yet') + '</div>' + (how ? '<div class="fm-note" style="margin-top:3px">' + fmEsc(how) + '</div>' : '')) +
                chain + '</div><div class="fm-pad">' +
                (N.city ? kv('location-dot', 'Lives in', fmEsc(N.city)) : '') +
                (mem ? kv('user-check', 'Status', fmVerified(id) ? 'Verified family member' : 'Not verified yet') : kv('user-clock', 'Added by', fmEsc(fmNodeName((fm.kin[id] || {}).addedBy || '') || 'a relative'))) +
                '<div class="fm-btns" style="padding:8px 0 0">' + (mem && id !== me ? fmBtn('Message', 'pri', 'msg:' + fmEsc(id), 'message', 'flex:1.3') : '') + fmBtn(id === me ? 'Edit my family line' : 'Calculate', 'sec', id === me ? 'sheetgo:myline' : 'calcwith:' + fmEsc(id), id === me ? 'user-pen' : 'calculator') + '</div></div>';
        }
        FA.chain = id => { fm.sheet = { type: 'chain', id }; fmRender(true); };
        FA.msg = id => { fm.sheet = null; fmRender(true); try { const url = 'chat-interior.html?with=' + encodeURIComponent(id); if (window.NexusRouter && NexusRouter.navigateTo) NexusRouter.navigateTo(url); else location.href = url; } catch (e) {} };
        FA.sheetgo = s => { fm.sheet = null; fmGo(s); };
        FA.calcwith = id => { fm.sheet = null; fm.ui.rc = { a: fmMe(), b: id }; fmGo('relate'); };

        // ====================================================================
        //  SCREEN: relationship calculator
        // ====================================================================
        FS.relate = function () {
            const rc = fm.ui.rc = fm.ui.rc || { a: fmMe(), b: '' };
            fmWarm(fmNodeIds());
            const pick = (lab, id, act) => '<div class="fm-card rt-pick" data-fm="' + act + '"><span class="rt-pl">' + lab + '</span>' + (id ? fmAv(id, 44) + '<div class="fm-n"><b>' + fmEsc(id === fmMe() ? 'You' : fmNodeName(id)) + '</b><span>' + fmEsc(id === fmMe() ? fmNodeName(id) : (fmLabel(id) || 'Not linked yet')) + '</span></div>' : '<div class="fm-n"><b style="color:var(--mu);font-weight:500">Choose a person</b></div>') + fmIc('chevron-right', 'color:var(--mu)') + '</div>';
            let res = '';
            if (rc.a && rc.b && rc.a !== rc.b) {
                const r = fmRel(rc.a, rc.b), an = fmNodeName(rc.a).split(' ')[0], bn = fmNodeName(rc.b).split(' ')[0];
                if (!r) res = fmCard('<div style="text-align:center;padding:10px 0"><div style="font-size:18px;font-weight:700">No link found yet</div><div class="fm-note" style="margin-top:6px">' + fmEsc(an) + ' and ' + fmEsc(bn) + ' are not connected on the tree. Add a parent or a spouse to join the two branches.</div></div>');
                else {
                    const meA = rc.a === fmMe(), head = meA ? fmEsc(bn) + ' is your' : fmEsc(bn) + ' is ' + fmEsc(an) + '\'s';
                    let p = r.path.slice(); if (p.length > 6) p = p.slice(0, 3).concat(['…']).concat(p.slice(-2));
                    const chain = '<div class="rt-chain-row">' + p.map((x, i) => (x === '…' ? '<span class="rt-dots">…</span>' : '<div class="rt-cn">' + fmAv(x, 44) + '<small>' + fmEsc(fmNodeName(x).split(' ')[0]) + '</small></div>') + (i < p.length - 1 ? fmIc('chevron-right', 'color:#B8A06A;font-size:12px;margin-top:-16px') : '')).join('') + '</div>';
                    const how = r.kind === 'blood' ? fmHow(rc.a, rc.b, r) : '';
                    res = fmCard('<div style="text-align:center"><div class="fm-note">' + head + '</div><div class="rt-term">' + fmEsc(fmCap(r.term)) + '</div>' + (how ? '<div class="fm-note" style="margin-top:4px">' + fmEsc(how) + '</div>' : '') + '<div class="rt-hr"></div>' + chain + '</div>');
                    const anc = r.kind === 'blood' && r.bl.x !== rc.a && r.bl.x !== rc.b ? fmNodeName(r.bl.x) + ' (' + fmEsc(((fmRel(rc.a, r.bl.x) || {}).term) || 'ancestor') + ')' : (r.kind === 'blood' ? 'One of them is the other\'s ancestor' : r.kind === 'spouse' ? 'Married' : 'Connected by marriage');
                    const gen = r.kind === 'blood' ? Math.abs(r.bl.u - r.bl.d) : Math.abs(r.lvl);
                    const close = r.t <= 3 ? 'Close family' : r.t <= 5 ? 'Extended family' : 'Distant relatives';
                    const kv = (ic, k, v) => '<div class="fm-prow" style="cursor:default;padding:6px 0">' + fmIc(ic, 'color:#E3C48D;width:22px;text-align:center') + '<div class="fm-n"><span style="margin:0">' + k + '</span><b style="font-weight:500">' + v + '</b></div></div>';
                    res += '<div class="fm-pad">' + kv('people-group', 'Common ancestor', fmEsc(anc)) + kv('layer-group', 'Distance', (gen === 0 ? 'Same generation' : gen + (gen === 1 ? ' generation apart' : ' generations apart')) + ' · ' + r.t + (r.t === 1 ? ' step' : ' steps')) + kv('heart', 'Closeness', close) + '</div>';
                }
            } else res = '<div class="fm-note" style="padding:26px 30px;text-align:center">Choose two people to see how they are related.</div>';
            const foot = '<div class="rt-foot"><div class="fm-btns">' + fmBtn('Share', 'sec', 'rcshare', 'share-nodes') + fmBtn('Show on tree', 'pri', 'rctree', 'sitemap', 'flex:1.4') + '</div></div>';
            return fmHd('Relationship calculator', 'How are two relatives connected?') + '<div style="padding-top:6px">' + pick('From', rc.a, 'rcpick:a') + '<div class="rt-swap"><span data-fm="rcswap">' + fmIc('arrows-up-down') + '</span></div>' + pick('To', rc.b, 'rcpick:b') + '</div>' + res + '<div style="height:96px"></div>' + foot;
        };
        FA.rcpick = k => fmOpenPick(k === 'a' ? 'From' : 'To', fmNodeIds(), fm.ui.rc[k], id => { fm.ui.rc[k] = id; fmRender(true); });
        FA.rcswap = () => { const r = fm.ui.rc; const t = r.a; r.a = r.b; r.b = t; fmRender(true); };
        FA.rctree = () => { fmTreeUi().view = 'tree'; fmGo('tree'); };
        FA.rcshare = () => {
            const rc = fm.ui.rc; if (!rc || !rc.a || !rc.b) return;
            const r = fmRel(rc.a, rc.b); if (!r) return showToast('No link found yet', 'fa-circle-info');
            const txt = fmNodeName(rc.b) + ' is ' + (rc.a === fmMe() ? 'my' : fmNodeName(rc.a) + '\'s') + ' ' + r.term + ' (' + (groupData && groupData.name || 'our family') + ')';
            try { if (navigator.share) navigator.share({ text: txt }); else { navigator.clipboard.writeText(txt); showToast('Copied', 'fa-copy'); } } catch (e) {}
        };

        // ====================================================================
        //  SCREEN: my family line (gender, parents, spouse, city, birth year, findable)
        // ====================================================================
        FS.myline = function () {
            const me = fmMe(), f = fmFam(me), N = fmG().N[me] || {};
            const row = (ic, k, id, act, clear) => '<div class="fm-prow rt-lrow" data-fm="' + act + '">' + (id ? fmAv(id, 44) : '<span class="rt-ph">' + fmIc(ic) + '</span>') + '<div class="fm-n"><b>' + fmEsc(id ? fmNodeName(id) : 'Not added') + '</b><span>' + k + '</span></div>' + (id ? '<span class="rt-x" data-fm="' + clear + '">' + fmIc('xmark') + '</span>' : fmIc('chevron-right', 'color:var(--mu)')) + '</div>';
            const gender = '<div class="fm-chips">' + [['m', 'Male'], ['f', 'Female']].map(g => fmChip(g[1], f.gender === g[0], 'mygender:' + g[0])).join('') + '</div>';
            return fmHd('Your family line', 'So relatives can find their place around you') +
                fmCard(fmLab('Gender') + gender) +
                fmCard(fmLab('Your parents and spouse') + row('user', 'Father', f.father, 'mylink:father', 'myclear:father') + row('user', 'Mother', f.mother, 'mylink:mother', 'myclear:mother') + row('ring', 'Spouse', f.spouse, 'mylink:spouse', 'myclear:spouse') + '<div class="fm-note" style="margin-top:8px">Not on Nexus? <span class="rt-link" data-fm="addkin">Add them as a relative</span> and link them here.</div>') +
                fmCard(fmLab('About you') + '<input class="fm-in" data-fm-in="mycity" placeholder="City, Country (for example: Boston, United States)" value="' + fmEsc(f.city || '') + '"><input class="fm-in" data-fm-in="myborn" inputmode="numeric" placeholder="Year of birth" value="' + fmEsc(f.birthYear || '') + '">') +
                fmCard('<div class="fm-prow" style="cursor:default;padding:0"><div class="fm-n"><b>Let relatives find me</b><span>Show me in Family Finder to people who may be related</span></div><div class="rt-sw ' + (f.findable ? 'on' : '') + '" data-fm="myfind"></div></div>') +
                '<div class="fm-btns" style="padding-bottom:24px">' + fmBtn('Done', 'pri', 'back', 'check') + '</div>';
        };
        FA.mygender = async g => { try { await fmSaveFam({ gender: g }); } catch (e) { showToast('Could not save', 'fa-triangle-exclamation'); } fmRender(true); };
        FA.myfind = async () => { try { await fmSaveFam({ findable: !fmFam(fmMe()).findable }); } catch (e) { showToast('Could not save', 'fa-triangle-exclamation'); } fmRender(true); };
        FA.myclear = async k => { try { await fmSaveFam({ [k]: '' }); } catch (e) { showToast('Could not save', 'fa-triangle-exclamation'); } fmRender(true); };
        FA.mylink = k => {
            const items = fmNodeIds().filter(id => id !== fmMe());
            fmOpenPick(k === 'father' ? 'Your father' : k === 'mother' ? 'Your mother' : 'Your spouse', items, fmFam(fmMe())[k], async id => {
                try { await fmSaveFam({ [k]: id }); } catch (e) { showToast('Could not save', 'fa-triangle-exclamation'); }
                fmRender(true);
            });
        };
        const fmSaveLater = (k, v) => { clearTimeout(fm._sl); fm._sl = setTimeout(() => { fmSaveFam({ [k]: v }).catch(() => {}); }, 700); };

        // ---------- sheet: add a relative who is not on Nexus ----------
        FA.addkin = () => { fm.ui.ak = { name: '', gender: 'm', rel: 'father', anchor: fmMe(), born: '', dead: false, busy: false }; fm.sheet = { type: 'addkin' }; fmRender(true); };
        function fmAddKinSheet() {
            const a = fm.ui.ak; if (!a) return '';
            const rels = [['father', 'Father'], ['mother', 'Mother'], ['spouse', 'Spouse'], ['child', 'Child'], ['sibling', 'Brother or sister']];
            const aName = a.anchor === fmMe() ? 'you' : fmNodeName(a.anchor);
            return '<div class="fm-sh-h"><b>Add a relative</b><i class="fa-solid fa-xmark" data-fm="sheetx"></i></div><div class="fm-pad">' +
                '<div class="fm-note" style="margin-bottom:6px">For someone who is not on Nexus, for example a grandparent who has passed away.</div>' +
                '<input class="fm-in" data-fm-in="kinname" placeholder="Full name" value="' + fmEsc(a.name) + '">' +
                '<div class="fm-note" style="margin:12px 0 6px">Gender</div><div class="fm-chips">' + [['m', 'Male'], ['f', 'Female']].map(g => fmChip(g[1], a.gender === g[0], 'kingender:' + g[0])).join('') + '</div>' +
                '<div class="fm-note" style="margin:12px 0 6px">This person is the ' + '<span style="color:#E3C48D">' + fmEsc(({ father: 'father', mother: 'mother', spouse: 'spouse', child: 'child', sibling: 'brother or sister' })[a.rel]) + '</span> of</div>' +
                '<div class="fm-prow rt-lrow" data-fm="kinanchor" style="padding:4px 0">' + fmAv(a.anchor, 40) + '<div class="fm-n"><b>' + fmEsc(a.anchor === fmMe() ? 'You' : fmNodeName(a.anchor)) + '</b><span>Tap to change</span></div>' + fmIc('chevron-right', 'color:var(--mu)') + '</div>' +
                '<div class="fm-chips" style="margin-top:8px">' + rels.map(r => fmChip(r[1], a.rel === r[0], 'kinrel:' + r[0])).join('') + '</div>' +
                '<input class="fm-in" data-fm-in="kinborn" inputmode="numeric" placeholder="Year of birth (optional)" value="' + fmEsc(a.born) + '">' +
                '<div class="fm-prow" style="padding:12px 0 4px;cursor:default"><div class="fm-n"><b style="font-weight:500">Has passed away</b></div><div class="rt-sw ' + (a.dead ? 'on' : '') + '" data-fm="kindead"></div></div>' +
                '<div class="fm-btns" style="padding-top:6px">' + fmBtn('Cancel', 'sec', 'sheetx') + '<div class="fm-btn pri' + (a.busy || a.name.trim().length < 2 ? ' off' : '') + '" data-fm="kinsave">Add relative</div></div></div>';
        }
        FA.kingender = g => { fm.ui.ak.gender = g; fmRender(true); };
        FA.kinrel = r => { fm.ui.ak.rel = r; if (r === 'father') fm.ui.ak.gender = 'm'; if (r === 'mother') fm.ui.ak.gender = 'f'; fmRender(true); };
        FA.kindead = () => { fm.ui.ak.dead = !fm.ui.ak.dead; fmRender(true); };
        FA.kinanchor = () => {
            const items = fmNodeIds().filter(id => id === fmMe() || fmIsKin(id));
            const keep = fm.ui.ak;
            fm.sheet = null; fmOpenPick('Who is this person related to?', items, keep.anchor, id => { fm.ui.ak = keep; keep.anchor = id; fm.sheet = { type: 'addkin' }; fmRender(true); });
        };
        FA.kinsave = async () => {
            const a = fm.ui.ak; if (!a || a.busy || a.name.trim().length < 2) return;
            a.busy = true; fmRender(true);
            try {
                const me = fmMe(), id = 'k_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
                const kin = { name: a.name.trim().slice(0, 60), gender: a.gender, addedBy: me, createdAt: FieldValue.serverTimestamp(), deceased: !!a.dead };
                if (+a.born >= 1500 && +a.born <= new Date().getFullYear()) kin.birthYear = +a.born;
                const anchor = a.anchor, aIsKin = fmIsKin(anchor), N = fmG().N[anchor] || {};
                const setAnchor = async patch => { if (aIsKin) await groupRef().collection('famKin').doc(anchor).set(patch, { merge: true }); else await fmSaveFam(patch); };
                if (a.rel === 'child') { kin[a.gender === 'f' ? 'mother' : 'father'] = anchor; if (N.spouse) kin[(fmG().N[N.spouse] || {}).gender === 'f' ? 'mother' : 'father'] = N.spouse; }
                if (a.rel === 'sibling') { if (N.parents && N.parents[0]) { const p = fmG().N[N.parents[0]]; kin[p.gender === 'f' ? 'mother' : 'father'] = p.id; } if (N.parents && N.parents[1]) { const p = fmG().N[N.parents[1]]; kin[p.gender === 'f' ? 'mother' : 'father'] = p.id; } }
                if (a.rel === 'spouse') kin.spouse = anchor;
                await groupRef().collection('famKin').doc(id).set(kin);
                fm.kin[id] = Object.assign({}, kin, { createdAt: null }); fm.gver++;
                if (a.rel === 'father') await setAnchor({ father: id });
                if (a.rel === 'mother') await setAnchor({ mother: id });
                if (a.rel === 'spouse') await setAnchor({ spouse: id });
                if (a.rel === 'sibling' && !(N.parents && N.parents.length)) showToast('Added. Add their parents to place them on the tree.', 'fa-circle-info');
                fm.gver++; fm.sheet = null;
            } catch (e) { console.warn('[family] kin', e); showToast('Could not add. ' + (e && e.code === 'permission-denied' ? 'Check the Firestore rules.' : 'Try again.'), 'fa-triangle-exclamation'); a.busy = false; }
            fmRender(true);
        };

        // ====================================================================
        //  SCREEN: Family Finder (possible relatives) + link requests
        // ====================================================================
        function fmFinderScore(id) {
            const me = fmMe(), N = fmG().N, A = fmFam(me), B = fmFam(id), why = [];
            let s = 0;
            const ca = (A.chain || []).map(x => String(x).trim().toLowerCase()), cb = (B.chain || []).map(x => String(x).trim().toLowerCase());
            if (ca[1] && ca[1] === cb[1]) { s += 40; why.push('Same family name'); }
            const shared = ca.slice(2).filter(x => x && cb.slice(2).includes(x));
            if (shared.length) { s += Math.min(60, shared.length * 30); why.push('Shares ' + shared.map(fmCap).join(' and ') + ' in the family line'); }
            const cityA = String(A.city || '').toLowerCase(), cityB = String(B.city || '').toLowerCase();
            if (cityA && cityA === cityB) { s += 12; why.push('Same city'); } else if (fmCountry(me) && fmCountry(me) === fmCountry(id)) { s += 4; }
            if (A.father && A.father === B.father) { s += 30; why.push('Same father'); }
            return { id, pct: Math.min(96, s), why: why.slice(0, 2).join(' · '), city: N[id] && N[id].city };
        }
        FS.finder = function () {
            const me = fmMe(), f = fmFam(me); fmWarm(Object.keys(fm.mem));
            const N = fmG().N;
            const cands = Object.keys(N).filter(id => id !== me && !fmIsKin(id) && !fmRel(me, id) && fmFam(id).findable).map(fmFinderScore).filter(x => x.pct >= 25).sort((a, b) => b.pct - a.pct).slice(0, 30);
            const sent = new Set((fm.lr || []).filter(x => x.from === me).map(x => x.to));
            const incoming = (fm.lr || []).filter(x => x.to === me && x.status === 'pending');
            const lvl = p => p >= 75 ? ['v', 'Very likely'] : p >= 50 ? ['l', 'Likely'] : ['p', 'Possible'];
            let h = fmHd('Family Finder', 'People who may be your relatives');
            h += '<div class="fm-card rt-banner" style="margin-top:4px">' + fmIc('eye-slash', 'color:#E3C48D') + '<div class="fm-note" style="color:#bdbdc3">Only people who turned on <b style="color:#fff">Let relatives find me</b> appear here. Nobody sees you until you both agree.</div></div>';
            h += '<div class="fm-card rt-banner"><div class="fm-n"><b>Let relatives find me</b><span>' + (f.findable ? 'On. You can appear in suggestions.' : 'Off. You will not appear in suggestions.') + '</span></div><div class="rt-sw ' + (f.findable ? 'on' : '') + '" data-fm="myfind"></div></div>';
            if (incoming.length) h += '<div class="rt-sec">Requests · ' + incoming.length + '</div><div class="rt-list">' + incoming.map(x => { fmWarm([x.from]); return '<div class="fm-prow rt-lrow" style="cursor:default">' + fmAv(x.from, 48) + '<div class="fm-n"><b>' + fmEsc(fmNodeName(x.from)) + '</b><span>Says you are their ' + fmEsc(({ child: 'son or daughter', sibling: 'brother or sister' })[x.type] || x.type) + '</span></div><span class="rt-sb g" data-fm="lrno:' + fmEsc(x.id) + '">Decline</span><span class="rt-sb" data-fm="lryes:' + fmEsc(x.id) + '">Accept</span></div>'; }).join('') + '</div>';
            h += '<div class="fm-card rt-banner" data-fm="go:myline"><span class="rt-bi">' + fmIc('plus') + '</span><div class="fm-n"><b>Add more ancestors</b><span>More names make better matches</span></div>' + fmIc('chevron-right', 'color:var(--mu)') + '</div>';
            h += '<div class="rt-sec">Suggestions · ' + cands.length + '</div>';
            if (!cands.length) h += '<div class="fm-note" style="padding:20px 30px;text-align:center">No suggestions yet. Add your parents and family name, and check back later.</div>';
            h += '<div class="rt-list">' + cands.map(c => { const L = lvl(c.pct), p = c.pct; return '<div class="fm-prow rt-lrow rt-find" style="cursor:default">' + fmAv(c.id, 48) + '<div class="fm-n"><div style="display:flex;align-items:center;gap:8px"><b style="display:inline">' + fmEsc(fmNodeName(c.id)) + '</b><span class="rt-tag ' + L[0] + '">' + L[1] + '</span></div><span>' + fmEsc(c.why || 'Possible match') + '</span><span>' + fmEsc(c.city || '') + '</span></div><div class="rt-fr"><div class="rt-ring" style="background:conic-gradient(#E3C48D ' + (p * 3.6) + 'deg,#262626 0)"><i>' + p + '%</i></div>' + (sent.has(c.id) ? '<span class="rt-sb g">Sent</span>' : '<span class="rt-sb" data-fm="connect:' + fmEsc(c.id) + '">Connect</span>') + '</div></div>'; }).join('') + '</div>';
            return h + '<div style="height:30px"></div>';
        };
        FA.connect = id => { fm.sheet = { type: 'link', id }; fmRender(true); };
        function fmLinkSheet(s) {
            const opt = (k, t, sub) => '<div class="fm-prow rt-lrow" data-fm="linkdo:' + k + '"><div class="fm-n"><b>' + t + '</b><span>' + sub + '</span></div>' + fmIc('chevron-right', 'color:var(--mu)') + '</div>';
            return '<div class="fm-sh-h"><b>How is ' + fmEsc(fmNodeName(s.id).split(' ')[0]) + ' related to you?</b><i class="fa-solid fa-xmark" data-fm="sheetx"></i></div><div class="fm-pad">' +
                opt('parent', 'Is my father or mother', 'Added to your family line right away') + opt('spouse', 'Is my husband or wife', 'Added to your family line right away') +
                opt('child', 'Is my son or daughter', 'They confirm it first') + opt('sibling', 'Is my brother or sister', 'They confirm it first') + '</div>';
        }
        FA.linkdo = async k => {
            const s = fm.sheet; if (!s) return; const id = s.id, me = fmMe(), g = (fmG().N[id] || {}).gender;
            fm.sheet = null;
            try {
                if (k === 'parent') await fmSaveFam(g === 'f' ? { mother: id } : { father: id });
                else if (k === 'spouse') await fmSaveFam({ spouse: id });
                else { await groupRef().collection('famLinkReqs').add({ from: me, to: id, type: k, status: 'pending', createdAt: FieldValue.serverTimestamp() }); showToast('Request sent', 'fa-paper-plane'); }
                fm.gver++;
            } catch (e) { showToast('Could not send. Try again.', 'fa-triangle-exclamation'); }
            fmRender(true);
        };
        FA.lryes = async id => {
            const r = (fm.lr || []).find(x => x.id === id); if (!r) return;
            try {
                const N = fmG().N, mine = N[fmMe()] || {}, sender = N[r.from] || {};
                if (r.type === 'child') {   // "you are my child": I record the sender as my father or mother
                    await fmSaveFam(sender.gender === 'f' ? { mother: r.from } : { father: r.from });
                } else {   // "you are my brother or sister": I take the sender's parents when I have none
                    const patch = {};
                    if (!(mine.parents || []).length) (sender.parents || []).forEach(pid => { patch[((N[pid] || {}).gender === 'f') ? 'mother' : 'father'] = pid; });
                    if (Object.keys(patch).length) await fmSaveFam(patch);
                }
                await groupRef().collection('famLinkReqs').doc(id).update({ status: 'accepted' });
                fm.gver++; showToast('Accepted', 'fa-user-check');
            } catch (e) { showToast('Could not save. Try again.', 'fa-triangle-exclamation'); }
            fmRender(true);
        };
        FA.lrno = async id => { try { await groupRef().collection('famLinkReqs').doc(id).update({ status: 'declined' }); } catch (e) {} fmRender(true); };

        // ====================================================================
        //  Join requests: relatives vouch, an elder approves
        // ====================================================================
        function fmJoinReqSheet() {
            const me = fmMe(), list = (fm.jr || []).filter(r => r.status === 'pending' && r.id !== me), canApprove = fmIsElder() || fmIsOwner() || (typeof nxIAmStaff === 'function' && nxIAmStaff());
            const card = r => {
                const f = r.fam || {}, v = Object.keys(r.vouches || {}), mine = !!(r.vouches || {})[me], n = v.length;
                const par = f.father || f.mother || '';
                const name = (f.chain || []).slice(0, 2).join(' ') || r.id;
                return '<div class="fm-card" style="margin:8px 0"><div class="fm-prow" style="cursor:default;padding-top:0"><span class="fm-av" style="--s:52px">' + (f.photo ? '<img src="' + fmEsc(f.photo) + '" alt="">' : '') + '<b>' + fmEsc(fmInitials(name)) + '</b></span><div class="fm-n"><b>' + fmEsc(name) + '</b><span>' + (par ? 'Says they are a child of ' + fmEsc(fmNodeName(par)) : 'No parent chosen') + '</span></div></div>' +
                    '<div class="fm-note" style="margin:2px 0 10px">Family line: ' + fmEsc((f.chain || []).join(' › ')) + '<br>' + n + ' of 2 vouches' + (r.viaKey ? ' · joined with a family key' : '') + '</div>' +
                    '<div class="fm-btns">' + (mine ? '<div class="fm-btn sec off">You vouched</div>' : fmBtn('Vouch', 'pri', 'jrv:' + fmEsc(r.id), 'user-check')) + (canApprove ? (n >= 2 ? fmBtn('Approve', 'pri', 'jra:' + fmEsc(r.id) + ':yes', 'check') : '<div class="fm-btn sec off">Needs 2 vouches</div>') + fmBtn('Decline', 'sec', 'jra:' + fmEsc(r.id) + ':no') : '') + '</div></div>';
            };
            return '<div class="fm-sh-h"><b>Join requests</b><i class="fa-solid fa-xmark" data-fm="sheetx"></i></div><div class="fm-pad">' + (list.length ? list.map(card).join('') : '<div class="fm-note" style="padding:24px;text-align:center">No requests right now.</div>') + '</div>';
        }
        FA.joinreqs = () => { fm.sheet = { type: 'joinreq' }; fmRender(true); };
        FA.jrv = async u => { try { await groupRef().collection('joinRequests').doc(u).update(new firebase.firestore.FieldPath('vouches', fmMe()), true); showToast('Thank you for vouching', 'fa-user-check'); } catch (e) { showToast('Could not save. Try again.', 'fa-triangle-exclamation'); } };
        FA.jra = async (u, yes) => {
            try { await groupRef().collection('joinRequests').doc(u).update({ status: yes === 'yes' ? 'approved' : 'declined', approvedBy: fmMe(), approvedAt: FieldValue.serverTimestamp() }); showToast(yes === 'yes' ? 'Approved. They can join now.' : 'Declined', 'fa-user-check'); }
            catch (e) { showToast('Could not save. Try again.', 'fa-triangle-exclamation'); }
        };

        // ====================================================================
        //  JOIN FLOW (new people): 1 family key or parent · 2 photo and name chain · 3 waiting · 4 you are in
        // ====================================================================
        function fmJn() { return fm.ui.jn = fm.ui.jn || { step: 1, key: '', q: '', parent: '', gender: '', first: '', father: '', family: '', grand: '', photo: '', busy: false, req: null }; }
        async function fmOpenJoin() {
            if (!groupSlug || !fmIsFamily()) return;
            const jn = fmJn(); fmStart();
            try {
                const k = new URLSearchParams(location.search).get('key'); if (k && !jn.key) jn.key = k.toUpperCase();
                const snap = await groupRef().collection('joinRequests').doc(fmMe()).get();
                if (snap.exists) { jn.req = snap.data(); jn.step = 3; }
            } catch (e) { console.warn('[family] join', e); }
            fmOpen('join'); fmJoinWatch();
        }
        function fmJoinWatch() {
            if (fm.jrUnsub) return;
            fm.jrUnsub = groupRef().collection('joinRequests').doc(fmMe()).onSnapshot(s => {
                const jn = fmJn(); jn.req = s.exists ? s.data() : null;
                if (s.exists && jn.step < 3) jn.step = 3;
                if (s.exists && s.data().status === 'approved') fmJoinFinish(s.data());
                else fmRepaint();
            }, () => {});
            fm.unsub.push(() => { if (fm.jrUnsub) { fm.jrUnsub(); fm.jrUnsub = null; } });
        }
        async function fmJoinFinish(req) {
            const jn = fmJn(); if (jn.finishing) return; jn.finishing = true;
            try {
                const me = fmMe(), batch = db.batch(), mref = groupRef().collection('members').doc(me);
                const fam = Object.assign({}, req.fam || {}); fam.done = true;
                batch.set(mref, { joinedAt: FieldValue.serverTimestamp(), role: 'member', fam }, { merge: true });
                batch.set(db.collection('users').doc(me).collection('myGroups').doc(groupSlug), { slug: groupSlug, name: groupData.name || '', avatarUrl: groupData.avatarUrl || '', joinedAt: FieldValue.serverTimestamp() }, { merge: true });
                batch.update(groupRef(), { memberCount: FieldValue.increment(1) });
                batch.delete(groupRef().collection('joinRequests').doc(me));
                await batch.commit();
                jn.step = 4; fm.mem[me] = { fam }; fm.gver++;
            } catch (e) { console.warn('[family] finish', e); jn.finishing = false; showToast('Could not finish joining. Open the group again.', 'fa-triangle-exclamation'); }
            fmRender(true);
        }
        const fmJStep = n => '<div class="rt-jstep">' + [1, 2, 3, 4].map(i => '<i class="' + (i <= n ? 'on' : '') + '"></i>').join('') + '</div>';
        FS.join = function () {
            const jn = fmJn(), g = groupData || {}, gn = fmEsc(g.name || 'this family');
            const hd = (t, sub) => fmHd(t, sub) + fmJStep(jn.step);
            if (jn.step === 1) {
                const q = jn.q.toLowerCase();
                const parents = Object.keys(fm.mem).filter(u => u !== fmMe() && (!q || fmName(u).toLowerCase().includes(q))).slice(0, 12);
                fmWarm(parents);
                const list = parents.map(u => { const on = jn.parent === u; return '<div class="fm-prow rt-lrow" data-fm="jparent:' + fmEsc(u) + '">' + fmAv(u, 48) + '<div class="fm-n"><b>' + fmEsc(fmName(u)) + '</b><span>' + fmEsc((fmFam(u).city || '') || '@' + u) + '</span></div>' + (on ? '<span class="rt-check">' + fmIc('check') + '</span>' : '') + '</div>'; }).join('');
                return hd('Join ' + (g.name || 'the family'), 'Step 1 of 4 · Find your place') +
                    fmCard('<div class="fm-prow" style="padding:0;cursor:default"><span class="rt-keyi">' + fmIc('qrcode') + '</span><div class="fm-n"><b>Have a family key?</b><span>Type the code a relative gave you</span></div></div><input class="fm-in rt-key" data-fm-in="jkey" maxlength="14" placeholder="ABCD-1234-56" value="' + fmEsc(jn.key) + '">') +
                    '<div class="rt-or"><i></i>Or find your branch<i></i></div>' +
                    '<div class="fm-lab" style="margin:12px 16px 0">Who is your father or mother in this family?</div>' +
                    '<div class="fm-search rt-search" style="margin-top:8px">' + fmIc('magnifying-glass') + '<input data-fm-in="jq" placeholder="Search by name" value="' + fmEsc(jn.q) + '"></div>' +
                    '<div class="rt-list" id="jList">' + (list || '<div class="fm-note" style="padding:18px;text-align:center">No one found</div>') + '</div><div style="height:96px"></div>' +
                    '<div class="rt-foot"><div class="fm-btns"><div class="fm-btn pri' + (jn.parent || jn.key.length >= 8 ? '' : ' off') + '" data-fm="jnext1">Continue</div></div></div>';
            }
            if (jn.step === 2) {
                const ph = jn.photo ? '<img src="' + fmEsc(jn.photo) + '" alt="">' : '';
                const ok = jn.photo && jn.first.trim() && jn.family.trim() && jn.gender;
                return hd('Your name and photo', 'Step 2 of 4 · Real name, real photo') +
                    '<div style="display:flex;flex-direction:column;align-items:center;padding:6px 0 4px"><div style="position:relative"><span class="fm-av" style="--s:104px">' + ph + '<b>' + fmEsc(fmInitials((jn.first + ' ' + jn.family).trim())) + '</b></span><span class="rt-cam" data-fm="jgal">' + fmIc('camera') + '</span>' + (jn.busy ? '<div class="fm-spin">' + fmIc('spinner fa-spin') + '</div>' : '') + '</div><div class="fm-note" style="margin-top:10px">A clear photo of your face is required</div><div class="fm-2col" style="margin-top:10px"><span class="rt-sb" data-fm="jcam">Take photo</span><span class="rt-sb g" data-fm="jgal">Gallery</span></div></div>' +
                    '<div class="fm-lab" style="margin:14px 16px 0">Gender</div><div class="fm-chips" style="padding:8px 16px 0">' + [['m', 'Male'], ['f', 'Female']].map(x => fmChip(x[1], jn.gender === x[0], 'jgender:' + x[0])).join('') + '</div>' +
                    '<div class="fm-lab" style="margin:14px 16px 0">Your family line</div><div style="padding:0 16px"><input class="fm-in" data-fm-in="jfirst" placeholder="Your name" value="' + fmEsc(jn.first) + '"><input class="fm-in" data-fm-in="jfamily" placeholder="Family name" value="' + fmEsc(jn.family) + '"><input class="fm-in" data-fm-in="jfather" placeholder="Father\'s name" value="' + fmEsc(jn.father) + '"><input class="fm-in" data-fm-in="jgrand" placeholder="Grandfather\'s name (optional)" value="' + fmEsc(jn.grand) + '"></div><div style="height:100px"></div>' +
                    '<div class="rt-foot"><div class="fm-btns">' + fmBtn('Back', 'sec', 'jback') + '<div class="fm-btn pri' + (ok && !jn.busy ? '' : ' off') + '" data-fm="jsend" style="flex:1.6">Send request</div></div></div>';
            }
            if (jn.step === 3) {
                const r = jn.req || { vouches: {}, status: 'pending' }, v = Object.keys(r.vouches || {}), n = v.length, f = r.fam || {};
                const name = (f.chain || []).slice(0, 2).join(' ') || fmMe();
                const it = (st, t, sub, last) => '<div class="rt-tl"><div class="rt-dot ' + st + '">' + (st === 'done' ? fmIc('check') : st === 'now' ? '<i></i>' : '') + '</div>' + (last ? '' : '<div class="rt-tline ' + (st === 'done' ? 'on' : '') + '"></div>') + '<div><b class="' + (st === 'todo' ? 'mu' : '') + '">' + t + '</b><span>' + sub + '</span></div></div>';
                const declined = r.status === 'declined';
                const tl = it('done', 'Request sent', 'We told the relatives you named') + it(n >= 2 ? 'done' : 'now', 'Relatives vouch for you', n + ' of 2 vouches received' + (n ? '. ' + v.map(x => fmEsc(fmNodeName(x))).join(', ') + ' confirmed you.' : '.')) + it(declined ? 'todo' : n >= 2 ? 'now' : 'todo', declined ? 'Request declined' : 'Elder approval', declined ? 'An elder declined this request.' : 'An elder reviews your family line and photo.') + it('todo', 'You are in', 'You get your verified family badge.', true);
                return hd('Waiting for your family', 'Step 3 of 4 · Relatives confirm you') +
                    '<div class="fm-prow" style="cursor:default;padding:6px 16px 10px"><span class="fm-av" style="--s:56px">' + (f.photo ? '<img src="' + fmEsc(f.photo) + '" alt="">' : '') + '<b>' + fmEsc(fmInitials(name)) + '</b></span><div class="fm-n"><b style="font-size:16px">' + fmEsc(name) + '</b><span>' + (f.father || f.mother ? 'Child of ' + fmEsc(fmNodeName(f.father || f.mother)) : 'Joining ' + gn) + '</span></div></div>' +
                    '<div class="rt-tls">' + tl + '</div>' +
                    '<div class="rt-foot"><div class="fm-btns">' + fmBtn('Cancel request', 'sec', 'jcancel') + '</div></div>';
            }
            return hd('Welcome to the family', 'Step 4 of 4 · You are in') +
                '<div style="text-align:center;padding:30px 24px"><div class="fm-seal on" style="margin:0 auto 14px">' + fmIc('shield-halved') + '</div><div style="font-size:21px;font-weight:800">You are in</div><div class="fm-note" style="margin-top:8px;line-height:1.5">Your name chain and photo are saved. Ask two relatives to vouch for you to get the verified badge.</div></div>' +
                '<div class="fm-btns">' + fmBtn('Go to the family', 'pri', 'jdone', 'arrow-right') + '</div>';
        };
        FA.jparent = u => { fmJn().parent = fmJn().parent === u ? '' : u; fmRender(true); };
        FA.jnext1 = () => { const jn = fmJn(); if (!(jn.parent || jn.key.length >= 8)) return; jn.step = 2; fmRender(false, true); };
        FA.jback = () => { fmJn().step = 1; fmRender(false, true); };
        FA.jcam = () => { const i = document.getElementById('fmFileCam'); if (i) { fm.ui.jphoto = true; i.click(); } };
        FA.jgal = () => { const i = document.getElementById('fmFileGal'); if (i) { fm.ui.jphoto = true; i.click(); } };
        FA.jgender = g => { fmJn().gender = g; fmRender(true); };
        FA.jdone = () => { fm.ui.jn = null; fmClose(); try { location.reload(); } catch (e) {} };
        FA.jcancel = async () => { try { await groupRef().collection('joinRequests').doc(fmMe()).delete(); } catch (e) {} fm.ui.jn = null; fmClose(); showToast('Request cancelled', 'fa-ban'); };
        FA.jsend = async () => {
            const jn = fmJn(); if (jn.busy || !jn.photo || !jn.first.trim() || !jn.family.trim() || !jn.gender) return;
            jn.busy = true; fmRender(true);
            try {
                const chain = [jn.first, jn.family, jn.father, jn.grand].map(x => String(x || '').trim()).filter(Boolean).slice(0, 4);
                const par = jn.parent && fmG().N[jn.parent] ? fmG().N[jn.parent] : null;
                const fam = { chain, photo: jn.photo, gender: jn.gender };
                if (par) fam[par.gender === 'f' ? 'mother' : 'father'] = par.id;
                await groupRef().collection('joinRequests').doc(fmMe()).set({ status: 'pending', vouches: {}, fam, requestedAt: FieldValue.serverTimestamp() });
                if (jn.key.length >= 8) { try { await fmApi('key/redeem', { key: jn.key }); } catch (e) { showToast(e.message || 'That family key did not work', 'fa-key'); } }
                jn.step = 3; jn.req = { status: 'pending', vouches: {}, fam };
                fmJoinWatch();
            } catch (e) { console.warn('[family] send', e); showToast('Could not send the request. Try again.', 'fa-triangle-exclamation'); }
            jn.busy = false; fmRender(true, true);
        };

        // ---------- family key (QR) ----------
        FS.key = function () {
            const k = fm.ui.key = fm.ui.key || { code: '', exp: 0, busy: false };
            const g = groupData || {};
            const left = k.exp ? Math.max(0, Math.round((k.exp - Date.now()) / 3600e3)) : 0;
            return fmHd('Family key', 'Invite a relative in person') +
                '<div style="text-align:center;padding:10px 20px 14px"><div style="font-size:20px;font-weight:800">' + fmEsc(g.name || '') + '</div><div class="fm-note" style="margin-top:4px">' + (g.memberCount || 0) + ' members · private family</div></div>' +
                '<div class="rt-qr" id="rtQr">' + (k.code ? '' : '<div class="fm-note" style="color:#555;padding:60px 0">No key yet</div>') + '</div>' +
                (k.code ? '<div style="text-align:center;margin-top:16px"><div class="fm-note">Your family key</div><div class="rt-code">' + fmEsc(k.code) + '</div><div class="fm-note" style="margin-top:6px">Valid for ' + left + ' hours · one use</div></div>' : '') +
                fmCard('<div class="fm-prow" style="cursor:default;padding:0">' + fmIc('shield-halved', 'color:#E3C48D;width:24px') + '<div class="fm-note" style="color:#bdbdc3;margin-left:6px">The key counts as your vouch, but the newcomer still needs one more relative and an elder.</div></div>') +
                '<div class="fm-btns" style="padding-bottom:24px">' + (k.code ? fmBtn('Copy', 'sec', 'keycopy', 'copy') + fmBtn('Share key', 'pri', 'keyshare', 'share-nodes', 'flex:1.4') : fmBtn(k.busy ? 'Creating…' : 'Create a family key', 'pri', 'keynew', 'key')) + '</div>';
        };
        FA.keynew = async () => {
            const k = fm.ui.key; if (k.busy) return; k.busy = true; fmRender(true);
            try { const j = await fmApi('key/create', {}); k.code = j.key; k.exp = j.expiresAt; }
            catch (e) { showToast(e.message || 'Could not create a key', 'fa-triangle-exclamation'); }
            k.busy = false; fmRender(true); fmDrawKeyQr();
        };
        const fmKeyUrl = c => location.origin + location.pathname.replace(/[^/]*$/, '') + 'group.html?group=' + encodeURIComponent(groupSlug) + '&key=' + encodeURIComponent(c);
        async function fmDrawKeyQr() {
            const k = fm.ui.key, box = document.getElementById('rtQr'); if (!k || !k.code || !box) return;
            try {
                await fmLoadScript('https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js');
                box.innerHTML = ''; new QRCode(box, { text: fmKeyUrl(k.code), width: 200, height: 200, colorDark: '#0b0b0b', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M });
            } catch (e) { box.innerHTML = '<div class="fm-note" style="color:#555;padding:60px 0">QR not available offline</div>'; }
        }
        FA.keycopy = () => { try { navigator.clipboard.writeText(fm.ui.key.code); showToast('Copied', 'fa-copy'); } catch (e) {} };
        FA.keyshare = () => { const c = fm.ui.key.code, t = 'Join our family on Nexus. Family key: ' + c + ' ' + fmKeyUrl(c); try { if (navigator.share) navigator.share({ text: t }); else { navigator.clipboard.writeText(t); showToast('Copied', 'fa-copy'); } } catch (e) {} };

        // ====================================================================
        //  RESPECT MODE (settings + message-bar gate)
        // ====================================================================
        const fmResp = () => Object.assign({ on: false, order: 'generation', wait: 8, emergency: true }, (groupData && groupData.respect) || {});
        const fmCanSetRespect = () => fmIsOwner() || (typeof nxIAmStaff === 'function' && nxIAmStaff());
        async function fmSaveResp(patch) {
            if (!fmCanSetRespect()) return showToast('Only the owner or admins can change this', 'fa-lock');
            const next = Object.assign(fmResp(), patch);
            try { await groupRef().update({ respect: next }); groupData = Object.assign({}, groupData, { respect: next }); } catch (e) { showToast('Could not save', 'fa-triangle-exclamation'); }
            fmRender(true);
        }
        FS.respect = function () {
            const r = fmResp(), can = fmCanSetRespect();
            const sw = (t, s, on, act) => '<div class="fm-prow" style="cursor:default;min-height:58px"><div class="fm-n"><b style="font-weight:500">' + t + '</b><span>' + s + '</span></div><div class="rt-sw ' + (on ? 'on' : '') + '" data-fm="' + act + '"></div></div>';
            return fmHd('Respect mode', 'Family group settings') +
                fmCard('<div class="fm-prow" style="cursor:default;padding:0">' + fmIc('hands-holding-circle', 'color:#E3C48D;font-size:22px;width:30px') + '<div class="fm-n"><b>Respect mode</b><span>Elders get the first word. Younger members wait a moment before replying.</span></div><div class="rt-sw ' + (r.on ? 'on' : '') + '" data-fm="rson"></div></div>') +
                '<div class="rt-sec">Who counts as an elder</div><div style="padding:6px 16px 0"><div class="rt-seg w ' + (r.order === 'generation' ? 'l' : 'r') + '"><span class="' + (r.order === 'generation' ? 'on' : '') + '" data-fm="rsorder:generation">By generation</span><span class="' + (r.order === 'age' ? 'on' : '') + '" data-fm="rsorder:age">By age</span></div><div class="fm-note" style="margin-top:8px">' + (r.order === 'generation' ? 'Grandparents and parents come before children, whatever the age.' : 'The person with the earlier year of birth speaks first. Add your year of birth in Your family line.') + '</div></div>' +
                '<div class="rt-sec">Wait before others reply</div><div style="padding:6px 16px 0"><div style="display:flex;align-items:center;justify-content:space-between"><span style="font-size:14.5px">Wait time</span><span style="font-size:18px;font-weight:800;color:#E3C48D">' + r.wait + ' seconds</span></div><input type="range" class="rt-range" min="3" max="20" step="1" value="' + r.wait + '" data-fm-in="rswait"' + (can ? '' : ' disabled') + '><div style="display:flex;justify-content:space-between" class="fm-note"><span>3s</span><span>20s</span></div></div>' +
                '<div class="rt-sec">Exceptions</div>' + fmCard(sw('Emergency messages skip the wait', 'Anyone can send an urgent message at any time', r.emergency, 'rsemg')) +
                (can ? '' : '<div class="fm-note" style="padding:14px 16px">Only the owner and admins can change these settings.</div>') + '<div style="height:30px"></div>';
        };
        FA.rson = () => fmSaveResp({ on: !fmResp().on });
        FA.rsorder = o => fmSaveResp({ order: o });
        FA.rsemg = () => fmSaveResp({ emergency: !fmResp().emergency });
        // does u outrank me (speak first)?
        function fmOutranks(u) {
            const r = fmResp(), me = fmMe();
            if (u === me) return false;
            const eu = fmElders().includes(u), em = fmElders().includes(me);
            if (eu !== em) return eu;
            if (r.order === 'age') { const a = +fmFam(u).birthYear || 0, b = +fmFam(me).birthYear || 0; if (a && b) return a < b; }
            const rel = fmRel(me, u); if (rel && rel.kind !== 'self') return rel.lvl < 0;
            return false;
        }
        // null = allowed, else { type:'respect', wait }
        function fmRespectGate() {
            if (!groupSlug || !fmIsFamily()) return null;
            const r = fmResp(); if (!r.on) return null;
            if (r.emergency && fm.urgentUntil && fm.urgentUntil > Date.now()) return null;
            const last = (typeof chatMessages !== 'undefined' ? chatMessages : []).filter(m => !m.sys).slice(-1)[0];
            if (!last || last.from === 'me' || !last.name) return null;
            const t = last.time instanceof Date ? last.time.getTime() : 0; if (!t) return null;
            const left = Math.ceil((t + r.wait * 1000 - Date.now()) / 1000);
            if (left <= 0 || !fmOutranks(last.name)) return null;
            return { type: 'respect', wait: left, who: fmNodeName(last.name).split(' ')[0] };
        }
        window.fmRespectUrgent = () => { fm.urgentUntil = Date.now() + 45000; try { gxRefreshBar(); } catch (e) {} };

        async function fmJoinPhoto(file) {
            if (!/^image\//.test(file.type)) return showToast('Please choose a photo', 'fa-triangle-exclamation');
            const jn = fmJn(); jn.busy = true; fmRender(true);
            try { jn.photo = await fmUploadFile(file); } catch (e) { showToast('Upload failed: ' + e.message, 'fa-triangle-exclamation'); }
            jn.busy = false; fmRender(true);
        }
        function fmOpenTree() { fmTreeUi().view = 'tree'; fmOpen('tree'); }
        function fmOpenCalc() { fm.ui.rc = { a: fmMe(), b: '' }; fmOpen('relate'); }
        function fmOpenFinder() { fmOpen('finder'); }
        function fmOpenKey() { fm.ui.key = null; fmOpen('key'); }
        function fmOpenRespect() { fmOpen('respect'); }

        Object.assign(window, { fmOpenHub, fmOpenIdentity, fmOpenSetup, fmOnGroup, fmMemberBadge, fmStop, fmOpenTree, fmOpenCalc, fmOpenFinder, fmOpenKey, fmOpenRespect, fmOpenJoin, fmRespectGate });

})();
