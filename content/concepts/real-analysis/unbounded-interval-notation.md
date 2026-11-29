---
title: 유계가 아닌 구간의 기호
title_en: Notation for Unbounded Intervals
aliases: [무한구간, 반무한 구간, unbounded interval, infinite interval, semi-infinite interval]
kind: definition
field: real-analysis
msc: ["26A03"]
level: undergrad
summary: 실수 a 에 대하여 a 이상인 실수 전체, a 보다 큰 실수 전체, a 이하인 실수 전체, a 보다 작은 실수 전체를 [a, ∞), (a, ∞), (−∞, a], (−∞, a) 로 쓴다. 네 집합이 구간이라는 것, 위나 아래로 유계가 아니고 최댓값·최솟값이 있는지, 한쪽의 집합·양의 실수 전체의 집합과 어떻게 맞물리는지, 한 점보다 크거나 같은 부분이 어떤 꼴인지를 증명한다.
requires: [set, subset, set-operations, real-number-arithmetic, real-order-axioms, order-properties-of-reals, upper-bound-and-supremum, interval, one-sided-limit, natural-logarithm]
sources:
  - ref: lebl-basic-analysis
    loc: 1.4절 첫머리의 정의 (p.41); 5.5절 첫 문단 (p.214); 3.6.2 소절 Example 3.6.7 (p.152)
    checked: original
    note: "출처는 1.4절 첫머리(p.41)에서 유계인 네 구간에 이어 [a, ∞) := {x ∈ ℝ : a ≤ x}, (a, ∞) := {x ∈ ℝ : a < x}, (−∞, b] := {x ∈ ℝ : x ≤ b}, (−∞, b) := {x ∈ ℝ : x < b} 를 유계가 아닌 구간(unbounded intervals)으로 정의하고, '완전하게 하려고' (−∞, ∞) := ℝ 로 정하며, [a, ∞), (−∞, b], ℝ 을 유계가 아닌 닫힌구간, (a, ∞), (−∞, b), ℝ 을 유계가 아닌 열린구간이라 부르기도 한다고 적는다. 이 항목의 네 집합의 정의는 출처의 것과 같다. 이 항목은 ℝ 을 (−∞, ∞) 로 쓰지 않고, 닫힌·열린이라는 이름을 붙이지 않는다. 출처는 5.5절 첫 문단(p.214)에서 이상적분을 들이는 까닭으로 [a, ∞), (−∞, b] 꼴의 구간 위의 적분을 든다. 네 집합이 구간이라는 것은 이 사이트의 interval 의 (2)이다. 출처는 이 네 집합을 유계가 아닌 구간이라 부르고, (2)의 위·아래로 유계가 아니라는 것은 그 이름이 가리키는 내용이다. 반례 '원점을 뺀 두 반직선의 합집합'은 출처 Example 3.6.7(3.6.2 소절, p.152)이 (−∞, 0) ∪ [1, ∞) 를 구간이 아닌 집합으로 드는 것과 같은 발상이다(두 반직선 사이가 비어 있다)."
  - ref: trench-real-analysis
    loc: "1.3 The Real Line, 소절 Open and Closed Sets, trench_real_analysis.tex:2045–2055; Example 1.3.5, tex:2148–2174"
    checked: original
    note: "출처는 1.3절의 소절 Open and Closed Sets 첫머리(tex:2045–2055)에서 a, b 가 확장된 실수이고 a < b 일 때 열린구간 (a, b) = {x : a < x < b} 를 정하고, a, b 가 유한하면 (a, ∞) 와 (−∞, b) 를 반무한(semi-infinite) 구간이라 부르며 (−∞, ∞) 는 실직선 전체라고 적는다. Example 1.3.5(tex:2148–2174)는 a 가 유한할 때 [a, ∞) = {x : a ≤ x} 와 (−∞, a] = {x : x ≤ a} 를 반무한 닫힌구간이라 부르고, 그 여집합이 각각 (−∞, a) 와 (a, ∞) 라서 닫힌집합이라고 적는다. 출처는 ∞ 와 −∞ 를 실수에 덧붙인 확장된 실수의 원소로 다루지만(1.1 The Real Number System, 소절 The Extended Real Number System, tex:980–1030), 이 항목의 기호 속 ∞ 와 −∞ 는 기호의 일부일 뿐 어떤 대상도 가리키지 않는다. 예시 '실수 전체를 두 반직선으로 나누기'는 Example 1.3.5 가 [a, ∞) 와 (−∞, a] 의 여집합을 (−∞, a) 와 (a, ∞) 로 적는 것과 같은 발상이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). '끝에서 수렴한다'를 r 꼴로 정의해 실수 끝과 무한 끝을 한 문장으로 다뤘고, 치환에 열린구간 판을 더했다"
