---
written_by: Claude
status: reviewed
sources:
  - ref: trench-real-analysis
    loc: "5.3 Partial Derivatives and the Differential, 연습문제 5.3.5–5.3.6, trench_real_analysis.tex:23760–23772 — 문제 'exp(x₁x₂) 의 이계 편도함수'와 같은 종류의 계산(지수함수가 든 함수의 이계 편도함수를 모두 구하기). 출처의 함수는 (c)의 xe^{yz} 등이다"
  - ref: lebl-basic-analysis-2
    loc: "8.4절 8.4.3소절 Exercises, 연습문제 8.4.3 (p.50) — 문제 '전미분이 유계인 사상의 크기 어림'의 1과 같은 발상(한 점의 값과 도함수의 어림으로 함숫값의 크기를 누르기). 출처의 정의역은 단위 원판이고 편도함수의 어림에서 시작한다"
  - ref: lebl-basic-analysis-2
    loc: "8.6절 8.6.1소절 Exercises, 연습문제 8.6.6 (p.63) — 문제 '이계 편도함수의 연속에서 얻는 두 번 연속미분가능'과 같은 발상(이계 편도함수에 대한 가정에서 일계 편도함수의 연속을 얻기). 출처의 가정은 이계 편도함수가 유계라는 것이고 결론은 연속미분가능이다"
added: 2026-12-02
---

:::exercise[exp(x₁x₂) 의 이계 편도함수]
$g(x) = \exp(x_1 x_2)$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$를 생각한다.

1. 모든 $x \in \mathbb{R}^2$에서 $\partial_1 g(x)$와 $\partial_2 g(x)$를 구하라.
2. 모든 $x \in \mathbb{R}^2$에서 네 이계 편도함수 $\partial_1 \partial_1 g(x)$, $\partial_2 \partial_1 g(x)$, $\partial_1 \partial_2 g(x)$, $\partial_2 \partial_2 g(x)$를 구하라.
3. $g$가 $\mathbb{R}^2$ 위에서 두 번 연속미분가능함을 보이고, 2의 두 혼합 편도함수가 [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)와 맞는지 확인하라.
:::

:::solution
편도함수와 그 번호는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 이계 편도함수는 [[second-partial-derivatives|이계 편도함수]]의 것이다. $e_1 = (1, 0)$, $e_2 = (0, 1)$은 $\mathbb{R}^2$의 표준기저이고, 실수 $t$와 $p \in \mathbb{R}^2$에서 $p + te_1 = (p_1 + t, p_2)$, $p + te_2 = (p_1, p_2 + t)$이다([[real-function-space|실숫값 함수의 공간]]의 $\mathbb{R}^n$의 계산). $U = \mathbb{R}^2$에서는 모든 $t$에서 $p + te_j \in U$이므로, 편도함수의 정의의 $r$로 $r = 1$을 쓸 수 있고 $\alpha_1$의 정의역은 구간 $(-1, 1)$이다. 아래에서 미분계수는 [[derivative|미분계수와 도함수]]의 것이다.

**준비: 한 변수 함수의 미분.** 실수 $c$, $k$에 대하여 $t$에서의 값이 $ct + k$인 함수 $(-1, 1) \to \mathbb{R}$는 미분가능하고 미분계수가 늘 $c$이다(미분계수의 (1)). [[exponential-function|지수함수]]의 (3)에 의해 $\exp$는 미분가능하고 $\exp' = \exp$이다. $\mathbb{R}$은 [[interval|구간]]의 (2)에 의해 구간이므로 [[chain-rule|연쇄 법칙]]의 (2)에 의해, $t$에서의 값이 $\exp(ct + k)$인 함수 $(-1, 1) \to \mathbb{R}$는 미분가능하고 그 미분계수는 $c\exp(ct + k)$이다. 이것을 (가)라 한다.

