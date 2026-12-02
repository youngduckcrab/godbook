---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.3절 8.3.5소절 Exercises, 연습문제 8.3.14 (p.45) — 문제 '거리의 제곱으로 눌린 사상'과 비슷한 발상(위아래로 누르는 함수에서 미분가능성과 전미분을 얻기)"
  - ref: trench-real-analysis
    loc: "5.4 The Chain Rule and Taylor's Theorem, 연습문제 5.4.8, trench_real_analysis.tex:25395–25411 — 문제 '동차함수에 대한 오일러의 등식'과 같은 발상"
  - ref: lebl-basic-analysis-2
    loc: "8.3절 8.3.5소절 Exercises, 연습문제 8.3.6 의 c), d) (p.44) — 문제 '두 좌표의 곱을 노름으로 나눈 함수'와 같은 종류(원점에서 연속이지만 미분가능하지 않은 함수)"
added: 2026-12-02
---

:::exercise[두 사상의 합성의 전미분의 행렬]
$f, g : \mathbb{R}^2 \to \mathbb{R}^2$를 $f(x) = (x_1 + x_2,\ x_1 - x_2)$, $g(y) = (y_1y_2,\ y_1y_1)$로 정한다.

1. 모든 점 $p$에서 $f$가 미분가능함을 보이고 $[Df(p)]$를 구하라.
2. 모든 점 $q$에서 $g$가 미분가능함을 보이고 $[Dg(q)]$의 두 행을 구하라.
3. [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]으로 $[D(g \circ f)(2, 1)]$을 구하라.
4. $D(g \circ f)(p)$가 가역인 점 $p$를 모두 구하라.
:::

:::solution
미분가능, 전미분, 실숫값 함수의 벡터는 [[total-derivative|전미분]]의 것이고, "규칙 (n)"은 [[differentiation-rules-in-rn|전미분의 규칙]]의 번호이며, 실숫값 함수 $\varphi$의 벡터를 그 항목처럼 $a_\varphi$로 쓴다. $j \in \{1, 2\}$마다 $\pi_j(x) = x_j$로 정한 좌표 함수 $\pi_j : \mathbb{R}^2 \to \mathbb{R}$에 대하여, [[standard-inner-product|표준내적]]의 (2)에 의해 $\pi_je_1$은 $x$를 $\langle e_j, x \rangle e_1$로 보내는 사상이고, 전미분의 (5)의 (i)에 의해 선형사상이다. 전미분의 (3)과 (5)의 (ii)에 의해 $\pi_j$는 모든 점에서 미분가능하고 $a_{\pi_j} = e_j$이다.

**1.** 행이 $(1, 1)$, $(1, -1)$인 행렬을 $A$라 하면 [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)에 의해 $f = T_A$이고, 같은 항목의 (2)에 의해 $f$는 선형사상이다. 전미분의 (3)에 의해 모든 $p$에서 $Df(p) = f$이고, [[matrix-of-a-linear-map|선형사상의 행렬]]의 (2)에 의해 $[Df(p)] = A$이다.

**2.** $g$의 성분 함수는 $\pi_1\pi_2$와 $\pi_1\pi_1$이다. 규칙 (4)의 실숫값 함수의 곱에 의해 두 함수는 모든 점 $q$에서 미분가능하고
$$
\begin{aligned}
a_{\pi_1\pi_2} &= q_2e_1 + q_1e_2 = (q_2, q_1), \\
a_{\pi_1\pi_1} &= q_1e_1 + q_1e_1 = (2q_1, 0)
\end{aligned}
$$
이다. 규칙 (2)에 의해 $g$는 $q$에서 미분가능하고 $[Dg(q)]$의 행은 $(q_2, q_1)$과 $(2q_1, 0)$이다.

