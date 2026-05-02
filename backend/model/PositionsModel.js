const mongoose = require("mongoose");
const { PositionSchema } = require("../schemas/PositionsSchema");

const PositionsModel = mongoose.model("Position", PositionSchema);

module.exports = { PositionsModel };
