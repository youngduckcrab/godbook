---
title: 전미분가능하면 연속
title_en: Totally Differentiable Maps Are Continuous
aliases: [전미분가능한 사상의 연속, 전미분가능한 사상의 근방 어림, differentiable maps on ℝⁿ are continuous, local Lipschitz bound at a point of differentiability]
kind: theorem
field: real-analysis
msc: ["26B05"]
level: undergrad
summary: "사상 f : U → ℝᵐ 가 점 p 에서 전미분가능하면 모든 ε > 0 에 δ > 0 이 있어 ‖h‖ < δ 인 h 에서 ‖f(p + h) − f(p)‖ ≤ (‖Df(p)‖_op + ε)‖h‖ 이고, 따라서 f 는 p 에서 연속이다. 실숫값 함수에 대해서도 같은 어림과 연속이 성립한다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, vector-space-basic-properties, matrix-vector-product, standard-inner-product, norm-in-inner-product-space, triangle-inequality-for-norm, metric-space-examples, open-ball, open-set-in-metric-space, continuous-map, continuity-in-metric-spaces, composition-of-continuous-maps, euclidean-metric-on-rn, continuity-of-maps-into-rn, rn-identifications-and-concatenation, operator-norm, operator-norm-properties, operator-norm-examples, total-derivative]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.3절 8.3.1소절 The derivative, Proposition 8.3.5 (p.37), Theorem 8.3.7 의 증명 (p.38); 8.3.5소절 연습문제 8.3.2, 8.3.3, 8.3.5 (pp.43–44)"
    checked: original
    note: "(2)는 출처 Proposition 8.3.5(p.37)이다. 출처의 증명은 나머지 r(h) = f(p + h) − f(p) − f′(p)h 가 0 으로 가고 선형사상이 연속이라는 것에서 f(p + h) → f(p) 를 얻는다. 이 항목은 먼저 (1)의 어림을 얻고 '어림으로 판정'하는 연속의 판정으로 마무리한다. (1)의 어림은 출처 Theorem 8.3.7(연쇄법칙)의 증명(p.38)이 ‖f(p + h) − f(p)‖/‖h‖ ≤ ‖f(p + h) − f(p) − Ah‖/‖h‖ + ‖A‖ 로 적고 'stays bounded as h goes to 0' 이라 하는 단계를 몫 없이 진술로 올린 것이다. 반례 '첫째 좌표의 절댓값'은 출처 연습문제 8.3.2(p.43: √(x² + y²) 이 원점에서 미분가능하지 않음을 보여라)와 같은 발상(뾰족한 꼭짓점이 있는 연속함수)이다. 예시 '원점에서 어림의 상수를 재 보기'의 사상은 출처 Example 8.3.4(pp.36–37)와 연습문제 8.3.3(p.43)처럼 성분이 다항식 꼴인 ℝ² → ℝ² 의 사상을 원점에서 정의로 직접 미분한다. 확인 질문 '$f : \\mathbb{R}^2 \\to \\mathbb{R}$가 $x_1 > 0$이면 $f(x) = 1$이고 그 밖에서는 $f(x) = 0$일 때, $f$는 원점에서 미분가능한가?'는 출처 연습문제 8.3.5 b)(p.43: 원점에서 연속이 아님을 보이고 '(and hence not differentiable)')와 같은 발상이다."
  - ref: trench-real-analysis
    loc: "5.3 Partial Derivatives and the Differential, Theorem 5.3.7 과 그 증명, 그 뒤 문단, trench_real_analysis.tex:23083–23113"
    checked: original
    note: "출처 Theorem 5.3.7(tex:23083)은 실숫값 함수에 대해 미분가능하면 연속이라는 것이고, 증명은 슈바르츠 부등식으로 |L(X − X₀)| ≤ M|X − X₀|(M 은 상수 m_i 의 제곱의 합의 제곱근)를 얻은 뒤 |f(X) − f(X₀)| ≤ (M + |E(X)|)|X − X₀| 로 마무리한다. 이 항목 (3)의 어림 |g(p + h) − g(p)| ≤ (‖a‖ + ε)‖h‖ 가 같은 꼴이다. 출처는 그 뒤 문단(tex:23106–23113)에서 식 (5.3.15) 의 xy/(x² + y²) 꼴 함수가 원점에서 연속이 아니어서 미분가능하지 않지만 두 편도함수는 있다는 것을 들어 'the converse of Theorem 5.3.7 is false; that is, a function may have partial derivatives at a point without being differentiable at the point' 라고 적는다. 확인 질문 '$f : \\mathbb{R}^2 \\to \\mathbb{R}$가 $x_1 > 0$이면 $f(x) = 1$이고 그 밖에서는 $f(x) = 0$일 때, $f$는 원점에서 미분가능한가?'는 출처가 그 문단에서 원점에서 연속이 아닌 함수를 Theorem 5.3.7 로 미분가능하지 않다고 판정하는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(특수형의 정의역 r = ρ(‖v‖ + 1)⁻¹ 의 경계 v = 0 대입, 뒤 단원 경로 확인). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$m$, $n$은 자연수이다. $\mathbb{R}^n$, $\mathbb{R}^m$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를, $\mathbb{R}$에는 보통 거리([[metric-space-examples]]의 (1))를 준다. 열린 공 $B(p, r)$는 [[open-ball]]의 것이다. 미분가능, 전미분 $Df(p)$, 실숫값 함수 $g$에 대한 $ge_1$은 [[total-derivative|전미분]]의 것이고, 연산자 노름 $\lVert \cdot \rVert_{\mathrm{op}}$은 [[operator-norm|선형사상의 연산자 노름]]의 것이다. 아래에서 $U$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이고 부분공간 거리([[metric-space-examples]]의 (3))를 주며, $p$는 $U$의 점이다. 연속과 "$p$에서 연속"은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다.

