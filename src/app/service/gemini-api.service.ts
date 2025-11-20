import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import { Router } from '@angular/router';


@Injectable({
  providedIn: 'root'
})
export class GeminiApiService {


  constructor(private http:HttpClient) { }
  load(param:any)
  {
    const model='models/gemini-2.5-pro';
    const key="Your gemini api key";
    const body = {
    contents: [
      {
        parts: [
          { 
            text: `Return a JSON like: { "title":[ {"Name":string,"text":string[]}]} ${param.purpose} ${param.tone} ${param.emailType} ${param.details}` 
          }
        ]
      }
    ],
    generationConfig: {
      responseMimeType: 'application/json'
    }
  };
  return this.http.post(`https://generativelanguage.googleapis.com/v1beta/${model}:generateContent?key=${key}`,body);
  }
}
