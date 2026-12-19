import {startServer} from './server/start.mjs';
startServer().catch(error=>{console.error(error.message);process.exitCode=1});
