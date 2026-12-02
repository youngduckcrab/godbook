---
title: 다변수 이계 테일러 정리
title_en: Second-Order Taylor Theorem in Several Variables
aliases: [다변수 테일러 정리, 이계 테일러 정리, 다변수 함수의 이차 근사, Taylor's theorem in several variables, second-order Taylor formula]
kind: theorem
field: real-analysis
msc: ["26B05"]
level: undergrad
summary: ℝⁿ 의 열린집합 위의 두 번 연속미분가능한 실숫값 함수 g 와 점 p 에 대하여, p 와 p + h 를 잇는 선분이 정의역에 들면 g(p + h) 는 g(p) 에 편도함수의 일차 항과 선분 위의 어떤 점에서의 헤세 행렬의 이차형식의 절반을 더한 것과 같다. 또 g(p + h) 를 p 에서의 헤세 행렬로 만든 이차식으로 어림한 오차는 h 가 작아지면 ‖h‖² 의 어떤 양수배보다도 작아진다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, interval, higher-derivative, factorial-from-zero, taylor-polynomial, taylor-theorem, standard-inner-product, norm-in-inner-product-space, open-ball, open-set-in-metric-space, euclidean-metric-on-rn, continuity-of-maps-into-rn, quadratic-form, total-derivative, partial-derivative, jacobian-matrix, continuously-differentiable-rules, second-partial-derivatives, hessian-matrix]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "5.4 The Chain Rule and Taylor's Theorem, Theorem 5.4.8 과 그 증명, trench_real_analysis.tex:24837–24880; Theorem 5.4.9 와 그 증명, tex:24938–24990"
    checked: original
    note: "(1)은 출처 Theorem 5.4.8(Taylor's Theorem for Functions of n Variables)의 k = 1 인 경우와 같은 결론이고, 증명도 같은 길(h(t) = f(X_0 + t(X − X_0)) 에 한 변수 테일러 정리)이다. 출처의 가정은 'f 와 k계 이하의 편도함수가 X_0, X 와 그 사이의 선분 위에서 미분가능' 이다. 이 항목은 U 위에서 두 번 연속미분가능하다고 가정한다. 출처의 결론은 선분 위의 X̃ 가 'X_0 과 X 와 다르다' 고 하는데 X = X_0 이면 그런 점이 없다. 이 항목은 τ 를 열린구간 (0, 1) 에서 잡으므로 h = 0 에서도 성립한다. 출처의 식 (5.4.25)는 첫 합의 인수를 (X − X) 로 적는다(tex:24845. (X − X_0) 여야 한다). (2)는 출처 Theorem 5.4.9 의 k = 2 인 경우를 극한 대신 ε–δ 로 적은 것이고, 증명도 같은 길(k − 1 의 Theorem 5.4.8 과 k계 편도함수의 연속)이다. 출처는 그 증명의 부등식 (5.4.35)를 연습문제 5.4.17 로 넘긴다. 이 항목은 그 자리를 헤세 행렬 항목의 (3)으로 메운다. 출처의 Theorem 5.4.9 는 k계 편도함수가 X_0 에서만 연속이라고 가정한다."
  - ref: lebl-basic-analysis-2
    loc: "8.6절 Higher order derivatives, 연습문제 8.6.7 의 b) (p.63)"
    checked: original
    note: "출처 연습문제 8.6.7 b)는 원점에서 이계 편도함수가 2, 0, 2 인 두 번 연속미분가능한 g 에 대하여 '모든 ε > 0 에 δ > 0 이 있어 B((0, 0), δ) 의 모든 (x, y) 에서 |g(x, y) − (x² + y²)| < ε(x² + y²)' 를 보이라고 하고, 한 변수 테일러 정리를 써도 된다고 힌트를 준다. (2)는 그것을 ℝⁿ 의 일반 점과 일반 헤세 행렬로 진술한 것과 같은 꼴이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(Trench 오식 두 곳 원문 대조, 반정부호 예 재확인). 자기 검토에서 직관의 거짓 문장 2건과 tex 줄 번호 5곳을 고쳤다."
