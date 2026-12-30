---
title: 기수와 알레프
summary: 크기가 같은 서수 가운데 가장 작은 것을 기수로 정하고, 정렬할 수 있는 집합의 바로 다음 크기와 알레프를 다룬다. 순서쌍의 정준 순서로 정렬할 수 있는 무한집합의 제곱이 커지지 않는다는 것을 증명하고, 이로부터 합과 곱, 유한열, 함수 전체의 집합, 합집합의 크기를 계산한다.
concepts:
  - initial-ordinals
  - next-cardinal-after-a-well-orderable-set
  - aleph-numbers
  - canonical-order-on-pairs
  - square-of-an-infinite-well-orderable-set
  - sums-and-finite-sequences-of-infinite-cardinals
  - sizes-of-function-sets-between-infinite-sets
  - unions-of-subsets-of-a-well-ordered-set
---

서수는 줄의 모양을 재고, 단사와 전단사는 원소의 많고 적음을 잽니다. 이 단원은 두 자를 하나로 맞춥니다. 정렬할 수 있는 집합의 크기를 서수로 나타내고, 그 서수로 합과 곱과 함수의 집합의 크기를 계산합니다. 모든 집합을 정렬할 수 있다고 가정하지 않으므로, 어느 정리가 정렬을 쓰고 어느 정리가 쓰지 않는지를 항목마다 밝힙니다.

앞의 세 항목은 크기의 이름표를 만듭니다. [[initial-ordinals|초기 서수와 기수]]는 앞에 선 서수들의 크기가 새로 커지는 자리를 기수라고 부르고, 정렬할 수 있는 집합의 크기를 비교하는 일이 기수를 비교하는 일과 같다는 것을 보입니다. [[next-cardinal-after-a-well-orderable-set|바로 다음 크기]]는 하르톡스 정리의 $H(W)$를 다시 봅니다. $W$를 정렬할 수 있으면 $H(W)$는 $W$보다 크고, 그 사이의 크기를 갖는 집합은 없습니다. 이 사실로 기수마다 다음 기수를 찾을 수 있습니다. [[aleph-numbers|알레프]]는 무한 기수에 작은 것부터 서수로 번호를 매깁니다. $\aleph_0$은 $\omega$이고 $\aleph_1$은 가산 서수 전체의 순서형입니다. 1단원의 서수처럼 기수와 알레프도 어느 $H(X)$ 안에 있는지를 함께 말하지만, 집합을 키워도 이름은 바뀌지 않습니다.

가운데의 두 항목이 이 단원의 중심입니다. [[canonical-order-on-pairs|순서쌍의 정준 순서]]는 큰 쪽 성분을 먼저 비교해서 정사각형을 키워 가며 순서쌍을 셉니다. [[square-of-an-infinite-well-orderable-set|정렬할 수 있는 무한집합의 제곱]]은 이 순서로 $W \times W$가 $W$와 크기가 같다는 것을 증명합니다. 무한 기수를 작은 것부터 차례로 올라가는 초한 귀납법이고, 2단원의 말로는 정렬할 수 있는 무한집합이 모두 짝지을 수 있는 집합이라는 뜻입니다.

나머지는 여기서 나오는 계산입니다. [[sums-and-finite-sequences-of-infinite-cardinals|무한 기수의 합과 곱과 유한열]]에서는 합집합과 곱집합이 큰 쪽과 크기가 같아지고, 유한열과 유한 부분집합을 모두 모아도 크기가 늘지 않습니다. [[sizes-of-function-sets-between-infinite-sets|무한집합 사이의 함수 전체의 크기]]에서는 멱집합이 등장합니다. 이 항목의 앞부분은 정렬을 쓰지 않으므로 실수에도 쓸 수 있고, 실수에서 실수로의 함수 전체가 실수의 멱집합과 크기가 같다는 것이 나옵니다.

[[unions-of-subsets-of-a-well-ordered-set|정렬집합의 부분집합들의 합집합]]은 작은 집합을 많이 모았을 때 얼마나 커지는지를 묻습니다. 보통의 증명은 집합마다 단사를 하나씩 고릅니다. 집합들이 한 정렬집합의 부분집합이면 줄의 모양이 단사를 정해 주므로 고를 필요가 없습니다. 대신 크기만 알고 순서형을 모르면 결론이 $K$에서 $H(K)$로 한 단계 약해집니다. 어떤 정보가 있을 때 어디까지 말할 수 있는지를 나누어 적은 것이 이 항목의 다섯 문장입니다.
