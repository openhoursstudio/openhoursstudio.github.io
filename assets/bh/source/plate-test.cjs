// Offline landmark checks operate on the original registered KNP stream.
// Runtime motion and topology checks use the complete curved mesh.
const { openContour } = require("./contours.mjs");
module.exports = function registered(bytes) {
  const plate = openContour(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length));
  if (!plate) throw Error("Invalid KNP envelope");
  return Buffer.from(plate.raw);
};
