---
title: 이상적분으로 정한 함수의 편도함수
title_en: Partial Derivatives of Functions Defined by Improper Integrals
aliases: [이상적분 기호 아래의 편미분, 매개변수가 있는 이상적분의 미분, 국소적으로 지배되는 핵, differentiation under the improper integral sign, locally dominated kernel]
kind: theorem
field: real-analysis
msc: ["26B05", "26A42", "35A09"]
level: undergrad
summary: "K(x, y) 의 절댓값이 점마다 그 둘레에서 이상적분이 수렴하는 함수 v(y) 로 눌리면 F(x) = ∫K(x, y)dy 는 연속이다. x 에 대한 편도함수들도 그렇게 눌리면 적분 기호 아래에서 편미분할 수 있고, 선형 편미분방정식의 해를 y 에 대하여 적분한 것도 해이다. 닫힌구간의 끝점을 포함한 한 변수 꼴도 진술한다."
requires: [mathematical-induction, absolute-value, order-properties-of-reals, family-of-sets, real-number-arithmetic, exponential-function, cosine-and-sine, derivatives-of-cosine-and-sine, finite-set, linearity-of-the-integral, metric-space, open-ball, euclidean-metric-on-rn, metric-space-examples, continuous-map, improper-integral-of-complex-valued-function, partial-derivative, partial-differential-equation, open-set-in-metric-space, interval, derivative, continuously-differentiable, k-times-continuously-differentiable, termwise-partial-differentiation-of-series, swapping-improper-integrals, closed-interval-is-compact, continuous-image-of-compact, continuous-on-compact-is-uniformly-continuous, uniform-convergence, uniform-limit-of-continuous-maps, subspace-and-continuity, compact-space, fundamental-theorem-of-calculus-first-form, max-metric-and-product-topology, oriented-integral, fundamental-theorem-of-calculus-second-form, exponential-power-series, p-integrals]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.1절 Differentiation under the integral, Theorem 9.1.1 과 증명 (p.65–66), Exercise 9.1.2, 9.1.5 (p.68), 9.1.6, 9.1.7 (p.69), 9.1.8 (p.70)"
    checked: original
    note: "출처의 정리는 닫힌 직사각형 위의 함수와 닫힌구간 위의 적분에 대한 라이프니츠 규칙이고, 증명은 고른 연속과 평균값 정리로 차분몫이 고르게 수렴함을 보인다. 이 항목은 적분 구간을 이상적분의 구간으로 바꾸고, 고른 연속 대신 국소적인 지배를 가정한다. 증명도 달라서, 도함수의 이상적분을 매개변수에 대하여 적분하고 순서를 바꾼 뒤 미적분의 기본정리를 쓴다. Exercise 9.1.5 는 [0, 1] 위의 적분에서 매개변수가 ℝⁿ 의 열린집합을 움직이는 꼴이고, Exercise 9.1.8 은 유계인 열린구간 위에서 f 와 편도함수가 유계이고 연속이면 되는 꼴이다. 뒤의 것은 누르는 함수 v 가 상수인 경우에 해당한다. Exercise 9.1.2 는 어떤 구간 밖에서 0 인 g 에 대하여 ∫h(y)g(x − y)dy 가 미분가능함을 보이게 한다. Exercise 9.1.6 과 9.1.7 은 편도함수가 모든 점에 있지만 연속이 아닌 함수에서 y = 0 일 때 적분과 미분을 바꾼 식이 깨지는 반례를 계산하게 한다."
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Cauchy Problem 절, One Dimensional Heat (Diffusion) Equation 소절, heat.tex:69–73, 145–157; Non-homogeneous Heat Equation, Diffusion with a Source 소절, heat.tex:251–262"
    checked: original
    note: "첫째 자리(69–73)는 열방정식의 해 K 로 만든 이상적분 ∫K(x−y, t)f(y)dy 도 해라고 적고 'if proper convergence conditions are assumed' 라고 단서를 단다. 145–157 은 t ≥ T > 0 에서 핵과 그 편도함수에 f(y) 를 곱한 것의 절댓값이 C|f(y)| 로 눌리고 f 가 L¹ 의 함수이므로 적분과 미분을 바꿀 수 있다고 하면서 다른 책을 인용한다. 이 항목의 (6)은 그 논법에서 필요한 조건을 국소적인 지배로 정해 진술한 것이고, T 를 정한 것이 (1)의 열린 덮개에 해당한다. 셋째 자리(251–262)는 같은 교환을 르베그 적분의 지배 수렴 정리로 한다. 이 항목은 연속함수의 이상적분만으로 진술하고 증명한다."
  - ref: laugesen-harmonic-analysis
    loc: "15장 Fourier integrals: summability in norm, Example 15.5 (p.90), Connection to PDEs, 1 (p.93)"
    checked: original
    note: "출처는 e^{−|ξ|/ω}e^{iξx} 의 적분으로 푸아송 핵 P_ω 를 정하고, 1/ω 를 새 좌표로 읽으면 P_ω 와 f 의 합성곱이 반공간에서 라플라스 방정식을 푼다는 것을 적분 안에서 미분해 보인다. 예시 '지수함수와 코사인의 곱을 적분해 얻는 조화함수'의 F 는 d = 1 일 때 ω = 1/x₂ 로 둔 푸아송 핵의 x₁ 에서의 값의 π 배이고, 적분 안에서 두 번 미분해 조화함수임을 보이는 방법도 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$(X, d_X)$는 [[metric-space|거리공간]]이고 $B(p, r)$는 그 [[open-ball|열린 공]]이다. $\mathbb{R}$과 그 부분집합에는 보통 거리를, $\mathbb{R}^n$과 그 부분집합에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고, $X \times J$에는 [[metric-space-examples]]의 (4)의 최대 거리
