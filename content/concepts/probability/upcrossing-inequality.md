---
title: 상향 교차 부등식
title_en: Upcrossing Inequality
aliases: [두브의 상향 교차 부등식, 상향 교차의 횟수, 올라감의 횟수, Doob's upcrossing inequality, upcrossing lemma, number of upcrossings]
kind: theorem
field: probability
msc: ["60G42"]
level: undergrad
summary: "실수의 열이 a 이하에서 b 이상으로 올라간 횟수를 센다. 하방 마팅게일과 상방 마팅게일에서 이 횟수의 평균을 마지막 시각의 값의 평균으로 누르고, 모든 유리수 a < b 에서 횟수가 유계인 것이 실수의 열이 수렴하거나 ±∞ 로 발산하는 것과 같음을 증명한다."
requires: [martingale-on-a-path-space, expectation-on-a-path-space, path-space-over-countable-times, finite-martingale, limit-of-sequence, rationals-are-dense, least-upper-bound-property, upper-bound-and-supremum, indicator-function, well-ordering-principle]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "4장 4절, Lemma 4.1 (p.108–109), Lemma 4.2 (p.108)"
    checked: original
    note: "Lemma 4.1 은 상방 마팅게일의 상향 교차 부등식이고 (2)의 (ii)에 해당한다. 출처는 횟수를 멈춤 시각의 열로 정한다. 이 항목은 0 과 1 의 두 상태를 오가는 규칙으로 정하고, 출처의 정의처럼 차례로 고른 시각으로 세는 것과 같다는 것을 (1)의 (i)에서 보인다. Lemma 4.2 는 (3)이다."
  - ref: mathlib4-martingales-and-concentration
    loc: "Upcrossing.lean:415, Upcrossing.lean:682"
    checked: original
    note: "415 는 상향 교차의 횟수의 정의이고 682 는 하방 마팅게일의 부등식 (b − a)·𝔼[U] ≤ 𝔼[(f_N − a)⁺] 이다. 증명은 값을 양의 부분으로 바꾸어 교차하지 않는 동안의 증분을 버린다. 이 항목의 (2)의 (i)에는 처음 시각의 항이 남아 있다."
  - ref: afp-markov-chains-and-martingales
    loc: "Upcrossing.thy:444"
    checked: original
    note: "하방 마팅게일의 상향 교차 부등식의 형식화된 진술과 증명이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\Omega$, $P$, $\{0, \dots, n\}$의 함수, 하방 마팅게일과 상방 마팅게일, $z^+ = \max\{z, 0\}$은 [[martingale-on-a-path-space|무한 시각의 마팅게일]]의 것이다. 실수 $z$에 대하여 $z^- = \max\{-z, 0\}$으로 쓴다. $a$, $b$는 $a < b$인 실수이고 $N$은 $0$ 이상인 정수이다.

**상향 교차의 횟수.** $x_0, \dots, x_N$을 실수의 열이라 하자. $H_0, \dots, H_N \in \{0, 1\}$을 차례로 다음과 같이 정한다. $x_0 \le a$이면 $H_0 = 1$, 아니면 $H_0 = 0$이다. $1 \le i \le N$일 때

- $H_{i-1} = 0$이면, $x_i \le a$일 때 $H_i = 1$, 아닐 때 $H_i = 0$이다.
- $H_{i-1} = 1$이면, $x_i \ge b$일 때 $H_i = 0$, 아닐 때 $H_i = 1$이다.

$H_i = 1$은 $a$ 이하로 내려간 뒤 아직 $b$ 이상으로 올라오지 않았다는 뜻이다. $H_{i-1} = 1$이고 $H_i = 0$인 $i \in \{1, \dots, N\}$의 개수를 이 열의 $[a, b]$ **상향 교차**(upcrossing)의 횟수라 하고 $U_N[a, b]$로 쓴다. $U_0[a, b] = 0$이다. $H_i$는 $x_0, \dots, x_i$만으로 정해지므로, 무한한 열 $(x_n)_{n \ge 0}$에서도 $H_n$과 $U_N[a, b]$를 같은 방법으로 정하고 $U_N[a, b]$는 $N$이 커질 때 줄지 않는다.

다음이 성립한다.

1. (열 하나에서) $x_0, \dots, x_N$이 실수의 열이고 $k$가 자연수라 하자.
   - (i) $U_N[a, b] \ge k$인 것은 정확히 $0 \le s_1 < t_1 < s_2 < t_2 < \dots < s_k < t_k \le N$이고 모든 $j$에서 $x_{s_j} \le a$, $x_{t_j} \ge b$인 정수 $s_1, t_1, \dots, s_k, t_k$가 있을 때이다.
   - (ii) $y_i = (x_i - a)^+$로 두면
     $$
     \begin{aligned}
     &(b - a)\,U_N[a, b] \\
     &\quad \le \sum_{i=1}^{N} H_{i-1}\,(y_i - y_{i-1})
     \end{aligned}
     $$
     이고
     $$
     \begin{aligned}
     &(b - a)\,U_N[a, b] \\
     &\quad \le \sum_{i=1}^{N} H_{i-1}\,(x_i - x_{i-1}) \\
     &\qquad + (x_N - a)^-
     \end{aligned}
     $$
     이다.
2. (상향 교차 부등식) $(M_n)_{n \ge 0}$이 $\Omega$ 위의 실수값 함수의 열이고 $M_n$이 $\{0, \dots, n\}$의 함수일 때, $x$에서의 값이 열 $M_0(x), \dots, M_N(x)$의 $U_N[a, b]$인 함수를 $U_N^M[a, b]$라 하자. 이것은 값이 $0$ 이상 $N$ 이하인 $\{0, \dots, N\}$의 함수이다.
   - (i) $(M_n)$이 하방 마팅게일이면
     $$
     \begin{aligned}
     &(b - a)\,\mathbb{E}(U_N^M[a, b]) \\
     &\quad \le \mathbb{E}\bigl((M_N - a)^+\bigr) \\
     &\qquad - \mathbb{E}\bigl((M_0 - a)^+\bigr)
     \end{aligned}
     $$
     이다.
   - (ii) $(M_n)$이 상방 마팅게일이면
     $$
     \begin{aligned}
     &(b - a)\,\mathbb{E}(U_N^M[a, b]) \\
     &\quad \le \mathbb{E}\bigl((M_N - a)^-\bigr)
     \end{aligned}
     $$
     이다. 특히 모든 $M_n \ge 0$이고 $a \ge 0$이면 $(b - a)\,\mathbb{E}(U_N^M[a, b]) \le a$이다.
3. (수렴의 판정) $(x_n)_{n \ge 0}$이 실수열이라 하자. 모든 실수 $K$에 대하여 $x_n \ge K$가 어떤 번호부터 언제나 성립하면 $x_n$이 $\infty$로 발산한다고 하고, $(-x_n)$이 $\infty$로 발산하면 $x_n$이 $-\infty$로 발산한다고 하자. $(x_n)$이 실수로 수렴하거나 $\infty$나 $-\infty$로 발산하는 것은 정확히, $a < b$인 모든 유리수 $a$, $b$에서 $\{U_N[a, b] : N \ge 0\}$이 위로 유계일 때이다.
:::

:::english
$\Omega$, $P$, functions of $\{0, \dots, n\}$, submartingales, supermartingales and $z^+ = \max\{z, 0\}$ are as in the entry on martingales on a path space. For a real number $z$ we write $z^- = \max\{-z, 0\}$. $a$, $b$ are real numbers with $a < b$, and $N$ is a nonnegative integer.

**Number of upcrossings.** Let $x_0, \dots, x_N$ be a sequence of real numbers. Define $H_0, \dots, H_N \in \{0, 1\}$ successively as follows. $H_0 = 1$ if $x_0 \le a$, and $H_0 = 0$ otherwise. For $1 \le i \le N$:

- if $H_{i-1} = 0$, then $H_i = 1$ when $x_i \le a$ and $H_i = 0$ otherwise;
- if $H_{i-1} = 1$, then $H_i = 0$ when $x_i \ge b$ and $H_i = 1$ otherwise.

$H_i = 1$ means that the sequence has gone down to $a$ or below and has not yet come up to $b$ or above. The number of $i \in \{1, \dots, N\}$ with $H_{i-1} = 1$ and $H_i = 0$ is called the number of **upcrossings** of $[a, b]$ by the sequence and written $U_N[a, b]$. $U_0[a, b] = 0$. Since $H_i$ is determined by $x_0, \dots, x_i$ alone, $H_n$ and $U_N[a, b]$ are defined in the same way for an infinite sequence $(x_n)_{n \ge 0}$, and $U_N[a, b]$ does not decrease as $N$ grows.

The following hold.

1. (For one sequence) Let $x_0, \dots, x_N$ be a sequence of real numbers and $k$ a natural number.
   - (i) $U_N[a, b] \ge k$ exactly when there are integers $s_1, t_1, \dots, s_k, t_k$ with $0 \le s_1 < t_1 < s_2 < t_2 < \dots < s_k < t_k \le N$ and $x_{s_j} \le a$, $x_{t_j} \ge b$ for every $j$.
   - (ii) With $y_i = (x_i - a)^+$,
     $$
     \begin{aligned}
     &(b - a)\,U_N[a, b] \\
     &\quad \le \sum_{i=1}^{N} H_{i-1}\,(y_i - y_{i-1})
     \end{aligned}
     $$
     and
     $$
     \begin{aligned}
     &(b - a)\,U_N[a, b] \\
     &\quad \le \sum_{i=1}^{N} H_{i-1}\,(x_i - x_{i-1}) \\
     &\qquad + (x_N - a)^-.
     \end{aligned}
     $$
2. (Upcrossing inequality) For a sequence $(M_n)_{n \ge 0}$ of real-valued functions on $\Omega$ with $M_n$ a function of $\{0, \dots, n\}$, let $U_N^M[a, b]$ be the function whose value at $x$ is $U_N[a, b]$ for the sequence $M_0(x), \dots, M_N(x)$. It is a function of $\{0, \dots, N\}$ with values between $0$ and $N$.
   - (i) If $(M_n)$ is a submartingale, then
     $$
     \begin{aligned}
     &(b - a)\,\mathbb{E}(U_N^M[a, b]) \\
     &\quad \le \mathbb{E}\bigl((M_N - a)^+\bigr) \\
     &\qquad - \mathbb{E}\bigl((M_0 - a)^+\bigr).
     \end{aligned}
     $$
   - (ii) If $(M_n)$ is a supermartingale, then
     $$
     \begin{aligned}
     &(b - a)\,\mathbb{E}(U_N^M[a, b]) \\
     &\quad \le \mathbb{E}\bigl((M_N - a)^-\bigr).
     \end{aligned}
     $$
     In particular, if every $M_n \ge 0$ and $a \ge 0$, then $(b - a)\,\mathbb{E}(U_N^M[a, b]) \le a$.
3. (A criterion for convergence) Let $(x_n)_{n \ge 0}$ be a sequence of real numbers. Say that $x_n$ diverges to $\infty$ if for every real number $K$ the inequality $x_n \ge K$ holds always from some index on, and that $x_n$ diverges to $-\infty$ if $(-x_n)$ diverges to $\infty$. Then $(x_n)$ converges to a real number or diverges to $\infty$ or $-\infty$ exactly when, for all rational numbers $a < b$, the set $\{U_N[a, b] : N \ge 0\}$ is bounded above.
:::

## 직관

수열이 수렴하지 않으면 어떤 일이 일어날까요? 끝없이 커지거나 작아지는 경우를 빼면, 어떤 두 높이 $a < b$ 사이를 끝없이 오르내립니다. 그러니 "오르내린 횟수가 유한하다"를 모든 높이의 쌍에서 보이면 수렴이 나옵니다. 상향 교차의 횟수는 아래쪽 $a$에서 위쪽 $b$까지 올라간 일을 세는 것입니다. 한 번 올라간 뒤에는 다시 $a$ 이하로 내려와야 다음을 셉니다.

이 횟수를 확률로 누르는 방법은 주식 거래로 이해할 수 있습니다. 값이 $a$ 이하로 내려가면 사고 $b$ 이상으로 올라가면 팝니다. $H_i = 1$은 시각 $i$가 끝난 뒤 주식을 갖고 있다는 뜻입니다. 한 번 사고팔 때마다 적어도 $b - a$를 법니다. 값의 과정이 평균하여 오르지 않는 상방 마팅게일이면 이런 거래로 평균 이익을 낼 수 없습니다. 그런데 거래가 $U$번 끝났으면 이익이 $(b - a)U$ 이상이므로, 이 이익을 지우는 것은 마지막에 팔지 못하고 갖고 있는 주식의 손해뿐입니다. 그 손해는 $(x_N - a)^-$를 넘지 않습니다. 이것이 (2)의 (ii)입니다.

하방 마팅게일에서는 값이 평균하여 오르므로 거래의 이익이 양수일 수 있습니다. 대신 "갖고 있지 않은 동안의 변화"도 평균하여 $0$ 이상이라는 것을 씁니다. 그러면 갖고 있는 동안의 이익은 전체의 변화보다 클 수 없습니다. 미리 $a$ 아래를 모두 $a$로 올려 두면 마지막에 남은 주식의 손해가 사라져 식이 깨끗해집니다.

## 증명

:::idea
$H$가 $1$인 구간마다 증분의 합을 셈한다. 올라가기를 마친 구간의 합은 $b - a$ 이상이고, 마치지 못한 마지막 구간의 합은 양의 부분으로 바꾸면 $0$ 이상이다. $H_{i-1}$은 $i$번째 증분보다 먼저 정해지므로 마팅게일의 판돈으로 쓸 수 있다. (3)에서는 끝없이 여러 번 $a$ 이하가 되는 유리수 $a$ 전체의 하한이 극한이 된다.
:::

:::hint
(1)의 (i)에서 $x_i \le a$이면 $H_i = 1$이고 $x_i \ge b$이면 $H_i = 0$이다. $H_{i-1}$의 두 경우를 나누어 확인한다.
:::

:::hint
(2)의 (i)에서 $\sum_{i} (y_i - y_{i-1}) = y_N - y_0$이다. $H_{i-1}$을 곱한 부분과 $1 - H_{i-1}$을 곱한 부분으로 나눈다.
:::

:::proof
**(1)** (i) 먼저 $x_i \le a$이면 $H_i = 1$이다. $i = 0$이거나 $H_{i-1} = 0$이면 규칙 그대로이고, $H_{i-1} = 1$이면 $x_i \le a < b$이므로 $H_i = 1$이다. 또 $x_i \ge b$이면 $H_i = 0$이다. $i = 0$이거나 $H_{i-1} = 0$이면 $x_i \ge b > a$이므로 $0$이고, $H_{i-1} = 1$이면 규칙 그대로이다.

진술의 $s_j$, $t_j$가 있으면 $H_{s_j} = 1$이고 $H_{t_j} = 0$이므로 $s_j < i \le t_j$이고 $H_{i-1} = 1$, $H_i = 0$인 $i$가 있다. $j$가 다르면 구간 $\{s_j + 1, \dots, t_j\}$가 겹치지 않으므로 이런 $i$는 $k$개 이상이고 $U_N[a, b] \ge k$이다. 거꾸로 $U_N[a, b] \ge k$이면 $H_{i-1} = 1$, $H_i = 0$인 $i$ 가운데 작은 것부터 $k$개를 $t_1 < \dots < t_k$라 하자. $x_{t_j} \ge b$이다. $H_i = 1$이 $i = s, \dots, t_j - 1$에서 모두 성립하는 가장 작은 $s$를 $s_j$라 하자. $s_j = 0$이거나 $H_{s_j - 1} = 0$이므로 $x_{s_j} \le a$이다. $j \ge 2$이면 $H_{t_{j-1}} = 0$이므로 $s_j > t_{j-1}$이다.

(ii) $H_i = 1$인 $i \in \{0, \dots, N\}$ 전체를 이어진 구간 $\{s, \dots, t - 1\}$들로 나누자. $s$는 $0$이거나 $H_{s-1} = 0$인 번호이고, $t \le N$이면 $H_t = 0$이다. $t \le N$인 구간은 상향 교차 하나씩에 대응하고 그 개수는 $U_N[a, b]$이다. $t = N + 1$인 구간은 많아야 하나이다. (i)에서처럼 $x_s \le a$이므로 $y_s = 0$이다. $H_{i-1} = 1$인 $i$에 걸친 합을 구간마다 셈하면, $t \le N$인 구간에서
$$
\begin{aligned}
\sum_{i=s+1}^{t} (y_i - y_{i-1}) &= y_t - y_s \ge b - a, \\
\sum_{i=s+1}^{t} (x_i - x_{i-1}) &= x_t - x_s \ge b - a
\end{aligned}
$$
이고, $t = N + 1$인 구간에서 $i \le N$인 부분의 합은 각각 $y_N - y_s = y_N \ge 0$과 $x_N - x_s \ge x_N - a \ge -(x_N - a)^-$이다. 모두 더하면 두 부등식을 얻는다. $t = N + 1$인 구간이 없으면 둘째 부등식에는 $0$ 이상인 $(x_N - a)^-$가 더해져 있을 뿐이다.

**(2)** $H_i$에 $M_0(x), \dots, M_i(x)$를 넣은 것은 $\{0, \dots, i\}$의 함수이고 값이 $0$이나 $1$이다. 이것도 $H_i$로 쓰자. $U_N^M[a, b]$는 $\{0, \dots, N\}$의 함수이고 유계이므로 적분가능하다([[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 (2)).

(i) $Y_i = (M_i - a)^+$는 [[martingale-on-a-path-space|무한 시각의 마팅게일]]의 (4)에 의해 하방 마팅게일이다. $1 - H_{i-1}$은 $0$ 이상이고 유계인 $\{0, \dots, i-1\}$의 함수이므로 그 항목의 (2)에 의해 $\mathbb{E}\bigl((1 - H_{i-1})(Y_i - Y_{i-1})\bigr) \ge 0$이다. (1)의 (ii)의 첫째 부등식의 기댓값을 셈하면
$$
\begin{aligned}
&(b - a)\,\mathbb{E}(U_N^M[a, b]) \\
&\quad \le \sum_{i=1}^{N} \mathbb{E}\bigl(H_{i-1}(Y_i - Y_{i-1})\bigr) \\
&\quad \le \sum_{i=1}^{N} \mathbb{E}(Y_i - Y_{i-1}) \\
&\quad = \mathbb{E}(Y_N) - \mathbb{E}(Y_0)
\end{aligned}
$$
이다.

(ii) 같은 까닭으로 $\mathbb{E}\bigl(H_{i-1}(M_i - M_{i-1})\bigr) \le 0$이므로 (1)의 (ii)의 둘째 부등식의 기댓값을 셈하면 된다. $M_N \ge 0$이고 $a \ge 0$이면 $(M_N - a)^- \le a$이다.

**(3)** $a < b$인 실수에 대하여, $x_n \le a$인 $n$이 끝없이 많고 $x_n \ge b$인 $n$도 끝없이 많으면 $\{U_N[a, b] : N \ge 0\}$은 위로 유계가 아니다. $s_1$을 $x_n \le a$인 가장 작은 $n$, $t_1$을 $s_1$보다 크고 $x_n \ge b$인 가장 작은 $n$, 이렇게 번갈아 고르면 모든 $k$에서 (1)의 (i)의 조건을 만족하는 $N$이 있기 때문이다. 거꾸로 $x_n \le a$인 $n$이 유한 개이거나 $x_n \ge b$인 $n$이 유한 개이면, (1)의 (i)의 $s_j$들 또는 $t_j$들이 서로 다르므로 $U_N[a, b]$는 그 개수 이하이다. 따라서 $\{U_N[a, b] : N \ge 0\}$이 위로 유계인 것은 정확히 둘 가운데 하나가 유한 개일 때이다.

$(x_n)$이 실수 $\ell$로 수렴하고 $a < b$라 하자. $\ell < b$이면 $x_n \ge b$인 $n$이 유한 개이고, $\ell \ge b$이면 $\ell > a$이므로 $x_n \le a$인 $n$이 유한 개이다. $\infty$로 발산하면 $x_n \le a$인 $n$이, $-\infty$로 발산하면 $x_n \ge b$인 $n$이 유한 개이다.

거꾸로 모든 유리수 $a < b$에서 유계라 하자. $x_n \le a$인 $n$이 끝없이 많은 유리수 $a$ 전체의 집합을 $A$라 하자. $a \in A$이고 $a'$이 $a$보다 큰 유리수이면 $a' \in A$이다. 또 $a \in A$이고 $b$가 $a$보다 큰 유리수이면 $x_n \ge b$인 $n$은 유한 개이다.

$A = \emptyset$이면 모든 유리수 $a$에서 $x_n > a$가 어떤 번호부터 성립하므로 $x_n$은 $\infty$로 발산한다. $A = \mathbb{Q}$이면 모든 유리수 $b$에서 $b - 1 \in A$이므로 $x_n < b$가 어떤 번호부터 성립하고, $x_n$은 $-\infty$로 발산한다. 남은 경우에는 $A$에 속하지 않는 유리수 $q$가 있고 $A$의 모든 원소는 $q$보다 크므로, $A$의 하한 $\ell = \inf A$가 있다([[least-upper-bound-property|최소상계 성질]]을 $\{-a : a \in A\}$에 쓴다). 양의 실수 $\varepsilon$이 주어졌다고 하자. [[rationals-are-dense|유리수의 조밀성]]에 의해 $\ell < a < b < \ell + \varepsilon$인 유리수 $a$, $b$와 $\ell - \varepsilon < q' < \ell$인 유리수 $q'$이 있다. $a$보다 작은 $A$의 원소가 있으므로 $a \in A$이고, 따라서 $x_n < b < \ell + \varepsilon$이 어떤 번호부터 성립한다. $q' \notin A$이므로 $x_n > q' > \ell - \varepsilon$도 어떤 번호부터 성립한다. $\varepsilon$은 아무 양의 실수이므로 $(x_n)$은 $\ell$로 수렴한다.
:::

## 예시와 반례

:::example[짧은 열에서 세어 보기]
$a = 0$, $b = 2$이고 열이 $1, -1, 1, 2, 0, 3, -2, 1$이라 하자($N = 7$). $H$의 값은 차례로 $0, 1, 1, 0, 1, 0, 1, 1$이고, $1$에서 $0$으로 바뀌는 번호는 $3$과 $5$이므로 $U_7[0, 2] = 2$이다. $y$는 $1, 0, 1, 2, 0, 3, 0, 1$이고 (1)의 (ii)의 첫째 부등식의 오른쪽은 $2 + 3 + 1 = 6$, 왼쪽은 $2 \cdot 2 = 4$이다. 둘째 부등식의 오른쪽은 $3 + 3 + 3 + 0 = 9$이다.
:::

:::example[공정한 걷기의 오르내림]
$S_0 = 0$인 공정한 걷기에서 $a = 0$, $b = 1$로 두자. 마팅게일은 상방 마팅게일이므로 (2)의 (ii)에 의해 $\mathbb{E}(U_N^S[0, 1]) \le \mathbb{E}(S_N^-)$이고, $\mathbb{E}(S_N^2) = N$이므로 오른쪽은 $\sqrt{N}$ 이하이다. $N$걸음 가운데 $0$에서 $1$로 올라가는 일이 평균 $\sqrt{N}$번을 넘지 않는다. $N = 2$이면 경로 넷 가운데 오름–오름, 오름–내림에서 $1$번, 내림–오름과 내림–내림에서 $0$번이므로 평균은 $\tfrac{1}{2}$이고, $\mathbb{E}(S_2^-) = \tfrac{1}{4} \cdot 2 = \tfrac{1}{2}$로 등호가 성립한다.
:::

:::counterexample[횟수가 유계이지만 수렴하지 않는 열]
$x_n = n$이면 모든 $a < b$에서 $x_n \le a$인 $n$이 유한 개이므로 횟수는 유계이다. 그러나 $(x_n)$은 실수로 수렴하지 않고 $\infty$로 발산한다. (3)에서 $\pm\infty$로 발산하는 경우를 뺄 수 없다. $x_n = (-1)^n$이면 $U_N[-\tfrac{1}{2}, \tfrac{1}{2}]$은 $N$의 절반쯤으로 커지고, 이 열은 수렴하지도 않고 $\infty$나 $-\infty$로 발산하지도 않는다.
:::

:::counterexample[쌍 하나만으로는 모자라는 판정]
$x_n = (-1)^n$에서 $a = 1$, $b = 2$로 두면 $x_n \ge 2$인 $n$이 없으므로 $U_N[1, 2] = 0$이다. 한 쌍 $a < b$에서 횟수가 유계라는 것만으로는 수렴을 말할 수 없다. (3)은 모든 유리수 쌍을 요구한다.
:::

## 확인 질문

:::check[(3)에서 유리수 쌍만 살펴보아도 모든 실수 쌍 $a < b$에서 횟수가 유계인가?]
그렇다. $a < a' < b' < b$인 유리수 $a'$, $b'$을 잡자. $x_s \le a$이면 $x_s \le a'$이고 $x_t \ge b$이면 $x_t \ge b'$이므로, (1)의 (i)에 의해 $U_N[a, b] \le U_N[a', b']$이다. 유리수의 쌍은 가산 개이므로 확률을 다룰 때 유리수로 줄이는 것이 쓸모 있다.
:::

:::check[(2)의 (i)에서 거래하지 않는 동안의 변화 $1 - H_{i-1}$은 왜 값을 $(M_i - a)^+$로 바꾸고도 그대로 쓸 수 있는가?]
$H$는 원래의 열 $M$으로 정한 것이고, $1 - H_{i-1}$에 필요한 것은 $0$ 이상이고 유계이며 $\{0, \dots, i-1\}$의 함수라는 것뿐이다. $(M_i - a)^+$도 같은 역사에 대한 하방 마팅게일이므로 판돈의 부등식을 그대로 쓴다.
:::
