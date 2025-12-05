import UsersDao from "./dao.js";

let currentUser = null;

export default function UserRoutes(app) {
 const dao = UsersDao();

  const signup = async (req, res) => {
  try {
    const existingUser = await dao.findUserByUsername(req.body.username);
    if (existingUser) {
      return res.status(409).json({ message: "Username already taken." });
    }
    const newUser = await dao.createUser(req.body);
    req.session["currentUser"] = newUser;
    return res.json(newUser);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Unable to sign up. Try again later." });
  }
};


  const signin = async (req, res) => {
    const { username, password } = req.body;
    currentUser = await dao.findUserByCredentials(username, password);
    res.json(currentUser);

   };
   

const profile = async (req, res) => {
    res.json(currentUser);
};
const signout = (req, res) => {
    req.session.destroy();
    currentUser = null;
    res.sendStatus(200);
  };

const findAllUsers = async (req, res) => {
    const { role } = req.query;
    const { name } = req.query;
    if (role) {
      const users = await dao.findUsersByRole(role);
      res.json(users);
      return;
    }
    if (name) {
      const users = await dao.findUsersByPartialName(name);
      res.json(users);
      return;
    }
    const users = await dao.findAllUsers();
    res.json(users);
};

  const findUserById = async (req, res) => {
    const user = await dao.findUserById(req.params.userId);
    res.json(user);
  };

  const deleteUser = async (req, res) => {
      const status = await dao.deleteUser(req.params.userId);
      res.json(status);
  };

  const updateUser = async (req, res) => {
      const { userId } = req.params;
      const updates = req.body;

      // Update DB & fetch updated user
      await dao.updateUser(userId, updates);
      const updatedUser = await dao.findUserById(userId);

      // Update session if this is the logged-in user
      if (req.session.currentUser && req.session.currentUser._id === userId) {
        req.session.currentUser = updatedUser;
      }

      res.json(updatedUser);
  }; 

  const createUser = async (req, res) => {
    const user = await dao.createUser(req.body);
    res.json(user);
  };
  
  const getAllUsers = async ( req,res)=>{
    const users = await dao.getAllUsers();
    res.json(users);
  }
  
  app.delete("/api/users/:userId", deleteUser);

  app.get("/api/users/:userId", findUserById);
  app.get("/api/users", findAllUsers);

  app.post("/api/users", createUser);
  app.get("/api/users", getAllUsers);
  app.get("/api/users/:userId", findUserById);
  app.put("/api/users/:userId", updateUser);
  app.delete("/api/users/:userId", deleteUser);
  app.post("/api/users/signup", signup);
  app.post("/api/users/signin", signin);
  app.post("/api/users/signout", signout);
  app.post("/api/users/profile", profile);
}






