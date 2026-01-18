import GovHeader from '@/components/layout/GovHeader';
import GovFooter from '@/components/layout/GovFooter';

const Citizen = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <GovHeader />
      <main className="flex-1 py-16">
        <div className="container-gov text-center">
          <h1 className="text-3xl font-display font-bold text-foreground mb-4">
            Citizen Services
          </h1>
          <p className="text-muted-foreground mb-8">
            Access welfare scheme recommendations and manage your profile.
          </p>
          <a
            href="/citizen/login"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            Login to Continue
          </a>
        </div>
      </main>
      <GovFooter />
    </div>
  );
};

export default Citizen;
