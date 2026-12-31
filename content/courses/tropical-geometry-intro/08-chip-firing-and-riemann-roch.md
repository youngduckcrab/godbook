---
title: 칩 발사와 그래프의 리만–로흐 정리
summary: 그래프의 점에 칩을 놓고 이웃에게 한 개씩 나누어 주는 놀이를 라플라스 연산으로 적는다. 옮겨 갈 수 있는 배치끼리 묶은 야코비 군의 위수가 생성나무의 개수와 같다는 것을 보이고, 줄인 배치와 불태우기로 빚을 없앨 수 있는지 판정한다. 칩 배치의 랭크에 대한 리만–로흐 정리를 증명하고 그 따름을 모은다.
concepts:
  - chip-configuration-on-a-network
  - linear-equivalence-of-chip-configurations
  - reduced-chip-configurations
  - dhar-burning-algorithm
  - order-of-the-jacobian-of-a-network
  - rank-of-a-chip-configuration
  - configurations-from-vertex-orders
  - riemann-roch-for-networks
  - abel-jacobi-map-of-a-network
  - consequences-of-network-riemann-roch
---

이 단원은 종이와 동전으로 해 볼 수 있는 놀이에서 출발합니다. 그래프의 점마다 칩을 놓고, 한 점이 자기에게 닿은 변마다 칩을 하나씩 내보냅니다. 빚을 져도 됩니다. 이것을 되풀이해 아무도 빚을 지지 않게 만들 수 있을까요? [[chip-configuration-on-a-network|칩 배치와 칩 발사]]는 이 놀이를 회로망의 라플라스 연산으로 적습니다. 이 항목의 (3), 곧 가장 많이 발사한 점들이 무엇을 잃는지에 대한 부등식을 꼭 익혀 두세요. 단원의 증명 대부분이 여기에서 나옵니다.

[[linear-equivalence-of-chip-configurations|칩 배치의 동치와 야코비 군]]은 서로 옮겨 갈 수 있는 배치를 한데 묶습니다. 묶음마다 대표를 하나 고르는 방법이 [[reduced-chip-configurations|줄인 칩 배치]]이고, 대표인지를 빨리 알아내는 방법이 [[dhar-burning-algorithm|다르의 불태우기]]입니다. 삼각형과 네 점 사이클에서 직접 불을 붙여 보면 정의보다 빨리 이해됩니다. [[order-of-the-jacobian-of-a-network|야코비 군의 위수와 생성나무]]는 행렬-나무 정리와 이어지는 곁가지로, 뒤의 리만–로흐 정리에는 쓰이지 않습니다.

후반부의 주인공은 [[rank-of-a-chip-configuration|칩 배치의 랭크]]입니다. 상대가 칩을 어디서 빼 가도 견딜 수 있는 개수입니다. [[configurations-from-vertex-orders|점의 순서가 주는 칩 배치]]는 빚을 없앨 수 없는 배치가 어떤 것인지 완전히 밝히고, 랭크를 최솟값으로 적습니다. 이 단원에서 가장 공들여 읽을 항목입니다. 그 식이 있으면 [[riemann-roch-for-networks|회로망의 리만–로흐 정리]]의 증명은 순서를 뒤집는 한 줄로 끝납니다.

끝의 두 항목은 정리를 씁니다. [[abel-jacobi-map-of-a-network|회로망의 아벨–야코비 사상]]은 칩 $k$개를 놓는 방법과 야코비 군을 견주고, [[consequences-of-network-riemann-roch|회로망의 리만–로흐 정리에서 나오는 것]]은 처음의 물음에 답합니다. 칩이 종수만큼 있으면 언제나 빚을 없앨 수 있습니다. 여기의 "종수"는 변의 수에서 점의 수를 빼고 $1$을 더한 회로망의 종수입니다. 평면 곡선의 종수와 이름이 같으니 섞지 않도록 하세요.
