/**
    api-data.js: The documented surface of the fb2k.js ergonomic façade.
 **/

/* global window */

window.API = {
    meta: {
        name: 'foo_webview2',
        title: 'WebView2 Component API',
        version: '0.3.26',
        facade: 'fb2k.js',
        repo: 'https://www.foobar2000.org/components/view/foo_webview2',
        description:
            'JavaScript API exposed to WebView2 templates by the foo_webview2 foobar2000 component. ' +
            'The fb2k.js façade provides a unified invoke() + on() surface over the native host object and global callbacks.',
    },

    // Ordered list of navigation groups. Each references category ids defined below.
    nav: [
        {
            title: 'Guide',
            items: [
                { id: 'overview', label: 'Overview' },
                { id: 'getting-started', label: 'Getting Started' },
            ],
        },
        {
            title: 'Namespaces',
            kind: 'method',
            items: [
                { id: 'component', label: 'component' },
                { id: 'playback', label: 'playback' },
                { id: 'playlist', label: 'playlist' },
                { id: 'library', label: 'library' },
                { id: 'list', label: 'list' },
                { id: 'handle', label: 'handle' },
                { id: 'fs', label: 'fs' },
                { id: 'shell', label: 'shell' },
                { id: 'panel', label: 'panel' },
                { id: 'config', label: 'config' },
                { id: 'aliases', label: 'aliases' },
            ],
        },
        {
            title: 'Events',
            kind: 'event',
            items: [{ id: 'events', label: 'Events' }],
        },
        {
            title: 'Host Object',
            kind: 'host',
            items: [
                { id: 'host-component', label: 'component' },
                { id: 'host-playback', label: 'playback' },
                { id: 'host-files', label: 'files' },
                { id: 'host-playlists', label: 'playlists' },
                { id: 'host-autoPlaylists', label: 'autoPlaylists' },
                { id: 'host-library', label: 'library' },
                { id: 'host-handleList', label: 'handleList' },
                { id: 'host-handlePointer', label: 'handlePointer' },
                { id: 'host-handle', label: 'handle' },
                { id: 'host-os', label: 'os' },
                { id: 'host-panel', label: 'panel' },
                { id: 'host-messaging', label: 'messaging' },
                { id: 'host-visualisation', label: 'visualisation' },
                { id: 'host-permissions', label: 'permissions' },
            ],
        },
        {
            title: 'Reference',
            kind: 'type',
            items: [
                { id: 'facade', label: 'fb2k façade' },
                { id: 'types', label: 'Data Types' },
            ],
        },
    ],

    categories: {
        component: {
            kind: 'method',
            name: 'component',
            summary: 'Component-level information and console output.',
            members: [
                {
                    name: 'component.print',
                    params: [{ name: 'text', type: 'string' }],
                    returns: { type: 'void' },
                    desc: 'Writes a line to the foobar2000 console, prefixed with the component name.',
                    example: "await fb2k.invoke('component.print', { text: 'Hello from the panel' });",
                },
                {
                    name: 'component.getVersion',
                    params: [],
                    returns: { type: 'Fb2kComponentVersion' },
                    desc: 'Returns the component version as a packed integer and a display string.',
                    example:
                        "const v = await fb2k.invoke('component.getVersion');\nconsole.log(v.text); // e.g. \"0.3.26.0\"",
                },
                {
                    name: 'component.getProfilePath',
                    params: [],
                    returns: { type: 'string' },
                    desc: 'Returns the foobar2000 profile directory as a native, absolute path.',
                },
                {
                    name: 'component.getLastError',
                    params: [],
                    returns: { type: 'Fb2kLastError' },
                    desc: 'Returns the last error number and message recorded by the host.',
                },
            ],
        },

        playback: {
            kind: 'method',
            name: 'playback',
            summary: 'Transport control, volume, playback state and now-playing information.',
            members: [
                { name: 'playback.stop', params: [], returns: { type: 'void' }, desc: 'Stops playback.' },
                {
                    name: 'playback.play',
                    params: [{ name: 'paused', type: 'boolean', optional: true, desc: 'Start in the paused state.' }],
                    returns: { type: 'void' },
                    desc: 'Starts playback of the active playlist.',
                    example: "await fb2k.invoke('playback.play', { paused: false });",
                },
                {
                    name: 'playback.pause',
                    params: [{ name: 'paused', type: 'boolean', optional: true }],
                    returns: { type: 'void' },
                    desc: 'Sets the paused state.',
                },
                { name: 'playback.previous', params: [], returns: { type: 'void' }, desc: 'Plays the previous track.' },
                { name: 'playback.next', params: [], returns: { type: 'void' }, desc: 'Plays the next track.' },
                { name: 'playback.random', params: [], returns: { type: 'void' }, desc: 'Plays a random track.' },
                { name: 'playback.togglePause', params: [], returns: { type: 'void' }, desc: 'Toggles the paused state.' },
                { name: 'playback.toggleMute', params: [], returns: { type: 'void' }, desc: 'Toggles mute.' },
                {
                    name: 'playback.toggleStopAfterCurrent',
                    params: [],
                    returns: { type: 'void' },
                    desc: 'Toggles the "stop after current" flag.',
                },
                { name: 'playback.volumeUp', params: [], returns: { type: 'void' }, desc: 'Raises the volume one step.' },
                { name: 'playback.volumeDown', params: [], returns: { type: 'void' }, desc: 'Lowers the volume one step.' },
                {
                    name: 'playback.seek',
                    params: [{ name: 'time', type: 'number', desc: 'Absolute position, in seconds.' }],
                    returns: { type: 'void' },
                    desc: 'Seeks to an absolute position in the current track.',
                    example: "await fb2k.invoke('playback.seek', { time: 42.5 });",
                },
                {
                    name: 'playback.seekDelta',
                    params: [{ name: 'delta', type: 'number', desc: 'Offset in seconds (may be negative).' }],
                    returns: { type: 'void' },
                    desc: 'Seeks relative to the current position.',
                },
                { name: 'playback.getVolume', params: [], returns: { type: 'number', desc: 'Volume in dBFS.' }, desc: 'Returns the current volume in dBFS.' },
                {
                    name: 'playback.setVolume',
                    params: [{ name: 'volume', type: 'number', desc: 'Volume in dBFS.' }],
                    returns: { type: 'void' },
                    desc: 'Sets the volume in dBFS.',
                },
                {
                    name: 'playback.setStopAfterCurrent',
                    params: [{ name: 'value', type: 'boolean' }],
                    returns: { type: 'void' },
                    desc: 'Sets the "stop after current" flag.',
                },
                {
                    name: 'playback.getState',
                    params: [],
                    returns: { type: 'Fb2kPlaybackState' },
                    desc: 'Returns a snapshot of the current playback state.',
                    example:
                        "const s = await fb2k.invoke('playback.getState');\nconsole.log(s.position, '/', s.length);",
                },
                {
                    name: 'playback.getCurrentTrack',
                    params: [],
                    returns: { type: 'Fb2kTrack' },
                    desc: 'Returns a lightweight snapshot of the currently playing track.',
                },
                {
                    name: 'playback.getFormattedText',
                    params: [{ name: 'text', type: 'string', desc: 'A title-formatting expression.' }],
                    returns: { type: 'string' },
                    desc: 'Evaluates a title-formatting script against the now-playing track.',
                    example:
                        "const title = await fb2k.invoke('playback.getFormattedText', { text: '%artist% - %title%' });",
                },
                {
                    name: 'playback.nowPlaying',
                    params: [{ name: 'text', type: 'string' }],
                    returns: { type: 'string' },
                    desc: 'Evaluates a title-formatting script in the now-playing context.',
                },
                {
                    name: 'playback.getArtwork',
                    params: [{ name: 'type', type: 'string', optional: true, desc: "Artwork type, e.g. 'front', 'back', 'disc', 'icon', 'artist'." }],
                    returns: { type: 'string', desc: 'A data URI, or an empty string when unavailable.' },
                    desc: 'Returns the artwork for the now-playing track as a data URI.',
                    example: "const cover = await fb2k.invoke('playback.getArtwork', { type: 'front' });",
                },
                { name: 'playback.getOrder', params: [], returns: { type: 'number' }, desc: 'Returns the current playback-order index.' },
                {
                    name: 'playback.setOrder',
                    params: [{ name: 'index', type: 'number' }],
                    returns: { type: 'void' },
                    desc: 'Sets the playback order by index.',
                },
            ],
        },

        playlist: {
            kind: 'method',
            name: 'playlist',
            summary: 'Enumerate, create and manipulate playlists, their items and the playback queue.',
            members: [
                { name: 'playlist.getCount', params: [], returns: { type: 'number' }, desc: 'Returns the number of playlists.' },
                { name: 'playlist.getActive', params: [], returns: { type: 'number' }, desc: 'Returns the active playlist index.' },
                { name: 'playlist.setActive', params: [{ name: 'index', type: 'number' }], returns: { type: 'void' }, desc: 'Sets the active playlist.' },
                { name: 'playlist.getPlaying', params: [], returns: { type: 'number' }, desc: 'Returns the playing playlist index.' },
                { name: 'playlist.setPlaying', params: [{ name: 'index', type: 'number' }], returns: { type: 'void' }, desc: 'Sets the playing playlist.' },
                { name: 'playlist.getName', params: [{ name: 'index', type: 'number' }], returns: { type: 'string' }, desc: 'Returns a playlist name.' },
                {
                    name: 'playlist.setName',
                    params: [{ name: 'index', type: 'number' }, { name: 'name', type: 'string' }],
                    returns: { type: 'void' },
                    desc: 'Renames a playlist.',
                    example: "await fb2k.invoke('playlist.setName', { index: 0, name: 'Favourites' });",
                },
                { name: 'playlist.find', params: [{ name: 'name', type: 'string' }], returns: { type: 'number', desc: 'Index, or -1 if not found.' }, desc: 'Finds a playlist by name.' },
                { name: 'playlist.getItemCount', params: [{ name: 'index', type: 'number' }], returns: { type: 'number' }, desc: 'Returns the number of items in a playlist.' },
                {
                    name: 'playlist.getItems',
                    params: [{ name: 'index', type: 'number' }],
                    returns: { type: 'Fb2kTrackRef[]' },
                    desc: 'Returns the items of a playlist as track references.',
                    example:
                        "const items = await fb2k.invoke('playlist.getItems', { index: 0 });\n// [{ path, subsong }, ...]",
                },
                { name: 'playlist.getItemHandles', params: [{ name: 'index', type: 'number' }], returns: { type: 'number', desc: 'An owned metadb handle-list id; release with list.release.' }, desc: 'Returns the items of a playlist as an owned metadb handle list.' },
                { name: 'playlist.getSelectedItems', params: [{ name: 'index', type: 'number' }], returns: { type: 'Fb2kTrackRef[]' }, desc: 'Returns the selected items of a playlist.' },
                { name: 'playlist.getSelectedItemHandles', params: [{ name: 'index', type: 'number' }], returns: { type: 'number', desc: 'An owned metadb handle-list id; release with list.release.' }, desc: 'Returns the selected items of a playlist as an owned metadb handle list.' },
                { name: 'playlist.getFocusedItem', params: [{ name: 'index', type: 'number' }], returns: { type: 'number' }, desc: 'Returns the focused item index of a playlist.' },
                { name: 'playlist.setFocusedItem', params: [{ name: 'index', type: 'number' }, { name: 'item', type: 'number' }], returns: { type: 'void' }, desc: 'Sets the focused item of a playlist.' },
                { name: 'playlist.executeDefaultAction', params: [{ name: 'index', type: 'number' }, { name: 'item', type: 'number' }], returns: { type: 'void' }, desc: 'Runs the default action (play) on a playlist item.' },
                {
                    name: 'playlist.create',
                    params: [{ name: 'index', type: 'number', optional: true, desc: 'Insert position; appends when omitted.' }, { name: 'name', type: 'string', optional: true }],
                    returns: { type: 'number', desc: 'The index of the new playlist.' },
                    desc: 'Creates a new playlist.',
                },
                { name: 'playlist.duplicate', params: [{ name: 'index', type: 'number' }, { name: 'name', type: 'string', optional: true }], returns: { type: 'number' }, desc: 'Duplicates a playlist.' },
                { name: 'playlist.clear', params: [{ name: 'index', type: 'number' }], returns: { type: 'void' }, desc: 'Removes all items from a playlist.' },
                { name: 'playlist.delete', params: [{ name: 'index', type: 'number' }], returns: { type: 'void' }, desc: 'Deletes a playlist.' },
                { name: 'playlist.removeSelectedItems', params: [{ name: 'index', type: 'number' }], returns: { type: 'void' }, desc: 'Removes the selected items from a playlist.' },
                { name: 'playlist.addItemToPlaybackQueue', params: [{ name: 'handle', type: 'number', desc: 'A metadb handle id.' }], returns: { type: 'void' }, desc: 'Adds a track to the playback queue.' },
                {
                    name: 'playlist.addPlaylistItemToPlaybackQueue',
                    params: [{ name: 'playlistIndex', type: 'number' }, { name: 'playlistItemIndex', type: 'number' }],
                    returns: { type: 'void' },
                    desc: 'Adds a playlist item to the playback queue.',
                    example:
                        "await fb2k.invoke('playlist.addPlaylistItemToPlaybackQueue', { playlistIndex: 0, playlistItemIndex: 3 });",
                },
                { name: 'playlist.findPlaybackQueueItemIndex', params: [{ name: 'handle', type: 'number' }, { name: 'playlistIndex', type: 'number' }, { name: 'playlistItemIndex', type: 'number' }], returns: { type: 'number' }, desc: 'Finds an item in the playback queue.' },
                { name: 'playlist.flushPlaybackQueue', params: [], returns: { type: 'void' }, desc: 'Clears the playback queue.' },
                { name: 'playlist.getPlaybackQueueContents', params: [], returns: { type: 'Fb2kPlaybackQueueItem[]' }, desc: 'Returns the contents of the playback queue.' },
                { name: 'playlist.getPlaybackQueueHandles', params: [], returns: { type: 'number', desc: 'An owned metadb handle-list id; release with list.release.' }, desc: 'Returns the playback queue as an owned metadb handle list.' },
                { name: 'playlist.removeItemFromPlaybackQueue', params: [{ name: 'index', type: 'number' }], returns: { type: 'void' }, desc: 'Removes a single item from the playback queue.' },
                { name: 'playlist.removeItemsFromPlaybackQueue', params: [{ name: 'indexes', type: 'number[]' }], returns: { type: 'void' }, desc: 'Removes multiple items from the playback queue.' },
            ],
        },

        library: {
            kind: 'method',
            name: 'library',
            summary: 'Query the Media Library and update file metadata (subject to permissions).',
            members: [
                { name: 'library.isEnabled', params: [], returns: { type: 'boolean' }, desc: 'Returns whether the Media Library is enabled.' },
                { name: 'library.showPreferences', params: [], returns: { type: 'void' }, desc: 'Opens the Media Library preferences page.' },
                { name: 'library.getItems', params: [], returns: { type: 'number', desc: 'An owned metadb handle-list id; release with list.release.' }, desc: 'Returns all library items as an owned metadb handle list.' },
                {
                    name: 'library.search',
                    params: [{ name: 'query', type: 'string', optional: true, desc: 'A search query; empty returns all items.' }],
                    returns: { type: 'number', desc: 'An owned metadb handle-list id; release with list.release.' },
                    desc: 'Searches the library and returns an owned metadb handle list.',
                    example: "const list = await fb2k.invoke('library.search', { query: 'artist HAS Radiohead' });",
                },
                {
                    name: 'library.getData',
                    params: [
                        { name: 'query', type: 'string', optional: true },
                        { name: 'columns', type: 'Record<string, string>', optional: true, desc: 'Map of column name to title-formatting script.' },
                    ],
                    returns: { type: 'Array<Record<string, string>>' },
                    desc: 'Searches the library and returns formatted column data per matching item.',
                },
                { name: 'library.showSearchUI', params: [{ name: 'filter', type: 'string', optional: true }], returns: { type: 'void' }, desc: 'Shows the library search UI initialized with a filter.' },
                { name: 'library.updateFileInfo', params: [{ name: 'json', type: 'string' }], returns: { type: 'boolean' }, desc: 'Updates file metadata from a JSON payload.' },
                { name: 'library.updateListFileInfo', params: [{ name: 'list', type: 'number' }, { name: 'json', type: 'string' }], returns: { type: 'boolean' }, desc: 'Updates file metadata for a metadb handle list from JSON.' },
            ],
        },

        list: {
            kind: 'method',
            name: 'list',
            summary: 'Operations on owned metadb handle lists returned by playlist/library queries. Always release lists when finished.',
            members: [
                { name: 'list.count', params: [{ name: 'list', type: 'number' }], returns: { type: 'number' }, desc: 'Returns the number of handles in a list.' },
                { name: 'list.item', params: [{ name: 'list', type: 'number' }, { name: 'index', type: 'number' }], returns: { type: 'number', desc: 'A metadb handle id.' }, desc: 'Returns the handle at an index.' },
                { name: 'list.clone', params: [{ name: 'list', type: 'number' }], returns: { type: 'number', desc: 'A new owned list id.' }, desc: 'Clones a metadb handle list.' },
                { name: 'list.clear', params: [{ name: 'list', type: 'number' }], returns: { type: 'void' }, desc: 'Removes all handles from a list.' },
                { name: 'list.concat', params: [{ name: 'from', type: 'number' }, { name: 'to', type: 'number' }], returns: { type: 'void' }, desc: 'Appends the handles of one list onto another.' },
                {
                    name: 'list.release',
                    params: [{ name: 'list', type: 'number' }],
                    returns: { type: 'void' },
                    desc: 'Releases an owned metadb handle list. Call this for every list you obtain.',
                    example: "const list = await fb2k.invoke('library.search', { query: '' });\ntry { /* ... */ } finally { await fb2k.invoke('list.release', { list }); }",
                },
                { name: 'list.sortByFormat', params: [{ name: 'list', type: 'number' }, { name: 'format', type: 'string', optional: true }], returns: { type: 'void' }, desc: 'Sorts a list by a title-formatting script.' },
                { name: 'list.sortByPath', params: [{ name: 'list', type: 'number' }], returns: { type: 'void' }, desc: 'Sorts a list by path.' },
                { name: 'list.sortByRelativePath', params: [{ name: 'list', type: 'number' }], returns: { type: 'void' }, desc: 'Sorts a list by relative path.' },
                { name: 'list.removeDuplicates', params: [{ name: 'list', type: 'number' }], returns: { type: 'void' }, desc: 'Removes duplicate handles from a list.' },
                { name: 'list.calculateDuration', params: [{ name: 'list', type: 'number' }], returns: { type: 'number', desc: 'Total duration in seconds.' }, desc: 'Calculates the total duration of a list.' },
                { name: 'list.format', params: [{ name: 'list', type: 'number' }, { name: 'script', type: 'string', optional: true }], returns: { type: 'string[]' }, desc: 'Formats every handle in a list with a title-formatting script.' },
                { name: 'list.updateFileInfo', params: [{ name: 'list', type: 'number' }, { name: 'json', type: 'string' }], returns: { type: 'boolean' }, desc: 'Updates file metadata for the list from JSON.' },
            ],
        },

        handle: {
            kind: 'method',
            name: 'handle',
            summary: 'Read individual metadb handles obtained from lists.',
            members: [
                { name: 'handle.path', params: [{ name: 'handle', type: 'number' }], returns: { type: 'string' }, desc: 'Returns the absolute path of a handle.' },
                { name: 'handle.relativePath', params: [{ name: 'handle', type: 'number' }], returns: { type: 'string' }, desc: 'Returns the relative path of a handle.' },
                { name: 'handle.length', params: [{ name: 'handle', type: 'number' }], returns: { type: 'number', desc: 'Length in seconds.' }, desc: 'Returns the track length of a handle.' },
                { name: 'handle.formatTitle', params: [{ name: 'handle', type: 'number' }, { name: 'script', type: 'string', optional: true }], returns: { type: 'string' }, desc: 'Formats the title of a handle with a title-formatting script.' },
            ],
        },

        fs: {
            kind: 'method',
            name: 'fs',
            summary: 'Read and write files (subject to the permissions configured in Preferences).',
            members: [
                {
                    name: 'fs.readText',
                    params: [{ name: 'path', type: 'string' }, { name: 'codePage', type: 'number', optional: true, desc: 'Code page; defaults to UTF-8 (65001).' }],
                    returns: { type: 'string' },
                    desc: 'Reads a text file. Environment variables in the path are expanded.',
                    example: "const text = await fb2k.invoke('fs.readText', { path: '%UserProfile%/notes.txt' });",
                },
                { name: 'fs.readImage', params: [{ name: 'path', type: 'string' }], returns: { type: 'string', desc: 'A data URI.' }, desc: 'Reads an image file and returns it as a data URI.' },
                {
                    name: 'fs.readDirectory',
                    params: [{ name: 'path', type: 'string' }, { name: 'pattern', type: 'string', optional: true, desc: "Search pattern; defaults to '*.*'." }],
                    returns: { type: 'unknown', desc: 'Directory listing as JSON.' },
                    desc: 'Lists the contents of a directory.',
                    example: "const dir = await fb2k.invoke('fs.readDirectory', { path: 'C:/Music', pattern: '*.flac' });",
                },
                { name: 'fs.writeText', params: [{ name: 'path', type: 'string' }, { name: 'text', type: 'string', optional: true }, { name: 'codePage', type: 'number', optional: true }], returns: { type: 'boolean' }, desc: 'Writes a text file.' },
                { name: 'fs.writeImage', params: [{ name: 'path', type: 'string' }, { name: 'base64', type: 'string', optional: true }], returns: { type: 'boolean' }, desc: 'Writes an image file from base64 data.' },
                { name: 'fs.downloadFile', params: [{ name: 'url', type: 'string' }, { name: 'path', type: 'string' }], returns: { type: 'boolean' }, desc: 'Downloads a URL to a local file.' },
            ],
        },

        shell: {
            kind: 'method',
            name: 'shell',
            summary: 'Launch external programs and shell operations (subject to permissions).',
            members: [
                {
                    name: 'shell.execute',
                    params: [
                        { name: 'filePath', type: 'string', desc: 'File, folder or URL to open.' },
                        { name: 'parameters', type: 'string', optional: true },
                        { name: 'directoryPath', type: 'string', optional: true, desc: 'Working directory.' },
                        { name: 'operation', type: 'string', optional: true, desc: "Verb, e.g. 'open', 'edit', 'print'." },
                        { name: 'showMode', type: 'number', optional: true, desc: 'ShowWindow mode; defaults to 1 (normal).' },
                    ],
                    returns: { type: 'void' },
                    desc: 'Performs a shell operation via ShellExecute.',
                    example: "await fb2k.invoke('shell.execute', { filePath: 'https://www.foobar2000.org/' });",
                },
            ],
        },

        panel: {
            kind: 'method',
            name: 'panel',
            summary: 'Control the panel window and message other panels.',
            members: [
                { name: 'panel.isFullScreen', params: [], returns: { type: 'boolean' }, desc: 'Returns whether the panel is full-screen.' },
                { name: 'panel.toggleFullScreen', params: [], returns: { type: 'void' }, desc: 'Toggles full-screen mode.' },
                {
                    name: 'panel.notify',
                    params: [{ name: 'name', type: 'string' }, { name: 'info', type: 'string', optional: true }],
                    returns: { type: 'void' },
                    desc: 'Sends a message to other WebView panels; delivered as the panel:notify event.',
                    example:
                        "await fb2k.invoke('panel.notify', { name: 'theme', info: JSON.stringify({ accent: '#c00' }) });",
                },
                { name: 'panel.requestSharedBuffer', params: [], returns: { type: 'void' }, desc: 'Requests the visualisation shared buffer; delivered as visualisation:sharedBuffer.' },
            ],
        },

        config: {
            kind: 'method',
            name: 'config',
            summary: 'Query the permissions granted to the template in Preferences.',
            members: [
                { name: 'config.canReadFiles', params: [], returns: { type: 'boolean' }, desc: 'Whether reading files is permitted.' },
                { name: 'config.canReadDirectories', params: [], returns: { type: 'boolean' }, desc: 'Whether reading directories is permitted.' },
                { name: 'config.canExecuteShellOperations', params: [], returns: { type: 'boolean' }, desc: 'Whether shell operations are permitted.' },
                { name: 'config.canWriteFiles', params: [], returns: { type: 'boolean' }, desc: 'Whether writing files is permitted.' },
            ],
        },

        aliases: {
            kind: 'method',
            name: 'aliases',
            summary:
                'Convenience aliases that mirror foo_ui_webview2\'s namespaces. Each behaves exactly like its native counterpart above.',
            members: [
                { name: 'file.readText', params: [{ name: 'path', type: 'string' }, { name: 'codePage', type: 'number', optional: true }], returns: { type: 'string' }, desc: 'Alias of fs.readText.' },
                { name: 'file.readImage', params: [{ name: 'path', type: 'string' }], returns: { type: 'string' }, desc: 'Alias of fs.readImage.' },
                { name: 'file.readDirectory', params: [{ name: 'path', type: 'string' }, { name: 'pattern', type: 'string', optional: true }], returns: { type: 'unknown' }, desc: 'Alias of fs.readDirectory.' },
                { name: 'file.writeText', params: [{ name: 'path', type: 'string' }, { name: 'text', type: 'string', optional: true }, { name: 'codePage', type: 'number', optional: true }], returns: { type: 'boolean' }, desc: 'Alias of fs.writeText.' },
                { name: 'file.writeImage', params: [{ name: 'path', type: 'string' }, { name: 'base64', type: 'string', optional: true }], returns: { type: 'boolean' }, desc: 'Alias of fs.writeImage.' },
                { name: 'file.downloadFile', params: [{ name: 'url', type: 'string' }, { name: 'path', type: 'string' }], returns: { type: 'boolean' }, desc: 'Alias of fs.downloadFile.' },
                { name: 'window.isFullScreen', params: [], returns: { type: 'boolean' }, desc: 'Alias of panel.isFullScreen.' },
                { name: 'window.toggleFullScreen', params: [], returns: { type: 'void' }, desc: 'Alias of panel.toggleFullScreen.' },
                { name: 'window.notify', params: [{ name: 'name', type: 'string' }, { name: 'info', type: 'string', optional: true }], returns: { type: 'void' }, desc: 'Alias of panel.notify.' },
                { name: 'window.requestSharedBuffer', params: [], returns: { type: 'void' }, desc: 'Alias of panel.requestSharedBuffer.' },
                { name: 'console.log', params: [{ name: 'text', type: 'string' }], returns: { type: 'void' }, desc: 'Alias of component.print.' },
            ],
        },
    },

    // The native COM host object, reached directly via chrome.webview.hostObjects.foo_uie_webview
    // (async) or chrome.webview.hostObjects.sync.foo_uie_webview (blocking). Transcribed from Res/HostObject.idl.
    host: {
        base: 'chrome.webview.hostObjects.foo_uie_webview',
        syncBase: 'chrome.webview.hostObjects.sync.foo_uie_webview',
        summary:
            'The low-level host object the fb2k.js façade wraps. Methods and properties can be called directly. ' +
            'Via the async proxy every call returns a Promise; via the sync proxy calls and property reads return values directly.',
        categories: {
            component: {
                name: 'component',
                summary: 'Component information, error state and console output.',
                members: [
                    { name: 'print', memberKind: 'method', params: [{ name: 'text', type: 'string' }], returns: { type: 'void' }, desc: 'Writes a line to the foobar2000 console, prefixed with the component name.', example: "chrome.webview.hostObjects.sync.foo_uie_webview.print('Hello');" },
                    { name: 'componentVersion', memberKind: 'property', access: 'read-only', returns: { type: 'number' }, desc: 'Packed version integer (major << 24 | minor << 16 | patch << 8 | build).' },
                    { name: 'componentVersionText', memberKind: 'property', access: 'read-only', returns: { type: 'string' }, desc: 'The component version as a display string.' },
                    { name: 'profilePath', memberKind: 'property', access: 'read-only', returns: { type: 'string' }, desc: 'The foobar2000 profile directory as a native, absolute path.' },
                    { name: 'lastErrorNumber', memberKind: 'property', access: 'read-only', returns: { type: 'number' }, desc: 'The number of the last error recorded by the host.' },
                    { name: 'lastErrorMessage', memberKind: 'property', access: 'read-only', returns: { type: 'string' }, desc: 'The message of the last error recorded by the host.' },
                ],
            },
            playback: {
                name: 'playback',
                summary: 'Transport control, playback state, volume and now-playing information.',
                members: [
                    { name: 'stop', memberKind: 'method', params: [], returns: { type: 'void' }, desc: 'Stops playback.' },
                    { name: 'play', memberKind: 'method', params: [{ name: 'paused', type: 'boolean' }], returns: { type: 'void' }, desc: 'Starts playback of the active playlist.', example: "chrome.webview.hostObjects.sync.foo_uie_webview.play(false);" },
                    { name: 'pause', memberKind: 'method', params: [{ name: 'paused', type: 'boolean' }], returns: { type: 'void' }, desc: 'Sets the paused state.' },
                    { name: 'previous', memberKind: 'method', params: [], returns: { type: 'void' }, desc: 'Plays the previous track.' },
                    { name: 'next', memberKind: 'method', params: [], returns: { type: 'void' }, desc: 'Plays the next track.' },
                    { name: 'random', memberKind: 'method', params: [], returns: { type: 'void' }, desc: 'Plays a random track.' },
                    { name: 'togglePause', memberKind: 'method', params: [], returns: { type: 'void' }, desc: 'Toggles the paused state.' },
                    { name: 'toggleMute', memberKind: 'method', params: [], returns: { type: 'void' }, desc: 'Toggles mute.' },
                    { name: 'toggleStopAfterCurrent', memberKind: 'method', params: [], returns: { type: 'void' }, desc: 'Toggles the "stop after current" flag.' },
                    { name: 'volumeUp', memberKind: 'method', params: [], returns: { type: 'void' }, desc: 'Raises the volume one step.' },
                    { name: 'volumeDown', memberKind: 'method', params: [], returns: { type: 'void' }, desc: 'Lowers the volume one step.' },
                    { name: 'seek', memberKind: 'method', params: [{ name: 'time', type: 'number', desc: 'Absolute position, in seconds.' }], returns: { type: 'void' }, desc: 'Seeks to an absolute position in the current track.' },
                    { name: 'seekDelta', memberKind: 'method', params: [{ name: 'delta', type: 'number', desc: 'Offset in seconds (may be negative).' }], returns: { type: 'void' }, desc: 'Seeks relative to the current position.' },
                    { name: 'getFormattedText', memberKind: 'method', params: [{ name: 'text', type: 'string', desc: 'A title-formatting expression.' }], returns: { type: 'string' }, desc: 'Evaluates a title-formatting script against the now-playing track.', example: "const s = chrome.webview.hostObjects.sync.foo_uie_webview.getFormattedText('%artist% - %title%');" },
                    { name: 'nowPlaying', memberKind: 'method', params: [{ name: 'text', type: 'string' }], returns: { type: 'string' }, desc: 'Evaluates a title-formatting script in the now-playing context.' },
                    { name: 'getArtwork', memberKind: 'method', params: [{ name: 'type', type: 'string', desc: "Artwork type: 'front', 'back', 'disc', 'icon' or 'artist'." }], returns: { type: 'string', desc: 'A data URI, or an empty string when unavailable.' }, desc: 'Returns the artwork for the now-playing track as a data URI.' },
                    { name: 'isPlaying', memberKind: 'property', access: 'read-only', returns: { type: 'boolean' }, desc: 'Whether playback is active.' },
                    { name: 'isPaused', memberKind: 'property', access: 'read-only', returns: { type: 'boolean' }, desc: 'Whether playback is paused.' },
                    { name: 'stopAfterCurrent', memberKind: 'property', access: 'read/write', returns: { type: 'boolean' }, desc: 'The "stop after current" flag.' },
                    { name: 'length', memberKind: 'property', access: 'read-only', returns: { type: 'number', desc: 'Seconds.' }, desc: 'Length of the current track.' },
                    { name: 'position', memberKind: 'property', access: 'read-only', returns: { type: 'number', desc: 'Seconds.' }, desc: 'Playback position within the current track.' },
                    { name: 'canSeek', memberKind: 'property', access: 'read-only', returns: { type: 'boolean' }, desc: 'Whether the current track can be seeked.' },
                    { name: 'volume', memberKind: 'property', access: 'read/write', returns: { type: 'number', desc: 'dBFS.' }, desc: 'The playback volume in dBFS.' },
                    { name: 'isMuted', memberKind: 'property', access: 'read-only', returns: { type: 'boolean' }, desc: 'Whether playback is muted.' },
                    { name: 'playbackOrder', memberKind: 'property', access: 'read/write', returns: { type: 'number' }, desc: 'The playback-order index.' },
                ],
            },
            files: {
                name: 'files',
                summary: 'Read and write files (subject to the permissions configured in Preferences).',
                members: [
                    { name: 'readAllText', memberKind: 'method', params: [{ name: 'filePath', type: 'string' }, { name: 'codePage', type: 'number', desc: 'Code page, e.g. 65001 for UTF-8.' }], returns: { type: 'string' }, desc: 'Reads a text file. Environment variables in the path are expanded.' },
                    { name: 'readImage', memberKind: 'method', params: [{ name: 'filePath', type: 'string' }], returns: { type: 'string', desc: 'A data URI.' }, desc: 'Reads an image file and returns it as a data URI.' },
                    { name: 'readDirectory', memberKind: 'method', params: [{ name: 'pathName', type: 'string' }, { name: 'searchPattern', type: 'string', optional: true, desc: "Defaults to '*.*'." }], returns: { type: 'string', desc: 'A JSON directory listing.' }, desc: 'Lists the contents of a directory as JSON.' },
                    { name: 'writeAllText', memberKind: 'method', params: [{ name: 'filePath', type: 'string' }, { name: 'text', type: 'string' }, { name: 'codePage', type: 'number', optional: true, desc: 'Defaults to 65001 (UTF-8).' }], returns: { type: 'boolean' }, desc: 'Writes a text file.' },
                    { name: 'writeImage', memberKind: 'method', params: [{ name: 'filePath', type: 'string' }, { name: 'base64', type: 'string' }], returns: { type: 'boolean' }, desc: 'Writes an image file from base64 data.' },
                    { name: 'downloadFile', memberKind: 'method', params: [{ name: 'url', type: 'string' }, { name: 'filePath', type: 'string' }], returns: { type: 'boolean' }, desc: 'Downloads a URL to a local file.' },
                ],
            },
            playlists: {
                name: 'playlists',
                summary: 'Enumerate, create and manipulate playlists, their items and the playback queue.',
                members: [
                    { name: 'playlistCount', memberKind: 'property', access: 'read-only', returns: { type: 'number' }, desc: 'The number of playlists.' },
                    { name: 'activePlaylist', memberKind: 'property', access: 'read/write', returns: { type: 'number' }, desc: 'The active playlist index.' },
                    { name: 'playingPlaylist', memberKind: 'property', access: 'read/write', returns: { type: 'number' }, desc: 'The playing playlist index.' },
                    { name: 'getPlaylistName', memberKind: 'method', params: [{ name: 'index', type: 'number' }], returns: { type: 'string' }, desc: 'Returns a playlist name.' },
                    { name: 'setPlaylistName', memberKind: 'method', params: [{ name: 'index', type: 'number' }, { name: 'name', type: 'string' }], returns: { type: 'void' }, desc: 'Renames a playlist.' },
                    { name: 'findPlaylist', memberKind: 'method', params: [{ name: 'name', type: 'string' }], returns: { type: 'number', desc: 'Index, or -1 if not found.' }, desc: 'Finds a playlist by name.' },
                    { name: 'getPlaylistItemCount', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number' }], returns: { type: 'number' }, desc: 'Returns the number of items in a playlist.' },
                    { name: 'getSelectedPlaylistItemCount', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number' }, { name: 'maxItems', type: 'number' }], returns: { type: 'number' }, desc: 'Returns the number of selected items, capped at maxItems.' },
                    { name: 'getFocusedPlaylistItem', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number' }], returns: { type: 'number' }, desc: 'Returns the focused item index of a playlist.' },
                    { name: 'setFocusedPlaylistItem', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number' }, { name: 'itemIndex', type: 'number' }], returns: { type: 'void' }, desc: 'Sets the focused item of a playlist.' },
                    { name: 'ensurePlaylistItemVisible', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number' }, { name: 'itemIndex', type: 'number' }], returns: { type: 'void' }, desc: 'Scrolls a playlist item into view.' },
                    { name: 'executePlaylistDefaultAction', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number' }, { name: 'itemIndex', type: 'number' }], returns: { type: 'void' }, desc: 'Runs the default action (play) on a playlist item.' },
                    { name: 'isPlaylistItemSelected', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number' }, { name: 'itemIndex', type: 'number' }], returns: { type: 'boolean' }, desc: 'Returns whether a playlist item is selected.' },
                    { name: 'createPlaylist', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number', desc: 'Insert position.' }, { name: 'name', type: 'string' }], returns: { type: 'number', desc: 'The index of the new playlist.' }, desc: 'Creates a new playlist.' },
                    { name: 'addPath', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number' }, { name: 'itemIndex', type: 'number' }, { name: 'filePath', type: 'string' }, { name: 'selectAddedItem', type: 'boolean' }], returns: { type: 'void' }, desc: 'Adds a file or directory path to a playlist at an index.' },
                    { name: 'duplicatePlaylist', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number' }, { name: 'name', type: 'string' }], returns: { type: 'number' }, desc: 'Duplicates a playlist.' },
                    { name: 'getPlaylistItems', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number' }], returns: { type: 'string', desc: 'A JSON array of track references.' }, desc: 'Returns the items of a playlist as JSON.' },
                    { name: 'getPlaylistItemHandles', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number' }], returns: { type: 'number', desc: 'An owned metadb handle-list id; release with releaseMetaDBHandleList().' }, desc: 'Returns the items of a playlist as an owned metadb handle list.' },
                    { name: 'getPlaylistItemFormattedText', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number' }, { name: 'itemIndex', type: 'number' }, { name: 'text', type: 'string' }], returns: { type: 'string' }, desc: 'Formats a playlist item with a title-formatting script.' },
                    { name: 'selectPlaylistItem', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number' }, { name: 'itemIndex', type: 'number' }], returns: { type: 'void' }, desc: 'Selects a playlist item.' },
                    { name: 'deselectPlaylistItem', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number' }, { name: 'itemIndex', type: 'number' }], returns: { type: 'void' }, desc: 'Deselects a playlist item.' },
                    { name: 'getSelectedPlaylistItems', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number' }], returns: { type: 'string', desc: 'A JSON array of track references.' }, desc: 'Returns the selected items of a playlist as JSON.' },
                    { name: 'getSelectedPlaylistItemHandles', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number' }], returns: { type: 'number', desc: 'An owned metadb handle-list id; release with releaseMetaDBHandleList().' }, desc: 'Returns the selected items of a playlist as an owned metadb handle list.' },
                    { name: 'removeSelectedPlaylistItems', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number' }], returns: { type: 'void' }, desc: 'Removes the selected items from a playlist.' },
                    { name: 'removeUnselectedPlaylistItems', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number' }], returns: { type: 'void' }, desc: 'Removes the unselected items from a playlist (crops the selection).' },
                    { name: 'clearPlaylistSelection', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number' }], returns: { type: 'void' }, desc: 'Clears the selection of a playlist.' },
                    { name: 'removePlaylistItem', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number' }, { name: 'itemIndex', type: 'number' }], returns: { type: 'void' }, desc: 'Removes a single item from a playlist.' },
                    { name: 'addItemToPlaybackQueue', memberKind: 'method', params: [{ name: 'metaDBHandle', type: 'number' }], returns: { type: 'void' }, desc: 'Adds a track (by metadb handle) to the playback queue.' },
                    { name: 'addPlaylistItemToPlaybackQueue', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number' }, { name: 'playlistItemIndex', type: 'number' }], returns: { type: 'void' }, desc: 'Adds a playlist item to the playback queue.' },
                    { name: 'findPlaybackQueueItemIndex', memberKind: 'method', params: [{ name: 'metaDBHandle', type: 'number' }, { name: 'playlistIndex', type: 'number' }, { name: 'playlistItemIndex', type: 'number' }], returns: { type: 'number' }, desc: 'Finds an item in the playback queue.' },
                    { name: 'flushPlaybackQueue', memberKind: 'method', params: [], returns: { type: 'void' }, desc: 'Clears the playback queue.' },
                    { name: 'getPlaybackQueueContents', memberKind: 'method', params: [], returns: { type: 'string', desc: 'A JSON array of queue items.' }, desc: 'Returns the contents of the playback queue as JSON.' },
                    { name: 'getPlaybackQueueHandles', memberKind: 'method', params: [], returns: { type: 'number', desc: 'An owned metadb handle-list id; release with releaseMetaDBHandleList().' }, desc: 'Returns the playback queue as an owned metadb handle list.' },
                    { name: 'removeItemFromPlaybackQueue', memberKind: 'method', params: [{ name: 'queueIndex', type: 'number' }], returns: { type: 'void' }, desc: 'Removes a single item from the playback queue.' },
                    { name: 'removeItemsFromPlaybackQueue', memberKind: 'method', params: [{ name: 'queueIndexes', type: 'string', desc: 'A comma-separated list of indexes.' }], returns: { type: 'void' }, desc: 'Removes multiple items from the playback queue.' },
                    { name: 'clearPlaylist', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number' }], returns: { type: 'void' }, desc: 'Removes all items from a playlist.' },
                    { name: 'deletePlaylist', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number' }], returns: { type: 'void' }, desc: 'Deletes a playlist.' },
                    { name: 'getPlaylistArtwork', memberKind: 'method', params: [{ name: 'type', type: 'string' }, { name: 'playlistIndex', type: 'number' }, { name: 'itemIndex', type: 'number' }], returns: { type: 'string', desc: 'A data URI.' }, desc: 'Returns the artwork for a playlist item as a data URI.' },
                ],
            },
            autoPlaylists: {
                name: 'autoPlaylists',
                summary: 'Create and identify auto playlists.',
                members: [
                    { name: 'createAutoPlaylist', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number' }, { name: 'name', type: 'string' }, { name: 'query', type: 'string' }, { name: 'sort', type: 'string', optional: true }, { name: 'flags', type: 'number', optional: true, desc: 'Defaults to 0.' }], returns: { type: 'number', desc: 'The index of the new playlist.' }, desc: 'Creates an auto playlist from a query and optional sort.' },
                    { name: 'isAutoPlaylist', memberKind: 'method', params: [{ name: 'playlistIndex', type: 'number' }], returns: { type: 'boolean' }, desc: 'Returns whether a playlist is an auto playlist.' },
                ],
            },
            library: {
                name: 'library',
                summary: 'Query the Media Library and update file metadata (subject to permissions).',
                members: [
                    { name: 'isLibraryEnabled', memberKind: 'property', access: 'read-only', returns: { type: 'boolean' }, desc: 'Whether the Media Library is enabled.' },
                    { name: 'showLibraryPreferences', memberKind: 'method', params: [], returns: { type: 'void' }, desc: 'Opens the Media Library preferences page.' },
                    { name: 'getLibraryItems', memberKind: 'method', params: [], returns: { type: 'number', desc: 'An owned metadb handle-list id; release with releaseMetaDBHandleList().' }, desc: 'Returns all library items as an owned metadb handle list.' },
                    { name: 'searchLibrary', memberKind: 'method', params: [{ name: 'query', type: 'string', optional: true }], returns: { type: 'number', desc: 'An owned metadb handle-list id; release with releaseMetaDBHandleList().' }, desc: 'Searches the library and returns an owned metadb handle list.' },
                    { name: 'getLibraryData', memberKind: 'method', params: [{ name: 'query', type: 'string', optional: true }, { name: 'columns', type: 'string', optional: true, desc: 'A JSON map of column name to title-formatting script.' }], returns: { type: 'string', desc: 'A JSON array of formatted column data.' }, desc: 'Searches the library and returns formatted column data per matching item.' },
                    { name: 'showSearchUI', memberKind: 'method', params: [{ name: 'query', type: 'string', optional: true }], returns: { type: 'void' }, desc: 'Shows the library search UI initialized with a filter.' },
                    { name: 'updateFileInfoFromJSON', memberKind: 'method', params: [{ name: 'json', type: 'string' }], returns: { type: 'boolean' }, desc: 'Updates file metadata from a JSON payload.' },
                    { name: 'updateMetaDBHandleListFileInfoFromJSON', memberKind: 'method', params: [{ name: 'list', type: 'number' }, { name: 'json', type: 'string' }], returns: { type: 'boolean' }, desc: 'Updates file metadata for a metadb handle list from JSON.' },
                ],
            },
            handleList: {
                name: 'handleList',
                summary: 'Operations on owned metadb handle lists. Always release lists when finished.',
                members: [
                    { name: 'getMetaDBHandleListCount', memberKind: 'method', params: [{ name: 'list', type: 'number' }], returns: { type: 'number' }, desc: 'Returns the number of handles in a list.' },
                    { name: 'getMetaDBHandleListItem', memberKind: 'method', params: [{ name: 'list', type: 'number' }, { name: 'index', type: 'number' }], returns: { type: 'number', desc: 'A metadb handle id.' }, desc: 'Returns the handle at an index.' },
                    { name: 'cloneMetaDBHandleList', memberKind: 'method', params: [{ name: 'list', type: 'number' }], returns: { type: 'number', desc: 'A new owned list id.' }, desc: 'Clones a metadb handle list.' },
                    { name: 'clearMetaDBHandleList', memberKind: 'method', params: [{ name: 'list', type: 'number' }], returns: { type: 'void' }, desc: 'Removes all handles from a list.' },
                    { name: 'addMetaDBHandleList', memberKind: 'method', params: [{ name: 'from', type: 'number' }, { name: 'to', type: 'number' }], returns: { type: 'void' }, desc: 'Appends the handles of one list onto another.' },
                    { name: 'releaseMetaDBHandleList', memberKind: 'method', params: [{ name: 'list', type: 'number' }], returns: { type: 'void' }, desc: 'Releases an owned metadb handle list. Call this for every list you obtain.' },
                    { name: 'sortMetaDBHandleListByFormat', memberKind: 'method', params: [{ name: 'list', type: 'number' }, { name: 'text', type: 'string' }], returns: { type: 'void' }, desc: 'Sorts a list by a title-formatting script.' },
                    { name: 'sortMetaDBHandleListByPath', memberKind: 'method', params: [{ name: 'list', type: 'number' }], returns: { type: 'void' }, desc: 'Sorts a list by path.' },
                    { name: 'sortMetaDBHandleListByRelativePath', memberKind: 'method', params: [{ name: 'list', type: 'number' }], returns: { type: 'void' }, desc: 'Sorts a list by relative path.' },
                    { name: 'removeMetaDBHandleListDuplicates', memberKind: 'method', params: [{ name: 'list', type: 'number' }], returns: { type: 'void' }, desc: 'Removes duplicate handles from a list.' },
                    { name: 'calculateMetaDBHandleListDuration', memberKind: 'method', params: [{ name: 'list', type: 'number' }], returns: { type: 'number', desc: 'Total duration in seconds.' }, desc: 'Calculates the total duration of a list.' },
                    { name: 'formatMetaDBHandleList', memberKind: 'method', params: [{ name: 'list', type: 'number' }, { name: 'script', type: 'string' }], returns: { type: 'string', desc: 'A JSON array of formatted strings.' }, desc: 'Formats every handle in a list with a title-formatting script.' },
                ],
            },
            handlePointer: {
                name: 'handlePointer',
                summary: 'Create metadb handles from paths (experimental). Delete pointers when finished.',
                members: [
                    { name: 'createMetaDBHandlePtr', memberKind: 'method', params: [{ name: 'path', type: 'string' }, { name: 'subsongIndex', type: 'number', optional: true, desc: 'Defaults to 0.' }], returns: { type: 'number', desc: 'A metadb handle pointer id.' }, desc: 'Creates a metadb handle pointer from a path and optional subsong index.' },
                    { name: 'deleteMetaDBHandlePtr', memberKind: 'method', params: [{ name: 'metaDBHandlePtr', type: 'number' }], returns: { type: 'void' }, desc: 'Deletes a metadb handle pointer.' },
                    { name: 'getHandleFromMetaDBHandlePtr', memberKind: 'method', params: [{ name: 'metaDBHandlePtr', type: 'number' }], returns: { type: 'number', desc: 'A metadb handle id.' }, desc: 'Gets the metadb handle from a metadb handle pointer.' },
                ],
            },
            handle: {
                name: 'handle',
                summary: 'Read individual metadb handles obtained from lists or pointers.',
                members: [
                    { name: 'getMetaDBHandlePath', memberKind: 'method', params: [{ name: 'handle', type: 'number' }], returns: { type: 'string' }, desc: 'Returns the absolute path of a handle.' },
                    { name: 'getMetaDBHandleRelativePath', memberKind: 'method', params: [{ name: 'handle', type: 'number' }], returns: { type: 'string' }, desc: 'Returns the relative path of a handle.' },
                    { name: 'getMetaDBHandleLength', memberKind: 'method', params: [{ name: 'handle', type: 'number' }], returns: { type: 'number', desc: 'Length in seconds.' }, desc: 'Returns the track length of a handle.' },
                    { name: 'formatMetaDBHandleTitle', memberKind: 'method', params: [{ name: 'handle', type: 'number' }, { name: 'text', type: 'string' }], returns: { type: 'string' }, desc: 'Formats the title of a handle with a title-formatting script.' },
                ],
            },
            os: {
                name: 'os',
                summary: 'Launch external programs and shell operations (subject to permissions).',
                members: [
                    { name: 'execute', memberKind: 'method', params: [{ name: 'filePath', type: 'string', desc: 'File, folder or URL to open.' }, { name: 'arguments', type: 'string', optional: true }, { name: 'directoryPath', type: 'string', optional: true, desc: 'Working directory.' }, { name: 'operation', type: 'string', optional: true, desc: "Verb, e.g. 'open', 'edit', 'print'." }, { name: 'showMode', type: 'number', optional: true, desc: 'ShowWindow mode; defaults to 1 (normal).' }], returns: { type: 'void' }, desc: 'Performs a shell operation via ShellExecute.', example: "chrome.webview.hostObjects.sync.foo_uie_webview.execute('https://www.foobar2000.org/');" },
                ],
            },
            panel: {
                name: 'panel',
                summary: 'Control the panel window.',
                members: [
                    { name: 'isFullScreen', memberKind: 'property', access: 'read-only', returns: { type: 'boolean' }, desc: 'Whether the panel is full-screen.' },
                    { name: 'toggleFullScreen', memberKind: 'method', params: [], returns: { type: 'void' }, desc: 'Toggles full-screen mode.' },
                ],
            },
            messaging: {
                name: 'messaging',
                summary: 'Broadcast messages to the on_notify_data() callback of other panels.',
                members: [
                    { name: 'notifyOthers', memberKind: 'method', params: [{ name: 'name', type: 'string' }, { name: 'info', type: 'string', desc: 'A string; serialize structured data with JSON.stringify().' }], returns: { type: 'void' }, desc: 'Broadcasts a notification to all other panels.', example: "chrome.webview.hostObjects.sync.foo_uie_webview.notifyOthers('theme', JSON.stringify({ accent: '#c00' }));" },
                ],
            },
            visualisation: {
                name: 'visualisation',
                summary: 'Access the visualisation audio data.',
                members: [
                    { name: 'requestSharedBuffer', memberKind: 'method', params: [], returns: { type: 'void' }, desc: 'Requests the shared audio buffer; delivered to the sharedbufferreceived event.' },
                ],
            },
            permissions: {
                name: 'permissions',
                summary: 'Query the permissions granted to the template in Preferences.',
                members: [
                    { name: 'canReadFiles', memberKind: 'property', access: 'read-only', returns: { type: 'boolean' }, desc: 'Whether reading files is permitted.' },
                    { name: 'canReadDirectories', memberKind: 'property', access: 'read-only', returns: { type: 'boolean' }, desc: 'Whether reading directories is permitted.' },
                    { name: 'canExecuteShellOperations', memberKind: 'property', access: 'read-only', returns: { type: 'boolean' }, desc: 'Whether shell operations are permitted.' },
                    { name: 'canWriteFiles', memberKind: 'property', access: 'read-only', returns: { type: 'boolean' }, desc: 'Whether writing files is permitted.' },
                ],
            },
        },
    },

    // Events delivered to fb2k.on(name, handler). Grouped for display.
    eventGroups: [
        {
            name: 'Playback',
            events: [
                { name: 'playback:starting', payload: '{ command: string; paused: boolean }', desc: 'Playback is about to start.' },
                { name: 'playback:trackChanged', payload: 'Fb2kTrack', desc: 'The playing track changed.' },
                { name: 'playback:stopped', payload: '{ reason: string }', desc: 'Playback stopped.' },
                { name: 'playback:seeked', payload: '{ time: number }', desc: 'The user seeked to a new position.' },
                { name: 'playback:paused', payload: '{ paused: boolean }', desc: 'The paused state changed.' },
                { name: 'playback:edited', payload: '{}', desc: 'The playing item was edited.' },
                { name: 'playback:dynamicInfo', payload: '{}', desc: 'Dynamic stream info changed.' },
                { name: 'playback:dynamicTrackInfo', payload: '{}', desc: 'Dynamic per-track info changed.' },
                { name: 'playback:time', payload: '{ time: number }', desc: 'Playback time tick (once per second).' },
                { name: 'playback:volumeChanged', payload: '{ volume: number }', desc: 'The volume changed (dBFS).' },
                { name: 'playback:orderChanged', payload: '{ index: number }', desc: 'The playback order changed.' },
                { name: 'playback:queueChanged', payload: '{ origin: 0 | 1 | 2 }', desc: 'The playback queue changed. Origin: 0 = user added, 1 = user removed, 2 = playback advanced.' },
            ],
        },
        {
            name: 'Media Library',
            events: [
                { name: 'library:itemsAdded', payload: '{ items: Fb2kTrackRef[] }', desc: 'Items were added to the library.' },
                { name: 'library:itemsModified', payload: '{ items: Fb2kTrackRef[] }', desc: 'Library items were modified.' },
                { name: 'library:itemsRemoved', payload: '{ items: Fb2kTrackRef[] }', desc: 'Items were removed from the library.' },
            ],
        },
        {
            name: 'Playlists',
            events: [
                { name: 'playlist:itemsAdded', payload: '{ playlist: number; start: number; items: Fb2kTrackRef[] }', desc: 'Items were added to a playlist.' },
                { name: 'playlist:itemsReordered', payload: '{ playlist: number; order: number[] }', desc: 'Playlist items were reordered.' },
                { name: 'playlist:itemsRemoving', payload: '{ playlist: number; mask: number[]; newCount: number }', desc: 'Playlist items are about to be removed.' },
                { name: 'playlist:itemsRemoved', payload: '{ playlist: number; mask: number[]; newCount: number }', desc: 'Playlist items were removed.' },
                { name: 'playlist:selectionChanged', payload: '{ playlist: number; mask: number[] }', desc: 'The playlist selection changed.' },
                { name: 'playlist:focusChanged', payload: '{ playlist: number; from: number; to: number }', desc: 'The focused playlist item changed.' },
                { name: 'playlist:itemsModified', payload: '{ playlist: number; mask: number[] }', desc: 'Playlist items were modified.' },
                { name: 'playlist:itemsModifiedFromPlayback', payload: '{ playlist: number; mask: number[] }', desc: 'Playlist items were modified due to playback.' },
                { name: 'playlist:itemsReplaced', payload: '{ playlist: number; items: Fb2kTrackRef[] }', desc: 'Playlist items were replaced.' },
                { name: 'playlist:ensureVisible', payload: '{ playlist: number; item: number }', desc: 'A playlist item was scrolled into view.' },
                { name: 'playlist:activated', payload: '{ from: number; to: number }', desc: 'The active playlist changed.' },
                { name: 'playlist:created', payload: '{ index: number; name: string }', desc: 'A playlist was created.' },
                { name: 'playlist:reordered', payload: '{ order: number[] }', desc: 'Playlists were reordered.' },
                { name: 'playlist:removing', payload: '{ mask: number[]; newCount: number }', desc: 'Playlists are about to be removed.' },
                { name: 'playlist:removed', payload: '{ mask: number[]; newCount: number }', desc: 'Playlists were removed.' },
                { name: 'playlist:renamed', payload: '{ index: number; name: string }', desc: 'A playlist was renamed.' },
                { name: 'playlist:defaultFormatChanged', payload: '{}', desc: 'The default playlist format changed.' },
            ],
        },
        {
            name: 'Inter-panel messaging',
            events: [
                { name: 'panel:notify', payload: '{ name: string; info: string }', desc: 'A message from another panel (see panel.notify).' },
            ],
        },
        {
            name: 'Visualisation',
            events: [
                {
                    name: 'visualisation:timer',
                    payload: '{ sampleCount: number; sampleRate: number; channelCount: number; channelConfig: number; windowOffset: number }',
                    desc: 'A visualisation timer tick with audio-frame parameters.',
                },
                { name: 'visualisation:sharedBuffer', payload: 'Event', desc: 'The shared buffer is available (see panel.requestSharedBuffer).' },
            ],
        },
    ],

    // fb2k façade members.
    facade: {
        kind: 'facade',
        name: 'fb2k',
        summary: 'The global façade injected into every template. Access it as fb2k or window.fb2k.',
        members: [
            {
                name: 'fb2k.invoke(path, params?)',
                returns: { type: 'Promise<Result>' },
                desc: 'Calls a host method identified by a dotted path. Always returns a Promise.',
                example: "await fb2k.invoke('playback.play', { paused: false });",
            },
            {
                name: 'fb2k.invokeSync(path, params?)',
                returns: { type: 'Result' },
                desc: 'Blocking variant of invoke(). Returns the result directly; use for simple getters and synchronous compatibility layers.',
                example: "const volume = fb2k.invokeSync('playback.getVolume');",
            },
            {
                name: 'fb2k.<namespace>.<method>(…)',
                returns: { type: 'Promise<Result>' },
                desc: 'Namespaced helper mirroring every invoke() path (built automatically from the routing table). Each helper returns a Promise and accepts either a params object or positional arguments — both forms are equivalent.',
                example: "await fb2k.playback.play({ paused: false });\nawait fb2k.playback.seek(42.5);            // positional\nawait fb2k.component.print('Hello');       // === fb2k.invoke('component.print', { text: 'Hello' })\nawait fb2k.playlist.setName(0, 'Favourites');",
            },
            {
                name: 'fb2k.on(event, handler)',
                returns: { type: '() => void', desc: 'An unsubscribe function.' },
                desc: 'Subscribes to an event. Returns a function that removes the subscription. Fires reliably even when a template also declares top-level onPlayback* / on_notify_data functions — those legacy callbacks are chained rather than allowed to replace the dispatcher.',
                example: "const off = fb2k.on('playback:trackChanged', () => refresh());\noff(); // ...later, stop listening.",
            },
            {
                name: 'fb2k.off(event, handler)',
                returns: { type: 'void' },
                desc: 'Removes a previously-registered event handler.',
            },
            {
                name: 'fb2k.once(event, handler)',
                returns: { type: '() => void' },
                desc: 'Subscribes to an event for a single delivery, then auto-unsubscribes.',
                example: "fb2k.once('visualisation:sharedBuffer', (e) => startVisualiser(e));",
            },
            {
                name: 'fb2k.emit(event, payload)',
                returns: { type: 'void' },
                desc: 'Emits an event to local subscribers. Mainly used internally by the bridge.',
            },
            {
                name: 'fb2k.methods',
                returns: { type: 'string[]' },
                desc: 'The list of dotted method paths accepted by invoke() / invokeSync().',
                example: 'console.log(fb2k.methods);',
            },
            {
                name: 'fb2k.host',
                returns: { type: 'unknown' },
                desc: 'Low-level async host-object proxy (escape hatch for uncovered APIs).',
            },
            {
                name: 'fb2k.hostSync',
                returns: { type: 'unknown' },
                desc: 'Low-level synchronous host-object proxy (escape hatch for uncovered APIs).',
            },
        ],
    },

    // Data shapes.
    types: [
        {
            name: 'Fb2kTrackRef',
            desc: 'A single track reference as returned by playlist and library queries.',
            fields: [
                { name: 'path', type: 'string' },
                { name: 'subsong', type: 'number' },
            ],
        },
        {
            name: 'Fb2kPlaybackQueueItem',
            desc: 'A queued track and its source playlist location, or -1 when no playlist location is associated.',
            fields: [
                { name: 'handle', type: 'Fb2kTrackRef' },
                { name: 'playlistIndex', type: 'number' },
                { name: 'playlistItemIndex', type: 'number' },
            ],
        },
        {
            name: 'Fb2kPlaybackState',
            desc: 'A snapshot of the current playback state.',
            fields: [
                { name: 'isPlaying', type: 'boolean' },
                { name: 'isPaused', type: 'boolean' },
                { name: 'stopAfterCurrent', type: 'boolean' },
                { name: 'length', type: 'number', desc: 'Length of the current track, in seconds.' },
                { name: 'position', type: 'number', desc: 'Playback position within the current track, in seconds.' },
                { name: 'canSeek', type: 'boolean' },
                { name: 'volume', type: 'number', desc: 'Volume, in dBFS.' },
                { name: 'isMuted', type: 'boolean' },
            ],
        },
        {
            name: 'Fb2kComponentVersion',
            desc: 'The component version.',
            fields: [
                { name: 'value', type: 'number', desc: 'Packed version integer (major << 24 | minor << 16 | patch << 8 | build).' },
                { name: 'text', type: 'string' },
            ],
        },
        {
            name: 'Fb2kTrack',
            desc: 'A lightweight snapshot of a track.',
            fields: [
                { name: 'artist', type: 'string' },
                { name: 'title', type: 'string' },
                { name: 'album', type: 'string' },
                { name: 'path', type: 'string' },
                { name: 'length', type: 'number', desc: 'Track length, in seconds.' },
                { name: 'position', type: 'number', desc: 'Playback position within the track, in seconds.' },
            ],
        },
        {
            name: 'Fb2kLastError',
            desc: 'The last error recorded by the host.',
            fields: [
                { name: 'number', type: 'number' },
                { name: 'message', type: 'string' },
            ],
        },
    ],
};
