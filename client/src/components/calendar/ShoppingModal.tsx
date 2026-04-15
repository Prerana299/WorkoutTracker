import React, { useState, useEffect } from "react";
import Modal from "react-modal";
import { getUserById } from "../../actions/actions";
import {
  Button,
  Typography,
  TableContainer,
  Table,
  TableBody,
  TableRow,
  TableCell,
  Select,
  MenuItem,
  Checkbox,
} from "@mui/material";
import { ChevronLeft, FileCopy, Print, Email } from "@mui/icons-material";
import "./ShoppingModal.css";
import { Ingredient, Meal } from "../../types/dbtypes";

Modal.setAppElement("#root"); 

interface Props {
  uid: string;
  isOpen: boolean;
  exit: () => void;
}

interface Need {
  [ingredient: string]: {
    [unit: string]: number;
  };
}
const getData = async (
  uid: string,
  time: number,
  setNeed: (need: Need) => void
) => {
  try {
    const user = await getUserById(uid);

    if (!user || user.meals.length === 0) {
      setNeed({});
      return;
    }

    const need: Need = {};
    const now = new Date().getTime();

    let maxTime = new Date();
    maxTime.setDate(maxTime.getDate() + time);

    user.meals.forEach((meal: Meal) => {
      const mealDate = new Date(meal.date);

      if (
        mealDate < maxTime &&
        (now < mealDate.getTime() ||
          new Date(now).toDateString() === mealDate.toDateString())
      ) {
        meal.ingredients.forEach((ingredient) => {
          if (!need[ingredient.name]) {
            need[ingredient.name] = { count: 1 };
          } else {
            need[ingredient.name].count += 1;
          }
        });
      }
    });

    user.ingredients.forEach((ingredient: Ingredient) => {
      if (need[ingredient.name]) {
        need[ingredient.name].count -= 1;
        if (need[ingredient.name].count <= 0) {
          delete need[ingredient.name];
        }
      }
    });

    setNeed(need);
  } catch (error) {
    console.error(error);
    setNeed({});
  }
};
export default function ShoppingModal(props: Props) {
  const [need, setNeed] = useState<Need>({});
  const [time, setTime] = useState(7);
  const [checked, setChecked] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    if (props.isOpen) {
      getData(props.uid, time, setNeed);
    }
  }, [props.isOpen, time, props.uid]);

  const handleCheck = (name: string) => {
    setChecked((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const getText = () => {
    return Object.keys(need)
      .map((name) => `☐ ${name}`)
      .join("\n");
  };



  return (
    <Modal
      id="shoppingModal"
      isOpen={props.isOpen}
      onRequestClose={props.exit}
      contentLabel="Shopping List Modal"
    >
      <div className="modalHeader">
        <Typography variant="h2">My Shopping Checklist</Typography>
        <Button
          onClick={props.exit}
          variant="contained"
          startIcon={<ChevronLeft />}
        >
          Return
        </Button>
      </div>

      <div className="shoppingControls">
        <Typography variant="h3" align="center">
          Ingredients Needed for
        </Typography>

        <Select
          value={time}
          onChange={(e) => setTime(e.target.value as number)}
        >
          <MenuItem value={7}>1 Week</MenuItem>
          <MenuItem value={14}>2 Weeks</MenuItem>
          <MenuItem value={31}>1 Month</MenuItem>
        </Select>
      </div>

      <div className="tablediv">
        <TableContainer>
          <Table>
            <TableBody>
              {Object.keys(need).map((name) => (
                <TableRow key={name}>
                  <TableCell>
                    <Checkbox
                      checked={!!checked[name]}
                      onChange={() => handleCheck(name)}
                    />
                  </TableCell>

                  <TableCell>
                    <Typography
                      variant="body1"
                      style={{
                        textDecoration: checked[name]
                          ? "line-through"
                          : "none",
                        opacity: checked[name] ? 0.5 : 1,
                      }}
                    >
                      {name}
                    </Typography>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </div>

    </Modal>
  );
}