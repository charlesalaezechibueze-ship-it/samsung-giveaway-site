document.addEventListener('DOMContentLoaded', () => {
    // Code to run after the DOM is fully loaded

    // Dashboard Chart
    const progressChartCanvas = document.getElementById('progressChart');
    if (progressChartCanvas) {
        const ctx = progressChartCanvas.getContext('2d');
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
                datasets: [{
                    label: 'Workouts per Month',
                    data: [5, 7, 8, 10, 9, 12, 11],
                    backgroundColor: 'rgba(0, 123, 255, 0.1)',
                    borderColor: 'rgba(0, 123, 255, 1)',
                    borderWidth: 2,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    // Log Workout Form
    const logWorkoutForm = document.getElementById('log-workout-form');
    if (logWorkoutForm) {
        logWorkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const workoutType = document.getElementById('workout-type').value;
            const duration = document.getElementById('duration').value;
            const distance = document.getElementById('distance').value;
            const calories = document.getElementById('calories').value;
            const notes = document.getElementById('notes').value;

            console.log('New Workout Logged:');
            console.log({
                workoutType,
                duration,
                distance,
                calories,
                notes
            });

            // Here you would typically send this data to a server
            alert('Workout logged successfully! (Check the console for the data)');
            logWorkoutForm.reset();
        });
    }
});
