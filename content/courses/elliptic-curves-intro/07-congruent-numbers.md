---
title: 합동수
summary: 세 변이 유리수인 직각삼각형의 넓이가 되는 자연수를 합동수라 하고, 합동수라는 것을 타원곡선 y² = x³ − n²x 의 유리수점으로 바꾸어 말한다. 빗변을 줄여 가는 페르마의 하강 논법으로 1 이 합동수가 아님을 보이고, 이 곡선의 유리 꼬임점이 네 개뿐임을 증명해 넓이가 같은 유리수 직각삼각형이 하나 있으면 무한히 많다는 것을 얻는다.
concepts:
  - congruent-number
  - congruent-number-curve
  - primitive-pythagorean-triples
  - one-is-not-a-congruent-number
  - doubles-on-congruent-number-curve
  - torsion-of-congruent-number-curve
  - infinitely-many-triangles
  - congruent-number-examples
---

[[congruent-number|합동수]]는 세 변의 길이가 모두 유리수인 직각삼각형의 넓이가 되는 자연수입니다. $6$은 $(3, 4, 5)$에서 바로 나오지만 $5$는 $(3/2, 20/3, 41/6)$처럼 분수 변을 써야 나옵니다. 변에 자연수를 곱해 분모를 없애면 "넓이가 $n$의 제곱수배인 정수 직각삼각형"의 문제가 되고, 두 변의 합과 차를 보면 "간격이 $n$인 유리수의 제곱 세 개"의 문제가 됩니다.

[[congruent-number-curve|합동수와 타원곡선]]은 이 오래된 문제를 이 강의의 말로 옮깁니다. 넓이가 $n$인 삼각형과 곡선 $y^2 = x^3 - n^2x$의 $y \ne 0$인 유리수점이 하나씩 짝을 이룹니다. 삼각형을 찾는 일이 점을 찾는 일이 되었으니, 이제 점의 덧셈을 쓸 수 있습니다.

그 전에 합동수가 아닌 수가 있다는 것부터 확인합니다. [[primitive-pythagorean-triples|원시 피타고라스 세 수]]는 두 변이 서로소인 정수 직각삼각형이 정확히 $(2rs,\ r^2 - s^2,\ r^2 + s^2)$ 꼴임을 보입니다. 증명의 핵심은 서로소인 두 자연수의 곱이 제곱수이면 둘 다 제곱수라는 사실이고, 이것은 6단원의 [[exponent-of-a-prime-in-a-rational-number|소수의 지수]]로 하는 제곱의 판정에서 나옵니다. [[one-is-not-a-congruent-number|1 은 합동수가 아니다]]는 이 매개화로 하강 논법을 씁니다. 넓이가 제곱수인 정수 직각삼각형이 있다면 넓이가 제곱수이면서 빗변이 더 짧은 것을 만들 수 있으므로, 빗변이 가장 짧은 것에서 시작하면 모순입니다. 이 부분은 타원곡선을 쓰지 않습니다.

다시 곡선으로 돌아옵니다. [[doubles-on-congruent-number-curve|합동수 곡선의 두 배인 점]]에서 삼각형의 점을 두 배 하면, 그 $x$좌표 $x'$에 대해 $x' - n$, $x'$, $x' + n$이 모두 유리수의 제곱입니다. 여기에 6단원의 [[torsion-points-are-integral|꼬임점의 좌표는 정수]]를 더하면 짝수와 홀수의 계산만으로 [[torsion-of-congruent-number-curve|합동수 곡선의 꼬임점]]이 정해집니다. 꼬임점은 무한원점과 $y = 0$인 세 점뿐입니다. 그래서 "$n$이 합동수이다"와 "이 곡선에 위수가 무한한 유리수점이 있다"는 같은 말이고, 이것은 8단원에서 유리수점의 군의 구조로 다시 읽게 됩니다.

위수가 무한한 점의 배수에서 [[infinitely-many-triangles|넓이가 같은 직각삼각형은 무한히 많다]]는 것이 나옵니다. 점이 다르다고 삼각형이 다르지는 않으므로 빗변을 견주어 확인합니다. [[congruent-number-examples|합동수의 예]]에서는 $5$, $6$, $7$, $13$ 등의 삼각형과 점을 손으로 계산합니다.

주어진 $n$이 합동수인지 판정하는 문제는 이 단원에서 풀지 않습니다. 스타인의 책(출처 항목 `stein-elementary-number-theory`, p.145)에 따르면, 터널(Tunnell)은 버치–스위너턴다이어 추측이 참이면 정수해의 개수를 세는 초등적인 방법으로 이것을 판정할 수 있음을 증명했습니다. 이 강의는 그 추측과 정리를 이름만 소개합니다.
