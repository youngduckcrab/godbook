---
title: 상자 위의 푸비니 정리의 예
title_en: Examples for Fubini's Theorem on a Box
aliases: [세 변수의 반복 적분, ℝ³ 의 반복 적분의 예, examples of iterated integrals in R^n]
kind: proposition
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "ℝ³ 의 상자 위에서 x₁x₂² + x₃ 의 적분을 마지막 좌표부터 하나씩 적분해 11 을 얻고, 첫째 좌표가 1/2 이고 셋째 좌표가 유리수인 점에서만 1 인 함수가 적분가능하고 적분이 0 이지만 어떤 단면이 적분가능하지 않아 그 순서의 반복 적분이 정의되지 않는다는 것, 그때 단면의 상적분으로 만든 함수가 부피가 0 인 집합 위에서만 0 이 아니라는 것을 보인다."
requires: [set, subset, function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, rational-and-irrational-numbers, real-function-space, continuity-of-maps-into-rn, rn-identifications-and-concatenation, closed-box-in-rn, riemann-integral-on-a-box, riemann-integral-on-a-box-in-low-dimensions, riemann-integral, linearity-of-the-integral, antiderivative-and-integral-of-power, dirichlet-function, set-of-content-zero, continuous-except-on-content-zero-is-integrable, fubini-theorem-on-a-box, iterated-integrals-on-a-box]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.2절 Iterated integrals and the Fubini theorem, Example 10.2.1 (p.103–104); 10.2.1 소절, Exercise 10.2.5, Exercise 10.2.7, Exercise 10.2.8, Exercise 10.2.9 (p.107)"
    checked: original
    note: "출처 Example 10.2.1 은 [0, 1]² 위에서 x = 1/2 이고 y 가 유리수인 점에서만 1 인 함수가 적분가능하고 적분이 0 이지만 x = 1/2 의 단면이 적분가능하지 않아 dy 를 먼저 하는 반복 적분이 정의되지 않는다는 것을 보인다. 이 항목의 (2)는 같은 발상을 ℝ³ 의 상자에서 한 것이고, 반례 '다른 순서의 반복 적분'은 출처가 같은 예에서 dx 를 먼저 하는 반복 적분이 0 이라고 보이는 것과 같은 발상이다. 적분가능성은 출처처럼 분할을 직접 만들지 않고 '부피가 0 인 집합 밖에서 연속인 함수의 적분가능성' 항목의 (2)로 얻는다. Exercise 10.2.5 는 g(x)h(y) 꼴, Exercise 10.2.7 은 x 만의 함수의 적분을 묻는다. (1)의 피적분함수의 두 항은 각각 그런 꼴의 함수와 같은 발상으로 계산된다. Exercise 10.2.9(p.107)는 적분가능한 함수에서 한 순서의 반복 적분은 있고 다른 순서는 없으며 단면의 하적분과 상적분이 다를 수 있다는 것을 묻고, (2)와 반례 '다른 순서의 반복 적분'과 같은 발상이다. Exercise 10.2.8(p.107)도 한 순서의 반복 적분만 있는 함수를 묻는다(그 함수는 적분가능하지 않다)."
  - ref: trench-real-analysis
    loc: "7.2 Iterated Integrals and Multiple Integrals, Example 7.2.4 와 Example 7.2.5, trench_real_analysis.tex:33492–33582; 7.2절 연습문제 7, trench_real_analysis.tex:34123–34140"
    checked: original
    note: "Trench 의 Example 7.2.4 는 [0, 1] × [1, 2] × [0, 1] 위의 x + y + z 를 한 좌표씩 적분해 5/2 를 얻고, Example 7.2.5 는 세 변수의 여섯 순서를 적는다. 이 항목의 (1)과 예시 '첫째 좌표부터 적분하기'는 세 변수의 다항식을 한 좌표씩 적분하고 순서를 바꾸는 같은 발상이다. 7.2절 연습문제 7 의 (b)(tex:34137–34139)는 단면의 하적분과 상적분을 각각 적분하라고 하여 (2)의 (iii)에서 g_L 과 g_U 를 따로 보는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(단면이 적분가능하지 않은 반례의 경계, 맞바꾸기 기호 σ → ω). 독립 검토 없음."
added: 2026-12-02
---

