---
title: 작도할 수 있는 점
summary: 평면을 ℂ 로 보고 두 점으로 정하는 직선과 원을 z 와 z̄ 의 식으로 쓴다. 이미 있는 점들로 그은 서로 다른 두 선의 교점을 차례로 늘어놓은 유한 열로 작도할 수 있는 점을 정의하고, 0 과 1 에서 작도할 수 있는 점 전체를 Con 으로 쓴다. 켤레에 닫힌 부분체를 정의하고, 그 점들로 그은 두 선의 교점은 제곱근 하나를 붙인 곳에 있음을 보인다. 그래서 작도할 수 있는 점은 ι(ℚ) 위의 이차 탑 안에 있고 그 차수는 2 의 거듭제곱이다. 정삼각형, 중점, 합과 차, 켤레, i 곱하기 같은 기본 작도와 ω₆, √2, ω₈ 의 작도를 예로 든다.
concepts:
  - lines-and-circles-through-points
  - constructible-point
  - conjugation-closed-subfield
  - intersections-lie-in-a-quadratic-extension
  - constructible-points-lie-in-quadratic-towers
  - basic-constructions
  - constructible-point-examples
---

이 단원은 1단원 "이차 확대와 이차 탑"을 먼저 읽는다고 가정합니다. 평면은 복소수 전체 $\mathbb{C}$이고, 점은 복소수입니다.

[[lines-and-circles-through-points|두 점으로 정하는 직선과 원]]은 서로 다른 두 점 $a$, $b$를 지나는 직선과, 중심이 $a$이고 $b$를 지나는 원을 복소수의 집합으로 정의합니다. 직선은 $pz - \overline{p}\,\overline{z} = r$, 원은 $z\overline{z} - \overline{a}z - a\overline{z} + e = 0$ 꼴의 식으로 쓰이고, 계수는 $a$, $b$와 그 켤레로 계산됩니다. 서로 다른 두 쌍이 같은 직선이나 같은 원을 정할 수 있다는 것도 이 항목에서 봅니다.

[[constructible-point|작도할 수 있는 점]]은 자와 컴퍼스로 하는 작도를 유한 열로 옮깁니다. 열의 각 점은 처음 점이거나, 처음 점과 그 앞의 점들로 그은 서로 다른 두 선의 교점입니다. $\{0, 1\}$에서 작도할 수 있는 점 전체를 $\operatorname{Con}$으로 쓰고, 작도를 나누어 이어 붙일 수 있다는 것을 증명합니다.

[[conjugation-closed-subfield|켤레에 닫힌 부분체]]는 모든 원소의 켤레복소수를 품는 $\mathbb{C}$의 부분체입니다. 점들이 이런 부분체에 있으면 그 점들로 그은 직선과 원의 식의 계수도 그 부분체에 있습니다. 제곱근 하나를 붙일 때 켤레의 제곱근도 함께 붙이면 켤레에 닫힌 성질이 지켜지고, 원소 하나만 붙이면 깨질 수 있다는 것을 예로 봅니다.

[[intersections-lie-in-a-quadratic-extension|교점은 이차 확대 안에 있다]]는 작도 한 번을 다룹니다. 켤레에 닫힌 부분체 $K$의 점들로 그은 서로 다른 두 직선의 교점은 $K$에 있고, 직선과 원이나 두 원의 교점은 $K$의 계수로 된 이차방정식을 만족해 $K$에 제곱근 하나를 붙인 체에 있습니다. $K$가 제곱근에 닫혀 있으면 교점은 $K$를 벗어나지 않습니다.

[[constructible-points-lie-in-quadratic-towers|작도할 수 있는 점은 이차 탑 안에 있다]]는 이것을 작도 열 전체로 넓힙니다. 이차 탑 안에 있는 수 전체는 켤레와 제곱근에 닫힌 부분체이므로([[conjugation-closed-subfield|켤레에 닫힌 부분체]]의 (4)), 작도 열의 점이 차례로 그 안에 들어갑니다. 그래서 $\operatorname{Con}$의 원소는 $\iota(\mathbb{Q})$ 위에서 대수적이고 그 차수는 $2$의 거듭제곱입니다. $2$의 세제곱근처럼 차수가 $3$인 수는 작도할 수 없습니다.

[[basic-constructions|기본 작도]]는 거꾸로 무엇을 작도할 수 있는지를 봅니다. 두 점을 꼭짓점으로 하는 정삼각형의 나머지 꼭짓점과 중점, 합과 차, 켤레, $i$를 곱한 점, 평행과 수직으로 옮긴 점, 실수부와 허수부를 작도합니다. 각 점이 어느 두 직선이나 원의 교점인지를 밝히는 것이 증명입니다.

[[constructible-point-examples|작도할 수 있는 점의 예]]는 정육각형과 정팔각형의 꼭짓점 $\omega_6$, $\omega_8$과 $\iota(\sqrt{3})$, $\iota(\sqrt{2})$를 작도하고, $\omega_6$, $\iota(\sqrt{2})$, $\omega_8$의 차수가 $2$의 거듭제곱이라는 것을 확인합니다.
