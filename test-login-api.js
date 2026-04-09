async function testLogin() {
    try {
        const res = await fetch('http://localhost:3000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'test@example.com',
                password: 'Password123'
            })
        });
        const data = await res.json();
        console.log('Status:', res.status);
        console.log('Data:', data);
        console.log('Cookies:', res.headers.get('set-cookie'));
    } catch (err) {
        console.error('Fetch Error:', err);
    }
}

testLogin();