added: 2026-11-29
---

:::statement
순서 $<$, $\le$는 [[real-order-axioms]]의 것이고, 구간과 유계인 구간의 기호 $[a, b]$, $(a, b)$, $(a, b]$, $[a, b)$는 [[interval]]의 것이다. 위로 유계, 아래로 유계, 상계, 하계, 최댓값, 최솟값은 [[upper-bound-and-supremum]]의 것이고, 집합 $A_{<c}$, $A_{>c}$는 [[one-sided-limit|한쪽 극한]]의 것이며, $\mathbb{R}_{>0}$은 [[natural-logarithm]]의 것이다. 차집합과 교집합, 합집합은 [[set-operations|집합의 연산]]의 것이다.

**유계가 아닌 구간의 기호.** 실수 $a$에 대하여 다음 네 집합을 정한다.
$$
\begin{aligned}
[a, \infty) &= \{x \in \mathbb{R} : a \le x\}, \\
(a, \infty) &= \{x \in \mathbb{R} : a < x\}, \\
(-\infty, a] &= \{x \in \mathbb{R} : x \le a\}, \\
(-\infty, a) &= \{x \in \mathbb{R} : x < a\}.
\end{aligned}
$$
기호 속의 $\infty$와 $-\infty$는 실수가 아니라 기호의 일부이고, 어떤 대상도 가리키지 않는다. 이 네 집합은 [[interval]]의 "유계가 아닌 구간" 문단에서 집합 표기로만 쓴 네 집합이며, 이 항목부터 이 기호로 쓴다. [[interval]]의 네 기호 $[a, b]$, $(a, b)$, $(a, b]$, $[a, b)$는 $a$, $b$가 실수이고 $a < b$일 때의 것이고, 이 항목의 기호는 둘째 자리에 $\infty$가 오거나 첫째 자리에 $-\infty$가 오는 것이므로 둘은 겹치지 않는다. $\mathbb{R}$은 이 꼴의 기호로 쓰지 않고 $\mathbb{R}$로 쓴다. $[a, \infty]$, $[-\infty, a)$처럼 $\infty$나 $-\infty$ 쪽에 대괄호를 쓴 기호는 이 항목에서 정의하지 않는다.

다음이 성립한다. 아래에서 $a$, $c$는 실수이다.

1. (구간) $[a, \infty)$, $(a, \infty)$, $(-\infty, a]$, $(-\infty, a)$는 모두 구간이다.
2. (유계와 최댓값·최솟값)
   - (i) $[a, \infty)$와 $(a, \infty)$는 위로 유계가 아니고 최댓값을 갖지 않는다. 둘은 아래로 유계이고 $a$는 둘의 하계이다. $a$는 $[a, \infty)$의 최솟값이고, $(a, \infty)$는 최솟값을 갖지 않는다.
   - (ii) $(-\infty, a]$와 $(-\infty, a)$는 아래로 유계가 아니고 최솟값을 갖지 않는다. 둘은 위로 유계이고 $a$는 둘의 상계이다. $a$는 $(-\infty, a]$의 최댓값이고, $(-\infty, a)$는 최댓값을 갖지 않는다.
   - (iii) $\mathbb{R}$은 위로 유계도 아래로 유계도 아니고, 최댓값도 최솟값도 갖지 않는다.
3. (한쪽의 집합과의 맞물림) $\mathbb{R}$의 부분집합 $A$에 대하여 $A_{>c} = A \cap (c, \infty)$이고 $A_{<c} = A \cap (-\infty, c)$이다. 특히 $\mathbb{R}_{>c} = (c, \infty)$, $\mathbb{R}_{<c} = (-\infty, c)$이고, [[natural-logarithm]]의 양의 실수 전체의 집합 $\mathbb{R}_{>0}$은 $(0, \infty)$와 같다.
4. (한 점보다 크거나 같은 부분) $J$가 $[a, \infty)$, $(a, \infty)$, $\mathbb{R}$ 가운데 하나이고 $c \in J$이면 $\{x \in J : c \le x\} = [c, \infty)$이다. $J$가 $(-\infty, a]$, $(-\infty, a)$, $\mathbb{R}$ 가운데 하나이고 $c \in J$이면 $\{x \in J : x \le c\} = (-\infty, c]$이다.
:::

