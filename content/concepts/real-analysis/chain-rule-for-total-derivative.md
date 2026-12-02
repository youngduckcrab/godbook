---
title: 전미분의 연쇄법칙
title_en: Chain Rule for Total Derivatives
aliases: [다변수 연쇄법칙, 합성 사상의 전미분, chain rule for total derivatives, chain rule in several variables]
kind: theorem
field: real-analysis
msc: ["26B05"]
level: undergrad
summary: "f 가 p 에서, g 가 f(p) 에서 전미분가능하고 f 의 값이 g 의 정의역에 들면 합성 g ∘ f 는 p 에서 전미분가능하고 D(g ∘ f)(p) = Dg(f(p)) ∘ Df(p) 이다. 행렬로는 전미분의 행렬의 곱이 되고, f 의 값이 p 의 둘레에서만 g 의 정의역에 들어도 같은 결론이 그 둘레에서 성립한다. 실숫값 함수와의 합성도 함께 다룬다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, vector-space-basic-properties, linear-map, matrix-of-a-linear-map, matrix-product, transpose, standard-inner-product, inner-product-space, norm-in-inner-product-space, triangle-inequality-for-norm, open-ball, open-set-in-metric-space, topology-examples, continuity-in-metric-spaces, euclidean-metric-on-rn, operator-norm, operator-norm-properties, derivative, total-derivative, derivative-in-one-variable-and-total-derivative, differentiable-implies-continuous-in-rn, differentiation-rules-in-rn]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.3절 8.3.1소절 The derivative, Theorem 8.3.7 과 그 앞 문단과 증명 (p.38)"
    checked: original
    note: "(1)은 출처 Theorem 8.3.7(p.38)이고 출처도 f(U) ⊂ V 를 가정한다. 출처의 증명은 k = f(p + h) − f(p) 로 두고 몫을 k = 0 인 경우와 아닌 경우로 나눈 뒤, 'Because f is continuous at p, k goes to 0 as h goes to 0' 로 g 의 몫이 0 으로 간다고 하고, ‖f(p + h) − f(p)‖/‖h‖ 가 'stays bounded' 라는 것으로 마무리한다. 이 항목은 몫을 쓰지 않으므로 경우를 나누지 않고, '전미분가능하면 연속'의 (1)의 어림 ‖k‖ ≤ (‖Df(p)‖_op + 1)‖h‖ 로 ‖k‖ 를 g 의 δ 안에 넣는다. 출처는 정리 앞 문단에서 선형사상이 자기 자신의 미분이고 합성 BA 도 그렇다는 것을 들어 이 정리를 소개한다."
  - ref: trench-real-analysis
    loc: "5.4 The Chain Rule and Taylor's Theorem, Theorem 5.4.3 과 그 증명, 연습문제 5.4.1, 5.4.2, trench_real_analysis.tex:24141–24217, 25284–25340; 6.2 Continuity and Differentiability of Transformations, Theorem 6.2.8 과 그 증명, tex:27726–27802"
    checked: original
    note: "출처 Theorem 5.4.3(tex:24141)은 실숫값 f 와 벡터값 G 의 합성 h = f ∘ G 에 대해 d_{U₀}h = Σ f_{x_i}(X₀) d_{U₀}g_i 를 진술하고, 증명 첫머리에서 U₀ 가 h 의 정의역의 내부의 점이라는 것을 연습문제 5.4.1(tex:25284)로 돌린다. 이 항목 (4)가 같은 일(f 의 값이 g 의 정의역에 드는 p 의 근방)을 진술로 둔다. (5)의 실숫값 꼴이 Theorem 5.4.3 과 같은 내용이다. 출처 Theorem 6.2.8(tex:27726)은 벡터값 사상의 연쇄법칙을 행렬의 곱 H′(U₀) = F′(G(U₀))G′(U₀) 과 미분의 합성으로 진술하고, 성분마다 Theorem 5.4.3 을 써서 증명한다. 이 항목 (3)이 그 행렬 꼴이다. 예시 '합성을 두 가지로 미분하기'는 출처 연습문제 5.4.2(tex:25292: 연쇄법칙으로, 그리고 h 를 직접 써서 d_{U₀}h 를 구하라)와 같은 발상이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(특수형의 정의역 r = ρ(‖v‖ + 1)⁻¹ 의 경계 v = 0 대입, 뒤 단원 경로 확인). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$\ell$, $m$, $n$은 자연수이다. $\mathbb{R}^n$ 등에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 미분 조건, 미분가능, 전미분 $Df(p)$, 실숫값 함수 $g$에 대한 $ge_1$과 그 벡터([[total-derivative|전미분]]의 (5)의 (ii))는 [[total-derivative|전미분]]의 것이고, 행렬 $[T]$는 [[matrix-of-a-linear-map|선형사상의 행렬]]의 것, 열린 공 $B(p, r)$는 [[open-ball]]의 것이다. 아래에서 $U$는 $\mathbb{R}^n$의 열린집합, $V$는 $\mathbb{R}^m$의 열린집합이고 $f : U \to \mathbb{R}^m$, $p \in U$이다.

