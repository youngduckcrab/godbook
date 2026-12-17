---
written_by: Claude
status: reviewed
sources:
  - ref: open-logic-project-text
    loc: "The Beta Function Lemma 절, 연습문제, content/incompleteness/representability-in-q/beta-function.tex:174–179 — 문제 '최소화로 정한 제곱근의 정수 부분'과 같은 발상(출처는 원시 재귀 없이 기본 함수, 유계 최소화와 유계 한정으로 <, ∣, rem 을 정하라고 하고, 이 문제는 원시 재귀를 흉내 내는 성질을 쓰지 않고 증인이 있는 최소화로 제곱근의 정수 부분을 C 에 넣는다)"
added: 2026-12-17
---

:::exercise[열 1, 0, 2 를 담는 수]
$\operatorname{cpair}$, $\operatorname{cleft}$, $\operatorname{cright}$와 $\beta$는 [[godel-beta-function-lemma|괴델의 β 함수 보조정리]]의 것이다.

1. $\operatorname{cpair}(7, 3)$을 구하고, $0 \le i \le 3$에서 $\beta(\operatorname{cpair}(7, 3), i)$를 구하라.
2. 열 $a_0 = 1$, $a_1 = 0$, $a_2 = 2$($n = 2$)에 괴델의 β 함수 보조정리의 (3)의 "더 자세히"를 쓴다. 조건을 만족하는 가장 작은 $j$와 $N$, $x_0$, $x_1$, $x_2$를 구하고, (iii)의 조건을 만족하는 가장 작은 $d_0$과 그때의 $d$를 구하라. 그 $d$에서 $\beta(d, i) = a_i$($i = 0, 1, 2$)임을 직접 확인하라.
:::

:::solution
1. 정의에 의해 $\operatorname{cpair}(7, 3) = \frac{10 \cdot 11}{2} + 7 = 62$이다. 괴델의 β 함수 보조정리의 (1)에 의해 $\operatorname{cleft}(62) = 7$, $\operatorname{cright}(62) = 3$이므로 $\beta(62, i) = \operatorname{rem}(1 + 3(i + 1), 7)$, 곧 $7$을 $3i + 4$로 나눈 나머지이다($3i + 4 \ge 1$). 그래서
   $$
   \begin{gathered}
   \beta(62, 0) = \operatorname{rem}(4, 7) = 3, \\
   \beta(62, 1) = \operatorname{rem}(7, 7) = 0, \\
   \beta(62, 2) = \operatorname{rem}(10, 7) = 7, \\
   \beta(62, 3) = \operatorname{rem}(13, 7) = 7
   \end{gathered}
   $$
   이다. 나누는 수 $3i + 4$가 $7$보다 커지면 값은 늘 $7$이다.

2. $j \ge 1$, $j \ge 2$이고 $1, 0, 2 < j$인 가장 작은 정수는 $j = 3$이다. $N = 3! = 6$이고 $x_0 = 7$, $x_1 = 13$, $x_2 = 19$이다. $d_0$은 $7 \mid d_0 - 1$, $13 \mid d_0$, $19 \mid d_0 - 2$를 만족해야 한다. $13$의 배수 $0, 13, 26, 39, 52, 65, 78$ 가운데 $7$로 나눈 나머지가 $1$인 처음 것은 $78$이고($78 = 7 \cdot 11 + 1$), $78 - 2 = 76 = 19 \cdot 4$이다. $0$부터 $77$까지의 $13$의 배수는 $7$로 나눈 나머지가 $0, 6, 5, 4, 3, 2$이므로 $d_0 = 78$이 가장 작다. 그래서
   $$
   \begin{aligned}
   d = \operatorname{cpair}(78, 6) &= \frac{84 \cdot 85}{2} + 78 \\
   &= 3648
   \end{aligned}
   $$
   이다. 괴델의 β 함수 보조정리의 (1)에 의해 $\operatorname{cleft}(3648) = 78$, $\operatorname{cright}(3648) = 6$이므로 $\beta(3648, i) = \operatorname{rem}(1 + 6(i + 1), 78)$이고
   $$
   \begin{gathered}
   \beta(3648, 0) = \operatorname{rem}(7, 78) = 1, \\
   \beta(3648, 1) = \operatorname{rem}(13, 78) = 0, \\
   \beta(3648, 2) = \operatorname{rem}(19, 78) = 2
   \end{gathered}
   $$
   이다.
