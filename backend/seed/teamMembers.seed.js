// Loads the rosters in teamMembers.data.js (one per academic year) into MongoDB and uploads photos to Cloudinary.
//   yarn seed                    adds every year that has no members yet; years already there are left as they are
//   yarn seed --reset "AY25/26"  replaces that year's members with its roster (wipes changes made to it through the API)
// A person's photo is uploaded once: anyone who already has a photo in the database (from any year) keeps using it,
// so the same person in several years shares one image. To change a photo later, upload it through the API.

const fs = require('fs');
const path = require('path');
require('dotenv').config({ quiet: true, path: path.join(__dirname, '../.env') });

const mongoose = require('mongoose');
const connectDB = require('../config/database.config');
const TeamMember = require('../models/teamMember.model');
const { deletePhotoIfUnused } = require('../services/teamMember.service');
const { uploadToCloudinary, deleteFromCloudinary } = require('../helper/upload.helper');
const { people, rosters } = require('./teamMembers.data');

const PHOTO_DIR = path.join(__dirname, '../../Photo');
const PHOTO_FOLDER = 'robo-eee/team';

// Catch typos before anything is written: every listed name needs an entry in `people`, every photo a file
const checkData = () => {
  const problems = [];
  for (const [year, departments] of Object.entries(rosters)) {
    for (const [department, rows] of Object.entries(departments)) {
      for (const [name] of rows) if (!people[name]) problems.push(`${year} ${department}: "${name}" is not in people`);
    }
  }
  if (fs.existsSync(PHOTO_DIR)) {
    for (const [name, { photo }] of Object.entries(people)) {
      if (photo && !fs.existsSync(path.join(PHOTO_DIR, photo))) problems.push(`${name}: photo not found: ${photo}`);
    }
  }
  if (problems.length > 0) throw new Error(`Fix teamMembers.data.js first:\n  ${problems.join('\n  ')}`);
};

// Which years to write: `--reset <year>` replaces that one, otherwise every year not in the database yet
const pickYears = async () => {
  const resetAt = process.argv.indexOf('--reset');
  if (resetAt !== -1) {
    const year = process.argv[resetAt + 1];
    if (!rosters[year]) throw new Error(`Usage: yarn seed --reset "<year>", one of: ${Object.keys(rosters).join(', ')}`);
    return [year];
  }
  const years = [];
  for (const year of Object.keys(rosters)) {
    const count = await TeamMember.countDocuments({ year });
    if (count > 0) console.log(`${year} already has ${count} members, skipped (yarn seed --reset "${year}" replaces them)`);
    else years.push(year);
  }
  return years;
};

// A photo for everyone in these years who has one: the one already in the database if there is one, otherwise the
// file uploaded now. `uploaded` lists the new uploads, to undo them if saving fails.
const collectPhotos = async (names) => {
  const photos = {};
  const uploaded = [];
  for (const name of names) {
    const existing = await TeamMember.findOne({ name, photo: { $nin: [null, ''] } }).sort({ createdAt: -1 });
    if (existing) {
      photos[name] = { photo: existing.photo, photoPublicId: existing.photoPublicId };
      continue;
    }
    const file = people[name].photo;
    if (!file) continue;
    const filePath = path.join(PHOTO_DIR, file);
    if (!fs.existsSync(filePath)) throw new Error(`${name}: photo not found in Photo/: ${file}`);
    const result = await uploadToCloudinary(fs.readFileSync(filePath), PHOTO_FOLDER);
    photos[name] = { photo: result.secure_url, photoPublicId: result.public_id };
    uploaded.push(result.public_id);
    console.log(`  uploaded ${file}`);
  }
  return { photos, uploaded };
};

const seedYear = async (year) => {
  const departments = rosters[year];
  const names = [...new Set(Object.values(departments).flatMap((rows) => rows.map(([name]) => name)))];
  console.log(`${year}: preparing photos...`);
  const { photos, uploaded } = await collectPhotos(names);

  const docs = Object.entries(departments).flatMap(([department, rows]) =>
    rows.map(([name, role]) => {
      const { github, linkedin, website, researchGroup } = people[name];
      return { year, department, name, role, github: github && `https://github.com/${github}`, linkedin, website, researchGroup, ...photos[name] };
    }),
  );

  // Swap the old members for the new ones in one go, so the live Team page is only empty for a moment; old photos
  // are deleted afterwards, and only if nobody uses them any more
  const old = await TeamMember.find({ year });
  await TeamMember.deleteMany({ year });
  try {
    // Inserted in array order, which is the order the cards appear in
    await TeamMember.insertMany(docs);
  } catch (error) {
    for (const publicId of uploaded) await deleteFromCloudinary(publicId);
    throw error;
  }
  for (const publicId of new Set(old.map((member) => member.photoPublicId))) await deletePhotoIfUnused(publicId);

  const withoutPhoto = names.filter((name) => !photos[name]);
  if (old.length > 0) console.log(`  deleted ${old.length} existing members`);
  console.log(`  added ${docs.length} documents for ${names.length} people; no photo (default avatar): ${withoutPhoto.join(', ') || 'none'}`);
};

const seed = async () => {
  checkData();
  await connectDB();
  const years = await pickYears();
  for (const year of years) await seedYear(year);
  if (years.length === 0) console.log('Nothing to add.');

  if (fs.existsSync(PHOTO_DIR)) {
    const usedFiles = new Set(Object.values(people).map((person) => person.photo));
    const unusedFiles = fs.readdirSync(PHOTO_DIR).filter((file) => !usedFiles.has(file));
    if (unusedFiles.length > 0) console.log(`Photos in the folder that belong to nobody in the rosters: ${unusedFiles.join(', ')}`);
  }
};

seed()
  .catch((error) => {
    console.error(error.message ?? error);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
