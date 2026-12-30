---
title: 매끄러운 범프 함수와 유한 단위분할
title_en: "Smooth Bump Functions and Finite Partitions of Unity"
aliases: ["범프 함수", "이음 함수", "매끄러운 단위분할", "bump function", "partition of unity"]
kind: theorem
field: real-analysis
msc: ["26E10", "58C25"]
level: undergrad
summary: "모든 계의 미분계수가 0 에서 0 인 매끄러운 함수로 공 안에서 1 이고 조금 더 큰 공 밖에서 0 인 범프 함수를 만든다. 콤팩트 집합을 덮는 유한 개의 열린집합에 딸린 매끄러운 단위분할과, 콤팩트 집합 위의 매끄러운 사상이 ℝᴺ 전체로 늘어난다는 것을 증명한다."
requires: [smooth-map-on-a-subset, euclidean-metric-on-rn, open-ball, heine-borel-in-rn, compact-space, exponential-function, derivative-rules, chain-rule, limits-of-exponential-logarithm-and-powers]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "1.12 Bump functions and partitions of unity, p. 35–36; 5.2 Spaces of maps with compact source manifold, p. 100"
    checked: original
    note: "출처는 같은 함수 e^{−1/x} 에서 시작해 두 개의 곱을 적분하고 나누어 범프 함수를 만들고, 콤팩트 집합의 단위분할은 범프 함수들의 합으로 나누어 만든다. 이 항목은 적분 없이 두 값의 몫으로 범프 함수를 정하고, 단위분할은 α_j = β_j(1 − β_1)…(1 − β_{j−1}) 로 만들어 합으로 나누지 않는다. 출처는 이 함수가 매끄럽고 0 에서 모든 계의 도함수가 0 이라는 것을 확인된다고만 적고, 이 항목은 귀납법으로 증명한다. (4)의 q = 1 인 경우는 출처의 콤팩트 집합에서의 범프 함수(p. 36)와 같은 것이다. (5)와 같이 콤팩트인 다양체 위의 매끄러운 사상을 단위분할로 공간 전체까지 늘리는 것은 5.2절(p. 100)에 있다. 0 에서 모든 도함수가 0 이지만 0 의 근방에서 상수가 아니라는 말(p. 35)은 '테일러 다항식이 알아채지 못하는 함수'와 같은 내용이다."
  - ref: allcock-shivkumar-differential-topology
    loc: "Definition 2.2.1 과 그 뒤의 존재 증명, p. 20"
    checked: original
    note: "열린 덮개에 딸린 단위분할의 정의가 있다. 이 항목의 (4)는 콤팩트 집합과 유한 개의 열린집합으로 좁힌 것이다. 출처의 존재 증명은 범프 함수들을 그 합으로 나눈다. e^{−1/x²} 의 테일러 전개가 영함수라는 옆의 메모는 '테일러 다항식이 알아채지 못하는 함수'와 같은 발상이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
매끄러운 사상과 매끄러운 실숫값 함수는 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이다. $N$, $P$는 자연수이고 $\mathbb{R}^N$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. 열린 공 $B(p, r)$는 [[open-ball]]의 것이고, 닫힌 공 $C(p, r) = \{x \in \mathbb{R}^N : \lVert x - p \rVert \le r\}$는 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 것이며, 콤팩트는 [[compact-space|콤팩트 공간]]의 것이다. 지수함수 $\exp$는 [[exponential-function|지수함수]]의 것이다. 실함수 $\lambda : \mathbb{R} \to \mathbb{R}$를
$$
\lambda(t) = \begin{cases} \exp(-t^{-1}) & (t > 0) \\ 0 & (t \le 0) \end{cases}
$$
로 정한다. 다음이 성립한다.