added: 2026-12-02
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. 열린집합은 [[open-set-in-metric-space]]의 것이고, 열린 공 $B(p, r)$는 [[open-ball]]의 것이다. 편도함수 $\partial_j g$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]]의 것이며, 헤세 행렬 $\operatorname{Hess} g(x)$는 [[hessian-matrix|헤세 행렬]]의 것이고, 이차형식 $q_A$는 [[quadratic-form|쌍선형 형식과 이차형식]]의 것이다. 아래에서 $U$는 $\mathbb{R}^n$의 열린집합이고, $g : U \to \mathbb{R}$는 $U$ 위에서 두 번 연속미분가능한 함수이며, $p \in U$이다. $a = (\partial_1 g(p), \dots, \partial_n g(p)) \in \mathbb{R}^n$으로 두면 모든 $h \in \mathbb{R}^n$에서 $\langle a, h \rangle = \partial_1 g(p) h_1 + \cdots + \partial_n g(p) h_n$이다.

1. (라그랑주 꼴의 나머지항) $h \in \mathbb{R}^n$이 $0 \le t \le 1$인 모든 실수 $t$에서 $p + th \in U$를 만족하면, $0 < \tau < 1$이고
   $$
   \begin{aligned}
   g(p + h) &= g(p) + \langle a, h \rangle \\
   &\quad + \frac{1}{2}\, q_{\operatorname{Hess} g(p + \tau h)}(h)
   \end{aligned}
   $$
   인 실수 $\tau$가 있다. $\tau$는 $h$에 따라 달라질 수 있다. $h = 0_{\mathbb{R}^n}$이어도 된다(이때 양쪽은 모두 $g(p)$이고 $0 < \tau < 1$인 모든 $\tau$가 맞는다).
2. (헤세 행렬로 만든 이차식의 어림) 모든 양수 $\varepsilon$에 대하여 $B(p, \delta) \subseteq U$인 양수 $\delta$가 있어, $\lVert h \rVert < \delta$인 모든 $h \in \mathbb{R}^n$에서 $p + h \in U$이고
   $$
   \begin{aligned}
   &\bigl| g(p + h) - g(p) - \langle a, h \rangle \\
   &\quad - \tfrac{1}{2}\, q_{\operatorname{Hess} g(p)}(h) \bigr| \\
   &\le \varepsilon \lVert h \rVert^2
   \end{aligned}
   $$
   이다.
:::

:::english
$n$ is a natural number. $\mathbb{R}^n$ carries the standard inner product $\langle \cdot, \cdot \rangle$, its norm $\lVert \cdot \rVert$ and the euclidean metric. Open sets and open balls $B(p, r)$ are the usual ones. The partial derivatives $\partial_j g$ are as in the entry on partial and directional derivatives, twice continuous differentiability is as in the entry on second-order partial derivatives, the Hessian matrix $\operatorname{Hess} g(x)$ is as in the Hessian entry, and the quadratic form $q_A$ is as in linear algebra. Below, $U$ is an open subset of $\mathbb{R}^n$, $g : U \to \mathbb{R}$ is twice continuously differentiable on $U$, and $p \in U$. Put $a = (\partial_1 g(p), \dots, \partial_n g(p)) \in \mathbb{R}^n$; then $\langle a, h \rangle = \partial_1 g(p) h_1 + \cdots + \partial_n g(p) h_n$ for every $h \in \mathbb{R}^n$.

1. (Lagrange form of the remainder) If $h \in \mathbb{R}^n$ satisfies $p + th \in U$ for every real $t$ with $0 \le t \le 1$, then there is a real number $\tau$ with $0 < \tau < 1$ and
   $$
   \begin{aligned}
   g(p + h) &= g(p) + \langle a, h \rangle \\
   &\quad + \frac{1}{2}\, q_{\operatorname{Hess} g(p + \tau h)}(h).
   \end{aligned}
   $$
   $\tau$ may depend on $h$. The case $h = 0_{\mathbb{R}^n}$ is allowed (then both sides equal $g(p)$ and every $\tau$ with $0 < \tau < 1$ works).
2. (Approximation by the quadratic polynomial from the Hessian) For every positive $\varepsilon$ there is a positive $\delta$ with $B(p, \delta) \subseteq U$ such that for every $h \in \mathbb{R}^n$ with $\lVert h \rVert < \delta$ we have $p + h \in U$ and
   $$
   \begin{aligned}
   &\bigl| g(p + h) - g(p) - \langle a, h \rangle \\
   &\quad - \tfrac{1}{2}\, q_{\operatorname{Hess} g(p)}(h) \bigr| \\
   &\le \varepsilon \lVert h \rVert^2.
   \end{aligned}
   $$
