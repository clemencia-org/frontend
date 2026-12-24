import { HttpErrorResponse } from '@angular/common/http';

// codes defined in the backend
export const ErrorCode = {
  Unknown: 0,
  FailedToHashPassword: 1,
  FailedToGetRandomNumber: 2,
  UserNotFound: 3,
  DB: 4,
  InvalidPayload: 5,
  InvalidEndpoint: 6,
  UsernameAlreadyExists: 7,
  PasswordIncorrect: 8,
  NoRefreshCookieProvided: 9,
  InvalidRefreshToken: 10,
  CouldNotDecodeHex: 11,
  InvalidAccessToken: 12,
} as const;

// errors the user can't fix: server failures or front/back mismatches
const SERVER_CODES: number[] = [
  ErrorCode.Unknown,
  ErrorCode.FailedToHashPassword,
  ErrorCode.FailedToGetRandomNumber,
  ErrorCode.DB,
  ErrorCode.InvalidPayload,
  ErrorCode.InvalidEndpoint,
];

export function getDefaultErrorMessage(err: HttpErrorResponse): string {
  if (err.status === 0 || err.status >= 500 || SERVER_CODES.includes(err.error?.code)) {
    return "Something went wrong on our side. It's not your fault, please try again later.";
  }
  return 'Something went wrong. Please try again.';
}

export function logApiError(err: HttpErrorResponse) {
  const code = err.error?.code;
  const name = Object.entries(ErrorCode).find(([, value]) => value === code)?.[0];

  console.error(`API error: status ${err.status}, code ${code ?? 'none'} (${name ?? 'not listed'})`);
}