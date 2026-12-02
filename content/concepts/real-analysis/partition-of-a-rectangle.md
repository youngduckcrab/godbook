---
title: 직사각형의 분할
title_en: Partition of a Rectangle
aliases: [닫힌 직사각형의 분할, 작은 직사각형, 직사각형의 세분, 격자 분할, partition of a rectangle, subrectangle, refinement of a partition of a rectangle]
kind: definition
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "닫힌 직사각형 I × J 의 분할을 [a, b] 의 분할 P 와 [c, d] 의 분할 Q 의 순서쌍 (P, Q) 로 정의하고, 작은 직사각형과 그 넓이, 세분과 공통 세분을 정한다. 작은 직사각형들이 I × J 를 덮는다는 것, 넓이의 합이 (b − a)(d − c) 라는 것, 세분 관계, 두 변이 모두 짧은 균등 분할의 쌍, 같은 작은 직사각형의 두 점의 좌표의 차를 함께 진술한다."
requires: [set, subset, set-operations, cartesian-product, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, finite-sum-of-reals, partition-of-an-interval, refinement-of-a-partition, uniform-partition, continuous-function-on-a-rectangle, finite-double-sum-of-reals]
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.1.1 소절, Definition 10.1.1 과 그 뒤의 문단, 그림 10.1 (p.91–92); 10.1.2 소절, Definition 10.1.4 와 그 뒤의 문단 (p.93)"
    checked: original
    note: "출처 Definition 10.1.1(p.91)은 ℝⁿ 의 닫힌 직사각형 [a_1, b_1] × ⋯ × [a_n, b_n] 의 분할을 각 변의 구간의 분할 P_1, …, P_n 으로 주고 P = (P_1, …, P_n) 으로 쓴다. 이 항목은 n = 2 인 경우를 곱집합 ℝ × ℝ 위에서 순서쌍 (P, Q) 로 정의한 것이다. 출처는 a_k = b_k 인 퇴화한 직사각형도 닫힌 직사각형으로 허락하지만, 같은 정의의 분할은 a_k = x_{k,0} < ⋯ < x_{k,ℓ_k} = b_k 꼴이어서 a_k = b_k 이면 작은 직사각형이 없다. 이 항목은 리만 적분 강의의 [a, b] 의 분할처럼 a < b, c < d 로만 둔다. 출처는 작은 직사각형을 'We order the subrectangles in any way' 라며 번호 하나 R_1, …, R_N 으로 늘어놓고, 이 항목은 번호를 매기지 않고 쌍 (i, j) 로 부른다. 출처의 부피 V(R_i) = Δx_{1,j_1} ⋯ Δx_{n,j_n} 은 이 항목의 넓이 Δx_iΔy_j 이다. (2)와 (3)은 출처가 Definition 10.1.1 뒤의 문단(p.92)에서 'It is not difficult to see (left to reader)' 로 두는 두 사실(작은 직사각형이 R 을 덮고 부피의 합이 V(R))을 n = 2 로 진술해 증명한 것이다. 세분은 출처 Definition 10.1.4(p.93)와 같은 정의이다. 출처는 그 뒤 문단에서 'subrectangles of P are unions of subrectangles of P̃' 라고 적는데, 이 항목은 그 사실을 진술하지 않는다. 반례 '격자가 아닌 나눔'은 출처 그림 10.1(p.92)의 3 × 3 격자와 달리 가로선 하나가 직사각형을 끝까지 가로지르지 않는 나눔이다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, Definition 7.1.1 과 그 뒤 문단, trench_real_analysis.tex:31253–31338"
    checked: original
    note: "Trench 는 Definition 7.1.1(줄 31253–31274)에서 a_r = b_r 인 직사각형을 degenerate 라 부르고, 그 뒤 문단(줄 31281–31300)에서 각 변의 분할 P_r 로 만든 작은 직사각형 전체의 집합을 R 의 분할이라 하며 P = P_1 × P_2 × ⋯ × P_n 으로 쓴다. 이 항목은 분할을 작은 직사각형의 집합이 아니라 두 구간의 분할의 순서쌍으로 정의한다. 줄 31315–31322 는 작은 직사각형에 아무 순서로 번호를 매겨 P = {R_1, R_2, …, R_k} 로도 쓴다고 적는데, 이 항목은 번호 하나를 매기지 않고 쌍 (i, j) 로 부른다. 줄 31301–31308 의 ‖P‖ 는 작은 직사각형의 변의 길이 가운데 가장 큰 것이고, 이 항목의 (6)은 균등 분할의 쌍에서 그 길이를 모두 δ 보다 작게 하는 것이다. 세분(줄 31333–31338)은 각 변의 분할이 세분일 때로, 이 항목과 같은 정의이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(반복 하한 등식, 퇴화 경우 배제 a < b·c < d). 독립 검토 없음"
