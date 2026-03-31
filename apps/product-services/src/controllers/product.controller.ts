import { AuthError, NotFoundError, ValidationError } from "../../../../packages/error-handler";
import { imagekit } from "../../../../packages/libs/imageKit";
import prisma from "../../../../packages/libs/prisma";
import { NextFunction, Request, Response } from "express";


// get product categories 
export const getCategories = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        let config = await prisma.site_config.findFirst();
        if (!config) {
            config = await prisma.site_config.create({
                data: {
                    categories: [
                        "Electronics",
                        "Fashion",
                        "Home & Kitchen",
                        "Sports & Fitness",
                    ],
                    subCategories: {
                        Electronics: ["Mobiles", "Laptop", "Accessories", "Gaming"],
                        Fashion: ["Men", "Women", "Kids", "Footwear"],
                        "Home & Kitchen": ["Furniture", "Appliances", "Decor"],
                        "Sports & Fitness": ["Gym Equipment", "Outdoor Sports", "Wearable"],
                    },
                },
            });
        }
        return res.status(200).json({
            categories: config.categories,
            subCategories: config.subCategories,
        });

    } catch (error) {
        return next(error);

    }

};

// create discount codes

export const createDiscountCodes = async (req: any, res: Response, next: NextFunction) => {
    try {
        const { public_name, discountType, discountValue, discountCode } = req.body;
        if (!public_name || !discountType || discountValue === undefined || !discountCode) {
            return next(new ValidationError("Missing required fields"));
        }

        const sellerId = req.seller?.id;
        if (!sellerId) {
            return next(new ValidationError("Only seller can create discount codes"));
        }

        const numericDiscountValue =
            typeof discountValue === "number" ? discountValue : parseFloat(discountValue);
        if (Number.isNaN(numericDiscountValue)) {
            return next(new ValidationError("discountValue must be a valid number"));
        }

        const isDiscountCodeExist = await prisma.discount_codes.findUnique({
            where: {
                discountCode
            }
        });
        if (isDiscountCodeExist) {
            return next(
                new ValidationError(
                    "Discount code already available please use a different code!"
                )
            );
        }

        const discount_code = await prisma.discount_codes.create({
            data: {
                public_name,
                discountType,
                discountValue: numericDiscountValue,
                discountCode,
                sellerId,
            },
        });

        res.status(201).json({
            success: true,
            discount_code,
        });
    } catch (error) {
        next(error);
    }
};

// get discount codes
export const getDiscountCodes = async (
    req: any,
    res: Response,
    next: NextFunction

) => {
    try {
        const discount_codes = await prisma.discount_codes.findMany({
            where: {
                sellerId: req.seller.id,
            },
        });

        res.status(200).json({
            success: true,
            discount_codes,
        });
    } catch (error) {
        next(error);
    }
}

// delete discount code
export const deleteDiscountCode = async (
    req: any,
    res: Response,
    next: NextFunction
) => {
    try {
        const { id } = req.params;
        const sellerId = req.seller?.id;

        const discountCode = await prisma.discount_codes.findUnique({
            where: { id },
            select: { id: true, sellerId: true },
        });

        if (!discountCode) {
            return next(new NotFoundError("Discount code not found!"));
        }

        if (discountCode?.sellerId !== sellerId) {
            return next(new ValidationError("unauthorized access!"));
        }

        await prisma.discount_codes.delete({ where: { id } });

        return res
            .status(200)
            .json({ message: "Discount code successfully deleted" });
    } catch (error) {
        next(error);
    };
};

// upload product image
export const uploadProductImage = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { fileName } = req.body as { fileName?: string };
        if (!fileName) {
            return res.status(400).json({ message: "fileName is required" });
        }

        const response = await imagekit.files.upload({
            file: fileName,
            fileName: `product-${Date.now()}.jpg`,
            folder: "/products",
        });

        res.status(201).json({
            file_url: response.url,
            fileId: response.fileId,
        });
    } catch (error) {
        next(error);
    }
};

// delete product image
export const deleteProductImage = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { fileId } = req.body as { fileId?: string };
        if (!fileId) {
            return res.status(400).json({ message: "fileId is required" });
        }

        await imagekit.deleteFile(fileId);

        return res.status(200).json({
            success: true,
        });
    } catch (error) {
        next(error);
    }
};

