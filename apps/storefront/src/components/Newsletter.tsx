import {useState, useCallback} from 'react';

export default function Newsletter({
  title = 'Join our community newsletter',
}: {
  title?: string;
}) {
  const [email, setEmail] = useState('');
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const handleSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setPending(true);
      setMessage(null);
      try {
        const formData = new FormData();
        formData.append('email', email);
        const response = await fetch('/api/newsletter', {
          method: 'POST',
          body: formData,
        });
        const data = (await response.json().catch(() => ({}))) as {
          success?: boolean;
          message?: string;
          alreadySubscribed?: boolean;
        };
        if (data.success || data.alreadySubscribed) {
          setDone(true);
          setMessage(data.message || 'Successfully subscribed!');
          setEmail('');
        } else {
          setMessage(data.message || 'Something went wrong. Please try again.');
        }
      } catch {
        setMessage('Something went wrong. Please try again.');
      } finally {
        setPending(false);
      }
    },
    [email],
  );

  if (done) {
    return (
      <div className="text-black font-medium text-center">
        {message || 'Successfully subscribed!'}
      </div>
    );
  }

  return (
    <div className="newsletter-form w-full">
      <div className="mb-4">
        <h3 className="text-24 font-sans text-black">{title}</h3>
      </div>
      <form onSubmit={handleSubmit} className="relative w-full">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          disabled={pending}
          className="w-full !my-0 px-3 py-2 rounded-full border border-black focus:outline-none focus:border-brand-yellow"
        />
        <button
          type="submit"
          disabled={pending || !email}
          className="!w-[110px] h-[calc(100%-4px)] bg-black absolute bottom-[2px] right-[3px] text-white py-2 px-4 rounded-full hover:bg-gray-800 disabled:opacity-50"
        >
          {pending ? '...' : 'Subscribe'}
        </button>
        {message && !done && (
          <p className="mt-2 text-sm text-red-600">{message}</p>
        )}
      </form>
    </div>
  );
}
