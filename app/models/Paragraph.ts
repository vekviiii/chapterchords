import { Schema, model, models } from "mongoose";

const ParagraphSchema = new Schema(
  {
    bookId: {
      type: Schema.Types.ObjectId,
      ref: "Book",
      required: true,
      index: true,
    },
    chapterNumber: {
      type: Number,
      required: true,
    },
    paragraphNumber: {
      type: Number,
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
    sectionTitle: {
      type: String,
      default: null,
    },

    sectionNumber: {
      type: Number,
      default: 1,
    },
    pov: {
      type: String,
      default: null,
    },
  },
  { timestamps: true },
);

ParagraphSchema.index(
  { bookId: 1, chapterNumber: 1, paragraphNumber: 1 },
  { unique: true },
);

export default models.Paragraph || model("Paragraph", ParagraphSchema);
