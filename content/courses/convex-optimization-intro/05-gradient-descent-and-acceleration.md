---
title: 경사하강법과 가속
summary: 그래디언트의 반대 방향으로 옮기는 일을 되풀이하는 경사하강법이 몇 걸음 만에 최솟값에 얼마나 가까워지는지 증명한다. 볼록일 때, 강볼록일 때, 볼록이 아니어도 그래디언트가 값의 차를 누를 때를 차례로 다룬다. 이어 그래디언트만 보고 움직이는 방법이 넘을 수 없는 한계를 보이고, 앞의 옮김을 더하는 가속으로 그 한계의 상수배까지 다가간다.
concepts:
  - gradient-descent
  - gradient-descent-for-convex-functions
  - gradient-descent-for-strongly-convex-functions
  - polyak-lojasiewicz-inequality
  - lower-bound-for-smooth-convex-minimization
  - nesterov-accelerated-gradient-method
  - accelerated-method-for-strongly-convex-functions
---

1단원에서 그래디언트가 립시츠이면 한 걸음에 값이 얼마나 줄어드는지 알 수 있다는 것을 보았습니다. 이 단원에서는 그 걸음을 되풀이합니다. [[gradient-descent|경사하강법]]은 지금 있는 점에서 그래디언트의 반대쪽으로 정해진 비율만큼 옮기는 방법입니다. 볼록을 가정하지 않아도, 함수가 아래로 유계이고 걸음이 $2/L$보다 짧으면 그래디언트는 $0$에 가까워집니다. 그러나 그런 점이 최소점이라는 보장은 아직 없습니다.

볼록이면 보장이 생깁니다. [[gradient-descent-for-convex-functions|볼록함수의 경사하강법]]은 $N$걸음 뒤에 남은 값의 차가 $1/N$에 비례하는 양 이하라고 말합니다. 증명의 재료는 한 걸음을 재는 부등식 하나입니다. 걸음 뒤의 값이 아직 크다면 최소점까지의 거리가 그만큼 줄었다는 부등식이고, 최소점 대신 아무 점을 넣어도 성립합니다.

함수가 아래에서도 휘어 있으면 훨씬 빠릅니다. [[gradient-descent-for-strongly-convex-functions|강볼록함수의 경사하강법]]에서는 한 걸음이 두 점 사이의 거리를 정해진 비율 이하로 줄입니다. 가장 좋은 걸음과 그때의 비율은 $\mu$와 $L$로 정해지고, 필요한 걸음의 수는 $L/\mu$에 비례하는 수이면 충분합니다. 이 빠르기에 볼록이 꼭 필요한지도 묻습니다. [[polyak-lojasiewicz-inequality|폴랴크–워야시에비치 부등식]]은 바닥보다 높은 곳일수록 땅이 가파르다는 조건입니다. 볼록이 아니어도 이 조건만 있으면 값이 등비수열로 줄고, 해가 여럿인 최소제곱 문제가 이 조건을 만족합니다.

여기까지는 방법 하나가 얼마나 빠른지를 물었습니다. [[lower-bound-for-smooth-convex-minimization|일차 방법의 하한]]은 질문을 뒤집습니다. 지금까지 본 그래디언트의 일차결합으로만 움직인다면, 아무리 영리하게 계수를 정해도 어디까지밖에 갈 수 없습니까? 차원이 충분히 크면 $N$걸음 뒤에 $1/N^2$에 비례하는 차가 남는 볼록함수가 있습니다. 경사하강법이 보장하는 것은 $1/N$이므로 둘 사이에 틈이 있습니다.

그 틈을 메우는 것이 가속입니다. [[nesterov-accelerated-gradient-method|네스테로프의 가속]]은 바로 앞의 옮김을 조금 더한 자리에서 그래디언트를 재고, 값의 차를 $1/N^2$에 비례하는 양 이하로 줄입니다. 증명에 쓰는 것은 경사하강법에서 쓴 한 걸음의 부등식 그대로입니다. 대신 값이 걸음마다 줄어들지는 않습니다. $\mu$를 알면 더하는 비율을 하나로 정해 둘 수 있고, 이때 [[accelerated-method-for-strongly-convex-functions|강볼록함수의 가속]]에서는 충분한 걸음의 수가 $L/\mu$ 대신 그 제곱근에 로그를 곱한 꼴이 됩니다.
