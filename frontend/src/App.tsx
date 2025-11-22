import { Route, Routes } from "react-router";
import {
  CartPage,
  ContactPage,
  HomePage,
  ProductDetailPage,
  ProductsPage,
} from "@/pages";
import Header from "@/components/Header";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Toaster from "./components/Toaster";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import ScrollToTop from "./hooks/ScrollToTop";
const queryClient = new QueryClient();
export default function App() {
  return (
    <>
      <Header />
      {/*react query setup*/}
      <QueryClientProvider client={queryClient}>
        {/*fix react not scrolling to the top of the page issue*/}
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />}></Route>
          <Route path="/products" element={<ProductsPage />}></Route>
          <Route path="/contact" element={<ContactPage />}></Route>
          <Route path="/products/:id" element={<ProductDetailPage />}></Route>

          <Route path="/cart" element={<CartPage />}></Route>
        </Routes>
        <Toaster />
      </QueryClientProvider>

      <CTA />
      <Footer />
    </>
  );
}
