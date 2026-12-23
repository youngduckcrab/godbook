---
title: 블리히펠트 원리
title_en: Blichfeldt's Principle
aliases: [블리히펠트 정리, 블리히펠트 보조정리, 격자의 비둘기집 원리, Blichfeldt's theorem, Blichfeldt's lemma]
kind: theorem
field: convex-geometry
msc: ["11H06"]
level: undergrad
summary: "부피가 격자의 여부피보다 큰 조르당 가측 집합에는 차가 격자에 드는 서로 다른 두 점이 있다. 집합을 격자의 점만큼씩 옮겨 기본 칸 하나에 모으면 겹치는 곳이 생긴다는 것이 증명이다. 부피가 여부피와 같을 때는 그런 두 점이 없을 수 있다."
proof: full
requires: [set, subset, set-operations, function, finite-set, finite-sum-of-reals, sum-over-a-finite-set, real-number-arithmetic, order-properties-of-reals, real-function-space, vector-space, euclidean-metric-on-rn, compact-metric-closed-and-bounded, heine-borel-in-rn, closed-box-in-rn, jordan-measurable-set, jordan-measurable-set-operations, set-of-content-zero, volume-under-linear-map, lattice-in-rn]
sources:
  - ref: mathlib4-number-fields
    loc: "Mathlib/MeasureTheory/Group/GeometryOfNumbers.lean, exists_pair_mem_lattice_not_disjoint_vadd 와 그 설명 주석과 증명 (49–60줄)"
    checked: original
    note: "이 형식 증명은 (2)를 가산인 군이 측도를 지키며 작용하는 공간의 기본 영역에 대해 진술하고, 결론을 x + s 와 y + s 가 만난다는 꼴로 적는다. 증명은 대우로 하며, 옮긴 조각들과 기본 영역의 교집합이 서로 겹치지 않으므로 s 의 측도가 기본 영역의 측도 이하라는 것이다. 이 항목은 같은 길을 조르당 가측 집합의 부피로 쓴다. 집합이 유계라서 쓰이는 격자의 점이 유한 개이고 유한 합으로 끝난다."
  - ref: stein-algebraic-number-theory
    loc: "7.1절 The Class Group, Lemma 7.1.5 의 증명 (p.80)"
    checked: original
    note: "출처는 (2)를 따로 진술하지 않고, Lemma 7.1.5 의 증명 안에서 ½S 에서 V/L 로 가는 함수가 단사이면 ½S 의 부피가 V/L 의 부피 이하라는 꼴로 쓴다. 출처가 그 Lemma 에 붙인 이름은 'Blichfeld' 이고, 그 내용은 이 사이트의 민코프스키 볼록체 정리이다."
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, Minkowski's theorem 절, alg-NT/classgrp.tex:431–453 의 증명 개요; 장 끝의 문제 [China TST 1998] :1142–1149"
    checked: original
    note: "Napkin 은 n = 2, 격자 ℤ² 인 경우에 평면을 2 × 2 정사각형으로 잘라 한곳에 겹쳐 놓으면 넓이가 4 보다 큰 집합의 두 점이 만난다고 설명한다. 이 항목의 증명과 직관은 같은 생각을 기본 칸으로 쓴 것이다. 장 끝의 문제는 넓이가 n 보다 큰 다각형을 평행이동해 격자점을 n + 1 개 이상 품게 할 수 있음을 보이라는 것이다. n = 1 인 경우는 다각형과 격자 ℤ² 에 대한 (2)이고, 힌트는 민코프스키 정리의 (a)의 증명을 따라 하라고 한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$의 격자 $\mathfrak{L}$, 여부피 $\operatorname{covol}(\mathfrak{L})$, 기본 칸은 [[lattice-in-rn|ℝⁿ 의 격자와 여부피]]의 것이고, 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이다. $S \subseteq \mathbb{R}^n$과 $a \in \mathbb{R}^n$에 대하여 $S - a = \{x - a : x \in S\}$로 쓴다. 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다.

