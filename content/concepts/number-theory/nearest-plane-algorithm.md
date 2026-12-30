---
title: 가까운 평면 알고리즘
title_en: The Nearest Plane Algorithm
aliases: [바바이의 가까운 평면 알고리즘, 가장 가까운 격자점의 어림, Babai's nearest plane algorithm]
kind: theorem
field: number-theory
msc: ["11H06", "11Y16"]
level: undergrad
summary: "마지막 그람–슈미트 방향부터 차례로 가장 가까운 평면을 고르면 주어진 점에 가까운 격자점을 얻는다. LLL 축소 기저를 쓰면 그 거리는 가장 가까운 격자점까지의 거리의 2 의 k/2 제곱배를 넘지 않는다."
proof: full
requires: [lattice-in-a-subspace, gram-schmidt-of-a-lattice-basis, floor-function, lll-reduced-basis, orthonormal-list]
sources:
  - ref: hahnle-lattices-and-convex-bodies
    loc: "2장 Nearest plane approximation for the closest vector problem 절, chapter02-basis-reduction.tex:548–669(알고리즘 601–609, 정리 637–640)"
    checked: original
    note: "출처는 차원에 대한 귀납법으로 배수 2 의 r/2 제곱(r 는 격자의 차원)을 보이며, 거리의 비를 쓴다. 이 항목은 두 격자점의 계수가 달라지는 가장 큰 번호를 잡아 비를 쓰지 않고 보인다. 그래서 거리가 0 인 경우를 따로 다루지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $W$는 $k = \dim W \ge 1$인 $\mathbb{R}^n$의 부분공간이며, $M$은 $W$의 [[lattice-in-a-subspace|격자]]이고 $b_1, \dots, b_k$는 $M$의 $\mathbb{Z}$-기저이다. $\tilde{b}_1, \dots, \tilde{b}_k$는 [[gram-schmidt-of-a-lattice-basis|이 ℤ-기저의 그람–슈미트 열]]이고 $\lfloor \cdot \rfloor$는 [[floor-function|바닥 함수]]이다.

**가까운 평면 알고리즘.** $t \in W$라 하자. $r_k = t$로 두고 $i = k, k - 1, \dots, 1$의 차례로
$$
\begin{aligned}
c_i &= \biggl\lfloor \frac{\langle r_i, \tilde{b}_i \rangle}{\lVert \tilde{b}_i \rVert^2} + \frac{1}{2} \biggr\rfloor, \\
r_{i-1} &= r_i - c_ib_i
\end{aligned}
$$
로 정한다. 결과는 $x = c_1b_1 + \cdots + c_kb_k \in M$이다.

다음이 성립한다.

1. (오차) 실수 $\alpha_1, \dots, \alpha_k$가 있어 $t - x = \alpha_1\tilde{b}_1 + \cdots + \alpha_k\tilde{b}_k$이고 모든 $i$에서 $-\frac{1}{2} \le \alpha_i < \frac{1}{2}$이다. 이런 실수가 있는 $M$의 원소는 $x$ 하나뿐이다. 또
   $$
   \begin{aligned}
   &\lVert t - x \rVert^2 \\
   &\quad \le \frac{1}{4}\bigl(\lVert \tilde{b}_1 \rVert^2 + \cdots \\
   &\qquad + \lVert \tilde{b}_k \rVert^2\bigr)
   \end{aligned}
   $$
   이다.
2. (LLL 축소 기저) $b_1, \dots, b_k$가 [[lll-reduced-basis|LLL 축소 기저]]이면 모든 $y \in M$에서
   $$
   \begin{aligned}
   \lVert t - x \rVert^2 &\le (2^k - 1)\lVert t - y \rVert^2 \\
   &\le 2^k\lVert t - y \rVert^2
   \end{aligned}
   $$
   이다.
:::

:::english
$n$ is a natural number, $W$ is a subspace of $\mathbb{R}^n$ with $k = \dim W \ge 1$, $M$ is a lattice in $W$, and $b_1, \dots, b_k$ is a $\mathbb{Z}$-basis of $M$. $\tilde{b}_1, \dots, \tilde{b}_k$ is its Gram–Schmidt sequence and $\lfloor \cdot \rfloor$ is the floor function.

**The nearest plane algorithm.** Let $t \in W$. Put $r_k = t$, and in the order $i = k, k - 1, \dots, 1$ let
$$
\begin{aligned}
c_i &= \biggl\lfloor \frac{\langle r_i, \tilde{b}_i \rangle}{\lVert \tilde{b}_i \rVert^2} + \frac{1}{2} \biggr\rfloor, \\
r_{i-1} &= r_i - c_ib_i.
\end{aligned}
$$
The output is $x = c_1b_1 + \cdots + c_kb_k \in M$.

The following hold.

1. (Error) There are real numbers $\alpha_1, \dots, \alpha_k$ with $t - x = \alpha_1\tilde{b}_1 + \cdots + \alpha_k\tilde{b}_k$ and $-\frac{1}{2} \le \alpha_i < \frac{1}{2}$ for all $i$. The element $x$ is the only element of $M$ for which such real numbers exist. Moreover
   $$
   \begin{aligned}
   &\lVert t - x \rVert^2 \\
   &\quad \le \frac{1}{4}\bigl(\lVert \tilde{b}_1 \rVert^2 + \cdots \\
   &\qquad + \lVert \tilde{b}_k \rVert^2\bigr).
   \end{aligned}
   $$
2. (LLL-reduced bases) If $b_1, \dots, b_k$ is LLL-reduced, then for every $y \in M$
   $$
   \begin{aligned}
   \lVert t - x \rVert^2 &\le (2^k - 1)\lVert t - y \rVert^2 \\
   &\le 2^k\lVert t - y \rVert^2.
   \end{aligned}
   $$
:::

## 직관

격자는 나란한 층으로 나뉩니다. $b_1, \dots, b_{k-1}$의 정수 계수 일차결합이 한 층이고, $b_k$를 한 번 더할 때마다 다음 층으로 올라갑니다. 층과 층 사이의 간격은 $\lVert \tilde{b}_k \rVert$입니다. 알고리즘은 $t$에서 가장 가까운 층을 고르고, 그 층 안에서 다시 가장 가까운 줄을 고르는 식으로 차원을 하나씩 낮춥니다. 이름의 평면은 이 층이 놓인 평면을 가리킵니다.

가장 가까운 층에 가장 가까운 격자점이 있다는 보장은 없습니다. 층은 가까운데 그 층에서 격자점이 멀리 떨어져 있을 수 있기 때문입니다. 층 안의 간격 $\lVert \tilde{b}_1 \rVert, \dots, \lVert \tilde{b}_{k-1} \rVert$이 층 사이의 간격 $\lVert \tilde{b}_k \rVert$보다 너무 크지 않으면 손해도 크지 않습니다. LLL 축소 기저가 바로 그것을 보장합니다.

$t$가 $W$ 밖에 있으면 $W$로의 직교사영을 대신 씁니다. $t$에서 $M$의 원소까지의 거리의 제곱은 사영에서 잰 거리의 제곱에 언제나 같은 수를 더한 것이기 때문입니다.

## 증명

:::idea
$x$와 다른 격자점 $y$를 견줍니다. $y - x$를 $b_1, \dots, b_k$로 썼을 때 $0$이 아닌 마지막 계수가 $l$번째이면, $l$보다 큰 번호에서는 두 오차가 같고 $l$번째에서 $y$의 오차 계수의 절댓값은 $\frac{1}{2}$ 이상입니다.
:::

:::hint
$-\frac{1}{2} \le \alpha < \frac{1}{2}$이고 $m$이 $0$이 아닌 정수이면 $|\alpha - m|$은 얼마 이상입니까?
:::

:::proof
"그람슈미트 (1)"은 [[gram-schmidt-of-a-lattice-basis|격자 기저의 그람–슈미트 열]]의 (1)이다.

**1의 증명.** $\tilde{b}_1, \dots, \tilde{b}_k$는 $W$의 원소이고 일차독립이므로 $W$의 기저이다. $r_i$를 이 기저로 썼을 때 $\tilde{b}_i$의 계수는 [[orthonormal-list|직교하는 열]]의 (1)에 의해 $\frac{\langle r_i, \tilde{b}_i \rangle}{\lVert \tilde{b}_i \rVert^2}$이다. 그람슈미트 (1)에 의해 $b_i$의 $\tilde{b}_i$의 계수는 $1$이고 $j > i$인 $\tilde{b}_j$의 계수는 $0$이다. 따라서 $r_{i-1} = r_i - c_ib_i$의 $\tilde{b}_i$의 계수는 바닥 함수의 (1)에 의해 $-\frac{1}{2}$ 이상 $\frac{1}{2}$ 미만이고, $j > i$인 $\tilde{b}_j$의 계수는 $r_i$의 것과 같다. 그러므로 $\tilde{b}_i$의 계수는 $r_{i-1}$에서 이 범위에 든 뒤 $r_0$까지 바뀌지 않는다. $r_0 = t - x$이므로 앞의 문장을 얻는다. 부등식은 직교하는 열의 (3)과 $\alpha_i^2 \le \frac{1}{4}$에서 나온다.

$x' \in M$도 같은 성질을 가지고 그 계수가 $\alpha'_1, \dots, \alpha'_k$라 하자. $x \ne x'$이면 $x' - x = m_1b_1 + \cdots + m_kb_k$인 정수 $m_1, \dots, m_k$ 가운데 $0$이 아닌 것이 있다. $m_l \ne 0$인 가장 큰 $l$을 잡으면 그람슈미트 (1)에 의해 $x' - x$의 $\tilde{b}_l$의 계수는 $m_l$이다. 한편 $x' - x = (t - x) - (t - x')$이므로 그 계수는 $\alpha_l - \alpha'_l$이고 절댓값이 $1$보다 작다. $0$이 아닌 정수일 수 없으므로 모순이다.

