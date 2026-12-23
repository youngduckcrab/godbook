---
title: 연산자 노름의 성질과 선형사상의 공간의 거리
title_en: Properties of the Operator Norm and the Metric on Spaces of Linear Maps
aliases: [연산자 노름의 삼각부등식, 연산자 노름의 곱 부등식, 선형사상의 공간의 거리, submultiplicativity of the operator norm, operator norm metric]
kind: theorem
field: real-analysis
msc: ["47A30", "26B99"]
level: undergrad
summary: 연산자 노름은 삼각부등식과 동차성을 만족하고 합성에 대해 ‖S ∘ T‖ ≤ ‖S‖‖T‖ 이므로, d(S, T) = ‖S − T‖ 로 선형사상의 공간 L(ℝⁿ, ℝᵐ) 이 거리공간이 된다. 이 거리로 재면 선형사상값 함수의 합, 실숫값 함수배, 점마다의 합성, 벡터에서의 값, 연산자 노름이 모두 연속성을 지킨다.
requires: [function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, vector-space, standard-basis, matrix, matrix-vector-product, vector-space-basic-properties, linear-map, linear-map-examples, linear-maps-form-a-vector-space, composition-of-linear-maps, norm-in-inner-product-space, triangle-inequality-for-norm, metric-space, metric-space-examples, topology-examples, continuous-map, continuity-in-metric-spaces, composition-of-continuous-maps, lipschitz-map, euclidean-metric-on-rn, continuity-of-maps-into-rn, operator-norm]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.2절 8.2.1소절 Norms, Proposition 8.2.5 와 그 각주, 그 뒤 문단 'A norm defines a metric' (p.23); 8.2.4소절 연습문제 8.2.5 (p.32)"
    checked: original
    note: "출처 Proposition 8.2.5(p.23)는 유한차원 노름 공간 사이의 선형사상에 대해 (i) ‖A + B‖ ≤ ‖A‖ + ‖B‖, ‖cA‖ = |c|‖A‖ 와 '그래서 연산자 노름은 L(X, Y) 위의 노름이다', (ii) ‖BA‖ ≤ ‖B‖‖A‖ 를 진술하고 단위벡터에서의 한 줄 계산으로 증명한다. 그 뒤 'A norm defines a metric, giving a metric space topology on L(X, Y)' 라고 거리를 한 문장으로 둔다. 이 항목은 ℝⁿ 에서 ℝᵐ 으로의 선형사상에만 진술하고 L(ℝⁿ, ℝᵐ) 을 노름 공간이라 부르지 않는다(이 항목에서는 일반 노름 공간을 정의하지 않고, 벡터의 노름은 내적이 정하는 것만 쓴다). 출처 Proposition 8.2.5 가 진술하는 것은 이 항목의 (2)의 앞 두 식과 (3)의 (i)이다. 증명은 출처와 같은 단위벡터의 계산이다. 동차성의 반대 방향은 출처가 |c|‖Ax‖ = ‖cAx‖ ≤ ‖cA‖‖x‖ 에서 상한으로 넘어가는 데 비해, 이 항목은 최댓값을 주는 단위벡터 하나를 넣는다. 반례 '합성이 영사상인 두 사상'의 T 의 행렬은 출처 연습문제 8.2.5 d)(p.32)의 행렬의 전치이고, 그 연산자 노름을 구하는 것은 그 연습문제와 같은 계산이다."
  - ref: trench-real-analysis
    loc: "6.1 Linear Transformations and Matrices, 연습문제 6.1.18, 6.1.19, trench_real_analysis.tex:26935–26942"
    checked: original
    note: "출처 연습문제 6.1.18 은 행렬의 노름(Definition 6.1.8, 모든 X 에서 |AX| ≤ ‖A‖|X| 인 가장 작은 수)에 대해 ‖A + B‖ ≤ ‖A‖ + ‖B‖ 를, 연습문제 6.1.19 는 ‖AB‖ ≤ ‖A‖‖B‖ 를 보이라고 한다. 이 항목의 (2)의 첫 부등식과 (3)의 (i)이 그 내용이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(성분·행 어림 상수의 경계, x = 0 에서의 배율 문장). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$\ell$, $m$, $n$은 자연수이다. $\mathbb{R}^n$ 등에는 [[standard-inner-product|표준내적]]의 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$와 [[euclidean-metric-on-rn|유클리드 거리]]를, $\mathbb{R}$에는 보통 거리([[metric-space-examples]]의 (1))를 준다. 연산자 노름 $\lVert \cdot \rVert_{\mathrm{op}}$은 [[operator-norm|선형사상의 연산자 노름]]의 것이고, $L(\mathbb{R}^n, \mathbb{R}^m)$과 그 덧셈과 스칼라배, 영사상 $o$는 [[linear-maps-form-a-vector-space|선형사상의 공간]]의 것이다. $S, T \in L(\mathbb{R}^n, \mathbb{R}^m)$에 대하여 $S - T$는 그 벡터공간에서의 $S + (-T)$이다([[vector-space-basic-properties|벡터공간의 기본 성질]]의 (B2)). $S \circ T$는 [[composition-of-linear-maps|선형사상의 합성]]이다. 거리공간의 연속과 "$p$에서 연속"은 [[continuous-map|위상공간 사이의 연속함수]]의 것이고, [[continuity-in-metric-spaces|거리공간의 연속]]의 (1), (2)에 의해 $\varepsilon$–$\delta$로 판정된다.