:::

## 직관

한 변수의 [[taylor-theorem|테일러 정리]]를 나머지항이 이계도함수인 꼴로 쓰면 $f(x) = f(x_0) + f'(x_0)(x - x_0) + \frac{1}{2} f''(c)(x - x_0)^2$입니다. 변수가 여럿이면 $p$에서 $p + h$까지 곧게 걸어가는 길 위에서 높이 $g$를 재어 한 변수 함수 $\varphi(t) = g(p + th)$를 만들고, 그 함수에 한 변수 테일러 정리를 쓰면 됩니다. 걷는 길이 비유의 "선분"이고, 그래서 (1)은 선분 전체가 정의역 안에 있다고 가정합니다. [[hessian-matrix|헤세 행렬]]의 (4)가 $\varphi'(0) = \langle a, h \rangle$과 $\varphi''(\tau) = q_{\operatorname{Hess} g(p + \tau h)}(h)$를 알려 주므로 (1)의 식이 나옵니다.

(1)의 이차 항은 선분 위의 알 수 없는 점 $p + \tau h$에서 계산합니다. $h$가 작으면 그 점은 $p$에 가깝고, 헤세 행렬이 점에 따라 연속으로 바뀌므로 그 점의 헤세 행렬을 $p$의 것으로 바꿔도 오차가 $\lVert h \rVert^2$의 작은 배수에 그칩니다. 그것이 (2)입니다. (2)는 $p$에서 계산한 수 $g(p)$, $a$, $\operatorname{Hess} g(p)$만으로 $g$를 이차식으로 어림하므로, 다음 항목의 이계 판정법이 이것을 씁니다.

## 증명

:::idea
선분을 따라가는 한 변수 함수 $\varphi(t) = g(p + th)$에 한 변수 테일러 정리를 $n = 1$로 쓴다. (2)는 (1)의 $\tau$에서의 헤세 행렬을 $p$에서의 것으로 바꾼 오차를 헤세 행렬 항목의 (3)으로 어림한다.
:::

:::hint
$\varphi$의 정의역 $[0, 1]$에서 $0$과 $1$을 테일러 정리의 두 점으로 잡으면 $\varphi(1) = g(p + h)$, $\varphi(0) = g(p)$입니다.
:::

:::hint
(2)에서는 $\lVert h \rVert < \delta$이면 선분 위의 모든 점 $p + th$가 $p$와의 거리 $t\lVert h \rVert \le \lVert h \rVert < \delta$를 가집니다.
:::

:::proof
"헤세 (n)"은 [[hessian-matrix|헤세 행렬]]의 번호, "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다.

**(1).** [[interval|구간]]의 (1)에 의해 $[0, 1]$은 구간이고, 가정에 의해 모든 $t \in [0, 1]$에서 $p + th \in U$이다. 헤세 (4)를 $a$ 자리에 $p$, $I = [0, 1]$로 쓰면, $\varphi(t) = g(p + th)$로 정한 $\varphi : [0, 1] \to \mathbb{R}$는 미분가능한 함수이고, $\varphi'$도 미분가능한 함수이며, 모든 $t \in [0, 1]$에서 $\varphi''(t) = q_{\operatorname{Hess} g(p + th)}(h)$이고, $\varphi'$은 연속함수이다. 또 헤세 (4)의 (i)과 [[standard-inner-product|표준내적]]의 정의에 의해 $\varphi'(0) = \partial_1 g(p) h_1 + \cdots + \partial_n g(p) h_n = \langle a, h \rangle$이다.

[[higher-derivative|고계 도함수]]의 (1)에 의해 $\varphi$는 $1$번 미분가능하고 $\varphi^{(1)} = \varphi'$이므로, $\varphi^{(1)}$은 연속함수이고 열린구간 $(0, 1)$에서 미분가능하다. [[taylor-theorem|테일러 정리]]의 (1)을 $n = 1$, 닫힌구간 $[0, 1]$, $x_0 = 0$, $x = 1$로 쓰면($0 \ne 1$), $0 < c < 1$이고
$$
\varphi(1) = T_1^{0} \varphi(1) + \frac{\varphi^{(2)}(c)}{2!}\, (1 - 0)^2
$$
인 실수 $c$가 있다. [[taylor-polynomial|테일러 다항식]]의 (1)에 의해 $T_1^{0} \varphi(1) = \varphi(0) + \varphi'(0)(1 - 0) = g(p) + \langle a, h \rangle$이다. 고계 도함수의 (3)에 의해 $\varphi^{(2)}(c) = (\varphi')'(c) = \varphi''(c) = q_{\operatorname{Hess} g(p + ch)}(h)$이다. [[factorial-from-zero|0부터의 계승]]의 (1)에 의해 $2! = 1! \cdot 2 = 2$이고, $(1 - 0)^2 = 1$이다. 따라서 $\tau = c$로 두면 $g(p + h) = \varphi(1)$이 진술의 식과 같다.

