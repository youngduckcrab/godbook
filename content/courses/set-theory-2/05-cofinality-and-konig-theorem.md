---
title: 공종도와 쾨니그 정리
summary: 정렬집합의 끝에 다가가는 데 드는 가장 짧은 줄의 모양을 공종도로 정하고, 무한 기수를 정칙 기수와 특이 기수로 나눈다. 다음 기수가 정칙이 되는 조건을 선택을 쓰는 자리를 드러내어 증명하고, 쾨니그 정리로 멱집합의 크기가 될 수 없는 기수를 찾는다.
concepts:
  - cofinality
  - cofinality-by-cofinal-functions
  - regular-and-singular-cardinals
  - cofinality-of-aleph-limits
  - regularity-of-the-next-cardinal
  - konig-theorem-on-cardinals
  - cofinality-of-the-power-set
---

앞 단원의 기수는 줄이 얼마나 긴지를 쟀습니다. 이 단원은 줄의 끝에 다가가는 데 몇 걸음이 드는지를 잽니다. 두 자는 다른 답을 줍니다. 비가산인 줄에도 $\omega$ 걸음으로 끝에 다가갈 수 있는 것이 있습니다.

앞의 세 항목이 낱말을 정합니다. [[cofinality|공종도]]는 어느 자리든 넘어서는 부분집합 가운데 가장 짧은 것의 순서형입니다. 최대 원소가 있으면 $1$이고, 없으면 $\omega$부터 시작합니다. [[cofinality-by-cofinal-functions|공종 함수와 공종도]]는 뒤로 물러나기도 하는 걸음을 물러남이 없는 걸음으로 줄입니다. 그 결과 공종도는 언제나 기수이고, 공종도보다 적은 걸음으로는 어떻게 걸어도 어느 자리 아래에 머뭅니다. [[regular-and-singular-cardinals|정칙과 특이]]는 무한 기수를 둘로 나눕니다. 정칙 기수는 자기보다 작은 것을 자기보다 적게 모아서는 이를 수 없는 기수이고, 특이 기수는 그렇게 이를 수 있는 기수입니다. $\omega$는 정칙입니다.

다음 두 항목은 어느 기수가 어느 쪽인지를 묻습니다. [[cofinality-of-aleph-limits|극한 번호 알레프의 공종도]]는 정규함수가 공종도를 바꾸지 않는다는 데서 $\aleph_\lambda$의 공종도를 번호 $\lambda$의 공종도로 돌립니다. $\aleph_\omega$가 들어 있는 $H(X)$가 있으면 그 $\aleph_\omega$는 특이 기수입니다. [[regularity-of-the-next-cardinal|다음 기수의 정칙성]]은 이 단원에서 선택을 가장 조심해서 다루어야 하는 곳입니다. 가산 서수 하나하나를 자연수로 셀 수 있다는 것과, 세는 방법을 모두 적은 표가 있다는 것은 다른 말입니다. 표가 있으면 $H(\mathbb{N})$은 정칙이고, $\mathbb{R}$을 정렬할 수 있으면 표를 만들 수 있습니다.

끝의 두 항목은 크기의 부등식입니다. [[konig-theorem-on-cardinals|쾨니그 정리]]는 칸토어의 대각선 논법을 자리마다 여러 줄을 한꺼번에 피하도록 넓힌 것입니다. 그래프의 매칭에 관한 쾨니그의 정리와는 이름만 비슷합니다. 이것을 앞 단원의 함수의 집합의 크기와 맞대면 [[cofinality-of-the-power-set|멱집합의 크기의 공종도]]가 나옵니다. 무한집합의 멱집합을 정렬할 수 있을 때, 그 크기의 끝에는 원래 집합의 원소의 개수만큼의 걸음으로 다가갈 수 없습니다. 그래서 $\mathbb{R}$을 정렬할 수 있다면 $\mathbb{R}$의 크기는 $\aleph_\omega$가 아닙니다.

이 단원에서도 $\operatorname{cf}$의 값은 집합 $X$의 서수이지만, $X$를 키워도 값이 바뀌지 않으므로 대개 $X$를 적지 않습니다.
