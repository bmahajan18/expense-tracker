const http = require('http');

const BASE_URL = 'http://localhost:5001';

// Helper function to make requests
function makeRequest(method, path, data = null, token = null) {
    return new Promise((resolve, reject) => {
        const url = new URL('/api/v1' + path, BASE_URL);

        const options = {
            hostname: url.hostname,
            port: url.port,
            path: url.pathname,
            method: method,
            headers: {
                'Content-Type': 'application/json'
            }
        };

        if (token) {
            options.headers['Authorization'] = `Bearer ${token}`;
        }

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', chunk => body += chunk);
            res.on('end', () => {
                try {
                    const json = JSON.parse(body);
                    resolve({ status: res.statusCode, data: json });
                } catch (e) {
                    resolve({ status: res.statusCode, data: body });
                }
            });
        });

        req.on('error', reject);

        if (data) {
            req.write(JSON.stringify(data));
        }
        req.end();
    });
}

// Auth Helper
function login(email, password) {
    return new Promise((resolve, reject) => {
        const data = JSON.stringify({ email, password });
        const options = {
            hostname: 'localhost',
            port: 5001,
            path: '/api/v1/login',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': data.length
            }
        };
        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', chunk => body += chunk);
            res.on('end', () => {
                try {
                    const json = JSON.parse(body);
                    resolve(json);
                } catch (e) { resolve(body) }
            });
        });
        req.on('error', reject);
        req.write(data);
        req.end();
    });
}

// Register Helper
function register(username, email, password) {
    return new Promise((resolve, reject) => {
        const data = JSON.stringify({ username, email, password });
        const options = {
            hostname: 'localhost',
            port: 5001,
            path: '/api/v1/register',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': data.length
            }
        };
        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', chunk => body += chunk);
            res.on('end', () => {
                try {
                    const json = JSON.parse(body);
                    resolve(json);
                } catch (e) { resolve(body) }
            });
        });
        req.on('error', reject);
        req.write(data);
        req.end();
    });
}


// Test Data
const validIncome = {
    title: 'Test Salary',
    amount: 5000,
    category: 'salary',
    description: 'Monthly salary test',
    date: new Date().toISOString()
};

const invalidIncomeMissingDate = {
    title: 'Test Salary No Date',
    amount: 5000,
    category: 'salary',
    description: 'Monthly salary test'
};

const invalidIncomeNegativeAmount = {
    title: 'Test Salary Negative',
    amount: -5000,
    category: 'salary',
    description: 'Monthly salary test',
    date: new Date().toISOString()
};

async function runTests() {
    console.log('🧪 Testing Income Addition (HTTP)...\n');

    // 1. Register/Login
    let token;
    try {
        const email = 'test_income_' + Date.now() + '@example.com';
        const password = 'password123';
        const username = 'test_income_' + Date.now();

        console.log('1. Registering...');
        await register(username, email, password);

        console.log('2. Logging in...');
        const loginRes = await login(email, password);
        token = loginRes.token;
        console.log('   ✅ Logged in. Token received.');

    } catch (error) {
        console.error('   ❌ Auth Failed:', error);
        return;
    }

    // 2. Test Valid Income
    console.log('\n3. Testing Valid Income Addition...');
    try {
        const res = await makeRequest('POST', '/add-income', validIncome, token);
        if (res.status === 200) {
            console.log('   ✅ Success:', res.data.message);
        } else {
            console.log('   ❌ Failed:', res.data.message);
        }
    } catch (error) {
        console.error('   ❌ Failed:', error);
    }

    // 3. Test Missing Date
    console.log('\n4. Testing Missing Date...');
    try {
        const res = await makeRequest('POST', '/add-income', invalidIncomeMissingDate, token);
        if (res.status === 400) {
            console.log('   ✅ Correctly failed:', res.data.message);
        } else {
            console.log('   ❌ Should have failed but status is', res.status);
        }
    } catch (error) {
        console.log('   ✅ Correctly failed:', error);
    }

    // 4. Test Negative Amount
    console.log('\n5. Testing Negative Amount...');
    try {
        const res = await makeRequest('POST', '/add-income', invalidIncomeNegativeAmount, token);
        if (res.status === 400) {
            console.log('   ✅ Correctly failed:', res.data.message);
        } else {
            console.log('   ❌ Should have failed but status is', res.status);
        }
    } catch (error) {
        console.log('   ✅ Correctly failed:', error);
    }
}

runTests();
