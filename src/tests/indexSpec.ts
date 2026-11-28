import request from 'supertest';
import app from '../index.ts';
import { imageProcessing } from '../utils/resizeImage.ts';

describe('the API should work as intended for valid inputs', () => {
  it('should return an image file and 200 status code', async () => {
    const image = `/images?filename=encenadaport&width=200&height=200`;
    await request(app)
      .get(image)
      .expect(200)
      .expect('Content-Type', /image\/jpe?g/);
  });
});

describe('the API should handle errors properly for invalid inputs', () => {
  it('should return 400 status code for invalid inputs', async () => {
    const image = `/images?filename=encenadaport&height=200`;
    await request(app).get(image).expect(400);
  });
});

describe('the API should handle errors properly for image not found', () => {
  it('should return 404 status code for input image not found', async () => {
    const image = `/images?filename=encenadaort&width=200&height=200`;
    await request(app).get(image).expect(404);
  });
});

describe('the image processing function should work as intended for valid inputs', () => {
  it('should not throw an error', async () => {
    await imageProcessing(
      `images/full/encenadaport.jpg`,
      `images/thumb/encenadaport.jpg`,
      200,
      200
    );
  });
});

describe('the image processing function should handle errors properly for invalid inputs', () => {
  it('should throw an error', async () => {
    await expectAsync(
      imageProcessing(
        `images/full/encnadaport.jpg`,
        `images/thumb/encnadaport.jpg`,
        200,
        200
      )
    ).toBeRejectedWithError('Non-existent image file');
  });
});
