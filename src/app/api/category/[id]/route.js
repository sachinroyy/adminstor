import { NextResponse } from 'next/server';
import dbConnect from '../../../Deshboard/deshboard/database/db';
import Category from '../../../../models/category';

export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    
    // Validate ID
    if (!id) {
      return NextResponse.json(
        { success: false, message: 'Category ID is required' },
        { status: 400 }
      );
    }

    await dbConnect();

    // Find and delete the category
    const deletedCategory = await Category.findByIdAndDelete(id);

    if (!deletedCategory) {
      return NextResponse.json(
        { success: false, message: 'Category not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { 
        success: true, 
        message: 'Category deleted successfully',
        data: deletedCategory
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error deleting category:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: error.message || 'Error deleting category',
        error: error.message 
      },
      { status: 500 }
    );
  }
}
