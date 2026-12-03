---
title: 두 그래프 사이의 영역
title_en: Region Between Two Graphs
aliases: [두 그래프 사이의 집합, 그래프 사이 영역 위의 적분, 좌표 맞바꾸기와 부피, region between two graphs]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "ℝ^m 의 비퇴화 닫힌 상자 B 위의 연속함수 g ≤ h 에 대하여, B 의 점 위에서 마지막 좌표가 g 와 h 의 값 사이에 있는 점 전체의 집합은 콤팩트이고 조르당 가측이다. 그 위의 연속함수의 적분은 마지막 좌표로 먼저 적분한 반복 적분과 같고, 부피는 h − g 의 B 위의 적분이다. 두 좌표를 맞바꾸어도 조르당 가측성, 부피, 적분이 그대로이다."
requires: [set, subset, function, injective-surjective-bijective, rational-and-irrational-numbers, dense-subsets-of-the-reals, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, continuous-function, real-function-space, rn-identifications-and-concatenation, euclidean-metric-on-rn, metric-space-examples, open-ball, open-set-in-metric-space, neighborhood, boundary, continuity-in-metric-spaces, compact-metric-closed-and-bounded, heine-borel-in-rn, closed-box-in-rn, riemann-integral, riemann-integral-on-a-box, riemann-integral-on-a-box-in-low-dimensions, set-of-content-zero, graph-of-integrable-function-has-content-zero, fubini-theorem-on-a-box, iterated-integrals-on-a-box, indicator-function, jordan-measurable-set, integral-over-a-jordan-measurable-set]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.5.2 소절, Proposition 10.5.8 과 Figure 10.13 (p.126); 10.5.4 소절, Exercise 10.5.3 (p.127)"
    checked: original
    note: "Lebl 의 Proposition 10.5.8 은 평면에서 [a, b] 위의 연속함수 f, g 가 열린구간 (a, b) 에서 f(x) < g(x) 일 때 열린집합 U = {(x, y) : a < x < b, f(x) < y < g(x)} 가 Jordan measurable 이고, U 위에서 연속인 φ 의 적분이 dy 를 먼저 하는 반복 적분과 같다고 진술한다. 증명은 Exercise 10.5.3 으로 남기고, 앞 문단에서 '더 많은 변수에서도 비슷한 진술을 할 수 있다'고 적는다. 이 항목은 경계를 포함한 닫힌 집합 W 를 ℝ^m 의 상자 위에서 진술하고(평면의 경우는 (5)), g(x) = h(x) 인 점을 허락한다. Lebl 의 적분(Definition 10.5.4)은 유계함수에만 정의되는데, 열린 U 위의 연속함수는 유계가 아닐 수 있다. 이 항목은 W 가 콤팩트이므로 W 위의 연속함수가 유계라는 것을 증명 안에서 보인다. Proposition 10.5.8 바로 뒤의 문단은 φ 가 리만 적분가능하기만 하면 안쪽 적분을 상·하 다르부 적분으로 바꾸어야 한다고 적는다. 이 항목은 연속함수만 다룬다. 좌표 맞바꾸기 (4)는 출처에서 이 자리에 진술되어 있지 않고, 이 사이트가 4단원의 좌표 맞바꾸기로 증명해 덧붙였다."
  - ref: trench-real-analysis
    loc: "7.2 Iterated Integrals and Multiple Integrals, 'Integrals over More General Sets', 식 (7.2.17)–(7.2.22)와 Theorem 7.2.6, trench_real_analysis.tex:33587–33656; Example 7.2.6–7.2.8, trench_real_analysis.tex:33665–33800; 7.2절 연습문제 12–14, trench_real_analysis.tex:34223–34255"
    checked: original
    note: "Trench 의 Theorem 7.2.6 은 S = {(x, y) : u(y) ≤ x ≤ v(y), c ≤ y ≤ d} 위에서 적분가능한 f 의 안쪽 적분이 모든 y 에서 있으면 적분이 반복 적분과 같다고 진술하고, 앞 문단의 계산(0 으로 늘인 f_S 에 Theorem 7.2.1 을 쓰는 것)을 증명으로 삼는다. 그 뒤 문단은 f 가 연속이고 u, v 가 연속미분가능하면 Theorem 7.1.22 로 가정이 채워진다고 적고, x 와 y 를 바꾼 꼴 (7.2.22)도 적는다. 이 항목은 S 가 조르당 가측이라는 것을 따로 증명하고(Trench 는 적분가능성을 가정한다), g, h 는 연속이기만 하면 된다. Example 7.2.8 은 y = x² + 1 과 y = 9 − x² 사이의 넓이를 h − g 의 적분으로 구한다. 이 항목의 (3)이 그 계산의 근거이다. 예시 '두 그래프가 끝점에서 만나는 영역'은 Example 7.2.6(x = y² 과 x = y 로 둘러싸인 영역)과 7.2절 연습문제 12 (b)(y = x² 과 x = y² 사이), 13(y = x² 과 y = 2x 사이)처럼 끝점에서 만나는 두 그래프 사이의 영역을 다루는 같은 발상이다. 예시 '두 직선 사이의 사다리꼴'은 7.2절 연습문제 14 (b)(y = x + 2, y = 4 − x, x = 0 으로 둘러싸인 넓이)처럼 두 직선 사이의 넓이를 구하는 같은 발상이고, 반례 '아래 함수가 위 함수보다 큰 곳이 있으면'의 실제 집합도 그 연습문제처럼 두 직선과 세로축으로 둘러싸여 두 직선이 만나는 점까지만 넓이를 잰다. 확인 질문 '$\\mathbb{R}^2$의 집합 $\\{\\varphi(s, t) : 0 \\le t \\le 1,\\ 0 \\le s \\le t^2\\}$의 넓이는 얼마인가?'의 집합은 Theorem 7.2.6 의 꼴 u(y) ≤ x ≤ v(y) 로 쓰인 영역이고, Example 7.2.6 도 x = y² 과 x = y 사이의 영역을 그 꼴로 쓴다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Lebl Prop 10.5.8 의 f < g 원문 대조, 원판 부피 2 ≤ vol ≤ 4 경계 확인). 독립 검토 없음."
