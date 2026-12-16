---
title: 작도할 수 있는 수의 체
summary: 작도할 수 있는 점이 정확히 실수부와 허수부를 작도할 수 있는 점이라는 것과, 두 점 사이의 거리를 실수축 위에 옮길 수 있다는 것을 보인다. 곱과 역수를 교점의 좌표로 직접 작도해 작도할 수 있는 점 전체 Con 이 켤레에 닫힌 ℂ 의 부분체라는 것을 증명하고, 0 이상인 실수의 제곱근을 원과 허수축의 교점으로 작도해 Con 이 모든 복소수 제곱근과 이차방정식의 근에 닫혀 있다는 것을 보인다. 그래서 점을 작도할 수 있는 것은 정확히 그 점이 ι(ℚ) 위의 이차 탑 안에 있을 때이고, Con 은 제곱근에 닫힌 ℂ 의 가장 작은 부분체이다. 작도할 수 있는 점과 그 좌표의 차수는 2 의 거듭제곱이고, Con 은 ι(ℚ) 의 대수적 확대이지만 유한 확대는 아니다.
concepts:
  - constructible-coordinates
  - constructible-numbers-form-a-field
  - square-roots-of-constructible-points
  - constructible-iff-in-a-quadratic-tower
  - degree-of-a-constructible-point
  - constructible-number-examples
---

이 단원은 1단원 "이차 확대와 이차 탑"과 2단원 "작도할 수 있는 점"을 먼저 읽는다고 가정합니다. 2단원은 작도할 수 있는 점이 이차 탑 안에 있다는 것, 곧 무엇을 작도할 수 없는지를 보였습니다. 이 단원은 반대 방향으로, 무엇을 작도할 수 있는지를 봅니다.

[[constructible-coordinates|작도할 수 있는 점과 그 좌표]]는 점 $z$가 작도할 수 있는 점인 것이 정확히 $\iota(\operatorname{Re} z)$와 $\iota(\operatorname{Im} z)$가 그런 점일 때라는 것을 보입니다. 또 작도할 수 있는 두 점 사이의 거리 $|b - a|$를 실수축 위의 점 $\iota(|b - a|)$로 옮깁니다. 그래서 실수에 관한 물음은 실수축 위의 점에 관한 물음이 되고, 실수 $x$의 부호를 바꾸거나 절댓값을 취하거나 허수축으로 옮겨도 작도할 수 있는지는 바뀌지 않습니다.

[[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]는 실수의 곱과 역수를 직선 두 개의 교점으로 작도합니다. 교점의 좌표를 직접 계산하므로 닮은 삼각형을 쓰지 않습니다. 앞 항목과 2단원의 기본 작도를 합치면 $\operatorname{Con}$은 켤레에 닫힌 $\mathbb{C}$의 부분체이고, $\iota(\mathbb{Q})$를 품습니다.

[[square-roots-of-constructible-points|작도할 수 있는 점의 제곱근]]은 $0$ 이상인 실수 $x$의 제곱근을 원 하나와 허수축의 교점으로 작도합니다. 1단원의 복소수의 제곱근 공식과 합치면 $\operatorname{Con}$은 모든 복소수 제곱근에 닫혀 있고, 계수가 $\operatorname{Con}$에 있는 이차방정식의 근도 $\operatorname{Con}$에 있습니다.

[[constructible-iff-in-a-quadratic-tower|작도 가능성과 이차 탑]]은 2단원의 한 방향에 반대 방향을 더합니다. 이차 탑의 각 단계는 이미 작도한 수의 제곱근을 붙이는 일이므로, 탑을 따라 올라가며 체 전체가 $\operatorname{Con}$ 안에 들어갑니다. 그래서 점 $z$를 작도할 수 있는 것은 정확히 $z$가 $\iota(\mathbb{Q})$ 위의 이차 탑 안에 있을 때이고, $\operatorname{Con}$은 제곱근에 닫힌 $\mathbb{C}$의 부분체 가운데 가장 작은 것입니다. 밑체를 $\operatorname{Con}$에 포함되는 다른 부분체로 바꿔도 같은 결론이 성립합니다.

[[degree-of-a-constructible-point|작도할 수 있는 점의 차수]]는 작도할 수 있는 점과 그 실수부, 허수부, 켤레, 절댓값의 $\iota(\mathbb{Q})$ 위의 차수가 $2$의 거듭제곱이라는 것을 모아 적고, 그 대우를 작도 문제에 쓰는 꼴로 둡니다. 또 $2$의 $2^k$제곱근을 써서 $\operatorname{Con}$이 $\iota(\mathbb{Q})$의 대수적 확대이지만 유한 확대는 아니라는 것을 보입니다. 차수가 $2$의 거듭제곱이라는 것은 필요조건이고, 이 강의는 그 일반적인 역을 다루지 않습니다.

[[constructible-number-examples|작도할 수 있는 수의 예]]는 분모에 근호가 있는 실수, 복소수 $1 + \sqrt{3}\, i$의 제곱근, 복이차방정식의 근이 작도할 수 있는 점이라는 것을 이 단원의 정리로 확인합니다. 작도 열을 늘어놓지 않고 사칙연산과 제곱근으로 쓰는 것만으로 판정합니다.
