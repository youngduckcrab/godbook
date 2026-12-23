---
title: 옮긴 보간 등식
title_en: An Interpolation Identity with a Unit Shift
aliases: [하나씩 민 차의 곱에 관한 등식, 차의 비의 합, 라그랑주 보간에서 나오는 등식, shifted interpolation identity, Lagrange interpolation identity]
kind: lemma
field: ring-theory
msc: ["05E10", "13", "26C"]
level: undergrad
summary: "서로 다른 실수 l₁, …, l_m 에서, l_i 에 다른 l_j 와의 차를 1 만큼 줄인 비 (l_i − 1 − l_j)/(l_i − l_j) 를 모두 곱해 i 에 걸쳐 더하면 l₁ + ⋯ + l_m 에서 m(m − 1)/2 를 뺀 수가 된다. 차수가 m 보다 작은 다항식이 m개의 점의 값으로 정해진다는 것에서 나온다."
requires: [set, function, finite-set, number-of-elements-is-unique, mathematical-induction, real-number-arithmetic, ring, ring-examples, integral-domain, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, factor-theorem-for-polynomials]
proof: full
sources:
  - ref: ciocan-fontanine-weighted-hook-length
    loc: "번호 없는 절 Introduction 의 식 (BRHL), p. 1, 식 (WHL)과 그 뒤의 문단, p. 2; 3.1. Main theorem, Theorem 2 의 (a), p. 6; 3.2. The q-version, Corollary 3 과 그 증명, pp. 7–8"
    checked: original
    note: "출처는 훅 길이 공식이 훅 길이의 비의 곱을 더하면 1 이 된다는 등식 (BRHL)과 같은 말이라 하고, 그것에 무게를 붙인 (WHL)의 특수한 경우(계단 모양 그림)를 키릴로프가 라그랑주 보간으로 증명했다고 적는다. Theorem 2 의 (a)는 (WHL)을 변수에 대한 유리식의 등식으로 적은 것이고, Corollary 3 의 증명은 그것을 계단 모양 그림에서 쓰면서 무게를 두 수열 X_i, Y_i 의 차로 둔다. 같은 대입에서 q의 거듭제곱 대신 수를 그대로 쓰고 X_i = l_i, Y_0 = 0, Y_i = l_i + 1 로 두면 (1)이 된다. 출처는 전단사와 확률 논법으로 증명하고, 이 항목은 라그랑주 보간으로 증명한다."
  - ref: treil-linear-algebra-done-wrong
    loc: "8장 Dual spaces and tensors, 1절 Dual spaces, 1.4.2 Lagrange interpolation, pp. 223–224"
    checked: original
    note: "출처는 서로 다른 점 n + 1 개에서의 값으로 차수가 n 이하인 다항식이 하나로 정해지고 라그랑주 보간 공식으로 주어진다는 것을 쌍대기저로 보인다. 이 항목의 증명의 둘째 걸음이 같은 공식을 점 m 개에서 쓰고, 근거는 다항식의 근의 개수이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$m$을 $1$ 이상인 정수라 하고, $l_1, \dots, l_m$을 서로 다른 실수라 하자. $J = \{1, \dots, m\}$으로 두고, $\prod_{j \in J - \{i\}}$는 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]], $\sum_{i=1}^{m}$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다. $i \in J$마다
$$
w_i = l_i \prod_{j \in J - \{i\}} \frac{l_i - 1 - l_j}{l_i - l_j}
$$
로 둔다.

1. (합) 다음이 성립한다.
   $$
   \sum_{i=1}^{m} w_i = \sum_{i=1}^{m} l_i - \frac{m(m-1)}{2}
   $$
2. ($0$인 항) $w_i = 0$인 것은 정확히 $l_i = 0$이거나 $l_j = l_i - 1$인 $j \in J$가 있을 때이다.
3. ($m = 1$) $m = 1$이면 $w_1 = l_1$이고 (1)의 두 쪽은 $l_1$이다.
:::

:::english
Let $m \ge 1$ be an integer and let $l_1, \dots, l_m$ be distinct real numbers. Put $J = \{1, \dots, m\}$. Here $\prod_{j \in J - \{i\}}$ is the product over a finite set and $\sum_{i=1}^{m}$ is a finite sum. For each $i \in J$ let
$$
w_i = l_i \prod_{j \in J - \{i\}} \frac{l_i - 1 - l_j}{l_i - l_j}.
$$

