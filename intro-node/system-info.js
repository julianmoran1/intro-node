import os from 'node:os'
import ms from 'ms';

console.log('sistema', os.hostname())
console.log('tiempo de actividad de sistema', ms(os.uptime(), { long: true }))