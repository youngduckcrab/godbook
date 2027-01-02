---
title: 조건부 기댓값
summary: 사건을 유한 개씩 물어 얻는 평균을 모아 측도의 밀도를 만들고, 라돈–니코딤 정리와 σ-대수에 대한 조건부 기댓값을 얻는다. 조건부 기댓값의 판을 적분의 등식으로 정하고 꺼내기와 탑 성질, 극한과의 교환, 옌센 부등식을 증명한 뒤 확률변수의 함수로 읽는다.
concepts:
  - density-on-a-finite-subalgebra
  - density-of-a-dominated-measure
  - energy-criterion-for-a-density
  - radon-nikodym-theorem
  - conditional-expectation-given-a-sigma-algebra
  - properties-of-conditional-expectation
  - conditional-convergence-theorems
  - conditional-jensen-inequality
  - conditional-expectation-given-a-random-variable
---

이산 확률에서는 $P(Y = v) > 0$인 $v$마다 나누기를 해서 조건부 기댓값을 얻었습니다. 조건이 되는 사건의 확률이 모두 $0$이면 나눌 수가 없습니다. 그래도 사건을 유한 개만 물으면 나누기가 됩니다. [[density-on-a-finite-subalgebra|유한 부분집합족에 대한 밀도와 에너지]]에서는 유한 개의 물음으로 나뉜 칸마다 평균을 내고, 물음을 더할 때 평균이 바뀐 만큼을 에너지라는 수 하나로 잽니다. 에너지는 커지기만 하고 위로 막혀 있습니다. 그래서 물음의 열이 주어지면 평균들은 한 함수로 모이고, 그 극한이 [[density-of-a-dominated-measure|열로 생성된 σ-대수 위의 밀도]]입니다.

σ-대수가 열로 생성되지 않을 때에는 [[energy-criterion-for-a-density|밀도가 있을 조건과 에너지의 상한]]을 따집니다. 에너지의 상한에 다가가는 유한열들의 열이 있으면 되고, σ-대수를 정렬할 수 있으면 그런 열을 식으로 정할 수 있습니다. 이 밀도에서 [[radon-nikodym-theorem|라돈–니코딤 정리와 르베그 분해]]가 나옵니다. 한 측도는 다른 측도에 대한 밀도로 적히는 부분과 측도가 $0$인 집합에 놓인 부분으로 나뉩니다.

이제 [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]을 정합니다. 나누기 대신 등식으로 정하고, 그 등식을 만족하는 함수 하나하나를 판이라 부릅니다. 판은 확률이 $0$인 사건을 빼면 하나뿐이고, 판이 있다는 것은 앞의 밀도에서 나옵니다. [[properties-of-conditional-expectation|조건부 기댓값의 성질]]은 주어진 판에서 새 판을 얻는 규칙입니다. 아는 것은 밖으로 꺼내고, 두 번 어림하면 적게 아는 쪽이 남습니다. [[conditional-convergence-theorems|조건부 수렴 정리]]는 확률변수열의 극한이 판의 열의 극한으로 옮겨지는 조건을 줍니다.

마지막 두 항목은 조건부 기댓값을 어림으로 읽습니다. [[conditional-jensen-inequality|조건부 옌센 부등식]]에서 판의 $L^p$ 반노름이 커지지 않는다는 것을 얻고, 제곱 오차가 가장 작은 어림이 바로 판이라는 것을 증명합니다. [[conditional-expectation-given-a-random-variable|확률변수에 대한 조건부 기댓값]]에서는 확률변수의 값을 보고 읽는 표, 곧 보렐 함수 하나로 판을 적습니다.