// create product
export const createProduct = async (
    req: any,
    res: Response,
    next: NextFunction
) => {
    try {
     const {
        title,
        short_description,
        detailed_description,
        warranty,
        custom_specification,
        custom_specifications,
        slug,
        tags,
        cash_on_delivery,
        brand,
        video_url,
        category,
        color,
        colors,
        size,
        sizes,
        discountCodes,
        stock,
        sale_price,
        regular_price,
        subCategory,
        customProperties,
        images,
     } = req.body;
     const normalizedColors = Array.isArray(colors)
        ? colors
        : Array.isArray(color)
        ? color
        : [];
     const normalizedSizes = Array.isArray(sizes)
        ? sizes
        : Array.isArray(size)
        ? size
        : [];
     const normalizedDiscountCodes = Array.isArray(discountCodes) ? discountCodes : [];
     const normalizedImages = Array.isArray(images) ? images : [];
     const resolvedCustomSpec = custom_specifications ?? custom_specification ?? {};
     const resolvedCustomProps = customProperties ?? {};

     if (
        !title ||
        !slug ||
        !short_description ||
        !category ||
        !subCategory ||
        !sale_price ||
        !images ||
        !tags ||
        !stock ||
        !regular_price
     ) {
        return next(new ValidationError("Missing required fields"));
     }

     if (!req.seller.id) {
        return next(new AuthError("Only seller can create products!"));
     }

     const SlugChecking = await prisma.products.findUnique({
        where: {
            slug,
        },
     });
     if (SlugChecking) {
        return next(
            new ValidationError("Slug already exist! Please use a different slug!")
        );
     }

     const newProduct = await prisma.products.create({
        data: {
            title,
            short_description,
            detailed_description,
            warranty,
            cashOnDelivery: cash_on_delivery,
            slug,
            shopId: req.seller?.shop?.id!,
            tags: Array.isArray(tags) ? tags : tags.split(","),
            brand,
            video_url,
            category,
            subCategories: subCategory,
            colors: normalizedColors,
            discount_codes: normalizedDiscountCodes.map((codeId:string) => codeId),
            sizes: normalizedSizes,
            stock: parseInt(stock),
            sale_price: parseFloat(sale_price),
            regular_price: parseFloat(regular_price),
            custom_properties: resolvedCustomProps,
            custom_specifications: resolvedCustomSpec,
            images: {
                create: normalizedImages
                .filter((img:any) => img && img.fileId && img.file_url)
                .map((img:any) =>({
                File_id: img.fileId,
                url: img.file_url,
            })),
            },
        },
        include: { images: true},
     });

     return res.status(201).json({
        success: true,
        newProduct,
     });
     } catch (error) {
        return next(error);
     }
};

// get logged in seller products
export const getShopProducts =async (
    req: any,
    res: Response,
    next: NextFunction
) => {
    try {
        const products = await prisma.products.findMany({
            where: {
                shopId: req?.seller?.shop?.id,
            },
            include: {
                images: true,
            },
        });

        return res.status(200).json({
            success: true,
            products,
        });
    } catch (error) {
        return next(error);
    }
};

// delete product
export const deleteProduct = async(
    req:any,
    res: Response,
    next: NextFunction
) => {
    try {
        const { productId } = req.params;
        const sellerId = req.seller?.shop?.id;

        const product = await prisma.products.findUnique({
            where: { id: productId },
            select: { id: true, shopId: true, isDeleted: true },
        });

        if (!product) {
            return next(new ValidationError("Product not found"));
        }
        if (product.shopId !== sellerId) {
            return next(new ValidationError("unauthorized action"));
        }

        if (product.isDeleted) {
            return next(new ValidationError("product is already deleted"));
        }

        const deletedProduct = await prisma.products.update({
            where: { id: productId },
            data: {
                isDeleted: true,
                deletedAt: new Date(Date.now() +24 * 60 * 60 * 1000),
            },
        });

        return res.status(200).json({
            message:
            "product is scheduled for deletion in 24 hours. you can restore it within this time",
            deletedAt: deletedProduct.deletedAt,
        });

    } catch (error) {
        return next(error);
    }
};

// restore product

export const restoreProduct = async (
    req:any,
    res: Response,
    next: NextFunction
) => {
    try {
        const { productId } = req.params;
        const sellerId = req.seller?.shop?.id;

        const product = await prisma.products.findUnique({
            where: { id: productId},
            select: { id: true, shopId: true, isDeleted: true },
        });
        if (!product) {
            return next(new ValidationError("product not found"));
        }

        if (product.shopId !== sellerId) {
            return next(new ValidationError("Unauthorized action"));
        }

        if (!product.isDeleted) {
            return res
            .status(400)
            .json({ message: "Prduct is not in deleted state"});
        }

        await prisma.products.update({
            where: { id: productId },
            data: { isDeleted: false, deletedAt: null },
        });
        return res.status(200).json({ message: "product successfully restored!"});
    } catch (error) {
        return next(error);
    }
};

