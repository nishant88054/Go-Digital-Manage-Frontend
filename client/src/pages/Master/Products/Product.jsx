import React, { useState } from "react";
import { useProductData } from "../../../hooks/useProductData";
import ActionsHeader from "../../../components/common/ActionsHeader";
import ProductTable from "../../../components/product/ProductTable";
import AddEditProductModal from "../../../components/product/AddEditProductModal";

function Product() {
  const {
    products,
    isLoading,
    globalSearch,
    setGlobalSearch,
    statusFilter,
    setStatusFilter,
    addProduct,      // Add this
    editProduct,     // Add this
    deleteProduct,
    loadMore,
  } = useProductData();

  // Modal state management
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState(null);

  const [filters, setFilters] = useState({
    status: statusFilter || 'All'
  });

  const filterConfig = {
    status: {
      default: 'All',
      options: [
        { value: 'All', label: 'All Products' },
        { value: 'Active', label: 'Active' },
        { value: 'Deactive', label: 'Deactive' }
      ]
    }
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    setStatusFilter(newFilters.status === 'All' ? '' : newFilters.status);
  };

  // Open modal for adding new product
  const handleOpenAddModal = () => {
    setProductToEdit(null);
    setIsModalOpen(true);
  };

  // Open modal for editing existing product
  const handleOpenEditModal = (product) => {
    setProductToEdit(product);
    setIsModalOpen(true);
  };

  // Close modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setProductToEdit(null);
  };

  // Handle save (add or edit)
  const handleSaveProduct = async (productData) => {
    try {
      if (productToEdit) {
        await editProduct(productData);
      } else {
        await addProduct(productData);
      }
    } catch (error) {
      console.error('Failed to save product:', error);
      throw error; // Re-throw to let modal handle the error
    }
  };

  const handleViewProduct = (product) => {
    alert(`Viewing Product: ${product.ProductName}\nSKU: ${product.SKU}\nStatus: ${product.Status}`);
  };

  return (
    <div className="w-full h-screen bg-gray-100 flex flex-col">
      <ActionsHeader
        title="Products"
        searchPlaceholder="Search products..."
        globalSearch={globalSearch}
        onGlobalSearchChange={setGlobalSearch}
        filterConfig={filterConfig}
        filters={filters}
        onFiltersChange={handleFiltersChange}
        onAddItem={handleOpenAddModal} // Changed this
      />
      <ProductTable
        products={products}
        isLoading={isLoading}
        onEdit={handleOpenEditModal} // Changed this
        onDelete={deleteProduct}
        onView={handleViewProduct}
        onScrollBottom={loadMore}
      />
      
      {/* Add the modal */}
      <AddEditProductModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveProduct}
        productToEdit={productToEdit}
      />
    </div>
  );
}

export default Product;
