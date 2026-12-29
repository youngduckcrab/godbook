---
title: 정육면체를 덮는 초평면의 개수
title_en: Covering the Cube by Hyperplanes
aliases: [앨런–퓌레디 정리, 초평면 덮개, 아핀 초평면, Alon–Füredi theorem, hyperplane covering, covering all but one vertex]
kind: theorem
field: combinatorics
msc: ["05B40", "05E40"]
level: undergrad
summary: 좌표가 모두 0 이나 1 인 n 차원의 점 가운데 원점만 빼고 모두 덮으면서 원점은 지나지 않는 아핀 초평면들은 n 개 이상 있어야 하고, n 개면 충분하다는 것을 조합적 영점정리로 증명한다. 원점까지 덮어도 되면 두 개로 충분하다.
requires: [set, function, finite-set, number-of-elements-is-unique, mathematical-induction, ring, field, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, exponent-vectors, polynomial-ring-in-several-variables, substitution-in-several-variables, total-degree-and-homogeneous-polynomials, combinatorial-nullstellensatz]
proof: full
sources:
  - ref: clifton-huang-almost-k-covers
    loc: "1 Introduction 의 첫 문단, p. 1; f(n, 1) = n 과 그 예, p. 2"
    checked: original
    note: "실수체 위에서 (1)과 같은 진술을 앨런과 퓌레디의 정리로 소개한다. p. 2 는 n 개의 초평면 x_i = 1 로 (2)의 덮개를 만들어 최솟값이 n 이라고 적는다. 출처는 조합적 영점정리로 증명되었다고만 적고 증명은 싣지 않는다. 이 항목의 진술은 아무 체 위의 것이고, 증명은 이 항목에서 쓴 것이다. 첫 문단은 점을 하나만 빼고 덮는 데에 모든 점을 덮는 것보다 더 많은 초평면이 든다는 것이 이런 결과들의 공통점이라고 적는다. (3)이 그 비교이다. p. 2 는 꼭짓점을 여러 번 덮는 덮개를 만들 때 좌표의 합이 t 인 초평면들을 쓰며, 예시 '좌표의 합으로 만든 덮개'도 같은 초평면들을 쓴다."
  - ref: michalek-combinatorial-nullstellensatz
    loc: "Theorem 1, p. 1"
    checked: original
    note: "이 항목의 증명이 쓰는 조합적 영점정리의 출처이다. 덮개에 관한 진술의 출처는 앞의 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$가 [[field|체]]이고 $n$이 자연수라 하자. $F^n$은 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것, 곧 $F$의 원소의 길이 $n$인 열 전체의 집합이다. 모든 항이 $0$인 열을 $\mathbf{0}$으로 쓰고, 모든 항이 $0$이나 $1$인 열 전체의 집합을 $\{0, 1\}^n \subseteq F^n$으로 쓴다.

$\mathbf{0}$이 아닌 $a = (a_1, \dots, a_n) \in F^n$과 $c \in F$에 대하여
$$
\begin{aligned}
\{x \in F^n :{} &a_1 x_1 + \cdots + a_n x_n \\
&= c\}
\end{aligned}
$$
꼴의 집합을 $F^n$의 **아핀 초평면**(affine hyperplane)이라 한다.

1. (아래 어림) $m$이 $0$ 이상인 정수이고 $H_1, \dots, H_m$이 $F^n$의 아핀 초평면이라 하자. $\{0, 1\}^n$의 점 가운데 $\mathbf{0}$이 아닌 것은 모두 $H_1, \dots, H_m$ 가운데 하나 이상에 속하고, $\mathbf{0}$은 어느 것에도 속하지 않으면, $m \ge n$이다.
2. ($n$개로 충분하다) $n$개의 아핀 초평면 $\{x \in F^n : x_i = 1\}$($1 \le i \le n$)은 (1)의 가정을 만족한다.
3. (원점까지 덮을 때) 두 아핀 초평면 $\{x \in F^n : x_1 = 0\}$과 $\{x \in F^n : x_1 = 1\}$의 합집합은 $\{0, 1\}^n$을 포함한다.
:::

:::english
Let $F$ be a field and let $n$ be a positive integer. $F^n$ is the set of all sequences of length $n$ of elements of $F$. We write $\mathbf{0}$ for the sequence all of whose terms are $0$, and $\{0, 1\}^n \subseteq F^n$ for the set of all sequences all of whose terms are $0$ or $1$.