1. (Sum) The following holds.
   $$
   \sum_{i=1}^{m} w_i = \sum_{i=1}^{m} l_i - \frac{m(m-1)}{2}
   $$
2. (Vanishing terms) $w_i = 0$ if and only if $l_i = 0$ or there is $j \in J$ with $l_j = l_i - 1$.
3. (The case $m = 1$) If $m = 1$, then $w_1 = l_1$ and both sides of (1) are $l_1$.
:::

## 직관

$m \ge 2$이면 왼쪽의 항에는 $l_i - l_j$로 나누는 곳이 있고 오른쪽에는 없습니다. 항을 하나씩 보면 $l_i$와 $l_j$가 가까울 때 아주 커질 수 있는데, 모두 더하면 큰 부분이 서로 지워지고 $l_1, \dots, l_m$의 일차식만 남습니다.

이런 일이 생기는 까닭은 왼쪽이 다항식 하나의 계수에 $-1$을 곱한 것이기 때문입니다. 점 $m$개에서 값을 정해 주면 차수가 $m$보다 작은 다항식이 하나로 정해지고, 그 $X^{m-1}$의 계수는 값을 차의 곱으로 나누어 더한 것입니다. 거꾸로 다항식을 먼저 알고 있으면 이 합은 계수를 읽는 것으로 끝납니다.

그래서 할 일은 $l_i$에서의 값이 부호를 빼고 분자와 같은, 차수가 작은 다항식을 찾는 것입니다. $l_1, \dots, l_m$을 근으로 하는 다항식 $G$를 한 칸 민 것에 $X$를 곱하면 값은 맞지만 차수가 $m + 1$입니다. $G$의 배수를 더하거나 빼도 $l_i$에서의 값은 달라지지 않으므로, 그것으로 차수를 낮춥니다.

$l_1, \dots, l_m$이 모두 $0$ 이상인 정수이면, $w_i = 0$인 것은 $l_i - 1$이 음수이거나 다른 $l_j$와 겹칠 때입니다. 곧 $l_i$를 $1$ 줄여도 여전히 서로 다른 $0$ 이상의 정수들이 되는 $i$만 합에 들어옵니다.

## 증명

:::idea
$G = \prod_j (X - l_j)$와 $H = \prod_j (X - 1 - l_j)$로 $W = X(H - G) + mG$를 만들면, $W$는 차수가 $m$보다 작고 $l_i$에서의 값이 $w_i$의 분자에 $-1$을 곱한 것이다. $W$의 $X^{m-1}$의 계수를 두 가지로 구한다.
:::

:::hint
$m$을 하나 늘릴 때 $W$가 어떻게 바뀌는지 식으로 써 보면, 계수를 귀납법으로 구할 수 있다.
:::

:::proof
$\mathbb{R}$는 정역이다([[integral-domain|정역]]의 (2)). [[polynomial-ring|다항식환]] $\mathbb{R}[X]$에서 셈한다. $1 \le n \le m$인 정수 $n$에 대하여
$$
\begin{aligned}
G_n &= (X - l_1) \cdots (X - l_n), \\
H_n &= (X - 1 - l_1) \cdots (X - 1 - l_n), \\
K_n &= X(H_n - G_n), \\
W_n &= K_n + nG_n
\end{aligned}
$$
으로 둔다.

**첫째 걸음.** $k \ge n$이면 $\operatorname{coef}_k(W_n) = 0$이고
$$
\begin{aligned}
&\operatorname{coef}_{n-1}(W_n) \\
&\quad = \frac{n(n-1)}{2} - (l_1 + \cdots + l_n)
\end{aligned}
$$
임을 $n$에 대한 귀납으로 보인다. $n = 1$이면 $H_1 - G_1 = -1$이므로 $W_1 = -X + (X - l_1) = -l_1$이고 맞다.