added: 2026-12-03
---

:::statement
집합, 부분집합, 함수, 전단사는 [[set]], [[subset]], [[function|함수]], [[injective-surjective-bijective|전단사]]의 것이다. $\mathbb{R}^N$은 [[real-function-space|실숫값 함수의 공간]]의 것이고, $\mathbb{R}^N$의 닫힌 상자, 비퇴화, 퇴화, 부피 $\operatorname{vol}$, 이어 붙인 상자 $R \frown S$는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이며, 이어 붙인 벡터 $x \frown y$, $te_1 \in \mathbb{R}^1$, 전단사 $\varphi : \mathbb{R} \times \mathbb{R} \to \mathbb{R}^2$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)–(4)의 것이다. 상자 위의 리만 적분가능과 $\int_B h$는 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 것이고, $a < b$일 때의 $\int_a^b u$와 $\int_a^b u(t)\,dt$는 [[riemann-integral|리만 적분]]의 것이다. 조르당 가측과 부피 $\operatorname{vol}(S)$는 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이고, $S$ 위에서 리만 적분가능과 $\int_S f$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이다. 좌표 맞바꾸기 $\tau_{j,k}$는 [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (3)의 것이다. $\mathbb{R}^N$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를, 그 부분집합에는 부분공간 거리를, $\mathbb{R}$에는 보통 거리를 주고, 연속은 [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 뜻이다. 콤팩트 부분집합은 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 것이다.

**두 그래프 사이의 영역.** $m$은 자연수이고 $B \subseteq \mathbb{R}^m$은 비퇴화 닫힌 상자이다. $g, h : B \to \mathbb{R}$가 연속이고 $B$의 모든 점 $x$에서 $g(x) \le h(x)$일 때, $\mathbb{R}^{m+1}$의 부분집합
$$
\begin{aligned}
W = \{&x \frown te_1 : x \in B,\ t \in \mathbb{R}, \\
&g(x) \le t \le h(x)\}
\end{aligned}
$$
를 $g$와 $h$ **사이의 영역**(region between the graphs of $g$ and $h$)이라 한다. 곧 $W$의 점은 처음 $m$개의 좌표가 $B$의 점 $x$를 이루고 마지막 좌표가 $g(x)$ 이상 $h(x)$ 이하인 점이다. 기호 $W$는 이 항목 안의 이름이다. (1)–(3)에서 $m$, $B$, $g$, $h$, $W$는 이와 같다.

1. (콤팩트이고 조르당 가측) $B$의 모든 점 $x$에서 $|g(x)| \le \beta$이고 $|h(x)| \le \beta$인 $0$ 이상인 실수 $\beta$가 있고, 그런 $\beta$마다 $W$는 상자 $B \frown \{te_1 : -\beta \le t \le \beta\}$에 포함된다. $W$는 $\mathbb{R}^{m+1}$의 콤팩트 부분집합이고 조르당 가측이다.
2. (반복 적분) $F : W \to \mathbb{R}$가 연속이라 하자. 그러면 $F$는 $W$ 위에서 리만 적분가능하다. $x \in B$이고 $g(x) < h(x)$이면 $t$에서의 값이 $F(x \frown te_1)$인 함수 $[g(x), h(x)] \to \mathbb{R}$는 리만 적분가능하다. 그래서
   $$
   G(x) = \int_{g(x)}^{h(x)} F(x \frown te_1)\,dt
   $$
   ($g(x) < h(x)$일 때), $G(x) = 0$($g(x) = h(x)$일 때)으로 정한 함수 $G : B \to \mathbb{R}$가 있고, $G$는 리만 적분가능하며
   $$
   \int_W F = \int_B G
   $$
   이다. $G$는 이 항목 안의 이름이다.
3. (부피) $x$에서의 값이 $h(x) - g(x)$인 함수 $h - g : B \to \mathbb{R}$는 리만 적분가능하고
   $$
   \operatorname{vol}(W) = \int_B (h - g)
   $$
   이다.
4. (좌표 맞바꾸기) $N \ge 2$인 자연수 $N$과 $j \ne k$인 $j, k \in \{1, \dots, N\}$에 대하여 $\tau = \tau_{j,k} : \mathbb{R}^N \to \mathbb{R}^N$이라 하고, $S \subseteq \mathbb{R}^N$의 상을 $\tau(S) = \{\tau(x) : x \in S\}$로 쓴다.
   - (i) $S$가 조르당 가측인 것은 정확히 $\tau(S)$가 조르당 가측일 때이고, 그때 $\operatorname{vol}(\tau(S)) = \operatorname{vol}(S)$이다.
   - (ii) $f : \tau(S) \to \mathbb{R}$에 대하여 $x$에서의 값이 $f(\tau(x))$인 함수를 $f \circ \tau : S \to \mathbb{R}$라 하자. $f$가 $\tau(S)$ 위에서 리만 적분가능한 것은 정확히 $f \circ \tau$가 $S$ 위에서 리만 적분가능할 때이고, 그때 $\int_{\tau(S)} f = \int_S f \circ \tau$이다.
5. (평면의 경우) $a < b$인 실수 $a$, $b$와 [[continuous-function|연속함수]] $g_0, h_0 : [a, b] \to \mathbb{R}$가 $[a, b]$의 모든 $s$에서 $g_0(s) \le h_0(s)$를 만족한다고 하자.
   $$
   \begin{aligned}
   W_0 = \{&\varphi(s, t) : a \le s \le b, \\
   &g_0(s) \le t \le h_0(s)\}
   \end{aligned}
   $$
   로 두면 $W_0$은 $\mathbb{R}^2$의 콤팩트 부분집합이고 조르당 가측이며, $h_0 - g_0$은 $[a, b]$ 위에서 리만 적분가능하고 $\operatorname{vol}(W_0) = \int_a^b (h_0 - g_0)$이다. $F : W_0 \to \mathbb{R}$가 연속이면, $g_0(s) < h_0(s)$인 $s$에서 $\int_{g_0(s)}^{h_0(s)} F(\varphi(s, t))\,dt$, $g_0(s) = h_0(s)$인 $s$에서 $0$을 값으로 갖는 함수 $G_0 : [a, b] \to \mathbb{R}$는 리만 적분가능하고 $\int_{W_0} F = \int_a^b G_0$이다. $W_0$, $G_0$은 이 항목 안의 이름이다.
:::

:::english
Sets, subsets, functions and bijections are as in the corresponding entries. $\mathbb{R}^N$ is as in the entry on spaces of real-valued functions; closed boxes in $\mathbb{R}^N$, nondegenerate and degenerate boxes, the volume $\operatorname{vol}$ and the concatenated box $R \frown S$ are as in the entry on closed boxes, and the concatenation $x \frown y$, $te_1 \in \mathbb{R}^1$ and the bijection $\varphi : \mathbb{R} \times \mathbb{R} \to \mathbb{R}^2$ are as in (2)–(4) of the entry on identifications with $\mathbb{R}^1$, $\mathbb{R}^2$ and concatenation. Riemann integrability on a box and $\int_B h$ are as in the entry on the Riemann integral on a box, and for $a < b$, $\int_a^b u$ and $\int_a^b u(t)\,dt$ are as in the entry on the Riemann integral. Jordan measurability and the volume $\operatorname{vol}(S)$ are as in the entry on Jordan measurable sets, and Riemann integrability on $S$ and $\int_S f$ are as in the entry on the integral over a Jordan measurable set. The coordinate swap $\tau_{j,k}$ is as in (3) of the entry on iterated integrals on a box. We give $\mathbb{R}^N$ the Euclidean metric, its subsets the subspace metric and $\mathbb{R}$ the usual metric; continuity is in the sense of metric spaces. Compact subsets are as in the Heine–Borel entry.

**Region between two graphs.** Let $m$ be a natural number and $B \subseteq \mathbb{R}^m$ a nondegenerate closed box. If $g, h : B \to \mathbb{R}$ are continuous with $g(x) \le h(x)$ at every point $x$ of $B$, the subset
$$
\begin{aligned}
W = \{&x \frown te_1 : x \in B,\ t \in \mathbb{R}, \\
&g(x) \le t \le h(x)\}
\end{aligned}
$$
of $\mathbb{R}^{m+1}$ is called the **region between the graphs of $g$ and $h$**. That is, a point of $W$ is a point whose first $m$ coordinates form a point $x$ of $B$ and whose last coordinate is at least $g(x)$ and at most $h(x)$. The symbol $W$ is a name local to this entry. In (1)–(3), $m$, $B$, $g$, $h$, $W$ are as here.

1. (Compact and Jordan measurable) There is a real number $\beta \ge 0$ with $|g(x)| \le \beta$ and $|h(x)| \le \beta$ at every point $x$ of $B$, and for every such $\beta$ the set $W$ is contained in the box $B \frown \{te_1 : -\beta \le t \le \beta\}$. $W$ is a compact subset of $\mathbb{R}^{m+1}$ and is Jordan measurable.
2. (Iterated integral) Let $F : W \to \mathbb{R}$ be continuous. Then $F$ is Riemann integrable on $W$. If $x \in B$ and $g(x) < h(x)$, then the function $[g(x), h(x)] \to \mathbb{R}$ with value $F(x \frown te_1)$ at $t$ is Riemann integrable. Hence there is a function $G : B \to \mathbb{R}$ defined by
   $$
   G(x) = \int_{g(x)}^{h(x)} F(x \frown te_1)\,dt
   $$
   (when $g(x) < h(x)$) and $G(x) = 0$ (when $g(x) = h(x)$); $G$ is Riemann integrable and
   $$
   \int_W F = \int_B G.
   $$
   $G$ is a name local to this entry.
3. (Volume) The function $h - g : B \to \mathbb{R}$ with value $h(x) - g(x)$ at $x$ is Riemann integrable and
   $$
   \operatorname{vol}(W) = \int_B (h - g).
   $$
4. (Swapping coordinates) For a natural number $N \ge 2$ and $j, k \in \{1, \dots, N\}$ with $j \ne k$, let $\tau = \tau_{j,k} : \mathbb{R}^N \to \mathbb{R}^N$, and write the image of $S \subseteq \mathbb{R}^N$ as $\tau(S) = \{\tau(x) : x \in S\}$.
   - (i) $S$ is Jordan measurable exactly when $\tau(S)$ is, and then $\operatorname{vol}(\tau(S)) = \operatorname{vol}(S)$.
   - (ii) For $f : \tau(S) \to \mathbb{R}$, let $f \circ \tau : S \to \mathbb{R}$ be the function with value $f(\tau(x))$ at $x$. Then $f$ is Riemann integrable on $\tau(S)$ exactly when $f \circ \tau$ is Riemann integrable on $S$, and then $\int_{\tau(S)} f = \int_S f \circ \tau$.
5. (The planar case) Let $a < b$ be real numbers and let continuous functions $g_0, h_0 : [a, b] \to \mathbb{R}$ satisfy $g_0(s) \le h_0(s)$ for every $s$ in $[a, b]$. Put
   $$
   \begin{aligned}
   W_0 = \{&\varphi(s, t) : a \le s \le b, \\
   &g_0(s) \le t \le h_0(s)\}.
   \end{aligned}
   $$
   Then $W_0$ is a compact subset of $\mathbb{R}^2$ and is Jordan measurable, $h_0 - g_0$ is Riemann integrable on $[a, b]$, and $\operatorname{vol}(W_0) = \int_a^b (h_0 - g_0)$. If $F : W_0 \to \mathbb{R}$ is continuous, then the function $G_0 : [a, b] \to \mathbb{R}$ with value $\int_{g_0(s)}^{h_0(s)} F(\varphi(s, t))\,dt$ at $s$ with $g_0(s) < h_0(s)$ and value $0$ at $s$ with $g_0(s) = h_0(s)$ is Riemann integrable, and $\int_{W_0} F = \int_a^b G_0$. $W_0$ and $G_0$ are names local to this entry.
:::

## 직관

빵 한 덩이를 칼로 얇게 써는 장면을 떠올려 봅시다. 바닥 $B$의 점 $x$마다 빵은 높이 $g(x)$에서 $h(x)$까지의 세로 선분 하나이고, 빵의 부피는 그 선분의 길이 $h(x) - g(x)$를 바닥 위에서 더한 것, 곧 적분입니다((3)). 함수를 적분할 때도 같아서, 세로 선분 위에서 먼저 적분한 값 $G(x)$를 바닥 위에서 다시 적분합니다((2)). 비유가 수학과 맞아떨어지는 곳은 "단면 하나는 1차원 적분, 단면을 모으는 것은 푸비니 정리"라는 점입니다.

이 집합이 조르당 가측인 까닭은 경계가 얇기 때문입니다. $W$의 경계점은 아래 그래프 위에 있거나, 위 그래프 위에 있거나, 바닥 $B$의 옆면 위에 서 있습니다. 연속함수의 그래프는 4단원에서 부피가 $0$이고, 옆면 위의 점들은 퇴화 상자 몇 개에 들어가므로, 경계가 부피 $0$인 집합이 됩니다. 이 단계에서 $g$와 $h$의 연속을 씁니다.

$g$와 $h$는 같은 값을 가져도 됩니다. 그런 $x$에서 단면은 점 하나이고 $G(x) = 0$입니다. 마지막 좌표가 아닌 좌표가 두 그래프 사이에 있는 집합은, 그 좌표를 마지막 좌표와 맞바꾸면 이 꼴이 됩니다. 맞바꾸기가 조르당 가측성과 적분을 바꾸지 않는다는 것이 (4)입니다.

## 증명

:::idea
$W$가 닫혀 있다는 것과 경계가 두 그래프와 옆면의 퇴화 상자들에 든다는 것은 $g$, $h$의 연속으로 보입니다. 적분은 $W$를 품는 상자 $B \frown S$에서 $0$으로 늘인 함수에 푸비니 정리를 쓰고, 단면마다 $0$으로 늘인 함수가 1차원 닫힌 상자 위의 연속함수를 늘인 것임을 봅니다.
:::

:::hint
$x \frown te_1 \notin W$이면 $x \notin B$이거나 $t < g(x)$이거나 $t > h(x)$입니다. 각 경우에 공 하나가 $W$와 만나지 않음을 보이세요.
:::

:::hint
$x \in B$를 고정하면, $F$를 $0$으로 늘인 함수의 단면은 $\mathbb{R}^1$의 닫힌 상자 $\{te_1 : g(x) \le t \le h(x)\}$ 위에서 $y$에서의 값이 $F(x \frown y)$인 연속함수를 $0$으로 늘인 것입니다.
:::

:::proof
"상자 ($n$)", "대응 ($n$)", "부피 0 ($n$)", "그래프 ($n$)", "푸비니 ($n$)", "반복 ($n$)", "저차원 ($n$)", "조르당 ($n$)", "집합 적분 ($n$)", "보렐 ($n$)"은 각각 [[closed-box-in-rn]], [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응]], [[set-of-content-zero]], [[graph-of-integrable-function-has-content-zero]], [[fubini-theorem-on-a-box]], [[iterated-integrals-on-a-box]], [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분]], [[jordan-measurable-set]], [[integral-over-a-jordan-measurable-set]], [[heine-borel-in-rn]]의 번호이다. "열린 ($n$)", "연속 ($n$)", "근방 ($n$)", "경계 ($n$)", "유계 ($n$)"은 [[open-set-in-metric-space]], [[continuity-in-metric-spaces]], [[neighborhood]], [[boundary]], [[compact-metric-closed-and-bounded|거리공간의 유계]]의 번호이다.

