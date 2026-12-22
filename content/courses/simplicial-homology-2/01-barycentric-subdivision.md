---
title: 무게중심 세분
summary: 정수의 유한집합마다 번호를 정해, 단체 복합체의 단체를 꼭짓점으로 하고 진부분집합으로 이어지는 단체의 열을 단체로 하는 무게중심 세분을 정의한다. 세분이 부분 복합체와 맞고 한 단체 위에서는 뿔이 된다는 것, 세분의 실현에서 처음 복합체의 실현으로 가는 위상동형사상과 그 역사상의 식을 증명하고, 작은 복합체의 세분을 모두 적는다.
concepts:
  - code-of-a-finite-set-of-integers
  - barycentric-subdivision
  - subdivision-of-subcomplexes
  - realization-of-barycentric-subdivision
  - barycentric-subdivision-examples
---

이 단원은 단체 호몰로지 입문의 단체 복합체와 부분 복합체, 뿔, 단체 사상, 기하적 실현을 씁니다. 호몰로지는 아직 쓰지 않습니다. 목표는 복합체를 잘게 나누어도 도형이 그대로라는 것을, 목록으로 정의한 복합체와 좌표로 정의한 실현 사이에서 정확히 말하고 증명하는 것입니다.

세분한 복합체의 꼭짓점은 처음 복합체의 단체, 곧 정수의 유한집합이어야 하는데, 단체 복합체의 꼭짓점은 정수여야 합니다. [[code-of-a-finite-set-of-integers|정수의 유한집합의 번호]]는 이 간격을 메웁니다. 유한집합 $\sigma$에 이진법으로 읽은 정수 $c(\sigma)$를 붙이면, 서로 다른 집합의 번호는 다르고 진부분집합의 번호는 더 작습니다.

[[barycentric-subdivision|무게중심 세분]] $\operatorname{Sd} K$는 $K$의 단체의 번호를 꼭짓점으로, 진부분집합으로 이어지는 단체의 열인 깃발을 단체로 합니다. 번호가 포함의 순서를 따르므로 $\operatorname{Sd} K$의 단체의 가장 큰 꼭짓점은 깃발의 가장 큰 단체를 가리키고, 이것을 꼭대기 단체라 합니다. $K$와 $\operatorname{Sd} K$는 차원이 같고, $\operatorname{Sd} K$의 꼭짓점의 개수는 $K$의 단체의 개수입니다.

[[subdivision-of-subcomplexes|부분 복합체의 세분과 뿔 조건]]은 $\operatorname{Sd} K$의 단체가 부분 복합체 $L$의 세분에 드는지를 꼭대기 단체 하나로 판정하고, 그로부터 세분이 합집합과 교집합을 지킨다는 것을 얻습니다. 단체 하나 위의 꽉 찬 단체를 세분한 것은 둘레의 세분 위에 가운데 꼭짓점을 붙인 뿔입니다.

[[realization-of-barycentric-subdivision|무게중심 세분의 실현]]은 이 단원의 중심 정리입니다. $\operatorname{Sd} K$의 꼭짓점 $c(\sigma)$의 점을 $\sigma$의 무게중심 $b_\sigma$로 보내는 선형사상이 실현 사이의 위상동형사상 $\beta_K : X_{\operatorname{Sd} K} \to X_K$를 줍니다. $X_K$의 점의 좌표를 큰 것부터 층층이 나누면 그 점이 든 작은 조각과 그 안에서의 좌표가 나오고, 이것이 역사상의 식입니다. 작은 조각은 그 꼭대기 단체의 기하적 단체 안에 놓입니다.

[[barycentric-subdivision-examples|무게중심 세분의 예]]는 변과 삼각형, 삼각형의 둘레, 삼각형에 변을 하나 단 복합체를 세분한 목록을 적고, 꼭짓점이 $n$개인 꽉 찬 단체의 세분에 $(n-1)$-단체가 $n!$개 있다는 것을 보입니다. 단체 사상도 세분할 수 있지만, 두 꼭짓점을 한 점으로 모으는 단체 사상에서는 세분한 사상의 실현이 처음 사상의 실현과 $\beta$를 거쳐 맞지 않는 예가 있습니다.
