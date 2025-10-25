interface PhotoSectionProps {
  title: string;
  imageSrc: string;
  imageAlt: string;
  isReversed?: boolean;
}

const PhotoSection = ({ title, imageSrc, imageAlt, isReversed = false }: PhotoSectionProps) => {
  return (
    <section className="py-12 px-4">
      <div className={`max-w-6xl mx-auto flex flex-col ${isReversed ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 items-center`}>
        <div className="flex-1 space-y-4 text-center md:text-left animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground">
            {title}
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full mx-auto md:mx-0"></div>
        </div>
        
        <div className="flex-1 animate-fade-in">
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-primary rounded-3xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <img
              src={imageSrc}
              alt={imageAlt}
              className="relative w-full h-[400px] object-cover rounded-2xl shadow-elegant border-4 border-background"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhotoSection;
