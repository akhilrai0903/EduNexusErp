const axios = require('axios');
const { spawn } = require('child_process');

console.log('Starting backend process to verify...');
const server = spawn('cmd.exe', ['/c', 'npm run start'], {
  cwd: 'c:\\Users\\karun\\Desktop\\erp\\School_suit\\backend',
  stdio: 'pipe'
});

server.stdout.on('data', (d) => process.stdout.write(d.toString()));
server.stderr.on('data', (d) => process.stderr.write(d.toString()));

setTimeout(async () => {
  try {
    const res = await axios.post('http://localhost:3000/auth/login', {
      email: 'admin@schoolsuite.com',
      password: 'admin123'
    });
    console.log('\n=======================================');
    console.log('🚀 TEST LOGIN SUCCESSFUL!');
    console.log('Admin user verified. Status code:', res.status);
    console.log('Access token generated:', !!res.data.accessToken || !!res.data.token || !!res.data.access_token);
    console.log('=======================================\n');
  } catch (err) {
    console.error('\nLogin response test error:', err.response ? err.response.data : err.message);
  } finally {
    spawn('taskkill', ['/pid', server.pid, '/f', '/t']);
    process.exit(0);
  }
}, 9000);
