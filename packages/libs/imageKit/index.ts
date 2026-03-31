
import ImageKit from "@imagekit/nodejs"

export const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY!,
    privateKey: process.env.IMAGEKIT_SECRET_KEY!,
    urlEndpoint: "https://ik.imagekit.io/8eqkhpg2d",
});
