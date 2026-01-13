import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CoffeeService } from '../../services/coffee.service';
import { Coffee } from '../../models/coffee.interface';

@Component({
  selector: 'app-coffee-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './coffee-menu.component.html',
  styleUrl: './coffee-menu.component.css'
})
export class CoffeeMenuComponent implements OnInit {
  coffees: Coffee[] = [];
  isLoading = true;
  error: string | null = null;

  constructor(private coffeeService: CoffeeService) {}

  ngOnInit(): void {
    this.loadCoffees();
  }

  loadCoffees(): void {
    this.isLoading = true;
    this.error = null;

    this.coffeeService.getHotCoffees().subscribe({
      next: (data) => {
        // Filter coffee entries based on criteria
        this.coffees = this.filterValidCoffees(data);
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading coffees:', err);
        this.error = 'Failed to load coffee menu. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  /**
   * Filters coffee entries to only include valid espresso-based drinks
   */
  private filterValidCoffees(coffees: Coffee[]): Coffee[] {
    return coffees.filter(coffee => this.isValidCoffee(coffee));
  }

  /**
   * Validates if a coffee entry meets all criteria:
   * 1. Title is meaningful and related to espresso-based coffee drinks
   * 2. Title and description are not blank or random characters
   * 3. Image is related to hot coffee
   */
  private isValidCoffee(coffee: Coffee): boolean {
    // Check if title and description exist and are not blank
    if (!coffee.title || !coffee.description || 
        typeof coffee.title !== 'string' || typeof coffee.description !== 'string' ||
        coffee.title.trim() === '' || coffee.description.trim() === '') {
      return false;
    }

    // Check if title or description contain only random characters (very short or gibberish)
    if (this.isRandomCharacters(coffee.title) || this.isRandomCharacters(coffee.description)) {
      return false;
    }

    // Check if title is related to espresso-based coffee drinks
    if (!this.isEspressoBasedCoffee(coffee.title)) {
      return false;
    }

    // Check if image exists and is valid (ensure it's a string)
    if (!coffee.image || typeof coffee.image !== 'string' || coffee.image.trim() === '') {
      return false;
    }

    // Additional check: image URL should contain coffee-related keywords (optional validation)
    // Since the API is for hot coffee, most images should be valid, but we can do a basic check
    if (!this.isValidCoffeeImage(coffee.image)) {
      return false;
    }

    return true;
  }

  /**
   * Checks if text contains coffee-related keywords (including foreign language equivalents)
   */
  private isEspressoBasedCoffee(title: string): boolean {
    const normalizedTitle = title.toLowerCase().trim();
    
    // Common espresso-based coffee drink keywords (English and foreign languages)
    const coffeeKeywords = [
      // English
      'espresso', 'latte', 'mocha', 'cappuccino', 'americano', 'macchiato', 
      'cortado', 'flat white', 'lungo', 'ristretto', 'doppio', 'affogato',
      'con panna', 'red eye', 'black eye', 'dead eye', 'cafe au lait',
      'cafe creme', 'cafe breve', 'cafe con leche', 'cafe bombon',
      // Italian
      'caffè', 'caffe', 'cappuccino', 'macchiato', 'corretto', 'marocchino',
      'bicerin', 'caffè shakerato', 'caffè d\'orzo',
      // Spanish
      'café', 'cafe', 'cortado', 'café con leche', 'café bombón', 'carajillo',
      // French
      'café', 'café au lait', 'café crème', 'café noisette',
      // Portuguese
      'café', 'café com leite', 'café pingado', 'café carioca',
      // Turkish
      'türk kahvesi', 'turkish coffee',
      // Greek
      'ellinikos kafes', 'greek coffee',
      // Arabic
      'qahwa', 'gahwa', 'ahweh',
      // Other variations
      'coffee', 'coffe', 'cafe', 'café', 'kafe', 'kaffee', 'koffie'
    ];

    // Check if title contains any coffee-related keyword
    return coffeeKeywords.some(keyword => normalizedTitle.includes(keyword));
  }

  /**
   * Checks if text appears to be random characters or gibberish
   */
  private isRandomCharacters(text: string): boolean {
    // Ensure text is a string
    if (typeof text !== 'string') {
      return true; // Non-string values are considered invalid
    }
    
    const trimmed = text.trim();
    
    // Very short text (less than 3 characters) might be random
    if (trimmed.length < 3) {
      return true;
    }

    // Check for patterns that suggest random characters:
    // - Too many special characters
    // - Repeated single characters (e.g., "aaa", "xxx")
    // - Only numbers or special characters
    
    const specialCharCount = (trimmed.match(/[^a-zA-Z0-9\s]/g) || []).length;
    const specialCharRatio = specialCharCount / trimmed.length;
    
    // If more than 30% special characters, likely random
    if (specialCharRatio > 0.3) {
      return true;
    }

    // Check for repeated characters (3+ same characters in a row)
    if (/(.)\1{2,}/.test(trimmed)) {
      return true;
    }

    // Check if it's mostly numbers
    const numberCount = (trimmed.match(/[0-9]/g) || []).length;
    if (numberCount / trimmed.length > 0.5) {
      return true;
    }

    return false;
  }

  /**
   * Validates if the image URL appears to be related to coffee
   * Checks for coffee-related keywords in the URL path
   */
  private isValidCoffeeImage(imageUrl: string): boolean {
    // Ensure imageUrl is a string
    if (typeof imageUrl !== 'string') {
      return false;
    }
    
    const normalizedUrl = imageUrl.toLowerCase();
    
    // Check if URL contains coffee-related keywords
    const coffeeImageKeywords = [
      'coffee', 'cafe', 'café', 'espresso', 'latte', 'mocha', 
      'cappuccino', 'hot', 'drink', 'cup', 'mug', 'beverage'
    ];
    
    // If URL contains coffee-related keywords, it's likely valid
    const hasCoffeeKeyword = coffeeImageKeywords.some(keyword => normalizedUrl.includes(keyword));
    
    // Also check for common image file extensions
    const hasImageExtension = /\.(jpg|jpeg|png|gif|webp|svg)(\?|$)/i.test(imageUrl);
    
    // Accept if it has coffee keywords OR is a valid image URL from the coffee API
    // (API URLs might not always have keywords in the path)
    return hasCoffeeKeyword || (hasImageExtension && imageUrl.includes('sampleapis.com'));
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'https://via.placeholder.com/300x200?text=No+Image';
  }
}

