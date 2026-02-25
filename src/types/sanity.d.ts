// types/sanity.d.ts

declare module '@sanity/image-url' {
  export interface SanityImageSource {
    _type?: string;
    asset?: {
      _ref?: string;
      _type?: string;
    };
    crop?: SanityImageCrop;
    hotspot?: SanityImageHotspot;
    [key: string]: any;
  }

  export interface SanityImageCrop {
    bottom?: number;
    left?: number;
    right?: number;
    top?: number;
    _type?: string;
  }

  export interface SanityImageHotspot {
    height?: number;
    width?: number;
    x?: number;
    y?: number;
    _type?: string;
  }

  export interface ImageUrlBuilder {
    image(source: SanityImageSource | any): ImageUrlBuilder;
    width(width: number): ImageUrlBuilder;
    height(height: number): ImageUrlBuilder;
    size(width: number, height: number): ImageUrlBuilder;
    focalPoint(x: number, y: number): ImageUrlBuilder;
    maxWidth(maxWidth: number): ImageUrlBuilder;
    minWidth(minWidth: number): ImageUrlBuilder;
    maxHeight(maxHeight: number): ImageUrlBuilder;
    minHeight(minHeight: number): ImageUrlBuilder;
    blur(blur: number): ImageUrlBuilder;
    sharpen(sharpen: number): ImageUrlBuilder;
    invert(invert: boolean): ImageUrlBuilder;
    orientation(orientation: number): ImageUrlBuilder;
    quality(quality: number): ImageUrlBuilder;
    forceDownload(download: boolean | string): ImageUrlBuilder;
    flipHorizontal(): ImageUrlBuilder;
    flipVertical(): ImageUrlBuilder;
    ignoreImageParams(): ImageUrlBuilder;
    fit(value: 'clip' | 'crop' | 'fill' | 'fillmax' | 'max' | 'scale' | 'min'): ImageUrlBuilder;
    crop(value: 'top' | 'bottom' | 'left' | 'right' | 'center' | 'focalpoint' | 'entropy'): ImageUrlBuilder;
    auto(value: 'format'): ImageUrlBuilder;
    format(value: 'jpg' | 'pjpeg' | 'png' | 'webp' | 'gif'): ImageUrlBuilder;
    url(): string;
    toString(): string;
  }

  export function createImageUrlBuilder(options: any): ImageUrlBuilder;
  export function createImageUrlBuilder(client: any): ImageUrlBuilder;
}