added: 2026-12-01
---

:::statement
닫힌구간과 그 기호는 [[interval]]의 것이고, 곱집합 $A \times B$와 순서쌍은 [[cartesian-product]]의 것이다. $[a, b]$의 분할과 그 점 $x_0, \dots, x_n$, $i$번째 작은 구간 $[x_{i-1}, x_i]$, 길이 $\Delta x_i$는 [[partition-of-an-interval]]의 것이고, 세분과 공통 세분은 [[refinement-of-a-partition]]의 것이며, 균등 분할 $P_k$는 [[uniform-partition]]의 것이다. 유한 합과 이중 합은 [[finite-sum-of-reals]]과 [[finite-double-sum-of-reals]]의 것이다.

아래에서 $a$, $b$, $c$, $d$는 $a < b$이고 $c < d$인 실수이고, $I = [a, b]$, $J = [c, d]$이다. 곱집합 $I \times J$는 거리공간과 완비성 강의의 [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]에서 부른 닫힌 직사각형이다.

**$I \times J$의 분할.** $P$가 $[a, b]$의 분할이고 $Q$가 $[c, d]$의 분할일 때, 순서쌍 $(P, Q)$를 $I \times J$의 **분할**(partition of $I \times J$)이라 한다. 집합의 분할, $[a, b]$의 분할과 섞이지 않도록 이 개념은 늘 "$I \times J$의 분할"처럼 직사각형을 붙여 쓴다.

**작은 직사각형과 넓이.** $(P, Q)$를 $I \times J$의 분할이라 하고, $P$의 점을 $x_0, \dots, x_n$, $Q$의 점을 $y_0, \dots, y_m$이라 하자. $1 \le i \le n$, $1 \le j \le m$인 정수의 쌍 $(i, j)$마다 곱집합
$$
[x_{i-1}, x_i] \times [y_{j-1}, y_j]
$$
를 $(P, Q)$의 $(i, j)$번째 **작은 직사각형**(subrectangle)이라 하고, 실수 $\Delta x_i \Delta y_j$를 그 **넓이**(area)라 한다. 실수 $(b - a)(d - c)$를 $I \times J$의 넓이라 한다.

**세분.** $(P, Q)$와 $(P', Q')$이 $I \times J$의 분할일 때, $(P', Q')$이 $(P, Q)$의 **세분**(refinement)인 것은 정확히 $P'$이 $P$의 세분이고 $Q'$이 $Q$의 세분일 때, 곧 $P \subseteq P'$이고 $Q \subseteq Q'$일 때이다. $(P, Q) = (P', Q')$인 경우도 포함한다. $I \times J$의 두 분할의 세분이 되는 $I \times J$의 분할을 두 분할의 **공통 세분**(common refinement)이라 한다.

다음이 성립한다. (1)–(3)과 (7)에서 $(P, Q)$는 $I \times J$의 분할이고, 그 점과 작은 직사각형은 위와 같다.

