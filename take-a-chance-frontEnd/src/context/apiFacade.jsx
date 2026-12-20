
const BASE_URL = "http://localhost:7070";
const TOKEN_KEY = "jwtToken";

// Gemmer JWT i localStorage
function setToken(token) {
    localStorage.setItem(TOKEN_KEY, token);
}

// Henter JWT fra localStorage
function getToken() {
    return localStorage.getItem(TOKEN_KEY);
}

// Kontrollerer om brugeren har en token
function loggedIn() {
    return getToken() !== null;
}

// Fjerner JWT fra localStorage
function logout() {
    localStorage.removeItem(TOKEN_KEY);
}

// Dekoder informationerne i JWT
function getTokenData() {
    const token = getToken();

    if (!token) {
        return null;
    }

    const payloadBase64 = token.split(".")[1];

    const decodedPayload = JSON.parse(
        atob(payloadBase64)
    );

    return decodedPayload;
}

// Genererer fetch-options
function makeOptions(method, addToken, body) {
    const options = {
        method: method,
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
        }
    };

    if (addToken && loggedIn()) {
        options.headers["Authorization"] =
            `Bearer ${getToken()}`;
    }

    if (body) {
        options.body = JSON.stringify(body);
    }

    return options;
}

// Håndterer HTTP-fejl

async function handleHttpErrors(response) {
    const text = await response.text();
    const data = text ? JSON.parse(text) : null;

    if (!response.ok) {
        throw new Error(
            (data && (data.error || data.message)) || "Der opstod en fejl"
        );
    }

    return data;
}

// Login med email og password
async function login(email, password) {
    const options = makeOptions("POST", false, {
        email: email,
        password: password
    });

    const response = await fetch(
        `${BASE_URL}/users/login`,
        options
    );

    const data = await handleHttpErrors(response);

    setToken(data.token);

    return data;
}

// Henter data fra beskyttede endpoints
async function fetchData(url, method = "GET", body = null) {
    const options = makeOptions(method, true, body);

    const response = await fetch(
        `${BASE_URL}${url}`,
        options
    );

    return handleHttpErrors(response);
}

const facade = {
    setToken,
    getToken,
    loggedIn,
    logout,
    getTokenData,
    makeOptions,
    login,
    fetchData
};

export default facade;
