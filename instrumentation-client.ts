import { initBotId } from 'botid/client/core';

initBotId({ protect: [{ path: '/api/demo/', method: 'POST' }, { path: '/api/demo', method: 'POST' }] });