$n < m$이고 $n$에서 성립한다고 하자. $l = l_{n+1}$로 쓰면 $G_{n+1} = (X - l)G_n$이고 $H_{n+1} = (X - l)H_n - H_n$이다. $XH_n = K_n + XG_n$이므로
$$
\begin{aligned}
K_{n+1} &= (X - l)K_n - XH_n \\
&= (X - l - 1)K_n - XG_n
\end{aligned}
$$
이다. 여기에 $(n + 1)G_{n+1} = (n + 1)(X - l)G_n$을 더하면
$$
\begin{aligned}
&W_{n+1} \\
&= (X - l - 1)K_n \\
&\quad + \bigl(nX - (n + 1)l\bigr)G_n \\
&= (X - l - 1)(K_n + nG_n) \\
&\quad + (n - l)G_n \\
&= (X - l - 1)W_n + (n - l)G_n
\end{aligned}
$$
이다. $G_n$은 차수가 $n$인 모닉 다항식이고([[degree-of-a-polynomial|다항식의 차수]]의 (2), (5)), 귀납 가정에 의해 $W_n$은 $0$이거나 차수가 $n - 1$ 이하이다. 따라서 $k \ge n + 1$이면 $\operatorname{coef}_k(W_{n+1}) = 0$이다. 다항식환의 (2), (3)의 (iii), (4)의 (i)에 의해
$$
\begin{aligned}
&\operatorname{coef}_n(W_{n+1}) \\
&\quad = \operatorname{coef}_{n-1}(W_n) + (n - l) \\
&\quad = \frac{n(n-1)}{2} + n \\
&\qquad - (l_1 + \cdots + l_n) - l_{n+1}
\end{aligned}
$$
이다. $\frac{n(n-1)}{2} + n = \frac{(n+1)n}{2}$이므로 $n + 1$에서도 성립한다.

