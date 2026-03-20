const BASE_URL = "http://localhost:5000/"
export const C_URL = "http://localhost:3000/"

export const PRODUCT_LIST = BASE_URL + "productList"
export const SINGLE_PRODUCT = BASE_URL + "product?id="
export const SIGNUP = BASE_URL + "register"
export const LOGIN = BASE_URL + "login"

export const CUSTOMER_DETAILS = BASE_URL + "customer/profile?id="

export const CUSTOMER_PIC = BASE_URL + "customer/profilepic?id="

export const UPLOAD_PROFILE_PIC = BASE_URL + "customer/uploaddocument"

export const CHANGE_PASSWORD = BASE_URL + "customer/changepassword?id="

export const EDIT_PROFILE = BASE_URL + "customer/editprofile?id="

export const CART = BASE_URL + "customer/cart?customer_id="

export const CART_DETAILS = BASE_URL + "customer/cartdetails?customer_id="

export const DELETE_CART = BASE_URL + "customer/deletecart?_id="

export const MANAGE_CUSTOMER = BASE_URL + "admin/customerlist"

export const VERIFY_CUSTOMER = BASE_URL + "admin/managecustomer?id="

export const DELETE_CUSTOMER = BASE_URL + "admin/managecustomer?id="

export const ADD_PRODUCT = BASE_URL + "admin/addproduct"

export const EMPTY_CARD = BASE_URL + "customer/emptycart?customer_id="

export const CREATE_ORDER = BASE_URL + "customer/orders?customer_id="

export const ORDER_LIST = BASE_URL + "customer/orderlist?customer_id="

export const SEND_EMAIL = BASE_URL + "senduserpasswordresetemail"

export const FORGOT_PASSWORD = BASE_URL + "userpasswordreset?id="