:::english
The order $<$, $\le$ is as in [[real-order-axioms]], and intervals and the notation $[a, b]$, $(a, b)$, $(a, b]$, $[a, b)$ for bounded intervals are as in [[interval]]. Bounded above, bounded below, upper bound, lower bound, maximum and minimum are as in [[upper-bound-and-supremum]]; the sets $A_{<c}$, $A_{>c}$ are as in [[one-sided-limit]], and $\mathbb{R}_{>0}$ is as in [[natural-logarithm]]. Set difference, intersection and union are as in [[set-operations]].

**Notation for unbounded intervals.** For a real number $a$ we define the following four sets.
$$
\begin{aligned}
[a, \infty) &= \{x \in \mathbb{R} : a \le x\}, \\
(a, \infty) &= \{x \in \mathbb{R} : a < x\}, \\
(-\infty, a] &= \{x \in \mathbb{R} : x \le a\}, \\
(-\infty, a) &= \{x \in \mathbb{R} : x < a\}.
\end{aligned}
$$
The $\infty$ and $-\infty$ in these symbols are not real numbers but parts of the symbols, and they denote no object. These four sets are the ones written only in set-builder notation in the paragraph on unbounded intervals in [[interval]], and from this entry on they are written with these symbols. The four symbols $[a, b]$, $(a, b)$, $(a, b]$, $[a, b)$ of [[interval]] are for real $a$, $b$ with $a < b$, while the symbols here have $\infty$ in the second place or $-\infty$ in the first place, so the two do not overlap. The set $\mathbb{R}$ is not written in this form; it is written $\mathbb{R}$. Symbols with a square bracket on the side of $\infty$ or $-\infty$, such as $[a, \infty]$ or $[-\infty, a)$, are not defined in this entry.

The following hold. Below, $a$ and $c$ are real numbers.

1. (Intervals) $[a, \infty)$, $(a, \infty)$, $(-\infty, a]$ and $(-\infty, a)$ are all intervals.
2. (Boundedness, maximum and minimum)
   - (i) $[a, \infty)$ and $(a, \infty)$ are not bounded above and have no maximum. Both are bounded below, and $a$ is a lower bound of both. The number $a$ is the minimum of $[a, \infty)$, and $(a, \infty)$ has no minimum.
   - (ii) $(-\infty, a]$ and $(-\infty, a)$ are not bounded below and have no minimum. Both are bounded above, and $a$ is an upper bound of both. The number $a$ is the maximum of $(-\infty, a]$, and $(-\infty, a)$ has no maximum.
   - (iii) $\mathbb{R}$ is neither bounded above nor bounded below, and has neither a maximum nor a minimum.
3. (Relation to the one-sided sets) For a subset $A$ of $\mathbb{R}$, $A_{>c} = A \cap (c, \infty)$ and $A_{<c} = A \cap (-\infty, c)$. In particular $\mathbb{R}_{>c} = (c, \infty)$, $\mathbb{R}_{<c} = (-\infty, c)$, and the set $\mathbb{R}_{>0}$ of positive reals from [[natural-logarithm]] equals $(0, \infty)$.
4. (The part at or above a point) If $J$ is one of $[a, \infty)$, $(a, \infty)$, $\mathbb{R}$ and $c \in J$, then $\{x \in J : c \le x\} = [c, \infty)$. If $J$ is one of $(-\infty, a]$, $(-\infty, a)$, $\mathbb{R}$ and $c \in J$, then $\{x \in J : x \le c\} = (-\infty, c]$.
:::

## 직관