먼저 쓰는 사실 둘을 적는다. (가) 대응 (4)의 (i)에 의해 $\mathbb{R}^{m+1}$의 모든 점은 $x \in \mathbb{R}^m$, $y \in \mathbb{R}^1$인 $x \frown y$로 정확히 한 가지로 쓰이고, 대응 (2)에 의해 $y = te_1$($t = y_1$)이다. 그래서 $x \frown te_1 \in W$인 것은 정확히 $x \in B$이고 $g(x) \le t \le h(x)$일 때이다. (나) 대응 (4)의 (vi)과 (2)에 의해, $\lVert x' \frown t'e_1 - x \frown te_1 \rVert < r$이면 $\lVert x' - x \rVert < r$이고 $|t' - t| < r$이다.

**1의 증명.** $B$는 상자 (3)에 의해 콤팩트이고 상자 (1)에 의해 공집합이 아니므로, 보렐 (4)에 의해 $g$가 최솟값과 최댓값을 갖는 점 $c'_1, c_1 \in B$와 $h$가 그런 점 $c'_2, c_2 \in B$가 있다. $\beta$를 네 수 $|g(c'_1)|$, $|g(c_1)|$, $|h(c'_2)|$, $|h(c_2)|$ 가운데 가장 큰 것으로 두면 $0 \le \beta$이고, [[absolute-value]]의 (7)에 의해 $B$의 모든 $x$에서 $-\beta \le g(c'_1) \le g(x) \le g(c_1) \le \beta$이며 $h$도 같다. 이런 $\beta$마다 $S_\beta = \{te_1 : -\beta \le t \le \beta\}$는 상자 (7)의 (i)에 의해 닫힌 상자이고, $x \frown te_1 \in W$이면 $-\beta \le g(x) \le t \le h(x) \le \beta$이므로 $x \frown te_1 \in B \frown S_\beta$이다. $B \frown S_\beta$는 상자 (8)에 의해 닫힌 상자이고 상자 (3)에 의해 콤팩트이므로, 유계 (3)과 (1)의 (i)에 의해 $W$는 유계이다.

$W$가 닫힌집합임을 보이자. 열린 (3)에 의해, $z \notin W$인 모든 $z$에서 $B(z, r) \cap W = \emptyset$인 $r > 0$을 찾으면 된다. (가)에 의해 $z = x \frown te_1$로 쓴다.
- $x \notin B$이면, $B$는 닫힌집합이므로(상자 (3)) 열린 (3)에 의해 $B(x, r) \cap B = \emptyset$인 $r > 0$이 있다. $x' \frown t'e_1 \in B(z, r)$이면 (나)에 의해 $\lVert x' - x \rVert < r$이므로 $x' \notin B$이고, (가)에 의해 $x' \frown t'e_1 \notin W$이다.
- $x \in B$이고 $t < g(x)$이면 $\varepsilon = \tfrac{1}{2}(g(x) - t) > 0$으로 둔다. 연속 (1)의 (c)에 의해 $x' \in B$이고 $\lVert x' - x \rVert < \delta$이면 $|g(x') - g(x)| < \varepsilon$인 $\delta > 0$이 있다. $r = \min\{\delta, \varepsilon\}$으로 두고 $x' \frown t'e_1 \in B(z, r)$이라 하자. $x' \notin B$이면 (가)에 의해 이 점은 $W$에 들지 않는다. $x' \in B$이면 (나)에 의해 $g(x') > g(x) - \varepsilon = t + \varepsilon > t'$이므로 이 점은 $W$에 들지 않는다.
- $x \in B$이고 $t > h(x)$이면 $\varepsilon = \tfrac{1}{2}(t - h(x)) > 0$으로 두고 $h$의 연속에서 $\delta$를 얻어 $r = \min\{\delta, \varepsilon\}$으로 둔다. $x' \frown t'e_1 \in B(z, r)$이고 $x' \in B$이면 $h(x') < h(x) + \varepsilon = t - \varepsilon < t'$이므로 이 점은 $W$에 들지 않고, $x' \notin B$이면 앞에서와 같이 들지 않는다.