**1.** $p \in \mathbb{R}^2$를 정한다. $\alpha_1(t) = g(p + te_1) = \exp\bigl((p_1 + t)p_2\bigr) = \exp(p_2 t + p_1 p_2)$이므로 (가)를 $c = p_2$, $k = p_1 p_2$에 쓰면 $\alpha_1$은 $0$에서 미분가능하고 $\alpha_1'(0) = p_2 \exp(p_1 p_2)$이다. 따라서 $\partial_1 g(p)$가 있고 $\partial_1 g(p) = p_2 \exp(p_1 p_2)$이다. 같은 방식으로 $g(p + te_2) = \exp(p_1 t + p_1 p_2)$이므로 $\partial_2 g(p) = p_1 \exp(p_1 p_2)$이다. 곧 모든 $x$에서
$$
\begin{aligned}
\partial_1 g(x) &= x_2 \exp(x_1 x_2), \\
\partial_2 g(x) &= x_1 \exp(x_1 x_2)
\end{aligned}
$$
이다.

**2.** 1에 의해 $\mathbb{R}^2$의 모든 점에서 $\partial_1 g$, $\partial_2 g$가 있으므로, 이계 편도함수의 정의의 $V$로 $\mathbb{R}^2$ 자신을 쓴다($\mathbb{R}^2$는 [[open-set-in-metric-space]]의 (1)에 의해 열린집합이다). $p \in \mathbb{R}^2$를 정한다.

- $h_1 = \partial_1 g$에 대하여 $h_1(p + te_1) = p_2 \exp(p_2 t + p_1 p_2)$이다. (가)와 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (1)에 의해 이 함수는 $0$에서 미분가능하고 미분계수는 $p_2 \cdot p_2 \exp(p_1 p_2)$이다. 따라서 $\partial_1 \partial_1 g(p) = p_2^2 \exp(p_1 p_2)$이다.
- $h_1(p + te_2) = (p_2 + t)\exp(p_1 t + p_1 p_2)$이다. 앞 인수는 미분계수가 $1$이고 $0$에서의 값이 $p_2$이며, 뒤 인수는 (가)에 의해 미분계수가 $p_1 \exp(p_1 t + p_1 p_2)$이고 $0$에서의 값이 $\exp(p_1 p_2)$이다. 미분 법칙의 (4)에 의해 이 함수는 $0$에서 미분가능하고 미분계수는 $p_2 \cdot p_1 \exp(p_1 p_2) + 1 \cdot \exp(p_1 p_2)$이다. 따라서 $\partial_2 \partial_1 g(p) = (1 + p_1 p_2)\exp(p_1 p_2)$이다.
- $h_2 = \partial_2 g$에 대하여 $h_2(p + te_1) = (p_1 + t)\exp(p_2 t + p_1 p_2)$이고, 같은 계산으로 $\partial_1 \partial_2 g(p) = p_1 \cdot p_2 \exp(p_1 p_2) + \exp(p_1 p_2) = (1 + p_1 p_2)\exp(p_1 p_2)$이다.
- $h_2(p + te_2) = p_1 \exp(p_1 t + p_1 p_2)$이므로 $\partial_2 \partial_2 g(p) = p_1^2 \exp(p_1 p_2)$이다.

