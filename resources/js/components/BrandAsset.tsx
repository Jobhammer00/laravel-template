import { useAssets } from '@/hooks/use-assets';

// One of the design system's assets by its name; size and fit come from the class you give it.
export default function BrandAsset({
    name,
    alt,
    className = '',
}: {
    name: string;
    alt?: string;
    className?: string;
}) {
    const asset = useAssets();

    return (
        <img
            src={asset(name)}
            alt={alt ?? ''}
            className={`block object-cover ${className}`.trim()}
        />
    );
}
