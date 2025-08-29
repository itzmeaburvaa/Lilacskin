angular.module('expertApp', ['ngAnimate'])

  .factory('ExpertService', function ($http) {
    return {
      getExperts: function () {
        return $http.get("http://localhost:3000/experts")
          .then(function (response) {
            return response.data;
          });
      }
    };
  })

  .filter('capitalizeName', function () {
    return function (input) {
      if (!input) return '';
      return input.replace(/\b\w/g, function (l) { return l.toUpperCase(); });
    };
  })

  .directive('expertCard', function () {
    return {
      restrict: 'E',
      scope: {
        expert: '=',
        index: '='
      },
      template: `
        <div class="expert-container" ng-class="{'reverse': index % 2 !== 0}">
          <div class="expert-box">
            <div class="profile-pic">
              <img ng-src="{{expert.image}}" alt="Doctor Image">
            </div>
            <div class="expert-info" ng-class="{'align-right': index % 2 !== 0}">
              <h3>{{ expert.name | capitalizeName }}</h3>
              <p>{{ expert.specialty }}</p>
              <p>{{ expert.location }}</p>
            </div>
          </div>
        </div>
      `
    };
  })

  .controller('ExpertController', function ($scope, ExpertService) {
    // Load experts from API
    ExpertService.getExperts().then(function (data) {
      $scope.experts = data;
    });
  });
