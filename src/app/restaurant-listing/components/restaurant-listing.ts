import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Restaurant } from '../../shared/models/Restaurant';
import { RestaurantService } from '../service/restaurant-service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'app-restaurant-listing',
  templateUrl: './restaurant-listing.html',
  styleUrls: ['./restaurant-listing.css'],
})
export class RestaurantListing implements OnInit {
  public restaurantList: Restaurant[] = [];

  constructor(private router: Router, private restaurantService: RestaurantService) { }

  ngOnInit() {
    this.getAllRestaurants();
  }

  getAllRestaurants() {
    this.restaurantService.getAllRestaurants().subscribe(
      data => {
        this.restaurantList = data;
      },
      (error) => {
        console.error('Failed to load restaurants', error);
      }
    );
  }

  getRandomNumber(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  getRandomImage(): string {
    const imageCount = 8;
    const randomIndex = this.getRandomNumber(1, imageCount);
    return `${randomIndex}.jpg`;
  }

  onButtonClick(id: number | undefined) {
    if (id == null) {
      return;
    }
    this.router.navigate(['/food-catalogue', id]);
  }
}
