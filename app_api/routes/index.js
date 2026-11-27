const express = require('express');
const router = express.Router();
const { expressjwt: jwt } = require('express-jwt');
const auth = jwt({
    secret: process.env.JWT_SECRET,
    algorithms: ['HS256']
});
const ctrlLocations = require('../controllers/locations');
const ctrlReviews = require('../controllers/reviews');
const ctrlAuth = require('../controllers/authentication');


//Locations 관련 라우트
router.route('/locations')
    .get(ctrlLocations.locationsListByDistance)
    .post(ctrlLocations.locationsCreate);

router.route('/locations/:locationid')
    .get(ctrlLocations.locationsReadOne)
   
//Reviews 관련 라우트
router
    .route('/locations/:locationid/reviews')
    .post(auth, ctrlReviews.reviewsCreate);

//특정 리뷰 조회, 수정, 삭제 라우트
router
.route('/locations/:locationid/reviews/:reviewid')
    .get(ctrlReviews.reviewsReadOne)
    .put(auth,ctrlReviews.reviewsUpdateOne)
    .delete(auth, ctrlReviews.reviewsDeleteOne);

//라우트 정의 추가    
router.post('/register', ctrlAuth.register);
router.post('/login', ctrlAuth.login);
module.exports = router;