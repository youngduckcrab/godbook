---
title: 직선과 원에서 원으로의 연속 준동형
title_en: Continuous Homomorphisms from the Line and the Circle to the Circle
aliases: [원의 연속 준동형, 원의 지표, 직선의 지표, continuous characters of the circle, continuous homomorphisms of SO(2)]
kind: theorem
field: lie-groups
msc: ["22E15", "22B05"]
level: undergrad
summary: 덧셈군 ℝ 에서 원 𝕋 로의 연속 준동형은 t 를 exp(iλt) 로 보내는 것뿐이고, 𝕋 에서 𝕋 로의 연속 준동형은 정수 거듭제곱뿐이다. 그래서 𝔰𝔬(2) 의 리 대수 준동형 X ↦ cX 는 c 가 정수일 때만 SO(2) 의 연속 준동형에서 온다.
proof: full
requires: [unit-circle-parametrization, complex-field, complex-exponential-function, addition-law-of-complex-exponential, periodicity-of-trigonometric-functions, power-of-a-complex-number, power-in-a-group, group-homomorphism, group-isomorphism, homeomorphism, continuous-map, composition-of-continuous-maps, matrix-space-metric, matrix-exponential, one-parameter-subgroup, special-unitary-group, rotation-group, lie-algebra-of-a-matrix-group, lie-algebras-of-classical-groups, lie-algebra, continuous-homomorphism-of-matrix-groups, derivative-of-a-continuous-homomorphism, mathematical-induction, definition-of-pi]
sources:
  - ref: hall-groups-and-representations
    loc: "2장 Matrix Lie Groups, 8절 Exercises, 연습문제 16, p.25; 5장 Basic Representation Theory, 9.1소절 Examples, p.95; 10절 Exercises, 연습문제 7, p.97"
    checked: original
    note: "ℝ 에서 S¹ 으로의 리 군 준동형이 모두 e^{iax} 꼴임을 보이라는 문제이다((1)). 출처는 'Harder.' 라고 표시한다. 이 항목은 한 매개변수 부분군이 행렬 지수라는 정리를 1 × 1 행렬에 써서 얻는다. 5장 9.1소절은 x 를 e^{ix} 로 보내는 것이 S¹ 의 보편 피복이라고 적는다. 5장 연습문제 7 은 𝔰𝔬(3) 의 2차원 표현이 SO(3) 의 표현에서 오지 않는다는 것이고, 힌트는 e^X = I 인 X 를 쓰는 것이다. 반례 '군 준동형에서 오지 않는 리 대수 준동형' 의 논법과 같다."
  - ref: gorodnik-lie-groups
    loc: "1.3절 Lie-group homomorphisms, Corollary 1.13 다음의 문단, p.11; Theorem 1.15, p.11–12"
    checked: original
    note: "출처는 단일연결이 아닌 군에서는 리 대수 준동형이 군 준동형에서 오지 않을 수 있다는 예로 평면의 직교군 O₂(ℝ) 를 든다. 리 대수에서 θ 를 cθ 로 보내는 선형사상은 모두 리 대수 준동형이지만, 군 준동형에 대응하는 것은 c 가 정수일 때뿐이라고 적는다((3)). 반례 '군 준동형에서 오지 않는 리 대수 준동형' 은 c = 1/2 인 경우이다. Theorem 1.15 는 단일연결이면 언제나 온다는 정리이고, 이 항목은 다루지 않는다."
  - ref: etingof-lie-groups
    loc: "3.1절 A crash course on coverings, Example 3.2 의 1, 2, p.23; 3.2절 Coverings of Lie groups, Example 3.8, p.24"
    checked: original
    note: "z 를 zⁿ 으로 보내는 것이 원의 n겹 피복이고 x 를 e^{ix} 로 보내는 것이 ℝ 에서 원으로의 보편 피복이라는 예이다. Example 3.2 는 같은 두 함수를 군 구조를 말하지 않고 든다. (1)과 (2)의 함수와 같다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋]], 곧 절댓값이 $1$인 복소수의 곱셈군이고 $\mathbb{C}$의 부분공간 위상을 준다. $\mathbb{R}$는 덧셈군이고 보통의 위상을 준다. $\exp(it)$는 [[complex-exponential-function|복소 지수함수]]의 값이고, 정수 지수의 거듭제곱 $z^k$는 [[power-of-a-complex-number|복소수의 거듭제곱]]의 것이다. $\mathbb{R}$에서 $\mathbb{T}$로, $\mathbb{T}$에서 $\mathbb{T}$로의 연속 준동형은 연속인 [[group-homomorphism|군 준동형]]을 뜻한다. $\operatorname{SO}(2)$는 [[rotation-group|직교군과 회전군]], $\mathfrak{so}(2)$는 [[lie-algebras-of-classical-groups|고전적인 행렬군의 리 대수]], $\operatorname{Lie}(\varphi)$는 [[derivative-of-a-continuous-homomorphism|연속 준동형이 주는 리 대수 준동형]]의 것이다.