1. (평평하게 시작하는 함수) $\lambda$는 매끄럽고, 모든 실수 $t$에서 $0 \le \lambda(t) < 1$이며, $\lambda(t) > 0$인 것은 정확히 $t > 0$일 때이다.
2. (범프 함수) $p \in \mathbb{R}^N$이고 $0 < r < s$라 하자. $x \in \mathbb{R}^N$에서 $z = \lVert x - p \rVert^2$으로 쓰자. 모든 $x$에서 $\lambda(s^2 - z) + \lambda(z - r^2) > 0$이고,
   $$
   \beta(x) = \frac{\lambda(s^2 - z)}{\lambda(s^2 - z) + \lambda(z - r^2)}
   $$
   로 정한 $\beta : \mathbb{R}^N \to \mathbb{R}$는 매끄럽다. 모든 $x$에서 $0 \le \beta(x) \le 1$이고, $\beta(x) = 1$인 것은 정확히 $x \in C(p, r)$일 때이며, $\beta(x) = 0$인 것은 정확히 $x \notin B(p, s)$일 때이다. 이 $\beta$를 $C(p, r)$와 $B(p, s)$의 **범프 함수**(bump function)라 한다.
3. (이음 함수) $a < b$인 실수 $a$, $b$에 대하여, 매끄러운 함수 $\sigma : \mathbb{R} \to \mathbb{R}$가 있어 모든 $t$에서 $0 \le \sigma(t) \le 1$이고, $\sigma(t) = 0$인 것은 정확히 $t \le a$일 때이며, $\sigma(t) = 1$인 것은 정확히 $b \le t$일 때이다. 이런 $\sigma$를 $a$에서 $b$까지의 **이음 함수**라 한다.
4. (유한 단위분할) $K \subseteq \mathbb{R}^N$이 콤팩트이고 $q$가 자연수이며 $U_1, \dots, U_q$가 $K \subseteq U_1 \cup \cdots \cup U_q$인 $\mathbb{R}^N$의 열린집합이라 하자. 그러면 매끄러운 함수 $\chi_1, \dots, \chi_q : \mathbb{R}^N \to \mathbb{R}$와 콤팩트 집합 $C_1, \dots, C_q$와 열린집합 $O$가 있어 다음을 만족한다.
   - (i) 모든 $i$와 $x$에서 $0 \le \chi_i(x) \le 1$이고, $C_i \subseteq U_i$이며, $x \notin C_i$이면 $\chi_i(x) = 0$이다.
   - (ii) 모든 $x \in \mathbb{R}^N$에서 $\chi_1(x) + \cdots + \chi_q(x) \le 1$이고, $K \subseteq O$이며, 모든 $x \in O$에서 $\chi_1(x) + \cdots + \chi_q(x) = 1$이다.

   이런 $\chi_1, \dots, \chi_q$를 $U_1, \dots, U_q$에 딸린 $K$의 **매끄러운 단위분할**(smooth partition of unity)이라 한다. 특히 $q = 1$이면, 콤팩트 집합 $K$와 $K \subseteq U$인 열린집합 $U$에 대하여 $K$를 품는 어떤 열린집합 위에서 $1$이고 $U$에 포함된 어떤 콤팩트 집합 밖에서 $0$인 매끄러운 함수 $\chi : \mathbb{R}^N \to [0, 1]$이 있다.
5. (콤팩트 집합에서의 연장) $X \subseteq \mathbb{R}^N$이 콤팩트이고 $f : X \to \mathbb{R}^P$가 매끄러우며 $U$가 $X \subseteq U$인 $\mathbb{R}^N$의 열린집합이라 하자. 그러면 매끄러운 사상 $F : \mathbb{R}^N \to \mathbb{R}^P$와 $U$에 포함된 콤팩트 집합 $C$가 있어, 모든 $x \in X$에서 $F(x) = f(x)$이고 모든 $x \notin C$에서 $F(x) = 0_{\mathbb{R}^P}$이다.
:::

:::english
Let $\lambda(t) = \exp(-t^{-1})$ for $t > 0$ and $\lambda(t) = 0$ for $t \le 0$.

