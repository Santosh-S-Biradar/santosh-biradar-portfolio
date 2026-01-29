import { Component, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements AfterViewInit {

  ngAfterViewInit() {
    this.initCarousel();
  }

  private initCarousel() {
    const container = document.getElementById('projectsContainer') as HTMLElement;
    const prevBtn = document.getElementById('prevBtn') as HTMLElement;
    const nextBtn = document.getElementById('nextBtn') as HTMLElement;

    if (!container || !prevBtn || !nextBtn) return;

    let currentIndex = 0;
    const totalProjects = 4; // Total number of projects
    const projectsPerView = 2; // Show 2 projects at a time
    const maxIndex = totalProjects - projectsPerView; // Maximum index (2)

    const updateCarousel = () => {
      const translateX = -currentIndex * (100 / projectsPerView);
      container.style.transform = `translateX(${translateX}%)`;
    };

    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateCarousel();
      }
    });

    nextBtn.addEventListener('click', () => {
      if (currentIndex < maxIndex) {
        currentIndex++;
        updateCarousel();
      }
    });

    // Optional: Add keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' && currentIndex > 0) {
        currentIndex--;
        updateCarousel();
      } else if (e.key === 'ArrowRight' && currentIndex < maxIndex) {
        currentIndex++;
        updateCarousel();
      }
    });
  }
}