**3.** $\mathbb{R}^2$에 유클리드 거리를 준다. [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 두 좌표 함수 $c_1$, $c_2 : \mathbb{R}^2 \to \mathbb{R}$는 연속이고, 같은 항목의 (2)에 의해 그 곱 $m = c_1 c_2$와, 상수함수와 이것들의 합과 곱은 모두 연속이다. [[exponential-function|지수함수]]의 (2)와 [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)에 의해 $\exp : \mathbb{R} \to \mathbb{R}$는 보통 위상 사이에서 연속이므로, [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $E = \exp \circ m$, 곧 $x$에서의 값이 $\exp(x_1 x_2)$인 함수 $\mathbb{R}^2 \to \mathbb{R}$는 연속이다. $g = E$이고, 1, 2의 여섯 함수 $\partial_1 g$, $\partial_2 g$, $\partial_m \partial_\ell g$는 차례로 $c_2 E$, $c_1 E$, $(c_2 c_2)E$, $(1 + c_1 c_2)E$, $(1 + c_1 c_2)E$, $(c_1 c_1)E$이므로(여기서 $1$은 값이 $1$인 상수함수) 다시 ℝᵐ 값 함수의 연속의 (2)에 의해 모두 연속이다. 1, 2에 의해 모든 $\ell$, $m \in \{1, 2\}$에서 $\partial_\ell g$와 $\partial_m \partial_\ell g$가 $\mathbb{R}^2$의 모든 점에서 있으므로, $g$는 $\mathbb{R}^2$ 위에서 두 번 연속미분가능하다.

혼합 편도함수의 대칭의 (2)는 이 경우 모든 $x$에서 $\partial_2 \partial_1 g(x) = \partial_1 \partial_2 g(x)$라고 말하고, 2의 계산에서 두 값은 모두 $(1 + x_1 x_2)\exp(x_1 x_2)$로 실제로 같다.
:::

:::exercise[전미분이 유계인 사상의 크기 어림]
$m$, $n$은 자연수이고 $f : \mathbb{R}^n \to \mathbb{R}^m$은 $\mathbb{R}^n$에서 미분가능한 사상이며, 실수 $M$이 모든 $x \in \mathbb{R}^n$에서 $\lVert Df(x) \rVert_{\mathrm{op}} \le M$을 만족한다고 하자. $0 = 0_{\mathbb{R}^n}$으로 쓴다.

1. 모든 $x \in \mathbb{R}^n$에서 $\lVert f(x) \rVert \le \lVert f(0) \rVert + M\lVert x \rVert$임을 보여라.
2. 모든 $x \in \mathbb{R}^n$에서 $\lVert f(x) - f(0) - Df(0)x \rVert \le 2M\lVert x \rVert$임을 보여라.
:::

:::solution
$\mathbb{R}^n$은 [[open-set-in-metric-space]]의 (1)에 의해 열린집합이고, [[convex-set|볼록집합]]의 (2)의 (i)에 의해 볼록이다.

**1.** [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (1)을 $U = \mathbb{R}^n$과 두 점 $x$, $0$에 쓰면 $\lVert f(x) - f(0) \rVert \le M\lVert x - 0 \rVert = M\lVert x \rVert$이다. [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (1)에 의해
$$
\begin{aligned}
\lVert f(x) \rVert &= \lVert (f(x) - f(0)) + f(0) \rVert \\
&\le \lVert f(x) - f(0) \rVert + \lVert f(0) \rVert \\
&\le M\lVert x \rVert + \lVert f(0) \rVert
\end{aligned}
$$
이다.

**2.** $T = Df(0)$으로 둔다. $x \in \mathbb{R}^n$이면 $Df(x) - T = Df(x) + (-1)T$이므로 [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (2)에 의해
$$
\begin{aligned}
\lVert Df(x) - T \rVert_{\mathrm{op}} &\le \lVert Df(x) \rVert_{\mathrm{op}} \\
&\qquad + |-1|\,\lVert T \rVert_{\mathrm{op}} \\
&\le M + M = 2M
\end{aligned}
$$
이다. 볼록집합 위의 평균값 부등식의 (4)를 $A = \mathbb{R}^n$, 이 $T$, 상수 $2M$과 두 점 $p = 0$, $q = x$에 쓰면 $\lVert f(x) - f(0) - T(x - 0) \rVert \le 2M\lVert x - 0 \rVert$, 곧 구하는 부등식이다.
:::

:::exercise[∂₁g = x₂ 이고 ∂₂g = −x₁ 인 함수가 있는지]
$U$를 $\mathbb{R}^2$의 공집합이 아닌 열린집합이라 하자.

1. $U$의 모든 점에서 $\partial_1 g$와 $\partial_2 g$가 있고 모든 $x \in U$에서 $\partial_1 g(x) = x_2$, $\partial_2 g(x) = -x_1$인 함수 $g : U \to \mathbb{R}$는 없음을 보여라.
2. 둘째 조건을 $\partial_2 g(x) = x_1$로 바꾸면 그런 $g$가 있음을 보여라.
:::

:::solution
$c_1$, $c_2 : U \to \mathbb{R}$는 좌표 함수를 $U$로 제한한 함수, 곧 $c_k(x) = x_k$이다. 편도함수의 번호는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 그 (6)의 (ii)에 의해 모든 $x \in U$에서 $\partial_1 c_1(x) = \partial_2 c_2(x) = 1$, $\partial_2 c_1(x) = \partial_1 c_2(x) = 0$이다.

**1.** 그런 $g$가 있다고 하자. 함수 $\partial_1 g : U \to \mathbb{R}$는 $c_2$와 같고, 함수 $\partial_2 g : U \to \mathbb{R}$는 $x$에서의 값이 $(-1)c_1(x)$인 함수 $(-1)c_1$과 같다.

[[second-partial-derivatives|이계 편도함수]]의 정의를 $V = U$로 쓴다. 모든 $x \in U$에서 $\partial_2(\partial_1 g)(x) = \partial_2 c_2(x) = 1$이므로 $\partial_2 \partial_1 g(x)$가 있고 그 값은 $1$이다. 또 편도함수의 (5)의 상수배의 규칙에 의해 $\partial_1(\partial_2 g)(x) = (-1)\partial_1 c_1(x) = -1$이므로 $\partial_1 \partial_2 g(x)$가 있고 그 값은 $-1$이다. 이계 편도함수의 (1)에 의해 이 두 값은 $V$를 어떻게 잡든 같다.

점 $p \in U$를 하나 잡고, $U$가 열린집합이므로 $B(p, r) \subseteq U$인 실수 $r > 0$을 잡는다([[open-set-in-metric-space]]의 정의). $B(p, r)$의 모든 점에서 $\partial_1 g$, $\partial_2 g$, $\partial_2 \partial_1 g$가 있고, 함수 $\partial_2 \partial_1 g : B(p, r) \to \mathbb{R}$는 값이 $1$인 상수함수이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)에 의해 연속이고 특히 $p$에서 연속이다. [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (1)을 $\ell = 1$, $m = 2$에 쓰면 $\partial_1 \partial_2 g(p) = \partial_2 \partial_1 g(p) = 1$이다. 그런데 앞 문단에서 $\partial_1 \partial_2 g(p) = -1$이므로 $1 = -1$이 되어 맞지 않는다. 따라서 그런 $g$는 없다.

**2.** $g = c_1 c_2$, 곧 $g(x) = x_1 x_2$로 둔다. 편도함수의 (5)의 곱의 규칙에 의해 모든 $x \in U$에서
$$
\begin{aligned}
\partial_1 g(x) &= 1 \cdot x_2 + x_1 \cdot 0 = x_2, \\
\partial_2 g(x) &= 0 \cdot x_2 + x_1 \cdot 1 = x_1
\end{aligned}
$$
이다. 이 경우에는 $\partial_2 \partial_1 g(x) = \partial_1 \partial_2 g(x) = 1$이어서 1과 같은 어긋남이 생기지 않는다.
:::

:::exercise[이계 편도함수가 모두 0 인 함수]
$n$은 자연수이고 $U$는 $\mathbb{R}^n$의 연결 열린집합([[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 정의)이다.

1. $\varphi : U \to \mathbb{R}$에서 모든 $j \in \{1, \dots, n\}$에 대하여 $U$의 모든 점에서 $\partial_j \varphi$가 있고 그 값이 $0$이면 $\varphi$는 상수임을 보여라.
2. $g : U \to \mathbb{R}$에서 모든 $\ell, m \in \{1, \dots, n\}$에 대하여 $U$의 모든 점에서 $\partial_\ell g$와 $\partial_m \partial_\ell g$가 있고 모든 $x \in U$에서 $\partial_m \partial_\ell g(x) = 0$이라 하자. 그러면 모든 $x \in U$에서 $g(x) = \langle a, x \rangle + b$인 $a \in \mathbb{R}^n$과 실수 $b$가 있음을 보여라.
:::

:::solution
편도함수의 번호는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이다. $U$에는 유클리드 거리의 부분공간 거리를 준다.

**1.** 모든 $j$에서 함수 $\partial_j \varphi : U \to \mathbb{R}$는 값이 $0$인 상수함수이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)에 의해 연속이다. [[continuous-partials-imply-differentiable|편도함수가 연속이면 미분가능]]의 (3)에 의해 $\varphi$는 $U$에서 미분가능하고, 같은 항목의 (1)을 $V = U$에 쓰면 $p \in U$에서의 $\varphi$의 벡터는 $(\partial_1 \varphi(p), \dots, \partial_n \varphi(p)) = (0, \dots, 0) = 0_{\mathbb{R}^n}$이다. 연결 열린집합에서 전미분이 0 이면 상수의 (4)에 의해 $\varphi$는 상수이다.

**2.** $U = \emptyset$이면 $a = 0_{\mathbb{R}^n}$, $b = 0$으로 두면 따질 점이 없다. $U \ne \emptyset$이라 하고 점 $x_0 \in U$를 하나 정한다.

(가) $\ell \in \{1, \dots, n\}$을 정하고 $h = \partial_\ell g : U \to \mathbb{R}$라 하자. [[second-partial-derivatives|이계 편도함수]]의 (1)에 의해, $x \in U$에서 $\partial_m \partial_\ell g(x)$가 있다는 것은 $V = U$로 둔 함수 $h$의 $m$번째 편도함수가 $x$에서 있다는 것과 같고 값도 같다. 따라서 모든 $m$에서 $U$의 모든 점에서 $\partial_m h$가 있고 그 값은 $0$이다. 1에 의해 $h$는 상수이다. 곧 $a_\ell = \partial_\ell g(x_0)$로 두면 모든 $x \in U$에서 $\partial_\ell g(x) = a_\ell$이다. $a = (a_1, \dots, a_n)$으로 둔다.

(나) $\lambda(x) = \langle a, x \rangle$로 정한 $\lambda : U \to \mathbb{R}$의 편도함수를 구한다. [[total-derivative|전미분]]의 (5)의 (i)에 의해 $y$에서의 값이 $\langle a, y \rangle e_1$인 사상 $S : \mathbb{R}^n \to \mathbb{R}^1$은 선형사상이고, $\lambda e_1 = S|_U$이다. 편도함수의 (6)의 (iii)에 의해 모든 $x \in U$와 $j$에서 $\partial_j(\lambda e_1)(x) = Se_j = \langle a, e_j \rangle e_1 = a_j e_1$이다([[standard-inner-product|표준내적]]의 (2)). 편도함수의 정의의 $\mathbb{R}^m$ 값 사상의 문단에 의해 $\partial_j(\lambda e_1)(x) = \partial_j \lambda(x)\, e_1$이므로 $\partial_j \lambda(x)\, e_1 = a_j e_1$이고, [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)에 의해 $t$에서 $te_1$로 가는 함수는 전단사이므로 $\partial_j \lambda(x) = a_j$이다.

(다) $\psi = g + (-1)\lambda$, 곧 $\psi(x) = g(x) - \langle a, x \rangle$로 둔다. 편도함수의 (5)의 합과 상수배의 규칙과 (가), (나)에 의해 모든 $x \in U$와 $j$에서 $\partial_j \psi(x)$가 있고 $\partial_j \psi(x) = a_j - a_j = 0$이다. 1에 의해 $\psi$는 상수이다. $b = \psi(x_0)$로 두면 모든 $x \in U$에서 $g(x) - \langle a, x \rangle = b$, 곧 $g(x) = \langle a, x \rangle + b$이다.
:::

:::exercise[이계 편도함수의 연속에서 얻는 두 번 연속미분가능]
$n$은 자연수, $U$는 $\mathbb{R}^n$의 열린집합, $g : U \to \mathbb{R}$라 하자. 모든 $\ell, m \in \{1, \dots, n\}$에 대하여 $U$의 모든 점에서 $\partial_\ell g$와 $\partial_m \partial_\ell g$가 있고, 함수 $\partial_m \partial_\ell g : U \to \mathbb{R}$가 모두 연속이라 하자. 그러면 $g$가 $U$ 위에서 두 번 연속미분가능함을 보여라. 곧 [[second-partial-derivatives|이계 편도함수]]의 정의에서 $g$와 $\partial_\ell g$의 연속은 따로 가정하지 않아도 된다.
:::

:::solution
$U$에는 유클리드 거리의 부분공간 거리를, $\mathbb{R}$에는 보통 거리를 준다. 이계 편도함수의 정의에 따르면 보일 것은 $g$와 모든 $\partial_\ell g : U \to \mathbb{R}$가 연속이라는 것뿐이다. 나머지 조건은 가정에 있다.

**$\partial_\ell g$의 연속.** $\ell$을 정하고 $h = \partial_\ell g : U \to \mathbb{R}$라 하자. 이계 편도함수의 (1)에 의해, $x \in U$에서 $\partial_m \partial_\ell g(x)$가 있다는 것은 $V = U$로 둔 함수 $h$의 $m$번째 편도함수 $\partial_m h(x)$가 있다는 것과 같고 두 값은 같다. 따라서 모든 $m$에서 $U$의 모든 점에서 $\partial_m h$가 있고, 함수 $\partial_m h : U \to \mathbb{R}$는 $\partial_m \partial_\ell g$와 같아서 연속이다. [[continuous-partials-imply-differentiable|편도함수가 연속이면 미분가능]]의 (3)에 의해 $h$는 $U$에서 미분가능하고, [[differentiable-implies-continuous-in-rn|전미분가능하면 연속]]의 (3)에 의해 $h$는 $U$의 모든 점에서 연속이다. [[continuity-in-metric-spaces|거리공간의 연속]]의 (1), (2)에 의해 $h = \partial_\ell g$는 연속이다.

**$g$의 연속.** 앞 문단에 의해 모든 $\ell$에서 $U$의 모든 점에서 $\partial_\ell g$가 있고 $\partial_\ell g : U \to \mathbb{R}$가 연속이다. 다시 편도함수가 연속이면 미분가능의 (3)에 의해 $g$는 $U$에서 미분가능하고, 전미분가능하면 연속의 (3)에 의해 $g$는 연속이다.

따라서 $g$는 $U$ 위에서 두 번 연속미분가능하다.
:::

:::exercise[한 직선 위에서만 미분가능하지 않은 계단 함수]
$x_1 \ge 0$이면 $f(x) = 1$, $x_1 < 0$이면 $f(x) = 0$으로 정한 $f : \mathbb{R}^2 \to \mathbb{R}$를 생각한다.

1. $p_1 \ne 0$인 모든 점 $p \in \mathbb{R}^2$에서 $f$는 미분가능하고 $D(fe_1)(p) = o$임을 보여라.
2. $p_1 = 0$인 모든 점 $p$에서 $f$는 미분가능하지 않음을 보여라.
3. $\mathbb{R}^2$는 연결 열린집합인데 $f$는 상수가 아님을 확인하라. 이것은 [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 (2)에서 "$U$에서 미분가능"이라는 가정을 "한 직선 밖의 점에서 미분가능"으로 줄일 수 없다는 것을 보인다. 또 두 점 $(-1, 0)$, $(1, 0)$에서 [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (2)의 (ii)의 결론이 $T = o$, $M = 0$으로 성립하지 않음을 보이고, 그 가정 가운데 무엇이 빠졌는지 말하라.
:::

:::solution
실숫값 함수의 미분가능과 $fe_1$은 [[total-derivative|전미분]]의 것이다. [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (3)의 (i)에 의해 모든 $x$, $p \in \mathbb{R}^2$에서 $|x_1 - p_1| \le \lVert x - p \rVert$이다.

**1.** $p_1 > 0$이라 하고 $V = B(p, p_1)$로 둔다. $V$는 [[open-ball-is-open|열린 공은 열린집합이다]]의 (1)에 의해 열린집합이다. $x \in V$이면 $|x_1 - p_1| < p_1$이므로 [[absolute-value]]의 (8)에 의해 $0 < x_1$이고 $f(x) = 1$이다. 그래서 $(fe_1)|_V$는 값이 $1e_1$인 상수 사상이고, 전미분의 (3)에 의해 $V$의 모든 점에서 그 전미분은 $o$이다. 전미분의 (4)의 (i)에 의해 $fe_1$은 $p$에서 미분가능하고 $D(fe_1)(p) = o$이다. $p_1 < 0$이면 $V = B(p, -p_1)$로 두면 같은 방식으로 $x \in V$에서 $x_1 < 0$이고 $f(x) = 0$이므로 $(fe_1)|_V$는 값이 $0_{\mathbb{R}^1}$인 상수 사상이고, 같은 결론을 얻는다.

**2.** $p_1 = 0$이라 하고 $f$가 $p$에서 미분가능하다고 하자. [[differentiable-implies-continuous-in-rn|전미분가능하면 연속]]의 (3)에 의해 $f$는 $p$에서 연속이고, [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)에 의해 $\varepsilon = \tfrac{1}{2}$에 대하여 $\lVert x - p \rVert < \delta$인 모든 $x$에서 $|f(x) - f(p)| < \tfrac{1}{2}$인 양수 $\delta$가 있다. $x = p - \tfrac{\delta}{2}e_1$이면 $\lVert x - p \rVert = \tfrac{\delta}{2} < \delta$이고 $x_1 = -\tfrac{\delta}{2} < 0$이므로 $f(x) = 0$인데, $p_1 = 0 \ge 0$이므로 $f(p) = 1$이어서 $|f(x) - f(p)| = 1$이다. 이것은 맞지 않으므로 $f$는 $p$에서 미분가능하지 않다.

**3.** $\mathbb{R}^2$는 [[open-set-in-metric-space]]의 (1)에 의해 열린집합이고, [[convex-set|볼록집합]]의 (2)의 (i)과 (5)에 의해 연결 부분집합이다. $f(-1, 0) = 0 \ne 1 = f(1, 0)$이므로 $f$는 상수가 아니다. 1에 의해 직선 $\{x : x_1 = 0\}$ 밖의 모든 점에서 $f$는 미분가능하고 전미분이 $o$이지만, 2에 의해 그 직선 위에서는 미분가능하지 않으므로 연결 열린집합에서 전미분이 0 이면 상수의 (2)의 가정이 성립하지 않고, 실제로 결론도 성립하지 않는다.

$p = (-1, 0)$, $q = (1, 0)$에 대하여 $\lVert f(q)e_1 - f(p)e_1 - o(q - p) \rVert = |1 - 0| = 1$이고([[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)) $M\lVert q - p \rVert = 0$이므로 $1 \le 0$이 되어 볼록집합 위의 평균값 부등식의 (2)의 (ii)의 결론이 성립하지 않는다. 선분의 점 $x_s = (1 - s)p + sq = (2s - 1, 0)$은 $s = \tfrac{1}{2}$에서 $(0, 0)$이고, $0 < s < 1$인 $s \ne \tfrac{1}{2}$에서는 1에 의해 $\lVert D(fe_1)(x_s) - o \rVert_{\mathrm{op}} = 0 \le M$이다. 빠진 가정은 "$0 \le s \le 1$인 모든 $s$에서 $f$가 $x_s$에서 미분가능하다"는 것이고, 2에 의해 $s = \tfrac{1}{2}$에서 깨진다.
:::