**3.** $f(2, 1) = (3, 1)$이다. 1, 2와 연쇄법칙의 (1), (3)에 의해 $[D(g \circ f)(2, 1)] = [Dg(3, 1)]\,A$이고, $[Dg(3, 1)]$의 행은 $(1, 3)$, $(6, 0)$이다. [[matrix-product|행렬의 곱]]의 (2)로 곱하면 $[D(g \circ f)(2, 1)]$의 첫째 행은 $(1 + 3,\ 1 - 3) = (4, -2)$, 둘째 행은 $(6 + 0,\ 6 - 0) = (6, 6)$이다.

**4.** "가역 (n)"은 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 번호이다. $q = f(p) = (p_1 + p_2,\ p_1 - p_2)$로 두면, 연쇄법칙의 (1)과 1에 의해 $D(g \circ f)(p) = Dg(q) \circ f$이다. 1의 행렬 $A$에 대하여 [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)로 계산하면 $f(f(x)) = (2x_1, 2x_2)$이므로 $f \circ (\tfrac{1}{2}f) = (\tfrac{1}{2}f) \circ f = i_{\mathbb{R}^2}$이고, [[isomorphism|동형사상]]의 (1), (2)에 의해 $f$는 가역이며 $f^{-1} = \tfrac{1}{2}f$는 선형사상이다.

$Dg(q)$가 가역이면 동형사상의 (4)에 의해 $D(g \circ f)(p) = Dg(q) \circ f$도 가역이다. 거꾸로 $D(g \circ f)(p)$가 가역이면 $Dg(q) = D(g \circ f)(p) \circ f^{-1}$이므로 같은 이유로 $Dg(q)$도 가역이다. 그래서 $Dg(q)$가 가역인 때를 찾으면 된다. 2에 의해 $Dg(q)h = (q_2h_1 + q_1h_2,\ 2q_1h_1)$이다.

$q_1 = 0$이면 $Dg(q)e_2 = (0, 0)$이므로 가역 (1)의 (다)가 성립하지 않아 $Dg(q)$는 가역이 아니다. $q_1 \ne 0$이고 $Dg(q)h = 0_{\mathbb{R}^2}$라 하자. 둘째 성분에서 $2q_1h_1 = 0$이므로 [[real-number-arithmetic|실수의 계산 법칙]]의 (K10)에 의해 $h_1 = 0$이고, 첫째 성분에서 $q_1h_2 = 0$이므로 $h_2 = 0$이다. 가역 (1)의 (다)에 의해 $Dg(q)$는 가역이다.

따라서 $D(g \circ f)(p)$가 가역인 것은 정확히 $q_1 = p_1 + p_2 \ne 0$일 때이다. 3의 점 $(2, 1)$은 $2 + 1 \ne 0$이므로 그 예이다.
:::

:::exercise[거리의 제곱으로 눌린 사상]
$U$는 $\mathbb{R}^n$의 열린집합이고 $p \in U$이며, $f : U \to \mathbb{R}^m$과 $0 \le c$인 실수 $c$가 모든 $x \in U$에서 $\lVert f(x) \rVert \le c\lVert x - p \rVert^2$을 만족한다.

1. $f(p) = 0_{\mathbb{R}^m}$이고 $f$가 $p$에서 미분가능하며 $Df(p)$가 영사상임을 보여라.
2. 가정의 제곱을 지운 조건 "모든 $x$에서 $\lVert f(x) \rVert \le c\lVert x - p \rVert$"만으로는 $p$에서 미분가능하다는 결론이 나오지 않음을, $p = 0_{\mathbb{R}^n}$에서 이 조건을 $c = 1$로 만족하지만 미분가능하지 않은 사상 $f : \mathbb{R}^n \to \mathbb{R}^1$을 들어 보여라.
:::

:::solution
미분 조건, 미분가능, 전미분은 [[total-derivative|전미분]]의 것이고, "노름 (n)"은 [[norm-in-inner-product-space|노름]]의 번호, "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다.