1. (작은 직사각형) $1 \le i \le n$, $1 \le j \le m$이면 $x_{i-1} < x_i$, $y_{j-1} < y_j$이고, 넓이는 $0 < \Delta x_i \Delta y_j$이다. $(i, j)$번째 작은 직사각형은 점 $(x_{i-1}, y_{j-1})$을 원소로 갖고 $I \times J$의 부분집합이다.
2. (덮기) $I \times J$의 모든 점 $(x, y)$에 대하여, $(x, y)$를 원소로 갖는 작은 직사각형이 있다. 곧 $x \in [x_{i-1}, x_i]$이고 $y \in [y_{j-1}, y_j]$인 정수 $i$($1 \le i \le n$)와 $j$($1 \le j \le m$)가 있다.
3. (넓이의 합)
   $$
   \begin{aligned}
   &\sum_{i=1}^{n} \sum_{j=1}^{m} \Delta x_i \Delta y_j \\
   &\quad = \sum_{j=1}^{m} \sum_{i=1}^{n} \Delta x_i \Delta y_j \\
   &\quad = (b - a)(d - c)
   \end{aligned}
   $$
   이다.
4. (가장 간단한 분할) $(\{a, b\}, \{c, d\})$는 $I \times J$의 분할이고 $n = m = 1$이다. 그 유일한 작은 직사각형은 $I \times J$이고 넓이는 $(b - a)(d - c)$이다.
5. (세분 관계와 공통 세분) 아래에서 $(P, Q)$, $(P', Q')$, $(P'', Q'')$, $(P_1, Q_1)$은 $I \times J$의 분할이다.
   - (i) $(P, Q)$는 $(P, Q)$의 세분이다. $(P', Q')$이 $(P, Q)$의 세분이고 $(P, Q)$가 $(P', Q')$의 세분이면 $(P, Q) = (P', Q')$이다. $(P', Q')$이 $(P, Q)$의 세분이고 $(P'', Q'')$이 $(P', Q')$의 세분이면 $(P'', Q'')$은 $(P, Q)$의 세분이다.
   - (ii) $(P \cup P_1, Q \cup Q_1)$은 $I \times J$의 분할이고 $(P, Q)$와 $(P_1, Q_1)$의 공통 세분이다. $(P, Q)$와 $(P_1, Q_1)$의 모든 공통 세분 $(P'', Q'')$에서 $P \cup P_1 \subseteq P''$이고 $Q \cup Q_1 \subseteq Q''$이다.
   - (iii) (한 변씩 세분하기) $(P', Q')$이 $(P, Q)$의 세분이면 $(P', Q)$는 $I \times J$의 분할이고, $(P', Q)$는 $(P, Q)$의 세분이며 $(P', Q')$은 $(P', Q)$의 세분이다.
6. (두 변이 모두 짧은 균등 분할) 자연수 $k$에 대하여 $[a, b]$의 $P_k$와 $[c, d]$의 $P_k$로 만든 순서쌍은 $I \times J$의 분할이다. 모든 양수 $\delta$에 대하여 다음을 만족하는 자연수 $N$이 있다: $N \le k$인 모든 자연수 $k$에서, 분할 ($[a, b]$의 $P_k$, $[c, d]$의 $P_k$)의 모든 작은 직사각형의 두 변의 길이가 $\delta$보다 작다. 곧 그 분할의 점을 $x_0, \dots, x_k$와 $y_0, \dots, y_k$라 하면 모든 $i$, $j$에서 $\Delta x_i < \delta$이고 $\Delta y_j < \delta$이다.
7. (같은 작은 직사각형의 두 점) 두 점 $(x, y)$, $(x', y')$이 모두 $(i, j)$번째 작은 직사각형의 원소이면 $|x - x'| \le \Delta x_i$이고 $|y - y'| \le \Delta y_j$이다.
:::

:::english
Closed intervals and their notation are those of the entry on intervals, and Cartesian products $A \times B$ and ordered pairs are those of the entry on Cartesian products. Partitions of $[a, b]$ with their points $x_0, \dots, x_n$, the $i$th subinterval $[x_{i-1}, x_i]$ and the length $\Delta x_i$ are those of the entry on partitions of an interval; refinements and common refinements are those of the entry on refinements of a partition; and the uniform partitions $P_k$ are those of the entry on uniform partitions. Finite sums and double sums are those of the entries on finite sums of real numbers and on finite double sums of real numbers.

Below, $a$, $b$, $c$, $d$ are real numbers with $a < b$ and $c < d$, and $I = [a, b]$, $J = [c, d]$. The Cartesian product $I \times J$ is the closed rectangle so named in the entry on continuous functions on a closed rectangle in the course on metric spaces and completeness.

**Partitions of $I \times J$.** If $P$ is a partition of $[a, b]$ and $Q$ is a partition of $[c, d]$, the ordered pair $(P, Q)$ is called a **partition of $I \times J$**. To keep this notion apart from partitions of a set and partitions of $[a, b]$, it is always written with the rectangle attached, as in "a partition of $I \times J$".

**Subrectangles and area.** Let $(P, Q)$ be a partition of $I \times J$, let the points of $P$ be $x_0, \dots, x_n$, and let the points of $Q$ be $y_0, \dots, y_m$. For each pair $(i, j)$ of integers with $1 \le i \le n$, $1 \le j \le m$, the Cartesian product
$$
[x_{i-1}, x_i] \times [y_{j-1}, y_j]
$$
is called the $(i, j)$th **subrectangle** of $(P, Q)$, and the real number $\Delta x_i \Delta y_j$ is called its **area**. The real number $(b - a)(d - c)$ is called the area of $I \times J$.

**Refinement.** For partitions $(P, Q)$ and $(P', Q')$ of $I \times J$, $(P', Q')$ is a **refinement** of $(P, Q)$ exactly when $P'$ is a refinement of $P$ and $Q'$ is a refinement of $Q$, that is, when $P \subseteq P'$ and $Q \subseteq Q'$. The case $(P, Q) = (P', Q')$ is included. A partition of $I \times J$ that is a refinement of each of two partitions of $I \times J$ is called a **common refinement** of the two.

The following hold. In (1)–(3) and (7), $(P, Q)$ is a partition of $I \times J$ with points and subrectangles as above.

1. (Subrectangles) If $1 \le i \le n$ and $1 \le j \le m$, then $x_{i-1} < x_i$, $y_{j-1} < y_j$, and the area satisfies $0 < \Delta x_i \Delta y_j$. The $(i, j)$th subrectangle contains the point $(x_{i-1}, y_{j-1})$ and is a subset of $I \times J$.
2. (Covering) For every point $(x, y)$ of $I \times J$ there is a subrectangle containing $(x, y)$; that is, there are integers $i$ ($1 \le i \le n$) and $j$ ($1 \le j \le m$) with $x \in [x_{i-1}, x_i]$ and $y \in [y_{j-1}, y_j]$.
3. (Sum of the areas)
   $$
   \begin{aligned}
   &\sum_{i=1}^{n} \sum_{j=1}^{m} \Delta x_i \Delta y_j \\
   &\quad = \sum_{j=1}^{m} \sum_{i=1}^{n} \Delta x_i \Delta y_j \\
   &\quad = (b - a)(d - c) .
   \end{aligned}
   $$
4. (The simplest partition) $(\{a, b\}, \{c, d\})$ is a partition of $I \times J$ with $n = m = 1$. Its only subrectangle is $I \times J$, of area $(b - a)(d - c)$.
5. (The refinement relation and common refinements) Below, $(P, Q)$, $(P', Q')$, $(P'', Q'')$, $(P_1, Q_1)$ are partitions of $I \times J$.
   - (i) $(P, Q)$ is a refinement of $(P, Q)$. If $(P', Q')$ is a refinement of $(P, Q)$ and $(P, Q)$ is a refinement of $(P', Q')$, then $(P, Q) = (P', Q')$. If $(P', Q')$ is a refinement of $(P, Q)$ and $(P'', Q'')$ is a refinement of $(P', Q')$, then $(P'', Q'')$ is a refinement of $(P, Q)$.
   - (ii) $(P \cup P_1, Q \cup Q_1)$ is a partition of $I \times J$ and a common refinement of $(P, Q)$ and $(P_1, Q_1)$. Every common refinement $(P'', Q'')$ of $(P, Q)$ and $(P_1, Q_1)$ satisfies $P \cup P_1 \subseteq P''$ and $Q \cup Q_1 \subseteq Q''$.
   - (iii) (Refining one side at a time) If $(P', Q')$ is a refinement of $(P, Q)$, then $(P', Q)$ is a partition of $I \times J$, $(P', Q)$ is a refinement of $(P, Q)$, and $(P', Q')$ is a refinement of $(P', Q)$.
6. (Uniform partitions with both sides short) For a natural number $k$, the ordered pair formed by $P_k$ of $[a, b]$ and $P_k$ of $[c, d]$ is a partition of $I \times J$. For every positive $\delta$ there is a natural number $N$ such that, for every natural number $k$ with $N \le k$, both side lengths of every subrectangle of the partition ($P_k$ of $[a, b]$, $P_k$ of $[c, d]$) are less than $\delta$; that is, if the points of that partition are $x_0, \dots, x_k$ and $y_0, \dots, y_k$, then $\Delta x_i < \delta$ and $\Delta y_j < \delta$ for all $i$, $j$.
7. (Two points of the same subrectangle) If two points $(x, y)$ and $(x', y')$ both belong to the $(i, j)$th subrectangle, then $|x - x'| \le \Delta x_i$ and $|y - y'| \le \Delta y_j$.
:::

## 직관

직사각형 모양의 밭을 가로줄과 세로줄을 그어 작은 밭으로 나눈다고 생각해 봅시다. 가로축의 어느 자리에 세로줄을 그을지가 $[a, b]$의 분할 $P$이고, 세로축의 어느 자리에 가로줄을 그을지가 $[c, d]$의 분할 $Q$입니다. 두 방향의 줄이 정해지면 작은 밭이 모두 정해지므로, 이 항목은 분할을 두 구간의 분할의 순서쌍 $(P, Q)$로 정의합니다. 비유와 정의가 맞는 곳은 "줄이 밭의 한쪽 끝에서 다른 쪽 끝까지 이어진다"는 점입니다. 아래 반례처럼 줄을 중간에서 멈춘 나눔은 어떤 분할의 작은 직사각형들로도 나오지 않을 수 있습니다.

작은 직사각형에 번호를 하나씩 매기지 않고 쌍 $(i, j)$로 부르는 것은, 그렇게 하면 넓이나 다르부 합을 이중 합으로 바로 쓸 수 있기 때문입니다. (3)이 그 첫 예입니다. 넓이 $\Delta x_i \Delta y_j$는 "$i$에만 걸린 수"와 "$j$에만 걸린 수"의 곱이어서, 넓이의 합은 길이의 합 두 개의 곱 $(b - a)(d - c)$가 됩니다.

세분은 줄을 더 긋는 것입니다. (5)의 (iii)은 세로줄을 먼저 더 긋고 가로줄을 나중에 더 그어도 된다는 말이고, 다음 항목들에서 세분의 성질을 한 변씩 1차원의 사실로 줄여 보이는 데 씁니다.

## 증명

:::idea
점, 작은 구간, 길이에 관한 것은 모두 두 구간의 분할에 대한 사실을 한 좌표씩 쓴 것이다. 넓이의 합은 이중 합의 곱의 펼침과 길이의 합으로 보인다.
:::

:::hint
(2): 점 $(x, y)$가 $I \times J$에 속한다는 것은 $x \in I$이고 $y \in J$라는 것이다. 좌표마다 [[partition-of-an-interval|구간의 분할]]의 (3)의 (i)을 쓴다.
:::

:::hint
(6): $[a, b]$와 $[c, d]$에서 [[uniform-partition|균등 분할]]의 (2)가 주는 두 자연수 가운데 큰 쪽을 $N$으로 잡는다.
:::

:::proof
"분할 ($n$)", "세분 ($n$)", "균등 ($n$)", "이중 ($n$)"은 각각 [[partition-of-an-interval]], [[refinement-of-a-partition]], [[uniform-partition]], [[finite-double-sum-of-reals]]의 번호이고, "순서 ($n$)"은 [[order-properties-of-reals]]의 번호이며, (K…)는 [[real-number-arithmetic]]의 진술이다. 곱집합의 원소 $(x, y)$가 $A \times B$에 속하는 것은 정확히 $x \in A$이고 $y \in B$일 때이다([[cartesian-product]]).

**정의가 뜻을 갖는다는 것.** 분할 (1)에 의해 $n$, $m$과 점들은 $P$, $Q$만으로 정해지고 $n \ge 1$, $m \ge 1$이다. 분할 (2)에 의해 $x_{i-1} < x_i$, $y_{j-1} < y_j$이므로 닫힌구간 $[x_{i-1}, x_i]$, $[y_{j-1}, y_j]$의 기호를 쓸 수 있고, 작은 직사각형과 넓이가 쌍 $(i, j)$마다 하나씩 정해진다.

**1의 증명.** 분할 (2)에 의해 $x_{i-1} < x_i$, $y_{j-1} < y_j$, $0 < \Delta x_i$, $0 < \Delta y_j$이고, $[x_{i-1}, x_i] \subseteq [a, b]$, $[y_{j-1}, y_j] \subseteq [c, d]$이며 $x_{i-1} \in [x_{i-1}, x_i]$, $y_{j-1} \in [y_{j-1}, y_j]$이다. 순서 (4)의 (i)을 $0 < \Delta y_j$와 $0 < \Delta x_i$에 쓰면 $0 \cdot \Delta y_j < \Delta x_i \Delta y_j$이고, (K9)에 의해 $0 < \Delta x_i \Delta y_j$이다. $(x_{i-1}, y_{j-1})$은 $x_{i-1} \in [x_{i-1}, x_i]$이고 $y_{j-1} \in [y_{j-1}, y_j]$이므로 작은 직사각형의 원소이다. 작은 직사각형의 점 $(x, y)$는 $x \in [x_{i-1}, x_i] \subseteq I$이고 $y \in [y_{j-1}, y_j] \subseteq J$이므로 $I \times J$의 원소이다.

**2의 증명.** $(x, y) \in I \times J$이면 $x \in [a, b]$이고 $y \in [c, d]$이다. 분할 (3)의 (i)을 $P$와 $x$에 쓰면 $x \in [x_{i-1}, x_i]$인 $i$가 있고, $Q$와 $y$에 쓰면 $y \in [y_{j-1}, y_j]$인 $j$가 있다. 그러면 $(x, y)$는 $(i, j)$번째 작은 직사각형의 원소이다.

**3의 증명.** $\Delta x_i$는 $1 \le i \le n$에서, $\Delta y_j$는 $1 \le j \le m$에서 정해진 실수이다. 이중 (3)을 $a_i = \Delta x_i$, $b_j = \Delta y_j$에 쓰고 분할 (7)을 쓰면
$$
\begin{aligned}
&\sum_{i=1}^{n} \sum_{j=1}^{m} \Delta x_i \Delta y_j \\
&\quad = \Bigl( \sum_{i=1}^{n} \Delta x_i \Bigr) \Bigl( \sum_{j=1}^{m} \Delta y_j \Bigr) \\
&\quad = (b - a)(d - c)
\end{aligned}
$$
이다. 첫째 등식은 이중 (1)이다.

**4의 증명.** 분할 (4)에 의해 $\{a, b\}$는 원소가 $2$개인 $[a, b]$의 분할이고 그 점은 $x_0 = a$, $x_1 = b$이며, $\{c, d\}$도 같다. 따라서 $n = m = 1$이고 유일한 작은 직사각형은 $(1, 1)$번째의 $[a, b] \times [c, d] = I \times J$, 넓이는 $(b - a)(d - c)$이다.

**5의 증명.** (i): 세분 (6)을 $[a, b]$의 분할과 $[c, d]$의 분할에 각각 쓴다. 둘째 문장에서는 $P = P'$이고 $Q = Q'$이므로 두 순서쌍이 같다([[cartesian-product]]).

(ii): 세분 (2)에 의해 $P \cup P_1$은 $[a, b]$의 분할이고 $P$와 $P_1$의 공통 세분이며, $Q \cup Q_1$도 $[c, d]$에서 같다. 따라서 $(P \cup P_1, Q \cup Q_1)$은 $I \times J$의 분할이고 정의에 의해 두 분할의 세분이다. $(P'', Q'')$이 공통 세분이면 $P''$은 $P$와 $P_1$의 공통 세분이고 $Q''$은 $Q$와 $Q_1$의 공통 세분이므로, 세분 (2)의 마지막 문장에 의해 $P \cup P_1 \subseteq P''$이고 $Q \cup Q_1 \subseteq Q''$이다.

(iii): $P'$은 $[a, b]$의 분할이고 $Q$는 $[c, d]$의 분할이므로 $(P', Q)$는 $I \times J$의 분할이다. $P \subseteq P'$이고 $Q \subseteq Q$이므로 $(P', Q)$는 $(P, Q)$의 세분이고, $P' \subseteq P'$이고 $Q \subseteq Q'$이므로 $(P', Q')$은 $(P', Q)$의 세분이다.

