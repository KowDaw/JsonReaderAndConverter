import * as fs from "fs";
import { ConvertedBreed } from "./types";

// App

runApp();

// Functions

function runApp(): void {
    const data: string = readDataFromJsonFile("../json/data.json");
    const convertedBreeds: ConvertedBreed[] = convertBreeds(data);
    console.log(convertedBreeds);
}

function readDataFromJsonFile(filePath: string): string {
    try {
        return JSON.parse(fs.readFileSync(filePath, "utf8"));
    } catch (error) {
        throw new Error("Catch error in read data function!" + error);
    }
}

function convertBreeds(wholeBreedObject: any): ConvertedBreed[] {
    const results: ConvertedBreed[] = [];
    const breeds: any = wholeBreedObject["breeds"];
    let counterForId: number = 1;

    for (let mainBreed in breeds) {
        if (breeds[mainBreed].length !== 0) {
            for (let subBreed of breeds[mainBreed]) {
                results.push(createConvertedBreedObject(counterForId, `${subBreed} ${mainBreed}`, breeds[mainBreed].length))
                counterForId++;
            }
        } else {
            results.push(createConvertedBreedObject(counterForId, mainBreed, breeds[mainBreed].length));
            counterForId++;
        }
    }

    return results;
}

function createConvertedBreedObject(idCounter: number, breedName: string, subBreedsLength: number): ConvertedBreed {
    return {
        id: idCounter,
        name: breedName,
        sub: subBreedsLength !== 0
    }
}
