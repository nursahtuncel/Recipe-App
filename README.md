# Recipe Projesi

- Projeden beklentilerimiz kullanıcının tarif verilEri üzerinde crud işlemleri ve ek olarak filtreleme sıralama gibi özellikleri gerçekleştirebilmesi

## Backend Tarafında Tanımlanması Gerekli Endpointler

- `POST`    `/api/recires` > Tarif oluşturma 
- `GET`    `/api/recires` > Tüm tarifleri alma
- `GET`    `/api/recires/:id` > Tarif Detayını Alma
- `PATCH`    `/api/recires/:id` > Tarifi Güncelleme
- `DELETE`    `/api/recires/:id` > Tarifi Kaldırma

# Backend Kütüphaneler

- nodemon
- express
- cors