1. (차와 합성) $S, T \in L(\mathbb{R}^n, \mathbb{R}^m)$이면 모든 $x \in \mathbb{R}^n$에서 $(S - T)x = Sx - Tx$이다. $T \in L(\mathbb{R}^n, \mathbb{R}^m)$이고 $S \in L(\mathbb{R}^m, \mathbb{R}^\ell)$이면 $S \circ T \in L(\mathbb{R}^n, \mathbb{R}^\ell)$이다.
2. (삼각부등식과 동차성) $S, T \in L(\mathbb{R}^n, \mathbb{R}^m)$이고 $\alpha$가 실수이면
   $$
   \begin{aligned}
   &\lVert S + T \rVert_{\mathrm{op}} \le \lVert S \rVert_{\mathrm{op}} + \lVert T \rVert_{\mathrm{op}}, \\
   &\lVert \alpha T \rVert_{\mathrm{op}} = |\alpha| \lVert T \rVert_{\mathrm{op}}, \\
   &\lVert S - T \rVert_{\mathrm{op}} = \lVert T - S \rVert_{\mathrm{op}}, \\
   &\bigl|\lVert S \rVert_{\mathrm{op}} - \lVert T \rVert_{\mathrm{op}}\bigr| \le \lVert S - T \rVert_{\mathrm{op}}
   \end{aligned}
   $$
   이다.
3. (합성과 값의 어림) $T, T' \in L(\mathbb{R}^n, \mathbb{R}^m)$, $S, S' \in L(\mathbb{R}^m, \mathbb{R}^\ell)$, $x, x' \in \mathbb{R}^n$이라 하자.
   - (i) $\lVert S \circ T \rVert_{\mathrm{op}} \le \lVert S \rVert_{\mathrm{op}} \lVert T \rVert_{\mathrm{op}}$이다.
   - (ii) $\lVert S \circ T - S' \circ T' \rVert_{\mathrm{op}}$은 $\lVert S - S' \rVert_{\mathrm{op}} \lVert T \rVert_{\mathrm{op}} + \lVert S' \rVert_{\mathrm{op}} \lVert T - T' \rVert_{\mathrm{op}}$ 이하이다.
   - (iii) $\lVert Tx - T'x' \rVert$는 $\lVert T - T' \rVert_{\mathrm{op}} \lVert x \rVert + \lVert T' \rVert_{\mathrm{op}} \lVert x - x' \rVert$ 이하이다.