:::

:::exercise[네 문장의 도출]
$\mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이고, 유계 양화와 Δ₀·Σ₁ 문장은 [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 것이다. 다음 $L_A$-문장 넷에 대하여 $\mathsf{Q} \vdash_{L_A} A_i$인지, $\mathsf{Q} \vdash_{L_A} \neg A_i$인지를 가능한 만큼 정하라. 각 문장이 Δ₀ 문장인지, Σ₁ 문장인지도 밝혀라.
$$
\begin{aligned}
A_1 &= \exists x_1\, (x_1 \mathbin{\dot{\times}} x_1) \doteq \underline{49}, \\
A_2 &= (\forall x_1 \mathrel{\dot{<}} \underline{8})\, \neg\, (x_1 \mathbin{\dot{\times}} x_1) \doteq \underline{8}, \\
A_3 &= \exists x_1\, (\underline{3} \mathrel{\dot{<}} x_1 \land (x_1 \mathbin{\dot{\times}} x_1) \doteq \underline{9}), \\
A_4 &= (\exists x_1 \mathrel{\dot{<}} \underline{3})\, (\exists x_2 \mathrel{\dot{<}} \underline{3})\, (x_1 \mathbin{\dot{+}} x_2) \doteq \underline{5}
\end{aligned}
$$
($A_3$에 대해서는 $\mathsf{Q} \vdash_{L_A} A_3$인지만 정하면 된다.)
:::

:::solution
유계 양화사와 Δ₀·Σ₁ 논리식의 (6)에 의해 원자 $L_A$-논리식은 Δ₀ 논리식이고, Δ₀ 논리식에 $\neg$, $\land$와 유계 양화를 쓴 것도 Δ₀ 논리식이다. 숫자항에는 변수가 나오지 않으므로 유계 양화의 조건 $v \notin \operatorname{FV}(t)$가 성립한다.

- $A_1$은 Δ₀ 논리식 $(x_1 \mathbin{\dot{\times}} x_1) \doteq \underline{49}$ 앞에 $\exists x_1$을 붙인 Σ₁ 문장이다. 같은 항목의 (9)에 의해 $\mathfrak{N} \models A_1$인 것은 어떤 $n$에서 $\mathfrak{N} \models (\underline{n} \mathbin{\dot{\times}} \underline{n}) \doteq \underline{49}$일 때이고, $n = 7$이 그런 수이다. [[true-sigma1-sentences-are-provable-in-q|𝔑 에서 참인 Σ₁ 문장은 𝖰 에서 도출된다]]의 (3)에 의해 $\mathsf{Q} \vdash_{L_A} A_1$이다.
- $A_2$는 Δ₀ 문장이다. 유계 양화사와 Δ₀·Σ₁ 논리식의 (5)의 (iii)에 의해 $\mathfrak{N} \models A_2$인 것은 $0 \le k < 8$인 모든 $k$에서 $k^2 \ne 8$일 때이고, $k^2$은 $0, 1, 4, 9, \dots$이므로 참이다. 𝔑 에서 참인 Σ₁ 문장은 𝖰 에서 도출된다의 (1)에 의해 $\mathsf{Q} \vdash_{L_A} A_2$이다.
- $A_3$은 Δ₀ 논리식 $(\underline{3} \mathrel{\dot{<}} x_1 \land (x_1 \mathbin{\dot{\times}} x_1) \doteq \underline{9})$ 앞에 $\exists x_1$을 붙인 Σ₁ 문장이다. $3 < n$이면 $n^2 \ge 16$이므로 어떤 $n$에서도 $3 < n$이고 $n^2 = 9$인 일은 없고, 유계 양화사와 Δ₀·Σ₁ 논리식의 (9)에 의해 $\mathfrak{N} \not\models A_3$이다. 로빈슨 산술의 (3)에 의해 $\mathsf{Q} \nvdash_{L_A} A_3$이다.
- $A_4$는 Δ₀ 문장이다. 유계 양화사와 Δ₀·Σ₁ 논리식의 (5)의 (ii), (iii)을 두 번 쓰면 $\mathfrak{N} \models A_4$인 것은 $k, l < 3$이고 $k + l = 5$인 $k$, $l$이 있을 때인데, $k + l \le 4$이므로 거짓이다. 𝔑 에서 참인 Σ₁ 문장은 𝖰 에서 도출된다의 (1)에 의해 $\mathsf{Q} \vdash_{L_A} \neg A_4$이다.

로빈슨 산술의 (4)에 의해 $\mathsf{Q}$는 무모순이므로, $\mathsf{Q} \vdash_{L_A} \neg A_1$, $\mathsf{Q} \vdash_{L_A} \neg A_2$, $\mathsf{Q} \vdash_{L_A} A_4$는 성립하지 않는다.
:::

:::exercise[Δ₀ 논리식으로 정한 관계의 표현]
$R$이 $k$자리 관계($k \ge 1$)이고 $B$가 $\operatorname{FV}(B) \subseteq \{x_1, \dots, x_k\}$인 Δ₀ 논리식이며, 길이 $k$인 모든 $\vec{n}$에서 $R(\vec{n})$인 것은 정확히 $\mathfrak{N} \models B(\underline{\vec{n}})$일 때라 하자. 표기 $B(\underline{\vec{n}})$과 관계의 표현은 [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 것이고, Δ₀ 논리식은 [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 것이다.

1. $B$가 $R$을 $\mathsf{Q}$에서 표현함을 보여라.
2. $m \mid n$인 $\langle m, n \rangle$ 전체인 $2$자리 관계를
   $$
   (\exists x_3 \mathrel{\dot{<}} \dot{s}\, x_2)\, (x_1 \mathbin{\dot{\times}} x_3) \doteq x_2
   $$
   가 $\mathsf{Q}$에서 표현함을 1로 보여라. 나누어떨어짐 $m \mid n$은 [[divisibility|나누어떨어짐]]의 것이다.
:::

:::solution
1. 유계 양화사와 Δ₀·Σ₁ 논리식의 (8)에 의해 $B(\underline{\vec{n}})$은 Δ₀ 논리식이고, 같은 (2)의 (i)에 의해 자유변수가 없으므로 Δ₀ 문장이다. $R(\vec{n})$이면 가정에 의해 $\mathfrak{N} \models B(\underline{\vec{n}})$이고, [[true-sigma1-sentences-are-provable-in-q|𝔑 에서 참인 Σ₁ 문장은 𝖰 에서 도출된다]]의 (1)에 의해 $\mathsf{Q} \vdash_{L_A} B(\underline{\vec{n}})$이다. $R(\vec{n})$이 아니면 $\mathfrak{N} \not\models B(\underline{\vec{n}})$이고, 같은 (1)에 의해 $\mathsf{Q} \vdash_{L_A} \neg B(\underline{\vec{n}})$이다. 관계의 표현의 정의에 의해 $B$는 $R$을 $\mathsf{Q}$에서 표현한다.

2. 이 논리식을 $D$라 하자. $x_3 \notin \operatorname{FV}(\dot{s}\, x_2)$이므로 유계 양화의 조건이 성립하고, 유계 양화사와 Δ₀·Σ₁ 논리식의 (6)에 의해 $D$는 Δ₀ 논리식이며 같은 (5)의 (i)에 의해 $\operatorname{FV}(D) = \{x_1, x_2\}$이다. 같은 (5)의 (ii)로 $x_1$, $x_2$에 $\underline{m}$, $\underline{n}$을 넣으면
   $$
   D(\underline{m}, \underline{n}) = (\exists x_3 \mathrel{\dot{<}} \dot{s}\, \underline{n})\, (\underline{m} \mathbin{\dot{\times}} x_3) \doteq \underline{n}
   $$
   이고 $\dot{s}\, \underline{n} = \underline{n + 1}$이다. 같은 (5)의 (iii)에 의해 $\mathfrak{N} \models D(\underline{m}, \underline{n})$인 것은 정확히 $mk = n$이고 $0 \le k \le n$인 $k$가 있을 때이다.

   이것이 $m \mid n$과 같음을 보인다. 그런 $k$가 있으면 나누어떨어짐의 정의에 의해 $m \mid n$이다. 거꾸로 $m \mid n$이면 $n = mk$인 정수 $k$가 있다. $m = 0$이면 $n = 0$이고 $k = 0$이 $0 \le k \le n$, $mk = n$을 만족한다. $m \ge 1$이면 $n \ge 0$에서 $k \ge 0$이고 $k \le mk = n$이다. 그래서 1에 의해 $D$는 이 관계를 $\mathsf{Q}$에서 표현한다.
:::

:::exercise[함수를 표현하는 논리식은 그래프도 표현한다]
$k \ge 1$이고 $L_A$-논리식 $A$가 $k$자리 함수 $f$를 $\mathsf{Q}$에서 표현한다고 하자. 함수와 관계의 표현은 [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 것이다. $f(\vec{n}) = m$인 $\langle \vec{n}, m \rangle$ 전체인 $(k+1)$자리 관계를 $A$가 $\mathsf{Q}$에서 표현함을 보여라.
:::

:::solution
$\operatorname{FV}(A) \subseteq \{x_1, \dots, x_{k+1}\}$이므로 $A$는 $(k+1)$자리 관계를 표현할 수 있는 꼴이다. 𝖰 에서 표현가능한 함수와 관계의 (1)의 (i)에 의해 $A(\underline{\vec{n}}, \underline{m}) = A(\underline{\vec{n}})(\underline{m}/x_{k+1})$이고 이것은 $L_A$-문장이다. 길이 $k$인 $\vec{n}$과 수 $m$을 잡고 $u = f(\vec{n})$이라 하자.

- $m = u$이면 함수의 표현의 (a)에 의해 $\mathsf{Q} \vdash_{L_A} A(\underline{\vec{n}}, \underline{m})$이다.
- $m \ne u$라 하자. 함수의 표현의 (b)와 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (7)의 (vi)에 의해 $\mathsf{Q} \vdash_{L_A} (A(\underline{\vec{n}}) \to x_{k+1} \doteq \underline{u})(\underline{m}/x_{k+1})$이고, 𝖰 에서 표현가능한 함수와 관계의 (1)의 (i)에 의해 이것은 $(A(\underline{\vec{n}}, \underline{m}) \to \underline{m} \doteq \underline{u})$이다. 1차 논리의 도출 가능과 무모순의 (2), (7)의 (iii)에 의해 $\mathsf{Q} \cup \{A(\underline{\vec{n}}, \underline{m})\} \vdash_{L_A} \underline{m} \doteq \underline{u}$이다. 한편 [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]의 (4)에 의해 $\mathsf{Q} \vdash_{L_A} \neg\, \underline{m} \doteq \underline{u}$이다. 같은 (7)의 (iv)의 둘째 문장과 (3)에 의해 $\mathsf{Q} \cup \{A(\underline{\vec{n}}, \underline{m})\} \vdash_{L_A} \bot$이고, (7)의 (iv)의 첫째 문장에 의해 $\mathsf{Q} \vdash_{L_A} \neg A(\underline{\vec{n}}, \underline{m})$이다.

관계의 표현의 정의에 의해 $A$는 $f$의 그래프를 $\mathsf{Q}$에서 표현한다.
:::

:::exercise[최소화로 정한 제곱근의 정수 부분]
$\operatorname{C}$와 "$\operatorname{C}$에 든다"는 [[class-c-functions|함수의 집합 C]]의 것이다. $1$자리 함수 $r$을
$$
r(x) = \mu y\, [x < (y + 1)(y + 1)]
$$
으로 둔다.

1. 모든 $x$에서 $r(x)$가 정의되고, $r(x)^2 \le x < (r(x) + 1)^2$임을 보여라. $r(48)$, $r(49)$를 구하라.
2. 함수의 집합 C 의 (2)의 (vi), (vii)을 쓰지 않고 $r \in \operatorname{C}$임을 보여라.
3. 완전제곱수 전체, 곧 어떤 $y$에서 $x = y^2$인 $x$ 전체의 집합이 $\operatorname{C}$에 듦을 보여라. 이 집합은 $\mathsf{Q}$에서 표현가능한가?
:::

:::solution
1. $x < (x + 1)^2$이므로 $x < (y + 1)^2$인 $y$가 있고, 그런 가장 작은 $y$가 $r(x)$이다. $r(x) = 0$이면 $r(x)^2 = 0 \le x$이다. $r(x) \ge 1$이면 $y = r(x) - 1$은 최소성에 의해 $x < (y + 1)^2$을 만족하지 않으므로 $r(x)^2 = (y + 1)^2 \le x$이다. $x < (r(x) + 1)^2$은 $r(x)$가 조건을 만족하기 때문이다. $36 \le 48 < 49$이므로 $r(48) = 6$이고, $49 \le 49 < 64$이므로 $r(49) = 7$이다.

2. $\operatorname{Succ}$, $\operatorname{mult}$, $\operatorname{Proj}^2_2$는 $B_{\mathrm{C}}$의 원소이므로, 함수의 집합 C 의 (1)의 (i)에 의해 $g = \operatorname{Comp}_2(\operatorname{mult}, h, h)$, $h = \operatorname{Comp}_2(\operatorname{Succ}, \operatorname{Proj}^2_2)$는 $\operatorname{C}$의 원소이고 $g(x, y) = (y + 1)(y + 1)$이다. 같은 (2)의 (v)에 의해 $x < y$인 $\langle x, y \rangle$ 전체가 $\operatorname{C}$에 들고, (2)의 (ii)의 대입에 $\operatorname{Proj}^2_1$과 $g$를 넣으면 $x < (y + 1)(y + 1)$인 $\langle x, y \rangle$ 전체인 $2$자리 관계 $S$가 $\operatorname{C}$에 든다. 1에 의해 모든 $x$에서 $S(x, y)$인 $y$가 있으므로, (2)의 (iii)에 의해 $r \in \operatorname{C}$이다.

3. 1에 의해 $x$가 완전제곱수인 것은 정확히 $r(x) \cdot r(x) = x$일 때이다. 그런 $y$가 있으면 $y^2 \le x < (y + 1)^2$이므로 $r(x) = y$이기 때문이다. $\operatorname{Comp}_1(\operatorname{mult}, r, r)$과 $\operatorname{Proj}^1_1$은 함수의 집합 C 의 (1)의 (i)에 의해 $\operatorname{C}$의 원소이고, (2)의 (ii)의 마지막 문장에 의해 두 값이 같은 $x$ 전체가 $\operatorname{C}$에 든다. [[composition-and-minimization-preserve-representability|합성과 정칙 최소화는 표현가능성을 지킨다]]의 (5)에 의해 이 집합은 $\mathsf{Q}$에서 표현가능하다.
:::

:::exercise[0 을 왼쪽에서 곱하기]
정의역이 $P = \mathbb{Z}_{\ge 0} \cup \{-1\}$이고, $m, n \in \mathbb{Z}_{\ge 0}$, $c \in P$에서
$$
\begin{gathered}
\dot{0}^{\mathfrak{P}} = 0, \\
\dot{s}^{\mathfrak{P}}(n) = n + 1, \quad \dot{s}^{\mathfrak{P}}(-1) = -1, \\
\dot{+}^{\mathfrak{P}}(m, n) = m + n, \\
\dot{+}^{\mathfrak{P}}(c, -1) = \dot{+}^{\mathfrak{P}}(-1, c) = -1, \\
\dot{\times}^{\mathfrak{P}}(m, n) = mn, \quad \dot{\times}^{\mathfrak{P}}(c, 0) = 0, \\
\dot{\times}^{\mathfrak{P}}(c, -1) = -1, \\
\dot{\times}^{\mathfrak{P}}(-1, n + 1) = -1
\end{gathered}
$$
이고, $\dot{<}^{\mathfrak{P}}$는 $\dot{+}^{\mathfrak{P}}(\dot{s}^{\mathfrak{P}}(e), c) = d$인 $e \in P$가 있는 $\langle c, d \rangle$ 전체인 $L_A$-구조 $\mathfrak{P}$를 생각한다. $\mathsf{Q}$와 $\mathsf{Q}_1, \dots, \mathsf{Q}_8$은 [[robinson-arithmetic|로빈슨 산술]]의 것이다.

1. $\mathfrak{P} \models \mathsf{Q}$임을 보여라.
2. $L_A$-문장 $Z = \forall x_1\, (\dot{0} \mathbin{\dot{\times}} x_1) \doteq \dot{0}$에서 $\mathsf{Q} \nvdash_{L_A} Z$이고 $\mathsf{Q} \nvdash_{L_A} \neg Z$임을 보여라.
3. 모든 $n$에서 $\mathsf{Q} \vdash_{L_A} (\dot{0} \mathbin{\dot{\times}} \underline{n}) \doteq \dot{0}$임을 보여라.
:::

:::solution
아래에서 $\mathfrak{P}$의 연산을 $c'$, $c \oplus d$, $c \otimes d$로 줄여 쓴다. 정의의 경우들은 겹치는 곳에서 값이 같다($\dot{+}^{\mathfrak{P}}(-1, -1) = -1$, $\dot{\times}^{\mathfrak{P}}(-1, 0) = 0$). 정리하면 $c \oplus d$는 둘 가운데 하나가 $-1$이면 $-1$이고, $c \otimes 0 = 0$, $c \otimes (-1) = -1$이며, $(-1) \otimes (n + 1) = -1$이다. 특히 $0 \otimes (-1) = -1$이다.

1. [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4), (5)와 [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)에 의해 $\mathfrak{P} \models \mathsf{Q}_i$는 해당하는 등식이나 조건이 정의역의 모든 원소에서 성립한다는 것이다.
   - $\mathsf{Q}_1$: $'$는 $\mathbb{Z}_{\ge 0}$ 위에서 단사이고 값이 $1$ 이상이며, $(-1)' = -1$은 다른 원소의 다음 값이 아니므로 $'$는 단사이다.
   - $\mathsf{Q}_2$: $n' = n + 1 \ne 0$이고 $(-1)' = -1 \ne 0$이다.
   - $\mathsf{Q}_3$: $n \ge 1$이면 $n = (n - 1)'$이고, $-1 = (-1)'$이다.
   - $\mathsf{Q}_4$: $n \oplus 0 = n$, $(-1) \oplus 0 = -1$이다.
   - $\mathsf{Q}_5$: $c \oplus d' = (c \oplus d)'$. $c$, $d$가 둘 다 $0$ 이상이면 $c + d + 1$로 같다. 하나가 $-1$이면($d = -1$이면 $d' = -1$) 양쪽 모두 $-1$이다.
   - $\mathsf{Q}_6$: $c \otimes 0 = 0$이다.
   - $\mathsf{Q}_7$: $c \otimes d' = (c \otimes d) \oplus c$. $c, d \ge 0$이면 $c(d + 1) = cd + c$이다. $d = -1$이면 왼쪽은 $c \otimes (-1) = -1$, 오른쪽은 $(-1) \oplus c = -1$이다. $c = -1$, $d \ge 0$이면 왼쪽은 $(-1) \otimes (d + 1) = -1$이고, 오른쪽은 $((-1) \otimes d) \oplus (-1) = -1$이다.
   - $\mathsf{Q}_8$: $\dot{<}^{\mathfrak{P}}$의 정의가 바로 $\langle c, d \rangle \in \dot{<}^{\mathfrak{P}}$인 것은 정확히 $e' \oplus c = d$인 $e$가 있을 때라는 것이다.

2. 1에 의해 $\mathfrak{P}$는 $\mathsf{Q}$의 모형이고, 만족은 자유변수의 값으로 정해진다의 (5)의 (ii)에 의해 $\mathfrak{P} \models Z$이려면 $0 \otimes (-1) = 0$이어야 하는데 $0 \otimes (-1) = -1$이므로 $\mathfrak{P} \not\models Z$이다. [[soundness-of-first-order-natural-deduction|1차 논리의 건전성 정리]]의 (4)에 의해 $\mathsf{Q} \nvdash_{L_A} Z$이다. 한편 $\mathfrak{N}$에서 $0 \cdot n = 0$이므로 $\mathfrak{N} \models Z$이고, 로빈슨 산술의 (3)에 의해 $\mathsf{Q} \nvdash_{L_A} \neg Z$이다.

3. [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]의 (2)에 의해 $\mathsf{Q} \vdash_{L_A} (\underline{0} \mathbin{\dot{\times}} \underline{n}) \doteq \underline{0 \cdot n}$이고, $\underline{0} = \dot{0}$, $0 \cdot n = 0$이므로 이것이 구하는 문장이다. 숫자항마다 도출되는 문장을 모은 전칭 문장 $Z$는 2에 의해 도출되지 않는다.
:::

:::exercise[표현가능한 관계의 존재 양화]
$\mathrm{T}_1$은 [[kleene-t-predicate|클리니의 T 관계]]의 것이고, $\mathrm{K}$는 [[halting-problem|정지 문제]]의 정지 집합이다. $\mathrm{T}_1(e, e, s)$인 $\langle e, s \rangle$ 전체인 $2$자리 관계를 $R$이라 하자. 관계의 표현은 [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 것이다.

1. $R$을 $\mathsf{Q}$에서 표현하는 $L_A$-논리식 $B$가 있음을 보여라.
2. $\mathrm{K}$는 $\mathsf{Q}$에서 표현가능하지 않음을 보여라.
3. 1의 $B$에서 $e \in \mathrm{K}$이면 $\mathsf{Q} \vdash_{L_A} \exists x_2\, B(\underline{e})$임을 보이고, $e \notin \mathrm{K}$이면서 $\mathsf{Q} \nvdash_{L_A} \neg \exists x_2\, B(\underline{e})$인 수 $e$가 있음을 보여라.
:::

:::solution
1. 클리니의 T 관계의 (1)에 의해 $\mathrm{T}_1$은 원시 재귀 관계이고, [[primitive-recursive-relation|원시 재귀 관계]]의 (3)에 의해 $R$도 원시 재귀이다. [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)에 의해 $R$은 재귀 관계이고, [[recursive-functions-are-representable-in-q|재귀 함수는 𝖰 에서 표현가능하다]]의 (2)에 의해 $R$을 $\mathsf{Q}$에서 표현하는 $L_A$-논리식 $B$가 있다.

2. $\mathrm{K}$, 곧 $1$자리 관계 $\{\langle e \rangle : e \in \mathrm{K}\}$가 $\mathsf{Q}$에서 표현가능하면 [[representable-implies-recursive|𝖰 에서 표현가능하면 재귀이다]]의 (2)에 의해 재귀 관계이고, 재귀 관계와 결정가능 집합의 (7)에 의해 $\mathrm{K}$는 결정가능 집합이다. 이것은 정지 문제의 (2)와 어긋난다.

3. $C = \exists x_2\, B$로 두면 $\operatorname{FV}(C) \subseteq \{x_1\}$이고, 𝖰 에서 표현가능한 함수와 관계의 (1)의 (ii)($k = 1$)에 의해 $C(\underline{e}) = \exists x_2\, B(\underline{e})$이다. $e \in \mathrm{K}$이면 정지 문제의 (1)에 의해 $\mathrm{T}_1(e, e, s)$인 $s$가 있고, $B$가 $R$을 표현하므로 $\mathsf{Q} \vdash_{L_A} B(\underline{e}, \underline{s})$이다. 같은 (1)의 (i)에 의해 $B(\underline{e}, \underline{s}) = B(\underline{e})(\underline{s}/x_2)$이고, [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (7)의 (vii)에 의해 $\mathsf{Q} \vdash_{L_A} \exists x_2\, B(\underline{e})$이다.

   $e \notin \mathrm{K}$인 모든 $e$에서 $\mathsf{Q} \vdash_{L_A} \neg \exists x_2\, B(\underline{e})$라 하자. 그러면 앞 문단과 함께 $C$가 $\mathrm{K}$를 $\mathsf{Q}$에서 표현하게 되어 2와 어긋난다. 그래서 $e \notin \mathrm{K}$이면서 $\mathsf{Q} \nvdash_{L_A} \neg \exists x_2\, B(\underline{e})$인 $e$가 있다. 표현가능한 관계 $R$의 존재 양화는 표현가능하지 않을 수 있다.
:::
