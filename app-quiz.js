angular.module('skinQuizApp', [])
  .controller('SkinQuizController', ['$http', function ($http) {
    const vm = this;

    vm.questions = [];
    vm.answers = [];
    vm.currentQuestionIndex = 0;
    vm.quizCompleted = false;

    // Load quiz questions from backend API
    $http.get('http://localhost:3000/quiz/questions')
      .then(response => {
        vm.questions = response.data;
      })
      .catch(err => {
        console.error('Error loading questions:', err);
      });

    // Called when user selects an answer option
    vm.nextQuestion = function () {
      if (vm.answers[vm.currentQuestionIndex]) {
        if (vm.currentQuestionIndex < vm.questions.length - 1) {
          vm.currentQuestionIndex++;
        } else {
          // Reached end of quiz
          vm.quizCompleted = true;
          vm.submitAnswers();
        }
      }
    };

    // Check if quiz is complete
    vm.isComplete = function () {
      return vm.quizCompleted;
    };

    // Submit answers to backend
    vm.submitAnswers = function () {
      const payload = {
        userId: 'anonymous', // or any user id you want to track
        answers: vm.answers
      };

      $http.post('http://localhost:3000/quiz/answers', payload)
        .then(response => {
          console.log('Answers saved:', response.data);
        })
        .catch(err => {
          console.error('Error saving answers:', err);
        });
    };
  }]);