**1.** $x = p$를 넣으면 $\lVert f(p) \rVert \le c \cdot 0 = 0$이고, 노름 (1)에 의해 $0 \le \lVert f(p) \rVert$이므로 순서 (1)의 (ii)에 의해 $\lVert f(p) \rVert = 0$이며, 노름 (1)에 의해 $f(p) = 0_{\mathbb{R}^m}$이다.

영사상 $o \in L(\mathbb{R}^n, \mathbb{R}^m)$이 $p$에서 $f$의 미분 조건을 만족함을 보인다. 양의 실수 $\varepsilon$을 잡고 $\delta = \varepsilon(c + 1)^{-1}$로 두면 순서 (6)의 (i)과 (4)의 (iv)에 의해 $\delta$는 양수이다. $\lVert h \rVert < \delta$이고 $p + h \in U$인 $h$를 잡자. $0 \le c$이므로 순서 (4)의 (iii)에 의해 $c\lVert h \rVert \le c\delta$이고, $c < c + 1$과 $0 < \varepsilon(c + 1)^{-1}$에서 순서 (4)의 (i)에 의해 $c\delta < (c + 1)\varepsilon(c + 1)^{-1} = \varepsilon$이다. 따라서 $c\lVert h \rVert \le \varepsilon$이고, $0 \le \lVert h \rVert$이므로 순서 (4)의 (iii)에 의해
$$
\begin{aligned}
&\lVert f(p + h) - f(p) - o\,h \rVert \\
&\quad = \lVert f(p + h) \rVert \le c\lVert h \rVert\,\lVert h \rVert \\
&\quad \le \varepsilon\lVert h \rVert
\end{aligned}
$$
이다(첫 등식은 $f(p) = 0_{\mathbb{R}^m}$과 $o\,h = 0_{\mathbb{R}^m}$에서, 둘째 부등식은 가정을 $x = p + h$에 쓴 것에서 나온다). 따라서 $f$는 $p$에서 미분가능하고, 전미분의 (1)에 의해 $Df(p) = o$이다.

**2.** $f(x) = \lVert x \rVert e_1$로 정한 $f : \mathbb{R}^n \to \mathbb{R}^1$을 보자($e_1$은 $\mathbb{R}^1$의 표준기저). 노름 (3), (8)과 노름 (1)에 의해 $\lVert f(x) \rVert = |\lVert x \rVert| = \lVert x \rVert = \lVert x - 0_{\mathbb{R}^n} \rVert$이므로 이 $f$는 $c = 1$로 조건을 만족한다. 그런데 $f$는 $x$에서의 값이 $\lVert x \rVert$인 실숫값 함수에 $e_1$을 곱한 사상이고, [[total-derivative-examples|전미분의 예]]의 (3)에 의해 그 실숫값 함수는 원점에서 미분가능하지 않으므로, 전미분의 실숫값 함수의 미분가능의 정의에 의해 $f$는 원점에서 미분가능하지 않다.
:::

:::exercise[이차형식 ⟨Mx, x⟩ 의 전미분]
$M$은 $n \times n$ 행렬이고 $\varphi(x) = \langle Mx, x \rangle$로 $\varphi : \mathbb{R}^n \to \mathbb{R}$를 정한다.

1. $\varphi$는 모든 점 $p$에서 미분가능하고, 그 벡터([[total-derivative|전미분]]의 (5)의 (ii))가 $Mp + M^Tp$임을 보여라. 특히 $M^T = M$이면 그 벡터는 $2Mp$이다.
2. $n = 2$이고 $M$의 행이 $(1, 2)$, $(0, 3)$일 때, $p = (1, -1)$에서의 벡터를 구하라. 또 벡터가 $0_{\mathbb{R}^2}$인 점이 원점뿐임을 보여라.
:::

:::solution
$M^T$는 [[transpose|전치행렬]]이고, "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다.