$h = 0_{\mathbb{R}^n}$이면 $p + 0_{\mathbb{R}^n} = p$이고, $\langle a, 0_{\mathbb{R}^n} \rangle = 0$이며([[inner-product-space|내적]]의 (2)), [[quadratic-form|쌍선형 형식과 이차형식]]의 (3)에 의해 모든 $\tau$에서 $q_{\operatorname{Hess} g(p + \tau h)}(0_{\mathbb{R}^n}) = 0$이므로 양쪽이 $g(p)$이다.

**(2).** $\varepsilon$이 양수라 하자. 헤세 (3)의 (iii)에 의해 $B(p, \delta) \subseteq U$인 양수 $\delta$가 있어, $\lVert x - p \rVert < \delta$인 모든 $x \in \mathbb{R}^n$과 모든 $k \in \mathbb{R}^n$에서 $x \in U$이고 $\bigl| q_{\operatorname{Hess} g(x)}(k) - q_{\operatorname{Hess} g(p)}(k) \bigr| \le \varepsilon \lVert k \rVert^2$이다.

$\lVert h \rVert < \delta$라 하자. $0 \le t \le 1$이면 [[norm-in-inner-product-space|노름]]의 (3)과 [[absolute-value|절댓값]]의 (1)에 의해 $\lVert (p + th) - p \rVert = \lVert th \rVert = t \lVert h \rVert$이고, $0 \le \lVert h \rVert$이므로 순서 (4)의 (iii)에 의해 $t \lVert h \rVert \le 1 \cdot \lVert h \rVert = \lVert h \rVert < \delta$이다. 따라서 $p + th \in U$이고, 특히 $t = 1$에서 $p + h \in U$이다. (1)에 의해 $0 < \tau < 1$이고 진술 (1)의 식을 만족하는 $\tau$가 있다. 그 식에서 양변에 $-g(p) - \langle a, h \rangle - \frac{1}{2} q_{\operatorname{Hess} g(p)}(h)$를 더하면([[real-number-arithmetic]]의 (K1)–(K9))
$$
\begin{aligned}
&g(p + h) - g(p) - \langle a, h \rangle \\
&\quad - \tfrac{1}{2} q_{\operatorname{Hess} g(p)}(h) \\
&= \tfrac{1}{2} \bigl( q_{\operatorname{Hess} g(p + \tau h)}(h) \\
&\qquad - q_{\operatorname{Hess} g(p)}(h) \bigr)
\end{aligned}
$$
이다. 위에서 보였듯이 $x = p + \tau h$는 $\lVert x - p \rVert < \delta$를 만족하므로, 오른쪽 괄호 안의 절댓값은 $\varepsilon \lVert h \rVert^2$ 이하이다. 절댓값의 (4)와 (1)에 의해 오른쪽의 절댓값은 $\frac{1}{2}$에 그것을 곱한 것이므로 $\frac{1}{2} \varepsilon \lVert h \rVert^2$ 이하이고, $0 \le \varepsilon \lVert h \rVert^2$이므로 $\frac{1}{2} \varepsilon \lVert h \rVert^2 \le \varepsilon \lVert h \rVert^2$이다(순서 (5)의 (iii), (4)의 (iv), (4)의 (iii)). 순서 (1)의 (v)로 두 부등식을 이으면 결론이 나온다.
:::

## 예시와 반례

