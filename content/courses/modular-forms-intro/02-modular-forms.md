---
title: q-전개와 모듈러 형식
summary: 상반평면 위의 주기함수를 q = exp(2πiz) 의 멱급수로 쓰는 법을 증명하고, 무게 k 인 모듈러 형식과 첨점 형식을 정의한다. 형식들의 합과 곱, 영점이 궤도를 따라 어떻게 놓이는지를 보고, 무게가 0 인 모듈러 형식은 상수함수뿐임을 증명한다.
concepts:
  - q-expansion
  - operations-on-q-expansions
  - weight-k-transformation
  - modular-form
  - products-of-modular-forms
  - zeros-of-modular-forms-along-orbits
  - weight-zero-modular-forms-are-constant
---

앞 단원에서 상반평면 $\mathfrak{H}$와 그 위의 $SL_2(\mathbb{Z})$의 작용을 준비했습니다. 이 단원에서는 그 위의 함수를 다룹니다. 모듈러 형식은 $S$와 $T$ 두 행렬에 대한 등식과, 허수부가 큰 곳에서 유계라는 조건으로 정하는 정칙함수입니다.

먼저 $T$에 대한 등식 $f(z + 1) = f(z)$만 봅니다. [[q-expansion|주기함수의 q-전개]]는 이런 함수를 $q = \exp(2\pi i z)$의 함수로 바꾸고, 허수부가 큰 곳에서 유계이면 $q$의 멱급수로 쓸 수 있음을 증명합니다. [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]는 합과 곱, 미분, $z$를 $Nz$로 바꾸기가 계수를 어떻게 바꾸는지를 모아 둡니다. 모듈러 형식에서 수에 관한 정보를 읽는 곳이 이 계수들입니다.

다음으로 $S$에 대한 등식을 더합니다. [[weight-k-transformation|무게 k 의 변환]]은 $f(\gamma \cdot z)$에 $(cz + d)^{-k}$을 곱하는 일이고, 두 행렬의 곱과 잘 맞습니다. 그래서 $S$와 $T$에서 등식을 확인하면 $SL_2(\mathbb{Z})$의 모든 원소에서 등식이 따라 나옵니다. 이것으로 [[modular-form|모듈러 형식과 첨점 형식]]을 정의합니다. 이 단원에서 실제로 보여 줄 수 있는 모듈러 형식은 상수함수와 영함수뿐입니다. 다른 예는 다음 단원에서 만듭니다.

[[products-of-modular-forms|모듈러 형식의 공간과 곱]]에서는 무게가 같은 형식 전체가 $\mathbb{C}$ 위의 벡터공간이고, 곱하면 무게가 더해진다는 것을 봅니다. [[zeros-of-modular-forms-along-orbits|모듈러 형식의 영점과 궤도]]에서는 영점이 궤도 단위로 나타나고 그런 궤도가 유한 개뿐임을 증명합니다.

끝으로 [[weight-zero-modular-forms-are-constant|무게 0 인 모듈러 형식은 상수]]라는 정리를 증명합니다. 짧은 정리이지만 쓰임이 넓습니다. 무게가 같은 두 형식의 비가 정칙이고 $\infty$에서 유계이면 그 비는 상수입니다. 두 형식 사이의 등식을 이 방법으로 증명하게 됩니다.