4. (선형사상의 공간의 거리) $S, T \in L(\mathbb{R}^n, \mathbb{R}^m)$에 대하여 $d_{\mathrm{op}}(S, T) = \lVert S - T \rVert_{\mathrm{op}}$로 정하면 $(L(\mathbb{R}^n, \mathbb{R}^m), d_{\mathrm{op}})$은 [[metric-space|거리공간]]이고, $d_{\mathrm{op}}(T, o) = \lVert T \rVert_{\mathrm{op}}$이다. 이 거리를 **연산자 노름 거리**라 한다. 이 강의에서 $L(\mathbb{R}^n, \mathbb{R}^m)$을 거리공간이나 위상공간이라 하면, 다른 말이 없는 한 이 거리와 그 거리위상([[topology-examples]]의 (4))을 준 것이다.
5. (선형사상값 함수의 연속) $(X, d_X)$가 거리공간이고 $p \in X$라 하자.
   - (i) (어림으로 판정) $(Y, d_Y)$가 거리공간이고 $f : X \to Y$, $\theta : X \to \mathbb{R}$가 함수이며, $\theta$가 $p$에서 연속이고 $\theta(p) = 0$이라 하자. 양수 $\delta_0$이 있어 $d_X(x, p) < \delta_0$인 모든 $x \in X$에서 $d_Y(f(x), f(p)) \le \theta(x)$이면, $f$는 $p$에서 연속이다.
   - (ii) $F, G : X \to L(\mathbb{R}^n, \mathbb{R}^m)$, $H : X \to L(\mathbb{R}^m, \mathbb{R}^\ell)$, $u : X \to \mathbb{R}$, $v : X \to \mathbb{R}^n$이 모두 $p$에서 연속이라 하자. $x \in X$에서의 값이 차례로
     $$
     \begin{gathered}
     F(x) + G(x), \quad u(x)F(x), \\
     H(x) \circ F(x), \quad F(x)v(x), \\
     \lVert F(x) \rVert_{\mathrm{op}}
     \end{gathered}
     $$
     인 함수 $X \to L(\mathbb{R}^n, \mathbb{R}^m)$, $X \to L(\mathbb{R}^n, \mathbb{R}^m)$, $X \to L(\mathbb{R}^n, \mathbb{R}^\ell)$, $X \to \mathbb{R}^m$, $X \to \mathbb{R}$는 모두 $p$에서 연속이다. 따라서 $F$, $G$, $H$, $u$, $v$가 연속이면 이 다섯 함수는 연속이다.
   - (iii) 값이 하나인 상수함수 $X \to L(\mathbb{R}^n, \mathbb{R}^m)$은 연속이다.
:::

:::english
Let $\ell$, $m$, $n$ be natural numbers. Give $\mathbb{R}^n$ and the like the norm $\lVert \cdot \rVert$ of the standard inner product and the euclidean metric, and give $\mathbb{R}$ the usual metric. The operator norm $\lVert \cdot \rVert_{\mathrm{op}}$ is as in the entry on the operator norm of a linear map, and $L(\mathbb{R}^n, \mathbb{R}^m)$ with its addition and scalar multiplication and the zero map $o$ is as in the entry on spaces of linear maps. For $S, T \in L(\mathbb{R}^n, \mathbb{R}^m)$, $S - T$ is $S + (-T)$ in that vector space. $S \circ T$ is the composition of linear maps. Continuity and continuity at $p$ for metric spaces are as in the entry on continuous maps between topological spaces, and are decided by $\varepsilon$–$\delta$ by (1) and (2) of the entry on continuity in metric spaces.

1. (Differences and compositions) If $S, T \in L(\mathbb{R}^n, \mathbb{R}^m)$, then $(S - T)x = Sx - Tx$ for every $x \in \mathbb{R}^n$. If $T \in L(\mathbb{R}^n, \mathbb{R}^m)$ and $S \in L(\mathbb{R}^m, \mathbb{R}^\ell)$, then $S \circ T \in L(\mathbb{R}^n, \mathbb{R}^\ell)$.
2. (Triangle inequality and homogeneity) If $S, T \in L(\mathbb{R}^n, \mathbb{R}^m)$ and $\alpha$ is a real number, then
   $$
   \begin{aligned}
   &\lVert S + T \rVert_{\mathrm{op}} \le \lVert S \rVert_{\mathrm{op}} + \lVert T \rVert_{\mathrm{op}}, \\
   &\lVert \alpha T \rVert_{\mathrm{op}} = |\alpha| \lVert T \rVert_{\mathrm{op}}, \\
   &\lVert S - T \rVert_{\mathrm{op}} = \lVert T - S \rVert_{\mathrm{op}}, \\
   &\bigl|\lVert S \rVert_{\mathrm{op}} - \lVert T \rVert_{\mathrm{op}}\bigr| \le \lVert S - T \rVert_{\mathrm{op}}.
   \end{aligned}
   $$
3. (Bounds for compositions and values) Let $T, T' \in L(\mathbb{R}^n, \mathbb{R}^m)$, $S, S' \in L(\mathbb{R}^m, \mathbb{R}^\ell)$, and $x, x' \in \mathbb{R}^n$.
   - (i) $\lVert S \circ T \rVert_{\mathrm{op}} \le \lVert S \rVert_{\mathrm{op}} \lVert T \rVert_{\mathrm{op}}$.
   - (ii) $\lVert S \circ T - S' \circ T' \rVert_{\mathrm{op}}$ is at most $\lVert S - S' \rVert_{\mathrm{op}} \lVert T \rVert_{\mathrm{op}} + \lVert S' \rVert_{\mathrm{op}} \lVert T - T' \rVert_{\mathrm{op}}$.
   - (iii) $\lVert Tx - T'x' \rVert$ is at most $\lVert T - T' \rVert_{\mathrm{op}} \lVert x \rVert + \lVert T' \rVert_{\mathrm{op}} \lVert x - x' \rVert$.
