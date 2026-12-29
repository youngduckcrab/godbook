---
title: 다항식 방법
summary: 조합적 영점정리를 증명하고, 그것으로 서로 다른 두 원소의 합만 모은 집합의 크기에 관한 에르되시–하일브론 정리와 정육면체를 덮는 초평면의 개수에 관한 앨런–퓌레디 정리를 얻는다. 유한체의 거듭제곱의 합으로 셰발리–워닝 정리를 증명하고, 작은 체와 등차수열에서 정리들의 조건과 등호를 확인한다.
concepts:
  - combinatorial-nullstellensatz
  - erdos-heilbronn-theorem
  - hyperplanes-covering-the-cube
  - power-sums-over-a-finite-field
  - chevalley-warning-theorem
  - polynomial-method-examples
---

1단원에서는 집합의 원소를 주고받는 조작으로 [[cauchy-davenport-theorem|코시–대븐포트 정리]]를 증명했습니다. 이 단원은 같은 종류의 문제를 다항식으로 옮깁니다. 집합이 너무 작다고 가정하면 많은 점에서 $0$인 다항식을 만들 수 있고, 그 다항식의 계수 하나를 셈하면 모순이 나옵니다. 1단원과 그뢰브너 기저 강의 1단원의 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]], [[substitution-in-several-variables|여러 변수의 대입 준동형]], [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]을 먼저 읽는다고 가정합니다. 유한체에 관해서는 다항식환과 체 강의의 [[order-of-a-finite-field|유한체의 원소 개수]]를 씁니다. 2단원의 내용은 쓰지 않습니다.

[[combinatorial-nullstellensatz|조합적 영점정리]]는 한 변수 다항식의 근의 개수에 관한 사실을 여러 변수로 옮긴 것입니다. 전체 차수를 이루는 단항식 하나의 계수가 $0$이 아니면, 그 단항식의 지수보다 하나씩 많은 값으로 만든 상자 안에 $f$의 값이 $0$이 아닌 점이 있습니다. 뒤에서는 "상자 위에서 모두 $0$이면 그 계수가 $0$이다"라는 (2)의 꼴로 씁니다.

[[erdos-heilbronn-theorem|에르되시–하일브론 정리]]는 서로 다른 두 원소의 합만 모은 집합의 크기를 어림합니다. $a \ne b$라는 조건은 인수 $X - Y$ 하나로 적힙니다. 두 집합의 크기가 다르면 어림이 $1$만큼 좋아지는데, 계수에 크기의 차가 인수로 나타나기 때문입니다. 인수 $X - Y$를 빼고 같은 셈을 하면 코시–대븐포트 정리의 다른 증명이 됩니다. [[hyperplanes-covering-the-cube|정육면체를 덮는 초평면의 개수]]에서는 초평면이 일차식이 됩니다. 정육면체의 꼭짓점을 하나만 빼고 모두 덮으려면 차원만큼의 초평면이 필요합니다.

나머지 항목은 유한체에서 값을 모두 더하는 방법입니다. [[power-sums-over-a-finite-field|유한체의 거듭제곱의 합]]은 전체 차수가 낮은 다항식의 값을 모든 점에서 더하면 $0$이라는 것을 보입니다. [[chevalley-warning-theorem|셰발리–워닝 정리]]는 공통 영점에서 $1$, 다른 점에서 $0$인 다항식에 이것을 써서, 차수의 합이 변수의 수보다 작으면 공통 영점의 개수가 표수의 배수임을 얻습니다.

[[polynomial-method-examples|다항식 방법의 예]]는 이 정리들을 작은 경우에 대어 봅니다. 세 제곱의 합이 $0$인 점을 직접 세고, 1단원의 [[erdos-ginzburg-ziv-theorem|에르되시–긴즈부르크–지브 정리]]에서 소수인 경우를 다항식 두 개로 다시 증명하고, 에르되시–하일브론 정리의 어림이 등차수열에서 등호가 된다는 것을 확인합니다.
