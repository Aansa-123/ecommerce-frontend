import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { clearSelectedProduct, fetchProductByIdAsync, resetProductUpdateStatus, selectProductUpdateStatus, selectSelectedProduct, updateProductByIdAsync, selectProductFetchStatus } from '../../products/ProductSlice'
import { Button, CircularProgress, FormControl, InputLabel, MenuItem, Select, Stack, TextField, Typography, useMediaQuery, useTheme } from '@mui/material'
import { useForm, Controller } from "react-hook-form"
import { selectBrands } from '../../brands/BrandSlice'
import { selectCategories } from '../../categories/CategoriesSlice'
import { toast } from 'react-toastify'

export const ProductUpdate = () => {

    const {register, handleSubmit,watch, formState: { errors }, reset, control } = useForm()

    const {id}=useParams()
    const dispatch=useDispatch()
    const selectedProduct=useSelector(selectSelectedProduct)
    const productFetchStatus=useSelector(selectProductFetchStatus)
    const brands=useSelector(selectBrands)
    const categories=useSelector(selectCategories)
    const productUpdateStatus=useSelector(selectProductUpdateStatus)
    const navigate=useNavigate()
    const theme=useTheme()
    const is1100=useMediaQuery(theme.breakpoints.down(1100))
    const is480=useMediaQuery(theme.breakpoints.down(480))


    useEffect(()=>{
        if(id){
            dispatch(fetchProductByIdAsync(id))
        }
    },[id, dispatch])

    useEffect(()=>{
        if(productUpdateStatus==='fullfilled'){
            toast.success("Product Updated")
            navigate("/admin/dashboard")
        }
        else if(productUpdateStatus==='rejected'){
            toast.error("Error updating product, please try again later")
        }
    },[productUpdateStatus, navigate])

    // Populate form values when product is loaded
    useEffect(() => {
        if (selectedProduct?._id) {
            reset({
                title: selectedProduct.title || '',
                brand: selectedProduct.brand?._id || '',
                category: selectedProduct.category?._id || '',
                description: selectedProduct.description || '',
                price: selectedProduct.price || '',
                discountPercentage: selectedProduct.discountPercentage || '',
                stockQuantity: selectedProduct.stockQuantity || '',
                thumbnail: selectedProduct.thumbnail || '',
                image0: selectedProduct.images?.[0] || '',
                image1: selectedProduct.images?.[1] || '',
                image2: selectedProduct.images?.[2] || '',
                image3: selectedProduct.images?.[3] || '',
            });
        }
    }, [selectedProduct, reset]);

    // Clear when unmounting the page only
    useEffect(() => {
        return () => {
            dispatch(clearSelectedProduct());
            dispatch(resetProductUpdateStatus());
        };
    }, [dispatch])

    const handleProductUpdate=(data)=>{
        if(!selectedProduct?._id) return;
        const productUpdate={...data,_id:selectedProduct._id,images:[data?.image0,data?.image1,data?.image2,data?.image3]}
        delete productUpdate?.image0
        delete productUpdate?.image1
        delete productUpdate?.image2
        delete productUpdate?.image3

        dispatch(updateProductByIdAsync(productUpdate))
    }


  return (
    <Stack p={'0 16px'} justifyContent={'center'} alignItems={'center'} flexDirection={'row'} >
        {productFetchStatus === 'pending' && (
            <Stack minHeight={'50vh'} justifyContent={'center'} alignItems={'center'}>
                <CircularProgress />
            </Stack>
        )}

        {productFetchStatus === 'rejected' && (
            <Stack rowGap={2} alignItems={'center'} mt={6}>
                <Typography color='error'>Failed to load product. Please try again.</Typography>
                <Button component={Link} to={'/admin/dashboard'} variant='outlined'>Back to Dashboard</Button>
            </Stack>
        )}

        {productFetchStatus !== 'pending' && !selectedProduct && id && (
            <Stack rowGap={2} alignItems={'center'} mt={6}>
                <Typography>Product not found for ID: {id}.</Typography>
                <Button component={Link} to={'/admin/dashboard'} variant='outlined'>Back to Dashboard</Button>
            </Stack>
        )}
        
        {selectedProduct && (
        <Stack width={is1100?"100%":"60rem"} rowGap={4} mt={is480?4:6} mb={6} component={'form'} noValidate onSubmit={handleSubmit(handleProductUpdate)}> 
            
            {/* feild area */}
            <Stack rowGap={3}>
                <Stack>
                    <Typography variant='h6' fontWeight={400} gutterBottom>Title</Typography>
                    <TextField {...register("title",{required:'Title is required'})}/>
                </Stack> 

                <Stack flexDirection={'row'} columnGap={2}>

                    <FormControl fullWidth>
                        <InputLabel id="brand-selection">Brand</InputLabel>
                        <Controller
                            name="brand"
                            control={control}
                            rules={{ required: 'Brand is required' }}
                            render={({ field }) => (
                                <Select
                                    labelId="brand-selection"
                                    label="Brand"
                                    value={field.value ?? ''}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    inputRef={field.ref}
                                    MenuProps={{ disablePortal: true }}
                                >
                                    {brands.map((brand)=>(
                                        <MenuItem key={brand._id} value={brand._id}>{brand.name}</MenuItem>
                                    ))}
                                </Select>
                            )}
                        />
                    </FormControl>


                    <FormControl fullWidth>
                        <InputLabel id="category-selection">Category</InputLabel>
                        <Controller
                            name="category"
                            control={control}
                            rules={{ required: 'Category is required' }}
                            render={({ field }) => (
                                <Select
                                    labelId="category-selection"
                                    label="Category"
                                    value={field.value ?? ''}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    inputRef={field.ref}
                                    MenuProps={{ disablePortal: true }}
                                >
                                    {categories.map((category)=>(
                                        <MenuItem key={category._id} value={category._id}>{category.name}</MenuItem>
                                    ))}
                                </Select>
                            )}
                        />
                    </FormControl>

                </Stack>


                <Stack>
                    <Typography variant='h6' fontWeight={400}  gutterBottom>Description</Typography>
                    <TextField multiline rows={4} {...register("description",{required:"Description is required"})}/>
                </Stack>

                <Stack flexDirection={'row'} columnGap={2}>
                    <Stack flex={1}>
                        <Typography variant='h6' fontWeight={400}  gutterBottom>Price</Typography>
                        <TextField type='number' {...register("price",{required:"Price is required"})}/>
                    </Stack>
                    <Stack flex={1}>
                        <Typography variant='h6' fontWeight={400}  gutterBottom>Discount {is480?"%":"Percentage"}</Typography>
                        <TextField type='number' {...register("discountPercentage",{required:"discount percentage is required"})}/>
                    </Stack>
                </Stack>

                <Stack>
                    <Typography variant='h6'  fontWeight={400} gutterBottom>Stock Quantity</Typography>
                    <TextField type='number' {...register("stockQuantity",{required:"Stock Quantity is required"})}/>
                </Stack>
                <Stack>
                    <Typography variant='h6'  fontWeight={400} gutterBottom>Thumbnail</Typography>
                    <TextField {...register("thumbnail",{required:"Thumbnail is required"})}/>
                </Stack>
                {/* 1 */}
{watch('thumbnail') && (
  <img
    src={watch('thumbnail')}
    alt="thumbnail preview"
    style={{ maxWidth: 200, marginTop: 8 }}
    onError={(e) => { e.currentTarget.style.display = 'none' }}
  />
)}

                <Stack>
                    <Typography variant='h6'  fontWeight={400} gutterBottom>Product Images</Typography>
                {/* 2 */}
                 <Stack rowGap={2}>
  {(selectedProduct.images || []).map((image, index) => {
    const value = watch(`image${index}`);
    return (
      <Stack key={index} direction="row" alignItems="center" columnGap={2}>
        <TextField
          fullWidth
          {...register(`image${index}`, { required: "Image is required" })}
        />
        {value && (
          <img
            src={value}
            alt={`image ${index} preview`}
            style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 4 }}
            onError={(e) => { e.currentTarget.style.display = 'none' }}
          />
        )}
      </Stack>
    );
  })}
</Stack>
   {/* <Stack rowGap={2}>
                        {(selectedProduct.images || []).map((image,index)=>(
                            <TextField key={index} {...register(`image${index}`,{required:"Image is required"})}/>
                        ))}
                    </Stack> */}

                </Stack>

            </Stack>


            {/* action area */}
            <Stack flexDirection={'row'} alignSelf={'flex-end'} columnGap={is480?1:2}>
                <Button size={is480?'medium':'large'} variant='contained' type='submit'>Update</Button>
                <Button size={is480?'medium':'large'} variant='outlined' color='error' component={Link} to={'/admin/dashboard'}>Cancel</Button>
            </Stack>


        </Stack>
        )}

    </Stack>
  )
}