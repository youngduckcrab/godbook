---
title: 작은 그래프의 스펙트럼
summary: 완전그래프와 완전 이분 그래프, 초입방체, 사이클 그래프, 경로 그래프의 인접 사상과 라플라스 사상의 고윳값을 겹친 만큼 모두 구한다. 여그래프와 연결 성분, 데카르트 곱에서 고윳값이 어떻게 바뀌는지를 정리하고, 유한군의 케일리 그래프의 고윳값을 군의 지표로 적는다.
concepts:
  - spectra-of-complete-graphs-and-complements
  - cartesian-product-of-graphs
  - hypercube-graph
  - cayley-graph
  - spectra-of-abelian-cayley-graphs
  - spectra-of-cycles-and-paths
  - spectra-of-conjugation-invariant-cayley-graphs
---

이 단원은 이 강의의 1단원 가운데 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]과 [[ordered-eigenvalues|크기순 고윳값]]을 먼저 읽었다고 가정합니다. 뒤쪽의 케일리 그래프에서는 디리클레 정리 강의의 [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]과 [[orthogonality-of-characters-of-abelian-groups|아벨군의 지표의 직교 관계]], 복소수 강의의 [[cosine-and-sine|코사인과 사인]]을 쓰고, 마지막 항목에서만 유한군의 표현론 강의의 [[schur-lemma|슈어 보조정리]]와 [[orthogonality-of-matrix-coefficients|행렬 성분의 직교 관계]]를 씁니다. 표현론을 읽지 않았다면 마지막 항목은 나중에 읽어도 됩니다.

고윳값으로 그래프를 말하려면 고윳값을 아는 그래프가 손에 있어야 합니다. 이 단원에서는 그런 그래프를 모읍니다. 방법은 처음부터 끝까지 같습니다. 고유함수를 직접 찾아 적고, 일차독립인 것이 꼭짓점의 개수만큼 모였는지 셉니다. [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 첫 진술이 그것으로 충분하다는 것을 보장하고, 같은 항목에서 완전그래프와 완전 이분 그래프의 답을 얻습니다. 그래프를 연결 성분으로 나누는 규칙과 여그래프로 바꾸는 규칙도 여기 있습니다.

[[cartesian-product-of-graphs|그래프의 데카르트 곱과 스펙트럼]]은 작은 그래프에서 큰 그래프를 만드는 규칙입니다. 두 그래프의 고유함수를 곱하면 고유함수가 되고 고윳값은 더해집니다. 변 하나를 거듭 곱한 것이 [[hypercube-graph|초입방체 그래프]]이고, 고유함수가 부호 함수로 또렷이 보여서 뒤 단원의 예로 자주 나옵니다.

[[cayley-graph|케일리 그래프]]는 이 예들을 한눈에 봅니다. 완전그래프와 사이클 그래프와 초입방체는 모두 유한군의 원소를 꼭짓점으로 하고 정해진 원소들을 곱해 닿는 점끼리 이은 그래프입니다. 군이 아벨군이면 지표가 고유함수라는 것이 [[spectra-of-abelian-cayley-graphs|아벨군의 케일리 그래프의 스펙트럼]]이고, 그것으로 사이클 그래프의 고윳값을 코사인의 값으로 적습니다. 꼭짓점이 셋 이상인 경로 그래프는 차수가 고르지 않아 케일리 그래프가 아니지만, 끝점의 바깥에 가상의 값을 두면 비슷한 식으로 풀립니다. 둘을 함께 다룬 것이 [[spectra-of-cycles-and-paths|사이클 그래프와 경로 그래프의 스펙트럼]]입니다.

마지막 [[spectra-of-conjugation-invariant-cayley-graphs|켤레에 닫힌 케일리 그래프의 스펙트럼]]은 아벨군이 아닌 군으로 넘어갑니다. 연결 집합이 켤레에 닫혀 있으면 기약 지표마다 고윳값이 하나씩 정해지고 그 차원의 제곱만큼 나옵니다. 지표표를 아는 군에서는 고윳값을 표에서 바로 읽을 수 있습니다.
