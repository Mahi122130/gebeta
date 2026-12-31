// Passes reminder requests to the "gebeta" helper in the worker folder.
export const onRequest = ({ request, env }) => env.API.fetch(request);
