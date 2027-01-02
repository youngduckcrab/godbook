---
title: 분포의 수렴과 특성함수
summary: 분포함수만으로 평균을 정하고, 분포함수의 약한 수렴과 헬리의 선택 정리를 증명한다. 특성함수의 반전 공식과 레비의 연속성 정리를 거쳐 일반 확률공간의 중심극한정리와 린데베르그–펠러 정리에 이르고, 이것으로 독립인 항의 급수가 수렴할 필요충분조건인 세 급수 정리를 완성한다.
concepts:
  - distribution-function-and-stieltjes-mean
  - weak-convergence-of-distribution-functions
  - helly-selection-theorem
  - characteristic-function-of-a-distribution
  - inversion-formula-for-characteristic-functions
  - levy-continuity-theorem
  - central-limit-theorem-on-a-probability-space
  - lindeberg-feller-theorem
  - three-series-theorem
---

확률변수의 열에서 값이 아니라 분포만 견주면 어떤 수렴을 말할 수 있을까요? 확률변수들이 서로 다른 확률공간 위에 있어도 분포함수는 모두 실함수이므로 견줄 수 있습니다. 이 단원은 그 수렴을 세우고, 독립인 작은 항들의 합이 표준정규에 가까워진다는 정리를 일반 확률공간에서 증명합니다.

먼저 [[distribution-function-and-stieltjes-mean|분포함수에 대한 평균]]을 확률변수도 측도도 쓰지 않고 정합니다. 유계 연속함수의 값에 분포함수의 증분을 곱해 더한 것의 극한입니다. 주어진 분포함수를 갖는 확률변수가 있는지 묻지 않아도 되므로, 극한으로 나온 분포함수도 곧바로 다룰 수 있습니다. 확률변수의 분포함수에서는 이 평균이 기댓값과 같습니다.

[[weak-convergence-of-distribution-functions|분포함수의 약한 수렴]]은 극한의 연속점에서만 값을 견줍니다. 유계 연속함수의 평균이 모두 수렴한다는 말과 같고, 이산 확률에서 쓰던 분포수렴을 넓힌 것입니다. [[helly-selection-theorem|헬리의 선택 정리]]는 분포함수의 열에서 수렴하는 부분수열을 뽑아냅니다. 극한이 다시 분포함수인지는 무게가 먼 곳으로 달아나지 않는지에 달려 있습니다.

이어서 도구가 바뀝니다. [[characteristic-function-of-a-distribution|특성함수]]는 $\exp(itx)$의 평균이고, 독립인 합에서 곱이 됩니다. [[inversion-formula-for-characteristic-functions|반전 공식]]은 특성함수에서 분포함수를 되찾는 식이며, 이로부터 특성함수가 같으면 분포함수도 같다는 것이 나옵니다. [[levy-continuity-theorem|레비의 연속성 정리]]는 분포함수의 약한 수렴을 특성함수의 점별 수렴으로 바꿉니다. 헬리의 선택 정리가 극한의 후보를 만들고 유일성이 그것을 하나로 정합니다.

이 준비가 끝나면 [[central-limit-theorem-on-a-probability-space|일반 확률공간의 중심극한정리]]의 증명은 짧습니다. 앞의 강의에서는 이산 확률공간에서 항을 하나씩 바꾸어 증명했고, 여기서는 특성함수의 둘째 차수까지의 어림과 복리의 극한으로 증명합니다. [[lindeberg-feller-theorem|린데베르그–펠러 정리]]는 항마다 분포가 다른 배열을 다룹니다. 큰 값이 내는 분산의 몫이 사라지면 합이 표준정규로 분포수렴하고, 거꾸로 합이 표준정규로 분포수렴하면서 한 항의 분산의 최댓값이 $0$으로 가면 그 몫이 사라진다는 것을 보입니다.

마지막으로 [[three-series-theorem|콜모고로프의 세 급수 정리]]는 분포의 수렴을 거의 확실한 수렴의 물음에 씁니다. 독립인 항을 한 높이에서 자르면 세 급수가 생기고, 셋이 모두 수렴하면 원래의 급수가 거의 확실히 수렴한다는 것은 앞에서 보았습니다. 거꾸로 원래의 급수가 수렴하면 셋이 모두 수렴합니다. 잘라 낸 항의 분산의 합이 무한이라면 부분합이 정규분포처럼 퍼져야 하는데, 수렴하는 부분합은 그럴 수 없기 때문입니다.