1. (직선에서 원으로) 실수 $\lambda$마다 $t$에서의 값이 $\exp(i\lambda t)$인 함수 $\mathbb{R} \to \mathbb{T}$는 연속 준동형이다. 거꾸로 $\chi : \mathbb{R} \to \mathbb{T}$가 연속 준동형이면, 모든 실수 $t$에서 $\chi(t) = \exp(i\lambda t)$인 실수 $\lambda$가 정확히 하나 있다.
2. (원에서 원으로) 정수 $k$마다 $z$에서의 값이 $z^k$인 함수 $\mathbb{T} \to \mathbb{T}$는 연속 준동형이다. 거꾸로 $\chi : \mathbb{T} \to \mathbb{T}$가 연속 준동형이면, 모든 $z \in \mathbb{T}$에서 $\chi(z) = z^k$인 정수 $k$가 정확히 하나 있다.
3. (평면의 회전군) 정수 $k$마다 $A$에서의 값이 $A^k$인 함수 $\operatorname{SO}(2) \to \operatorname{SO}(2)$는 [[continuous-homomorphism-of-matrix-groups|행렬군의 연속 준동형]]이고, 그 $\operatorname{Lie}$는 $X$를 $kX$로 보낸다. $\operatorname{SO}(2)$에서 $\operatorname{SO}(2)$로의 연속 준동형은 이것뿐이다. 실수 $c$에 대하여 $X$에서의 값이 $cX$인 함수 $\mathfrak{so}(2) \to \mathfrak{so}(2)$는 언제나 리 대수 준동형이지만, 이것이 $\operatorname{Lie}(\varphi)$인 연속 준동형 $\varphi : \operatorname{SO}(2) \to \operatorname{SO}(2)$가 있는 것은 정확히 $c$가 정수일 때이다.
4. (전단사인 것) (2)의 $z^k$이 단사인 것은 정확히 $k = 1$이거나 $k = -1$일 때이고, 이때 전단사이다. 따라서 $\mathbb{T}$에서 $\mathbb{T}$로의 전단사인 연속 준동형은 항등함수와 $z$를 $z^{-1} = \overline{z}$로 보내는 함수 둘뿐이다.
:::

:::english
Let $\mathbb{T}$ be the multiplicative group of complex numbers of absolute value $1$ with the subspace topology of $\mathbb{C}$, and let $\mathbb{R}$ be the additive group with its usual topology. A continuous homomorphism from $\mathbb{R}$ or $\mathbb{T}$ to $\mathbb{T}$ means a continuous group homomorphism.

