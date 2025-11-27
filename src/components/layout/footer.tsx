import { Separator } from '@/components/ui/separator';
import ContactForm from '@/components/contact-form';
import { CodeXml } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-muted/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-4">Have a question?</h3>
            <p className="text-muted-foreground mb-6">
              Fill out the form and our team will get back to you within 24 hours.
            </p>
            <ContactForm />
          </div>
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <CodeXml className="h-8 w-8 text-primary" />
                <span className="font-bold text-2xl">Code Craft</span>
              </div>
              <p className="text-muted-foreground max-w-md">
                An interactive learning platform designed to help you master modern development with hands-on projects and challenges.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 mt-8 text-sm">
              <div>
                <h4 className="font-semibold mb-3">Platform</h4>
                <ul className="space-y-2">
                  <li><a href="#" className="text-muted-foreground hover:text-foreground">Tutorials</a></li>
                  <li><a href="#" className="text-muted-foreground hover:text-foreground">Projects</a></li>
                  <li><a href="#" className="text-muted-foreground hover:text-foreground">Challenges</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Company</h4>
                <ul className="space-y-2">
                  <li><a href="#" className="text-muted-foreground hover:text-foreground">About Us</a></li>
                  <li><a href="#" className="text-muted-foreground hover:text-foreground">Careers</a></li>
                  <li><a href="#" className="text-muted-foreground hover:text-foreground">Press</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Legal</h4>
                <ul className="space-y-2">
                  <li><a href="#" className="text-muted-foreground hover:text-foreground">Privacy Policy</a></li>
                  <li><a href="#" className="text-muted-foreground hover:text-foreground">Terms of Service</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <Separator className="my-8" />
        <div className="text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Code Craft. Built by Dualite Alpha. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