**2의 증명.** $2^k - 1 \ge 1$이므로 $y = x$이면 성립한다. $y \ne x$라 하고 $y - x = m_1b_1 + \cdots + m_kb_k$로 써서 $m_l \ne 0$인 가장 큰 $l$을 잡는다. $t - y = (t - x) - (y - x)$이고, 그람슈미트 (1)에 의해 $y - x$의 $\tilde{b}_l$의 계수는 $m_l$이고 $i > l$인 $\tilde{b}_i$의 계수는 $0$이다. 따라서 $t - y$의 $\tilde{b}_l$의 계수는 $\alpha_l - m_l$이고 $i > l$인 $\tilde{b}_i$의 계수는 $\alpha_i$이다. $|\alpha_l| \le \frac{1}{2}$이고 $|m_l| \ge 1$이므로 $|\alpha_l - m_l| \ge \frac{1}{2}$이다. $T = \alpha_{l+1}^2\lVert \tilde{b}_{l+1} \rVert^2 + \cdots + \alpha_k^2\lVert \tilde{b}_k \rVert^2$으로 두면($l = k$이면 $T = 0$)
$$
\lVert t - y \rVert^2 \ge \frac{1}{4}\lVert \tilde{b}_l \rVert^2 + T
$$
이다. 한편 LLL 축소 기저의 (1)에 의해 $i \le l$이면 $\lVert \tilde{b}_i \rVert^2 \le 2^{l-i}\lVert \tilde{b}_l \rVert^2$이고 $2^{l-1} + \cdots + 2 + 1 = 2^l - 1$이므로
$$
\begin{aligned}
\lVert t - x \rVert^2 &\le \frac{1}{4}\bigl(\lVert \tilde{b}_1 \rVert^2 + \cdots \\
&\qquad + \lVert \tilde{b}_l \rVert^2\bigr) + T \\
&\le (2^l - 1)\,\frac{1}{4}\lVert \tilde{b}_l \rVert^2 + T \\
&\le (2^l - 1)\lVert t - y \rVert^2
\end{aligned}
$$
이다. $l \le k$이므로 $2^l - 1 \le 2^k - 1$이다.
:::

