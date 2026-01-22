/**
 * Converts a JS object into FormData, handling:
 * - Primitives
 * - Arrays of primitives
 * - Arrays of objects (JSON stringified)
 * - File uploads
 */
export const toFormData = (obj) => {
  const formData = new FormData();

  for (const key in obj) {
    if (!obj.hasOwnProperty(key)) continue;

    const value = obj[key];

    // ⭐ SPECIAL CASE FOR segment_images → create dynamic keys segment_image_{id}
    if (key === "segment_images") {
      obj.segment_ids.forEach((seg, index) => {

        const segId = seg.id;
        const fileObj = obj.segment_images[index]?.images;

        const dynamicKey = `segment_images_${segId}`;
        const oldImage = obj.segment_images[index]?.images;


        // IF NEW FILE UPLOADED → append file
        if (fileObj instanceof File) {
          formData.append(dynamicKey, fileObj);
        }
        // ELSE KEEP OLD FILE NAME
        else if (oldImage) {
          formData.append(dynamicKey, oldImage);
        }


      });

      continue;
    }


    // DEFAULT HANDLING
    if (Array.isArray(value)) {
      value.forEach((v) => {
        if (v instanceof File) {
          formData.append(key, v);
        } else if (typeof v === "object" && v !== null) {
          formData.append(`${key}[]`, JSON.stringify(v));
        } else {
          formData.append(`${key}[]`, v);
        }
      });
    } else if (value instanceof File) {
      formData.append(key, value);
    } else if (value !== undefined && value !== null) {
      formData.append(key, value);
    }
  }

  return formData;
};


