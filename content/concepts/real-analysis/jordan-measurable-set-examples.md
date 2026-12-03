---
title: 조르당 가측 집합의 예
title_en: Examples of Jordan Measurable Sets
aliases: [삼각형의 넓이, 원판의 넓이의 어림, 지수함수 아래의 넓이, 조르당 가측이 아닌 집합, 유리수 좌표의 점의 집합, examples of Jordan measurable sets]
kind: proposition
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "두 그래프 사이의 영역으로 평면의 삼각형(넓이 1/2), 닫힌 단위 원판(넓이는 2 이상 4 이하), 지수함수 아래의 영역(넓이 exp(1) − 1)과 ℝ³ 에서 x₁x₂ 의 그래프 아래의 영역(부피 1/4)이 조르당 가측임을 보이고 부피를 구한다. 단위 정사각형의 두 좌표가 모두 유리수인 점 전체는 유계이지만 조르당 가측이 아니다."
requires: [set, subset, function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, rational-and-irrational-numbers, rationals-are-dense, dense-subsets-of-the-reals, square-root-exists, continuous-function, continuity-of-sum-and-product, composition-of-continuous-functions, power-function-is-continuous, exponential-function, riemann-integral, oriented-integral, linearity-of-the-integral, antiderivative-and-integral-of-power, integrals-with-logarithm-and-exponential, real-function-space, rn-identifications-and-concatenation, euclidean-metric-on-rn, standard-inner-product, norm-in-inner-product-space, open-ball, compact-metric-closed-and-bounded, continuity-of-maps-into-rn, closed-box-in-rn, partition-of-a-box, darboux-sums-on-a-box, riemann-integral-on-a-box, darboux-sums-and-mesh-on-a-box, iterated-integrals-on-a-box, set-of-content-zero, indicator-function, jordan-measurable-set, jordan-measurable-set-operations, integral-over-a-jordan-measurable-set, region-between-two-graphs]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.1.6 소절 Exercises, Exercise 10.1.11 (p.102); 10.3.2 소절 Examples and basic properties, Example 10.3.3 (p.110); 10.5.2 소절 Integration over Jordan measurable sets, Proposition 10.5.8 (p.126); 10.5.4 소절, Exercise 10.5.2 (p.127); 10.6절 Green's theorem, 10.6.1 소절, Exercise 10.6.1, Exercise 10.6.5 (p.133)"
    checked: original
    note: "Lebl 의 Proposition 10.5.8 은 [a, b] 위의 연속함수 f, g 가 (a, b) 에서 f < g 이면 그 사이의 열린 영역 U 가 조르당 가측이고 연속함수의 U 위의 적분이 반복 적분이라고 진술하며, 이 항목의 (1)–(4)는 모두 그 꼴(이 사이트의 '두 그래프 사이의 영역')로 계산한다. Exercise 10.5.2 는 유계인 볼록집합이 조르당 가측임을 보이라고 하고, (1)의 삼각형과 (2)의 원판은 볼록집합이다. Exercise 10.6.1 은 원판 B(p, r) 가 type III 영역(두 그래프 사이로도, 좌표를 바꾼 두 그래프 사이로도 쓰이는 영역)임을 보이라고 하고, (2)는 닫힌 원판을 √(1 − s²) 과 −√(1 − s²) 사이의 영역으로 쓰는 같은 발상이다. 출처의 그 연습문제는 sin, cos 를 써도 된다고 덧붙인다. Exercise 10.6.5 는 그린 정리로 세 꼭짓점이 주어진 삼각형의 넓이를 구하라고 한다. 이 항목의 (1)은 꼭짓점이 (0, 0), (1, 0), (1, 1) 인 삼각형의 넓이를 두 그래프 사이의 영역으로 구한다. Exercise 10.1.11 (b)는 [0, 1]² 위에서 x ∈ ℚ 또는 y ∈ ℚ 이면 1, 아니면 0 인 함수가 리만 적분가능하지 않음을 보이라고 하고, (5)는 두 좌표가 모두 유리수인 점에서 1 인 지시함수로 같은 발상을 쓴다. Example 10.3.3 은 좌표가 모두 유리수인 점 전체 ℚⁿ 이 측도가 0 인 집합(가산 개의 직사각형으로 덮는 뜻)임을 보인다. 이 강의는 그 뜻의 측도 0 을 다루지 않는다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, 7.1절 연습문제 6, trench_real_analysis.tex:32821–32833, 연습문제 13, trench_real_analysis.tex:32860–32861; 7.2 Iterated Integrals and Multiple Integrals, Example 7.2.6, trench_real_analysis.tex:33665–33715, Example 7.2.8, trench_real_analysis.tex:33777–33799; 7.2절 연습문제 13, trench_real_analysis.tex:34236–34238; 7.2절 연습문제 14, trench_real_analysis.tex:34240–34255, 연습문제 18, 19, trench_real_analysis.tex:34285–34313; 7.3 Change of Variables in Multiple Integrals, 'Jordan Measurable Sets', Theorem 7.3.1 과 그 증명, trench_real_analysis.tex:34417–34500"
    checked: original
    note: "Trench 의 Example 7.2.8 은 y = x² + 1 과 y = 9 − x² 사이의 넓이를 ∫ (h − g) 로 구하고, 이 항목의 (1)–(3)은 같은 계산을 한다. Example 7.2.6 은 x = y² 과 x = y 로 둘러싸인 영역을 y 의 함수 사이의 꼴과 x 의 함수 사이의 꼴로 모두 써서 두 반복 적분이 같은 값 1/24 를 준다고 보이고, 연습문제 13 은 y = x² 과 y = 2x 로 둘러싸인 영역 위의 적분을 두 순서로 계산하라고 한다. 예시 '삼각형을 다른 방향으로 자르기'는 같은 발상이다. 7.2절 연습문제 14 는 주어진 곡선으로 둘러싸인 넓이를 구하라고 하며, (d)의 y = e^{2x}, y = −2x, x = 3 은 지수함수의 그래프를 한쪽 경계로 하는 영역이라 (3)과 같은 발상이다. 연습문제 18 은 그래프 아래의 부피를 구하라고 하고((b)는 삼각형 위의 x² + y² 아래), 연습문제 19 (c)는 상자 위의 x₁x₂⋯xₙ 의 적분을 구하라고 한다. (4)의 부피 1/4 은 19 (c)의 n = 2, [0, 1]² 인 경우의 값이다. 7.1절 연습문제 6 은 두 좌표가 유리수인지 무리수인지에 따라 값이 0, 1, 2, 3 인 함수의 상적분과 하적분을 구하라고 하고, (5)의 증명은 모든 작은 상자가 두 좌표가 유리수인 점과 첫째 좌표가 무리수인 점을 함께 갖는다는 같은 발상을 쓴다. 연습문제 13 은 부피가 0 이 아닌 ℝ² 의 가산집합의 예를 들라고 하고, (5)의 E 는 부피가 0 인 집합이 아니다. 이 항목은 E 가 가산집합임을 진술하지 않는다. Theorem 7.3.1 의 증명 후반은 경계가 부피 0 이 아니면 모든 분할에서 ψ_S 의 상합과 하합의 차가 어떤 ε_0 이상이어서 ψ_S 가 적분가능하지 않다고 보이고, (5)의 증명은 그 차가 모든 분할에서 1 이라는 것으로 같은 결론을 낸다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Lebl Prop 10.5.8 의 f < g 원문 대조, 원판 부피 2 ≤ vol ≤ 4 경계 확인). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 전단사 $\varphi : \mathbb{R} \times \mathbb{R} \to \mathbb{R}^2$, $te_1 \in \mathbb{R}^1$, 이어 붙인 벡터 $x \frown y$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 것이고, 닫힌 상자와 부피는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이다. 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이고, 조르당 가측 집합 위의 적분 $\int_S f$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이며, 두 그래프 사이의 영역은 [[region-between-two-graphs|두 그래프 사이의 영역]]의 것이다. 제곱근 $\sqrt{a}$는 [[square-root-exists|제곱근의 존재]]의 것이고, $\exp$는 [[exponential-function|지수함수]]의 것이며, $\mathbb{Q}$는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이다. 부분집합에는 유클리드 거리 $d(x, y) = \lVert x - y \rVert$([[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]])의 부분공간 거리를 준다. 기호 $S_1, \dots, S_4$, $E$는 이 항목 안의 이름이다.

