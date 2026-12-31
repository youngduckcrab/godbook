---
title: 선형 제어계와 제어가능성
summary: 입력이 든 선형 미분방정식의 궤적을 정하고, 입력을 골라 어떤 상태에서든 어떤 상태로든 갈 수 있는지를 묻는다. 그람 행렬과 칼만의 계수 조건과 하우터스 판정으로 답하고, 가장 적은 에너지로 가는 입력을 구하며, 제어가능하지 않은 계에서 입력이 닿지 않는 부분을 떼어 낸다.
concepts:
  - linear-control-system
  - reachable-set-and-controllability
  - controllability-gramian
  - kalman-rank-condition
  - minimum-energy-control
  - hautus-test
  - controllable-decomposition
  - controllability-examples
---

미분방정식 $x' = Ax$의 해는 처음 상태로 정해집니다. 여기에 우리가 고르는 항 $Bu$를 더한 것이 [[linear-control-system|선형 제어계]]입니다. 첫 항목은 조각마다 연속인 입력마다 궤적이 하나씩 있고, 그것이 행렬 지수와 적분으로 적힌다는 것을 증명합니다. 이 공식이 단원 전체의 바탕입니다. 입력을 여러 가지로 바꿀 때 끝 상태가 어디까지 갈 수 있는지를 묻는 것이 [[reachable-set-and-controllability|도달집합과 제어가능성]]입니다.

도달집합은 함수의 공간을 훑어 얻는 집합이지만 선형계에서는 부분공간이고, 행렬 하나로 알아낼 수 있습니다. [[controllability-gramian|그람 행렬]]은 정해진 시간에 닿을 수 있는 상태를 그 열공간으로 보여 주고, [[kalman-rank-condition|칼만의 계수 조건]]은 적분도 시간도 없이 $B, AB, \dots, A^{n-1}B$의 열만 보면 된다고 말합니다. 두 증명 모두 닿을 수 있는 상태를 직접 찾는 대신 그것들과 직교하는 벡터를 찾습니다. 이 방법은 뒤에서도 되풀이해 쓰이므로 여기서 익혀 두는 것이 좋습니다.

갈 수 있다는 것을 알면 어떻게 가는 것이 좋은지를 물을 수 있습니다. [[minimum-energy-control|최소 에너지 제어]]는 그람 행렬로 가장 힘이 덜 드는 입력을 바로 적습니다. [[hautus-test|하우터스 판정]]은 같은 문제를 고윳값 하나하나로 나누어 봅니다. 제어가능하지 않다면 반드시 입력이 닿지 않는 고유벡터가 있다는 것입니다. 그런 부분을 좌표로 떼어 낸 것이 [[controllable-decomposition|제어가능한 부분의 분해]]이고, 떼어 낸 부분의 고윳값은 어떤 입력으로도 바꿀 수 없습니다.

마지막 항목 [[controllability-examples|제어가능성의 예]]에서는 수레, 대각계, 두 용수철, 수레에 세운 막대에 이 판정들을 써 봅니다. 먼저 스스로 $\mathcal{K}(A, B)$를 적어 계수를 구해 보고, 제어가능하지 않은 계에서는 무엇이 입력과 무관하게 움직이는지를 찾아보기를 권합니다.