$[a, \infty)$는 수직선에서 $a$부터 오른쪽으로 끝없이 뻗은 반직선입니다. 오른쪽 기호 $\infty$는 "끝이 없다"는 표시일 뿐 그 자리에 놓인 수가 없으므로, 이 항목의 기호에서는 $\infty$ 쪽에 둥근 괄호를 씁니다. 줄자를 한쪽 끝만 잡고 다른 쪽을 한없이 풀어 놓은 모습에 비유할 수 있습니다. 잡은 끝 $a$는 집합에 들어 있고(최솟값), 풀린 쪽에는 마지막 눈금이 없습니다(최댓값이 없다). 비유가 맞지 않는 곳은, 실제 줄자는 어디선가 끝나지만 이 집합은 어떤 실수보다 큰 원소도 갖는다는 것입니다((2)의 (i)).

이 기호가 새로운 수 $\infty$를 들이는 것은 아닙니다. 네 집합은 [[interval]] 항목에서 이미 구간임을 보인 집합이고, 이 항목은 거기에 짧은 이름을 붙입니다. [[one-sided-limit|한쪽 극한]]의 $\mathbb{R}_{>c}$나 [[natural-logarithm]]의 $\mathbb{R}_{>0}$도 같은 집합의 다른 이름이어서, (3)이 그 일치를 적어 둡니다.

## 성질의 증명

:::proof
"순서 성질 (1)"처럼 쓴 것은 [[order-properties-of-reals]]의 번호이고, (K…)는 [[real-number-arithmetic]], (W…)는 [[real-order-axioms]]의 진술이다. "상한 항목"은 [[upper-bound-and-supremum]]을 뜻한다.

**1의 증명.** 네 집합은 [[interval]]의 (2)가 구간이라고 한 네 집합 $\{x \in \mathbb{R} : a \le x\}$, $\{x \in \mathbb{R} : a < x\}$, $\{x \in \mathbb{R} : x \le a\}$, $\{x \in \mathbb{R} : x < a\}$ 그 자체이다.

**2의 증명.** 먼저 두 부등식을 본다. 실수 $x$에 대하여 순서 성질 (5)의 (ii)에 의해 $0 < 1$이므로 순서 성질 (2)의 (ii)에 의해 $0 + x < 1 + x$이고, (K1)과 (K4)에 의해 이것은 $x < x + 1$이다. 이 부등식의 $x$에 $x - 1$을 넣으면 $x - 1 < (x - 1) + 1$이고, 뺄셈의 정의와 (K2), (K5), (K4)에 의해 $(x - 1) + 1 = x + ((-1) + 1) = x$이다. 곧
$$
x < x + 1, \qquad x - 1 < x
$$
이다.

(i) $[a, \infty)$가 위로 유계라 하고 $b$를 그 상계라 하자. $a \le a$이므로 $a \in [a, \infty)$이고, 따라서 $a \le b$이다. 그러면 $b < b + 1$과 순서 성질 (1)의 (v)에 의해 $a < b + 1$, 곧 $b + 1 \in [a, \infty)$이므로 상계의 정의에 의해 $b + 1 \le b$이다. 이것은 $b < b + 1$과 순서 성질 (1)의 (i)에 의해 함께 성립하지 않는다. 따라서 $[a, \infty)$는 위로 유계가 아니다. $(a, \infty)$가 상계 $b$를 가진다고 하면, $a < a + 1$이므로 $a + 1 \in (a, \infty)$이고 $a + 1 \le b$이며, 순서 성질 (1)의 (v)에 의해 $a < b + 1$이어서 $b + 1 \in (a, \infty)$, 곧 $b + 1 \le b$가 되어 같은 모순이 나온다. 최댓값은 상계이므로(상한 항목의 정의), 위로 유계가 아닌 두 집합은 최댓값을 갖지 않는다. 두 집합의 모든 원소 $x$는 $a \le x$이거나 $a < x$이고, 어느 쪽이든 $a \le x$이므로 $a$는 두 집합의 하계이다. $a \in [a, \infty)$이므로 $a$는 $[a, \infty)$의 최솟값이다. $(a, \infty)$가 최솟값 $m$을 가진다고 하자. $m \in (a, \infty)$이므로 $a < m$이고, 순서 성질 (8)에 의해 $a < \frac{a + m}{2} < m$이다. 그러면 $\frac{a + m}{2} \in (a, \infty)$이므로 최솟값의 정의에 의해 $m \le \frac{a + m}{2}$이고, 이것은 $\frac{a + m}{2} < m$과 순서 성질 (1)의 (i)에 의해 함께 성립하지 않는다.