$z \notin W$이고 $x \in B$이면 $t < g(x)$이거나 $t > h(x)$이므로 세 경우가 모든 경우이다. 따라서 $W$는 닫힌집합이고 유계이므로, 보렐 (3)에 의해 콤팩트이다.

경계를 보자. $z \in \partial W$라 하자. $z \notin W$이면 위에서 얻은 $B(z, r)$가 근방 (4)의 (a)에 의해 $z$의 근방이고 $\mathbb{R}^{m+1} - W$에 포함되므로 경계 (2)에 의해 $z \notin \partial W$이다. 따라서 $z \in W$이고 $z = x \frown te_1$, $x \in B$, $g(x) \le t \le h(x)$이다. $x \in \operatorname{Int} B$이고 $g(x) < t < h(x)$라고 가정하자. $\varepsilon = \tfrac{1}{2}\min\{t - g(x), h(x) - t\} > 0$으로 두고, 연속 (1)의 (c)로 $x' \in B$이고 $\lVert x' - x \rVert < \delta_1$이면 $|g(x') - g(x)| < \varepsilon$이고 $|h(x') - h(x)| < \varepsilon$인 $\delta_1 > 0$을 잡는다(두 함수의 $\delta$ 가운데 작은 것). 상자 (5)에 의해 $\operatorname{Int} B$는 열린집합이므로 $B(x, \delta_2) \subseteq \operatorname{Int} B \subseteq B$인 $\delta_2 > 0$이 있다. $r = \min\{\delta_1, \delta_2, \varepsilon\}$이고 $x' \frown t'e_1 \in B(z, r)$이면, (나)에 의해 $x' \in B$이고
$$
\begin{aligned}
g(x') &< g(x) + \varepsilon \le t - \varepsilon < t', \\
t' &< t + \varepsilon \le h(x) - \varepsilon < h(x')
\end{aligned}
$$
이므로 $x' \frown t'e_1 \in W$이다. 그러면 $B(z, r)$는 $W$에 포함되는 $z$의 근방이므로 경계 (2)에 의해 $z \notin \partial W$이고, 모순이다. 따라서 $t = g(x)$이거나 $t = h(x)$이거나 $x \notin \operatorname{Int} B$이다.

