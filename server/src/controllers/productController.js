const controller = {};
const ApiError = require("../utils/apiError");
const ApiResponse = require("../utils/apiResponse");
const { Product, Category, Tag } = require("../models");
const { Op } = require("sequelize");

controller.getAllProducts = async (req, res) => {
  let { search, categoryId,tagId, minPrice, maxPrice,page = 1, limit =10, sortBy= "price", sortOrder= "asc"
   } = req.query;

const pageNum = parseInt(page);
const limitNum = parseInt(limit);
const offset = (pageNum - 1) * limitNum;

let options = {
  where: {},
  limit: limitNum,
  offset: offset,
  order: [[sortBy, sortOrder]],
    include: [
      {
        model: Category,
        attributes: ["id", "name"],
        required: false,
      },
      {
        model: Tag,
        through: {
          attributes: [], // khong lay attribute cua bang trung gian ProductTag
        },
        attributes: ["id", "name"],
        required: false,
      },
    ],
    distinct: true, // dam bao ko lay trung khi join voi many-to-many
  };

  // Loc theo search
  if (search) {
  options.where[Op.or] = [
    { name: { [Op.iLike]: `%${search}%` } },
    { description: { [Op.iLike]: `%${search}%` } },
    { summary: { [Op.iLike]: `%${search}%` } },
  ];
}



  // Loc theo categoryId
if (categoryId) {
  if (isNaN(categoryId)) {
    throw new ApiError(400, "categoryId phai la so nguyen");
  }
  categoryId = parseInt(categoryId);
  options.where.categoryId = categoryId;
}

// Loc theo tagId
if (tagId) {
  if (isNaN(tagId)) {
    throw new ApiError(400, "tagId phai la so nguyen"); // tagId must be an integer
  }
  tagId = parseInt(tagId);
  options.include[1].where = { id: tagId };
  options.include[1].required = true;
}

// Loc theo gia
if (minPrice) {
  if (isNaN(minPrice)) {
    throw new ApiError(400, "minPrice phai la so thuc");
  }
  minPrice = parseFloat(minPrice);
  options.where.price = { [Op.gte]: minPrice };
}

if (maxPrice) {
  if (isNaN(maxPrice)) {
    throw new ApiError(400, "maxPrice phai la so thuc");
  }
  maxPrice = parseFloat(maxPrice);
  options.where.price = { [Op.lte]: maxPrice };
}

// Sort
const validSortFields = ["name", "price", "createdAt"];
const validSortOrders = ["asc", "desc"];

if (validSortFields.includes(sortBy) && validSortOrders.includes(sortOrder)) {
  options.order = [[sortBy, sortOrder]];
} else {
  // // throw new ApiError(400, "Thuoc tinh sort khong hop le");
  sortBy= "price",
  sortOrder= "asc"
  options.order = [["price", "asc"]];
}

// Truy van lay san pham
const { count, rows } = await Product.findAndCountAll(options);

// Kiem tra neu ko co san pham thoa dieu kien
if (rows.length === 0) {
  throw new ApiError(404, "Khong tim thay san pham");
}

// Tra ve ket qua
const responseData = {
  products: rows,
  pagination: {
    totalItems: count,
    totalPages: Math.ceil(count / limitNum),
    currentPage: pageNum,
    limit: limitNum,
  },
  filter: {
    search: search || "",
    categoryId: categoryId || null,
    tagId: tagId || null,
    minPrice: minPrice || null,
    maxPrice: maxPrice || null,
    limit: limitNum,
    page: pageNum,
    sortBy: sortBy,
    sortOrder: sortOrder,
  },
};

res
  .status(200)
  .json(
    new ApiResponse(200, responseData, "Tim danh sach san pham thanh cong")
  );
};

controller.getProductById = async (req, res) => {
  let { id } = req.params;
  if (isNaN(id)) {
    throw new ApiError(400, "id phai la so nguyen"); 
  }
  id = parseInt(id);
  const product =await Product.findByPk(id, {
    include: [
      { model: Category, attributes: ["id", "name"], required: false },
      {
        model: Tag,
        through: {
          attributes: [],
        },
        attributes: ["id", "name"],
        required: false,
      },
    ],
  });
  if (!product) {
    throw new ApiError(404, "Khong tim thay san pham");
  }
  res
    .status(200)
    .json(new ApiResponse(200, product, "Tim san pham thanh cong"));
};

controller.createProduct = async (req, res) => {
  const { name, description, price, categoryId, imagePath, summary } = req.body;
  if (!name) {
    throw new ApiError(400, "name khong duoc de trong");
  }

  if (!price) {
    throw new ApiError(400, "price khong duoc de trong");
  }

  if (isNaN(price)) {
    throw new ApiError(400, "Gia phai la so thuc");
  }

  if (categoryId && isNaN(categoryId)) {
    throw new ApiError(400, "categoryId phai la so nguyen");
  }

  let newProduct = {
    name,
    price,
  };

  if (description) {
    newProduct.description = description;
  }
 if (categoryId) {
  newProduct.categoryId = categoryId;
}

if (imagePath) {
  newProduct.imagePath = imagePath;
}

if (summary) {
  newProduct.summary = summary;
}

newProduct = await Product.create(newProduct);
res
  .status(201)
  .json(new ApiResponse(201, newProduct, "Them san pham thanh cong"));
};

controller.updateProduct = async (req, res) => {
  let { id } = req.params;
  let { name, description, price, categoryId, imagePath, summary } = req.body;
  if (!name) {
    throw new ApiError(400, "name khong duoc de trong");
  }

  if (!price) {
    throw new ApiError(400, "price khong duoc de trong");
  }

  if (isNaN(price)) {
    throw new ApiError(400, "Gia phai la so thuc");
  }

  if (categoryId && isNaN(categoryId)) {
    throw new ApiError(400, "categoryId phai la so nguyen");
  }

  id = parseInt(id);
  const product = await Product.findByPk(id);
  if (!product) {
    throw new ApiError(404, "Khong tim thay san pham");

  }


if (name) {
  product.name = name;
}

if (description) {
  product.description = description;
}

if (price) {
  if (isNaN(price)) {
    throw new ApiError(400, "Gia phai la so thuc");
  }
  product.price = price;
}

if (categoryId) {
  if (isNaN(categoryId)) {
    throw new ApiError(400, "categoryId phai la so nguyen");
  }
  categoryId = parseInt(categoryId);
  let category = await Category.findByPk(categoryId);
  if (!category) {
    throw new ApiError(404, "Khong tim thay danh muc");
  }
  product.categoryId = categoryId;
}

if (imagePath) {
  product.imagePath = imagePath;
}

if (summary) {
  product.summary = summary;
}

await product.save();

res.json(new ApiResponse(200, product, "Cap nhat san pham thanh cong"));
};

controller.deleteProduct = async (req, res) => {
  let { id } = req.params;
  if (isNaN(id)) {
    throw new ApiError(400, "id phai la so nguyen");
  }
  id = parseInt(id);
  const product = await Product.findByPk(id);
  if (!product) {
    throw new ApiError(404, "Khong tim thay san pham");
  }
  await Product.destroy({ where: { id: id } });
  res.json(new ApiResponse(204, null, "Xoa san pham thanh cong"));
};

module.exports = controller;