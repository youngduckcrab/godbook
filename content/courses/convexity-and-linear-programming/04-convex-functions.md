---
title: 볼록함수
summary: 볼록함수의 정의와 기울기 부등식, 도함수와 헤세 행렬로 하는 판정, 최솟값, 옌센 부등식과 거기서 나오는 산술–기하 평균 부등식과 횔더 부등식, 기댓값의 옌센 부등식.
concepts:
  - convex-function
  - slope-inequalities-for-convex-functions
  - convexity-by-derivatives
  - convexity-by-hessian
  - minimum-of-a-convex-function
  - jensen-inequality
  - weighted-am-gm-inequality
  - jensen-inequality-for-expectation
  - convex-function-examples
---

이 단원은 집합에서 함수로 눈을 돌립니다. 그래프 위의 두 점을 이은 선분이 그래프보다 아래로 내려가지 않는 함수가 [[convex-function|볼록함수]]입니다. 함숫값은 언제나 실수이고, 정의역은 볼록집합입니다. 앞의 세 단원에서 증명한 정리는 쓰지 않으므로, 볼록집합의 정의만 알면 이 단원을 읽을 수 있습니다.

먼저 볼록인지 알아보는 방법을 갖춥니다. 한 변수에서는 [[slope-inequalities-for-convex-functions|기울기 부등식]]이 바탕이고, 여기서 끝점이 아닌 점마다 받침 직선이 있고 함수가 연속이라는 것이 나옵니다. 미분할 수 있으면 [[convexity-by-derivatives|도함수가 단조증가인지]] 보면 되고, 여러 변수에서는 선분 위로 옮겨 [[convexity-by-hessian|헤세 행렬이 양의 준정부호인지]] 봅니다. 이때 어느 판정이 "정확히 그럴 때"이고 어느 판정이 한 방향뿐인지, 정의역이 열린집합이라는 가정을 어디에서 쓰는지 눈여겨보세요. 이렇게 볼록임을 알고 나면 [[minimum-of-a-convex-function|최솟값을 찾는 일]]이 쉬워집니다. 볼록함수에서는 극소이면 최소이기 때문입니다.

나머지 절반은 부등식입니다. 볼록의 정의를 점 $k$개로 늘린 것이 [[jensen-inequality|옌센 부등식]]이고, 지수함수에 이것을 쓰면 [[weighted-am-gm-inequality|산술–기하 평균 부등식과 횔더 부등식]]이 나옵니다. 가중치를 확률로 바꾸면 [[jensen-inequality-for-expectation|기댓값의 옌센 부등식]]인데, 결과가 무한히 많을 수 있어 귀납법 대신 받침 직선으로 증명합니다. 마지막 [[convex-function-examples|볼록함수의 예]]는 앞의 도구를 하나씩 써 보는 자리입니다. 최소제곱 문제가 볼록함수의 최솟값 문제라는 것도 여기서 확인합니다.
