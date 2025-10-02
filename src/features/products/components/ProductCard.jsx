import { FormHelperText, Paper, Stack, Typography, useMediaQuery, useTheme} from '@mui/material'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FavoriteBorder from '@mui/icons-material/FavoriteBorder';
import Favorite from '@mui/icons-material/Favorite';
import Checkbox from '@mui/material/Checkbox';
import { useDispatch, useSelector } from 'react-redux';
import { selectWishlistItems } from '../../wishlist/WishlistSlice';
import { selectLoggedInUser } from '../../auth/AuthSlice';
import { addToCartAsync,selectCartItems } from '../../cart/CartSlice';
import {motion} from 'framer-motion'
import frontImg from '../../../assets/images/front.png'

export const ProductCard = ({id,title,price,thumbnail,images = [], category, brand,stockQuantity,handleAddRemoveFromWishlist,isWishlistCard,isAdminCard}) => {


    const navigate=useNavigate()
    const wishlistItems=useSelector(selectWishlistItems)
    const loggedInUser=useSelector(selectLoggedInUser)
    const cartItems=useSelector(selectCartItems)
    const dispatch=useDispatch()
    let isProductAlreadyinWishlist=-1


    const theme=useTheme()
    const is1410=useMediaQuery(theme.breakpoints.down(1410))
    const is932=useMediaQuery(theme.breakpoints.down(932))
    const is752=useMediaQuery(theme.breakpoints.down(752))
    const is500=useMediaQuery(theme.breakpoints.down(500))
    const is608=useMediaQuery(theme.breakpoints.down(608))
    const is488=useMediaQuery(theme.breakpoints.down(488))
    const is408=useMediaQuery(theme.breakpoints.down(408))

    isProductAlreadyinWishlist=wishlistItems.some((item)=>item.product._id===id)

    const isProductAlreadyInCart=cartItems.some((item)=>item.product._id===id)

    const handleAddToCart=async(e)=>{
        e.stopPropagation()
        const data={user:loggedInUser?._id,product:id}
        dispatch(addToCartAsync(data))
    }

    // Build ordered list of product-specific images (prefer images[], then thumbnail)
    const badHosts = ['i.dummyjson.com'];
    const preferredImages = React.useMemo(() => {
        const list = Array.isArray(images) ? images.filter(Boolean) : [];
        // Remove duplicates and filter out known-bad hosts entirely
        const unique = Array.from(new Set(list)).filter(u => !badHosts.some(h => String(u).includes(h)));
        return unique;
    }, [images]);

    const productSources = React.useMemo(() => {
        const list = [...preferredImages];
        const isBad = (u) => badHosts.some(h => String(u).includes(h));
        if (thumbnail && !isBad(thumbnail) && !list.includes(thumbnail)) list.push(thumbnail);
        return list;
    }, [preferredImages, thumbnail]);

    const [imgIdx, setImgIdx] = useState(0);

    const pools = {
        watch: [
            'https://images.unsplash.com/photo-1518546305927-5a555bb7020a?w=600&auto=format&fit=crop&q=60',
            'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop&q=60',
            'https://images.unsplash.com/photo-1524594081293-190a2fe0baae?w=600&auto=format&fit=crop&q=60',
        ],
        phone: [
            'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=60',
            'https://images.unsplash.com/photo-1510552776732-01acc9a4c38b?w=600&auto=format&fit=crop&q=60',
            'https://images.unsplash.com/photo-1512499617640-c2f999098c4b?w=600&auto=format&fit=crop&q=60',
        ],
        laptop: [
            'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=60',
            'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=60',
            'https://images.unsplash.com/photo-1517059224940-d4af9eec41e5?w=600&auto=format&fit=crop&q=60',
        ],
        perfume: [
            'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&auto=format&fit=crop&q=60',
            'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&auto=format&fit=crop&q=60',
            'https://images.unsplash.com/photo-1585386959984-a41552231616?w=600&auto=format&fit=crop&q=60',
        ],
        skincare: [
            'https://images.unsplash.com/photo-1608248597279-d3f5f3f02f65?w=600&auto=format&fit=crop&q=60',
            'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&auto=format&fit=crop&q=60',
            'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&auto=format&fit=crop&q=60',
        ],
        default: [
            'https://images.unsplash.com/photo-1515165562835-c3b8c1a9fc4a?w=600&auto=format&fit=crop&q=60',
            'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&auto=format&fit=crop&q=60',
            'https://images.unsplash.com/photo-1499084732479-de2c02d45fc4?w=600&auto=format&fit=crop&q=60',
        ],
    };

    const getDeterministicIndex = (str, max) => {
        const s = String(str || '');
        let hash = 0;
        for (let i = 0; i < s.length; i++) hash = (hash * 31 + s.charCodeAt(i)) >>> 0;
        return max > 0 ? hash % max : 0;
    };

    const computeCategoryFallback = (category, title, id, brandName) => {
        const text = `${category || ''} ${title || ''} ${brandName || ''}`.toLowerCase();
        let pool = pools.default;

        // Strong smartphone detection: category name, keywords, and common brands
        const isPhone = (
            text.includes('smartphone') || text.includes('smartphones') ||
            text.includes('iphone') || text.includes('phone') || text.includes('mobile') ||
            ['huawei','samsung','oppo','infinix','nokia','xiaomi','redmi','realme','oneplus','google','pixel','apple'].some(k=>text.includes(k))
        );

        if (text.includes('watch') || text.includes('watches')) pool = pools.watch;
        else if (isPhone) pool = pools.phone;
        else if (text.includes('laptop') || text.includes('laptops') || text.includes('computer')) pool = pools.laptop;
        else if (text.includes('perfume') || text.includes('fragrance')) pool = pools.perfume;
        else if (text.includes('skincare') || text.includes('serum') || text.includes('moisturizer') || text.includes('beauty')) pool = pools.skincare;

        const idx = getDeterministicIndex(id || title, pool.length);
        return pool[idx];
    };

    const categoryFallback = computeCategoryFallback(category, title, id, brand);
    const displaySrc = productSources[imgIdx] || categoryFallback || frontImg;

  return (
    <>

    {

    isProductAlreadyinWishlist!==-1 ?
    <Stack component={isAdminCard?"":isWishlistCard?"":is408?'':Paper} mt={is408?2:0} elevation={1} p={2} width={is408?'auto':is488?"200px":is608?"240px":is752?"300px":is932?'240px':is1410?'300px':'340px'} sx={{cursor:"pointer"}} onClick={()=>navigate(`/product-details/${id}`)}>

        {/* image display */}
        <Stack>
            <img
              width={'100%'}
              height={'100%'}
              style={{ aspectRatio: 1/1, objectFit: 'contain' }}
              src={displaySrc}
              alt={`${title} photo`}
              onError={(e) => {
                if (imgIdx < productSources.length - 1) {
                  setImgIdx((prev) => prev + 1);
                } else {
                  // Avoid error loops on final fallback
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = categoryFallback || frontImg;
                }
              }}
            />
        </Stack>

        {/* lower section */}
        <Stack flex={2} justifyContent={'flex-end'} spacing={1} rowGap={2}>

            <Stack>
                <Stack flexDirection={'row'} alignItems={'center'} justifyContent={'space-between'}>
                    <Typography variant='h6' fontWeight={400}>{title}</Typography>
                    {
                    !isAdminCard && 
                    <motion.div whileHover={{scale:1.3,y:-10,zIndex:100}} whileTap={{scale:1}} transition={{duration:.4,type:"spring"}}>
                        <Checkbox onClick={(e)=>e.stopPropagation()} checked={isProductAlreadyinWishlist} onChange={(e)=>handleAddRemoveFromWishlist(e,id)} icon={<FavoriteBorder />} checkedIcon={<Favorite sx={{color:'red'}} />} />
                    </motion.div>
                    }
                </Stack>
                <Typography color={"text.secondary"}>{brand}</Typography>
            </Stack>

            <Stack sx={{flexDirection:"row",justifyContent:"space-between",alignItems:"center"}}>
                <Typography>${price}</Typography>
                {
                    !isWishlistCard? isProductAlreadyInCart?
                    'Added to cart'
                    :
                    !isAdminCard &&
                    <motion.button  whileHover={{scale:1.030}} whileTap={{scale:1}} onClick={(e)=>handleAddToCart(e)} style={{padding:"10px 15px",borderRadius:"3px",outline:"none",border:"none",cursor:"pointer",backgroundColor:"black",color:"white",fontSize:is408?'.9rem':is488?'.7rem':is500?'.8rem':'.9rem'}}>
                        <div style={{display:"flex",alignItems:"center",columnGap:".5rem"}}>
                            <p>Add To Cart</p>
                        </div>
                    </motion.button>
                    :''
                }
                
            </Stack>
            {
                stockQuantity<=20 && (
                    <FormHelperText sx={{fontSize:".9rem"}} error>{stockQuantity===1?"Only 1 stock is left":"Only few are left"}</FormHelperText>
                )
            }
        </Stack>
    </Stack> 
    :''
    
    
    }
    
    </>
  )
}