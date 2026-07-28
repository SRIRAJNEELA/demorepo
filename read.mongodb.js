use ('ecommerce');

//db.orders.find();

db.products.find({$and:[{category:"Home"},{price:{$lt: 20}});