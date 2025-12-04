import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchCategories = createAsyncThunk(
  'categories/fetchCategories',
  async () => {
    const response = await axios.get('http://localhost:3333/categories/all');
    
    // Маппим ID на нужные названия
    const categoriesMap = {
      1: 'Fertilizer',
      2: 'Protective products and septic tanks',
      3: 'Planting material',
      5: 'Tools and equipment'
    };
    
    // Фильтруем только нужные категории и заменяем названия
    return response.data
      .filter(cat => [1, 2, 3, 5].includes(cat.id))
      .map(cat => ({
        ...cat,
        title: categoriesMap[cat.id] || cat.title
      }));
  }
);

const categoriesSlice = createSlice({
  name: 'categories',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        
        // Если API не доступен, используем мок данные
        state.items = [
          { id: 1, title: 'Fertilizer', image: '/category_img/1.jpeg' },
          { id: 2, title: 'Protective products and septic tanks', image: '/category_img/2.jpeg' },
          { id: 3, title: 'Planting material', image: '/category_img/3.jpeg' },
          { id: 5, title: 'Tools and equipment', image: '/category_img/5.jpeg' },
        ];
      });
  },
});

export default categoriesSlice.reducer;