$B$를 $a$와 $b$가 정하는 상자라 하고, $k \in \{1, \dots, m\}$마다 $k$에서의 값만 $a_k$로 바꾼 $b$를 $b^{(k)}$, $k$에서의 값만 $b_k$로 바꾼 $a$를 $a^{(k)}$라 하자. $a$와 $b^{(k)}$가 정하는 상자 $A_k$와 $a^{(k)}$와 $b$가 정하는 상자 $A'_k$는 $k$번째 변의 길이가 $0$인 퇴화 닫힌 상자이고, 상자 (8)에 의해 $A_k \frown S_\beta$와 $A'_k \frown S_\beta$도 퇴화 닫힌 상자이므로 부피 0 (1)의 (iv)에 의해 부피가 $0$이다. $x \in B - \operatorname{Int} B$이면 상자 (5)에 의해 $a_k < x_k < b_k$가 아닌 $k$가 있고, $a_k \le x_k \le b_k$이므로 $x_k = a_k$이거나 $x_k = b_k$이다. 곧 $x \in A_k$이거나 $x \in A'_k$이고, $-\beta \le t \le \beta$이므로 $z \in A_k \frown S_\beta$이거나 $z \in A'_k \frown S_\beta$이다. $t = g(x)$이면 $z = x \frown g(x)e_1$은 그래프 항목의 $\Gamma_g$($R = B$)의 점이고, $t = h(x)$이면 $\Gamma_h$의 점이다. 그래프 (2)에 의해 $\Gamma_g$와 $\Gamma_h$는 부피가 $0$이다. 따라서 $\partial W$는 부피가 $0$인 집합 $2m + 2$개의 합집합에 포함되고, 부피 0 (2)의 (ii)와 (1)의 (i)에 의해 부피가 $0$이다. $W$는 유계이므로 조르당 (5)에 의해 조르당 가측이다.