1. (A flat start) $\lambda$ is smooth, $0 \le \lambda(t) < 1$ for all $t$, and $\lambda(t) > 0$ exactly when $t > 0$.
2. (Bump functions) For $p \in \mathbb{R}^N$ and $0 < r < s$, the denominator $\lambda(s^2 - \lVert x - p \rVert^2) + \lambda(\lVert x - p \rVert^2 - r^2)$ is positive everywhere, and the quotient $\beta(x)$ of $\lambda(s^2 - \lVert x - p \rVert^2)$ by it is smooth with values in $[0, 1]$. It equals $1$ exactly on the closed ball $C(p, r)$ and $0$ exactly outside the open ball $B(p, s)$. It is called a **bump function**.
3. (Transition functions) For $a < b$ there is a smooth $\sigma : \mathbb{R} \to \mathbb{R}$ with values in $[0, 1]$ which is $0$ exactly for $t \le a$ and $1$ exactly for $b \le t$.
4. (Finite partitions of unity) Let $K \subseteq \mathbb{R}^N$ be compact and covered by open sets $U_1, \dots, U_q$. There are smooth functions $\chi_1, \dots, \chi_q$ on $\mathbb{R}^N$, compact sets $C_1, \dots, C_q$ and an open set $O$ such that (i) $0 \le \chi_i \le 1$, $C_i \subseteq U_i$, and $\chi_i = 0$ outside $C_i$; (ii) $\chi_1 + \cdots + \chi_q \le 1$ everywhere, $K \subseteq O$, and the sum equals $1$ on $O$. This is a **smooth partition of unity** for $K$ subordinate to $U_1, \dots, U_q$. For $q = 1$ it gives, for $K \subseteq U$, a smooth $\chi : \mathbb{R}^N \to [0, 1]$ which is $1$ on an open set containing $K$ and $0$ outside a compact subset of $U$.
5. (Extension from compact sets) If $X \subseteq \mathbb{R}^N$ is compact, $f : X \to \mathbb{R}^P$ is smooth and $U$ is an open set containing $X$, there are a smooth $F : \mathbb{R}^N \to \mathbb{R}^P$ and a compact $C \subseteq U$ with $F = f$ on $X$ and $F = 0$ outside $C$.
:::

## 직관

다항식은 길이가 양수인 구간에서 줄곧 $0$이면 모든 곳에서 $0$입니다. 매끄러운 함수는 그렇지 않을 수 있습니다. $\lambda$는 $0$까지 줄곧 $0$이다가 $0$을 지나면서 양수가 되는데, 처음에 아주 느리게 자라서 이어진 자리 $0$에서 모든 계의 미분계수가 $0$입니다.

이 함수를 하나 얻으면 나머지는 조립입니다. 두 개를 맞대어 나누면 $0$에서 $1$로 건너가는 이음 함수가 되고, 중심까지의 거리에 쓰면 공 위에서만 켜지는 범프 함수가 됩니다. 단위분할은 콤팩트 집합을 덮는 열린집합마다 나누어 맡을 몫을 정한 것입니다. 점마다 몫의 합이 $1$이므로, 열린집합마다 따로 만든 것을 몫대로 섞으면 매끄러운 하나가 됩니다. (5)의 연장이 그 첫 쓰임입니다.

## 증명

:::idea
(1)은 $t > 0$에서 $\lambda$의 도함수들이 $t^{-1}$의 다항식과 $\lambda$의 곱이라는 것, 그리고 지수함수가 어떤 거듭제곱보다도 빨리 $0$으로 간다는 것에서 나온다. (2), (3)은 분모가 $0$이 아니라는 것만 보면 된다. (4)는 작은 공들의 범프 함수 $\beta_1, \beta_2, \dots$를 $\alpha_j = \beta_j(1 - \beta_1) \cdots (1 - \beta_{j-1})$로 바꾸면 합이 $1 - (1 - \beta_1)(1 - \beta_2) \cdots$가 되어 나눗셈 없이 합이 $1$이 되는 것을 쓴다. (5)는 국소 연장들을 단위분할로 섞는다.
:::

:::hint
(1)에서 $\lambda^{(k)}(t) = Q_k(t^{-1})\lambda(t)$ ($t > 0$)인 다항식 $Q_k$를 $k$에 대한 귀납법으로 찾고, $0$에서의 차분몫을 따로 계산해 보라.
:::

:::hint
(4)에서 $x \in K$가 $j$번째 공의 안쪽에 있으면 $\beta_j(x) = 1$이다. 그때 $(1 - \beta_1(x))(1 - \beta_2(x)) \cdots$는 얼마인가?
:::