For $a = (a_1, \dots, a_n) \in F^n$ different from $\mathbf{0}$ and $c \in F$, a set of the form
$$
\begin{aligned}
\{x \in F^n :{} &a_1 x_1 + \cdots + a_n x_n \\
&= c\}
\end{aligned}
$$
is called an **affine hyperplane** of $F^n$.

1. (Lower bound) Let $m$ be a nonnegative integer and let $H_1, \dots, H_m$ be affine hyperplanes of $F^n$. If every point of $\{0, 1\}^n$ other than $\mathbf{0}$ belongs to at least one of $H_1, \dots, H_m$, and $\mathbf{0}$ belongs to none of them, then $m \ge n$.
2. ($n$ are enough) The $n$ affine hyperplanes $\{x \in F^n : x_i = 1\}$ ($1 \le i \le n$) satisfy the hypotheses of (1).
3. (When the origin is covered too) The union of the two affine hyperplanes $\{x \in F^n : x_1 = 0\}$ and $\{x \in F^n : x_1 = 1\}$ contains $\{0, 1\}^n$.
:::

## 직관

방 안의 정육면체에 꼭짓점이 여덟 개 있습니다. 칼로 곧게 자르는 단면이 꼭짓점을 지나가게 하려고 합니다. 마주 보는 두 면을 따라 자르면 두 번 만에 여덟 꼭짓점을 모두 지납니다. 그런데 한 꼭짓점은 절대로 건드리지 말라는 조건이 붙으면 두 번으로는 안 되고 세 번을 잘라야 합니다. 점 하나를 피하는 것이 모두 덮는 것보다 비쌉니다.

차원이 $n$이면 덮을 점은 $2^n - 1$개이고, 초평면 하나가 그 절반을 넘게 덮을 수도 있습니다. 그래서 점의 개수만 세어서는 $2$보다 큰 아래 어림이 나오지 않습니다. 다항식으로 옮기면 사정이 달라집니다. 초평면 하나는 전체 차수가 $1$인 다항식 하나이고, $m$개의 초평면의 합집합은 그 $m$개를 곱한 전체 차수 $m$인 다항식의 영점입니다. 정육면체에서 원점에서만 $0$이 아닌 다항식은 전체 차수가 $n$보다 작을 수 없다는 것이 증명의 핵심입니다.

## 증명

:::idea
초평면이 $n$개보다 적다고 하자. 초평면들의 식을 곱한 다항식과 $(1 - X_1) \cdots (1 - X_n)$은 $\{0, 1\}^n$의 모든 점에서 값이 같다. 두 다항식의 차에서 $X_1 \cdots X_n$의 계수는 $0$이 아니므로 조합적 영점정리에 어긋난다.
:::

:::hint
원점을 지나지 않는 초평면의 식은 상수항이 $1$이 되도록 고칠 수 있습니다.
:::

:::hint
$(1 - X_1) \cdots (1 - X_n)$은 $\{0, 1\}^n$의 점 가운데 원점에서만 $0$이 아닙니다.
:::