**2의 증명.** $W$는 $b \frown g(b)e_1$을 원소로 가지므로 공집합이 아니고 (1)에 의해 콤팩트이므로 보렐 (4)에 의해 $W$의 모든 점에서 $|F(z)| \le \gamma$인 실수 $\gamma$가 있다(최댓값과 최솟값의 절댓값 가운데 큰 것). 따라서 $F$는 유계이고 연속이며 $W$는 조르당 가측이므로 집합 적분 (5)에 의해 $W$ 위에서 리만 적분가능하다.

(1)의 $\beta$를 잡고 $S = \{te_1 : -(\beta + 1) \le t \le \beta + 1\}$로 두면 $S$는 상자 (7)의 (i)에 의해 비퇴화 닫힌 상자이고, $R = B \frown S$는 상자 (8)에 의해 비퇴화 닫힌 상자이며 $W \subseteq B \frown S_\beta \subseteq R$이다. $F$를 $0$으로 늘인 함수를 $f$라 하면 집합 적분 (1)에 의해 $f|_R$는 리만 적분가능하고 $\int_R f = \int_W F$이다.

$x \in B$를 고정하고, $J_x = \{te_1 : g(x) \le t \le h(x)\}$로 두자. 상자 (7)의 (i)에 의해 $J_x$는 닫힌 상자이고 부피는 $h(x) - g(x)$이며, $-(\beta + 1) < -\beta \le g(x)$이고 $h(x) \le \beta < \beta + 1$이므로 $J_x \subseteq S$이다. 조르당 (4)에 의해 $J_x$는 조르당 가측이고 $\operatorname{vol}(J_x) = h(x) - g(x)$이다. (가)에 의해 $y \in \mathbb{R}^1$에서 $x \frown y \in W$인 것은 정확히 $y \in J_x$일 때이다. $v_x(y) = F(x \frown y)$로 정한 함수 $v_x : J_x \to \mathbb{R}$를 생각하자. 대응 (4)의 (viii)에 의해 $\lVert x \frown y - x \frown y' \rVert = \lVert y - y' \rVert$이므로, $F$의 점 $x \frown y$에서의 연속 (1)의 (c)의 $\delta$가 그대로 $v_x$의 $y$에서의 $\delta$이다. 따라서 $v_x$는 연속이고, $|v_x| \le \gamma$이므로 유계이며, 집합 적분 (5)에 의해 $J_x$ 위에서 리만 적분가능하다. $y \in S$이면 $f(x \frown y)$는 $y \in J_x$일 때 $v_x(y)$이고 아닐 때 $0$이므로, 푸비니 정리의 단면 $u_x : S \to \mathbb{R}$($u_x(y) = f(x \frown y)$)는 $v_x$를 $0$으로 늘인 함수의 $S$로의 제한이다. 집합 적분 (1)에 의해 $u_x$는 리만 적분가능하고 $\int_S u_x = \int_{J_x} v_x$이다.

이 값이 $G(x)$임을 보이자. $g(x) < h(x)$이면 $J_x$는 비퇴화 닫힌 상자이므로 집합 적분 (2)에 의해 $\int_{J_x} v_x$는 상자 위의 적분이고, 저차원 (1)의 (iv)에 의해 $t$에서의 값이 $v_x(te_1) = F(x \frown te_1)$인 함수 $[g(x), h(x)] \to \mathbb{R}$는 리만 적분가능하며 두 적분이 같다. 곧 $\int_{J_x} v_x = G(x)$이다. $g(x) = h(x)$이면 $J_x$는 퇴화 닫힌 상자이므로 부피 0 (1)의 (iv)에 의해 부피가 $0$이고, 집합 적분 (3)에 의해 $\int_{J_x} v_x = 0 = G(x)$이다.

따라서 $B$의 모든 $x$에서 $u_x$는 리만 적분가능하고 $\int_S f(x \frown y)\,dy = G(x)$이다. $f|_R$가 리만 적분가능하므로 푸비니 (3)($n = m$, 상자 $B$와 $S$)에 의해 $G$는 리만 적분가능하고 $\int_B G = \int_{B \frown S} f = \int_W F$이다.

**3의 증명.** $W$ 위에서 값이 $1$인 상수함수 $F$에 (2)를 쓴다. 집합 적분 (4)에 의해 $\int_W F = \operatorname{vol}(W)$이다. (2)의 증명에서 $G(x) = \int_{J_x} v_x$였고, 지금 $v_x$는 값이 $1$인 상수함수이므로 집합 적분 (4)에 의해 $G(x) = \operatorname{vol}(J_x) = h(x) - g(x)$이다. 따라서 $G = h - g$이고, (2)에 의해 $h - g$는 리만 적분가능하며 $\int_B (h - g) = \operatorname{vol}(W)$이다.