1. (삼각형) $S_1 = \{\varphi(s, t) : 0 \le s \le 1,\ 0 \le t \le s\}$는 $\mathbb{R}^2$의 콤팩트 부분집합이고 조르당 가측이며 $\operatorname{vol}(S_1) = \tfrac{1}{2}$이다. $x$에서의 값이 $x_2$인 함수 $F : S_1 \to \mathbb{R}$는 $S_1$ 위에서 리만 적분가능하고 $\int_{S_1} F = \tfrac{1}{6}$이다.
2. (닫힌 원판) $S_2 = \{x \in \mathbb{R}^2 : x_1^2 + x_2^2 \le 1\}$은 닫힌 공 $C(0_{\mathbb{R}^2}, 1)$과 같고, $\mathbb{R}^2$의 콤팩트 부분집합이며 조르당 가측이다. $x$에서의 값이 $\sqrt{1 - x^2}$인 함수 $[-1, 1] \to \mathbb{R}$는 연속이고
   $$
   \operatorname{vol}(S_2) = \int_{-1}^{1} 2\sqrt{1 - s^2}\,ds
   $$
   이며
   $$
   2 \le \operatorname{vol}(S_2) \le 4
   $$
   이다.
3. (지수함수 아래) $S_3 = \{\varphi(s, t) : 0 \le s \le 1,\ 0 \le t \le \exp(s)\}$는 $\mathbb{R}^2$의 콤팩트 부분집합이고 조르당 가측이며 $\operatorname{vol}(S_3) = \exp(1) - 1$이다.
4. ($\mathbb{R}^3$의 그래프 아래) $B$를 $(0, 0)$과 $(1, 1)$이 정하는 $\mathbb{R}^2$의 닫힌 상자라 하고
   $$
   \begin{aligned}
   S_4 = \{&x \frown te_1 : x \in B,\ t \in \mathbb{R}, \\
   &0 \le t \le x_1 x_2\}
   \end{aligned}
   $$
   로 두자. $x$에서의 값이 $x_1 x_2$인 함수 $B \to \mathbb{R}$는 리만 적분가능하고 그 적분은 $\tfrac{1}{4}$이다. $S_4$는 $\mathbb{R}^3$의 콤팩트 부분집합이고 조르당 가측이며 $\operatorname{vol}(S_4) = \tfrac{1}{4}$이다.
