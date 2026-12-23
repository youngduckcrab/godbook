---
title: j-함수와 영점의 개수
summary: 무게가 0 인 함수 𝗃 를 정의하고, 이 함수가 SL₂(ℤ) 의 궤도의 집합과 복소수 전체를 일대일로 잇는다는 것을 증명한다. 이것으로 모듈러 형식의 영점의 개수 공식을 적분 없이 얻고 𝐄₄ 와 𝐄₆ 의 영점을 모두 찾는다.
concepts:
  - j-function
  - invariant-functions-are-polynomials-in-j
  - non-real-values-of-j
  - j-function-is-bijective-on-orbits
  - multiplicity-of-j
  - valence-formula
  - zeros-of-e4-and-e6
---

$\infty$에서 유계인 무게 $0$의 모듈러 형식은 상수뿐이었습니다. 이 단원에서는 $\infty$에서 유계라는 조건을 조금 늦춥니다. $\mathbf{E}_4^3$과 $\mathbf{\Delta}$는 무게가 같으므로 몫 $\mathsf{j} = \mathbf{E}_4^3/\mathbf{\Delta}$는 $SL_2(\mathbb{Z})$로 옮겨도 값이 바뀌지 않습니다. 이것이 [[j-function|j-함수]]이고, $q^{-1} + 744 + 196884\,q + \cdots$로 시작합니다. 이런 함수는 사실상 이것 하나입니다. 값이 바뀌지 않고 $\infty$에서 $q$의 음의 거듭제곱 정도로만 커지는 정칙함수는 모두 [[invariant-functions-are-polynomials-in-j|j 의 다항식]]입니다.

가운데 세 항목은 방정식 $\mathsf{j}(z) = c$를 풉니다. 먼저 $c$가 실수가 아닐 때 [[non-real-values-of-j|기본 영역 안의 해가 정확히 하나]]라는 것을 보입니다. $c$를 움직여도 해의 개수가 바뀌지 않는다는 것이 핵심이고, 여기에 루셰 정리와 콤팩트성을 씁니다. 그다음 열린 사상 정리로 실수인 $c$까지 넓히면, [[j-function-is-bijective-on-orbits|j-함수는 궤도마다 다른 값을 갖고 모든 복소수를 값으로 갖습니다]]. 두 점이 같은 궤도에 있는지를 수 하나로 판정하게 된 것입니다. 해의 [[multiplicity-of-j|중복도]]는 그 점의 안정자의 크기로 정해져서, $i$와 동치인 점에서 $2$, $\rho$와 동치인 점에서 $3$, 그 밖의 점에서 $1$입니다.

끝의 두 항목은 모듈러 형식의 영점으로 돌아갑니다. 무게 $k$인 형식을 $12$제곱하고 $\mathbf{\Delta}^k$으로 나누면 무게가 $0$이 되어 $\mathsf{j}$의 다항식이 됩니다. 다항식을 일차식으로 인수분해하고 인수마다 영점을 하나씩 세면 [[valence-formula|영점의 개수 공식]]이 나옵니다. 무게가 $4$와 $6$이면 이 공식에 남는 자리가 없어서 [[zeros-of-e4-and-e6|E₄ 와 E₆ 의 영점]]이 모두 정해집니다.