1. (근방의 어림) $f : U \to \mathbb{R}^m$이 $p$에서 미분가능하다고 하자. 모든 양수 $\varepsilon$에 대하여 $B(p, \delta) \subseteq U$인 양수 $\delta$가 있어, $\lVert h \rVert < \delta$인 모든 $h \in \mathbb{R}^n$에서 $p + h \in U$이고

   $$
   \begin{aligned}
   &\lVert f(p + h) - f(p) \rVert \\
   &\quad \le \bigl(\lVert Df(p) \rVert_{\mathrm{op}} + \varepsilon\bigr)\lVert h \rVert
   \end{aligned}
   $$

   이다. 특히 $\varepsilon = 1$로 두면, $B(p, \delta) \subseteq U$인 양수 $\delta$가 있어 $\lVert x - p \rVert < \delta$인 모든 $x \in \mathbb{R}^n$은 $U$의 점이고 $\lVert f(x) - f(p) \rVert \le (\lVert Df(p) \rVert_{\mathrm{op}} + 1)\lVert x - p \rVert$이다.
2. (연속) $f : U \to \mathbb{R}^m$이 $p$에서 미분가능하면 $f$는 $p$에서 연속이다. 따라서 미분가능한 사상 $U \to \mathbb{R}^m$은 연속이다.
3. (실숫값 함수) $g : U \to \mathbb{R}$가 $p$에서 미분가능하고 $a \in \mathbb{R}^n$이 [[total-derivative|전미분]]의 (5)의 (ii)의 벡터라 하자. 모든 양수 $\varepsilon$에 대하여 $B(p, \delta) \subseteq U$인 양수 $\delta$가 있어, $\lVert h \rVert < \delta$인 모든 $h \in \mathbb{R}^n$에서 $p + h \in U$이고 $|g(p + h) - g(p)| \le (\lVert a \rVert + \varepsilon)\lVert h \rVert$이다. 또 $g$는 $p$에서 연속이다.
:::

