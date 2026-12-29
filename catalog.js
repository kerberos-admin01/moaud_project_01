const categories=['Tapis de bureau','Supports','Organisation','RGB & Gaming','Éclairage & déco','Technologie']
const products=[
['Sous-main noir en PU',149,'Délimite ton espace de travail et protège la surface de ton bureau.','PU','Noir'],
['Tapis de souris XXL Gaming',179,'Réunis clavier et souris sur un seul tapis pour garder une grande liberté de mouvement.'],
['Tapis en feutre',129,'Apporte une texture douce à ton espace de lecture ou de travail.','Feutre'],
['Support téléphone en bois',79,'Garde ton écran en vue pendant que tu prends des notes.','Bois'],
['Support téléphone réglable',119,'Ajuste l’inclinaison du téléphone pour tes appels vidéo.','Aluminium'],
['Support tablette en bois',139,'Consulte tes documents à côté de ton ordinateur.','Bois'],
['Support pliable pour PC portable',249,'Surélève ton ordinateur et replie le support pour tes déplacements.','Aluminium'],
['Rehausseur d’écran en bois',349,'Surélève ton écran et libère une place pour ton clavier.','Bois'],
['Pot à crayons en bois',69,'Rassemble stylos et crayons à portée de main.','Bois'],
['Organisateur à compartiments',159,'Sépare les petits accessoires de la papeterie.'],
['Vide-poche en bois',99,'Retrouve clés et écouteurs au même endroit.','Bois'],
['Organisateur de tiroir',89,'Range tes fournitures par type dans ton tiroir.'],
['Boîte cache-câbles',119,'Regroupe les câbles sous ton bureau.'],
['Ruban LED RGB',129,'Ajoute un halo coloré derrière ton bureau.'],
['Support casque RGB',199,'Pose ton casque sur un support lumineux après chaque partie.'],
['Barres lumineuses RGB',269,'Encadre ton écran de lumière colorée.'],
['Écran pixel LED',299,'Ajoute une touche de pixel art à ton setup.'],
['Support manette',99,'Garde ta manette à portée de main entre deux sessions.'],
['Horloge numérique en bois',149,'Lis l’heure sans consulter ton téléphone.','Bois'],
['Lampe de bureau minimaliste',229,'Éclaire tes notes et ton espace de lecture.'],
['Lampe pour moniteur',299,'Éclaire ton plan de travail depuis le haut de l’écran.'],
['Mini plante de bureau',59,'Ajoute une touche de verdure à ton bureau.'],
['Hub USB-C',249,'Regroupe tes périphériques sur un seul adaptateur. Vérifie les ports avant achat.'],
['Support de charge sans fil',199,'Garde ton téléphone compatible visible pendant la recharge.'],
['Station de charge multiple',349,'Centralise la recharge de tes appareils compatibles.'],
['Clips magnétiques pour câbles',49,'Maintiens tes câbles de charge au bord du bureau.'],
['Crochet pour casque',89,'Accroche ton casque au bord du bureau pour libérer de la place.']
].map(([name,price,desc,material='',color=''],id)=>({name,price,desc,material,color,id,cat:[3,8,13,18,22,27].findIndex(n=>id<n)}))
const packs=[['Study Pack',[0,3,8,25]],['Gaming Pack',[1,13,14,17]],['Minimal Pack',[2,3,9]],['Office Pro Pack',[6,7,9,19]],['Creator Pack',[6,15,4,12]]]
const styles=['Minimaliste','Bois naturel','Gaming RGB','Étudiant','Créateur','Bureau pro']
const sets=[packs[2][1],[7,3,8,10,18],packs[1][1],packs[0][1],packs[4][1],packs[3][1]]