1. (From the line to the circle) For every real $\lambda$, the function $\mathbb{R} \to \mathbb{T}$ with value $\exp(i\lambda t)$ at $t$ is a continuous homomorphism. Conversely, if $\chi : \mathbb{R} \to \mathbb{T}$ is a continuous homomorphism, there is exactly one real number $\lambda$ with $\chi(t) = \exp(i\lambda t)$ for every real $t$.
2. (From the circle to the circle) For every integer $k$, the function $\mathbb{T} \to \mathbb{T}$ with value $z^k$ at $z$ is a continuous homomorphism. Conversely, if $\chi : \mathbb{T} \to \mathbb{T}$ is a continuous homomorphism, there is exactly one integer $k$ with $\chi(z) = z^k$ for every $z \in \mathbb{T}$.
3. (The rotation group of the plane) For every integer $k$, the function $\operatorname{SO}(2) \to \operatorname{SO}(2)$ with value $A^k$ at $A$ is a continuous homomorphism of matrix groups, and its $\operatorname{Lie}$ sends $X$ to $kX$. These are the only continuous homomorphisms from $\operatorname{SO}(2)$ to $\operatorname{SO}(2)$. For every real $c$ the function $\mathfrak{so}(2) \to \mathfrak{so}(2)$ with value $cX$ at $X$ is a Lie algebra homomorphism, but there is a continuous homomorphism $\varphi : \operatorname{SO}(2) \to \operatorname{SO}(2)$ for which it is $\operatorname{Lie}(\varphi)$ if and only if $c$ is an integer.
4. (Bijective ones) The function $z^k$ in (2) is injective if and only if $k = 1$ or $k = -1$, and then it is bijective. Hence there are exactly two bijective continuous homomorphisms from $\mathbb{T}$ to $\mathbb{T}$: the identity function and the function sending $z$ to $z^{-1} = \overline{z}$.
:::

## 직관

둘레가 있는 원판에 실을 감는다고 생각해 봅시다. 끝없는 실(직선)은 원하는 빠르기로 감을 수 있습니다. 빠르기 $\lambda$는 어떤 실수여도 됩니다. 그런데 실이 아니라 고무 고리(원)를 원판에 씌우려면 한 바퀴 돌아 처음 자리로 왔을 때 고리도 맞물려야 하므로, 고리는 정수 번만 감길 수 있습니다. (1)과 (2)의 차이가 이것입니다.

(3)은 같은 말을 리 대수로 합니다. $\mathfrak{so}(2)$는 직선이므로 속도에 아무 실수 $c$나 곱할 수 있습니다. 군 $\operatorname{SO}(2)$는 한 바퀴 돌면 제자리로 돌아오므로, 속도에 $c$를 곱한 것이 군에서도 말이 되려면 한 바퀴가 온전한 바퀴 수로 가야 합니다. 연결인 군에서 나가는 준동형은 리 대수 준동형으로 정해지지만, 리 대수 준동형마다 군 준동형이 있는 것은 아닙니다.

## 증명

:::idea
원을 $1 \times 1$ 유니터리 행렬의 군으로 보면 (1)은 한 매개변수 부분군의 정리이다. (2)는 $\exp(it)$로 원을 직선에 펴서 (1)로 되돌리고, 한 바퀴 $2\pi$를 넣어 $\lambda$가 정수임을 안다.
:::

:::hint
$\chi : \mathbb{T} \to \mathbb{T}$가 연속 준동형이면 $t$에서의 값이 $\chi(\exp(it))$인 함수는 (1)의 꼴이다. $t = 2\pi$를 넣으면?
:::

:::proof
$h : \mathbb{T} \to \operatorname{U}(1)$은 $z$에서의 값이 $1 \times 1$ 행렬 $(z)$인 함수이다. $h$는 군의 동형사상이면서 위상동형사상이다([[special-unitary-group|유니터리 군과 특수 유니터리 군]]의 (3)).

**(1)의 증명.** $\exp((i\lambda t)) = (\exp(i\lambda t))$이므로([[matrix-exponential|행렬 지수]]의 (6)) $t$에서의 값이 $(\exp(i\lambda t))$인 함수는 [[one-parameter-subgroup|한 매개변수 부분군]]의 (1)에 의해 연속 준동형 $\mathbb{R} \to GL_1(\mathbb{C})$이다. 값이 $\operatorname{U}(1)$에 속하므로($|\exp(i\lambda t)| = 1$) $h$의 역함수를 합성하여 첫 문장을 얻는다.

거꾸로 $\chi$가 연속 준동형이면 $h \circ \chi$는 값이 $\operatorname{U}(1)$에 속하는 $GL_1(\mathbb{C})$의 한 매개변수 부분군이다. 한 매개변수 부분군의 (2)와 [[lie-algebra-of-a-matrix-group|행렬군의 리 대수]]의 (4)에 의해 모든 $t$에서 $(\chi(t)) = \exp(tX)$인 $X \in \operatorname{Lie}(\operatorname{U}(1))$이 정확히 하나 있다. $\operatorname{Lie}(\operatorname{U}(1)) = \mathfrak{u}(1) = \{(i\lambda) : \lambda \in \mathbb{R}\}$이므로(고전적인 행렬군의 리 대수의 (4)와 (7)의 (i)) $X = (i\lambda)$이고 $\chi(t) = \exp(i\lambda t)$이다. $X$가 하나뿐이므로 $\lambda$도 하나뿐이다.

