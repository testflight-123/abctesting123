import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export default function About() {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 animate-in fade-in duration-300">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-primary mb-6 transition-all duration-300">
            About AetherGallery
          </h1>
          
          <div className="space-y-6 text-lg text-foreground">
            <p className="leading-relaxed">
              Welcome to AetherGallery, your premium destination for creating, managing, 
              and showcasing stunning visual content. Our platform combines cutting-edge 
              technology with intuitive design to give you the ultimate gallery experience.
            </p>

            <div className="bg-card border border-border rounded-lg p-6 transition-all duration-300 hover:shadow-lg">
              <h2 className="text-2xl font-semibold text-primary mb-4">Our Mission</h2>
              <p className="text-muted-foreground">
                To empower creators, photographers, and visual artists with powerful tools 
                to organize, edit, and share their work seamlessly. We believe in making 
                professional-grade features accessible to everyone.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 transition-all duration-300 hover:shadow-lg">
              <h2 className="text-2xl font-semibold text-primary mb-4">Features</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Cloud-based storage with unlimited uploads</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Advanced editing tools with filters and effects</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>3D image viewing capabilities</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Smart categorization and organization</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Dark and light mode support</span>
                </li>
              </ul>
            </div>

            <div className="pt-6">
              <Button 
                onClick={() => navigate("/gallery")}
                className="transition-all duration-300 hover:scale-105"
              >
                Explore Gallery
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