$$
\max\{d_X(x, x'), |y - y'|\}
$$
를 준다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. $J$는 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 뜻으로 이상적분의 구간이고(예를 들어 $\mathbb{R}$, $[0, \infty)$, $(0, 1]$), 국소 적분가능, 실함수의 이상적분 $\int_J$, 그 수렴과 절대수렴도 그 항목의 것이다. 편도함수 $\partial_j$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 번호 열과 $\partial_\alpha$, 편도함수의 목록, 선형 미분 연산자와 해는 [[partial-differential-equation|편미분방정식과 고전적 해]]의 것이다. 함수 $K : X \times J \to \mathbb{R}$와 $y \in J$에 대하여, $x$에서의 값이 $K(x, y)$인 함수 $X \to \mathbb{R}$를 $K^y$로 쓴다.

**국소적으로 지배되는 함수.** 함수 $K : X \times J \to \mathbb{R}$가 $X$에서 **국소적으로 지배된다**(locally dominated)는 것은 정확히, $X$의 모든 점 $p$에 대하여 양수 $r$과 국소 적분가능한 함수 $v : J \to \mathbb{R}$가 있어 $\int_J v$가 수렴하고, $B(p, r)$의 모든 점 $x$와 $J$의 모든 점 $y$에서
$$
|K(x, y)| \le v(y)
$$
일 때이다. $r$과 $v$는 $p$에 따라 달라도 된다.

다음이 성립한다. (5)–(7)에서 $G$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이다.

1. (열린 덮개로 판정) $K : X \times J \to \mathbb{R}$이고, $\mathcal{U}$가 $X$의 열린집합들의 집합이며 $\bigcup \mathcal{U} = X$라 하자. 모든 $U \in \mathcal{U}$에 대하여, 이상적분이 수렴하는 국소 적분가능한 $v : J \to \mathbb{R}$가 있어 $U$의 모든 점 $x$와 $J$의 모든 점 $y$에서 $|K(x, y)| \le v(y)$이면, $K$는 $X$에서 국소적으로 지배된다.
2. (닫힌구간 위의 적분의 연속) $c < d$이고 $K : X \times [c, d] \to \mathbb{R}$가 연속이면, $X$의 모든 점 $x$에서 $y$에서의 값이 $K(x, y)$인 함수는 $[c, d]$에서 연속이고
   $$
   H(x) = \int_c^d K(x, y)\,dy
   $$
   로 정한 함수 $H : X \to \mathbb{R}$는 연속이다. 여기서는 지배되는 조건이 필요 없다.
3. (이상적분의 연속) $K : X \times J \to \mathbb{R}$가 연속이고 $X$에서 국소적으로 지배되면, $X$의 모든 점 $x$에서 $\int_J K(x, y)\,dy$는 절대수렴하고
   $$
   F(x) = \int_J K(x, y)\,dy
   $$
   로 정한 함수 $F : X \to \mathbb{R}$는 연속이다.
4. (한 변수, 끝점 포함) $I$가 점을 둘 이상 갖는 [[interval|구간]]이고 $K : I \times J \to \mathbb{R}$가 함수라 하자. 다음을 가정한다.
   - (a) $J$의 모든 $y$에서 $K^y : I \to \mathbb{R}$는 [[derivative|미분가능]]하다. $I$의 원소인 끝점에서도 그렇다. $D(x, y) = (K^y)'(x)$로 정한 $D : I \times J \to \mathbb{R}$는 연속이고 $I$에서 국소적으로 지배된다.
   - (b) $y$에서의 값이 $K(x_0, y)$인 함수가 $J$에서 국소 적분가능하고 $\int_J K(x_0, y)\,dy$가 수렴하는 $x_0 \in I$가 있다.

   그러면 $I$의 모든 $x$에서 $y$에서의 값이 $K(x, y)$인 함수는 $J$에서 국소 적분가능하고 $F(x) = \int_J K(x, y)\,dy$는 수렴한다. 이렇게 정한 $F : I \to \mathbb{R}$는 [[continuously-differentiable|연속미분가능]]하고, $I$의 모든 $x$에서(끝점에서도)
   $$
   F'(x) = \int_J D(x, y)\,dy
   $$
   이며 오른쪽은 절대수렴한다.
5. (한 좌표에 대한 편미분) $K : G \times J \to \mathbb{R}$가 함수이고 $j \in \{1, \dots, n\}$이라 하자. $G$의 모든 점 $x$에서 $y$에서의 값이 $K(x, y)$인 함수가 $J$에서 국소 적분가능하고 이상적분이 수렴하며, 모든 $y \in J$와 $x \in G$에서 $\partial_j K^y(x)$가 있고, $D(x, y) = \partial_j K^y(x)$로 정한 $D : G \times J \to \mathbb{R}$가 연속이고 $G$에서 국소적으로 지배된다고 하자. 그러면 $F(x) = \int_J K(x, y)\,dy$로 정한 $F : G \to \mathbb{R}$에 대하여 $G$의 모든 점 $x$에서 $\partial_j F(x)$가 있고
   $$
   \partial_j F(x) = \int_J \partial_j K^y(x)\,dy
   $$
   이며, $\partial_j F : G \to \mathbb{R}$는 연속이다.
6. (편도함수의 목록과 선형 방정식) $\mathcal{A}$가 편도함수의 목록이고 $K : G \times J \to \mathbb{R}$가 함수라 하자. 모든 $y \in J$와 $\alpha \in \mathcal{A}$에서 $\partial_\alpha K^y$가 $G$에서 있고, $K_\alpha(x, y) = \partial_\alpha K^y(x)$로 정한 $K_\alpha : G \times J \to \mathbb{R}$가 연속이며 $G$에서 국소적으로 지배된다고 하자. 그러면 $F(x) = \int_J K(x, y)\,dy$로 정한 $F : G \to \mathbb{R}$는 $G$에서 $\mathcal{A}$의 편도함수를 연속으로 갖고, 모든 $\alpha \in \mathcal{A}$와 $G$의 모든 점 $x$에서
   $$
   \partial_\alpha F(x) = \int_J \partial_\alpha K^y(x)\,dy
   $$
   이며 오른쪽은 절대수렴한다. $L$이 목록 $\mathcal{A}$를 갖는 $G$ 위의 선형 미분 연산자이면 $G$의 모든 점 $x$에서 $LF(x) = \int_J LK^y(x)\,dy$이다. 특히 모든 $y \in J$에서 $K^y$가 $G$에서 $Lu = 0$의 해이면 $F$도 그렇다.
7. ($m$번 연속미분가능) $m$이 $0$ 이상인 정수이고 (6)의 가정이 길이가 $m$ 이하인 번호 열 전체의 목록 $\mathcal{A}^{\le m}$에서 성립하면, $F$는 $m$번 [[k-times-continuously-differentiable|연속미분가능]]하다.
:::

:::english
$(X, d_X)$ is a metric space with open balls $B(p, r)$; $J$ is an interval of improper integration (for example $\mathbb{R}$, $[0, \infty)$, $(0, 1]$), and $X \times J$ carries the maximum metric. Index words, lists of partial derivatives, linear differential operators and solutions are those of the entry on partial differential equations and classical solutions. For $K : X \times J \to \mathbb{R}$ and $y \in J$, $K^y : X \to \mathbb{R}$ is the function with $K^y(x) = K(x, y)$.

**Locally dominated functions.** A function $K : X \times J \to \mathbb{R}$ is **locally dominated** on $X$ exactly when for every $p \in X$ there are $r > 0$ and a locally integrable $v : J \to \mathbb{R}$ with $\int_J v$ convergent such that $|K(x, y)| \le v(y)$ for all $x \in B(p, r)$ and $y \in J$. Both $r$ and $v$ may depend on $p$.

In (5)–(7), $G$ is an open set of $\mathbb{R}^n$.

1. (Criterion by an open cover) Let $K : X \times J \to \mathbb{R}$ and let $\mathcal{U}$ be a set of open sets of $X$ with $\bigcup \mathcal{U} = X$. If for every $U \in \mathcal{U}$ there is a locally integrable $v : J \to \mathbb{R}$ with convergent improper integral such that $|K(x, y)| \le v(y)$ for all $x \in U$, $y \in J$, then $K$ is locally dominated on $X$.
2. (Integrals over a closed interval) If $c < d$ and $K : X \times [c, d] \to \mathbb{R}$ is continuous, then for every $x \in X$ the function of $y$ with value $K(x, y)$ is continuous on $[c, d]$, and $H : X \to \mathbb{R}$, $H(x) = \int_c^d K(x, y)\,dy$, is continuous. No domination is needed here.
3. (Continuity of the improper integral) If $K : X \times J \to \mathbb{R}$ is continuous and locally dominated on $X$, then $\int_J K(x, y)\,dy$ converges absolutely for every $x \in X$, and $F : X \to \mathbb{R}$, $F(x) = \int_J K(x, y)\,dy$, is continuous.
4. (One variable, endpoints included) Let $I$ be an interval with at least two points and $K : I \times J \to \mathbb{R}$ a function. Assume (a) for every $y \in J$ the function $K^y : I \to \mathbb{R}$ is differentiable, also at the endpoints belonging to $I$, and $D : I \times J \to \mathbb{R}$, $D(x, y) = (K^y)'(x)$, is continuous and locally dominated on $I$; (b) there is $x_0 \in I$ such that the function of $y$ with value $K(x_0, y)$ is locally integrable on $J$ and $\int_J K(x_0, y)\,dy$ converges. Then for every $x \in I$ the function of $y$ with value $K(x, y)$ is locally integrable on $J$ and $F(x) = \int_J K(x, y)\,dy$ converges; $F : I \to \mathbb{R}$ is continuously differentiable, and $F'(x) = \int_J D(x, y)\,dy$ for every $x \in I$, endpoints included, the right-hand side converging absolutely.
5. (Partial derivative in one coordinate) Let $K : G \times J \to \mathbb{R}$ be a function and $1 \le j \le n$. Suppose that for every $x \in G$ the function of $y$ with value $K(x, y)$ is locally integrable on $J$ with convergent improper integral, that $\partial_j K^y(x)$ exists for all $y \in J$ and $x \in G$, and that $D : G \times J \to \mathbb{R}$, $D(x, y) = \partial_j K^y(x)$, is continuous and locally dominated on $G$. Then for $F(x) = \int_J K(x, y)\,dy$ the partial derivative $\partial_j F(x)$ exists and equals $\int_J \partial_j K^y(x)\,dy$ for every $x \in G$, and $\partial_j F : G \to \mathbb{R}$ is continuous.
6. (Lists of partial derivatives and linear equations) Let $\mathcal{A}$ be a list of partial derivatives and $K : G \times J \to \mathbb{R}$ a function. Suppose that for all $y \in J$ and $\alpha \in \mathcal{A}$, $\partial_\alpha K^y$ exists on $G$, and that $K_\alpha : G \times J \to \mathbb{R}$, $K_\alpha(x, y) = \partial_\alpha K^y(x)$, is continuous and locally dominated on $G$. Then $F(x) = \int_J K(x, y)\,dy$ has the partial derivatives of $\mathcal{A}$ continuously on $G$, and $\partial_\alpha F(x) = \int_J \partial_\alpha K^y(x)\,dy$ for all $\alpha \in \mathcal{A}$ and $x \in G$, with absolute convergence. If $L$ is a linear differential operator on $G$ with list $\mathcal{A}$, then $LF(x) = \int_J LK^y(x)\,dy$ for every $x \in G$. In particular, if every $K^y$ is a solution of $Lu = 0$ on $G$, then so is $F$.
7. ($m$ times continuously differentiable) If $m \ge 0$ is an integer and the hypotheses of (6) hold for the list $\mathcal{A}^{\le m}$ of all index words of length at most $m$, then $F$ is $m$ times continuously differentiable.
:::

## 직관

적분은 연속으로 늘어선 것들의 합이므로, 이 항목은 [[termwise-partial-differentiation-of-series|급수의 항별 편미분]]에서 번호 $k$를 실수 $y$로, 수렴하는 급수 $(M_k)$를 이상적분이 수렴하는 함수 $v$로 바꾼 것입니다. 선형 편미분방정식의 해가 매개변수 $y$마다 하나씩 있으면, 그 해들을 $y$에 대하여 적분해 새로운 해를 만듭니다((6)).

적분 구간이 닫힌구간이면 연속만으로 충분하지만((2)), 이상적분에서는 끝 쪽이 문제입니다. $x$를 조금 움직였을 때 끝 쪽의 넓이가 갑자기 커질 수 있기 때문입니다. $x$에 기대지 않는 함수 $v$ 하나가 $p$ 둘레의 모든 $x$에 대하여 끝 쪽을 한꺼번에 눌러 주면 이런 일이 없습니다. 연속과 미분은 점 둘레의 일이므로 $v$를 점마다 따로 잡아도 됩니다.

미분에서는 도함수 $D$를 누르는 것이 핵심이고, $K$ 자신은 한 점 $x_0$에서 적분이 수렴하기만 하면 됩니다((4)의 (b)). $K(x, y)$는 $K(x_0, y)$에 $D$를 $x_0$에서 $x$까지 적분한 것을 더한 것이므로, 나머지 $x$에서의 수렴은 따라옵니다.

(3)에서 $X$는 아무 거리공간이어도 되고 (4)에서 $I$는 끝점을 가져도 됩니다. 그래서 시각 $0$까지, 또는 경계까지 연속인지를 같은 정리로 볼 수 있습니다.

## 증명

:::idea
연속은 닫힌구간 위의 적분으로 고르게 어림해서 얻습니다. 미분은 차분몫의 극한을 직접 다루지 않고, $\int_J D(t, y)\,dy$를 $t$에 대하여 적분한 뒤 순서를 바꾸어 $F(x) - F(x_0)$을 얻고 미적분의 기본정리를 씁니다.
:::

:::hint
$x_0 < x$일 때 $\int_{x_0}^{x} D(t, y)\,dt = K(x, y) - K(x_0, y)$입니다. 양쪽을 $y$에 대하여 적분하고, 왼쪽에서 [[swapping-improper-integrals|두 이상적분의 순서 바꾸기]]의 (1)을 쓰려면 $[x_0, x]$ 전체에서 $D$를 누르는 $v$ 하나가 필요합니다. 닫힌구간의 콤팩트성으로 얻으세요.
:::

:::proof
"이상 ($n$)"은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 번호이다. 실함수 $g$에는 그 항목의 결과를 $\iota \circ g$에 쓰고 이상 (2)로 실수의 등식과 부등식으로 옮긴다. 정의에서 $|K(x, y)| \le v(y)$이고 $B(p, r)$는 $p$를 원소로 가지므로 $v$의 값은 모두 $0$ 이상이다.

**1의 증명.** $p \in X$이면 $p \in U$인 $U \in \mathcal{U}$와 $B(p, r) \subseteq U$인 양수 $r$이 있다. $U$에 대한 $v$를 쓴다.

**2의 증명.** $p \in X$라 하자. $y$를 $(p, y)$로 보내는 함수 $[c, d] \to X \times [c, d]$는 거리를 보존하므로 연속이다. 따라서 $y$에서의 값이 $K(p, y)$인 함수는 연속이고 적분가능하다. 또 $[c, d]$는 콤팩트이므로([[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1)) 그 상 $A = \{p\} \times [c, d]$는 $X \times [c, d]$의 콤팩트 부분집합이다([[continuous-image-of-compact|콤팩트 집합의 연속 상]]의 (1)).

$\varepsilon > 0$이라 하자. [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]의 (2)에 의해 양수 $\delta$가 있어, $A$의 점과 거리가 $\delta$보다 작은 모든 점에서 $K$의 값의 차의 절댓값이 $\varepsilon$보다 작다. $d_X(p, x) < \delta$이면 $(p, y)$와 $(x, y)$의 거리는 $d_X(p, x)$이므로 $[c, d]$의 모든 $y$에서 $|K(x, y) - K(p, y)| < \varepsilon$이고, 적분하면 $|H(x) - H(p)| \le \varepsilon(d - c)$이다. $\varepsilon$은 아무 양수이므로 $H$는 $p$에서 연속이다.

**3의 증명.** $p \in X$라 하고 정의의 $r$과 $v$를 하나 잡아 $V = B(p, r)$라 하자. $x \in V$이면 $y$에서의 값이 $K(x, y)$인 함수는 연속이므로 국소 적분가능하고(이상 (1)의 (ii)) $v$로 눌리므로 그 이상적분은 절대수렴한다(이상 (6)의 (i)). $([c_m, d_m])$이 $J$의 표준 소진 구간열이고(이상 (4)의 (i))
$$
\begin{gathered}
F_m(x) = \int_{c_m}^{d_m} K(x, y)\,dy \\
(x \in V)
\end{gathered}
$$
라 하자. (2)를 $V$와 $[c_m, d_m]$에 쓰면 $F_m : V \to \mathbb{R}$는 연속이다. 이상 (8)의 (i)에 의해 $V$의 모든 $x$에서
$$
|F(x) - F_m(x)| \le \int_J v - \int_{c_m}^{d_m} v
$$
이고, 오른쪽은 $x$에 기대지 않으며 $m$번째 항이 이것인 수열은 $0$으로 수렴한다(이상 (8)의 (ii)). 따라서 $(F_m)$은 $V$ 위에서 $F|_V$로 고르게 수렴하고([[uniform-convergence|고른 수렴]]의 (4)), [[uniform-limit-of-continuous-maps|연속 사상의 고른 극한은 연속이다]]의 (2)에 의해 $F|_V$는 연속이다. $V$는 $p$를 품는 열린집합이므로 $F$는 $p$에서 연속이다([[subspace-and-continuity|부분공간 위상과 연속]]의 (4)).

**4의 증명.** *1단계: 닫힌구간 전체를 누르는 함수.* $a < b$이고 $[a, b] \subseteq I$라 하자. 국소 적분가능하고 이상적분이 수렴하며 값이 모두 $0$ 이상인 함수 $v : J \to \mathbb{R}$로서 $[a, b]$의 모든 $t$와 $J$의 모든 $y$에서 $|D(t, y)| \le v(y)$인 것이 있음을 보인다. $S \subseteq [a, b]$ 가운데 $S$의 모든 $t$에서 이 부등식이 성립하는 그런 $v$가 있는 것 전체의 집합을 $\mathcal{K}$라 하자. $v = 0$으로 $\emptyset \in \mathcal{K}$이고, $S$에 $v$를, $T$에 $w$를 쓸 수 있으면 $S \cup T$에 $v + w$를 쓸 수 있다(이상 (5)). $I$의 열린집합 $U$ 가운데 $U \cap [a, b] \in \mathcal{K}$인 것 전체의 집합을 $\mathcal{V}$라 하면, $D$가 국소적으로 지배되므로 $[a, b]$의 각 점 $p$는 어떤 $B(p, r) \in \mathcal{V}$의 원소이다. $[a, b]$는 $I$의 콤팩트 부분집합이므로([[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1)과 [[compact-space|열린 덮개와 콤팩트 공간]]의 (4)) [[compact-space|열린 덮개와 콤팩트 공간]]의 (3)에 의해 $[a, b] \subseteq \bigcup \mathcal{F}$인 유한한 $\mathcal{F} \subseteq \mathcal{V}$가 있다. 집합 $U \cap [a, b]$ ($U \in \mathcal{F}$) 전체에 같은 항목의 (1)의 (i)을 쓰면 $[a, b] \in \mathcal{K}$이다.

*2단계: 닫힌구간에서 순서 바꾸기.* $a$, $b$와 $v$가 1단계의 것이라 하자. $y \in J$이면 $K^y$는 $[a, b]$에서 미분가능하고 그 도함수 $D(\cdot, y)$는 연속이므로, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해
$$
\int_a^b D(t, y)\,dt = K(b, y) - K(a, y)
$$
이다. 이 값을 $A(y)$라 하자. $D$의 제한 $[a, b] \times J \to \mathbb{R}$는 연속이고 $v$로 눌리므로([[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1)에 의해 최대 거리의 위상은 곱위상이다) [[swapping-improper-integrals|두 이상적분의 순서 바꾸기]]의 (1)을 $\iota \circ D$에 쓸 수 있다. 그 결과 $A : J \to \mathbb{R}$는 연속이고 이상적분이 절대수렴하며, $E(t) = \int_J D(t, y)\,dy$로 두면
$$
\int_a^b E(t)\,dt = \int_J A(y)\,dy \qquad (\ast)
$$
이다.

*3단계: 결론.* $x \in I$라 하자. $x = x_0$이면 $K(x, \cdot)$의 이상적분은 (b)에 의해 수렴한다. $x \ne x_0$이면 $a$와 $b$를 $x_0$과 $x$ 가운데 작은 것과 큰 것으로 두고 2단계를 쓴다. $x_0 < x$이면 $K(x, y) = K(x_0, y) + A(y)$이고, $x < x_0$이면 $K(x, y) = K(x_0, y) - A(y)$이다. $A$는 연속이고 이상적분이 수렴하므로, 두 경우 모두 $K(x, \cdot)$는 국소 적분가능하고 이상적분이 수렴하며(이상 (5)), $(\ast)$에 의해 [[oriented-integral|방향 있는 적분]]으로
$$
F(x) = F(x_0) + \int_{x_0}^{x} E(t)\,dt
$$
이다. $x = x_0$에서도 이 식은 참이다. (3)을 $X = I$와 $D$에 쓰면 $E : I \to \mathbb{R}$는 연속이고 정의하는 이상적분은 절대수렴한다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $F$는 연속미분가능하고 끝점을 포함한 $I$의 모든 점에서 $F' = E$이다.

**5의 증명.** $q \in G$라 하고 $B(q, \rho) \subseteq G$인 양수 $\rho$를 잡아 $\eta = \rho/2$, $I = [-\eta, \eta]$로 둔다. $\tau \in I$이면 $q + \tau e_j \in G$이다. $\tilde{K}(\tau, y) = K(q + \tau e_j, y)$로 정한 $\tilde{K} : I \times J \to \mathbb{R}$에 (4)를 쓴다. [[partial-derivative|편도함수와 방향 미분계수]]의 (2)에 의해 $\tilde{K}^y$는 미분가능하고 그 도함수는 $\tilde{D}(\tau, y) = D(q + \tau e_j, y)$이다. $(\tau, y)$를 $(q + \tau e_j, y)$로 보내는 함수는 거리를 보존하므로 $\tilde{D}$는 연속이고, 점 $\tau_0$에서 $D$를 $q + \tau_0 e_j$ 둘레에서 누르는 $r$과 $v$를 쓰면 $\tilde{D}$는 $I$에서 국소적으로 지배된다. (b)는 $x_0 = 0$에서 성립한다. 따라서 $\tau$에서의 값이 $F(q + \tau e_j)$인 함수는 $0$에서 미분가능하고 미분계수는 $\int_J D(q, y)\,dy = \int_J \partial_j K^y(q)\,dy$이다. 이것은 $\partial_j F(q)$가 있고 원하는 값이라는 뜻이다. (3)을 $X = G$와 $D$에 쓰면 $\partial_j F$는 연속이다.

**6의 증명.** $\alpha \in \mathcal{A}$의 길이에 대한 귀납으로, $\partial_\alpha F$가 $G$에서 있고 $\int_J K_\alpha(x, y)\,dy$와 같으며 연속임을 보인다. 이 이상적분들은 (3)에 의해 절대수렴한다. 길이가 $0$이면 (3)이다. $\alpha = (i_1, \dots, i_r)$, $r \ge 1$이고 $\alpha' = (i_2, \dots, i_r)$라 하자. $\alpha' \in \mathcal{A}$이므로 귀납 가정에 의해 $\partial_{\alpha'} F(x) = \int_J K_{\alpha'}(x, y)\,dy$이다. $K_{\alpha'}(\cdot, y) = \partial_{\alpha'} K^y$의 $i_1$번째 편도함수는 $K_\alpha(\cdot, y)$이므로 (5)를 $K_{\alpha'}$과 $j = i_1$에 쓰면 $\partial_{i_1}(\partial_{\alpha'} F)$, 곧 $\partial_\alpha F$가 있고 원하는 식과 연속을 얻는다.

$L = \sum_{\alpha \in \mathcal{A}} c_\alpha\,\partial_\alpha$이고 $x \in G$이면, $\mathcal{A}$가 유한집합이므로 이상 (5)를 되풀이해
$$
\begin{aligned}
LF(x) &= \sum_{\alpha \in \mathcal{A}} c_\alpha(x) \int_J K_\alpha(x, y)\,dy \\
&= \int_J LK^y(x)\,dy
\end{aligned}
$$
를 얻는다. 모든 $y$에서 $LK^y = 0$이면 $LF = 0$이다.

**7의 증명.** (6)을 $\mathcal{A} = \mathcal{A}^{\le m}$에 쓰고 [[partial-differential-equation|편미분방정식과 고전적 해]]의 (1)의 (iii)을 쓴다.
:::

## 예시와 반례

:::example[지수함수와 코사인의 곱을 적분해 얻는 조화함수]
$G = \{x \in \mathbb{R}^2 : x_2 > 0\}$, $J = [0, \infty)$이고 $K(x, y) = \exp(-x_2y)\cos x_1y$라 합시다. $\partial_1\partial_1 K^y = -y^2K^y$이고 $\partial_2\partial_2 K^y = y^2K^y$이므로 $y$마다 $K^y$는 $G$에서 라플라스 방정식의 해입니다. $\delta > 0$이고 $x_2 > \delta$이면 길이가 $2$ 이하인 모든 $\alpha$에서
$$
|\partial_\alpha K^y(x)| \le (1 + y^2)\exp(-\delta y)
$$
입니다. $z \ge 0$이면 $\exp(z) \ge z^2/2$이므로([[exponential-power-series|지수함수의 멱급수]]의 (3)) $y \ge 0$에서 $\exp(\delta y/2) \ge \delta^2y^2/8$입니다. 따라서 오른쪽은 $(1 + 8\delta^{-2})\exp(-\delta y/2)$ 이하이고, 그 이상적분은 수렴합니다([[p-integrals|p-적분]]의 (4)). (1)과 (6)에 의해 $F(x) = \int_0^\infty \exp(-x_2y)\cos x_1y\,dy$는 $G$ 위의 조화함수입니다.

이 적분은 계산할 수 있습니다. $y$에서의 값이
$$
\frac{\exp(-x_2y)(x_1\sin x_1y - x_2\cos x_1y)}{x_1^2 + x_2^2}
$$
인 함수의 도함수가 $K(x, y)$이고, 이 값은 $y$가 커지면 $0$으로 수렴합니다. 따라서 $F(x) = x_2(x_1^2 + x_2^2)^{-1}$입니다.
:::

:::counterexample[이상적분이 점마다 수렴하지만 연속이 아닌 함수]
$X = J = [0, \infty)$이고 $K(x, y) = x\exp(-xy)$라 합시다. $K$는 연속이고 모든 $x$에서 이상적분이 수렴하지만, $F(0) = 0$이고 $x > 0$이면 $F(x) = 1$이므로 $F$는 $0$에서 연속이 아닙니다. (3)에 의해 $K$는 $0$ 둘레에서 국소적으로 지배될 수 없습니다. 직접 보아도, $0 < 1/y < r$이면 $K(1/y, y) = y^{-1}\exp(-1)$이므로 $v$는 큰 $y$에서 $y^{-1}\exp(-1)$ 이상이어야 하고, 그런 $v$의 이상적분은 수렴하지 않습니다([[p-integrals|p-적분]]의 (1)).
:::

## 확인 질문

:::check[닫힌구간 [c, d] 에서 끝점 d 를 빼면, 연속인 K 는 국소적으로 지배되는가?]
$K : X \times [c, d] \to \mathbb{R}$가 연속일 때 $J = [c, d)$로 제한한 함수는 언제나 국소적으로 지배됩니다. $p \in X$라 합시다. (2)의 증명처럼 $\varepsilon = 1$에 대한 $\delta$를 잡으면 $d_X(p, x) < \delta$인 $x$와 $[c, d]$의 모든 $y$에서 $|K(x, y)| < |K(p, y)| + 1$입니다. $[c, d]$ 위의 연속함수 $K(p, \cdot)$는 유계이므로 $v$를 상수함수로 잡을 수 있고, 유계인 구간 $[c, d)$에서 상수함수의 이상적분은 수렴합니다.
:::

:::check[(4) 에서 가정 (b) 를 빼면 결론이 성립하는가?]
성립하지 않을 수 있습니다. $J = [0, \infty)$, $I = \mathbb{R}$이고 모든 값이 $1$인 $K$를 봅시다. $D = 0$은 연속이고 국소적으로 지배되지만, 어떤 $x$에서도 $\int_0^\infty K(x, y)\,dy$가 수렴하지 않습니다. 도함수는 $K$를 $y$만의 함수를 더하는 것까지만 정하기 때문입니다.
:::