**1.** $p, h \in \mathbb{R}^n$이라 하자. [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)에 의해 $M(p + h) = Mp + Mh$이고, [[inner-product-space|내적과 내적공간]]의 (ii)와 (1)로 전개하면
$$
\begin{aligned}
\varphi(p + h) &= \langle Mp, p \rangle + \langle Mp, h \rangle \\
&\quad + \langle Mh, p \rangle + \langle Mh, h \rangle
\end{aligned}
$$
이다. [[standard-inner-product|표준내적]]의 (4)와 내적의 (i)에 의해 $\langle Mh, p \rangle = \langle h, M^Tp \rangle = \langle M^Tp, h \rangle$이고, 내적의 (i)에 의해 $\langle Mp, h \rangle$도 그대로 두면
$$
\begin{aligned}
&\varphi(p + h) - \varphi(p) - \langle Mp + M^Tp, h \rangle \\
&\quad = \langle Mh, h \rangle
\end{aligned}
$$
이다. $K = \lVert T_M \rVert_{\mathrm{op}}$([[operator-norm|선형사상의 연산자 노름]]의 것)로 두면 그 항목의 (1)에 의해 $0 \le K$이고, [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)와 연산자 노름의 (2)에 의해
$$
|\langle Mh, h \rangle| \le \lVert Mh \rVert\,\lVert h \rVert \le K\lVert h \rVert\,\lVert h \rVert
$$
이다. 양의 실수 $\varepsilon$에 대하여 $\delta = \varepsilon(K + 1)^{-1}$로 두면, 문제 2의 1의 계산을 $c$ 대신 $K$로 그대로 하여 $\lVert h \rVert < \delta$이면 $K\lVert h \rVert \le \varepsilon$이고, 순서 (4)의 (iii)에 의해 $|\langle Mh, h \rangle| \le \varepsilon\lVert h \rVert$이다. [[total-derivative|전미분]]의 (5)의 (ii)에 의해 $\varphi$는 $p$에서 미분가능하고 그 벡터는 $Mp + M^Tp$이다. $M^T = M$이면 이것은 $Mp + Mp = 2Mp$이다.

**2.** $M^T$의 행은 $(1, 0)$, $(2, 3)$이다([[transpose|전치행렬]]의 정의). 행렬과 벡터의 곱의 (1)에 의해 $p = (1, -1)$에서 $Mp = (1 - 2,\ -3) = (-1, -3)$, $M^Tp = (1,\ 2 - 3) = (1, -1)$이므로 벡터는 $(0, -4)$이다.

일반의 점 $p$에서 벡터는 $Mp + M^Tp = (2p_1 + 2p_2,\ 2p_1 + 6p_2)$이다. 이것이 $0_{\mathbb{R}^2}$이면 $2p_1 + 2p_2 = 0$에서 $p_1 = -p_2$이고, 둘째 식에 넣으면 $4p_2 = 0$이므로 [[real-number-arithmetic|실수의 계산 법칙]]의 (K10)에 의해 $p_2 = 0$, 따라서 $p_1 = 0$이다. 거꾸로 원점에서는 벡터가 $0_{\mathbb{R}^2}$이다.
:::

:::exercise[동차함수에 대한 오일러의 등식]
$k$는 자연수이고 $g : \mathbb{R}^n \to \mathbb{R}$는 모든 점에서 미분가능하며, $0 < t$인 모든 실수 $t$와 모든 $x \in \mathbb{R}^n$에서 $g(tx) = t^kg(x)$를 만족한다. $x$에서의 $g$의 벡터([[total-derivative|전미분]]의 (5)의 (ii))를 $a(x)$라 하자.

1. 모든 $x \in \mathbb{R}^n$에서 $\langle a(x), x \rangle = k\,g(x)$임을 보여라.
2. $g(x) = x_1x_1x_2$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$가 $k = 3$으로 가정을 만족함을 보이고, 1의 등식을 직접 확인하라.
:::

:::solution
"순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다.