4. (Metric on the space of linear maps) Defining $d_{\mathrm{op}}(S, T) = \lVert S - T \rVert_{\mathrm{op}}$ for $S, T \in L(\mathbb{R}^n, \mathbb{R}^m)$ makes $(L(\mathbb{R}^n, \mathbb{R}^m), d_{\mathrm{op}})$ a metric space, and $d_{\mathrm{op}}(T, o) = \lVert T \rVert_{\mathrm{op}}$. This metric is called the **operator norm metric**. In this course, when $L(\mathbb{R}^n, \mathbb{R}^m)$ is called a metric space or a topological space, it carries this metric and its metric topology unless stated otherwise.
5. (Continuity of maps valued in linear maps) Let $(X, d_X)$ be a metric space and $p \in X$.
   - (i) (Deciding by a bound) Let $(Y, d_Y)$ be a metric space, let $f : X \to Y$ and $\theta : X \to \mathbb{R}$ be functions, and suppose $\theta$ is continuous at $p$ and $\theta(p) = 0$. If there is a positive $\delta_0$ with $d_Y(f(x), f(p)) \le \theta(x)$ for every $x \in X$ with $d_X(x, p) < \delta_0$, then $f$ is continuous at $p$.
   - (ii) Suppose $F, G : X \to L(\mathbb{R}^n, \mathbb{R}^m)$, $H : X \to L(\mathbb{R}^m, \mathbb{R}^\ell)$, $u : X \to \mathbb{R}$ and $v : X \to \mathbb{R}^n$ are all continuous at $p$. The functions $X \to L(\mathbb{R}^n, \mathbb{R}^m)$, $X \to L(\mathbb{R}^n, \mathbb{R}^m)$, $X \to L(\mathbb{R}^n, \mathbb{R}^\ell)$, $X \to \mathbb{R}^m$, $X \to \mathbb{R}$ whose values at $x \in X$ are, in order,
     $$
     \begin{gathered}
     F(x) + G(x), \quad u(x)F(x), \\
     H(x) \circ F(x), \quad F(x)v(x), \\
     \lVert F(x) \rVert_{\mathrm{op}}
     \end{gathered}
     $$
     are all continuous at $p$. Hence if $F$, $G$, $H$, $u$, $v$ are continuous, so are these five functions.
   - (iii) A constant function $X \to L(\mathbb{R}^n, \mathbb{R}^m)$ with a single value is continuous.
:::

## 직관

연산자 노름은 선형사상이 벡터를 "많아야 몇 배" 늘리는지를 잽니다. 두 사상을 더하면 늘리는 배율은 많아야 두 배율의 합이고((2)), 두 사상을 차례로 거치면 배율은 많아야 두 배율의 곱입니다((3)의 (i)). 증폭기 두 대를 차례로 이으면 전체의 최대 배율이 각 최대 배율의 곱을 넘지 못하는 것과 같습니다. 다만 앞 증폭기가 가장 크게 키우는 소리를 뒤 증폭기가 거의 키우지 않을 수도 있어서, 곱보다 훨씬 작을 수 있습니다(아래 반례).

연산자 노름이 $0$인 사상은 영사상뿐이고 삼각부등식과 동차성이 성립하므로, "두 사상의 차의 연산자 노름"이 거리의 네 조건을 만족합니다. 그래서 선형사상 전체의 집합 $L(\mathbb{R}^n, \mathbb{R}^m)$을 거리공간으로 볼 수 있고((4)), 점마다 선형사상 하나를 주는 함수가 연속인지를 이 거리로 물을 수 있습니다.

(5)는 그런 함수들을 더하고, 실숫값 함수로 곱하고, 점마다 합성하고, 벡터에 넣어도 연속성이 지켜진다는 것입니다. 증명은 모두 같은 모양입니다. 차의 크기를 (2)와 (3)의 어림으로 누르면 오른쪽은 $p$에서 $0$이 되는 연속인 실숫값 함수이고, (5)의 (i)이 이것으로 연속을 판정해 줍니다.

## 증명

:::idea
(2)와 (3)은 단위벡터에서의 어림에 [[operator-norm|연산자 노름]]의 "가장 작은 상수" (2)를 쓰는 것이다. (4)는 (2)를 거리의 말로 옮긴 것이고, (5)는 차를 (3)으로 눌러 연속인 실숫값 함수로 판정한다.
:::