**4의 증명.** 반복 (3)의 (i)에 의해 $\tau \circ \tau$는 항등함수이다. 그래서 $x \in \mathbb{R}^N$에 대하여 $x \in S$인 것은 정확히 $\tau(x) \in \tau(S)$일 때이다($\tau(x) = \tau(s)$이고 $s \in S$이면 $\tau$를 다시 적용해 $x = s$). 또 $\tau(\tau(S)) = S$이다.

(i) $S$가 조르당 가측이라 하자. 조르당 가측의 정의에 의해 $S \subseteq R'$이고 $\chi_S|_{R'}$가 리만 적분가능한 비퇴화 닫힌 상자 $R'$이 있다. 반복 (3)의 (ii)에 의해 $T = \tau(R')$은 비퇴화 닫힌 상자이고 $\tau(S) \subseteq T$이다. $k = \chi_{\tau(S)}|_T$는 값이 $0$과 $1$뿐이므로 유계이고, $R'$의 모든 $x$에서 $k(\tau(x)) = \chi_{\tau(S)}(\tau(x)) = \chi_S(x)$이다. 곧 $k \circ \tau = \chi_S|_{R'}$이다. 반복 (3)의 (iv)($T$ 자리에 $R'$)에 의해 $k$는 리만 적분가능하고 $\int_T \chi_{\tau(S)} = \int_{R'} \chi_S$이다. 따라서 $\tau(S)$는 조르당 가측이고 $\operatorname{vol}(\tau(S)) = \operatorname{vol}(S)$이다. 거꾸로 $\tau(S)$가 조르당 가측이면 방금 보인 것을 $\tau(S)$에 쓰면 $\tau(\tau(S)) = S$가 조르당 가측이다.