5. (조르당 가측이 아닌 유계 집합) $E = \{x \in \mathbb{R}^2 : 0 \le x_1 \le 1,\ 0 \le x_2 \le 1,\ x_1 \in \mathbb{Q},\ x_2 \in \mathbb{Q}\}$는 유계이지만 조르당 가측이 아니다. 따라서 $E$는 부피가 $0$인 집합이 아니다.
:::

:::english
$\mathbb{R}^2$, $\mathbb{R}^3$, the bijection $\varphi : \mathbb{R} \times \mathbb{R} \to \mathbb{R}^2$, $te_1 \in \mathbb{R}^1$ and the concatenation $x \frown y$ are as in the entry on identifications and concatenation, and closed boxes and their volume are as in the entry on closed boxes. Jordan measurability and the volume $\operatorname{vol}$ are as in the entry on Jordan measurable sets, the integral $\int_S f$ over a Jordan measurable set is as in the corresponding entry, and regions between two graphs are as in the corresponding entry. The square root $\sqrt{a}$ is as in the entry on the existence of square roots, $\exp$ is as in the entry on the exponential function, and $\mathbb{Q}$ is as in the entry on rational and irrational numbers. Subsets carry the subspace metric of the Euclidean metric $d(x, y) = \lVert x - y \rVert$. The symbols $S_1, \dots, S_4$, $E$ are names local to this entry.

