(() => {
  // Register read-only WebMCP tool for in-browser AI agents when supported.
  const mc = typeof navigator !== 'undefined' ? navigator.modelContext : null;
  if (!mc || typeof mc.registerTool !== 'function') return;

  try {
    mc.registerTool({
      name: 'get_studio_services',
      description: 'Get Suryakanth R freelance services, selected client work, FAQs, and inquiry contact details.',
      inputSchema: {
        type: 'object',
        properties: {},
        additionalProperties: false
      },
      async execute() {
        return {
          owner: 'Suryakanth R',
          website: 'https://studio.suryakanth.in/',
          mainPortfolio: 'https://suryakanth.in/',
          email: 'suryakanth1011@gmail.com',
          phone: '+91 90808 08376',
          services: typeof services !== 'undefined' ? services.map(({ title, need, text }) => ({ title, need, text })) : [],
          clientSites: typeof sites !== 'undefined' ? sites.map(({ id, name, type, url, summary }) => ({ id, name, type, url, summary })) : []
        };
      }
    });
  } catch {
    // Ignore registration errors on partial browser implementations.
  }
})();
