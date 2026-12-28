export default function ThankYou() {
  return (
    <section className="flex min-h-[400px] flex-col items-center justify-center text-center">
      <div className="bg-primary mb-6 flex h-16 w-16 items-center justify-center rounded-full">
        <span className="text-3xl text-white">✓</span>
      </div>

      <h2 className="text-primary-dark text-3xl font-bold">Thank you!</h2>

      <p className="text-text-muted mt-4 max-w-md">
        Thanks for confirming your subscription! We hope you have fun using our
        platform. If you ever need support, please feel free to email us.
      </p>
    </section>
  );
}