$\mathfrak{L}$이 $\mathbb{R}^n$의 격자이고 $S \subseteq \mathbb{R}^n$이 조르당 가측이라 하자.

1. (기본 칸으로 모으기) $F$가 $\mathfrak{L}$의 어떤 $\mathbb{Z}$-기저의 기본 칸이고 $A = \{a \in \mathfrak{L} : (S - a) \cap F \ne \emptyset\}$이면, $A$는 유한집합이고 모든 $a \in A$에서 $(S - a) \cap F$는 조르당 가측이며
   $$
   \operatorname{vol}(S) = \sum_{a \in A} \operatorname{vol}\bigl((S - a) \cap F\bigr)
   $$
   이다.
2. (블리히펠트 원리) $\operatorname{vol}(S) > \operatorname{covol}(\mathfrak{L})$이면 $x - y \in \mathfrak{L}$인 서로 다른 $x, y \in S$가 있다.
3. (같을 때) $F$가 $\mathfrak{L}$의 어떤 $\mathbb{Z}$-기저의 기본 칸이면 $\operatorname{vol}(F) = \operatorname{covol}(\mathfrak{L})$이고, $x - y \in \mathfrak{L}$인 서로 다른 $x, y \in F$는 없다. 곧 (2)의 부등호 $>$를 $\ge$로 바꿀 수 없다.
:::

:::english
$n$ is a natural number. Lattices $\mathfrak{L}$ in $\mathbb{R}^n$, the covolume, fundamental cells, Jordan measurability, $\operatorname{vol}$ and sums over finite sets are as in the corresponding entries. For $S \subseteq \mathbb{R}^n$ and $a \in \mathbb{R}^n$ we write $S - a = \{x - a : x \in S\}$.

Let $\mathfrak{L}$ be a lattice in $\mathbb{R}^n$ and let $S \subseteq \mathbb{R}^n$ be Jordan measurable.

1. (Collecting in a fundamental cell) If $F$ is the fundamental cell of some $\mathbb{Z}$-basis of $\mathfrak{L}$ and $A = \{a \in \mathfrak{L} : (S - a) \cap F \ne \emptyset\}$, then $A$ is a finite set, $(S - a) \cap F$ is Jordan measurable for every $a \in A$, and
   $$
   \operatorname{vol}(S) = \sum_{a \in A} \operatorname{vol}\bigl((S - a) \cap F\bigr).
   $$
