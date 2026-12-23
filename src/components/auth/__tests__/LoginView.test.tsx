import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import React from 'react';
import { signIn } from 'next-auth/react';
import LoginView from '../LoginView';
import de from '@/locales/de.json';
import en from '@/locales/en.json';

let mockLocale: 'de' | 'en' = 'de';
let mockParams = new URLSearchParams();

const messages = { de, en } as Record<string, Record<string, unknown>>;

jest.mock('next-intl', () => ({
  useLocale: () => mockLocale,
  useTranslations: (namespace: string) => (key: string) => {
    const path = `${namespace}.${key}`.split('.');
    let node: unknown = messages[mockLocale];
    for (const part of path) {
      node = (node as Record<string, unknown> | undefined)?.[part];
    }
    return typeof node === 'string' ? node : '';
  },
}));

jest.mock('next/navigation', () => ({
  useSearchParams: () => mockParams,
}));

jest.mock('@/i18n/routing', () => ({
  Link: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>{children}</a>
  ),
}));

jest.mock('@/components/ui/DragonLogo', () => ({
  __esModule: true,
  default: () => <span data-testid="logo" />,
}));

jest.mock('@/components/ui/Footer', () => ({
  __esModule: true,
  default: () => <footer />,
}));

const login = (de as unknown as { Login: Record<string, string> }).Login;
const loginEn = (en as unknown as { Login: Record<string, string> }).Login;

describe('LoginView', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockLocale = 'de';
    mockParams = new URLSearchParams();
  });

  it('zeigt auf Deutsch Überschrift und Hinweis für Erstbesucher', () => {
    render(<LoginView />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(login.heading);
    expect(screen.getByText(login.newHereHint)).toBeInTheDocument();
    expect(screen.queryByText(/Willkommen zurück/)).not.toBeInTheDocument();
  });

  it('zeigt auf Englisch Überschrift und Hinweis für Erstbesucher', () => {
    mockLocale = 'en';
    render(<LoginView />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(loginEn.heading);
    expect(screen.getByText(loginEn.newHereHint)).toBeInTheDocument();
    expect(screen.queryByText(/Welcome back/i)).not.toBeInTheDocument();
  });

  it('enthält Login.heading und Login.newHereHint in beiden Sprachen, nicht leer und verschieden', () => {
    for (const key of ['heading', 'newHereHint']) {
      expect(login[key]).toBeTruthy();
      expect(loginEn[key]).toBeTruthy();
      expect(login[key]).not.toBe(loginEn[key]);
    }
  });

  it('behält E-Mail-Formular sowie Google- und GitHub-Anmeldung', () => {
    render(<LoginView />);
    expect(screen.getByPlaceholderText(login.emailPlaceholderLogin)).toBeInTheDocument();
    expect(screen.getByText(login.signInGoogle)).toBeInTheDocument();
    expect(screen.getByText(login.signInGithub)).toBeInTheDocument();
  });

  it('ruft signIn für den E-Mail-Link mit unveränderten Argumenten auf', async () => {
    (signIn as jest.Mock).mockResolvedValue(undefined);
    render(<LoginView />);
    fireEvent.change(screen.getByPlaceholderText(login.emailPlaceholderLogin), {
      target: { value: 'captain@example.test' },
    });
    fireEvent.submit(screen.getByPlaceholderText(login.emailPlaceholderLogin).closest('form')!);
    await waitFor(() => expect(signIn).toHaveBeenCalledTimes(1));
    expect(signIn).toHaveBeenCalledWith('resend', {
      email: 'captain@example.test',
      redirect: false,
      callbackUrl: '/de/app',
    });
  });

  it('zeigt nach dem Versand die E-Mail-gesendet-Ansicht', async () => {
    (signIn as jest.Mock).mockResolvedValue(undefined);
    render(<LoginView />);
    const input = screen.getByPlaceholderText(login.emailPlaceholderLogin);
    fireEvent.change(input, { target: { value: 'captain@example.test' } });
    fireEvent.submit(input.closest('form')!);
    expect(await screen.findByText(new RegExp(login.checkEmail))).toBeInTheDocument();
    expect(screen.getByText(login.emailSentBody)).toBeInTheDocument();
  });

  it('zeigt bei verify=1 die E-Mail-gesendet-Ansicht ohne Hinweis für Erstbesucher', () => {
    mockParams = new URLSearchParams('verify=1');
    render(<LoginView />);
    expect(screen.getByText(login.emailSentBody)).toBeInTheDocument();
    expect(screen.queryByText(login.newHereHint)).not.toBeInTheDocument();
  });
});
