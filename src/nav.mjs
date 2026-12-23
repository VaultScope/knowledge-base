// Categories and page order. Every file in content/ must be listed here.
const line = {
  blocks: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
  factory: '<path d="M3 21V9l6 4V9l6 4V4h6v17z"/>',
  paw: '<circle cx="7" cy="9" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="17" cy="9" r="2"/><path d="M8 17c0-3 2-5 4-5s4 2 4 5c0 3-2 2-4 2s-4 1-4-2z"/>',
  axe: '<path d="M14 4l6 6-3 3-6-6zM13 9L4 18l2 2 9-9"/>',
  car: '<path d="M5 16v3M19 16v3M3 16v-4l2-6h14l2 6v4zM3 12h18"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18-3-3-3-15 0-18z"/>',
  database: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>',
  tool: '<path d="M14.5 6a4 4 0 0 0 5 5L11 19.500a2.1 2.1 0 0 1-3-3z"/><path d="M14.5 6a4 4 0 0 1 5-1l-2.5 2.5 1 2 2.500-2.500"/>',
};
const pages = (folder, ...names) => names.map((n) => `${folder}/${n}`);

export default [
  { title: 'Everyday tasks', icon: line.tool, about: 'Files, logs, backups, domains and connection problems.', pages: ['index', ...pages('general', 'files-and-sftp', 'console-and-logs', 'backups', 'schedules', 'updates-and-reinstall', 'custom-domain', 'move-from-another-host', 'discord-bot', 'cannot-connect')] },
  { title: 'Minecraft', icon: line.blocks, about: 'Plugins, mods, modpacks, worlds and crashes.', pages: pages('minecraft', 'plugins', 'mods', 'modpacks', 'worlds', 'admins', 'versions', 'settings', 'bedrock', 'performance', 'pregenerate', 'essential-plugins', 'gamerules', 'resource-pack', 'crash-reports', 'problems') },
  { title: 'Satisfactory', icon: line.factory, about: 'Claim the server, add mods, move your save.', pages: pages('satisfactory', 'first-setup', 'mods', 'saves', 'server-settings', 'problems') },
  { title: 'Palworld', icon: line.paw, about: 'World settings, admin commands and saves.', pages: pages('palworld', 'settings', 'difficulty-presets', 'admin', 'saves', 'mods', 'problems') },
  { title: 'Rust', icon: line.axe, about: 'Oxide and Carbon plugins, admins and wipes.', pages: pages('rust', 'plugins', 'admin', 'wipe-and-map', 'server-branding', 'problems') },
  { title: 'FiveM', icon: line.car, about: 'Resources, txAdmin and licence keys.', pages: pages('fivem', 'resources', 'database', 'frameworks', 'txadmin-and-admins', 'problems') },
  { title: 'Web apps and tools', icon: line.globe, about: 'First steps and fixes for the ready-made apps.', pages: pages('apps', 'static-site', 'caddy', 'uptime-kuma', 'filebrowser', 'gitea-and-forgejo', 'pocketbase', 'ntfy', 'nodvard-deck') },
  { title: 'Databases', icon: line.database, about: 'Connect, back up and restore.', pages: pages('databases', 'postgresql', 'mariadb', 'redis') },
  { title: 'Runtimes', icon: line.code, about: 'Run your own code.', pages: pages('runtimes', 'your-code', 'nodejs', 'python', 'bun', 'deno', 'go', 'java', 'rust', 'dart-elixir-luvit') },
];
