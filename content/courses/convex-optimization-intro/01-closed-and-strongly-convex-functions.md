---
title: 볼록함수를 더 들여다보기
summary: 볼록함수의 그래프 위쪽을 모은 에피그래프가 닫힌집합이라는 조건을 정하고, 볼록함수가 정의역의 내부에서 연속이라는 것과 변수의 일부를 없애도 볼록이라는 것을 보인다. 이어 볼록집합 위에서 최솟값을 갖는 점을 그래디언트와 법선 뿔로 판정하고, 최소점이 있을 조건을 찾은 뒤, 아래에서 휘어 있는 강볼록 함수와 위에서 휘어짐이 막힌 그래디언트가 립시츠인 함수를 다룬다.
concepts:
  - epigraph-and-closed-convex-function
  - convex-functions-are-locally-lipschitz
  - partial-minimization-and-perspective
  - first-order-optimality-and-normal-cone
  - minimizers-of-closed-convex-functions
  - strongly-convex-function
  - functions-with-lipschitz-gradient
---

볼록집합과 선형계획법 강의에서는 집합과 일차함수가 주인공이었습니다. 이 강의에서는 볼록함수가 주인공입니다. 함수를 집합으로 바꾸는 다리가 [[epigraph-and-closed-convex-function|에피그래프]]입니다. 그래프와 그 위쪽을 모두 모은 집합이 볼록이면 함수가 볼록이고, 그 집합이 닫혀 있으면 정의역의 가장자리에서 값이 갑자기 튀는 일이 없습니다. 이 두 성질을 모두 갖춘 닫힌 볼록함수가 강의 내내 쓰는 재료입니다.

볼록이라는 성질은 생각보다 많은 것을 줍니다. [[convex-functions-are-locally-lipschitz|볼록함수는 내부에서 국소 립시츠]]이므로 연속을 따로 가정할 일이 줄어듭니다. 이상한 일은 가장자리에서만 생깁니다. 또 [[partial-minimization-and-perspective|부분 최소화]]로 변수 몇 개를 없애도 볼록이 지켜집니다. 문제를 다른 문제로 바꿀 때마다 쓰게 될 사실입니다.

그다음은 가장 작은 값입니다. 울타리가 없으면 그래디언트가 영벡터인 점을 찾으면 됩니다. 울타리가 있으면 [[first-order-optimality-and-normal-cone|법선 뿔]]이 필요합니다. 내려가고 싶은 방향이 울타리를 똑바로 미는 방향이면 그 자리가 가장 낮습니다. 다만 이 판정은 최소점이 있을 때 그것을 알아보는 방법이고, 최소점이 있다는 것은 따로 보여야 합니다. [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]]은 값이 어떤 수 이하인 점의 집합이 하나라도 공집합이 아니고 유계이면 충분하다고 말합니다.

끝의 두 항목은 함수가 얼마나 휘어 있는지를 수로 적습니다. [[strongly-convex-function|강볼록 함수]]는 어디서나 적어도 $\mu$만큼 휘어 있어서 최소점이 하나로 정해지고, [[functions-with-lipschitz-gradient|그래디언트가 립시츠인 함수]]는 $L$보다 더 휘지 않아서 기울기만 보고 걸어도 값이 얼마나 줄지 알 수 있습니다. 그릇이 너무 납작하지도 너무 뾰족하지도 않다는 이 두 조건이, 기울기를 따라 내려가는 방법이 얼마나 빠른지를 정하는 두 수입니다.
