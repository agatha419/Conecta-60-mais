const config = {
  apiKey: 'AIzaSyAqiWd1P-60Top80EKRRIjyIxf3R4T781A',
  authDomain: 'conecta-60-mais.firebaseapp.com',
  projectId: 'conecta-60-mais',
  appId: '1:112503967995:web:bf38896cdeb0c7cba9a05e'
};

const modal = document.getElementById('auth-modal');
const form = document.getElementById('auth-form');
const email = document.getElementById('auth-email');
const password = document.getElementById('auth-password');
const message = document.getElementById('auth-message');
const submit = document.getElementById('auth-submit');
const toggle = document.getElementById('auth-toggle');
const close = document.getElementById('auth-close');
const login = document.getElementById('auth-login');
const signup = document.getElementById('auth-signup');
const logout = document.getElementById('auth-logout');
const sideLogout = document.getElementById('side-logout');
const userLabel = document.getElementById('auth-user');
const avatar = document.querySelector('.bar2 .av');

let mode = 'login';
let auth;
let sdk;
let busy = false;
let setupError = '';

function openAuth(nextMode) {
  mode = nextMode;
  document.getElementById('auth-form-title').textContent = mode === 'login' ? 'Entrar' : 'Criar conta';
  submit.textContent = mode === 'login' ? 'Entrar' : 'Cadastrar';
  toggle.textContent = mode === 'login' ? 'Não tem conta? Cadastre-se' : 'Já tem conta? Entre aqui';
  password.autocomplete = mode === 'login' ? 'current-password' : 'new-password';
  password.value = '';
  message.textContent = setupError;
  if (!modal.open) modal.showModal();
  email.focus();
}

function errorMessage(error) {
  const messages = {
    'auth/email-already-in-use': 'Este e-mail já possui uma conta. Tente entrar.',
    'auth/invalid-email': 'Confira o endereço de e-mail informado.',
    'auth/invalid-credential': 'E-mail ou senha incorretos.',
    'auth/wrong-password': 'E-mail ou senha incorretos.',
    'auth/user-not-found': 'E-mail ou senha incorretos.',
    'auth/weak-password': 'Escolha uma senha mais forte, com pelo menos 6 caracteres.',
    'auth/configuration-not-found': 'O Firebase Authentication ainda não foi configurado neste projeto.',
    'auth/operation-not-allowed': 'O acesso por e-mail e senha ainda não está ativado no Firebase.',
    'auth/network-request-failed': 'Não foi possível conectar. Confira sua internet e tente novamente.',
    'auth/too-many-requests': 'Muitas tentativas. Aguarde um pouco e tente novamente.'
  };
  if (messages[error.code]) return messages[error.code];
  console.error('Erro de autenticação Firebase:', error);
  return 'Não foi possível concluir a operação. Tente novamente.';
}

function setBusy(value) {
  busy = value;
  submit.disabled = value;
  toggle.disabled = value;
  close.disabled = value;
}

login.addEventListener('click', () => openAuth('login'));
signup.addEventListener('click', () => openAuth('signup'));
document.getElementById('free-signup').addEventListener('click', () => {
  if (auth?.currentUser) {
    alert('Você já está conectado à sua conta.');
  } else {
    openAuth('signup');
  }
});
toggle.addEventListener('click', () => openAuth(mode === 'login' ? 'signup' : 'login'));
close.addEventListener('click', () => modal.close());
modal.addEventListener('cancel', event => { if (busy) event.preventDefault(); });
modal.addEventListener('close', () => { password.value = ''; });

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (busy) return;
  if (!auth || !sdk) {
    message.textContent = setupError || 'Aguarde a conexão com o Firebase e tente novamente.';
    return;
  }
  if (mode === 'signup' && password.value.length < 6) {
    message.textContent = 'A senha deve ter pelo menos 6 caracteres.';
    return;
  }
  setBusy(true);
  message.textContent = 'Aguarde...';
  try {
    if (mode === 'signup') {
      await sdk.createUserWithEmailAndPassword(auth, email.value.trim(), password.value);
    } else {
      await sdk.signInWithEmailAndPassword(auth, email.value.trim(), password.value);
    }
    form.reset();
    modal.close();
    location.hash = 'cursos';
  } catch (error) {
    message.textContent = errorMessage(error);
  } finally {
    setBusy(false);
  }
});

async function signOut() {
  if (!auth || !sdk) {
    alert(setupError || 'Aguarde a conexão com o Firebase e tente novamente.');
    return;
  }
  try {
    await sdk.signOut(auth);
    location.hash = 'inicio';
  } catch (error) {
    alert(errorMessage(error));
  }
}

logout.addEventListener('click', signOut);
sideLogout.addEventListener('click', event => {
  if (auth?.currentUser) {
    event.preventDefault();
    signOut();
  }
});

try {
  const appSdk = await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js');
  sdk = await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js');
  auth = sdk.getAuth(appSdk.initializeApp(config));
  sdk.onAuthStateChanged(auth, user => {
    login.hidden = !!user;
    signup.hidden = !!user;
    logout.hidden = !user;
    userLabel.hidden = !user;
    userLabel.textContent = user ? user.email : '';
    sideLogout.querySelector('span').textContent = user ? 'Sair' : 'Voltar ao início';
    avatar.textContent = user?.email ? user.email[0].toUpperCase() : 'A';
  }, error => {
    setupError = errorMessage(error);
    if (modal.open) message.textContent = setupError;
  });
} catch (error) {
  console.error('Falha ao carregar o Firebase:', error);
  setupError = 'Não foi possível carregar a autenticação. Confira sua conexão e tente novamente.';
  if (modal.open) message.textContent = setupError;
}
