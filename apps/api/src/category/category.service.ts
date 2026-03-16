import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Category, CategoryDocument } from '../schemas/category.schema';

@Injectable()
export class CategoryService {
  constructor(
    @InjectModel(Category.name) private categoryModel: Model<CategoryDocument>,
  ) {}

  async findAll(parentId?: string) {
    const filter: Record<string, unknown> = { isActive: true };
    if (parentId) {
      filter.parent = parentId;
    } else {
      filter.$or = [{ parent: null }, { parent: { $exists: false } }];
    }
    return this.categoryModel
      .find(filter)
      .sort({ order: 1 })
      .lean()
      .exec();
  }

  async findAllAdmin() {
    return this.categoryModel.find().sort({ order: 1 }).lean().exec();
  }

  async findOne(id: string) {
    return this.categoryModel.findById(id).lean().exec();
  }

  async findBySlug(slug: string) {
    return this.categoryModel.findOne({ slug, isActive: true }).lean().exec();
  }

  async create(data: Partial<Category>) {
    const slug = data.slug || this.slugify(data.name || '');
    return this.categoryModel.create({ ...data, slug });
  }

  async update(id: string, data: Partial<Category>) {
    if (data.name && !data.slug) {
      data.slug = this.slugify(data.name);
    }
    return this.categoryModel
      .findByIdAndUpdate(id, { $set: data }, { new: true })
      .lean()
      .exec();
  }

  async delete(id: string) {
    return this.categoryModel.findByIdAndDelete(id).exec();
  }

  private slugify(text: string): string {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
}
