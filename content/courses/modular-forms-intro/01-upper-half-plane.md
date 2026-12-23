---
title: 상반평면과 SL₂(ℤ)
summary: 행렬식이 1 인 2 × 2 정수 행렬의 군이 상반평면에 작용한다는 것을 보이고, 기본 영역을 정해 모든 점을 그 안으로 옮긴다. 기본 영역 안에서 어떤 점이 서로 옮겨지는지와 점마다의 안정자를 모두 구하고, 콤팩트 집합을 다시 자기 자신과 만나게 하는 원소가 유한 개임을 증명한다.
concepts:
  - upper-half-plane
  - two-generators-of-sl2z
  - moebius-action-on-upper-half-plane
  - lattice-lower-bound
  - fundamental-domain-of-sl2z
  - equivalent-points-in-fundamental-domain
  - finitely-many-moebius-returns
---

모듈러 형식은 허수부가 양수인 복소수에서 정의된 함수입니다. 이 단원은 그 함수들이 사는 집합과, 그 위에 작용하는 군을 준비합니다. 모듈러 형식 자체는 아직 나오지 않습니다.

[[upper-half-plane|상반평면]]은 허수부가 양수인 복소수 전체의 집합 $\mathfrak{H}$입니다. 어떤 계산으로 점을 옮겨도 $\mathfrak{H}$ 안에 남는지, 콤팩트한 부분집합이 실수축에서 얼마나 떨어져 있는지를 모아 둡니다. 군 쪽에서는 [[two-generators-of-sl2z|두 행렬 S, T 와 아랫줄]]을 봅니다. $SL_2(\mathbb{Z})$의 원소는 아랫줄 $(c, d)$를 알면 왼쪽에 곱한 $T^n$을 빼고 정해집니다. 이 단원의 세기는 대부분 아랫줄을 세는 일입니다.

[[moebius-action-on-upper-half-plane|상반평면 위의 작용]]은 $z$를 $\dfrac{az + b}{cz + d}$로 보냅니다. 허수부가 $|cz + d|^2$으로 나누어진다는 등식이 단원 끝까지 쓰입니다. 그래서 $|cz + d|$가 작아질 수 있는 정도를 알아야 하고, 이것을 [[lattice-lower-bound|격자점의 아래 어림]]이 맡습니다. $z$가 유계이고 실수축에서 떨어져 있으면, $|cz + d|$가 주어진 수 이하인 순서쌍 $(c, d)$는 유한 개입니다.

이 유한성으로 궤도마다 허수부가 가장 큰 점을 잡을 수 있고, [[fundamental-domain-of-sl2z|기본 영역]] $\mathbf{F}$에 모든 궤도의 점이 있다는 것을 얻습니다. $\mathbf{F}$의 안쪽에서는 서로 다른 두 점이 같은 궤도에 들지 않지만, 경계에서는 그런 일이 있습니다. [[equivalent-points-in-fundamental-domain|동치인 점과 안정자]]에서 그 짝을 모두 찾고, 안정자가 $\{I_2, -I_2\}$보다 큰 점이 $i$와 $\rho = \exp(2\pi i/3)$의 궤도에 있는 점뿐임을 보입니다.

끝의 [[finitely-many-moebius-returns|콤팩트 집합과 다시 만나는 변환]]은 같은 세기를 점 하나가 아니라 콤팩트 집합에 씁니다. 그 결과로 궤도가 다른 두 점은 작은 원판으로 갈라지고, 한 점의 둘레에서는 $SL_2(\mathbb{Z})$의 작용이 그 점의 안정자의 작용과 같아집니다.
