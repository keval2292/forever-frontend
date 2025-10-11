import { Link } from "react-router-dom";
import { AspectRatio } from "@/components/ui/aspect-ratio";

export type ProductCardProps = {
  id: string;
  title: string;
  price: string;
  image: string;
};

const ProductCard = ({ id, title, price, image }: ProductCardProps) => {
  return (
    <article>
      <Link to={`/product/${id}`} aria-label={`View ${title}`} className="block">
        <div className="rounded-md overflow-hidden border bg-card">
          <AspectRatio ratio={4/5}>
            <img
              src={image}
              alt={`${title} product image`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </AspectRatio>
        </div>
      </Link>
      <div className="pt-3">
        <Link to={`/product/${id}`} className="block text-base font-medium hover:underline">
          {title}
        </Link>
        <p className="text-lg font-semibold">{price}</p>
      </div>
    </article>
  );
};

export default ProductCard;
