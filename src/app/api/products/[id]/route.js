import { NextResponse } from 'next/server';
import dbConnect from '../../../Deshboard/deshboard/database/db';
import Product from '../../../../models/product';
import mongoose from 'mongoose';

export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    
    // Validate ID
    if (!id) {
      return NextResponse.json(
        { success: false, message: 'Product ID is required' },
        { status: 400 }
      );
    }

    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: 'Invalid product ID format' },
        { status: 400 }
      );
    }

    await dbConnect();

    // Find and delete the product
    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Product not found',
          error: 'Not found'
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { 
        success: true, 
        message: 'Product deleted successfully',
        data: {
          id: deletedProduct._id,
          name: deletedProduct.name
        }
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error deleting product:', error);
    const statusCode = error.name === 'CastError' ? 400 : 500;
    const errorMessage = error.name === 'CastError' 
      ? 'Invalid product ID format' 
      : 'Error deleting product';
      
    return NextResponse.json(
      { 
        success: false, 
        message: errorMessage,
        error: error.message 
      },
      { status: statusCode }
    );
  }
}
