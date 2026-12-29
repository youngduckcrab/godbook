---
title: 끝점, 꺾인 점, 제약
summary: 끝점이 자유롭거나 곡선 위를 움직이는 문제, 최소가 꺾이는 문제, 적분 제약이 있는 문제에서 최소가 더 만족해야 하는 조건을 찾는다. 디도 문제와 첫째 고윳값의 문제를 끝까지 푼다.
concepts:
  - natural-boundary-condition
  - transversality-condition
  - erdmann-corner-conditions
  - lagrange-multiplier-rule
  - dido-problem
  - first-eigenvalue-by-constrained-minimum
  - endpoint-and-constraint-examples
---

지금까지는 양 끝점을 고정하고 다른 조건은 두지 않았습니다. 이 단원은 문제의 틀을 세 방향으로 바꿉니다. 끝점을 풀어 주고, 최소가 꺾이는 것을 들여다보고, 견주는 함수에 제약을 더합니다. 바뀐 틀마다 오일러–라그랑주 방정식에 조건이 하나씩 붙습니다.

끝의 높이를 정하지 않으면 최소가 끝점에서 스스로 조건을 만족합니다. [[natural-boundary-condition|자유 끝점의 조건]]이 그것입니다. 끝점이 곡선 위를 움직여도 되면 적분하는 구간까지 바뀝니다. [[transversality-condition|횡단 조건]]은 그때 값이 변하는 비율을 셈합니다. 길이의 문제에서는 그래프가 그 곡선과 직교한다는 뜻이 됩니다.

최소가 꺾이면 꺾인 점의 양쪽에서 두 양이 같아야 합니다. [[erdmann-corner-conditions|바이어슈트라스–에르트만 꺾인 점 조건]]에서 눈여겨볼 것은 두 조건의 가정이 다르다는 점입니다. 하나는 약한 극소에서 나오고, 다른 하나는 강한 극소라야 나옵니다. 라그랑지언의 기울기에 대한 이계 편도함수가 늘 양수이면 약한 극소가 꺾이지 않는다는 것도 이 항목에 있습니다.

적분 하나의 값을 정해 둔 문제에는 [[lagrange-multiplier-rule|승수 정리]]를 씁니다. 두 라그랑지언을 승수로 묶으면 제약이 없는 문제처럼 다룰 수 있습니다. [[dido-problem|디도 문제]]에서는 길이가 정해진 그래프 아래의 넓이를 가장 크게 해 원호를 얻습니다. [[first-eigenvalue-by-constrained-minimum|제약이 있는 최소로 본 첫째 고윳값]]에서는 승수가 스투름–리우빌 문제의 고윳값으로 나타납니다.

마지막 [[endpoint-and-constraint-examples|끝점과 제약이 있는 변분 문제의 예]]는 네 문제를 끝까지 셈합니다. 조건은 후보를 찾아 줄 뿐이므로, 후보가 정말 최소인지 확인하는 방법을 함께 보십시오.