:::english
Let $m$ and $n$ be natural numbers. Give $\mathbb{R}^n$ and $\mathbb{R}^m$ the standard inner product, its norm $\lVert \cdot \rVert$ and the euclidean metric, and give $\mathbb{R}$ the usual metric. Open balls $B(p, r)$ are as before. Differentiability, the total derivative $Df(p)$, and $ge_1$ for a real-valued function $g$ are as in the total derivative entry, and $\lVert \cdot \rVert_{\mathrm{op}}$ is the operator norm. Below, $U$ is an open subset of $\mathbb{R}^n$ with the subspace metric, and $p$ is a point of $U$. Continuity and "continuous at $p$" are those for maps between topological spaces.

1. (Bound near the point) Suppose $f : U \to \mathbb{R}^m$ is differentiable at $p$. For every positive $\varepsilon$ there is a positive $\delta$ with $B(p, \delta) \subseteq U$ such that for all $h \in \mathbb{R}^n$ with $\lVert h \rVert < \delta$ we have $p + h \in U$ and

   $$
   \begin{aligned}
   &\lVert f(p + h) - f(p) \rVert \\
   &\quad \le \bigl(\lVert Df(p) \rVert_{\mathrm{op}} + \varepsilon\bigr)\lVert h \rVert .
   \end{aligned}
   $$

   In particular, taking $\varepsilon = 1$, there is a positive $\delta$ with $B(p, \delta) \subseteq U$ such that every $x \in \mathbb{R}^n$ with $\lVert x - p \rVert < \delta$ is a point of $U$ and $\lVert f(x) - f(p) \rVert \le (\lVert Df(p) \rVert_{\mathrm{op}} + 1)\lVert x - p \rVert$.
2. (Continuity) If $f : U \to \mathbb{R}^m$ is differentiable at $p$, then $f$ is continuous at $p$. Hence a differentiable map $U \to \mathbb{R}^m$ is continuous.
3. (Real-valued functions) Suppose $g : U \to \mathbb{R}$ is differentiable at $p$ and $a \in \mathbb{R}^n$ is the vector of (5)(ii) of the total derivative entry. For every positive $\varepsilon$ there is a positive $\delta$ with $B(p, \delta) \subseteq U$ such that for all $h \in \mathbb{R}^n$ with $\lVert h \rVert < \delta$ we have $p + h \in U$ and $|g(p + h) - g(p)| \le (\lVert a \rVert + \varepsilon)\lVert h \rVert$. Moreover, $g$ is continuous at $p$.
:::

## 직관

$p$에서 미분가능하면 $p$ 가까이에서 값의 변화 $f(p + h) - f(p)$는 선형사상이 준 변화 $Df(p)h$와 거의 같고, 선형사상은 벡터를 많아야 $\lVert Df(p) \rVert_{\mathrm{op}}$배 늘립니다. 그래서 값의 변화도 많아야 그 배수에 조금 더한 만큼, 곧 $(\lVert Df(p) \rVert_{\mathrm{op}} + \varepsilon)$배입니다. 움직인 거리 $\lVert h \rVert$가 $0$에 가까우면 값의 변화도 $0$에 가까우므로 연속이 나옵니다. 해석학 입문에서 실함수에 대해 본 "미분가능하면 연속이다"와 같은 생각입니다.

경사가 일정하지 않은 산길에 빗대 봅시다. 발밑의 경사가 $\lVert Df(p) \rVert_{\mathrm{op}}$라면, 아주 짧게 걸으면 높이의 변화는 그 경사에 걸은 거리를 곱한 것보다 아주 조금만 클 수 있습니다. 여기서 "아주 조금"이 $\varepsilon$이고 "아주 짧게"가 $\delta$입니다. 비유와 다른 점은, 경사 자체만으로는 모자라서 $\varepsilon$을 반드시 더해야 할 수 있다는 것입니다(아래 예시).

(1)은 출처들이 증명 안에서 쓰는 어림을 진술로 올린 것입니다. 이 어림은 한 점 $p$에서의 것이고, $p$를 바꾸면 $\delta$도 바뀔 수 있습니다.