:::proof
**1의 증명.** $j \in \{1, \dots, m\}$마다 $H_j$는 $\mathbf{0}$이 아닌 $a_j \in F^n$과 $c_j \in F$로 정해진다. $\mathbf{0} \notin H_j$이므로 $c_j \ne 0$이다. $a_j$의 각 항에 $c_j^{-1}$을 곱한 열을 $b_j = (b_{j1}, \dots, b_{jn})$이라 하면 $x \in H_j$인 것은 정확히 $b_{j1} x_1 + \cdots + b_{jn} x_n = 1$일 때이다. $F[X_1, \dots, X_n]$에서
$$
\begin{aligned}
L_j &= 1 - (b_{j1} X_1 + \cdots + b_{jn} X_n), \\
g &= L_1 \cdots L_m, \\
h &= (1 - X_1) \cdots (1 - X_n)
\end{aligned}
$$
으로 두자($m = 0$이면 $g = 1$이다). [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (2)에 의해 $L_j(x) = 0$인 것은 정확히 $x \in H_j$일 때이고, 곱의 값은 값의 곱이다.

결론을 부정하여 $m < n$이라 하자.

*값.* $x \in \{0, 1\}^n$이고 $x \ne \mathbf{0}$이면, $x \in H_j$인 $j$가 있으므로 $g(x) = 0$이고, $x_i = 1$인 $i$가 있으므로 $h(x) = 0$이다. 또 $g(\mathbf{0}) = 1$이고 $h(\mathbf{0}) = 1$이다. 따라서 $f = g - h$는 $\{0, 1\}^n$의 모든 점에서 값이 $0$이다.

*전체 차수와 계수.* [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (3)을 쓴다. $L_j$는 상수항이 $1$이므로 $0$이 아니고 전체 차수가 $1$ 이하이다. 따라서 $g$는 $0$이 아니고 전체 차수가 $m$ 이하이며, $m < n$이므로 $g$에서 $X_1 \cdots X_n$의 계수는 $0$이다. $h$는 전체 차수가 $1$이고 $1$차 동차 부분이 $-X_i$인 인수 $n$개의 곱이므로 $\operatorname{tdeg} h = n$이고 $n$차 동차 부분은 $(-1)^n X_1 \cdots X_n$이다. 그러므로 $f$에서 $X_1 \cdots X_n$의 계수는 $-(-1)^n$이고 $0$이 아니다. 특히 $f \ne 0$이며, (3)의 (ii)에 의해 $\operatorname{tdeg} f \le n$이다.

$t = (1, \dots, 1)$로 두면 $|t| = n$이고, $F$에서 $0 \ne 1$이므로 $S_i = \{0, 1\}$은 원소가 $2$개, 곧 $t_i$보다 많다. [[combinatorial-nullstellensatz|조합적 영점정리]]의 (2)에 의해 $f$에서 $X_1 \cdots X_n$의 계수는 $0$이다. 이것은 앞의 셈에 어긋난다. 따라서 $m \ge n$이다.

**2의 증명.** $i$번째 항만 $1$이고 나머지 항이 $0$인 열은 $\mathbf{0}$이 아니므로 이 집합들은 아핀 초평면이다. $x \in \{0, 1\}^n$이고 $x \ne \mathbf{0}$이면 $x_i = 1$인 $i$가 있으므로 $x$는 $i$번째 초평면에 속한다. $\mathbf{0}$의 항은 모두 $0$이고 $0 \ne 1$이므로 $\mathbf{0}$은 어느 것에도 속하지 않는다.

**3의 증명.** $x \in \{0, 1\}^n$이면 $x_1 = 0$이거나 $x_1 = 1$이다.
:::

## 예시와 반례

:::example[평면의 네 꼭짓점]
$F = \mathbb{R}$, $n = 2$이면 직선으로 $(1, 0)$, $(0, 1)$, $(1, 1)$을 덮고 $(0, 0)$은 피하는 문제입니다. 직선 $x_1 + x_2 = 1$은 앞의 두 점을 지나지만 $(1, 1)$을 지나지 않습니다. 세 점은 한 직선 위에 있지 않으므로 직선 하나로는 안 되고, $x_1 + x_2 = 1$과 $x_1 + x_2 = 2$의 두 개로 됩니다.
:::

:::example[좌표의 합으로 만든 덮개]
$F = \mathbb{R}$이면 $n$개의 초평면 $x_1 + \cdots + x_n = j$($1 \le j \le n$)도 (1)의 가정을 만족합니다. $\{0, 1\}^n$의 점의 좌표의 합은 $1$인 좌표의 개수이고, 원점이 아니면 $1$ 이상 $n$ 이하이기 때문입니다. (2)의 덮개와 다른 덮개이지만 개수는 같습니다.
:::

:::counterexample[원점을 지나게 된 초평면]
앞의 예시를 $F = \mathbb{Z}_2$, $n = 2$에서 그대로 쓰면 둘째 초평면의 식은 $x_1 + x_2 = [2] = [0]$이 되어 원점을 지납니다. 두 초평면은 네 점을 모두 덮지만 (1)의 "$\mathbf{0}$은 어느 것에도 속하지 않는다"는 가정을 만족하지 않습니다.
:::

## 확인 질문

:::check[$\{0, 1\}^3$에서 $(1, 1, 1)$만 빼고 모두 덮으면서 $(1, 1, 1)$은 지나지 않으려면 초평면이 몇 개 필요한가?]
세 개입니다. 각 $x_i$를 $1 - x_i$로 바꾸면 $\{0, 1\}^3$의 점은 $\{0, 1\}^3$의 점으로, $(1, 1, 1)$은 원점으로, 아핀 초평면은 아핀 초평면으로 옮겨집니다. 그래서 (1)과 (2)를 그대로 쓸 수 있습니다.
:::

:::check[(1)의 증명에서 $m < n$이라는 가정은 어디에 쓰였는가?]
$g$에서 $X_1 \cdots X_n$의 계수가 $0$이라는 데에 쓰였습니다. $m = n$이면 $g$에도 $X_1 \cdots X_n$이 나타날 수 있고, 그 계수가 $h$의 계수와 같으면 $f$에서 지워집니다. (2)의 덮개에서는 $g$와 $h$가 같은 다항식입니다.
:::
