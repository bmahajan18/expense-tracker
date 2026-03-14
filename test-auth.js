#!/usr/bin/env node

/**
 * Authentication Test Script
 * Run this to test if login/signup is working
 * Usage: node test-auth.js
 */

const http = require('http');

const BASE_URL = 'http://localhost:5001';

// Helper function to make requests
function makeRequest(method, path, data = null) {
    return new Promise((resolve, reject) => {
        const url = new URL(path, BASE_URL);
        
        const options = {
            hostname: url.hostname,
            port: url.port,
            path: url.pathname,
            method: method,
            headers: {
                'Content-Type': 'application/json'
            }
        };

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
        req.setTimeout(5000, () => {
            req.destroy();
            reject(new Error('Request timeout'));
        });

        if (data) {
            req.write(JSON.stringify(data));
        }
        req.end();
    });
}

async function runTests() {
    console.log('🧪 Testing Authentication Endpoints\n');
    console.log('='.repeat(50));

    // Test 1: Health Check
    console.log('\n1. Testing Health Check...');
    try {
        const health = await makeRequest('GET', '/api/health');
        console.log('   Status:', health.status);
        console.log('   Response:', JSON.stringify(health.data));
        if (health.status === 200) {
            console.log('   ✅ Backend is running!');
        } else {
            console.log('   ❌ Backend health check failed');
            return;
        }
    } catch (error) {
        console.log('   ❌ Cannot connect to backend:', error.message);
        console.log('   Make sure the backend is running: cd Backend && yarn dev');
        return;
    }

    // Test 2: Register a test user
    console.log('\n2. Testing Registration...');
    const testUser = {
        username: 'testuser_' + Date.now(),
        email: 'test_' + Date.now() + '@example.com',
        password: 'testpass123'
    };

    try {
        const register = await makeRequest('POST', '/api/register', testUser);
        console.log('   Status:', register.status);
        console.log('   Response:', JSON.stringify(register.data));
        
        if (register.status === 201) {
            console.log('   ✅ Registration successful!');
            console.log('   Token received:', register.data.token ? 'Yes' : 'No');
            
            // Test 3: Login with the same user
            console.log('\n3. Testing Login with new user...');
            const login = await makeRequest('POST', '/api/login', {
                email: testUser.email,
                password: testUser.password
            });
            console.log('   Status:', login.status);
            console.log('   Response:', JSON.stringify(login.data));
            
            if (login.status === 200) {
                console.log('   ✅ Login successful!');
            } else {
                console.log('   ❌ Login failed');
            }
        } else if (register.status === 400 && register.data.message.includes('already')) {
            console.log('   ℹ️  User already exists, trying to login...');
            
            const login = await makeRequest('POST', '/api/login', {
                email: testUser.email,
                password: testUser.password
            });
            console.log('   Status:', login.status);
            console.log('   Response:', JSON.stringify(login.data));
        } else {
            console.log('   ❌ Registration failed');
        }
    } catch (error) {
        console.log('   ❌ Error:', error.message);
    }

    // Test 4: Try login with wrong password
    console.log('\n4. Testing Login with wrong password...');
    try {
        const loginWrong = await makeRequest('POST', '/api/login', {
            email: testUser.email,
            password: 'wrongpassword'
        });
        console.log('   Status:', loginWrong.status);
        console.log('   Response:', JSON.stringify(loginWrong.data));
        
        if (loginWrong.status === 400) {
            console.log('   ✅ Correctly rejected wrong password');
        }
    } catch (error) {
        console.log('   ❌ Error:', error.message);
    }

    // Test 5: Try login with non-existent user
    console.log('\n5. Testing Login with non-existent user...');
    try {
        const loginNonExistent = await makeRequest('POST', '/api/login', {
            email: 'nonexistent@example.com',
            password: 'somepassword'
        });
        console.log('   Status:', loginNonExistent.status);
        console.log('   Response:', JSON.stringify(loginNonExistent.data));
        
        if (loginNonExistent.status === 400) {
            console.log('   ✅ Correctly rejected non-existent user');
        }
    } catch (error) {
        console.log('   ❌ Error:', error.message);
    }

    console.log('\n' + '='.repeat(50));
    console.log('🧪 Tests completed!');
    console.log('\nIf all tests pass, the backend is working correctly.');
    console.log('If frontend still fails, check the proxy configuration.');
}

runTests().catch(console.error);