## 증명

:::idea
미분 조건의 오차 $f(p + h) - f(p) - Df(p)h$와 선형 부분 $Df(p)h$로 나누어 삼각부등식을 쓰면 (1)이 나온다. (2)는 오른쪽이 $p$에서 $0$이 되는 연속함수라는 것으로 "어림으로 판정"하는 연속의 판정을 쓴다.
:::

:::hint
$f(p + h) - f(p) = \bigl(f(p + h) - f(p) - Df(p)h\bigr) + Df(p)h$입니다.
:::

:::hint
$x$에서의 값이 $(\lVert Df(p) \rVert_{\mathrm{op}} + 1)\lVert x - p \rVert$인 실숫값 함수를 생각해 보십시오.
:::

:::proof
"순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호, "노름 (n)"은 [[norm-in-inner-product-space|내적공간의 노름]]의 번호, "전미분 (n)"은 [[total-derivative|전미분]]의 번호이다. 실수의 계산 (K…)은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고, 벡터의 계산은 [[vector-space-basic-properties|벡터공간의 기본 성질]]의 (B…)와 벡터공간의 공리로 한다. $U$의 부분공간 거리는 $x, y \in U$에서 $\lVert x - y \rVert$이다.

**(1).** $T = Df(p)$로 두고 $\varepsilon > 0$이라 하자. 전미분 (1)에 의해 $T$는 $p$에서 $f$의 미분 조건을 만족하므로, 전미분 (2)의 (나)에 의해 $B(p, \delta) \subseteq U$인 양수 $\delta$가 있어 $\lVert h \rVert < \delta$이면 $p + h \in U$이고 $\lVert f(p + h) - f(p) - Th \rVert \le \varepsilon\lVert h \rVert$이다. 그런 $h$에서 벡터의 계산으로 $f(p + h) - f(p) = \bigl(f(p + h) - f(p) - Th\bigr) + Th$이므로, [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (1)과 [[operator-norm|연산자 노름]]의 (2), 순서 (2)의 (iii)에 의해

$$
\begin{aligned}
&\lVert f(p + h) - f(p) \rVert \\
&\quad \le \varepsilon\lVert h \rVert + \lVert T \rVert_{\mathrm{op}}\lVert h \rVert \\
&\quad = \bigl(\lVert T \rVert_{\mathrm{op}} + \varepsilon\bigr)\lVert h \rVert
\end{aligned}
$$

이다((K1), (K3)).

끝 문장: $\varepsilon = 1$에 대한 이 $\delta$를 잡자. $x \in \mathbb{R}^n$이고 $\lVert x - p \rVert < \delta$이면 $h = x - p$에 대하여 $\lVert h \rVert < \delta$이므로 $x = p + h \in U$이고, 방금 보인 부등식이 바로 끝 문장의 부등식이다.

**(2).** $c = \lVert Df(p) \rVert_{\mathrm{op}} + 1$로 두고, $x \in U$에서의 값이 $c\lVert x - p \rVert$인 함수 $\theta : U \to \mathbb{R}$를 생각하자. [[continuity-in-metric-spaces|거리공간의 연속]]의 (3)에 의해 $x$에서의 값이 $\lVert x - p \rVert$인 함수 $U \to \mathbb{R}$는 연속이고, 상수함수는 연속이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)에 의해 그 곱 $\theta$는 $p$에서 연속이다. 노름 (1)과 (K9)에 의해 $\theta(p) = c \cdot 0 = 0$이다. (1)의 끝 문장의 $\delta$를 $\delta_0$이라 하면, $\lVert x - p \rVert < \delta_0$인 모든 $x \in U$에서 $\lVert f(x) - f(p) \rVert \le \theta(x)$이다. [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (5)의 (i)을 $X = U$, $Y = \mathbb{R}^m$에 쓰면 $f$는 $p$에서 연속이다. $f$가 미분가능한 사상이면 $U$의 모든 점에서 연속이므로 거리공간의 연속의 (2)와 (1)에 의해 연속이다.

**(3).** [[total-derivative|전미분]]의 정의에 의해 $ge_1 : U \to \mathbb{R}^1$은 $p$에서 미분가능하고, 전미분 (5)의 (ii)에 의해 $\lVert D(ge_1)(p) \rVert_{\mathrm{op}} = \lVert a \rVert$이다. (1)을 $ge_1$에 쓰면 $\varepsilon > 0$에 대하여 $B(p, \delta) \subseteq U$인 $\delta$가 있어 $\lVert h \rVert < \delta$이면 $p + h \in U$이고 $\lVert g(p + h)e_1 - g(p)e_1 \rVert \le (\lVert a \rVert + \varepsilon)\lVert h \rVert$이다. 벡터의 계산((B11))으로 $g(p + h)e_1 - g(p)e_1 = (g(p + h) - g(p))e_1$이고, 노름 (3)과 노름 (8)의 $\lVert e_1 \rVert = 1$에 의해 그 노름은 $|g(p + h) - g(p)|$이다((K4)).

연속: (2)에 의해 $ge_1$은 $p$에서 연속이다. [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)에 의해 $x$에서의 값이 $x_1$인 함수 $\pi : \mathbb{R}^1 \to \mathbb{R}$는 $t$에서의 값이 $te_1$인 거리를 보존하는 전단사 $\mathbb{R} \to \mathbb{R}^1$의 역함수이므로, 같은 항목의 (1)의 (i)과 (iii)에 의해 위상동형사상이고 연속이다. 모든 $x \in U$에서 $\pi(g(x)e_1) = g(x)$이므로 $g = \pi \circ (ge_1)$이고, [[composition-of-continuous-maps|연속함수의 합성]]의 (2)에 의해 $g$는 $p$에서 연속이다.
:::

## 예시와 반례

:::example[원점에서 어림의 상수를 재 보기]
$f : \mathbb{R}^2 \to \mathbb{R}^2$를 $f(x) = (x_1 + x_2x_2, 2x_2)$로 두고, $T$를 대각행렬 $\operatorname{diag}(1, 2)$의 사상으로 둡니다. [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)에 의해 $Th = (h_1, 2h_2)$이고, [[operator-norm-examples|연산자 노름의 예]]의 (1)에 의해 $\lVert T \rVert_{\mathrm{op}} = 2$입니다. $f(h) - f(0_{\mathbb{R}^2}) - Th = (h_2h_2, 0)$이고, 그 노름은 [[norm-in-inner-product-space|노름]]의 (8)과 [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $h_2h_2$입니다. [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (3)의 (i)에 의해 $|h_2| \le \lVert h \rVert$이므로 $h_2h_2 = |h_2||h_2| \le \lVert h \rVert\lVert h \rVert$이고([[absolute-value|절댓값]]의 (5), [[order-properties-of-reals|실수의 순서의 성질]]의 (11)의 (i)), $\delta = \varepsilon$으로 잡으면 $\lVert h \rVert < \delta$에서 이 노름은 $\varepsilon\lVert h \rVert$ 이하입니다. 따라서 [[total-derivative|전미분]]의 (1)에 의해 $Df(0_{\mathbb{R}^2}) = T$입니다.

(1)을 $\varepsilon = 1$에 쓰면, 위 계산에서 $\delta = 1$이 되므로 $\lVert h \rVert < 1$인 모든 $h$에서 $\lVert f(h) \rVert \le 3\lVert h \rVert$입니다. 그런데 $\varepsilon$을 빼고 $2$만 쓸 수는 없습니다. $t \ne 0$이고 $h = (0, t)$이면 $f(h) = (tt, 2t)$이고, $\langle f(h), f(h) \rangle = (tt)(tt) + 4tt$는 $(tt)(tt) > 0$이므로 $\langle 2h, 2h \rangle = 4tt$보다 큽니다. 노름의 (2)에 의해 $\lVert f(h) \rVert > \lVert 2h \rVert = 2\lVert h \rVert$입니다. 그래서 이 사상에서는 양수 $\delta$를 아무리 작게 잡아도, $\lVert h \rVert < \delta$이면서 $\lVert f(h) - f(0_{\mathbb{R}^2}) \rVert \le \lVert Df(0_{\mathbb{R}^2}) \rVert_{\mathrm{op}}\lVert h \rVert$가 성립하지 않는 $h$가 있습니다.
:::

:::counterexample[첫째 좌표의 절댓값]
$g : \mathbb{R}^2 \to \mathbb{R}$를 $g(x) = |x_1|$로 둡니다. $Px = \langle e_1, x \rangle e_1$로 정한 $P : \mathbb{R}^2 \to \mathbb{R}^1$(오른쪽의 $e_1$은 $\mathbb{R}^1$의 것)은 [[total-derivative|전미분]]의 (5)의 (i)에 의해 선형사상이고, [[operator-norm|연산자 노름]]의 (2)에 의해 연속입니다. [[standard-inner-product|표준내적]]의 (2)와 [[norm-in-inner-product-space|노름]]의 (3), (8)에 의해 $\lVert Px \rVert = |x_1|$이므로, [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)에 의해 $g$는 연속입니다.

그러나 $g$는 원점에서 미분가능하지 않습니다. 미분가능하다면 [[total-derivative|전미분]]의 (5)의 (ii)의 $a$가 있고, 그 조건을 $\varepsilon = \tfrac{1}{2}$에 써서 $\delta$를 얻습니다. $t = \delta/2$로 두면 $\lVert te_1 \rVert = \lVert -te_1 \rVert = t < \delta$이고 $\langle a, \pm te_1 \rangle = \pm ta_1$이므로, $t|1 - a_1| = |t - ta_1| \le \tfrac{1}{2}t$이고 $t|1 + a_1| = |t + ta_1| \le \tfrac{1}{2}t$입니다. $0 < t$이므로 $|1 - a_1| \le \tfrac{1}{2}$, $|1 + a_1| \le \tfrac{1}{2}$이고, [[absolute-value|절댓값]]의 (6)에 의해 $2 = (1 - a_1) + (1 + a_1) \le |1 - a_1| + |1 + a_1| \le 1$이 되어 모순입니다. 그래서 (2)의 역, 곧 "연속이면 미분가능하다"는 이 함수에서 성립하지 않습니다.
:::

## 확인 질문

:::check[$f : \mathbb{R}^2 \to \mathbb{R}$가 $x_1 > 0$이면 $f(x) = 1$이고 그 밖에서는 $f(x) = 0$일 때, $f$는 원점에서 미분가능한가?]
미분가능하지 않습니다. 양수 $\delta$가 무엇이든 $y = (\delta/2, 0)$은 $\lVert y \rVert = \delta/2 < \delta$이고 $|f(y) - f(0_{\mathbb{R}^2})| = 1$이므로, $\varepsilon = \tfrac{1}{2}$에 대해 [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)의 (c)가 성립하지 않아 $f$는 원점에서 연속이 아닙니다. (3)에 의해 미분가능한 실숫값 함수는 그 점에서 연속이므로, $f$는 원점에서 미분가능하지 않습니다.
:::

:::check[$f$가 $p$에서 미분가능하고 $Df(p) = o$이면 (1)은 무엇을 말하는가?]
[[operator-norm|연산자 노름]]의 (3)에 의해 $\lVert o \rVert_{\mathrm{op}} = 0$이므로, 모든 양수 $\varepsilon$에 대하여 $p$ 가까이에서 $\lVert f(p + h) - f(p) \rVert \le \varepsilon\lVert h \rVert$입니다. 곧 양수 $\varepsilon$을 무엇으로 정하든, $p$에 충분히 가까운 곳에서는 값의 변화가 움직인 거리의 $\varepsilon$배 이하입니다.
:::
