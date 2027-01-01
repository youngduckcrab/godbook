---
title: 측지선과 지수 사상
summary: 접벡터의 집합 위의 흐름으로 측지선을 찾고, 한 점에서 뻗는 측지선으로 지수 사상을 만든다. 가우스 보조정리로 짧은 측지선이 가장 짧은 곡선이라는 것을 증명하고, 콤팩트 집합에서 한꺼번에 쓸 수 있는 반지름을 얻는다. 국소 등거리사상이 한 점의 미분으로 정해진다는 것도 보인다.
concepts:
  - tangent-bundle-of-a-manifold
  - flow-on-a-manifold
  - riemannian-geodesic
  - exponential-map-of-a-riemannian-manifold
  - riemannian-geodesic-examples
  - gauss-lemma-of-riemannian-geometry
  - shortest-curves-in-a-normal-ball
  - uniform-normal-radius
  - local-isometry-and-exponential-map
---

곡선이 지금 어디에 있고 어느 쪽으로 얼마나 빠르게 가는지를 함께 적으면, 점 하나와 그 점에서의 접벡터 하나가 됩니다. [[tangent-bundle-of-a-manifold|접벡터의 집합은 다양체이다]]는 이런 짝을 모두 모은 $TM$이 차원이 두 배인 다양체임을 보입니다. [[flow-on-a-manifold|접벡터장의 적분곡선과 흐름]]은 다양체 위의 벡터장을 따라 흐르는 일을 다룹니다. 흐름은 출발점과 시각에 따라 매끄럽게 변하고, 유한한 시각에 끝나는 적분곡선은 어떤 콤팩트 집합이든 결국 벗어납니다. 이 두 항목은 계량이 없어도 성립하며, 이 단원의 도구입니다.

계량이 있으면 속도를 미분할 수 있고, 속도가 변하지 않는 곡선을 말할 수 있습니다. 이것이 [[riemannian-geodesic|리만 측지선]]입니다. 위치와 속도를 함께 보면 측지선은 $TM$ 위의 벡터장 하나의 적분곡선이 되므로, 출발점과 처음 속도가 측지선을 정합니다. 처음 속도를 시각 $1$에 닿는 점으로 보내면 접공간이라는 평평한 지도로 다양체를 그릴 수 있습니다. 이 사상이 [[exponential-map-of-a-riemannian-manifold|지수 사상]]입니다. [[riemannian-geodesic-examples|측지선과 지수 사상의 예]]에서 구면의 큰 원과 상반평면의 반원을 직접 계산하며 정의를 익히기 바랍니다.

곧게 가는 길은 가장 짧은 길일까요? 답은 가까운 곳에서는 그렇다는 것입니다. [[gauss-lemma-of-riemannian-geometry|지수 사상의 가우스 보조정리]]는 가운데에서 뻗는 측지선이 옆으로 움직이는 방향과 직교한다고 말합니다. 그래서 지수 사상이 미분동형인 공 안에서는 옆으로 비켜 가는 만큼 손해를 보고, [[shortest-curves-in-a-normal-ball|정규 공 안의 가장 짧은 곡선]]은 가운데에서 뻗는 측지선뿐입니다. 이 정리로 거리의 공과 접공간의 공이 같다는 것도 알게 됩니다.

긴 곡선은 짧은 토막으로 나누어 봅니다. 토막마다 정리를 쓰려면 모든 토막에서 통하는 반지름이 있어야 하는데, [[uniform-normal-radius|콤팩트 집합 위의 고른 정규 반지름]]이 그것을 줍니다. 이것으로 가장 짧은 곡선은 길든 짧든 꺾이지 않는 측지선이라는 것이 증명됩니다. 거꾸로는 참이 아닙니다. 구면의 큰 원을 반 바퀴 넘게 돌면 측지선이지만 가장 짧지는 않습니다.

마지막으로 [[local-isometry-and-exponential-map|국소 등거리사상은 한 점의 미분으로 정해진다]]를 읽습니다. 국소 등거리사상은 측지선을 측지선으로 옮기므로, 한 점과 그 점의 접벡터가 어디로 가는지만 알면 연결된 다양체 전체가 어디로 가는지 알 수 있습니다. 구면을 자신으로 보내는 등거리사상이 직교행렬뿐이라는 것이 그 응용입니다.