**둘째 걸음.** $i \in J$마다 $d_i = \prod_{j \in J - \{i\}} (l_i - l_j)$로 둔다. $l_1, \dots, l_m$이 서로 다르고 $\mathbb{R}$가 정역이므로 $d_i \ne 0$이다(가환환 값의 유한집합 위의 곱의 (8)). $W = W_m$이라 하고
$$
L = \sum_{i=1}^{m} \frac{W(l_i)}{d_i} \prod_{j \in J - \{i\}} (X - l_j)
$$
로 둔다. 가환환 값의 유한집합 위의 곱의 (10)의 (i)에 의해 각 곱은 차수가 $m - 1$인 모닉 다항식이므로, $L$은 $0$이거나 차수가 $m - 1$ 이하이고 $\operatorname{coef}_{m-1}(L) = \sum_{i=1}^{m} W(l_i)/d_i$이다. $k \in J$라 하자. $i \ne k$이면 $\prod_{j \in J - \{i\}} (l_k - l_j)$에는 $j = k$인 인수 $0$이 있고, $i = k$이면 이 곱은 $d_k$이다. 따라서 $L(l_k) = W(l_k)$이다. 첫째 걸음에 의해 $W$도 $0$이거나 차수가 $m - 1$ 이하이고, 두 다항식은 서로 다른 $m$개의 점에서 값이 같다. [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (5)에 의해 $W = L$이다. $X^{m-1}$의 계수를 견주면
$$
\sum_{i=1}^{m} \frac{W(l_i)}{d_i} = \frac{m(m-1)}{2} - \sum_{i=1}^{m} l_i
$$
이다.

**(1)** $G_m(l_i) = 0$이므로 [[evaluation-homomorphism|대입 준동형]]의 (2)에 의해
$$
\begin{aligned}
W(l_i) &= l_i\,H_m(l_i) \\
&= l_i \prod_{j \in J} (l_i - 1 - l_j) \\
&= -l_i \prod_{j \in J - \{i\}} (l_i - 1 - l_j)
\end{aligned}
$$
이다. 마지막 등식은 $j = i$인 인수 $-1$을 떼어 낸 것이다(가환환 값의 유한집합 위의 곱의 (6)의 (iii)). 비의 곱은 분자의 곱을 분모의 곱으로 나눈 것이므로(같은 항목의 (4)의 (i)) $W(l_i)/d_i = -w_i$이다. 둘째 걸음의 식에 $-1$을 곱하면 (1)이다.

**(2)** 정역에서 유한 개의 곱이 $0$인 것은 정확히 인수 가운데 $0$이 있을 때이다(같은 항목의 (8)). $j \ne i$에서 $(l_i - 1 - l_j)/(l_i - l_j) = 0$인 것은 정확히 $l_j = l_i - 1$일 때이고, $j = i$이면 $l_j = l_i - 1$일 수 없다.

**(3)** $m = 1$이면 $J - \{1\} = \emptyset$이고 빈 집합 위의 곱은 $1$이다.
:::

## 예시와 반례

:::example[세 수로 확인하기]
$l_1 = 4$, $l_2 = 2$, $l_3 = 1$이면
$$
\begin{aligned}
w_1 &= 4 \cdot \frac{1}{2} \cdot \frac{2}{3} = \frac{4}{3}, \\
w_2 &= 2 \cdot \frac{-3}{-2} \cdot \frac{0}{1} = 0, \\
w_3 &= 1 \cdot \frac{-4}{-3} \cdot \frac{-2}{-1} = \frac{8}{3}
\end{aligned}
$$
입니다. 합은 $4$이고, 오른쪽도 $7 - 3 = 4$입니다. $l_2 - 1 = l_3$이므로 (2)에 의해 $w_2 = 0$입니다.
:::

:::example[정수가 아니어도 된다]
$l_1 = \frac{1}{2}$, $l_2 = 0$이면 $w_1 = \frac{1}{2} \cdot \frac{-1/2}{1/2} = -\frac{1}{2}$이고 $w_2 = 0$입니다. 합은 $-\frac{1}{2}$이고 오른쪽은 $\frac{1}{2} - 1 = -\frac{1}{2}$입니다. 이 예에서는 항과 합이 음수입니다.
:::

:::counterexample[같은 수가 있으면 식을 쓸 수 없다]
$l_1 = l_2$이면 $w_1$의 분모에 $l_1 - l_2 = 0$이 있습니다. 증명에서는 $d_i \ne 0$이라는 것과, $W$와 $L$이 서로 다른 $m$개의 점에서 같다는 것이 이 가정을 씁니다.
:::

:::counterexample[앞의 인수 l_i 를 빼면 합은 m 이다]
$l_1 = 3$, $l_2 = 1$에서 $w_i$의 앞에 곱한 $l_i$를 빼고 더하면 $\frac{1}{2} + \frac{-3}{-2} = 2$입니다. (1)의 오른쪽 $4 - 1 = 3$이 아닙니다. $l_i$를 곱하지 않은 합은 언제나 $m$입니다. $H_m - G_m$에 둘째 걸음과 같은 셈을 하면 되고, 그 $X^{m-1}$의 계수는 $-m$입니다.
:::

## 확인 질문

:::check[l 이 m − 1, m − 2, …, 0 이면 합은 얼마인가요?]
$0$입니다. $l_1 + \cdots + l_m = \frac{m(m-1)}{2}$이므로 (1)의 오른쪽이 $0$입니다. (2)로 보아도 마지막 수는 $0$이고, 다른 수에서 $1$을 빼면 목록의 다음 수가 되므로 모든 항이 $0$입니다.
:::

:::check[1 대신 0 이 아닌 실수 t 만큼 밀면 합은 어떻게 되나요?]
$l_1 + \cdots + l_m - t \cdot \frac{m(m-1)}{2}$입니다. $l_i$를 모두 $t$로 나눈 수들에 (1)을 쓰고 $t$를 곱하면 됩니다. 분자와 분모를 함께 $t$로 나누어도 비는 그대로이기 때문입니다.
:::

:::check[l₁ 과 l₂ 가 아주 가까우면 항도 합도 커지나요?]
$m = 2$이고 $l_1 = 1 + h$, $l_2 = 1$($h \ne 0$)이면 $w_1 = (1 + h)\frac{h - 1}{h}$이고 $w_2 = \frac{-1 - h}{-h} = \frac{1 + h}{h}$입니다. $h$가 $0$에 가까우면 두 항의 크기는 커지지만 부호가 반대이고, 합은 $\frac{(1 + h)h}{h} = 1 + h$입니다. (1)의 오른쪽 $(2 + h) - 1$과 같습니다.
:::