1. (점에서) 모든 $x \in U$에서 $f(x) \in V$이고, $f$가 $p$에서 미분가능하며 $g : V \to \mathbb{R}^\ell$이 $f(p)$에서 미분가능하다고 하자. 그러면 $x \in U$에서의 값이 $g(f(x))$인 사상 $g \circ f : U \to \mathbb{R}^\ell$은 $p$에서 미분가능하고

   $$
   D(g \circ f)(p) = Dg(f(p)) \circ Df(p)
   $$

   이다.
2. (집합에서) 모든 $x \in U$에서 $f(x) \in V$이고, $f$가 $U$에서 미분가능하며 $g : V \to \mathbb{R}^\ell$이 모든 $f(x)$($x \in U$)에서 미분가능하면 $g \circ f$는 $U$에서 미분가능하다.
3. (행렬) (1)의 가정 아래에서 $[D(g \circ f)(p)] = [Dg(f(p))][Df(p)]$이다. 왼쪽은 $\ell \times n$, 오른쪽의 두 행렬은 $\ell \times m$과 $m \times n$이다.
4. (둘레에서만 값이 드는 경우) $f$가 $p$에서 미분가능하고 $f(p) \in V$이며 $g : V \to \mathbb{R}^\ell$이 $f(p)$에서 미분가능하다고 하자. 그러면 $B(p, r) \subseteq U$이고 모든 $x \in B(p, r)$에서 $f(x) \in V$인 양수 $r$이 있다. 그런 $r$마다, $x \in B(p, r)$에서의 값이 $g(f(x))$인 사상 $B(p, r) \to \mathbb{R}^\ell$은 $p$에서 미분가능하고 그 전미분은 $Dg(f(p)) \circ Df(p)$이다.
5. (실숫값 함수와의 합성) 모든 $x \in U$에서 $f(x) \in V$이고, $f$가 $p$에서 미분가능하며 실숫값 함수 $g : V \to \mathbb{R}$가 $f(p)$에서 미분가능하고 그 벡터가 $c \in \mathbb{R}^m$이라 하자. 그러면 실숫값 함수 $g \circ f : U \to \mathbb{R}$는 $p$에서 미분가능하고, 그 벡터 $b \in \mathbb{R}^n$은 모든 $h \in \mathbb{R}^n$에서 $\langle b, h \rangle = \langle c, Df(p)h \rangle$를 만족하며, $b = [Df(p)]^Tc$이다.
:::

:::english
Let $\ell$, $m$, $n$ be natural numbers. Give $\mathbb{R}^n$ and the other spaces the standard inner product, its norm $\lVert \cdot \rVert$ and the euclidean metric. The differentiability condition, differentiability, the total derivative $Df(p)$, $ge_1$ for a real-valued function $g$ and its vector ((5)(ii) of the total derivative entry) are as in the total derivative entry; the matrix $[T]$ and open balls $B(p, r)$ are as before. Below, $U$ is an open subset of $\mathbb{R}^n$, $V$ is an open subset of $\mathbb{R}^m$, $f : U \to \mathbb{R}^m$ and $p \in U$.

