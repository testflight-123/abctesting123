import { Layout } from "@/components/Layout";
import { useState } from "react";
import { Mountain, Plane, Building2, Clock, Heart, Camera, Palette } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
  {
    id: "nature",
    name: "Nature",
    icon: Mountain,
    description: "Breathtaking landscapes and natural wonders",
    color: "text-green-500",
    bgColor: "bg-green-500/10 hover:bg-green-500/20"
  },
  {
    id: "adventure",
    name: "Adventure",
    icon: Plane,
    description: "Thrilling moments and exciting journeys",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10 hover:bg-orange-500/20"
  },
  {
    id: "architecture",
    name: "Architecture",
    icon: Building2,
    description: "Stunning buildings and urban landscapes",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10 hover:bg-blue-500/20"
  },
  {
    id: "old-snaps",
    name: "Old Snaps",
    icon: Clock,
    description: "Cherished memories from the past",
    color: "text-amber-500",
    bgColor: "bg-amber-500/10 hover:bg-amber-500/20"
  },
  {
    id: "portrait",
    name: "Portrait",
    icon: Camera,
    description: "Beautiful portraits and people photography",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10 hover:bg-purple-500/20"
  },
  {
    id: "lifestyle",
    name: "Lifestyle",
    icon: Heart,
    description: "Daily life moments and experiences",
    color: "text-pink-500",
    bgColor: "bg-pink-500/10 hover:bg-pink-500/20"
  },
  {
    id: "creative",
    name: "Creative",
    icon: Palette,
    description: "Artistic and creative visual expressions",
    color: "text-indigo-500",
    bgColor: "bg-indigo-500/10 hover:bg-indigo-500/20"
  }
];

export default function Categories() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 animate-in fade-in duration-300">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-primary mb-4 transition-all duration-300">
            Categories
          </h1>
          <p className="text-xl text-muted-foreground">
            Organize your gallery by themes and styles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {categories.map((category) => {
            const Icon = category.icon;
            const isSelected = selectedCategory === category.id;
            
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(isSelected ? null : category.id)}
                className={cn(
                  "p-6 rounded-lg border border-border transition-all duration-300",
                  "hover:scale-105 hover:shadow-lg",
                  category.bgColor,
                  isSelected && "ring-2 ring-primary scale-105"
                )}
              >
                <div className="flex flex-col items-center text-center space-y-3">
                  <Icon className={cn("w-12 h-12", category.color)} />
                  <h3 className="text-xl font-semibold text-foreground">
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {category.description}
                  </p>
                  <div className="text-xs text-muted-foreground pt-2">
                    {isSelected ? "Selected" : "Click to select"}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {selectedCategory && (
          <div className="mt-12 max-w-4xl mx-auto p-6 bg-card border border-border rounded-lg animate-in fade-in duration-300">
            <h2 className="text-2xl font-semibold text-primary mb-4">
              {categories.find(c => c.id === selectedCategory)?.name} Gallery
            </h2>
            <p className="text-muted-foreground mb-4">
              This section will display all images from the {categories.find(c => c.id === selectedCategory)?.name.toLowerCase()} category. 
              Upload images and tag them with categories to see them here!
            </p>
            <div className="text-center py-12 text-muted-foreground">
              No images in this category yet. Start uploading!
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