1. (A triangle) $S_1 = \{\varphi(s, t) : 0 \le s \le 1,\ 0 \le t \le s\}$ is a compact subset of $\mathbb{R}^2$, is Jordan measurable, and $\operatorname{vol}(S_1) = \tfrac{1}{2}$. The function $F : S_1 \to \mathbb{R}$ with value $x_2$ at $x$ is Riemann integrable on $S_1$ and $\int_{S_1} F = \tfrac{1}{6}$.
2. (The closed disc) $S_2 = \{x \in \mathbb{R}^2 : x_1^2 + x_2^2 \le 1\}$ equals the closed ball $C(0_{\mathbb{R}^2}, 1)$, is a compact subset of $\mathbb{R}^2$ and is Jordan measurable. The function $[-1, 1] \to \mathbb{R}$ with value $\sqrt{1 - x^2}$ at $x$ is continuous,
   $$
   \operatorname{vol}(S_2) = \int_{-1}^{1} 2\sqrt{1 - s^2}\,ds,
   $$
   and
   $$
   2 \le \operatorname{vol}(S_2) \le 4.
   $$
3. (Under the exponential function) $S_3 = \{\varphi(s, t) : 0 \le s \le 1,\ 0 \le t \le \exp(s)\}$ is a compact subset of $\mathbb{R}^2$, is Jordan measurable, and $\operatorname{vol}(S_3) = \exp(1) - 1$.
4. (Under a graph in $\mathbb{R}^3$) Let $B$ be the closed box in $\mathbb{R}^2$ determined by $(0, 0)$ and $(1, 1)$, and put
   $$
   \begin{aligned}
   S_4 = \{&x \frown te_1 : x \in B,\ t \in \mathbb{R}, \\
   &0 \le t \le x_1 x_2\}.
   \end{aligned}
   $$
   The function $B \to \mathbb{R}$ with value $x_1 x_2$ at $x$ is Riemann integrable and its integral is $\tfrac{1}{4}$. $S_4$ is a compact subset of $\mathbb{R}^3$, is Jordan measurable, and $\operatorname{vol}(S_4) = \tfrac{1}{4}$.
5. (A bounded set that is not Jordan measurable) $E = \{x \in \mathbb{R}^2 : 0 \le x_1 \le 1,\ 0 \le x_2 \le 1,\ x_1 \in \mathbb{Q},\ x_2 \in \mathbb{Q}\}$ is bounded but not Jordan measurable. Hence $E$ is not a set of content zero.
:::

## 직관

(1)–(4)는 모두 "아래 그래프와 위 그래프 사이"로 집합을 쓰고, 그 사이의 길이를 적분해 넓이나 부피를 얻는 계산입니다. 원판은 위쪽 반원 $t = \sqrt{1 - s^2}$과 아래쪽 반원 $t = -\sqrt{1 - s^2}$ 사이의 영역입니다. 이 항목은 그 적분의 값을 구하지 않고, 원판 안에 든 정사각형과 원판을 품는 정사각형으로 부피를 2와 4 사이에 끼웁니다.

(5)는 "유계이기만 하면 넓이가 있다"는 생각이 틀렸음을 보여 줍니다. 정사각형을 아무리 잘게 나누어도 작은 상자마다 $E$의 점과 $E$ 밖의 점이 함께 있어서, 안쪽 상자는 하나도 없고 바깥쪽 상자는 전부입니다. 그래서 안쪽 부피는 늘 $0$, 바깥쪽 부피는 늘 $1$이고 둘이 가까워지지 않습니다.

## 증명