1. (At a point) Suppose $f(x) \in V$ for all $x \in U$, $f$ is differentiable at $p$, and $g : V \to \mathbb{R}^\ell$ is differentiable at $f(p)$. Then the map $g \circ f : U \to \mathbb{R}^\ell$ whose value at $x \in U$ is $g(f(x))$ is differentiable at $p$ and

   $$
   D(g \circ f)(p) = Dg(f(p)) \circ Df(p) .
   $$
2. (On a set) If $f(x) \in V$ for all $x \in U$, $f$ is differentiable on $U$, and $g : V \to \mathbb{R}^\ell$ is differentiable at every $f(x)$ ($x \in U$), then $g \circ f$ is differentiable on $U$.
3. (Matrices) Under the hypotheses of (1), $[D(g \circ f)(p)] = [Dg(f(p))][Df(p)]$. The left side is $\ell \times n$; the two matrices on the right are $\ell \times m$ and $m \times n$.
4. (Values in $V$ only near $p$) Suppose $f$ is differentiable at $p$, $f(p) \in V$ and $g : V \to \mathbb{R}^\ell$ is differentiable at $f(p)$. Then there is a positive $r$ with $B(p, r) \subseteq U$ and $f(x) \in V$ for all $x \in B(p, r)$. For every such $r$, the map $B(p, r) \to \mathbb{R}^\ell$ whose value at $x \in B(p, r)$ is $g(f(x))$ is differentiable at $p$, and its total derivative is $Dg(f(p)) \circ Df(p)$.
5. (Composition with a real-valued function) Suppose $f(x) \in V$ for all $x \in U$, $f$ is differentiable at $p$, and the real-valued function $g : V \to \mathbb{R}$ is differentiable at $f(p)$ with vector $c \in \mathbb{R}^m$. Then the real-valued function $g \circ f : U \to \mathbb{R}$ is differentiable at $p$, its vector $b \in \mathbb{R}^n$ satisfies $\langle b, h \rangle = \langle c, Df(p)h \rangle$ for all $h \in \mathbb{R}^n$, and $b = [Df(p)]^Tc$.
:::

## 직관

선형사상 둘을 합성하면 선형사상이고, 선형사상의 전미분은 자기 자신이므로 합성의 전미분은 전미분의 합성입니다. 미분가능한 사상은 한 점 둘레에서 선형사상과 거의 같으므로 같은 일이 일어난다는 것이 연쇄법칙입니다. 톱니바퀴 두 개를 맞물린 장치에 빗대면, 첫째 바퀴가 입력의 작은 움직임을 $Df(p)$배로 옮기고 둘째 바퀴가 그것을 다시 $Dg(f(p))$배로 옮기므로, 전체는 두 배율을 차례로 거친 것입니다. 비유와 다른 점은, 배율이 수가 아니라 선형사상이어서 두 배율을 거치는 순서가 결과에 영향을 줄 수 있다는 것입니다.

증명에서 조심할 곳은 둘째 사상의 오차입니다. $g$의 미분 조건은 $g$의 입력이 $f(p)$에 가까울 때만 쓸 수 있고, 그 오차는 $g$의 입력의 변화 $k = f(p + h) - f(p)$의 크기에 비례합니다. [[differentiable-implies-continuous-in-rn|전미분가능하면 연속]]의 (1)이 $\lVert k \rVert$를 $\lVert h \rVert$의 상수배로 누르므로, $h$가 작으면 $k$도 작고 $g$의 오차도 $\lVert h \rVert$에 비례해 작습니다. Lebl 의 증명은 몫으로 적으며 $k = 0$인 경우를 따로 다루지만, 나눗셈이 없는 이 사이트의 정의에서는 그럴 필요가 없습니다.

## 증명

:::idea
$q = f(p)$, $k = f(p + h) - q$로 두면 합성의 오차는 $g$의 오차 $g(q + k) - g(q) - Bk$와 $B(k - Ah)$의 합이다. 앞의 것은 $\lVert k \rVert \le (\lVert A \rVert_{\mathrm{op}} + 1)\lVert h \rVert$로, 뒤의 것은 $f$의 미분 조건으로 누른다.
:::