**1.** $x \in \mathbb{R}^n$을 잡는다. $\mathbb{R}^n$은 열린집합이고 $B(x, 1) \subseteq \mathbb{R}^n$이므로, [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (3)을 $p = x$, $v = x$, $\rho = 1$에 쓴다. $r = (\lVert x \rVert + 1)^{-1}$은 양수이고, $1 \le \lVert x \rVert + 1$이므로 순서 (6)의 (ii)(등호인 경우는 그대로)에 의해 $r \le 1$이다. 같은 항목의 (3)의 (ii)에 의해 $s \in (-r, r)$에서의 값이 $g(x + sx)$인 실함수 $\varphi : (-r, r) \to \mathbb{R}$는 $0$에서 미분가능하고 $\varphi'(0) = \langle a(x), x \rangle$이다.

한편 $s \in (-r, r)$이면 $-1 \le -r < s$이므로 $0 < 1 + s$이고, $x + sx = (1 + s)x$이므로 가정에 의해 $\varphi(s) = (1 + s)^kg(x)$이다. $u(s) = 1 + s$로 정한 $u : (-r, r) \to \mathbb{R}$는 [[derivative|미분계수와 도함수]]의 (1)에 의해 미분가능하고 $u'(0) = 1$이며, $q(y) = y^k$로 정한 $q : \mathbb{R} \to \mathbb{R}$는 [[derivative-of-power|거듭제곱 함수의 미분]]의 (1)에 의해 $q'(1) = k \cdot 1^{k-1} = k$이다. [[chain-rule|연쇄법칙]]의 (1)에 의해 $(q \circ u)'(0) = q'(u(0))\,u'(0) = k$이고, $\varphi$는 $q \circ u$의 $g(x)$배이므로 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (1)에 의해 $\varphi'(0) = k\,g(x)$이다. 미분계수는 하나뿐이므로 $\langle a(x), x \rangle = k\,g(x)$이다.

**2.** $0 < t$이면 $g(tx) = (tx_1)(tx_1)(tx_2) = (ttt)(x_1x_1x_2) = t^3g(x)$이다([[real-number-arithmetic|실수의 계산 법칙]]의 (K1), (K2)와 [[power-of-a-real-number|거듭제곱]]의 (1)). 좌표 함수 $\pi_j$의 벡터는 $e_j$이므로([[total-derivative|전미분]]의 (3), (5)), [[differentiation-rules-in-rn|전미분의 규칙]]의 (4)를 두 번 쓰면 $g = (\pi_1\pi_1)\pi_2$는 모든 점에서 미분가능하고
$$
\begin{aligned}
a(x) &= x_2(x_1e_1 + x_1e_1) + x_1x_1e_2 \\
&= (2x_1x_2,\ x_1x_1)
\end{aligned}
$$
이다. 따라서 $\langle a(x), x \rangle = 2x_1x_2x_1 + x_1x_1x_2 = 3x_1x_1x_2 = 3g(x)$이고, 1의 등식과 맞는다.
:::

:::exercise[등위집합 위의 곡선과 벡터의 직교]
$U$는 $\mathbb{R}^n$의 열린집합이고, $g : U \to \mathbb{R}$는 모든 점에서 미분가능하며, $x$에서의 그 벡터를 $a(x)$라 하자. $c$는 실수이다.

1. $I$가 구간이고 곡선 $\gamma : I \to \mathbb{R}^n$이 모든 $s \in I$에서 $\gamma(s) \in U$, $g(\gamma(s)) = c$를 만족하며 $t \in I$에서 미분가능하면, $\langle a(\gamma(t)), \gamma'(t) \rangle = 0$임을 보여라.
2. $n = 2$, $U = \mathbb{R}^2$, $g(x) = x_2 - x_1x_1x_1$, $c = 0$이고 $I = \mathbb{R}$에서 $\gamma(t) = (t, ttt)$일 때 1의 등식을 직접 확인하라.
:::

:::solution
곡선과 그 미분계수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이다.

**1.** $t$에서의 값이 $g(\gamma(t))$인 실함수 $g \circ \gamma : I \to \mathbb{R}$는 값이 $c$인 상수함수이므로, [[derivative|미분계수와 도함수]]의 (1)에 의해 $I$의 모든 점에서 미분가능하고 미분계수는 $0$이다. 한편 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해 $(g \circ \gamma)'(t) = \langle a(\gamma(t)), \gamma'(t) \rangle$이다. 미분계수는 하나뿐이므로 $\langle a(\gamma(t)), \gamma'(t) \rangle = 0$이다. $t$가 $I$의 끝점이어도 같다.

**2.** [[interval|구간]]의 (2)에 의해 $\mathbb{R}$은 구간이고, 모든 $t$에서 $g(\gamma(t)) = ttt - ttt = 0$이다. 좌표 함수 $\pi_j$의 벡터는 $e_j$이므로([[total-derivative|전미분]]의 (3), (5)), [[differentiation-rules-in-rn|전미분의 규칙]]의 (4)를 두 번 쓰고 (6)을 쓰면 $g = \pi_2 + (-1)(\pi_1\pi_1)\pi_1$은 모든 점에서 미분가능하고
$$
\begin{aligned}
a(x) &= e_2 - \bigl(x_1(x_1e_1 + x_1e_1) \\
&\qquad + x_1x_1e_1\bigr) \\
&= (-3x_1x_1,\ 1)
\end{aligned}
$$
이다. 곡선의 성분 $t$와 $ttt$의 미분계수는 [[derivative-of-power|거듭제곱 함수의 미분]]의 (1)에 의해 $1$과 $3tt$이므로 $\gamma'(t) = (1, 3tt)$이다. $a(\gamma(t)) = (-3tt, 1)$이고
$$
\langle a(\gamma(t)), \gamma'(t) \rangle = -3tt + 3tt = 0
$$
이다.
:::

:::exercise[두 좌표의 곱을 노름으로 나눈 함수]
$x \ne 0_{\mathbb{R}^2}$이면 $g(x) = x_1x_2\lVert x \rVert^{-1}$이고 $g(0_{\mathbb{R}^2}) = 0$인 $g : \mathbb{R}^2 \to \mathbb{R}$를 생각한다.

1. 모든 $x \in \mathbb{R}^2$에서 $|g(x)| \le \tfrac{1}{2}\lVert x \rVert$임을 보여라. 따라서 $g$는 원점에서 연속이다.
2. 모든 실수 $t$에서 $g(te_1) = g(te_2) = 0$임을 보여라.
3. $g$가 원점에서 미분가능하지 않음을 보여라.
:::

:::solution
"순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호, "절댓값 (n)"은 [[absolute-value|절댓값]]의 번호, "노름 (n)"은 [[norm-in-inner-product-space|노름]]의 번호이다. 노름 (1)에 의해 $x \ne 0_{\mathbb{R}^2}$이면 $\lVert x \rVert \ne 0$이므로 $g$는 정해진다.

**1.** 절댓값 (5)에 의해 $x_1x_1 = |x_1|\,|x_1|$, $x_2x_2 = |x_2|\,|x_2|$이므로, 전개하면
$$
\begin{aligned}
&x_1x_1 + x_2x_2 - 2|x_1|\,|x_2| \\
&\quad = (|x_1| - |x_2|)(|x_1| - |x_2|) \ge 0
\end{aligned}
$$
이다(순서 (5)의 (iii)). 노름 (8)과 절댓값 (4)에 의해 $2|x_1x_2| \le \lVert x \rVert^2$이다. $x \ne 0_{\mathbb{R}^2}$이면 절댓값 (4), (9)에 의해 $|g(x)| = |x_1x_2|\,\lVert x \rVert^{-1} \le \tfrac{1}{2}\lVert x \rVert^2\lVert x \rVert^{-1} = \tfrac{1}{2}\lVert x \rVert$이고, $x = 0_{\mathbb{R}^2}$이면 두 변이 $0$이다.

양의 실수 $\varepsilon$에 대하여 $\delta = \varepsilon$으로 두면 $\lVert x - 0_{\mathbb{R}^2} \rVert < \delta$에서 $|g(x) - g(0_{\mathbb{R}^2})| \le \tfrac{1}{2}\lVert x \rVert < \varepsilon$이므로, [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)에 의해 $g$는 원점에서 연속이다.

**2.** $te_1 = (t, 0)$의 두 좌표의 곱은 $t \cdot 0 = 0$이므로 $t \ne 0$이면 $g(te_1) = 0$이고, $t = 0$이면 정의에 의해 $0$이다. $te_2$도 같다.

**3.** $g$가 원점에서 미분가능하다고 하고, [[total-derivative|전미분]]의 (5)의 (ii)의 벡터를 $a$라 하자. 그 조건을 $\varepsilon = \tfrac{1}{8}$에 써서 양수 $\delta$를 얻고 $s = \tfrac{\delta}{2}$로 둔다.

먼저 $h = se_1$이면 $\lVert h \rVert = s < \delta$이고 2에 의해 $g(h) = 0$이므로 $|0 - 0 - sa_1| \le \tfrac{1}{8}s$, 곧 $|a_1| \le \tfrac{1}{8}$이다(순서 (6)의 (iv)). 같은 방법으로 $h = se_2$에서 $|a_2| \le \tfrac{1}{8}$이다.

이제 $h = (s, s)$로 두자. 노름 (8)과 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\lVert h \rVert = \sqrt{2ss} = \sqrt{2}\,s$이다. $2 < 4$이므로 제곱근의 존재의 (2)에 의해 $\sqrt{2} < 2$이고, $\lVert h \rVert < 2s = \delta$이다. 정의에 의해 $g(h) = ss(\sqrt{2}\,s)^{-1} = s(\sqrt{2})^{-1}$이고, $\sqrt{2} < 2$와 순서 (6)의 (ii)에 의해 $\tfrac{1}{2}s < g(h)$이다. 한편 [[triangle-inequality|삼각부등식]]의 (1)과 절댓값 (4), (1)에 의해 $|\langle a, h \rangle| = |sa_1 + sa_2| \le s|a_1| + s|a_2| \le \tfrac{1}{4}s$이다. 삼각부등식의 (1)과 절댓값 (6)에 의해 $g(h) \le |g(h) - \langle a, h \rangle| + |\langle a, h \rangle|$이고 $g(0_{\mathbb{R}^2}) = 0$이므로
$$
\begin{aligned}
&|g(h) - g(0_{\mathbb{R}^2}) - \langle a, h \rangle| \\
&\quad \ge g(h) - |\langle a, h \rangle| \\
&\quad > \tfrac{1}{2}s - \tfrac{1}{4}s = \tfrac{1}{4}s
\end{aligned}
$$
이다. 그런데 $\tfrac{1}{8}\lVert h \rVert = \tfrac{1}{8}\sqrt{2}\,s < \tfrac{1}{8} \cdot 2s = \tfrac{1}{4}s$이므로, 왼쪽은 $\tfrac{1}{8}\lVert h \rVert$보다 크다. 이것은 $\delta$를 고른 조건에 어긋난다. 따라서 $g$는 원점에서 미분가능하지 않다.

1에 의해 $g$는 [[differentiable-implies-continuous-in-rn|전미분가능하면 연속]]의 (3)의 어림과 같은 꼴의 부등식 $|g(x) - g(0_{\mathbb{R}^2})| \le \tfrac{1}{2}\lVert x \rVert$를 만족하고 두 좌표축 위에서는 상수이지만, 그것만으로는 미분가능하지 않다.
:::