(ii) $(-\infty, a]$가 하계 $b$를 가진다고 하자. $a \in (-\infty, a]$이므로 $b \le a$이고, $b - 1 < b$와 순서 성질 (1)의 (v)에 의해 $b - 1 < a$, 곧 $b - 1 \in (-\infty, a]$이어서 하계의 정의에 의해 $b \le b - 1$이다. 이것은 $b - 1 < b$와 순서 성질 (1)의 (i)에 의해 모순이다. $(-\infty, a)$가 하계 $b$를 가진다고 하면, $a - 1 < a$이므로 $a - 1 \in (-\infty, a)$이고 $b \le a - 1$이며, $b - 1 < b$와 순서 성질 (1)의 (v)에 의해 $b - 1 < a - 1 < a$, 곧 (W2)에 의해 $b - 1 < a$이어서 $b - 1 \in (-\infty, a)$이고 $b \le b - 1$이 되어 같은 모순이 나온다. 최솟값은 하계이므로 두 집합은 최솟값을 갖지 않는다. 두 집합의 모든 원소 $x$는 $x \le a$이므로 $a$는 두 집합의 상계이고, $a \in (-\infty, a]$이므로 $a$는 $(-\infty, a]$의 최댓값이다. $(-\infty, a)$가 최댓값 $M$을 가진다고 하면 $M < a$이고 순서 성질 (8)에 의해 $M < \frac{M + a}{2} < a$이므로 $\frac{M + a}{2} \in (-\infty, a)$이고 $\frac{M + a}{2} \le M$이어야 하는데, 이것은 순서 성질 (1)의 (i)에 의해 $M < \frac{M + a}{2}$와 함께 성립하지 않는다.

(iii) $\mathbb{R}$이 상계 $b$를 가지면 $b + 1 \in \mathbb{R}$이므로 $b + 1 \le b$이고, 이것은 $b < b + 1$과 순서 성질 (1)의 (i)에 의해 모순이다. $\mathbb{R}$이 하계 $b$를 가지면 $b - 1 \in \mathbb{R}$이므로 $b \le b - 1$이고, 이것은 $b - 1 < b$와 순서 성질 (1)의 (i)에 의해 모순이다. 최댓값은 상계이고 최솟값은 하계이므로 $\mathbb{R}$은 둘 다 갖지 않는다.

**3의 증명.** 실수 $x$에 대하여, $x \in A_{>c}$인 것은 [[one-sided-limit|한쪽 극한]]의 정의에 의해 정확히 $x \in A$이고 $c < x$일 때이고, 이것은 정의에 의해 정확히 $x \in A$이고 $x \in (c, \infty)$일 때, 곧 $x \in A \cap (c, \infty)$일 때이다. 두 집합은 원소가 같으므로 같다. $A_{<c} = A \cap (-\infty, c)$도 "$c < x$"를 "$x < c$"로 바꾸어 같다. $A = \mathbb{R}$이면 $\mathbb{R} \cap (c, \infty) = (c, \infty)$이고 $\mathbb{R} \cap (-\infty, c) = (-\infty, c)$이다. [[natural-logarithm]]의 정의에 의해 $\mathbb{R}_{>0} = \{x \in \mathbb{R} : 0 < x\}$이고, 이것은 $(0, \infty)$의 정의 그대로이다.

**4의 증명.** 첫 문장: $x \in \{x \in J : c \le x\}$이면 $x$는 실수이고 $c \le x$이므로 $x \in [c, \infty)$이다. 거꾸로 $x \in [c, \infty)$라 하자. $J = \mathbb{R}$이면 $x \in J$이다. $J = [a, \infty)$이면 $c \in J$에서 $a \le c$이고 $c \le x$이므로 순서 성질 (1)의 (v)에 의해 $a \le x$, 곧 $x \in J$이다. $J = (a, \infty)$이면 $a < c$이고 $c \le x$이므로 순서 성질 (1)의 (v)에 의해 $a < x$, 곧 $x \in J$이다. 어느 경우든 $x \in J$이고 $c \le x$이다. 둘째 문장: $x \le c$인 $J$의 원소는 $(-\infty, c]$에 들고, 거꾸로 $x \le c$이면 $J = \mathbb{R}$일 때는 바로, $J = (-\infty, a]$이면 $x \le c \le a$에서 순서 성질 (1)의 (v)로 $x \le a$, $J = (-\infty, a)$이면 $x \le c < a$에서 $x < a$이므로 $x \in J$이다. $\blacksquare$
:::

