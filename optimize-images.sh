#!/bin/bash

# ========================================
# EPIC MOTION - Image Optimization Script
# Converts images to WebP format
# ========================================

echo "🎨 Epic Motion - Image Optimization"
echo "===================================="
echo ""

# Check if cwebp is installed
if ! command -v cwebp &> /dev/null; then
    echo "❌ Error: cwebp is not installed"
    echo ""
    echo "Install it with:"
    echo "  Ubuntu/Debian: sudo apt-get install webp"
    echo "  macOS: brew install webp"
    echo "  Fedora: sudo dnf install libwebp-tools"
    echo ""
    exit 1
fi

# Create output directory
OUTPUT_DIR="assets/images"
mkdir -p "$OUTPUT_DIR"

# Quality settings
QUALITY=85
LOSSY_QUALITY=80

echo "📁 Processing images..."
echo ""

# Function to optimize image
optimize_image() {
    local input_file="$1"
    local filename=$(basename "$input_file")
    local name="${filename%.*}"
    local output_file="$OUTPUT_DIR/${name}.webp"

    echo "  → Converting: $filename"

    # Convert to WebP
    cwebp -q $QUALITY "$input_file" -o "$output_file" 2>&1 | grep -v "^Saving"

    if [ -f "$output_file" ]; then
        local original_size=$(stat -f%z "$input_file" 2>/dev/null || stat -c%s "$input_file")
        local webp_size=$(stat -f%z "$output_file" 2>/dev/null || stat -c%s "$output_file")
        local reduction=$(( (original_size - webp_size) * 100 / original_size ))

        echo "    ✅ Saved: ${name}.webp (${reduction}% smaller)"
    else
        echo "    ❌ Failed to convert $filename"
    fi
}

# Process logo
if [ -f "logo.jpg" ]; then
    echo "🏷️  Optimizing logo..."
    optimize_image "logo.jpg"
    echo ""
fi

# Process all JPEG and PNG images in current directory
for img in *.{jpg,jpeg,png,JPG,JPEG,PNG} 2>/dev/null; do
    if [ -f "$img" ] && [ "$img" != "logo.jpg" ]; then
        optimize_image "$img"
    fi
done

echo ""
echo "✨ Optimization complete!"
echo ""
echo "📊 Next steps:"
echo "  1. Place your images in the project root or assets/images/"
echo "  2. Run this script again to optimize them"
echo "  3. The optimized WebP images will be in assets/images/"
echo ""
echo "💡 Recommended image naming:"
echo "  - hero-dancer.jpg → hero-dancer.webp"
echo "  - ballet.jpg → ballet.webp"
echo "  - hiphop.jpg → hiphop.webp"
echo "  - contemporaneo.jpg → contemporaneo.webp"
echo "  - studio.jpg → studio.webp"
echo "  - gallery-1.jpg → gallery-1.webp"
echo "  - gallery-2.jpg → gallery-2.webp"
echo "  - gallery-3.jpg → gallery-3.webp"
echo "  - gallery-4.jpg → gallery-4.webp"
echo ""