2. (Blichfeldt's principle) If $\operatorname{vol}(S) > \operatorname{covol}(\mathfrak{L})$, there are distinct $x, y \in S$ with $x - y \in \mathfrak{L}$.
3. (Equality) If $F$ is the fundamental cell of some $\mathbb{Z}$-basis of $\mathfrak{L}$, then $\operatorname{vol}(F) = \operatorname{covol}(\mathfrak{L})$ and there are no distinct $x, y \in F$ with $x - y \in \mathfrak{L}$. Thus the inequality $>$ in (2) cannot be replaced by $\ge$.
:::

## 직관

투명한 모눈종이에 얼룩을 하나 그렸다고 합시다. 종이를 모눈을 따라 잘라 칸들을 모두 한 칸 위에 포갭니다. 얼룩의 넓이가 칸 하나의 넓이보다 크면, 포갠 자리 어딘가에서 얼룩이 두 겹 이상이 됩니다. 두 겹인 자리는 원래 얼룩의 서로 다른 두 점에서 온 것이고, 그 두 점은 모눈의 정수 칸만큼 떨어져 있습니다.

이것은 넓이로 하는 비둘기집 원리입니다. 비둘기는 $S$의 점이고 집은 기본 칸의 점입니다. 점의 개수는 어느 쪽도 유한하지 않으므로 개수 대신 부피를 견줍니다. 모양에 대한 가정은 부피를 잴 수 있다는 것뿐이고, $S$가 볼록이거나 한 덩어리일 필요가 없습니다.

## 증명

:::idea
$S$의 점마다 그것을 기본 칸으로 옮기는 격자의 점이 하나 있습니다. 그 격자의 점에 따라 $S$를 유한 개의 조각으로 나누고, 조각을 칸으로 옮깁니다. 조각들이 칸 안에서 겹치지 않으면 부피의 합이 칸의 부피를 넘지 못합니다.
:::

:::hint
$x - y \in \mathfrak{L}$인 서로 다른 두 점이 $S$에 없다고 하고, 서로 다른 $a, b \in A$에 대하여 $(S - a) \cap F$와 $(S - b) \cap F$가 만날 수 있는지 보십시오.
:::

:::proof
"격자 ($n$)"은 [[lattice-in-rn]], "조르당 ($n$)"은 [[jordan-measurable-set]], "연산 ($n$)"은 [[jordan-measurable-set-operations]]의 번호이다.

**1의 증명.** 조르당 (1)의 (ii)와 격자 (5)의 (ii)에 의해 $S$와 $F$는 유계이다. [[heine-borel-in-rn|하이네–보렐 정리]]의 (2)에 의해 $S$와 $F$의 모든 점의 모든 성분의 절댓값이 $r$ 이하인 실수 $r > 0$이 있다. $a \in A$이면 $x - a = y$인 $x \in S$, $y \in F$가 있고, $a = x - y$의 모든 성분의 절댓값은 $2r$ 이하이다. 따라서 $A$는 $\mathfrak{L}$과 유계집합의 교집합에 포함되고, 격자 (3)에 의해 유한집합이다.

$a \in A$에 대하여 $S_a = \{x \in S : x - a \in F\}$로 두자. $S_a = S \cap (F + a)$이므로 [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (2)와 연산 (2)에 의해 조르당 가측이다. $S_a$를 $-a$만큼 평행이동한 것이 $(S - a) \cap F$이므로 이것도 조르당 가측이고 부피가 $S_a$와 같다.

$x \in S$이면 격자 (5)의 (i)에 의해 $x - a \in F$인 $a \in \mathfrak{L}$이 정확히 하나 있고, 그 $a$는 $A$의 원소이다. 따라서 $S$는 $S_a$($a \in A$)들의 합집합이고, 서로 다른 $a, b \in A$에 대하여 $S_a \cap S_b = \emptyset$이다. $A \ne \emptyset$이면 $A$의 원소를 $a_1, \dots, a_N$으로 늘어놓고 연산 (4)를 써서 등식을 얻는다. 공집합은 부피가 $0$이기 때문이다. $A = \emptyset$이면 $S = \emptyset$이고 양변이 모두 $0$이다.

**2의 증명.** $x - y \in \mathfrak{L}$인 서로 다른 $x, y \in S$가 없다고 하고 $\operatorname{vol}(S) \le \operatorname{covol}(\mathfrak{L})$임을 보인다. $S = \emptyset$이면 $\operatorname{vol}(S) = 0$이므로 성립한다. $S \ne \emptyset$이라 하자. 격자 (1)에 의해 $\mathfrak{L}$에는 $\mathbb{Z}$-기저가 있으므로 그 기본 칸 $F$를 잡고, (1)의 $A$에 대하여 $T_a = (S - a) \cap F$로 둔다. $A$는 공집합이 아니다.

서로 다른 $a, b \in A$에 대하여 $T_a \cap T_b = \emptyset$이다. $y \in T_a \cap T_b$라면 $y + a$와 $y + b$는 $S$의 서로 다른 점이고 그 차 $a - b$가 $\mathfrak{L}$의 원소가 되어 가정과 어긋나기 때문이다. $T_a$들은 모두 $F$의 부분집합이므로, 연산 (4)와 조르당 (6)에 의해
$$
\begin{aligned}
\operatorname{vol}(S) &= \sum_{a \in A} \operatorname{vol}(T_a) \\
&\le \operatorname{vol}(F) \\
&= \operatorname{covol}(\mathfrak{L})
\end{aligned}
$$
이다. 가운데 부등식은 왼쪽이 $T_a$들의 합집합의 부피이기 때문이고, 마지막 등식은 격자 (5)의 (ii)이다.

**3의 증명.** 앞의 등식은 격자 (5)의 (ii)이다. $x, y \in F$이고 $a = x - y \in \mathfrak{L}$이라 하자. $x - a = y \in F$이고 $x - 0 = x \in F$이므로 격자 (5)의 (i)에 의해 $a = 0$, 곧 $x = y$이다.
:::

## 예시와 반례

:::example[넓이가 $9/8$인 마름모와 정수점]
$\mathbb{R}^2$에서 $S = \{x : |x_1| + |x_2| \le \frac{3}{4}\}$라 합시다. $S$는 $|u_1| \le \frac{3}{4}$, $|u_2| \le \frac{3}{4}$인 정사각형을 $u$에서 $\frac{1}{2}(u_1 + u_2, u_1 - u_2)$로 보내는 선형사상으로 옮긴 것입니다. 정사각형의 넓이는 $\frac{9}{4}$이고 행렬식의 절댓값은 $\frac{1}{2}$이므로 $S$의 넓이는 $\frac{9}{8}$입니다. $\mathbb{Z}^2$의 여부피 $1$보다 크므로, (2)에 의해 차가 정수점인 서로 다른 두 점이 $S$에 있습니다. $(\frac{1}{2}, 0)$과 $(-\frac{1}{2}, 0)$이 그런 두 점입니다. $S$ 안의 정수점은 $0$뿐이지만 정리는 두 점이 정수점이라고 말하지 않습니다.
:::

:::example[흩어진 조각에 쓰기]
$\mathbb{R}^1$에서 $S = \{te_1 : 0 \le t \le \frac{3}{5}\} \cup \{te_1 : 7 \le t \le \frac{15}{2}\}$라 합시다. 길이는 $\frac{3}{5} + \frac{1}{2} = \frac{11}{10}$으로 $\mathbb{Z}^1$의 여부피 $1$보다 큽니다. 실제로 $\frac{1}{4}e_1$과 $\frac{29}{4}e_1$이 $S$의 점이고 차가 $7e_1$입니다. 두 조각은 멀리 떨어져 있어도 기본 칸에서 겹칩니다.
:::

:::counterexample[넓이가 여부피보다 작아도 되는 $\mathbb{R}^2$의 직사각형]
$S = \{x \in \mathbb{R}^2 : 0 \le x_1 \le \frac{1}{2},\ 0 \le x_2 \le \frac{3}{2}\}$의 넓이는 $\frac{3}{4}$이지만 $(0, 0)$과 $(0, 1)$이 모두 $S$에 들고 차가 $\mathbb{Z}^2$의 점입니다. (2)의 역은 성립하지 않습니다.
:::

## 확인 질문

:::check[(2)의 두 점 $x$, $y$ 자신이 격자의 점이라고 할 수 있는가?]
그렇지 않습니다. 격자에 드는 것은 차 $x - y$입니다. $\mathbb{R}^1$에서 $S = \{te_1 : \frac{1}{4} \le t \le \frac{3}{4}\} \cup \{te_1 : \frac{5}{4} \le t \le \frac{15}{8}\}$은 길이가 $\frac{9}{8}$이지만 정수점을 하나도 품지 않습니다. $\frac{1}{2}e_1$과 $\frac{3}{2}e_1$처럼 차가 정수점인 두 점은 있습니다.
:::

:::check[$S$를 평행이동하면 (2)의 가정과 결론은 어떻게 되는가?]
둘 다 그대로입니다. 평행이동은 부피를 바꾸지 않고, 두 점을 같은 벡터만큼 옮기면 차도 바뀌지 않습니다. 그래서 (2)는 $S$의 모양에 관한 정리이고 $S$가 놓인 자리와는 관계가 없습니다. 특정한 자리에 격자의 점이 있다는 결론을 얻으려면 다른 가정이 더 필요합니다.
:::
