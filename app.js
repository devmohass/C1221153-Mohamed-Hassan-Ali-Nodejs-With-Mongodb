const {MongoClient} = require('mongodb');
const client = new MongoClient('mongodb://localhost:27017');
// client.connect()
//   .then(() => {
//     console.log('Connected to MongoDB');
//   })
//   .catch(err => {
//     console.error('Failed to connect to MongoDB', err);
//   })
//   .finally(() => {
//     client.close();
//   });
async function run() {
  try {
    await client.connect();
    console.log('Connected to MongoDB');

    const db = client.db('university');
    const Students = db.collection('Students');

    // ---------InsertOne into Students collection----------✅
    const result = await Students.insertOne({ 
      name: 'koshen', 
      age: 23, 
      Department: 'Networking' });
      console.log('Inserted document with _id:',
      result.insertedId);


       // ---------- INSERT MANY ----------✅
    const insertManyResult = await Students.insertMany([
      { name: 'Said', age: 30, Department: 'IT' },
      { name: 'Fatima', age: 19, Department: 'Networking' },
      { name: 'Ahmed', age: 22, Department: 'Software Engineering' }
    ]);
    console.log('Inserted many StudentsIDs:', insertManyResult.insertedIds);
  


    // ---------- UPDATE ONE ----------✅
    const updateOneResult = await Students.updateOne(
      { name: 'moha' }, // filter
      { $set: { department: "Multimedia" } } // update
    );
    console.log('Updated one document:', updateOneResult.modifiedCount);


    // // ---------- UPDATE MANY ----------✅
    const updateManyResult = await Students.updateMany(
      { Department: 'Networking' },
      { $set: { Department: 'Network Engineering' } }
    );
    console.log('Updated many documents:', updateManyResult.modifiedCount);


    // // ---------- DELETE ONE ----------✅
    const deleteOneResult = await Students.deleteOne({ name: 'Said' });
    console.log('Deleted one document:', deleteOneResult.deletedCount);

    

    // // // ---------- DELETE MANY ----------✅
        const result2 = await Students.deleteMany({ 
        Department: 'Network Engineering' },);
        console.log(result2.deletedCount, 'documents deleted.');


    // // ---------- FIND ALL STUDENTS ----------✅
    const allStudents = await Students.find().toArray();
    console.log('All Students:', allStudents);


    // // ---------- FIND WITH FILTER ----------✅
    const filteredStudents = await Students.find({ age: { $lt: 22 } }).toArray();
    console.log('Students age < 22:', filteredStudents);


    // ---------- FIND WITH PROJECTION (only name and Department) ----------✅
    const projectedStudents = await Students.find({}, { projection: { name: 1, Department: 1, _id: 0 } }).toArray();
    console.log('Projected Students (name & departments):', projectedStudents);


  } catch (err) {
    console.error('Failed to connect to MongoDB', err);
  } finally {
    await client.close();
  }
}
run();