---
title: 다항사상
summary: 좌표가 다항함수인 함수로 대수적 집합 사이의 사상을 정하고, 그것이 좌표환 사이의 준동형과 하나씩 짝지어지는 것을 본다. 상이 조밀한 사상, 닫힌 매장, 유한한 사상을 당김의 성질로 가려내고, 두 대수적 집합의 곱을 만든다.
concepts:
  - polynomial-map-between-algebraic-sets
  - principal-open-sets-and-reduced-algebras
  - dominant-maps-and-closed-embeddings
  - finite-polynomial-map
  - product-of-algebraic-sets
  - polynomial-map-examples
---

앞 단원에서는 대수적 집합 하나를 좌표환으로 읽었습니다. 이 단원에서는 대수적 집합 둘을 잇는 함수를 봅니다. 물음은 하나입니다. 도형 사이의 함수를 좌표환만 보고 알 수 있을까요?

[[polynomial-map-between-algebraic-sets|다항사상]]은 좌표가 모두 다항함수인 함수입니다. 다항사상 $V \to W$가 있으면 $W$의 함수를 $V$로 당겨 올 수 있고, 이렇게 얻은 준동형 $k[W] \to k[V]$가 사상을 완전히 결정합니다. 그래서 두 도형이 같은지를 묻는 것은 두 환이 같은지를 묻는 것이 됩니다. 그러면 어떤 환이 좌표환이 될까요? [[principal-open-sets-and-reduced-algebras|주열린집합과 좌표환이 되는 대수]]가 답합니다. 멱영원이 없는 유한생성 대수는 모두 좌표환입니다. 같은 항목에서 함수 하나가 $0$이 되는 자리를 도려낸 열린집합도 한 차원 위의 대수적 집합으로 볼 수 있음을 봅니다.

사전을 얻었으니 사상의 성질을 환의 말로 옮깁니다. [[dominant-maps-and-closed-embeddings|상이 조밀한 다항사상과 닫힌 매장]]에서 당김이 단사인 것과 전사인 것이 각각 무슨 뜻인지 봅니다. [[finite-polynomial-map|유한 다항사상]]은 당김이 정수적 확대를 주는 경우입니다. 가환대수 입문에서 배운 누워 있기와 뇌터 정규화가 여기서 도형의 정리가 됩니다. 유한한 사상은 닫힌집합을 닫힌집합으로 보내고, 모든 대수적 집합은 유한한 사상으로 어떤 $k^d$를 덮습니다.

[[product-of-algebraic-sets|대수적 집합의 곱]]은 두 도형의 점을 짝지은 도형입니다. 기약인 둘의 곱은 기약이고, 곱 안의 대각선은 닫혀 있습니다. 다만 곱에 주는 위상은 위상수학에서 배운 곱위상이 아닙니다.

마지막으로 [[polynomial-map-examples|다항사상의 예]]에서 조심할 일을 모읍니다. 전단사이고 위상동형이어도 동형이 아닐 수 있고, 다항사상의 상은 열려 있지도 닫혀 있지도 않을 수 있습니다.