:::example[세제곱 항이 있는 함수의 두 꼴]
$g(x) = x_1 x_1 x_1 + x_1 x_2$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$와 $p = (1, 0)$을 봅니다. [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)에 의해 모든 $x$에서 $\partial_1 g(x) = 3x_1^2 + x_2$, $\partial_2 g(x) = x_1$이고, 다시 편미분하면 $\partial_1 \partial_1 g(x) = 6x_1$, $\partial_2 \partial_1 g(x) = 1$, $\partial_1 \partial_2 g(x) = 1$, $\partial_2 \partial_2 g(x) = 0$입니다. 이 함수들은 좌표 함수의 곱과 합이므로 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1), (3), (4)와 [[hessian-matrix|헤세 행렬]]의 (1)에 의해 $g$는 두 번 연속미분가능합니다. $a = (3, 1)$이고, [[quadratic-form|쌍선형 형식과 이차형식]]의 (6)의 $n = 2$ 식에 의해 $q_{\operatorname{Hess} g(x)}(h) = 6x_1 h_1^2 + 2h_1 h_2$입니다.

전개하면 $g(p + h) = (1 + h_1)^3 + (1 + h_1)h_2 = 1 + 3h_1 + h_2 + 3h_1^2 + h_1 h_2 + h_1^3$입니다.

- (1)의 꼴: $x = p + \tau h$이면 $\frac{1}{2} q_{\operatorname{Hess} g(x)}(h) = 3h_1^2 + 3\tau h_1^3 + h_1 h_2$이므로, (1)의 식은 $h_1^3 = 3\tau h_1^3$과 같습니다. $h_1 \ne 0$이면 $\tau = \frac{1}{3}$이고, $h_1 = 0$이면 $0 < \tau < 1$인 모든 $\tau$가 맞습니다.
- (2)의 꼴: $\frac{1}{2} q_{\operatorname{Hess} g(p)}(h) = 3h_1^2 + h_1 h_2$이므로 어림의 오차는 정확히 $h_1^3$입니다. $|h_1| \le \lVert h \rVert$([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i))이므로 $|h_1^3| \le \lVert h \rVert \cdot \lVert h \rVert^2$이고, $\lVert h \rVert < \varepsilon$이면 이것은 $\varepsilon \lVert h \rVert^2$ 이하입니다. 곧 이 $g$에서는 (2)의 $\delta$로 $\varepsilon$ 자신을 잡을 수 있습니다.
:::

:::counterexample[이차 항을 뺀 어림의 오차]
$g(x) = x_1 x_1 + x_2 x_2$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$와 $p = 0_{\mathbb{R}^2}$에서는 $\partial_1 g(0) = \partial_2 g(0) = 0$이므로 $a = 0_{\mathbb{R}^2}$이고, 일차까지의 어림 $g(p) + \langle a, h \rangle$의 오차는 $g(h) = \lVert h \rVert^2$입니다. $\varepsilon = \frac{1}{2}$로 잡으면 $h \ne 0$인 모든 $h$에서 $\lVert h \rVert^2 > \frac{1}{2} \lVert h \rVert^2$이므로, 이차 항을 빼고는 (2)의 부등식을 만족하는 $\delta$가 없습니다. 이차 항을 넣으면 $\operatorname{Hess} g(0) = 2I_2$이고 $\frac{1}{2} q_{2I_2}(h) = \lVert h \rVert^2$이어서 오차가 $0$이 됩니다.
:::

## 확인 질문

:::check[$g$가 두 번 연속미분가능하고 모든 점에서 헤세 행렬이 영행렬이면 (1)은 $g$에 대해 무엇을 말하는가?]
영행렬 $O$에서는 모든 $h$에서 $Oh = 0_{\mathbb{R}^n}$이므로 (1)의 이차 항이 $q_O(h) = \langle 0_{\mathbb{R}^n}, h \rangle = 0$이고([[quadratic-form|쌍선형 형식과 이차형식]]의 정의, [[inner-product-space|내적]]의 (2)),, 선분이 $U$에 드는 모든 $h$에서 $g(p + h) = g(p) + \langle a, h \rangle$입니다. 예를 들어 $U = \mathbb{R}^n$이면 $g$는 일차식에 상수를 더한 꼴입니다.
:::

:::check[$U = \mathbb{R}^n$이 아닐 때 (2)의 $\delta$에 $B(p, \delta) \subseteq U$를 요구하는 까닭은?]
(2)의 증명은 (1)을 $h$에 쓰는데, (1)은 선분 $\{p + th : 0 \le t \le 1\}$이 $U$에 들어야 쓸 수 있습니다. $B(p, \delta) \subseteq U$이고 $\lVert h \rVert < \delta$이면 선분의 점은 모두 $p$에서 $\lVert h \rVert$ 이하의 거리에 있어 $B(p, \delta)$에 듭니다.
:::