**(2)의 증명.** $z, w \in \mathbb{T}$이면 $|z^k| = 1$이고 $(zw)^k = z^kw^k$이므로(복소수의 거듭제곱의 (4), (3)의 (ii)) $z$에서의 값이 $z^k$인 함수는 $\mathbb{T}$에서 $\mathbb{T}$로의 준동형이다. $B$에서의 값이 $B^k$인 함수 $\operatorname{U}(1) \to \operatorname{U}(1)$은 $k = 0$이면 상수함수이고, $k \ge 1$이면 곱이 연속이라는 것에서 $k$에 대한 귀납으로, $k \le -1$이면 역행렬이 연속이라는 것을 더 써서 연속이다([[matrix-space-metric|행렬 공간의 노름과 거리]]의 (4)의 (i), (iv)). $h(z)^k = h(z^k)$이므로 $h$로 옮기면 $z$에서의 값이 $z^k$인 함수도 연속이다.

거꾸로 $\chi : \mathbb{T} \to \mathbb{T}$가 연속 준동형이라 하자. (1)에서 $\lambda = 1$로 둔 연속 준동형을 합성하면 $t$에서의 값이 $\chi(\exp(it))$인 함수 $\mathbb{R} \to \mathbb{T}$는 연속 준동형이고, (1)에 의해 모든 $t$에서 $\chi(\exp(it)) = \exp(i\lambda t)$인 실수 $\lambda$가 있다. $t = 2\pi$로 두면 $\exp(2\pi i\lambda) = \chi(1) = 1$이므로 $2\pi\lambda \in 2\pi\mathbb{Z}$이고([[periodicity-of-trigonometric-functions|삼각함수의 주기]]의 (3)) $\lambda$는 정수이다. $k = \lambda$로 두자. $z \in \mathbb{T}$이면 $z = \exp(it)$인 실수 $t$가 있고(원 𝕋의 (4)), $\chi(z) = \exp(k(it)) = \exp(it)^k = z^k$이다([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (3)). 모든 $z$에서 $z^k = z^l$인 정수 $l$이 또 있으면 모든 $t$에서 $\exp(ikt) = \exp(ilt)$이므로 (1)의 유일성에 의해 $k = l$이다.

**(3)의 증명.** $j : \mathbb{T} \to \operatorname{SO}(2)$를 직교군과 회전군의 (4)의 (i)의 함수라 하자. $j$는 군의 동형사상이면서 위상동형사상이다. 정수 $k$와 $z \in \mathbb{T}$에서 $j(z^k) = j(z)^k$이므로([[power-in-a-group|군의 거듭제곱]], 군 준동형의 (3)) $A$에서의 값이 $A^k$인 함수는 (2)의 함수의 앞뒤에 $j^{-1}$과 $j$를 합성한 것이고, 따라서 연속 준동형이다. $\varphi : \operatorname{SO}(2) \to \operatorname{SO}(2)$가 연속 준동형이면 $j^{-1} \circ \varphi \circ j$는 $\mathbb{T}$에서 $\mathbb{T}$로의 연속 준동형이므로 (2)에 의해 값이 $z^k$인 정수 $k$가 있고 $\varphi(A) = A^k$이다. $X \in \mathfrak{so}(2)$이고 $t$가 실수이면, $t$에서의 값이 $\exp(tX)$인 함수가 준동형이므로 $\exp(tX)^k = \exp(tkX)$이고 $\operatorname{Lie}(\varphi)X = kX$이다(연속 준동형이 주는 리 대수 준동형의 (1)).

$\mathfrak{so}(2)$는 $1$차원이므로(고전적인 행렬군의 리 대수의 (7)의 (ii)) 가환이고([[lie-algebra|리 대수]]의 (3)), $X$에서의 값이 $cX$인 선형사상은 괄호를 지킨다. 이것이 $\operatorname{Lie}(\varphi)$이면 어떤 정수 $k$에서 모든 $X \in \mathfrak{so}(2)$에 대하여 $cX = kX$이고, $\mathfrak{so}(2) \ne \{O\}$이므로 $c = k$이다. $c$가 정수이면 $\varphi(A) = A^c$를 잡는다.

**(4)의 증명.** $z^1 = z$와 $z^{-1}$은 각각 자기 자신이 역함수이므로 전단사이다. $k = 0$이면 $1$과 $-1$의 값이 모두 $1$이다. $|k| \ge 2$이면 $\zeta = \exp(2\pi i/k)$에서 $\zeta^k = \exp(2\pi i) = 1$이고, $2\pi/k \notin 2\pi\mathbb{Z}$이므로 $\zeta \ne 1$이다. 두 경우 모두 단사가 아니다. $z \in \mathbb{T}$이면 $z^{-1} = \overline{z}$이고(원 𝕋의 (1)), (2)에 의해 연속 준동형은 모두 $z^k$ 꼴이므로 마지막 문장이 성립한다.
:::

## 예시와 반례

:::example[평면의 회전을 세 배로]
$A \in \operatorname{SO}(2)$가 각이 $\theta$인 회전이면 $A^3$은 각이 $3\theta$인 회전입니다. $\operatorname{Lie}$는 $X$를 $3X$로 보내는 전단사이지만, $A$에서 $A^3$으로 가는 함수의 핵은 각이 $0$, $2\pi/3$, $4\pi/3$인 회전 셋입니다.
:::

:::example[원에서 단위 사원수로]
$z$에서의 값이 $\begin{pmatrix} z^k & 0 \\ 0 & z^{-k} \end{pmatrix}$인 함수 $\mathbb{T} \to \operatorname{SU}(2)$는 정수 $k$마다 연속 준동형입니다. 대각선에 놓인 두 성분이 모두 (2)의 꼴입니다.
:::

:::counterexample[원으로 내려오지 않는 직선의 준동형]
$t$에서의 값이 $\exp(it/2)$인 함수는 $\mathbb{R}$에서 $\mathbb{T}$로의 연속 준동형입니다. 이것이 연속 준동형 $\chi : \mathbb{T} \to \mathbb{T}$에 대하여 $\chi(\exp(it))$라면 $t = 2\pi$에서 $\chi(1) = \exp(i\pi) = -1$이어야 하는데 $\chi(1) = 1$입니다. 각을 반으로 나누는 일은 원에서 정할 수 없습니다.
:::

:::counterexample[군 준동형에서 오지 않는 리 대수 준동형]
$X$에서의 값이 $\frac{1}{2}X$인 함수 $\mathfrak{so}(2) \to \mathfrak{so}(2)$는 리 대수의 동형사상이지만, (3)에 의해 $\operatorname{SO}(2)$의 어떤 연속 준동형의 $\operatorname{Lie}$도 아닙니다. $R = \begin{pmatrix} 0 & -2\pi \\ 2\pi & 0 \end{pmatrix}$이면 $\exp(R) = I_2$인데 $\exp(\frac{1}{2}R) = -I_2$이기 때문입니다.
:::

## 확인 질문

:::check[$\mathbb{T}$에서 덧셈군 $\mathbb{R}$로의 연속 준동형에는 무엇이 있는가?]
모든 값이 $0$인 것뿐입니다. $\chi : \mathbb{T} \to \mathbb{R}$이 연속 준동형이면, $\mathbb{T}$가 콤팩트하므로 $\chi$의 값은 유계입니다. $\chi(z) \ne 0$이면 $\chi(z^k) = k\chi(z)$가 $k$에 따라 얼마든지 커지므로 어긋납니다.
:::

:::check[$z$에서의 값이 $z^k$인 준동형은 언제 전사인가?]
$k \ne 0$이면 전사입니다. $\exp(i\theta) = \exp(i\theta/k)^k$이기 때문입니다. $k = 0$이면 상이 $\{1\}$이므로 전사가 아닙니다. (4)와 견주면, $|k| \ge 2$일 때 전사이지만 단사가 아닙니다.
:::
