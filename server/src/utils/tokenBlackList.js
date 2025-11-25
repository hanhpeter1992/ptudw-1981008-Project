// blacklist luu cac token bi vo hieu hoa
const tokenBlackList = new Set();

// them token vao blacklist
const addToBlackList = (token) => tokenBlackList.add(token);

// kiem tra token co trong blacklist
const isTokenBlacklisted = (token) => tokenBlackList.has(token);

// xoa token khoi blacklist
// Lưu ý: Phương thức 'remove' không tồn tại trong Set, nên dùng 'delete'
const removeFromBlackList = (token) => tokenBlackList.delete(token);

module.exports = {
    addToBlackList,
    isTokenBlacklisted,     
    removeFromBlackList,
};