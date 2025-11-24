import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { getCloudinaryImages, CloudinaryImage } from "@/lib/cloudinary";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function EditTools() {
  const [images, setImages] = useState<CloudinaryImage[]>([]);
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);

  useEffect(() => {
    loadImages();
  }, []);

  const loadImages = async () => {
    const imgs = await getCloudinaryImages();
    setImages(imgs);
    if (imgs.length > 0) {
      setSelectedImage(imgs[0].secure_url);
    }
  };

  const resetFilters = () => {
    setBrightness(100);
    setContrast(100);
    setSaturation(100);
    toast.success("Filters reset");
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-foreground mb-8">Image Editing Tools</h1>
        
        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <Select value={selectedImage} onValueChange={setSelectedImage}>
              <SelectTrigger className="w-full mb-6">
                <SelectValue placeholder="Select an image" />
              </SelectTrigger>
              <SelectContent>
                {images.map((img) => (
                  <SelectItem key={img.public_id} value={img.secure_url}>
                    {img.public_id}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {selectedImage && (
              <div className="rounded-lg overflow-hidden border border-border">
                <img
                  src={selectedImage}
                  alt="Selected"
                  style={{
                    filter: `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`,
                  }}
                  className="w-full"
                />
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Brightness: {brightness}%
              </label>
              <Slider
                value={[brightness]}
                onValueChange={(val) => setBrightness(val[0])}
                min={0}
                max={200}
                step={1}
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Contrast: {contrast}%
              </label>
              <Slider
                value={[contrast]}
                onValueChange={(val) => setContrast(val[0])}
                min={0}
                max={200}
                step={1}
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Saturation: {saturation}%
              </label>
              <Slider
                value={[saturation]}
                onValueChange={(val) => setSaturation(val[0])}
                min={0}
                max={200}
                step={1}
              />
            </div>

            <Button onClick={resetFilters} className="w-full">
              Reset Filters
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
