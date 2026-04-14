import { NextFunction, Request, Response } from "express";
import express from "express";
import bcrypt from "bcryptjs";
import mongoose from "../db/mongoose"; 
import  {User}  from "../db/user";
import session from "express-session";
import { Ingredient, Meal, User as UserType } from "../types/dbtypes";
import { isDefaultMeasurement } from "../utils/units";
import bodyParser from "body-parser";
import { ObjectId } from "mongodb";

const { log } = console;
const router = express.Router();

router.use(bodyParser.json());

declare module "express-session" {
  interface SessionData {
    user: UserType;
  }
}

// ------------------ HELPERS ------------------

function isMongoError(error: any) {
  return (
    typeof error === "object" &&
    error !== null &&
    error.name === "MongoNetworkError"
  );
}

const mongoChecker = (req: Request, res: Response, next: NextFunction) => {
  if (mongoose.connection.readyState !== 1) {
    log("Issue with mongoose connection");
    res.status(500).send("Internal server error");
    return;
  }
  next();
};

const idChecker = (req: Request, res: Response, next: NextFunction) => {
  if (!ObjectId.isValid(req.params.id)) {
    log("invalid user id:", req.params.id);
    res.status(404).send();
    return;
  }
  next();
};

const mealIdChecker = (req: Request, res: Response, next: NextFunction) => {
  if (!ObjectId.isValid(req.params.mealId)) {
    log("invalid meal id");
    res.status(404).send();
    return;
  }
  next();
};

// ------------------ ROUTES ------------------

// check login
router.get("/api/checkloggedin", (req: Request, res: Response) => {
  if (req.session.user) {
    res.send({ uid: req.session.user });
  } else {
    res.status(401).send();
  }
});

// get user
router.get(
  "/api/users/:id",
  mongoChecker,
  idChecker,
  async (req: Request, res: Response) => {
    try {
      const result = await User.findById(req.params.id);
      if (!result) return res.status(404).send();
      res.send(result);
    } catch (error) {
      log(error);
      res.status(500).send("internal server error");
    }
  }
);

// create user
router.post("/api/users", mongoChecker, async (req: Request, res: Response) => {
  if (process.env.BLOCK_SIGNUP) {
    return res.status(401).send("Signup disabled");
  }

  try {
    const existing = await User.findOne({ username: req.body.username });
    if (existing) return res.status(400).send("username taken");

    const user = new User({
      username: req.body.username,
      password: req.body.password,
      meals: [],
      mealHistory: [],
      ingredients: [],
      ingredientHistory: [],
      unitHistory: [],
    });

    const result = await user.save();
    res.send(result);
  } catch (error) {
    log(error);
    res.status(500).send("internal server error");
  }
});

// login
router.post("/api/login", mongoChecker, async (req: Request, res: Response) => {
  try {
    const user = await User.findOne({ username: req.body.username });

    if (!user) return res.status(404).send("not found");

    const match = await bcrypt.compare(req.body.password, user.password);

    if (!match) return res.status(401).send("forbidden");

    req.session.user = user._id;
    res.send(user);
  } catch (error) {
    log(error);
    res.status(500).send("internal server error");
  }
});

// add meal
router.post(
  "/api/users/:id/meals",
  mongoChecker,
  idChecker,
  async (req: Request, res: Response) => {
    try {
      const user = await User.findById(req.params.id);
      if (!user) return res.status(404).send();

      const meal = req.body;

      user.meals.push(meal);

      meal.ingredients.forEach((ingredient: Ingredient) => {
        if (!user.ingredientHistory.includes(ingredient.name)) {
          user.ingredientHistory.push(ingredient.name);
        }
        if (
          !user.unitHistory.includes(ingredient.units) &&
          !isDefaultMeasurement(ingredient.units)
        ) {
          user.unitHistory.push(ingredient.units);
        }
      });

      await user.save();
      res.send(user);
    } catch (error) {
      log(error);
      res.status(500).send("internal server error");
    }
  }
);

// set ingredients
router.patch(
  "/api/users/:id/ingredients",
  mongoChecker,
  idChecker,
  async (req: Request, res: Response) => {
    try {
      const user = await User.findByIdAndUpdate(req.params.id, {
        $set: { ingredients: req.body.ingredients },
      });

      if (!user) return res.status(404).send();

      await user.save();
      res.send(user);
    } catch (error) {
      log(error);
      res.status(500).send("internal server error");
    }
  }
);

// delete meal
router.delete(
  "/api/users/:id/meals/:mealId",
  mongoChecker,
  idChecker,
  mealIdChecker,
  async (req: Request, res: Response) => {
    try {
      const user = await User.findById(req.params.id);
      if (!user) return res.status(404).send();

      user.meals = user.meals.filter(
        (m: Meal) => m._id?.toString() !== req.params.mealId
      );

      await user.save();
      res.send(user);
    } catch (error) {
      log(error);
      res.status(500).send("internal server error");
    }
  }
);

module.exports = router;