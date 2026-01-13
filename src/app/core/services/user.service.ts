import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { map, Observable } from "rxjs";
import { User } from "../models/user.model";
import { environment } from "../../../environments/environment.development";

@Injectable({
    providedIn: 'root'
})
export class UserService {
    private http: HttpClient = inject(HttpClient);
    private basUrl: string = environment.apiUrl;

    getUsers(): Observable<User[]> {
        return this.http.get<{users: User[]}>(`${this.basUrl}/users?limit=200`).pipe(
            map(data => data.users)
        );
    } 
}