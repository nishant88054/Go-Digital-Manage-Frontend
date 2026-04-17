// src/hooks/useProductData.js

import { useState, useEffect, useCallback } from "react";
import * as productService from "../api/productService";

export const useProductData = () => {
  // Core data states
  const [products, setProducts] = useState({ data: [], pagination: {} });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);

  // Filter and Search states
  const [globalSearch, setGlobalSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Active"); // Default to Active

  // Callback to fetch products from the API
  const fetchAndSetProducts = useCallback(async (currentPage = 1) => {
    setIsLoading(true);
    setError(null);
    try {
      const queryParams = {
        search: globalSearch,
        Status: statusFilter,
        page: currentPage,
        limit: 20
      };

      // Remove empty filters to avoid sending empty query params
      Object.keys(queryParams).forEach(key => {
        if (!queryParams[key] && queryParams[key] !== 0) {
          delete queryParams[key];
        }
      });

      const productsData = await productService.fetchProducts(queryParams);
      
      setProducts(prevProducts => {
        if (currentPage === 1) {
          return {
            data: Array.isArray(productsData) ? productsData : (productsData?.data || []),
            pagination: productsData?.pagination || {}
          };
        }
        const oldData = prevProducts?.data || (Array.isArray(prevProducts) ? prevProducts : []);
        const newData = productsData?.data || (Array.isArray(productsData) ? productsData : []);
        return {
          data: [...oldData, ...newData],
          pagination: productsData?.pagination || {}
        };
      });
    } catch (err) {
      setError("Failed to fetch products.");
      if (currentPage === 1) setProducts({ data: [], pagination: {} });
    } finally {
      setIsLoading(false);
    }
  }, [globalSearch, statusFilter]); // Dependency array ensures re-fetch on filter change

  // Effect to re-fetch products when filters change
  useEffect(() => {
    setPage(1);
    fetchAndSetProducts(1);
  }, [fetchAndSetProducts]);

  const loadMore = useCallback(() => {
    const hasMore = products?.pagination?.hasMore;
    if (hasMore && !isLoading) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchAndSetProducts(nextPage);
    }
  }, [page, products, isLoading, fetchAndSetProducts]);

  // Handlers for CRUD operations that refresh data on success
  const handleAddProduct = async (productData) => {
    await productService.addProduct(productData);
    setPage(1);
    fetchAndSetProducts(1); // Refresh list from page 1
  };

  const handleEditProduct = async (productData) => {
    // The SKU is the identifier and should not be in the update payload
    const { SKU, ...updatePayload } = productData;
    await productService.editProduct(SKU, updatePayload);
    setPage(1);
    fetchAndSetProducts(1); // Refresh list from page 1
  };

  const handleDeleteProduct = async (product) => {
    if (window.confirm(`Are you sure you want to deactivate ${product.ProductName}?`)) {
      const dataToUpdate = { Status: "Deactive" };
      await productService.editProduct(product.SKU, dataToUpdate);
      setPage(1);
      fetchAndSetProducts(1); // Refresh list from page 1
    }
  };

  return {
    products: products.data, // ALWAYS return just the array to consumer components so .map never fails
    pagination: products.pagination, 
    isLoading,
    error,
    globalSearch,
    setGlobalSearch,
    statusFilter,
    setStatusFilter,
    addProduct: handleAddProduct,
    editProduct: handleEditProduct,
    deleteProduct: handleDeleteProduct,
    loadMore,
  };
};