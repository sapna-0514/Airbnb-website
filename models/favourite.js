const { getDb } = require("../utill/databaseutill");
const { ObjectId } = require("mongodb");

module.exports = class Favourite {

  
  static addToFavourite(homeId, callback) {
    const db = getDb();

    
    db.collection("favourites")
      .findOne({ homeId: homeId })
      .then(existing => {
        if (existing) {
          return callback(null, "Already in favourites");
        }
    
        return db.collection("favourites")
          .insertOne({ homeId: homeId });
      })
      .then(result => {
        if (result) callback(null, "Added to favourites");
      })
      .catch(err => callback(err));
  }

  
  static getFavourites(callback) {
    const db = getDb();
    db.collection("favourites")
      .find()
      .toArray()
      .then(favourites => callback(favourites))
      .catch(err => callback([]));
  }

  static deleteById(delHomeId, callback) {
    const db = getDb();
    db.collection("favourites")
      .deleteOne({ homeId: delHomeId })
      .then(() => callback(null))
      .catch(err => callback(err));
  }
};