:::idea
(1)–(4)는 [[region-between-two-graphs|두 그래프 사이의 영역]]에 아래 함수와 위 함수를 넣고, 나오는 1차원 적분을 원시함수로 계산합니다. (2)의 부등식은 단조성입니다. (5)는 정사각형의 모든 분할에서 지시함수의 상합과 하합의 차가 $1$이라는 것입니다.
:::

:::hint
(2)에서 $x_1^2 \le \tfrac{1}{2}$이고 $x_2^2 \le \tfrac{1}{2}$이면 $x \in S_2$입니다. $\tfrac{1}{2} = \sqrt{\tfrac{1}{2}}\sqrt{\tfrac{1}{2}}$를 쓰세요.
:::

:::proof
"영역 ($n$)"은 [[region-between-two-graphs]], "조르당 ($n$)"은 [[jordan-measurable-set]], "집합 적분 ($n$)"은 [[integral-over-a-jordan-measurable-set]], "상자 ($n$)"은 [[closed-box-in-rn]], "대응 ($n$)"은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응]], "제곱근 ($n$)"은 [[square-root-exists]], "거듭제곱 적분 ($n$)"은 [[antiderivative-and-integral-of-power]], "선형 ($n$)"은 [[linearity-of-the-integral]], "좌표 연속 ($n$)"은 [[continuity-of-maps-into-rn]]의 번호이다. 대응 (3)에 의해 $\varphi(s, t)$는 $s e_1 + t e_2$이므로 $\varphi(s, t)_1 = s$, $\varphi(s, t)_2 = t$이고, $\mathbb{R}^2$의 모든 $x$는 $x = \varphi(x_1, x_2)$이다. $a < b$이면 $\int_a^b$의 방향 있는 적분은 [[riemann-integral]]의 적분이다([[oriented-integral]]의 정의).

**1의 증명.** 영역 (5)를 $a = 0$, $b = 1$, 값이 $0$인 상수함수 $g_0$과 항등함수 $h_0$에 쓴다. 둘은 [[continuous-function|연속함수]]의 (4)에 의해 연속이고 $[0, 1]$에서 $0 \le s$이므로 $g_0 \le h_0$이며, $W_0 = S_1$이다. 따라서 $S_1$은 콤팩트이고 조르당 가측이며, 거듭제곱 적분 (3)의 $n = 1$에 의해 $\operatorname{vol}(S_1) = \int_0^1 s\,ds = \tfrac{1}{2}$이다. $F$는 좌표 연속 (4)의 (i)에 의해 둘째 좌표 함수가 연속이므로 좌표 연속 (5)에 의해 연속이다. $0 < s \le 1$이면 $G_0(s) = \int_0^s F(\varphi(s, t))\,dt = \int_0^s t\,dt = \tfrac{1}{2}s^2$이고(거듭제곱 적분 (3)), $G_0(0) = 0 = \tfrac{1}{2} \cdot 0^2$이다. 영역 (5)에 의해 $F$는 적분가능하고, 선형 (4)와 거듭제곱 적분 (3)의 $n = 2$에 의해 $\int_{S_1} F = \int_0^1 \tfrac{1}{2}s^2\,ds = \tfrac{1}{2} \cdot \tfrac{1}{3} = \tfrac{1}{6}$이다.

**2의 증명.** $x \in \mathbb{R}^2$이면 [[norm-in-inner-product-space|노름]]과 [[standard-inner-product|표준내적]]의 정의에 의해 $\lVert x \rVert = \sqrt{x_1^2 + x_2^2}$이고, 제곱근 (1)에서 $\sqrt{1} = 1$이므로 제곱근 (2)에 의해 $\lVert x \rVert \le 1$인 것은 정확히 $x_1^2 + x_2^2 \le 1$일 때이다. $d(0_{\mathbb{R}^2}, x) = \lVert x \rVert$이므로 [[open-ball|열린 공]]의 닫힌 공의 정의에 의해 $S_2 = C(0_{\mathbb{R}^2}, 1)$이다.

