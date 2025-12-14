export async function Get_yik() {
    const response = await fetch('https://yik-backend.onrender.com/api/yik', {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    });
    const data = await response.json();
    return data;
}