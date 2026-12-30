---
title: 에르미트 상수와 이차형식의 축소
summary: 가장 짧은 벡터의 길이와 여부피의 비를 에르미트 상수로 정하고 4차원까지 그 값을 구한다. 평면 격자의 가우스 축소 기저에서 시작해 정수 계수 이항이차형식의 류가 유한함을 보이고, 모델 부등식으로 차원을 올려 6차원까지의 유니모듈러 격자를 모두 찾는다.
concepts: [hermite-constant, gauss-reduced-basis-in-the-plane, reduced-binary-quadratic-forms, triangle-covering-lemma, hermite-constant-in-dimension-three, mordell-inequality, hermite-constant-in-dimension-four-and-small-unimodular-lattices, reduction-examples]
---

앞 단원에서 민코프스키의 정리는 격자의 가장 짧은 벡터가 얼마나 길 수 있는지에 한계를 주었습니다. 이 단원은 그 한계를 얼마나 좋게 할 수 있는지를 묻습니다. 길이의 제곱을 여부피의 알맞은 거듭제곱으로 나누면 격자를 늘이거나 돌려도 변하지 않는 수가 되고, 이 수의 상한이 [[hermite-constant|에르미트 상수]]입니다. 양의 정부호 이차형식이 정수점에서 갖는 가장 작은 값을 묻는 것과 같은 물음입니다.

평면에서는 답이 완전합니다. [[gauss-reduced-basis-in-the-plane|가우스 축소 기저]]는 차례로 가장 짧은 두 벡터로 된 기저이고, 두 부등식만 확인하면 알아볼 수 있습니다. 여기서 $2$차원의 에르미트 상수가 나오고 육각 격자가 그 값을 갖는 하나뿐인 모양임을 압니다. 같은 부등식을 정수 계수 이차형식에 쓰면 [[reduced-binary-quadratic-forms|축소형식]]이 되어, 겉모습이 다른 두 형식이 변수를 바꾸어 같아지는지를 판정할 수 있습니다.

$3$차원 격자는 평면 격자를 층층이 쌓은 것으로 봅니다. 위층의 점이 아래층의 오목한 곳보다 깊이 내려갈 수 없다는 것을 [[triangle-covering-lemma|삼각형의 외접원]]으로 재면 [[hermite-constant-in-dimension-three|3차원의 에르미트 상수]]가 나옵니다.

그다음 차원으로는 [[mordell-inequality|모델 부등식]]이 데려다줍니다. 쌍대 격자의 짧은 벡터에 수직인 초평면으로 격자를 자르면 한 차원 낮은 문제가 됩니다. $4$차원에서는 이 한계가 꼭 맞아 값이 정해지고, $6$차원까지는 한계가 $2$보다 작습니다. 그것만으로 [[hermite-constant-in-dimension-four-and-small-unimodular-lattices|6차원까지의 유니모듈러 격자]]가 모두 $\mathbb{Z}^n$과 같은 모양임이 드러납니다. [[reduction-examples|끝의 예]]에서는 큰 수로 된 기저를 손으로 줄이고, 축소형식으로 두 제곱수의 합을 찾습니다.