$s \in [-1, 1]$이면 $|s| \le 1$이므로 $s^2 = |s||s| \le 1$이고 $0 \le 1 - s^2$이다. $s$에서의 값이 $1 - s^2$인 함수 $[-1, 1] \to \mathbb{R}$는 [[power-function-is-continuous|거듭제곱 함수와 제곱근 함수의 연속]]의 (1), [[continuous-function|연속함수]]의 (4), (5)와 [[continuity-of-sum-and-product|합과 곱의 연속]]의 (3)에 의해 연속이고, 그 값이 $\{u : 0 \le u\}$에 들므로 거듭제곱 함수와 제곱근 함수의 연속의 (2)와 [[composition-of-continuous-functions|연속함수의 합성]]의 (3), (2)에 의해 $h_0(s) = \sqrt{1 - s^2}$으로 정한 $h_0 : [-1, 1] \to \mathbb{R}$는 연속이다. 합과 곱의 연속의 (3)에 의해 $g_0 = (-1)h_0$도 연속이고 $0 \le h_0$이므로 $g_0 \le h_0$이다.

$W_0 = S_2$임을 보이자. $\varphi(s, t) \in W_0$이면 $|t| \le h_0(s)$([[absolute-value|절댓값]]의 (7))이고 양쪽이 $0$ 이상이므로 $t^2 \le h_0(s)h_0(s) = 1 - s^2$, 곧 $s^2 + t^2 \le 1$이다. 거꾸로 $x \in S_2$이면 $x_1^2 \le 1 - x_2^2 \le 1$이므로 $|x_1| \le 1$이고(제곱근 (2)에서 $\sqrt{x_1^2} = |x_1|$), $x_2^2 \le 1 - x_1^2$이므로 제곱근 (2)에 의해 $|x_2| = \sqrt{x_2^2} \le \sqrt{1 - x_1^2} = h_0(x_1)$이다. 절댓값 (7)에 의해 $g_0(x_1) \le x_2 \le h_0(x_1)$이고 $x = \varphi(x_1, x_2) \in W_0$이다. 영역 (5)에 의해 $S_2$는 콤팩트이고 조르당 가측이며 $\operatorname{vol}(S_2) = \int_{-1}^{1} (h_0 - g_0) = \int_{-1}^{1} 2\sqrt{1 - s^2}\,ds$이다.