**6의 증명.** 균등 (1)에 의해 $[a, b]$의 $P_k$는 $[a, b]$의 분할이고 $[c, d]$의 $P_k$는 $[c, d]$의 분할이므로, 둘의 순서쌍은 $I \times J$의 분할이다. 양수 $\delta$가 주어지면 균등 (2)를 $[a, b]$에 써서 자연수 $N_1$을, $[c, d]$에 써서 자연수 $N_2$를 얻는다: $N_1 \le k$인 모든 자연수 $k$에서 $[a, b]$의 $P_k$의 모든 작은 구간의 길이가 $\delta$보다 작고, $N_2 \le k$인 모든 자연수 $k$에서 $[c, d]$의 $P_k$의 모든 작은 구간의 길이가 $\delta$보다 작다. $N = \max\{N_1, N_2\}$로 두면 [[absolute-value]]의 (10)에 의해 $N$은 $N_1$이거나 $N_2$이므로 자연수이고, $N_1 \le N$, $N_2 \le N$이다. $N \le k$이면 순서 (1)의 (v)에 의해 $N_1 \le k$이고 $N_2 \le k$이므로, 분할 ($[a, b]$의 $P_k$, $[c, d]$의 $P_k$)의 작은 직사각형의 두 변의 길이 $\Delta x_i$, $\Delta y_j$는 모두 $\delta$보다 작다.

