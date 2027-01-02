---
title: 구면, 국소 차수, 영역의 불변성
summary: 구면의 호몰로지로 사상의 사상도를 점마다 나누어 세고, 구면 안에 놓인 공과 구면의 여집합을 계산한다. 여기서 모든 차원의 조르당–브라우어 분리 정리와 영역의 불변성을 얻는다.
concepts:
  - singular-and-simplicial-homology-agree
  - singular-homology-of-sphere-maps
  - local-homology-and-dimension
  - local-degree
  - local-degree-computations
  - complements-of-balls-and-spheres
  - topological-jordan-brouwer-theorem
  - invariance-of-domain
---

앞 단원에서 구면의 호몰로지를 구했습니다. 이 단원은 그 계산 하나를 두 방향으로 씁니다. 한쪽에서는 구면에서 구면으로 가는 함수를 정수로 재고, 다른 쪽에서는 유클리드 공간의 차원과 열린집합이 연속함수 아래에서 어떻게 되는지를 밝힙니다.

먼저 앞 강의와 다리를 놓습니다. [[singular-and-simplicial-homology-agree|단체 호몰로지와 특이 호몰로지의 일치]]는 단체 복합체의 호몰로지가 그 실현의 특이 호몰로지와 같다는 것을 비교 사상 하나로 보입니다. 이것이 있으면 단체로 계산한 것을 그대로 쓸 수 있습니다. [[singular-homology-of-sphere-maps|사상도와 특이 호몰로지]]는 그렇게 옮겨 온 구면의 생성원을 기준으로 삼아, 앞 강의의 사상도가 특이 호몰로지에 작용하는 정수와 같다는 것을 확인합니다. 원에서는 그것이 감는 수입니다.

다음은 한 점 둘레를 보는 일입니다. [[local-homology-and-dimension|국소 호몰로지와 차원의 불변성]]은 점 하나를 뺀 쌍의 호몰로지가 그 점의 근방만으로 정해지고, 거기에서 차원을 읽을 수 있다는 것을 보입니다. [[local-degree|국소 차수]]는 그 점에서 함수가 생성원을 몇 배로 보내는지를 셉니다. 값 하나의 역상이 유한하면 국소 차수를 모두 더한 것이 사상도입니다.

[[local-degree-computations|국소 차수의 계산과 모든 정수의 사상도]]는 이 공식을 실제로 씁니다. 미분이 가역인 점에서 국소 차수는 행렬식의 부호입니다. 그래서 모든 정수를 사상도로 갖는 함수를 식으로 적을 수 있고, 매끄러운 함수에서는 브라우어 차수와 만나며, 차수가 $d \ge 1$인 복소 다항식은 구면을 $d$번 덮습니다.

나머지 세 항목은 함수의 상과 그 바깥을 봅니다. [[complements-of-balls-and-spheres|구면에서 공과 구면을 뺀 여집합]]은 구면 안에 공이나 낮은 차원의 구면이 아무리 구불구불하게 놓여도 여집합의 호몰로지는 반듯하게 놓인 것과 같다고 말합니다. 여기서 [[topological-jordan-brouwer-theorem|조르당–브라우어 분리 정리]]가 나옵니다. 한 차원 낮은 구면과 위상동형인 집합은 구면을 정확히 두 성분으로 나누고, 두 성분의 경계는 모두 그 집합입니다.

마지막은 [[invariance-of-domain|영역의 불변성]]입니다. 같은 차원의 열린집합에서 정한 연속인 단사는 열린집합을 열린집합으로 보냅니다. 미분을 쓰지 않는 역함수 정리인 셈이고, 공간의 한 점이 안쪽에 있는지가 좌표를 고르는 방법과 관계없다는 것을 보장합니다.
