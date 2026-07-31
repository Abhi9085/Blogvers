const slugify = (text) => {

    return text
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");

};

export const generateUniqueSlug = async ( title, slugExists ) => {
    let baseSlug = slugify(title);
    let slug = baseSlug;
    let counter = 1;

    while (await slugExists(slug)) {
        slug = `${baseSlug}-${counter}`;
        counter++;
    }
    return slug;
};

export default slugify;