:::proof
**(1).** $t > 0$이면 $-t^{-1} < 0$이므로 [[exponential-function|지수함수]]의 (1), (2)에 의해 $0 < \lambda(t) < 1$이다. 부호에 대한 주장은 여기서 나온다.

$0$ 이상인 모든 정수 $k$에 대하여, $\lambda$는 $k$번 미분가능하고 어떤 다항식 꼴의 함수 $Q_k$가 있어 $t > 0$이면 $\lambda^{(k)}(t) = Q_k(t^{-1})\lambda(t)$, $t \le 0$이면 $\lambda^{(k)}(t) = 0$이라는 것을 귀납법으로 보인다. $k = 0$이면 $Q_0 = 1$이다. $k$에서 성립한다고 하자. $t > 0$에서 [[derivative-rules|미분의 규칙]]과 [[chain-rule|연쇄 법칙]]에 의해 $\lambda'(t) = t^{-2}\lambda(t)$이고 $\lambda^{(k)}$는 미분가능하며 그 미분계수는
$$
\begin{aligned}
&-t^{-2}Q_k'(t^{-1})\lambda(t) \\
&\quad + Q_k(t^{-1})t^{-2}\lambda(t)
\end{aligned}
$$
이다. 따라서 $Q_{k+1}(z) = z^2(Q_k(z) - Q_k'(z))$로 두면 된다. $t < 0$이면 둘레에서 $\lambda^{(k)} = 0$이므로 미분계수는 $0$이다. $t = 0$에서 차분몫은 $h < 0$이면 $0$이고 $h > 0$이면
$$
h^{-1}\lambda^{(k)}(h) = h^{-1}Q_k(h^{-1})\exp(-h^{-1})
$$
이다. 오른쪽은 $h^{-j}\exp(-h^{-1})$ ($j$는 자연수) 꼴의 상수배를 유한 개 더한 것이므로 [[limits-of-exponential-logarithm-and-powers|지수함수, 로그, 거듭제곱의 극한]]의 (7)에 의해 $h$가 $0^+$로 갈 때 $0$으로 수렴한다. 따라서 $\lambda^{(k)}$는 $0$에서 미분가능하고 미분계수는 $0$이다. 그러므로 $\lambda$는 $k + 1$번 미분가능하고 $k + 1$에서의 주장이 성립한다. $\lambda$는 무한 번 미분가능하므로 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (8)의 (i)에 의해 매끄럽다.

**(2).** $s^2 - z \le 0$이고 $z - r^2 \le 0$이면 $s^2 \le z \le r^2$이 되어 $r < s$에 어긋난다. 따라서 두 수 가운데 하나는 양수이고 (1)에 의해 분모는 양수이다. $x$에서의 값이 $(x_1 - p_1)^2 + \cdots + (x_N - p_N)^2$인 함수는 좌표 함수의 곱과 합이므로 매끄럽고, 앞 항목의 (8)의 (ii)와 (4)에 의해 $\beta$는 매끄럽다. 분자와 분모에서 $\lambda$의 두 값은 $0$ 이상이므로 $0 \le \beta(x) \le 1$이다. $\beta(x) = 1$인 것은 정확히 $\lambda(z - r^2) = 0$, 곧 $z \le r^2$일 때이고, $\beta(x) = 0$인 것은 정확히 $\lambda(s^2 - z) = 0$, 곧 $s^2 \le z$일 때이다.

**(3).** $\sigma(t) = \lambda(t - a)\bigl(\lambda(t - a) + \lambda(b - t)\bigr)^{-1}$로 둔다. $t \le a$이고 $b \le t$일 수는 없으므로 분모는 양수이고, (2)에서와 같이 $\sigma$는 매끄러우며 $0$ 이상 $1$ 이하이다. $\sigma(t) = 0$인 것은 정확히 $t \le a$일 때이고, $\sigma(t) = 1$인 것은 정확히 $\lambda(b - t) = 0$, 곧 $b \le t$일 때이다.

**(4).** $K = \emptyset$이면 모든 $\chi_i = 0$, $C_i = \emptyset$, $O = \emptyset$으로 둔다. $K \ne \emptyset$이라 하자. 열린 공 $B(x, r)$ 가운데 $x \in K$이고 어떤 $i$에서 $C(x, 2r) \subseteq U_i$인 것 전체의 족은 $K$를 덮는다. $x \in K$이면 $x \in U_i$인 $i$와 $B(x, \delta) \subseteq U_i$인 $\delta > 0$이 있고, $r = \delta/3$으로 두면 $C(x, 2r) \subseteq B(x, \delta)$이기 때문이다. [[compact-space|콤팩트 공간]]의 (3)에 의해 그 가운데 유한 개 $B(x_1, r_1), \dots, B(x_M, r_M)$이 $K$를 덮는다. $j$마다 $C(x_j, 2r_j) \subseteq U_i$인 가장 작은 $i$를 $i(j)$라 하고, $C(x_j, r_j)$와 $B(x_j, 2r_j)$의 (2)의 범프 함수를 $\beta_j$라 하자.
$$
\alpha_j = \beta_j(1 - \beta_1) \cdots (1 - \beta_{j-1})
$$
로 둔다($\alpha_1 = \beta_1$). $\alpha_j$는 매끄럽고 $0$ 이상 $1$ 이하이며 $C(x_j, 2r_j)$ 밖에서 $0$이다. $j$에 대한 귀납법으로
$$
\begin{aligned}
&\alpha_1 + \cdots + \alpha_j \\
&\quad = 1 - (1 - \beta_1) \cdots (1 - \beta_j)
\end{aligned}
$$
이다. $j = 1$이면 분명하고, $j$에서 성립하면 $\alpha_{j+1} = \beta_{j+1}(1 - \beta_1) \cdots (1 - \beta_j)$를 더해 $j + 1$에서의 등식을 얻는다. 따라서 $\alpha_1 + \cdots + \alpha_M \le 1$이고, 어떤 $j$에서 $\beta_j(x) = 1$이면 이 합은 $x$에서 $1$이다.

$i(j) = i$인 $j$에 대한 $\alpha_j$의 합을 $\chi_i$(그런 $j$가 없으면 $0$), 그런 $j$에 대한 $C(x_j, 2r_j)$의 합집합을 $C_i$라 하고, $O = B(x_1, r_1) \cup \cdots \cup B(x_M, r_M)$으로 둔다. 닫힌 공은 콤팩트이므로([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)) 콤팩트 공간의 (6)에 의해 $C_i$는 콤팩트이고 $C_i \subseteq U_i$이다. $\alpha_j \ge 0$이므로 $0 \le \chi_i \le \alpha_1 + \cdots + \alpha_M \le 1$이다. $j$마다 $i(j)$가 하나이므로 $\chi_1 + \cdots + \chi_q = \alpha_1 + \cdots + \alpha_M$이다. $x \in O$이면 어떤 $j$에서 $\beta_j(x) = 1$이므로 이 합은 $1$이다. $q = 1$인 경우가 마지막 문장이다.

**(5).** $X = \emptyset$이면 $F = 0_{\mathbb{R}^P}$, $C = \emptyset$으로 둔다. $X \ne \emptyset$이라 하자. $U$에 포함된 열린집합 $W$ 가운데, $W \cap X$에서 $f$와 같은 매끄러운 사상 $W \to \mathbb{R}^P$가 있는 것 전체의 족은 $X$를 덮는다(연장의 정의역을 $U$와의 교집합으로 줄인다). 그 가운데 유한 개 $W_1, \dots, W_q$가 $X$를 덮고, $i = 1, \dots, q$에서 그런 사상 $F_i : W_i \to \mathbb{R}^P$를 하나씩 잡는다(유한 번의 선택이다). $W_1, \dots, W_q$에 딸린 $X$의 단위분할 $\chi_1, \dots, \chi_q$와 (4)의 콤팩트 집합 $C_1, \dots, C_q$를 잡고, $x \in W_i$에서의 값이 $\chi_i(x)F_i(x)$이고 $x \notin W_i$에서의 값이 $0_{\mathbb{R}^P}$인 사상을 $G_i : \mathbb{R}^N \to \mathbb{R}^P$라 하자. $G_i$는 열린집합 $W_i$ 위에서 매끄러운 사상의 곱이고, 열린집합 $\mathbb{R}^N - C_i$ 위에서 $0$이며($C_i$는 콤팩트이므로 닫혀 있다), $C_i \subseteq W_i$이므로 두 열린집합이 $\mathbb{R}^N$을 덮는다. 앞 항목의 (7)에 의해 $G_i$는 매끄럽다. $F = G_1 + \cdots + G_q$, $C = C_1 \cup \cdots \cup C_q$로 둔다. $x \notin C$이면 $F(x) = 0_{\mathbb{R}^P}$이다. $x \in X$이면 모든 $i$에서 $G_i(x) = \chi_i(x)f(x)$이다. $x \in W_i$이면 $F_i(x) = f(x)$이고, $x \notin W_i$이면 양쪽이 $0_{\mathbb{R}^P}$이기 때문이다. 따라서 $F(x) = (\chi_1(x) + \cdots + \chi_q(x))f(x) = f(x)$이다.
:::

## 예시와 반례

:::example[두 구간에 나누어 맡기기]
$N = 1$이고 $K = \{te_1 : 0 \le t \le 1\}$, $U_1 = \{te_1 : t < 2/3\}$, $U_2 = \{te_1 : 1/3 < t\}$라 합시다. $1/3$보다 조금 큰 $a = 4/9$와 $2/3$보다 조금 작은 $b = 5/9$에서의 이음 함수 $\sigma$를 잡으면 $1 - \sigma(t)$는 $t \ge 5/9$에서, $\sigma(t)$는 $t \le 4/9$에서 $0$입니다. 두 함수의 합은 늘 $1$입니다. 여기에 $K$의 근방에서 $1$이고 어떤 콤팩트 집합 밖에서 $0$인 매끄러운 함수를 곱하면 $U_1$, $U_2$에 딸린 $K$의 단위분할이 됩니다. $0 \le t \le 1$에서 두 함수가 함께 양수인 것은 $4/9 < t < 5/9$일 때뿐입니다.
:::

:::counterexample[닫혀 있지 않은 집합에서는 연장할 수 없는 매끄러운 함수]
$X = \{te_1 : t > 0\} \subseteq \mathbb{R}^1$ 위에서 $f(te_1) = t^{-1}$은 매끄럽지만, $\mathbb{R}^1$ 전체의 연속함수로 늘릴 수도 없습니다. 연속함수는 콤팩트 집합 $\{te_1 : 0 \le t \le 1\}$ 위에서 유계인데 $f$는 $0 < t \le 1$에서 유계가 아니기 때문입니다. (5)의 콤팩트 가정은 점마다 있는 연장을 유한 개로 줄이는 데 쓰입니다.
:::

:::remark[테일러 다항식이 알아채지 못하는 함수]
$\lambda$의 $0$에서의 모든 계의 미분계수는 $0$입니다. 그래서 $0$에서의 테일러 다항식은 차수와 상관없이 모두 $0$이지만, $t > 0$에서 $\lambda(t) > 0$입니다. 매끄러운 함수는 한 점에서의 미분계수들로 그 점의 둘레에서 정해지지 않습니다.
:::

## 확인 질문

:::check[$K$가 공집합이 아닐 때 (4)의 합 $\chi_1 + \cdots + \chi_q$가 $\mathbb{R}^N$ 전체에서 $1$일 수 있는가?]
없습니다. 합이 $1$인 점에서는 어떤 $\chi_i$가 $0$이 아니므로 그 점은 $C_1 \cup \cdots \cup C_q$에 듭니다. 이 합집합은 콤팩트이고 $\mathbb{R}^N$은 콤팩트가 아니므로 합집합 밖의 점이 있고, 그 점에서 합은 $0$입니다.
:::

:::check[(2)의 $\beta$에서 $r = s$로 두면 무엇이 잘못되는가?]
$\lVert x - p \rVert = r$인 점에서 두 $\lambda$의 값이 모두 $\lambda(0) = 0$이어서 분모가 $0$입니다. 또 닫힌 공에서 $1$이고 같은 반지름의 열린 공 밖에서 $0$이어야 하므로 경계의 점에서 두 요구가 부딪칩니다. $1$에서 $0$으로 건너갈 틈 $r < s$가 필요합니다.
:::
