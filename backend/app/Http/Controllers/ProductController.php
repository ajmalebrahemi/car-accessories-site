<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Product;
use Illuminate\Support\Str;
use Validator;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    public function index()
    {
        $products = Product::where('is_active', true)->latest()->paginate(12);
        return response()->json($products);
    }

    public function show($id)
    {
        $product = Product::findOrFail($id);
        return response()->json($product);
    }

    public function store(Request $request)
    {
        $this->authorizeAdmin();

        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric',
            'image' => 'nullable|image|max:4096'
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $imageName = null;
        if ($request->hasFile('image')) {
            $file = $request->file('image');
            $imageName = time() . '_' . Str::slug(pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME)) . '.' . $file->getClientOriginalExtension();
            $file->storeAs('public/products', $imageName);
        }

        $product = Product::create([
            'name' => $request->name,
            'slug' => Str::slug($request->name . '-' . time()),
            'description' => $request->description,
            'price' => $request->price,
            'image' => $imageName,
            'is_active' => $request->has('is_active') ? (bool)$request->is_active : true
        ]);

        return response()->json($product, 201);
    }

    public function update(Request $request, $id)
    {
        $this->authorizeAdmin();
        $product = Product::findOrFail($id);

        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric',
            'image' => 'nullable|image|max:4096'
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        if ($request->hasFile('image')) {
            if ($product->image) {
                Storage::delete('public/products/'.$product->image);
            }
            $file = $request->file('image');
            $imageName = time() . '_' . Str::slug(pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME)) . '.' . $file->getClientOriginalExtension();
            $file->storeAs('public/products', $imageName);
            $product->image = $imageName;
        }

        $product->name = $request->name;
        $product->slug = Str::slug($request->name . '-' . time());
        $product->description = $request->description;
        $product->price = $request->price;
        $product->is_active = $request->has('is_active') ? (bool)$request->is_active : $product->is_active;
        $product->save();

        return response()->json($product);
    }

    public function destroy($id)
    {
        $this->authorizeAdmin();
        $product = Product::findOrFail($id);
        if ($product->image) {
            Storage::delete('public/products/'.$product->image);
        }
        $product->delete();
        return response()->json(['message' => 'Deleted']);
    }

    private function authorizeAdmin()
    {
        $user = auth('api')->user();
        if (!$user || $user->role !== 'admin') {
            abort(response()->json(['error' => 'Forbidden'], 403));
        }
    }
}