:::hint
$g(f(p + h)) - g(f(p)) - BAh = \bigl(g(q + k) - g(q) - Bk\bigr) + B(k - Ah)$입니다.
:::

:::hint
$g$의 미분 조건을 쓰려면 $\lVert k \rVert$가 $g$의 $\delta$보다 작아야 합니다. $h$의 범위를 $g$의 $\delta$를 $\lVert A \rVert_{\mathrm{op}} + 1$로 나눈 것으로 줄여 보십시오.
:::

:::proof
"순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호, "노름 (n)"은 [[norm-in-inner-product-space|내적공간의 노름]]의 번호, "전미분 (n)"은 [[total-derivative|전미분]]의 번호이다. 실수의 계산 (K…)은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고, 벡터의 계산은 [[vector-space-basic-properties|벡터공간의 기본 성질]]의 (B…)와 벡터공간의 공리로 한다. 양수 몇 개의 최소는 [[absolute-value|절댓값]]의 (10)을 거듭 써서 잡고, 그것은 양수이며 각 수 이하이다. 실수 $c \ge 0$이면 순서 (6)의 (iv)에 의해 $c(c + 1)^{-1} \le 1$이다.

**(1).** $q = f(p)$, $A = Df(p)$, $B = Dg(q)$로 두자. [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (1)에 의해 $B \circ A \in L(\mathbb{R}^n, \mathbb{R}^\ell)$이다. $c_0 = \lVert A \rVert_{\mathrm{op}} + 1$로 두면 [[operator-norm|연산자 노름]]의 (1)에 의해 $1 \le c_0$이다. $\varepsilon > 0$이라 하고 $\varepsilon_1 = \varepsilon(2c_0)^{-1}$, $\varepsilon_2 = \varepsilon(2(\lVert B \rVert_{\mathrm{op}} + 1))^{-1}$로 둔다.

- $g$의 미분 조건을 $\varepsilon_1$에 써서 $\delta_g$를 잡는다: $\lVert k \rVert < \delta_g$이고 $q + k \in V$이면 $\lVert g(q + k) - g(q) - Bk \rVert \le \varepsilon_1\lVert k \rVert$이다.
- [[differentiable-implies-continuous-in-rn|전미분가능하면 연속]]의 (1)을 $\varepsilon = 1$에 써서 $\delta_0$을 잡는다: $\lVert h \rVert < \delta_0$이면 $p + h \in U$이고 $\lVert f(p + h) - f(p) \rVert \le c_0\lVert h \rVert$이다.
- $f$의 미분 조건을 $\varepsilon_2$에 써서 $\delta_f$를 잡는다.

$\delta = \min\{\delta_0, \delta_f, \delta_g c_0^{-1}\}$로 두고, $\lVert h \rVert < \delta$이며 $p + h \in U$라 하자. $k = f(p + h) - q$로 두면 $q + k = f(p + h) \in V$이고, $\lVert k \rVert \le c_0\lVert h \rVert < c_0\delta \le \delta_g$이다(순서 (4)의 (i), (iii)). 벡터의 계산과 [[linear-map|선형사상]]의 (T2)에 의해

$$
\begin{aligned}
&g(f(p + h)) - g(f(p)) - B(Ah) \\
&\quad = \bigl(g(q + k) - g(q) - Bk\bigr) \\
&\qquad + B(k - Ah)
\end{aligned}
$$

이다. [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (1)과 연산자 노름의 (2), $f$의 미분 조건에 의해 이것의 노름은

$$
\begin{aligned}
&\varepsilon_1\lVert k \rVert + \lVert B \rVert_{\mathrm{op}}\varepsilon_2\lVert h \rVert \\
&\quad \le \varepsilon_1 c_0\lVert h \rVert + \tfrac{\varepsilon}{2}\lVert h \rVert = \varepsilon\lVert h \rVert
\end{aligned}
$$

이하이다(순서 (2)의 (iii), (4)의 (iii)). 그래서 $B \circ A$가 $p$에서 $g \circ f$의 미분 조건을 만족하고, 정의와 전미분 (1)에 의해 $g \circ f$는 $p$에서 미분가능하며 $D(g \circ f)(p) = B \circ A$이다.

**(2).** $x \in U$마다 $g$가 $f(x)$에서 미분가능하므로 (1)을 $x$에 쓰면 된다.

**(3).** [[matrix-product|행렬의 곱]]의 (3)을 $S = Dg(f(p))$, $T = Df(p)$에 쓰면 $[S \circ T] = [S][T]$이고, (1)에 의해 $S \circ T = D(g \circ f)(p)$이다. [[matrix-of-a-linear-map|선형사상의 행렬]]의 정의에 의해 $L(\mathbb{R}^n, \mathbb{R}^\ell)$의 원소의 행렬은 $\ell \times n$이다.

**(4).** [[differentiable-implies-continuous-in-rn|전미분가능하면 연속]]의 (2)에 의해 $f$는 $p$에서 연속이다. $V$가 열린집합이므로 [[open-set-in-metric-space|열린집합]]의 정의에 의해 $B(f(p), \rho) \subseteq V$인 양수 $\rho$가 있고, [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)의 (c)에 의해 $\lVert x - p \rVert < \delta'$인 모든 $x \in U$에서 $\lVert f(x) - f(p) \rVert < \rho$인 양수 $\delta'$이 있다. $U$가 열린집합이므로 $B(p, r_0) \subseteq U$인 양수 $r_0$이 있다. $r = \min\{\delta', r_0\}$로 두면 [[open-ball|열린 공]]의 (2)에 의해 $B(p, r) \subseteq B(p, r_0) \subseteq U$이고, $x \in B(p, r)$이면 $\lVert x - p \rVert < \delta'$이므로 $f(x) \in B(f(p), \rho) \subseteq V$이다(노름 (3)).

이제 $r$이 결론의 두 조건을 만족하는 양수라 하자. $B(p, r)$는 [[topology-examples|위상의 예]]의 (4)에 의해 열린집합이고 $p \in B(p, r)$이다(열린 공의 (1)). 전미분 (4)의 (i)에 의해 $f|_{B(p, r)}$는 $p$에서 미분가능하고 그 전미분은 $Df(p)$이다. $f|_{B(p, r)}$의 값은 모두 $V$에 들므로 (1)을 $U$ 대신 $B(p, r)$에 쓰면, $x$에서의 값이 $g(f(x))$인 사상 $B(p, r) \to \mathbb{R}^\ell$은 $p$에서 미분가능하고 그 전미분은 $Dg(f(p)) \circ Df(p)$이다.

**(5).** $ge_1 : V \to \mathbb{R}^1$은 정의에 의해 $f(p)$에서 미분가능하고 모든 $k$에서 $D(ge_1)(f(p))k = \langle c, k \rangle e_1$이다. (1)을 $ge_1$에 쓰면, $x$에서의 값이 $g(f(x))e_1$인 사상, 곧 $(g \circ f)e_1$은 $p$에서 미분가능하고 모든 $h$에서

$$
D((g \circ f)e_1)(p)h = \langle c, Df(p)h \rangle e_1
$$

이다. 따라서 $g \circ f$는 $p$에서 미분가능하고, 그 벡터 $b$는 모든 $h$에서 $\langle b, h \rangle e_1 = \langle c, Df(p)h \rangle e_1$을 만족하므로 양변의 $1$에서의 값을 보면 $\langle b, h \rangle = \langle c, Df(p)h \rangle$이다. 또 [[matrix-of-a-linear-map|선형사상의 행렬]]의 (1)과 [[standard-inner-product|표준내적]]의 (4)([[transpose|전치행렬]]과 내적), [[inner-product-space|내적과 내적공간]]의 조건 (i)에 의해 $\langle c, Df(p)h \rangle = \langle [Df(p)]h, c \rangle = \langle h, [Df(p)]^Tc \rangle = \langle [Df(p)]^Tc, h \rangle$이다. [[total-derivative|전미분]]의 (5)의 (i)의 유일성에 의해 $b = [Df(p)]^Tc$이다.
:::

## 예시와 반례

:::example[합성을 두 가지로 미분하기]
$f(x) = (x_1 + x_2, x_1x_2)$인 $f : \mathbb{R}^2 \to \mathbb{R}^2$와 $g(y) = y_1y_1 - 2y_2$인 $g : \mathbb{R}^2 \to \mathbb{R}$를 생각합니다. 좌표 함수 $\pi_j(x) = x_j$에 대하여 [[total-derivative|전미분]]의 (3)과 (5)에 의해 $\pi_j$는 미분가능하고 그 벡터는 $e_j$이므로, [[differentiation-rules-in-rn|전미분의 규칙]]의 (2), (4), (6)에 의해 $f$는 미분가능하고 $[Df(p)]$의 행은 $(1, 1)$과 $(p_2, p_1)$이며, $g$는 미분가능하고 $y$에서의 벡터는 $c = (2y_1, -2)$입니다.

(5)에 의해 $g \circ f$의 $p$에서의 벡터는 $y = f(p)$, 곧 $y_1 = p_1 + p_2$에서

$$
\begin{aligned}
b &= [Df(p)]^Tc \\
&= \bigl(2y_1 - 2p_2,\ 2y_1 - 2p_1\bigr) \\
&= (2p_1, 2p_2)
\end{aligned}
$$

입니다. 한편 직접 쓰면 $g(f(x)) = (x_1 + x_2)(x_1 + x_2) - 2x_1x_2 = x_1x_1 + x_2x_2$이고, 같은 규칙으로 그 벡터는 $2p_1e_1 + 2p_2e_2$이어서 두 계산이 맞습니다.
:::

:::counterexample[합성은 미분가능하지만 바깥 사상은 미분가능하지 않은 예]
$u(t) = |t|$인 $u : \mathbb{R} \to \mathbb{R}$를 [[derivative-in-one-variable-and-total-derivative|1변수 미분과 전미분의 일치]]로 옮긴 $\hat{u} : \mathbb{R}^1 \to \mathbb{R}$는, [[derivative|미분계수와 도함수]]의 (3)에 의해 $u$가 $0$에서 미분가능하지 않으므로 그 항목의 (3)에 의해 $0e_1$에서 미분가능하지 않습니다. $f(x) = x_1x_1e_1$인 $f : \mathbb{R}^2 \to \mathbb{R}^1$은 $f(0_{\mathbb{R}^2}) = 0e_1$이고, $\hat{u}(f(x)) = |x_1x_1| = x_1x_1$입니다([[absolute-value|절댓값]]의 (1), [[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (iii)).

$x_1x_1$은 [[differentiation-rules-in-rn|전미분의 규칙]]의 (4)에 의해 미분가능하고 원점에서의 벡터는 $0_{\mathbb{R}^2}$입니다. 그래서 바깥 함수 $\hat{u}$가 $f(0_{\mathbb{R}^2})$에서 미분가능하지 않아도 합성 $\hat{u} \circ f$는 원점에서 미분가능할 수 있고, (1)의 가정은 결론이 성립하기 위해 꼭 필요한 조건이 아닙니다.
:::

## 확인 질문

:::check[$S \in L(\mathbb{R}^2, \mathbb{R}^3)$이고 $g : \mathbb{R}^3 \to \mathbb{R}^2$가 $S(p)$에서 미분가능하면 $D(g \circ S)(p)$는?]
[[total-derivative|전미분]]의 (3)에 의해 $S$는 모든 점에서 미분가능하고 $DS(p) = S$이므로, (1)에 의해 $D(g \circ S)(p) = Dg(Sp) \circ S$입니다.
:::

:::check[$f : \mathbb{R}^3 \to \mathbb{R}^2$와 $g : \mathbb{R}^2 \to \mathbb{R}^4$가 (1)의 가정을 만족하면 $[D(g \circ f)(p)]$를 어떤 두 행렬의 곱으로 쓸 수 있는가?]
(3)에 의해 $4 \times 2$ 행렬 $[Dg(f(p))]$와 $2 \times 3$ 행렬 $[Df(p)]$의 곱이고, 결과는 $4 \times 3$ 행렬입니다.
:::
