// First-party event layer. Nothing leaves the browser unless Analytics.tsx has
// attached a provider, and that needs two environment variables (see there).
//
// Privacy rules, enforced by types and by sanitizeEvent():
//  - only the events and properties listed here can be sent
//  - property values must come from a fixed list, so free text cannot pass
//  - never a name, email, phone, form answer, product, condition, or full URL
export const eventNames = [
  'appointment_request_start',
  'appointment_request_success',
  'appointment_request_error',
  'call_click',
  'text_click',
  'email_click',
  'appointment_cta_click',
  'directions_click',
  'pay_online_click',
  'partner_store_click',
  'shop_save',
  'in_office_shop_view',
] as const;

export type EventName = (typeof eventNames)[number];

const allowed = {
  placement: ['header', 'mobile_bar', 'footer', 'page', 'shop', 'form'],
  partner: ['revision', 'skinmedica'],
} as const;

export interface EventProps {
  placement?: (typeof allowed.placement)[number];
  partner?: (typeof allowed.partner)[number];
}

export interface AnalyticsEvent {
  name: EventName;
  props: EventProps;
}

export function sanitizeEvent(name: string, props: Record<string, unknown> = {}): AnalyticsEvent | null {
  if (!(eventNames as readonly string[]).includes(name)) return null;
  const clean: Record<string, string> = {};
  for (const [key, values] of Object.entries(allowed)) {
    const value = props[key];
    if (typeof value === 'string' && (values as readonly string[]).includes(value)) clean[key] = value;
  }
  return { name: name as EventName, props: clean as EventProps };
}

// Pages about a condition, treatment, or product collapse into a group, so a
// page view cannot say what a visitor was reading about.
export function pageGroup(pathname: string): string {
  if (pathname === '/') return 'home';
  if (pathname.startsWith('/skin-shop/in-office')) return 'shop_in_office';
  const first = pathname.split('/')[1];
  const groups: Record<string, string> = {
    'skin-shop': 'shop',
    services: 'services',
    treatments: 'services',
    providers: 'providers',
    'our-story': 'providers',
    contact: 'contact',
    blog: 'blog',
    'patient-resources': 'patient_resources',
  };
  return groups[first] ?? 'other';
}

export const ANALYTICS_EVENT = 'novice:analytics';

export function track(name: EventName, props: EventProps = {}) {
  if (typeof window === 'undefined') return;
  const event = sanitizeEvent(name, { ...props });
  if (event) window.dispatchEvent(new CustomEvent<AnalyticsEvent>(ANALYTICS_EVENT, { detail: event }));
}
