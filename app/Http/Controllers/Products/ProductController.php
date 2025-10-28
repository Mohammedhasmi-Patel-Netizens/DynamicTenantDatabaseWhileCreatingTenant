<?php

namespace App\Http\Controllers\Products;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function index()
    {
       
        $products = DB::connection('tenant')->table('products')->orderBy('id', 'desc')->get();

        return Inertia::render('Products/Index', [
            'products' => $products,
            'auth' => ['user' => auth('tenant')->user()],
        ]);
    }

     public function create()
    {
        return Inertia::render('Products/Create');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
        ]);

        Product::on('tenant')->create($data); 
        return redirect()->route('products.index')->with('success', 'Product added successfully.');
    }

    public function destroy($id)
    {
        DB::connection('tenant')->table('products')->where('id', $id)->delete();
        return redirect()->route('products.index')->with('success', 'Product deleted successfully.');
    }
}