$c = \sqrt{\tfrac{1}{2}}$로 두면 $0 < c$이고 $cc = \tfrac{1}{2}$이다(제곱근 (1)). $Q$를 $(-c, -c)$와 $(c, c)$가 정하는 닫힌 상자, $Q'$을 $(-1, -1)$과 $(1, 1)$이 정하는 닫힌 상자라 하자. $x \in Q$이면 $|x_k| \le c$이므로 $x_k^2 \le cc = \tfrac{1}{2}$이고 $x_1^2 + x_2^2 \le 1$이다. $x \in S_2$이면 위에서 본 것처럼 $|x_1| \le 1$이고 같은 방법으로 $|x_2| \le 1$이므로 $x \in Q'$이다. 곧 $Q \subseteq S_2 \subseteq Q'$이다. 조르당 (4)와 상자 (7)의 (ii)에 의해 $Q$, $Q'$은 조르당 가측이고 $\operatorname{vol}(Q) = (2c)(2c) = 4cc = 2$, $\operatorname{vol}(Q') = 2 \cdot 2 = 4$이다. 조르당 (6)에 의해 $2 \le \operatorname{vol}(S_2) \le 4$이다.

**3의 증명.** 영역 (5)를 $a = 0$, $b = 1$, 값이 $0$인 상수함수 $g_0$과 $h_0 = \exp|_{[0, 1]}$에 쓴다. [[exponential-function|지수함수]]의 (2)와 [[continuous-function|연속함수]]의 (5)에 의해 $h_0$은 연속이고, 같은 항목의 (1)에 의해 $0 < \exp(s)$이므로 $g_0 \le h_0$이며, $W_0 = S_3$이다. 따라서 $S_3$은 콤팩트이고 조르당 가측이며, [[integrals-with-logarithm-and-exponential|로그와 지수함수가 나오는 적분]]의 (2)와 지수함수의 (1)의 $\exp(0) = 1$에 의해 $\operatorname{vol}(S_3) = \int_0^1 \exp(s)\,ds = \exp(1) - \exp(0) = \exp(1) - 1$이다.

**4의 증명.** 상자 (7)의 (ii)에 의해 $B = \{\varphi(s, t) : 0 \le s \le 1,\ 0 \le t \le 1\}$이고, 이것은 영역 (5)에서 $a = 0$, $b = 1$, 값이 $0$과 $1$인 상수함수 $g_0$, $h_0$으로 만든 $W_0$이다. $F(x) = x_1 x_2$로 정한 $F : B \to \mathbb{R}$는 좌표 연속 (4)의 (i), (2), (5)에 의해 연속이다. $0 \le s \le 1$이면 $g_0(s) < h_0(s)$이고, 선형 (6)과 거듭제곱 적분 (3)에 의해 $G_0(s) = \int_0^1 st\,dt = s \cdot \tfrac{1}{2}$이다. 영역 (5)에 의해 $F$는 $B$ 위에서 리만 적분가능하고 $\int_B F = \int_0^1 \tfrac{1}{2}s\,ds = \tfrac{1}{4}$이다. $B$는 비퇴화 닫힌 상자이므로 집합 적분 (2)에 의해 이것은 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 뜻으로도 적분가능하고 적분이 $\tfrac{1}{4}$이다.

이제 영역 (1)–(3)을 $m = 2$, 상자 $B$, 값이 $0$인 상수함수 $g$와 $h = F$에 쓴다. $B$의 모든 $x$에서 $0 \le x_1$, $0 \le x_2$이므로 $g \le h$이고, 그때의 $W$는 $S_4$이다. 따라서 $S_4$는 콤팩트이고 조르당 가측이며 $\operatorname{vol}(S_4) = \int_B (h - g) = \int_B F = \tfrac{1}{4}$이다.

**5의 증명.** $R$를 $(0, 0)$과 $(1, 1)$이 정하는 닫힌 상자라 하면 $E \subseteq R$이고, 상자 (3)에 의해 $R$는 콤팩트이므로 [[compact-metric-closed-and-bounded|거리공간의 유계]]의 (3)과 (1)의 (i)에 의해 $E$는 유계이다. $E$가 조르당 가측이라 하자. 조르당 (1)의 (i)에 의해 $\chi_E|_R$는 $R$에서 리만 적분가능하므로, [[darboux-sums-and-mesh-on-a-box|상자의 분할의 메시]]의 (9)를 $\varepsilon = 1$에 쓰면 양수 $\delta$가 있어 $\operatorname{mesh} \mathbf{P} < \delta$인 $R$의 모든 분할 $\mathbf{P}$에서 $U(\mathbf{P}, \chi_E|_R) - L(\mathbf{P}, \chi_E|_R) < 1$이고, 같은 항목의 (5)의 (ii)에 의해 그런 분할 $\mathbf{P}$가 있다.

그 $\mathbf{P}$의 작은 상자 $R_\alpha$를 하나 잡자. [[partition-of-a-box|상자의 분할]]의 (2)에 의해 $R_\alpha$는 비퇴화이므로, $R_\alpha$를 정하는 두 점 $c$, $d$는 $c_1 < d_1$, $c_2 < d_2$를 만족한다. [[rationals-are-dense|유리수의 조밀성]]의 (2)에 의해 $c_k < r_k < d_k$인 유리수 $r_1$, $r_2$가 있고, [[dense-subsets-of-the-reals|실수의 조밀한 부분집합]]의 (2), (1)에 의해 $c_1 < q < d_1$인 무리수 $q$가 있다. $\varphi(r_1, r_2)$와 $\varphi(q, r_2)$는 $R_\alpha$에 들고, $R_\alpha \subseteq R$이므로 앞의 점은 $E$에 들며 뒤의 점은 첫째 좌표가 유리수가 아니므로 $E$에 들지 않는다. 곧 $R_\alpha \cap E \ne \emptyset$이고 $R_\alpha \not\subseteq E$이다. 이것이 모든 $\alpha \in \Lambda(\mathbf{P})$에서 성립하므로, 조르당 (2)와 상자의 분할의 (4), 상자 (7)의 (ii)에 의해
$$
\begin{aligned}
&U(\mathbf{P}, \chi_E|_R) - L(\mathbf{P}, \chi_E|_R) \\
&\quad = \sum_{\alpha \in \Lambda(\mathbf{P})} \operatorname{vol}(R_\alpha) = \operatorname{vol}(R) = 1
\end{aligned}
$$
이다. 이것은 $1$보다 작다는 것과 어긋나므로 $E$는 조르당 가측이 아니다. 조르당 (3)에 의해 부피가 $0$인 집합은 조르당 가측이므로 $E$는 부피가 $0$인 집합이 아니다.
:::

## 예시와 반례

:::example[삼각형을 다른 방향으로 자르기]
(1)의 삼각형 $S_1$을 세로가 아니라 가로로 잘라 봅시다. [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 $\tau = \tau_{1,2}$는 $\varphi(s, t)$를 $\varphi(t, s)$로 보내므로
$$
\begin{aligned}
\tau(S_1) = \{&\varphi(u, v) : 0 \le u \le 1, \\
&u \le v \le 1\}
\end{aligned}
$$
입니다. 이것은 [[region-between-two-graphs|두 그래프 사이의 영역]]의 (5)에서 $g_0(u) = u$, $h_0(u) = 1$로 만든 영역이므로 넓이는 $\int_0^1 (1 - u)\,du = 1 - \tfrac{1}{2} = \tfrac{1}{2}$입니다. 같은 항목의 (4)의 (i)에 의해 $\operatorname{vol}(\tau(S_1)) = \operatorname{vol}(S_1)$이어야 하고, 실제로 (1)의 값 $\tfrac{1}{2}$과 같습니다.
:::

:::counterexample[정사각형에서 유리수 좌표의 점을 뺀 집합]
(5)의 $R$와 $E$에 대하여 $R - E$도 조르당 가측이 아닙니다. $R - E$가 조르당 가측이라면, $R$가 조르당 가측이므로 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (2)에 의해 $R - (R - E) = E$도 조르당 가측이 되어 (5)와 어긋납니다. 정사각형에서 유리수 좌표의 점을 빼면 "거의 다" 남는 것처럼 보이지만, 남은 집합은 부피를 갖지 않습니다.
:::

## 확인 질문

:::check[(3)에서 위 함수를 $\exp$ 대신 값이 $\exp(1)$인 상수함수로 바꾸면 그 영역에서 $S_3$을 뺀 집합의 부피는 얼마인가?]
값이 $\exp(1)$인 상수함수로 만든 영역은 $(0, 0)$과 $(1, \exp(1))$이 정하는 닫힌 상자이고 부피는 $\exp(1)$입니다. $S_3$은 그 부분집합이므로 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (3)에 의해 차의 부피는 $\exp(1) - (\exp(1) - 1) = 1$입니다.
:::

:::check[(4)의 $S_4$에서 $B$의 점 $x$ 위의 단면 $\{t : x \frown te_1 \in S_4\}$의 길이가 가장 큰 $x$는 어디인가?]
단면은 $0 \le t \le x_1 x_2$인 $t$ 전체이므로 길이는 $x_1 x_2$이고, $B$에서 이 값이 가장 큰 점은 $x = (1, 1)$, 그 길이는 $1$입니다. 부피 $\tfrac{1}{4}$은 단면의 길이를 $B$ 위에서 적분한 것이므로 가장 긴 단면의 길이 $1$과 $B$의 넓이 $1$의 곱보다 작습니다.
:::