## 예시와 반례

:::example[$(3, 1)$, $(-1, 4)$와 $t = (5, 3)$]
$\mu_{2,1} = \frac{1}{10}$이고 $\tilde{b}_2 = \bigl(-\frac{13}{10}, \frac{39}{10}\bigr)$이며 노름의 제곱은 $10$, $\frac{169}{10}$이므로 LLL 축소 기저입니다. $\langle t, \tilde{b}_2 \rangle = \frac{26}{5}$이고 $\frac{26}{5} \cdot \frac{10}{169} = \frac{4}{13}$이므로 $c_2 = 0$입니다. 이어서 $\frac{\langle t, b_1 \rangle}{10} = \frac{18}{10}$이므로 $c_1 = 2$이고 $x = (6, 2)$입니다. 거리의 제곱은 $2$입니다.
:::

:::counterexample[같은 격자의 나쁜 기저 $(14, 9)$, $(11, 8)$]
$(14, 9) = 5(3, 1) + (-1, 4)$이고 $(11, 8) = 4(3, 1) + (-1, 4)$이므로 위와 같은 격자의 $\mathbb{Z}$-기저입니다. $t = (5, 3)$에서 시작하면 $\tilde{b}_2$의 계수를 반올림한 $c_2$가 $0$이고, $\frac{\langle t, (14, 9) \rangle}{277} = \frac{97}{277}$이므로 $c_1 = 0$입니다. 결과는 $(0, 0)$이고 거리의 제곱은 $34$로 위의 $2$의 $17$배입니다. LLL 축소 기저였다면 $2^2 - 1 = 3$배를 넘지 않습니다.
:::

## 확인 질문

:::check[$t \in M$이면 결과가 $t$인가?]
그렇습니다. $t - t = 0$의 계수는 모두 $0$이므로 $t$는 (1)의 성질을 가진 $M$의 원소이고, 그런 원소는 하나뿐입니다. 어떤 $\mathbb{Z}$-기저를 써도 그렇습니다.
:::

:::check[$\mathbb{Z}$-기저가 직교하는 열이면 결과는 가장 가까운 격자점인가?]
그렇습니다. $\tilde{b}_i = b_i$이므로 $y \in M$이면 $t - y$의 $i$번째 계수는 $\alpha_i$에 정수를 더한 것이고, 그 절댓값은 $|\alpha_i|$ 이상입니다. 모든 방향에서 한꺼번에 가장 작습니다.
:::
