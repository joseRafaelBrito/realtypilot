import type { Property } from "@shared/schema";

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const formatPrice = (price: number, type: string) => {
    if (type === "rent") {
      return `$${price.toLocaleString()}/mo`;
    }
    return `$${price.toLocaleString()}`;
  };

  return (
    <div className="property-card bg-card rounded-2xl overflow-hidden shadow-lg border border-border hover:shadow-xl transition-all duration-300" data-testid={`card-property-${property.id}`}>
      <div className="relative">
        <img 
          src={property.imageUrl || "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"} 
          alt={property.title} 
          className="w-full h-64 object-cover"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
            property.propertyType === "buy" 
              ? "bg-primary text-primary-foreground" 
              : "bg-accent text-accent-foreground"
          }`} data-testid={`badge-property-type-${property.id}`}>
            For {property.propertyType === "buy" ? "Sale" : "Rent"}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <button className="bg-white/80 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors" data-testid={`button-favorite-${property.id}`}>
            <i className="fas fa-heart text-gray-600" />
          </button>
        </div>
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-semibold text-foreground" data-testid={`text-property-title-${property.id}`}>
            {property.title}
          </h3>
          <span className="text-2xl font-bold text-primary" data-testid={`text-property-price-${property.id}`}>
            {formatPrice(property.price, property.propertyType)}
          </span>
        </div>
        <p className="text-muted-foreground mb-4" data-testid={`text-property-location-${property.id}`}>
          <i className="fas fa-map-marker-alt mr-1" /> {property.location}
        </p>
        <div className="flex justify-between text-sm text-muted-foreground mb-4">
          <span data-testid={`text-property-beds-${property.id}`}>
            <i className="fas fa-bed mr-1" /> {property.bedrooms} Beds
          </span>
          <span data-testid={`text-property-baths-${property.id}`}>
            <i className="fas fa-bath mr-1" /> {property.bathrooms} Baths
          </span>
          <span data-testid={`text-property-sqft-${property.id}`}>
            <i className="fas fa-expand-arrows-alt mr-1" /> {property.sqft?.toLocaleString()} sqft
          </span>
        </div>
        <div className="flex gap-3">
          <button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 py-2 px-4 rounded-lg font-medium" data-testid={`button-schedule-tour-${property.id}`}>
            <i className="fas fa-calendar mr-2" />Schedule Tour
          </button>
          <button className="bg-secondary text-secondary-foreground hover:bg-secondary/80 py-2 px-4 rounded-lg" data-testid={`button-property-info-${property.id}`}>
            <i className="fas fa-info-circle" />
          </button>
        </div>
      </div>
    </div>
  );
}
