---
title: 관계의 합성과 폐포
summary: 관계를 이어 붙이고 표로 계산하는 법을 배우고, 관계를 포함하는 가장 작은 추이적 관계와 가장 작은 동치관계를 구한다.
concepts:
  - composition-of-relations
  - powers-of-a-relation
  - matrix-of-a-relation
  - reflexive-and-symmetric-closure
  - transitive-closure
  - transitive-closure-on-a-finite-set
  - warshall-algorithm
  - generated-equivalence-relation
---

바로 가는 배편만 적힌 표를 보고, 갈아타서라도 갈 수 있는 섬을 모두 찾고 싶습니다. 몇 쌍의 친구 관계만 알려 준 뒤, 한 다리씩 건너 이어지는 사람끼리 모둠을 나누라는 문제도 있습니다. 둘 다 적힌 관계에서 시작해 거기서 따라 나오는 것을 빠짐없이, 그러면서 꼭 필요한 만큼만 더하는 일입니다. 이 단원은 그 일을 정확히 적고, 유한집합에서 실제로 계산하는 방법까지 증명합니다.

먼저 관계를 잇는 법을 정합니다. [[composition-of-relations|관계의 합성]]은 함수의 합성을 넓힌 것이고, 추이적이라는 말을 $R \circ R \subseteq R$이라는 포함 관계 하나로 바꾸어 줍니다. 같은 관계를 $n$번 이으면 [[powers-of-a-relation|거듭제곱]]이 되고, 이것은 그 관계를 따라 정확히 $n$걸음에 가는 길과 같은 말입니다. 유한집합에서는 관계를 [[matrix-of-a-relation|0과 1로 채운 행렬]]로 적을 수 있고, 합성은 행렬의 곱과 닮은 계산이 됩니다.

다음은 폐포입니다. 어떤 성질을 갖도록 관계를 넓히되 가장 작게 넓힌 것이 [[reflexive-and-symmetric-closure|그 성질에 대한 폐포]]입니다. 반사 폐포와 대칭 폐포는 쌍을 한 번 더하면 끝납니다. 추이 폐포는 더한 쌍이 새 쌍을 부를 수 있어 그렇게 간단하지 않습니다. [[transitive-closure|추이 폐포에 관한 정리]]는 한 걸음 이상으로 갈 수 있는 쌍을 모두 모으면 그것이 바로 가장 작은 추이적 관계임을 보입니다.

그다음 두 항목은 계산입니다. 원소가 $n$개이면 [[transitive-closure-on-a-finite-set|n걸음까지만 보아도 된다는 정리]]가 끝없는 합집합을 유한 번의 계산으로 바꿉니다. [[warshall-algorithm|와셜의 알고리즘]]은 걸음 수를 늘리는 대신 지나도 되는 원소를 하나씩 늘려 같은 답을 얻습니다. 두 방법의 증명을 견주어 보면, 같은 길을 길이로 나누느냐 지나는 곳으로 나누느냐의 차이가 보입니다.

끝으로 세 폐포를 합쳐 [[generated-equivalence-relation|관계가 생성하는 동치관계]]를 만듭니다. 이때 순서가 중요합니다. 추이 폐포를 먼저 잡고 대칭 폐포를 나중에 잡으면 추이성이 깨질 수 있으므로, 대칭 폐포를 먼저 잡습니다. 이렇게 얻은 동치류는 이어지는 원소끼리 묶은 모둠이고, 관계있는 쌍을 떼어 놓지 않는 분할 가운데 가장 잘게 나눈 것입니다.