:::statement
$\mathbb{R}^3$의 닫힌 상자, 이어 붙인 벡터 $x \frown te_1$은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]], [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 것이고, 상자 위의 리만 적분은 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 것이며, 단면 $u_x$, 함수 $g_{\mathrm{L}}$, $g_{\mathrm{U}}$와 반복 적분은 [[fubini-theorem-on-a-box|상자 위의 푸비니 정리]]의 것이다. 유리수와 $\mathbb{Q}$는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이다. 상자에는 유클리드 거리의 부분공간 거리를 준다.

1. (한 좌표씩 적분하기) $T$를 $(0, 0, 0)$과 $(2, 1, 3)$이 정하는 상자라 하고 $F(p) = p_1 p_2^2 + p_3$으로 정한 $F : T \to \mathbb{R}$를 생각하자. $F$는 연속이고
   $$
   \int_T F = 11
   $$
   이다. $R$를 $(0, 0)$과 $(2, 1)$이 정하는 $\mathbb{R}^2$의 상자라 하면 $T = R \frown \{te_1 : 0 \le t \le 3\}$이고, $R$의 모든 $x$에서 $\int_0^3 F(x \frown te_1)\,dt = 3x_1x_2^2 + \tfrac{9}{2}$이다.
2. (어떤 단면이 적분가능하지 않은 적분가능한 함수) $T'$을 $(0, 0, 0)$과 $(1, 1, 1)$이 정하는 상자, $R'$을 $(0, 0)$과 $(1, 1)$이 정하는 $\mathbb{R}^2$의 상자, $S' = \{te_1 : 0 \le t \le 1\}$이라 하고, $p_1 = \tfrac{1}{2}$이고 $p_3 \in \mathbb{Q}$인 점에서 $f(p) = 1$, 그 밖의 점에서 $f(p) = 0$으로 정한 $f : T' \to \mathbb{R}$를 생각하자.
   - (i) $T' = R' \frown S'$이다. $f$는 리만 적분가능하고 $\int_{T'} f = 0$이다.
   - (ii) $x \in R'$이고 $x_1 = \tfrac{1}{2}$이면 단면 $u_x : S' \to \mathbb{R}$는 리만 적분가능하지 않다. 따라서 $\int_{R'} \bigl( \int_{S'} f(x \frown y)\,dy \bigr)\,dx$는 정의되지 않는다.
   - (iii) $g_{\mathrm{L}}$은 값이 $0$인 상수함수이고, $g_{\mathrm{U}}(x)$는 $x_1 = \tfrac{1}{2}$이면 $1$, 아니면 $0$이다. $g_{\mathrm{U}}$는 리만 적분가능하고 $\int_{R'} g_{\mathrm{U}} = 0$이다.
:::

:::english
Closed boxes in $\mathbb{R}^3$ and the concatenation $x \frown te_1$ are as in the corresponding entries, the Riemann integral on a box is as in its entry, and the sections $u_x$, the functions $g_{\mathrm{L}}$, $g_{\mathrm{U}}$ and iterated integrals are those of Fubini's theorem on a box. Rational numbers and $\mathbb{Q}$ are as in the corresponding entry. Boxes carry the subspace metric of the euclidean metric.

1. (Integrating one coordinate at a time) Let $T$ be the box determined by $(0, 0, 0)$ and $(2, 1, 3)$ and consider $F : T \to \mathbb{R}$ defined by $F(p) = p_1 p_2^2 + p_3$. $F$ is continuous and
   $$
   \int_T F = 11.
   $$
   If $R$ is the box in $\mathbb{R}^2$ determined by $(0, 0)$ and $(2, 1)$, then $T = R \frown \{te_1 : 0 \le t \le 3\}$, and $\int_0^3 F(x \frown te_1)\,dt = 3x_1x_2^2 + \tfrac{9}{2}$ for every $x$ in $R$.
2. (An integrable function with a non-integrable section) Let $T'$ be the box determined by $(0, 0, 0)$ and $(1, 1, 1)$, $R'$ the box in $\mathbb{R}^2$ determined by $(0, 0)$ and $(1, 1)$, $S' = \{te_1 : 0 \le t \le 1\}$, and consider $f : T' \to \mathbb{R}$ with $f(p) = 1$ at points with $p_1 = \tfrac{1}{2}$ and $p_3 \in \mathbb{Q}$, and $f(p) = 0$ at all other points.
   - (i) $T' = R' \frown S'$. $f$ is Riemann integrable and $\int_{T'} f = 0$.
   - (ii) If $x \in R'$ and $x_1 = \tfrac{1}{2}$, then the section $u_x : S' \to \mathbb{R}$ is not Riemann integrable. Hence $\int_{R'} \bigl( \int_{S'} f(x \frown y)\,dy \bigr)\,dx$ is not defined.
   - (iii) $g_{\mathrm{L}}$ is the constant function with value $0$, and $g_{\mathrm{U}}(x)$ is $1$ if $x_1 = \tfrac{1}{2}$ and $0$ otherwise. $g_{\mathrm{U}}$ is Riemann integrable and $\int_{R'} g_{\mathrm{U}} = 0$.
:::

## 직관

(1)은 세 변수의 적분을 1차원 적분 세 번으로 바꾸는 계산입니다. [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (4)는 마지막 좌표 하나를 먼저 적분해도 된다고 말하고, 그 결과가 다시 연속함수이므로 같은 일을 한 번 더 할 수 있습니다. 순서를 바꾸고 싶으면 같은 항목의 (3)으로 좌표를 맞바꾼 뒤 같은 계산을 합니다(예시).

(2)는 [[fubini-theorem-on-a-box|상자 위의 푸비니 정리]]가 단면의 적분 대신 하적분과 상적분으로 말하는 까닭을 보여 줍니다. 함수는 평면 $p_1 = \tfrac{1}{2}$ 위에서만 흔들리고, 그 평면 조각은 부피가 $0$이므로 적분에는 영향이 없습니다. 그러나 그 평면 위의 점 $x$에서 단면은 디리클레 함수와 같아 적분가능하지 않습니다. 정리의 (2)는 그래도 $g_{\mathrm{L}}$과 $g_{\mathrm{U}}$가 적분가능하고 적분이 $0$이라고 말하고, 실제로 $g_{\mathrm{U}}$는 부피가 $0$인 선분 위에서만 $0$이 아닙니다.

## 증명

:::idea
(1)은 반복 적분 항목의 (4)를 두 번 쓰고, 1차원 적분은 거듭제곱의 적분과 선형성으로 한다. (2)는 $f$가 퇴화 상자 밖에서 $0$이라는 것으로 적분가능성을 얻고, 단면은 1차원 적분으로 옮겨 디리클레 함수와 비교한다.
:::

:::hint
$x \frown te_1$은 $x$의 두 좌표 뒤에 $t$를 붙인 $\mathbb{R}^3$의 점이다. 그래서 $F(x \frown te_1) = x_1x_2^2 + t$이고, $x$를 고정하면 $t$의 일차식이다.
:::

:::proof
"반복 ($n$)"은 [[iterated-integrals-on-a-box]], "푸비니 ($n$)"은 [[fubini-theorem-on-a-box]], "저차원 ($n$)"은 [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]], "거듭제곱 적분"은 [[antiderivative-and-integral-of-power]]의 (3), "선형"은 [[linearity-of-the-integral]]의 (4)이다. [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)에 의해, $x \in \mathbb{R}^2$와 실수 $t$에 대하여 $x \frown te_1$은 $1$, $2$, $3$에서의 값이 $x_1$, $x_2$, $t$인 점이다. 따라서 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (7)의 (i)과 (8)에 의해 $T = R \frown \{te_1 : 0 \le t \le 3\}$이고 $T' = R' \frown S'$이다.

**1의 증명.** 연속: [[continuity-of-maps-into-rn]]의 (4)의 (i)에 의해 좌표 함수(값이 $p_k$인 함수)는 연속이고, 같은 항목의 (2)에 의해 그 곱과 합 $p_1 p_2 p_2 + p_3$은 연속이며, (5)에 의해 $T$로 제한한 $F$도 연속이다.

첫 단계: $x \in R$을 고정하면 $F(x \frown te_1) = x_1x_2^2 + t$이고, 거듭제곱 적분과 선형에 의해
$$
\begin{aligned}
\int_0^3 (x_1x_2^2 + t)\,dt &= 3x_1x_2^2 + \frac{9}{2}
\end{aligned}
$$
이다. 반복 (4)에 의해 $G(x) = 3x_1x_2^2 + \tfrac{9}{2}$로 정한 $G : R \to \mathbb{R}$는 연속이고 $\int_T F = \int_R G$이다.

둘째 단계: $R = \{se_1 : 0 \le s \le 2\} \frown \{te_1 : 0 \le t \le 1\}$이고(같은 근거), $G(se_1 \frown te_1) = 3st^2 + \tfrac{9}{2}$이다. $s$를 고정하면 거듭제곱 적분과 선형에 의해 $\int_0^1 (3st^2 + \tfrac{9}{2})\,dt = s + \tfrac{9}{2}$이다. 반복 (4)를 $G$에 쓰면 $\int_R G = \int_{\{se_1 : 0 \le s \le 2\}} K$이고, $K(se_1) = s + \tfrac{9}{2}$이다. 저차원 (1)의 (iv)에 의해 이것은 $\int_0^2 (s + \tfrac{9}{2})\,ds = 2 + 9 = 11$이다.

**2의 증명.** (i): $E$를 $(\tfrac{1}{2}, 0, 0)$과 $(\tfrac{1}{2}, 1, 1)$이 정하는 퇴화 상자라 하면 [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (iv)에 의해 $E$는 부피가 $0$이고, $f$는 $T' - E$의 점(곧 $p_1 \ne \tfrac{1}{2}$인 점)에서 $0$이며 $|f| \le 1$이다. [[continuous-except-on-content-zero-is-integrable|부피가 0 인 집합 밖에서 연속인 함수의 적분가능성]]의 (2)에 의해 $f$는 적분가능하고 $\int_{T'} f = 0$이다.

(ii): $x_1 = \tfrac{1}{2}$이면 $u_x(te_1) = f(x \frown te_1)$은 $t \in \mathbb{Q}$이면 $1$, 아니면 $0$이므로, $t$에서의 값이 $u_x(te_1)$인 함수는 $[0, 1]$ 위의 [[dirichlet-function|디리클레 함수]] $D$이다. $D$는 그 (4)에 의해 적분가능하지 않으므로 저차원 (1)의 (iv)에 의해 $u_x$도 적분가능하지 않고, 반복 적분은 그 정의에 의해 정의되지 않는다.

(iii): $x_1 \ne \tfrac{1}{2}$이면 $u_x$는 값이 $0$인 상수함수이므로 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (6)에 의해 하적분과 상적분이 $0$이다. $x_1 = \tfrac{1}{2}$이면 저차원 (1)의 (iii)과 디리클레 (4)에 의해 $u_x$의 하적분은 $\underline{\int_0^1} D = 0$이고 상적분은 $\overline{\int_0^1} D = 1$이다. 이것이 $g_{\mathrm{L}}$, $g_{\mathrm{U}}$의 값이다. 푸비니 (2)와 (i)에 의해 $g_{\mathrm{U}}$는 적분가능하고 $\int_{R'} g_{\mathrm{U}} = \int_{T'} f = 0$이다. $\blacksquare$
:::

## 예시와 반례

:::example[첫째 좌표부터 적분하기]
(1)의 적분을 첫째 좌표 $p_1$부터 해 봅시다. [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (3)의 $\tau = \tau_{1,3}$을 쓰면 $\tau(T)$는 $(0, 0, 0)$과 $(3, 1, 2)$가 정하는 상자이고, $\tau(\tau(q)) = q$이므로 (3)의 (iv)를 $h = F$, 상자 $\tau(T)$(그 $\tau$에 의한 상이 $T$)에 쓰면 $\int_T F = \int_{\tau(T)} F \circ \tau$입니다. $(F \circ \tau)(q) = q_3 q_2^2 + q_1$이므로 같은 항목의 (4)로 마지막 좌표 $q_3$부터 적분하면
$$
\begin{aligned}
\int_0^2 (tq_2^2 + q_1)\,dt &= 2q_2^2 + 2q_1, \\
\int_0^1 (2t^2 + 2s)\,dt &= \tfrac{2}{3} + 2s, \\
\int_0^3 \bigl(\tfrac{2}{3} + 2s\bigr)\,ds &= 2 + 9 = 11
\end{aligned}
$$
로 같은 값이 나옵니다. 원래 좌표로 읽으면 $p_1$, $p_2$, $p_3$의 순서로 적분한 것입니다.
:::

:::counterexample[다른 순서의 반복 적분]
(2)의 함수에서 단면을 바꾸어, 앞의 두 좌표 $(p_1, p_2)$를 먼저 적분하는 순서(곧 [[fubini-theorem-on-a-box|상자 위의 푸비니 정리]]의 $w_y$, $y \in S'$)를 보면, 모든 $y = te_1$에서 $w_y$는 $p_1 = \tfrac{1}{2}$인 선분 밖에서 $0$이고 그 선분은 부피가 $0$이므로 적분가능하고 적분이 $0$입니다([[continuous-except-on-content-zero-is-integrable|부피가 0 인 집합 밖에서 연속인 함수의 적분가능성]]의 (2)). 그래서 이 순서의 반복 적분은 정의되고 $0$입니다. 한 순서의 반복 적분이 정의되지 않아도 다른 순서는 정의될 수 있습니다.
:::

## 확인 질문

:::check[(1)의 $F$를 $p_1p_2^2$로 바꾸면 적분은 얼마인가?]
같은 계산에서 $\tfrac{9}{2}$와 $9$가 빠집니다. 셋째 좌표로 적분하면 $3x_1x_2^2$, 둘째 좌표로 적분하면 $s$, 첫째 좌표로 적분하면 $\int_0^2 s\,ds = 2$이므로 적분은 $2$입니다. (1)의 $11$에서 $\int_T p_3 = 9$를 뺀 값과 같습니다.
:::

:::check[(2)의 $g_{\mathrm{U}}$는 $0$이 아닌 값을 갖는데 적분이 $0$인 것은 모순인가?]
아닙니다. $g_{\mathrm{U}}$는 $(\tfrac{1}{2}, 0)$과 $(\tfrac{1}{2}, 1)$이 정하는 퇴화 상자 밖에서 $0$이고 그 상자는 부피가 $0$이므로, [[continuous-except-on-content-zero-is-integrable|부피가 0 인 집합 밖에서 연속인 함수의 적분가능성]]의 (2)에 의해 적분이 $0$입니다. 푸비니 정리의 (2)가 주는 값과도 맞습니다.
:::