**7의 증명.** $(x, y)$와 $(x', y')$이 $(i, j)$번째 작은 직사각형의 원소이므로 $x_{i-1} \le x \le x_i$이고 $x_{i-1} \le x' \le x_i$이다. 순서 (3)의 (iii)에 의해 $-x' \le -x_{i-1}$이므로, 순서 (2)의 (iii)을 $x \le x_i$와 $-x' \le -x_{i-1}$에 쓰면 $x - x' \le x_i - x_{i-1} = \Delta x_i$이다. $x$와 $x'$의 자리를 바꾸어 같은 논법을 쓰면 $x' - x \le \Delta x_i$이고, 순서 (3)의 (iii)에 의해 $-\Delta x_i \le -(x' - x)$이고, (K12)의 (iv), (K9), (K1)에 의해 $-(x' - x) = (-x') + x = x - x'$이다. 따라서 $-\Delta x_i \le x - x' \le \Delta x_i$이고, [[absolute-value]]의 (7)에 의해 $|x - x'| \le \Delta x_i$이다. $y$, $y'$에 대해서도 같다. $\blacksquare$
:::

## 예시와 반례

:::example[세 줄과 세 줄로 나눈 직사각형]
$I = [0, 3]$, $J = [-1, 2]$에서 $P = \{0, 1, 3\}$, $Q = \{-1, 0, 2\}$로 둡니다. 점은 $x_0 = 0$, $x_1 = 1$, $x_2 = 3$과 $y_0 = -1$, $y_1 = 0$, $y_2 = 2$이므로 $n = m = 2$이고, 길이는 $\Delta x_1 = 1$, $\Delta x_2 = 2$, $\Delta y_1 = 1$, $\Delta y_2 = 2$입니다. 작은 직사각형은 넷입니다.
$$
\begin{aligned}
(1, 1)&: [0, 1] \times [-1, 0], \text{ 넓이 } 1, \\
(1, 2)&: [0, 1] \times [0, 2], \text{ 넓이 } 2, \\
(2, 1)&: [1, 3] \times [-1, 0], \text{ 넓이 } 2, \\
(2, 2)&: [1, 3] \times [0, 2], \text{ 넓이 } 4.
\end{aligned}
$$
넓이의 합은 $1 + 2 + 2 + 4 = 9$이고, (3)대로 $(3 - 0)(2 - (-1)) = 9$입니다. 점 $(1, 0)$은 네 작은 직사각형 모두의 원소여서, (2)의 $i$, $j$는 하나로 정해지지 않을 수 있습니다.
:::

:::counterexample[격자가 아닌 나눔]
$[0, 2] \times [0, 2]$를 세 직사각형 $[0, 1] \times [0, 2]$, $[1, 2] \times [0, 1]$, $[1, 2] \times [1, 2]$로 나누면 세 직사각형은 $[0, 2] \times [0, 2]$를 덮고 넓이의 합도 $2 + 1 + 1 = 4$입니다. 그러나 이 세 직사각형을 모두 작은 직사각형으로 갖는 $[0, 2] \times [0, 2]$의 분할 $(P, Q)$는 없습니다. 그런 분할이 있다면, $[1, 2] \times [0, 1]$이 작은 직사각형이므로 $0$과 $1$이 $Q$의 이웃한 두 점이고, $[0, 1] \times [0, 2]$가 작은 직사각형이므로 $0$과 $2$도 $Q$의 이웃한 두 점, 곧 어떤 $j$에서 $y_{j-1} = 0$이고 $y_j = 2$입니다. 그런데 $1 \in Q$이므로 $1 = y_k$인 $k$가 있고, $0 < 1 < 2$와 [[partition-of-an-interval|구간의 분할]]의 (1)에서 $j - 1 < k < j$가 되어 정수 $k$가 있을 수 없습니다. 줄을 끝까지 그은 분할 $(\{0, 1, 2\}, \{0, 1, 2\})$에서는 첫째 직사각형이 두 작은 직사각형 $[0, 1] \times [0, 1]$과 $[0, 1] \times [1, 2]$로 갈립니다.
:::

## 확인 질문

:::check[$P$가 원소를 $4$개, $Q$가 원소를 $3$개 갖는 집합일 때 $I \times J$의 분할 $(P, Q)$의 작은 직사각형은 몇 개인가?]
$6$개입니다. [[partition-of-an-interval|구간의 분할]]의 (1)에 의해 $P$의 점은 $x_0, \dots, x_3$이므로 $n = 3$이고, $Q$의 점은 $y_0, y_1, y_2$이므로 $m = 2$입니다. 작은 직사각형은 $1 \le i \le 3$, $1 \le j \le 2$인 쌍 $(i, j)$마다 하나이므로 $3 \cdot 2 = 6$개입니다.
:::

:::check[$[0, 2] \times [0, 2]$의 분할 $(\{0, 1, 2\}, \{0, 2\})$와 $(\{0, 2\}, \{0, 1, 2\})$ 가운데 한쪽이 다른 쪽의 세분인가?]
아닙니다. 첫째가 둘째의 세분이려면 $\{0, 1, 2\} \subseteq \{0, 1, 2\}$와 함께 $\{0, 1, 2\} \subseteq \{0, 2\}$여야 하는데 $1 \notin \{0, 2\}$입니다. 둘째가 첫째의 세분이려면 $\{0, 1, 2\} \subseteq \{0, 2\}$여야 하므로 마찬가지로 아닙니다. 두 분할의 공통 세분 가운데 가장 작은 것은 (5)의 (ii)에 의해 $(\{0, 1, 2\}, \{0, 1, 2\})$입니다.
:::
