---
title: 가장 가까운 점과 분리 정리
summary: 닫힌 볼록집합에는 주어진 점에 가장 가까운 점이 하나 있다는 것에서 시작해, 볼록집합과 점을 초평면으로 분리한다. 콤팩트 볼록집합과 닫힌 볼록집합의 엄격한 분리, 받침 초평면 정리, 서로소인 두 볼록집합의 분리를 증명하고, 닫힌 볼록집합이 닫힌 반공간들의 교집합이라는 것을 보인다.
concepts:
  - half-space
  - projection-onto-a-closed-convex-set
  - separation-of-a-point-and-a-closed-convex-set
  - strict-separation-theorem
  - supporting-hyperplane-theorem
  - separation-of-disjoint-convex-sets
  - closed-convex-set-is-intersection-of-half-spaces
  - separation-examples
---

앞 단원은 볼록집합을 안에서 보았습니다. 점들을 놓고 그 사이를 채워 볼록 껍질을 만들었습니다. 이 단원은 볼록집합을 밖에서 봅니다. 볼록집합 밖의 점과 볼록집합 사이에 평평한 벽을 세울 수 있는지를 묻고, 그 답으로 볼록집합을 일차부등식들로 나타냅니다.

벽에 해당하는 것이 [[half-space|초평면과 반공간]]입니다. 영벡터가 아닌 $a$와 실수 $\beta$로 $\langle a, x \rangle = \beta$인 점을 모은 것이 초평면이고, 부등식 $\langle a, x \rangle \le \beta$가 그 한쪽입니다. 같은 항목에서 두 집합을 분리한다는 말과 엄격하게 분리한다는 말을 정합니다. 둘은 다른 말이고, 어느 정리가 어느 쪽을 주는지가 이 단원에서 계속 중요합니다.

출발점은 거리입니다. [[projection-onto-a-closed-convex-set|닫힌 볼록집합으로의 사영]]은 닫힌 볼록집합의 점 가운데 주어진 점에 가장 가까운 것이 하나 있고 하나뿐이라고 말하고, 그 점을 내적의 부호로 판정합니다. 부분공간에서는 선형대수의 [[orthogonal-projection|직교사영]]과 같습니다. 이 판정을 다시 적으면 [[separation-of-a-point-and-a-closed-convex-set|점과 닫힌 볼록집합의 분리]]가 되고, 두 집합 사이의 가장 짧은 거리를 주는 두 점에 쓰면 [[strict-separation-theorem|콤팩트 볼록집합과 닫힌 볼록집합의 엄격한 분리]]가 됩니다.

콤팩트라는 가정이 없는 집합에는 [[supporting-hyperplane-theorem|받침 초평면 정리]]를 씁니다. 볼록집합의 내부에 들지 않는 점에서는, 그 점이 집합에 아주 붙어 있어도 집합을 한쪽에 두는 초평면이 그 점을 지납니다. 거리가 $0$일 수 있으므로 가장 가까운 점으로는 방향을 얻을 수 없고, 대신 방향 전체의 집합인 단위구면이 콤팩트라는 것을 씁니다. 이 정리를 두 집합의 점의 차에 쓰면 [[separation-of-disjoint-convex-sets|서로소인 볼록집합의 분리]]가 나옵니다.

[[closed-convex-set-is-intersection-of-half-spaces|닫힌 볼록집합은 반공간의 교집합]]이라는 결과는 안에서 만든 것과 밖에서 깎은 것이 어떻게 맞는지 말해 줍니다. [[separation-examples|분리 정리의 예]]에서는 삼각형, 정사각형, 공에서 분리하는 벡터와 받침 초평면을 직접 구합니다.
