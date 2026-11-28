# Image Processing API

This is an API that can be used in two different ways. As a simple placeholder API, the first allows you to place images into your frontend with the size set via URL parameters for rapid prototyping. The second use case is as a library to serve properly scaled versions of your images to the front end to reduce page load size. Rather than needing to resize and upload multiple copies of the same image to be used throughout your site, the API you create will handle resizing and serving stored images for you.

## Setup

```bash
npm install
npm run build
npm start
```

## Testing

```bash
npm test
```

## API Endpoints

### GET /images

`
GET /images?filename=encenadaport&width=200&height=200
`

filename: the image file in the 'images/full' folder.

width: width of output image file

height: height of output image file

## Usage Example

Original images are in the 'images/full' folder. Resized images are exported into the 'images/thumb' folder.

`
GET http://localhost:3000/images?filename=encenadaport&width=200&height=200
`
