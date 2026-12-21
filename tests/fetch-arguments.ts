type FetchInput = Parameters<typeof fetch>[0];

export function textOfBody(init: RequestInit | undefined): string {
  if (typeof init?.body !== 'string') {
    throw new TypeError('the body of a request is not text');
  }

  return init.body;
}

export function urlOf(input: FetchInput): URL {
  return new URL(input instanceof Request ? input.url : input);
}