:::hint
$\lVert (S + T)x \rVert \le (\lVert S \rVert_{\mathrm{op}} + \lVert T \rVert_{\mathrm{op}})\lVert x \rVert$를 모든 $x$에서 보이면 첫 부등식이 됩니다. 동차성의 반대 방향은 $\lVert Tx_0 \rVert = \lVert T \rVert_{\mathrm{op}}$인 단위벡터 $x_0$에 $\alpha T$를 넣어 봅니다.
:::

:::hint
$S \circ T - S' \circ T' = (S - S') \circ T + S' \circ (T - T')$입니다. (5)에서 $x$에서의 값이 $d_{\mathrm{op}}(F(x), F(p))$인 실숫값 함수는 $p$에서 연속이고 $p$에서 $0$입니다.
:::

:::proof
"연산자 노름 (n)"은 [[operator-norm|선형사상의 연산자 노름]]의 번호, "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호, "절댓값 (n)"은 [[absolute-value|절댓값]]의 번호, "연속 (n)"은 [[continuity-in-metric-spaces|거리공간의 연속]]의 번호이다. 벡터공간 $L(\mathbb{R}^n, \mathbb{R}^m)$, $\mathbb{R}^m$에서의 계산은 [[vector-space|벡터공간]]의 공리와 [[vector-space-basic-properties|벡터공간의 기본 성질]]의 (B…)로 하고, 실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 (K…)로 한다. 두 선형사상이 같다는 것은 [[function|함수]]의 같음, 곧 모든 점에서 값이 같다는 것으로 보인다.

**(1).** [[linear-maps-form-a-vector-space|선형사상의 공간]]의 (2)에 의해 $-T$는 $x$에서의 값이 $-Tx$인 선형사상이므로, 덧셈의 정의에 의해 $(S - T)x = (S + (-T))x = Sx + (-Tx) = Sx - Tx$이다((B2)). 합성이 선형사상이라는 것은 [[composition-of-linear-maps|선형사상의 합성]]의 (1)이다.

**(2)의 앞 세 식.** $x \in \mathbb{R}^n$이면 $(S + T)x = Sx + Tx$이므로 [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (1), 연산자 노름 (2), 순서 (2)의 (iii)에 의해
$$
\begin{aligned}
\lVert (S + T)x \rVert &\le \lVert Sx \rVert + \lVert Tx \rVert \\
&\le (\lVert S \rVert_{\mathrm{op}} + \lVert T \rVert_{\mathrm{op}})\lVert x \rVert
\end{aligned}
$$
이다((K12)의 (i)). 연산자 노름 (2)의 둘째 문장에 의해 $\lVert S + T \rVert_{\mathrm{op}} \le \lVert S \rVert_{\mathrm{op}} + \lVert T \rVert_{\mathrm{op}}$이다.

$(\alpha T)x = \alpha(Tx)$이므로 [[norm-in-inner-product-space|노름]]의 (3), 연산자 노름 (2), 절댓값 (2)의 $0 \le |\alpha|$와 순서 (4)의 (iii)에 의해 $\lVert (\alpha T)x \rVert = |\alpha| \lVert Tx \rVert \le (|\alpha| \lVert T \rVert_{\mathrm{op}})\lVert x \rVert$이고((K2)), 연산자 노름 (2)의 둘째 문장에 의해 $\lVert \alpha T \rVert_{\mathrm{op}} \le |\alpha| \lVert T \rVert_{\mathrm{op}}$이다. 거꾸로, 연산자 노름은 단위벡터 위의 $\lVert Tx \rVert$의 최댓값이고 최댓값은 그 집합의 원소이므로 $\lVert Tx_0 \rVert = \lVert T \rVert_{\mathrm{op}}$인 단위벡터 $x_0$이 있다. 그러면 연산자 노름 (2)에 의해
$$
\begin{aligned}
|\alpha| \lVert T \rVert_{\mathrm{op}} &= |\alpha| \lVert Tx_0 \rVert = \lVert (\alpha T)x_0 \rVert \\
&\le \lVert \alpha T \rVert_{\mathrm{op}} \lVert x_0 \rVert = \lVert \alpha T \rVert_{\mathrm{op}}
\end{aligned}
$$
이다((K4)). 순서 (1)의 (ii)에 의해 $\lVert \alpha T \rVert_{\mathrm{op}} = |\alpha| \lVert T \rVert_{\mathrm{op}}$이다.

벡터공간 $L(\mathbb{R}^n, \mathbb{R}^m)$에서 (B5), (B10), (B8)과 덧셈의 교환법칙에 의해 $(-1)(S - T) = -(S + (-T)) = (-S) + T = T - S$이다. 방금 보인 동차성을 $\alpha = -1$에 쓰면 절댓값 (1)과 (3)에 의해 $|-1| = 1$이므로 $\lVert T - S \rVert_{\mathrm{op}} = \lVert S - T \rVert_{\mathrm{op}}$이다((K4)).

**(4).** $S$, $T$, $U \in L(\mathbb{R}^n, \mathbb{R}^m)$이라 하자. (i) 연산자 노름 (1)에 의해 $0 \le \lVert S - T \rVert_{\mathrm{op}}$이다. (ii) 연산자 노름 (3)에 의해 $d_{\mathrm{op}}(S, T) = 0$인 것은 정확히 $S - T = o$일 때이다. $o$는 $L(\mathbb{R}^n, \mathbb{R}^m)$의 영벡터이므로([[linear-maps-form-a-vector-space|선형사상의 공간]]의 (2)), (B12)에 의해 이것은 정확히 $S = T$일 때이다. (iii) (2)의 셋째 식에 의해 $d_{\mathrm{op}}(S, T) = d_{\mathrm{op}}(T, S)$이다. (iv) 벡터공간의 계산으로 $S - U = (S - T) + (T - U)$이므로 (2)의 첫 부등식에 의해 $d_{\mathrm{op}}(S, U) \le d_{\mathrm{op}}(S, T) + d_{\mathrm{op}}(T, U)$이다. 따라서 [[metric-space|거리공간]]의 네 조건이 성립한다. 끝으로 (B4)와 (B5)에 의해 $-o = (-1)o = o$이므로 $T - o = T + o = T$이고, $d_{\mathrm{op}}(T, o) = \lVert T \rVert_{\mathrm{op}}$이다.

**(2)의 마지막 식.** (4)에 의해 $d_{\mathrm{op}}$은 거리이므로, [[metric-space|거리공간]]의 (2)(거리의 역삼각부등식)를 세 점 $S$, $T$, $o$에 쓰면 $|d_{\mathrm{op}}(S, o) - d_{\mathrm{op}}(T, o)| \le d_{\mathrm{op}}(S, T)$, 곧 $\bigl|\lVert S \rVert_{\mathrm{op}} - \lVert T \rVert_{\mathrm{op}}\bigr| \le \lVert S - T \rVert_{\mathrm{op}}$이다.

**(3)의 (i).** $x \in \mathbb{R}^n$이면 연산자 노름 (2)를 두 번 쓰고 순서 (4)의 (iii)을 쓰면 $\lVert (S \circ T)x \rVert = \lVert S(Tx) \rVert \le \lVert S \rVert_{\mathrm{op}} \lVert Tx \rVert \le (\lVert S \rVert_{\mathrm{op}} \lVert T \rVert_{\mathrm{op}}) \lVert x \rVert$이다((K2)). 연산자 노름 (2)의 둘째 문장에 의해 결론이 나온다.

**(3)의 (ii).** (1)과 선형성 ([[linear-map|선형사상]]의 (T2))에 의해, 모든 $x \in \mathbb{R}^n$에서
$$
\begin{aligned}
&((S - S') \circ T)x + (S' \circ (T - T'))x \\
&\quad = S(Tx) - S'(Tx) \\
&\qquad + S'(Tx) - S'(T'x) \\
&\quad = S(Tx) - S'(T'x)
\end{aligned}
$$
이고 오른쪽은 $(S \circ T - S' \circ T')x$이다. 두 사상은 모든 점에서 값이 같으므로 $S \circ T - S' \circ T' = (S - S') \circ T + S' \circ (T - T')$이다. (2)의 첫 부등식과 (3)의 (i)에 의해, 그리고 순서 (2)의 (iii)에 의해 결론이 나온다.

**(3)의 (iii).** (1)과 (T2)에 의해 $(T - T')x + T'(x - x') = Tx - T'x + T'x - T'x' = Tx - T'x'$이다. 노름의 삼각부등식의 (1)과 연산자 노름 (2)에 의해 $\lVert Tx - T'x' \rVert \le \lVert (T - T')x \rVert + \lVert T'(x - x') \rVert \le \lVert T - T' \rVert_{\mathrm{op}} \lVert x \rVert + \lVert T' \rVert_{\mathrm{op}} \lVert x - x' \rVert$이다.

**(5)의 (i).** $\varepsilon > 0$이라 하자. $\theta$가 $p$에서 연속이므로 연속 (1)의 (c)에 의해 양수 $\delta_1$이 있어 $d_X(x, p) < \delta_1$이면 $|\theta(x) - \theta(p)| = |\theta(x)| < \varepsilon$이다. $\delta = \min\{\delta_0, \delta_1\}$로 두면 절댓값 (10)에 의해 $\delta$는 $\delta_0$이거나 $\delta_1$이므로 양수이고, $d_X(x, p) < \delta$이면 순서 (1)의 (v)에 의해 $d_X(x, p) < \delta_0$이고 $d_X(x, p) < \delta_1$이다. 그런 $x$에서 절댓값 (6)에 의해 $d_Y(f(x), f(p)) \le \theta(x) \le |\theta(x)| < \varepsilon$이다. [[metric-space|거리공간]]의 (iii)에 의해 두 거리에서 두 점의 자리를 바꾸어도 되므로, $d_X(p, x) < \delta$인 모든 $x$에서 $d_Y(f(p), f(x)) < \varepsilon$이다. 연속 (1)의 (c)에 의해 $f$는 $p$에서 연속이다.

**(5)의 (ii).** 먼저 다음을 본다. $(Y, d_Y)$가 거리공간이고 $g : X \to Y$가 $p$에서 연속이며 $y_0 \in Y$이면, $x$에서의 값이 $d_Y(g(x), y_0)$인 함수 $X \to \mathbb{R}$는 $p$에서 연속이다. 연속 (3)에 의해 $y$에서의 값이 $d_Y(y, y_0)$인 함수 $Y \to \mathbb{R}$는 연속이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (2)에 의해 그렇다. 이것을 아래에서 "(가)"라 부른다. 또 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)에 의해, $p$에서 연속인 실숫값 함수들과 상수함수의 합과 곱은 $p$에서 연속이다. 이것을 "(나)"라 부른다. 아래의 실숫값 함수는 모두 (가)와 (나)로 $p$에서 연속이고, 그 $p$에서의 값은 [[metric-space|거리공간]]의 (1)의 $d(y, y) = 0$과 (K9)에 의해 $0$이다. 그러면 (5)의 (i)을 $\delta_0 = 1$로 쓴다.

합. 벡터공간의 계산으로 $(F(x) + G(x)) - (F(p) + G(p)) = (F(x) - F(p)) + (G(x) - G(p))$이므로 (2)의 첫 부등식에 의해 $d_{\mathrm{op}}(F(x) + G(x), F(p) + G(p))$는 $\theta(x) = d_{\mathrm{op}}(F(x), F(p)) + d_{\mathrm{op}}(G(x), G(p))$ 이하이다.

실숫값 함수배. 벡터공간의 계산으로 $u(x)F(x) - u(p)F(p) = (u(x) - u(p))F(x) + u(p)(F(x) - F(p))$이므로 (2)와 (4)에 의해 차의 연산자 노름은 $\theta(x) = |u(x) - u(p)|\, d_{\mathrm{op}}(F(x), o) + |u(p)|\, d_{\mathrm{op}}(F(x), F(p))$ 이하이다. 여기서 $|u(x) - u(p)|$는 $\mathbb{R}$의 보통 거리 $d_{\mathbb{R}}(u(x), u(p))$이다.

점마다의 합성. (3)의 (ii)를 $S = H(x)$, $T = F(x)$, $S' = H(p)$, $T' = F(p)$에 쓰고 (4)를 쓰면, 차의 연산자 노름은 $\theta(x) = d_{\mathrm{op}}(H(x), H(p))\, d_{\mathrm{op}}(F(x), o) + \lVert H(p) \rVert_{\mathrm{op}}\, d_{\mathrm{op}}(F(x), F(p))$ 이하이다.

벡터에서의 값. (3)의 (iii)을 $T = F(x)$, $T' = F(p)$, $x' = v(p)$와 $v(x)$에 쓰면, $\mathbb{R}^m$의 유클리드 거리로 $d(F(x)v(x), F(p)v(p))$는 $\theta(x) = d_{\mathrm{op}}(F(x), F(p))\, d(v(x), 0_{\mathbb{R}^n}) + \lVert F(p) \rVert_{\mathrm{op}}\, d(v(x), v(p))$ 이하이다([[euclidean-metric-on-rn|유클리드 거리]]의 정의와 (2)).

연산자 노름. (2)의 마지막 식에 의해 $\mathbb{R}$의 보통 거리로 $\bigl|\lVert F(x) \rVert_{\mathrm{op}} - \lVert F(p) \rVert_{\mathrm{op}}\bigr| \le \theta(x) = d_{\mathrm{op}}(F(x), F(p))$이다.

다섯 경우 모두 (5)의 (i)에 의해 $p$에서 연속이다. 끝 문장은 모든 점에서 앞 문장을 쓴 것이다.

**(5)의 (iii).** [[lipschitz-map|립시츠 사상]]의 (6)의 (i)에 의해 상수함수는 $0$-립시츠이고, 그 항목의 (3)에 의해 연속이다.
:::

## 예시와 반례

:::example[두 좌표 사영의 합]
$2 \times 2$ [[matrix|행렬]] $A_1$, $A_2$를 각각 $(1, 1)$ 성분만 $1$, $(2, 2)$ 성분만 $1$이고 나머지 성분이 $0$인 행렬로 두고 $P_1 = T_{A_1}$, $P_2 = T_{A_2}$라 합시다. [[matrix-vector-product|행렬과 벡터의 곱]]의 정의와 (2)에 의해 $P_1$, $P_2$는 선형사상이고 $P_1x = x_1e_1$, $P_2x = x_2e_2$입니다. $P_1 + P_2$는 모든 $x$에서 $x_1e_1 + x_2e_2 = x$이므로 항등함수 $i_{\mathbb{R}^2}$입니다([[standard-basis|표준기저]]의 (3), [[linear-map-examples|선형사상의 예]]의 (2)). [[operator-norm|연산자 노름]]의 (4)에 의해 $\lVert P_1 + P_2 \rVert_{\mathrm{op}} = 1$입니다.

한편 $\lVert P_1x \rVert = |x_1| \le \lVert x \rVert$이고([[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (i)과 (2)) $P_1e_1 = e_1$이므로, 연산자 노름의 (2)와 (5)의 (i)에 의해 $\lVert P_1 \rVert_{\mathrm{op}} = 1$이고, 같은 이유로 $\lVert P_2 \rVert_{\mathrm{op}} = 1$입니다. 그래서 (2)의 삼각부등식은 이 두 사상에서 $1 < 1 + 1$로 등호가 아닙니다.
:::

:::counterexample[합성이 영사상인 두 사상]
앞 예시의 $P_1$을 $S$로 두고, $(2, 1)$ 성분만 $1$이고 나머지 성분이 $0$인 $2 \times 2$ 행렬 $B$로 $T = T_B$라 합시다. 앞 예시와 같은 이유로 $Sx = x_1e_1$, $Tx = x_1e_2$이고 $\lVert T \rVert_{\mathrm{op}} = \lVert S \rVert_{\mathrm{op}} = 1$입니다($\lVert Tx \rVert = |x_1| \le \lVert x \rVert$이고 $\lVert Te_1 \rVert = \lVert e_2 \rVert = 1$). 그런데 $Tx = x_1e_2$의 첫째 성분은 $0$이므로 $(S \circ T)x = 0 \cdot e_1 = 0_{\mathbb{R}^2}$이고, $S \circ T$는 영사상이며 [[operator-norm|연산자 노름]]의 (3)에 의해 $\lVert S \circ T \rVert_{\mathrm{op}} = 0$입니다. 그래서 이 두 사상에서는 "합성의 연산자 노름은 연산자 노름의 곱"이 $0 \ne 1 \cdot 1$로 성립하지 않습니다. 순서를 바꾼 $T \circ S$는 $x$에서의 값이 $T(x_1e_1) = x_1e_2$인 사상, 곧 $T$ 자신이고 그 연산자 노름은 $1$입니다.
:::

## 확인 질문

:::check[$S, T \in L(\mathbb{R}^n, \mathbb{R}^m)$일 때 $\lVert 2S - 3T \rVert_{\mathrm{op}}$을 $\lVert S \rVert_{\mathrm{op}}$과 $\lVert T \rVert_{\mathrm{op}}$으로 위에서 어림하면?]
$2S - 3T = 2S + (-3)T$이므로((B5), (B9)) (2)의 첫 부등식과 동차성에 의해 $\lVert 2S - 3T \rVert_{\mathrm{op}} \le |2|\lVert S \rVert_{\mathrm{op}} + |-3|\lVert T \rVert_{\mathrm{op}} = 2\lVert S \rVert_{\mathrm{op}} + 3\lVert T \rVert_{\mathrm{op}}$입니다.
:::

:::check[$T \in L(\mathbb{R}^n, \mathbb{R}^m)$일 때 연산자 노름 거리 $d_{\mathrm{op}}(T, -T)$는?]
벡터공간의 계산으로 $T - (-T) = T + T = 2T$이므로 (2)의 동차성에 의해 $d_{\mathrm{op}}(T, -T) = \lVert 2T \rVert_{\mathrm{op}} = 2\lVert T \rVert_{\mathrm{op}}$입니다.
:::
