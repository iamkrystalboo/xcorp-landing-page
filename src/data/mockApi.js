export const mockSignup = (data) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (data.email === 'taken@XCorp.app') {
        reject({ error: 'email_exists' });
      } else {
        resolve({ success: true });
      }
    }, 1200);
  });

export const mockDemo = (data) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (data.date === '2026-12-25') {
        reject({ error: 'slot_full' });
      } else {
        resolve({ success: true });
      }
    }, 1000);
  });

export const mockContactSales = () =>
  new Promise((resolve) => {
    setTimeout(() => resolve({ success: true }), 1000);
  });

export const mockBlogNotify = () =>
  new Promise((resolve) => {
    setTimeout(() => resolve({ success: true }), 800);
  });

export const mockLogin = (data) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (data.email === 'test@XCorp.app' && data.password === 'Password1') {
        resolve({ success: true, redirect: '/dashboard' });
      } else {
        reject({ error: 'invalid_credentials' });
      }
    }, 1000);
  });