(ii) $f$가 $\tau(S)$ 위에서 리만 적분가능하다고 하자. 그러면 $\tau(S)$는 조르당 가측이고 (i)에 의해 $S$도 그렇다. (i)의 증명처럼 $S \subseteq R'$인 비퇴화 닫힌 상자 $R'$과 $T = \tau(R')$을 잡는다. $f$를 $0$으로 늘인 함수를 $H$, $f \circ \tau$를 $0$으로 늘인 함수를 $K$라 하자. $x \in S$이면 $\tau(x) \in \tau(S)$이므로 $K(x) = f(\tau(x)) = H(\tau(x))$이고, $x \notin S$이면 $\tau(x) \notin \tau(S)$이므로 $K(x) = 0 = H(\tau(x))$이다. 곧 $K|_{R'} = (H|_T) \circ \tau$이다. 집합 적분 (1)에 의해 $H|_T$는 리만 적분가능하고(따라서 유계이고) 적분이 $\int_{\tau(S)} f$이므로, 반복 (3)의 (iv)에 의해 $K|_{R'}$는 리만 적분가능하고 적분이 같다. 정의에 의해 $f \circ \tau$는 $S$ 위에서 리만 적분가능하고 $\int_S f \circ \tau = \int_{\tau(S)} f$이다.

거꾸로 $f \circ \tau$가 $S$ 위에서 리만 적분가능하다고 하자. $S$는 조르당 가측이므로 (i)에 의해 $\tau(S)$도 그렇다. 집합 적분 (1)에 의해 $S$의 모든 $x$에서 $|f(\tau(x))| \le \gamma$인 실수 $\gamma$가 있고, $\tau(S)$의 모든 점은 어떤 $x \in S$의 $\tau(x)$이므로 $|f| \le \gamma$이다. 따라서 위와 같이 잡은 $H|_T$는 유계이고 $(H|_T) \circ \tau = K|_{R'}$는 리만 적분가능하므로, 반복 (3)의 (iv)에 의해 $H|_T$는 리만 적분가능하고 적분이 같다. 정의에 의해 $f$는 $\tau(S)$ 위에서 리만 적분가능하다.

**5의 증명.** $B = \{se_1 : a \le s \le b\}$는 상자 (7)의 (i)에 의해 $\mathbb{R}^1$의 비퇴화 닫힌 상자이다. $x \in B$에서 $g(x) = g_0(x_1)$, $h(x) = h_0(x_1)$로 정한 $g, h : B \to \mathbb{R}$를 생각하자. 대응 (2)에 의해 $x, x' \in B$이면 $\lVert x - x' \rVert = |x_1 - x'_1|$이므로, $g_0$의 $x_1$에서의 연속([[continuous-function|연속함수]]의 정의)의 $\delta$가 그대로 연속 (1)의 (c)의 $\delta$이다. 따라서 $g$와 $h$는 연속이고 $g \le h$이다. 푸비니 (6)의 (i)에 의해 $se_1 \frown te_1 = \varphi(s, t)$이므로 이 $g$, $h$의 $W$는 $W_0$이다. (1)에 의해 $W_0$은 콤팩트이고 조르당 가측이다. $(h - g)(se_1) = h_0(s) - g_0(s)$이므로 (3)과 저차원 (1)의 (iv)에 의해 $h_0 - g_0$은 리만 적분가능하고 $\operatorname{vol}(W_0) = \int_B (h - g) = \int_a^b (h_0 - g_0)$이다. $F : W_0 \to \mathbb{R}$가 연속이면 $F(se_1 \frown te_1) = F(\varphi(s, t))$이므로 (2)의 $G$는 $G(se_1) = G_0(s)$를 만족하고, (2)와 저차원 (1)의 (iv)에 의해 $G_0$은 리만 적분가능하며 $\int_{W_0} F = \int_B G = \int_a^b G_0$이다.
:::

## 예시와 반례

:::example[두 직선 사이의 사다리꼴]
$[0, 2]$ 위에서 $g_0(s) = 0$, $h_0(s) = 1 + s$로 두면 $W_0 = \{\varphi(s, t) : 0 \le s \le 2,\ 0 \le t \le 1 + s\}$는 평행한 두 변의 길이가 $1$과 $3$이고 높이가 $2$인 사다리꼴입니다. (5)에 의해
$$
\begin{aligned}
\operatorname{vol}(W_0) &= \int_0^2 (1 + s)\,ds \\
&= 2 + 2 = 4
\end{aligned}
$$
이고, 이는 사다리꼴의 넓이 $\tfrac{1}{2}(1 + 3) \cdot 2 = 4$와 같습니다. 둘째 좌표 $F(\varphi(s, t)) = t$를 적분하면 $G_0(s) = \int_0^{1+s} t\,dt = \tfrac{1}{2}(1 + s)^2$이고
$$
\begin{aligned}
\int_{W_0} F &= \int_0^2 \tfrac{1}{2}(1 + s)^2\,ds \\
&= \tfrac{1}{6}(27 - 1) = \tfrac{13}{3}
\end{aligned}
$$
입니다.
:::

:::example[두 그래프가 끝점에서 만나는 영역]
$[0, 1]$ 위에서 $g_0(s) = s^3$, $h_0(s) = s$로 둡시다. $0 \le s \le 1$이면 $s^3 \le s$이고, $s = 0$과 $s = 1$에서만 두 값이 같습니다. 그 두 점에서 단면은 점 하나이고 $G_0(s) = 0$입니다. (5)에 의해 넓이는
$$
\int_0^1 (s - s^3)\,ds = \tfrac{1}{2} - \tfrac{1}{4} = \tfrac{1}{4}
$$
입니다. 끝점의 값 $G_0(0)$, $G_0(1)$을 어떻게 정하든 점 두 개에서만 다르므로 적분은 같지만, (2)는 그 값을 $0$으로 정해 $G_0$이 하나로 정해지게 합니다.
:::

:::counterexample[아래 함수가 위 함수보다 큰 곳이 있으면]
"$g \le h$"를 빼고 $W$를 같은 식으로 정하면 (3)이 깨질 수 있습니다. $[0, 1]$ 위에서 $g_0(s) = 2s$, $h_0(s) = 1$로 두면 $s > \tfrac{1}{2}$에서 $g_0(s) > h_0(s)$이고 그런 $s$ 위에는 $W_0$의 점이 없습니다. 실제 집합은 $\{\varphi(s, t) : 0 \le s \le \tfrac{1}{2},\ 2s \le t \le 1\}$이고, (5)를 $[0, \tfrac{1}{2}]$에 쓰면 넓이는 $\int_0^{1/2} (1 - 2s)\,ds = \tfrac{1}{2} - \tfrac{1}{4} = \tfrac{1}{4}$입니다. 그러나 $\int_0^1 (h_0 - g_0) = \int_0^1 (1 - 2s)\,ds = 0$입니다.
:::

:::counterexample[유리수에서만 1 인 위 함수]
연속을 빼면 조르당 가측이 아닐 수 있습니다. $[0, 1]$ 위에서 $g_0 = 0$으로 두고, $s$가 유리수이면 $h_0(s) = 1$, 무리수이면 $h_0(s) = 0$으로 둡시다. 그러면 $W_0$은 유리수 $s$ 위의 선분 $\{\varphi(s, t) : 0 \le t \le 1\}$들과 무리수 $s$ 위의 점 $\varphi(s, 0)$들의 합집합입니다. $0 < s < 1$, $0 < t < 1$인 점 $\varphi(s, t)$의 모든 근방은 첫째 좌표가 유리수인 $W_0$의 점과 첫째 좌표가 무리수이고 둘째 좌표가 양수인 $W_0$ 밖의 점을 함께 품으므로([[dense-subsets-of-the-reals|실수의 조밀한 부분집합]]의 (2)) 그 점은 $\partial W_0$에 듭니다. 그래서 $\partial W_0$은 $\varphi(\tfrac{1}{4}, \tfrac{1}{4})$과 $\varphi(\tfrac{3}{4}, \tfrac{3}{4})$이 정하는 비퇴화 상자를 품고, [[set-of-content-zero|부피가 0 인 집합]]의 (5)에 의해 부피가 $0$이 아닙니다. [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (5)에 의해 $W_0$은 조르당 가측이 아닙니다.
:::

## 확인 질문

:::check[(1)–(3)에서 $B$의 모든 점 $x$에서 $g(x) = h(x)$이면 $W$의 부피는 얼마인가?]
$0$입니다. (3)에 의해 $\operatorname{vol}(W) = \int_B (h - g) = \int_B 0 = 0$입니다. 이때 $W$는 $g$의 그래프이므로, 4단원의 "연속함수의 그래프는 부피가 $0$"과도 맞습니다.
:::

:::check[$\mathbb{R}^2$의 집합 $\{\varphi(s, t) : 0 \le t \le 1,\ 0 \le s \le t^2\}$의 넓이는 얼마인가?]
$\tfrac{1}{3}$입니다. 두 좌표를 맞바꾸는 $\tau = \tau_{1,2}$로 이 집합을 보내면 $\{\varphi(t, s) : 0 \le t \le 1,\ 0 \le s \le t^2\}$, 곧 $[0, 1]$ 위의 $0$과 $t^2$ 사이의 영역이 됩니다. (5)에 의해 그 넓이는 $\int_0^1 t^2\,dt = \tfrac{1}{3}$이고, $\tau(\tau(A)) = A$이므로 (4)의 (i)에 의해 처음 집합의 넓이도 $\tfrac{1}{3}$입니다.
:::
