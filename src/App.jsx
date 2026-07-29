import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from './components/LoginPage';
import DashboardLayout from './components/DashboardLayout';
import Category from './components/Category';
import Private from './components/Private';
import Error from './components/Error';
import CategoryList from './components/CategoryList';
import AddCategory from './components/AddCategory';
import AddProduct from './components/AddProduct';
import ProductList from './components/ProductList';

function App() {
  return (
    <BrowserRouter>
      <Routes>
       <Route path="/" element={<LoginPage />} /> 
        <Route  element={<Private/>}>
        <Route path="/dashboard" element={<DashboardLayout />} />
        <Route path="/catList" element={<CategoryList/>} />
        <Route path="/addCat" element={<AddCategory/>} />
        <Route path="/addProd" element={<AddProduct/>} />
        <Route path="/category" element={<Category/>} />
        <Route path="/prodList" element={<ProductList/>} />



        </Route>
        <Route path="*" element = {<Error/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;