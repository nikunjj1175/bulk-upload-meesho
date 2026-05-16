/**
 * Login page — XPath only (આ page ના અલગ selectors)
 */

export const LoginXpath = {
  EMAIL_INPUT: '//legend[normalize-space(text())="Email Id or mobile number"]/../../input',
  PASSWORD_INPUT: '//legend[normalize-space(text())="Password"]/../../input',
  LOGIN_BUTTON: '//button[normalize-space(text())="Log in"]',
};

export const LoginUrls = {
  loginPathFragments: ['/login', 'new/login'],
};