## 예시와 반례

:::example[두 반직선의 교집합]
$[2, \infty) \cap (-\infty, 5)$는 $2 \le x$이고 $x < 5$인 실수 $x$ 전체이므로 [[interval]]의 반열린구간 $[2, 5)$와 같습니다. 두 집합은 원소가 같습니다: 실수 $x$가 교집합에 드는 것은 정의에 의해 정확히 $2 \le x$이고 $x < 5$일 때이고, 이것은 $[2, 5)$의 정의의 $2 \le x < 5$입니다. 왼쪽 반직선의 하계 $2$와 오른쪽 반직선의 상계 $5$가 만나 유계인 구간이 됩니다.
:::

:::example[실수 전체를 두 반직선으로 나누기]
$\mathbb{R} = (-\infty, 0) \cup [0, \infty)$이고 두 집합의 교집합은 공집합입니다. 실수 $x$마다 [[real-order-axioms]]의 (W1)에 의해 $x < 0$, $x = 0$, $0 < x$ 가운데 정확히 하나가 성립하므로, $x < 0$이면 $x$는 첫째 집합에만 들고, $x = 0$이거나 $0 < x$이면, 곧 $0 \le x$이면 둘째 집합에만 듭니다. 경계의 수 $0$은 대괄호가 있는 쪽, $[0, \infty)$에 듭니다.
:::

:::counterexample[원점을 뺀 두 반직선의 합집합]
$(-\infty, 0) \cup (0, \infty)$는 $0$이 아닌 실수 전체의 집합 $\mathbb{R} - \{0\}$입니다(실수 $x$에 대하여 (W1)에 의해 $x \ne 0$인 것은 정확히 $x < 0$이거나 $0 < x$일 때입니다). 이 집합은 구간이 아닙니다. $-1$과 $1$이 원소이고 $-1 < 0 < 1$이지만 $0$은 원소가 아니므로 [[interval]]의 정의 (ii)가 성립하지 않습니다. 두 구간의 합집합이 언제나 구간인 것은 아닙니다. 위의 예시처럼 두 반직선이 만나거나 겹치면 구간이 될 수 있습니다.
:::

:::remark[르베그 적분 강의의 같은 기호]
르베그 적분과 측도론 강의는 0 이상인 실수 전체의 집합을 같은 기호 $[0, \infty)$로 따로 정의합니다. 그 정의는 $\{x \in \mathbb{R} : 0 \le x\}$이므로 이 항목에서 $a = 0$으로 둔 $[0, \infty)$와 같은 집합입니다. 그 강의는 $[0, \infty)$에 원소 하나를 더한 집합을 $[0, \infty]$로 쓰는데, 이것은 이 항목이 정의하는 기호가 아니고 그 강의에서 따로 정한 것입니다.
:::

## 확인 질문

:::check[3 이하인 실수 전체와 3 이상인 실수 전체의 교집합은 구간인가?]
아닙니다. 두 집합은 $(-\infty, 3]$과 $[3, \infty)$입니다. 실수 $x$가 이 교집합에 드는 것은 정확히 $x \le 3$이고 $3 \le x$일 때이고, [[order-properties-of-reals]]의 (1)의 (ii)와 (iv)에 의해 이것은 정확히 $x = 3$일 때입니다. 곧 교집합은 $\{3\}$이고, 서로 다른 두 원소를 갖지 않으므로 [[interval]]의 정의 (i)에 의해 구간이 아닙니다.
:::

:::check[1 이상인 실수 전체에서 2 보다 큰 실수 전체를 뺀 집합은 무엇인가?]
닫힌구간 $[1, 2]$입니다. 이 집합은 $[1, \infty) - (2, \infty)$입니다. 실수 $x$가 이 차집합에 드는 것은 정확히 $1 \le x$이고 "$2 < x$"가 아닐 때이고, [[order-properties-of-reals]]의 (1)의 (iii)에 의해 "$2 < x$가 아니다"는 정확히 $x \le 2$입니다. 따라서 차집합은 $1 \le x \le 2$인 실수 전체, 곧 $[1, 2]$입니다.
:::
