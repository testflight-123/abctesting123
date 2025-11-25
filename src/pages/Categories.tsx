import { Layout } from "@/components/Layout";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const categories = [
  { id: "all", name: "All", count: 0 },
  { id: "nature", name: "Nature", count: 0 },
  { id: "adventure", name: "Adventure", count: 0 },
  { id: "architecture", name: "Architecture", count: 0 },
  { id: "old-snaps", name: "Old Snaps", count: 0 },
  { id: "portrait", name: "Portrait", count: 0 },
  { id: "lifestyle", name: "Lifestyle", count: 0 },
  { id: "creative", name: "Creative", count: 0 }
];

export default function Categories() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 animate-in fade-in duration-300">
        <div className="mb-12">
          <h1 className="text-5xl font-bold text-primary mb-4 transition-all duration-300">
            Browse by Category
          </h1>
          <p className="text-xl text-muted-foreground">
            Explore our curated collection organized by themes
          </p>
        </div>

        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
          <TabsList className="inline-flex h-auto p-1 bg-muted rounded-lg mb-8 overflow-x-auto w-full justify-start">
            {categories.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="px-6 py-3 rounded-md data-[state=active]:bg-background data-[state=active]:text-foreground transition-all duration-300"
              >
                <span className="font-medium">{category.name}</span>
                {category.count > 0 && (
                  <span className="ml-2 text-xs text-muted-foreground">({category.count})</span>
                )}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category.id} value={category.id} className="mt-6">
              <div className="mb-6">
                <h2 className="text-3xl font-semibold text-foreground mb-2">
                  {category.name === "All" ? "All Images" : `${category.name} Images`}
                </h2>
                <p className="text-muted-foreground">
                  {category.count || 0} images in this category
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Placeholder for actual images */}
                <div className="col-span-full text-center py-16 bg-card border border-border rounded-lg">
                  <p className="text-muted-foreground text-lg">
                    No images in this category yet. Start uploading and tag them with categories!
                  </p>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </Layout>
  );
}
