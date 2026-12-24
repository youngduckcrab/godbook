---
title: 크기순 고윳값
summary: 유한집합의 두 자리마다 준 대칭 무게에서 인접 사상과 라플라스 사상을 만들고, 자기수반사상의 고윳값을 큰 것부터 늘어놓는다. 쿠란트–피셔 정리로 k번째 고윳값을 어림하는 방법을 세우고, 부분공간으로 줄일 때의 끼임 정리와 두 사상을 더할 때의 바일 부등식을 얻는다. 끝으로 닫힌 걸음의 개수와 그래프의 지름을 고윳값과 잇는다.
concepts:
  - symmetric-weight-operators
  - adjacency-matrix-and-walks
  - ordered-eigenvalues
  - courant-fischer-theorem
  - cauchy-interlacing-theorem
  - weyl-inequalities-for-eigenvalues
  - spectrum-closed-walks-and-diameter
---

이 단원은 선형대수 3 강의의 [[self-adjoint-map|자기수반사상]]과 [[spectral-theorem|스펙트럼 정리]], 조합론과 그래프 이론 강의의 [[graph|그래프]], [[walk-and-path-in-a-graph|걸음과 경로]], [[sum-over-a-finite-set|유한집합 위의 합]]을 먼저 읽었다고 가정합니다. 랜덤워크와 전기회로망 강의의 [[weighted-network|회로망]]은 첫 두 항목에서 그래프와 나란히 나오지만, 그래프만 생각하며 읽어도 됩니다.

[[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]은 꼭짓점마다 수를 적은 함수의 공간에 두 사상을 놓습니다. 인접 사상은 이웃의 값을 더하고, 라플라스 사상은 이웃과의 차를 더합니다. 이차식으로 보면 앞의 것은 두 집합 사이의 변의 개수를, 뒤의 것은 변을 따라 값이 변한 정도를 줍니다. 이 강의에서 그래프의 성질이 고윳값으로 옮겨 가는 문은 대부분 이 두 식입니다. [[adjacency-matrix-and-walks|인접행렬과 걸음의 개수]]는 인접 사상을 거듭 쓰면 걸음을 세게 된다는 것을 증명합니다.

가운데 네 항목은 자기수반사상의 고윳값에 대한 것이고, 그래프는 예와 특수한 경우로만 나옵니다. [[ordered-eigenvalues|크기순 고윳값]]은 겹친 고윳값을 겹친 만큼 되풀이해 늘어놓은 열이 사상만으로 정해진다는 것을 확인하고, 큰 쪽부터 센 것과 작은 쪽부터 센 것에 기호를 줍니다. [[courant-fischer-theorem|쿠란트–피셔 정리]]는 차원이 $k$인 부분공간에서 이차식을 어림하면 $k$번째 고윳값이 어림된다는 것입니다. 고유벡터를 구하지 않아도 되어서 뒤 단원들이 가장 자주 쓰는 도구입니다. [[cauchy-interlacing-theorem|코시의 끼임 정리]]와 [[weyl-inequalities-for-eigenvalues|고윳값의 바일 부등식]]은 그 따름으로, 꼭짓점을 지우거나 묶을 때와 변을 더할 때 고윳값이 얼마나 움직이는지를 말합니다.

마지막 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]에서 두 흐름이 만납니다. 고윳값의 거듭제곱의 합은 닫힌 걸음의 개수이고, 연결 그래프에서 서로 다른 고윳값의 개수는 지름보다 큽니다. 그래서 고윳값만 보고도 변과 삼각형의 개수를 읽을 수 있고, 서로 다른 고윳값이 둘뿐인 연결 그래프는 완전그래프밖에 없다는 것을 알게 됩니다.
