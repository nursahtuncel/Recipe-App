import { readData ,isvalid ,writeData} from "../utils/helper.js";
 let data = await readData();
 
const getAllRecipes = async (req, res) => {
  try {
   
    let recipes = [...data];

    const order = req.query.order;
    if (order === "asc") {
      recipes.sort((a, b) => a.time - b.time);
    } else if (order === "desc") {
      recipes.sort((a, b) => b.time - a.time);
    }
    const searchTerm = req.query.search;
    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase().trim();
      recipes = data.filter((recipe) =>
        recipe.name.toLowerCase().includes(lowerSearch),
      );
    }

    res.json({
      message: "Bütün tarifler listelendi",
      results: recipes.length,
      data: recipes,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Veri okunamadı", error: err.message });
  }
};
const getOneRecipe = (req, res) => {
  const foundId = data.find((item) => item.id === req.params.id);

  if (!foundId) {
    return res.status(404).json({ message: "Tarif bulunamadı" });
  }
  
  res.json({ message: "Tarif bulundu", data: foundId });
}; 
const createRecipe = (req, res) => {

  console.log(req.body);

  const isValidBody = isvalid(req.body);

  if (!isValidBody) {
    return res.status(400).json({ message: "Gerekli alanlar eksik" });
  }

  const newRecipe = {
    ...req.body,
    id: crypto.randomUUID(),
    image: `https://picsum.photos/seed/${crypto.randomUUID()}/200/300`
  };

  data.push(newRecipe);
  writeData(data);
  res.status(201).json({
    message: "Tarif oluşturuldu",
    data: newRecipe
  });
};
const updateRecipe = (req, res) => {
  // parametre olarak gelen id'ye sahip tarifi bul
  const found = data.find((i) => i.id === req.params.id);

  // tarif bulunamadıysa hata fırlat
  if (!found) {
    return res.status(404).json({ message: "Güncellemek istediğiniz tarif bulunamadı" });
  }


  // body bölümünde gelen verilerde eksik varsa hata fırlat
  if (!isvalid(req.body)) {
    return res.status(400).json({ message: "Tarif verini eksik gönderdiniz" });
  }

  // güncellenicek elemanın sırasını bul
  const index = data.findIndex((i) => i.id === req.params.id);

  // diziyi güncelle
  data.splice(index, 1, { ...found, ...req.body });

  // json dosyasını güncelle
  writeData(data);

  // client'a cevap gönder
  res.json({ message: "Tarif güncellendi", data: { ...found, ...req.body } });
};

const deleteRecipe = (req, res) => {
  // parametre olarak gelen id'li elemanı dizide ara
  const found = data.find((i) => i.id === req.params.id);

  // tarif bulunamadıysa hata fırlat
  if (!found) return res.status(404).json({ message: "Silmek istediğiniz tarif bulunamadı" });

  // dizideki elemanın sırasın bul
  const index = data.findIndex((i) => i.id === req.params.id);

  // diziden tarifi kaldır
  data.splice(index, 1);

  // json dosyasını güncelle
  writeData(data);

  // client'a cevap gönder
  res.json({ message: "Tarif kaldırıldı" });
};
export {
  getAllRecipes,
  getOneRecipe,
  updateRecipe,
  createRecipe,
  deleteRecipe,
};
