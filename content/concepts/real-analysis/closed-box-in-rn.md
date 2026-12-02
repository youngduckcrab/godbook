---
title: ℝⁿ 의 닫힌 상자와 부피
title_en: Closed Boxes in ℝⁿ and Their Volume
aliases: [닫힌 상자, 열린 상자, 상자의 부피, 비퇴화 상자, 퇴화 상자, 변의 길이, closed box, open box, closed rectangle in R^n, volume of a box, degenerate box, nondegenerate box]
kind: definition
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "ℝⁿ 의 두 점 a, b (모든 자리에서 a_k ≤ b_k) 가 정하는 닫힌 상자, 그 변의 길이와 부피(변의 길이의 곱), 비퇴화·퇴화 닫힌 상자, 열린 상자를 정의한다. 상자가 a, b 를 정한다는 것, 부피의 부호, 닫혀 있고 콤팩트하며 볼록이라는 것, 같은 상자의 두 점의 거리, 내부, 하이네–보렐 정리의 닫힌 상자와의 일치, n = 1, 2 의 꼴, 이어 붙인 상자, 평행이동, 두 상자의 교집합과 포함을 함께 진술한다."
requires: [set, subset, set-operations, function, cartesian-product, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, square-root-exists, mathematical-induction, finite-set, image-of-finite-set, upper-bound-and-supremum, maximum-of-finite-set, interval, real-function-space, finite-sum-of-vectors, finite-product-of-reals, power-of-a-real-number, sum-over-a-finite-set, metric-space, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, topology-examples, interior-and-closure, compact-space, heine-borel-in-rn, convex-set, rn-identifications-and-concatenation, partition-of-a-rectangle]
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.1.1 소절, Definition 10.1.1 과 부피 V(R) 의 정의 (p.91); 10.1.4 소절, 'longest side at most α' 의 정의와 Proposition 10.1.14 (p.97–98); 10.5.1 소절, Proposition 10.5.1 앞 문단 (p.123); 10.1.6 소절, Exercise 10.1.3 (p.101)"
    checked: original
    note: "출처 Definition 10.1.1(p.91)은 모든 k 에서 a_k ≤ b_k 인 (a_1, …, a_n), (b_1, …, b_n) 에 대해 곱 [a_1, b_1] × ⋯ × [a_n, b_n] 을 closed rectangle 이라 하고 a_k = b_k 를 허락하며, 모든 k 에서 a_k < b_k 이면 (a_1, b_1) × ⋯ × (a_n, b_n) 을 open rectangle 이라 한다. 그 뒤 문단에서 두 직사각형의 n차원 부피를 V(R) = (b_1 − a_1)(b_2 − a_2) ⋯ (b_n − a_n) 으로 정한다. 이 항목은 이 사이트의 ℝⁿ 이 함수 {1, …, n} → ℝ 의 집합이므로 곱집합 대신 {x ∈ ℝⁿ : 모든 k 에서 a_k ≤ x_k ≤ b_k} 로 정의하고, 이름을 '닫힌 상자'(closed box), 부피의 기호를 vol(R) 로 쓴다. 출처는 V(R) 을 R 에 붙은 값으로 쓰고, 이 항목은 그렇게 쓸 수 있다는 것(집합 R 이 a, b 를 정한다는 것)을 (1)로 증명한다. 출처 p.97 은 모든 k 에서 b_k − a_k ≤ α 이면 'longest side at most α' 라 하고, Proposition 10.1.14(p.98)는 그때 R 의 두 점이 ‖x − y‖ ≤ √n α 를 만족한다고 진술한다. 이 항목의 (4)의 둘째 문장이 그것이고, 증명도 출처처럼 좌표마다의 부등식에서 나온다. 출처 10.5.1 소절(p.123)의 Proposition 10.5.1 앞 문단은 S 를 포함하는 두 닫힌 직사각형에 대해 'R ∩ R′ is a closed rectangle also containing S' 라고 적는다. 이 항목의 (10)은 두 닫힌 상자의 교집합이 공집합이 되는 경우를 나누어 그 꼴을 진술한다. 출처 Exercise 10.1.3(p.101)은 한 변의 길이가 0 인 닫힌 직사각형을 다루고, 예시 '평면의 퇴화한 상자'도 그런 상자이다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, Definition 7.1.1 과 그 뒤 문단, trench_real_analysis.tex:31253–31279"
    checked: original
    note: "Trench 의 Definition 7.1.1 은 닫힌구간 n 개의 곱을 coordinate rectangle, V(R) = (b_1 − a_1) ⋯ (b_n − a_n) 을 content, b_k − a_k 를 edge lengths 라 하고, 어떤 r 에서 a_r = b_r 이면 V(R) = 0 이고 R 을 degenerate, 아니면 nondegenerate 라 한다. 이 항목의 '변의 길이', '퇴화·비퇴화'와 (2)의 (ii)의 한 방향이 그것이다. 그 뒤 문단(줄 31275–31279)은 n = 1, 2, 3 이면 V(R) 이 구간의 길이, 직사각형의 넓이, 직육면체의 부피라고 적는다. 이 항목의 (7)이 n = 1, 2 에서 그것을 이 사이트의 ℝ¹, ℝ² 로 진술한다. 예시 '평면의 퇴화한 상자'는 이 정의의 degenerate rectangle 과 같은 대상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(경계 문장, 출처가 독자에게 남긴 단계의 증명). 자기 검토에서 경계 경우에서 거짓이던 설명 문장 4건과 메모 4곳을 고쳤다."
added: 2026-12-02
---

:::statement
$n$은 자연수이고, $\mathbb{R}^n$은 [[real-function-space|실숫값 함수의 공간]]의 것이며, $x \in \mathbb{R}^n$의 $k$에서의 값을 $x_k$로 쓴다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]] $d(x, y) = \lVert x - y \rVert$와 그 거리위상([[topology-examples]]의 (4))을 준다. 열린 공 $B(p, r)$는 [[open-ball]]의 것이고, 열린집합과 닫힌집합은 [[open-set-in-metric-space]]의 것이며, 내부 $\operatorname{Int} A$는 [[interior-and-closure]]의 것이다. 콤팩트 부분집합은 [[compact-space]]의 것이고, 볼록집합은 [[convex-set]]의 것이다. 길이 $n$인 실수의 열의 곱 $s_1 s_2 \cdots s_n$은 [[finite-product-of-reals]]의 것이다.

**닫힌 상자.** $a, b \in \mathbb{R}^n$이 모든 $k \in \{1, \dots, n\}$에서 $a_k \le b_k$를 만족한다고 하자. 집합
$$
\begin{aligned}
&\{x \in \mathbb{R}^n : \text{모든 } k \in \{1, \dots, n\} \\
&\qquad \text{에서 } a_k \le x_k \le b_k\}
\end{aligned}
$$
를 $a$와 $b$가 **정하는 닫힌 상자**라 한다. $\mathbb{R}^n$의 부분집합 $R$가 **닫힌 상자**(closed box)인 것은 정확히 이런 $a$, $b$가 있어 $R$가 $a$와 $b$가 정하는 닫힌 상자일 때이다. 아래 (1)에 의해 $a$와 $b$는 $R$만으로 정해진다. 그래서 $k \in \{1, \dots, n\}$마다 실수 $b_k - a_k$를 $R$의 $k$번째 **변의 길이**(side length)라 하고, 길이 $n$인 열 $b_1 - a_1, \dots, b_n - a_n$의 곱
$$
\begin{aligned}
\operatorname{vol}(R) &= (b_1 - a_1)(b_2 - a_2) \\
&\qquad \cdots (b_n - a_n)
\end{aligned}
$$
을 $R$의 **부피**(volume)라 한다. 모든 $k$에서 $a_k < b_k$이면 $R$를 **비퇴화**(nondegenerate) 닫힌 상자라 하고, $a_k = b_k$인 $k$가 있으면 **퇴화**(degenerate) 닫힌 상자라 한다.

**열린 상자.** $a, b \in \mathbb{R}^n$이 모든 $k$에서 $a_k < b_k$를 만족하면, 모든 $k$에서 $a_k < x_k < b_k$인 $x \in \mathbb{R}^n$ 전체의 집합을 $a$와 $b$가 정하는 **열린 상자**(open box)라 한다.

다음이 성립한다. 아래에서 $R$는 $a$와 $b$가 정하는 닫힌 상자이다.

1. (상자가 정하는 두 점) $a \in R$이고 $b \in R$이다. 모든 $k$에서 $\{x_k : x \in R\} = \{t \in \mathbb{R} : a_k \le t \le b_k\}$이고, 이 집합의 최솟값은 $a_k$, 최댓값은 $b_k$이다. 따라서 $a'$과 $b'$이 정하는 닫힌 상자가 $R$와 같으면 $a' = a$이고 $b' = b$이다.
2. (부피)
   - (i) (곱의 비교) $N$이 자연수이고 길이 $N$인 실수의 열 $s_1, \dots, s_N$과 $t_1, \dots, t_N$이 모든 $k$에서 $0 \le s_k \le t_k$를 만족하면 $0 \le s_1 \cdots s_N \le t_1 \cdots t_N$이다. 모든 $k$에서 $0 < s_k$이면 $0 < s_1 \cdots s_N$이다.
   - (ii) $0 \le \operatorname{vol}(R)$이다. $\operatorname{vol}(R) = 0$인 것은 정확히 $R$가 퇴화일 때이고, $0 < \operatorname{vol}(R)$인 것은 정확히 $R$가 비퇴화일 때이다.
3. (닫혀 있고 콤팩트하며 볼록) $R$는 $\mathbb{R}^n$에서 닫힌집합이고, $\mathbb{R}^n$의 콤팩트 부분집합이며, 볼록집합이다.
4. (같은 상자의 두 점) $x, y \in R$이면 모든 $k$에서 $|x_k - y_k| \le b_k - a_k$이다. 실수 $s$가 모든 $k$에서 $b_k - a_k \le s$를 만족하면, $R$의 모든 점 $x$, $y$에서 $\lVert x - y \rVert \le \sqrt{n}\,s$이다.
5. (내부) $x \in \mathbb{R}^n$이 $\operatorname{Int} R$의 원소인 것은 정확히 모든 $k$에서 $a_k < x_k < b_k$일 때이다. 따라서 $R$가 퇴화이면 $\operatorname{Int} R = \emptyset$이다. $R$가 비퇴화이면 $\operatorname{Int} R$는 $a$와 $b$가 정하는 열린 상자이고, 원소 $\frac{1}{2}(a + b)$를 가지며, $\mathbb{R}^n$에서 열린집합이다.
6. (반지름 $r$인 닫힌 상자) 실수 $r > 0$에 대하여 $(-r, \dots, -r)$와 $(r, \dots, r)$이 정하는 닫힌 상자는 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 반지름 $r$인 닫힌 상자이다. 이 상자는 비퇴화이고 모든 변의 길이가 $2r$이며 부피는 $(2r)^n$이다.
7. ($n = 1$과 $n = 2$) 아래의 $te_1$과 전단사 $\varphi : \mathbb{R} \times \mathbb{R} \to \mathbb{R}^2$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)와 (3)의 것이다. 이 번호의 $a$, $b$, $c$, $d$는 실수이고 위의 $R$를 정하는 점과 관계없다.
   - (i) $\mathbb{R}^1$의 부분집합이 닫힌 상자인 것은 정확히 $a \le b$인 실수 $a$, $b$가 있어 그 집합이 $\{te_1 : t \in \mathbb{R},\ a \le t \le b\}$일 때이다. 이 집합은 $ae_1$과 $be_1$이 정하는 닫힌 상자이고 부피는 $b - a$이다.
   - (ii) $a \le b$, $c \le d$인 실수 $a$, $b$, $c$, $d$에 대하여
     $$
     \begin{aligned}
     E = \{&(x, y) \in \mathbb{R} \times \mathbb{R} : \\
     &a \le x \le b,\ \\
     &c \le y \le d\}
     \end{aligned}
     $$
     로 두자. $\mathbb{R}^2$의 부분집합이 닫힌 상자인 것은 정확히 이런 $a$, $b$, $c$, $d$가 있어 그 집합이 $\varphi(E)$일 때이다. $\varphi(E)$는 $\varphi(a, c)$와 $\varphi(b, d)$가 정하는 닫힌 상자이고 부피는 $(b - a)(d - c)$이다. $a < b$이고 $c < d$이면 $E = [a, b] \times [c, d]$이고, $\varphi(E)$의 부피는 [[partition-of-a-rectangle|직사각형의 분할]]에서 정한 $[a, b] \times [c, d]$의 넓이와 같다.
8. (이어 붙인 상자) $m$이 자연수이고 $S \subseteq \mathbb{R}^m$이 $c$와 $d$가 정하는 닫힌 상자이면, 집합 $\{x \frown y : x \in R,\ y \in S\}$는 $a \frown c$와 $b \frown d$가 정하는 $\mathbb{R}^{n+m}$의 닫힌 상자이다(이어 붙인 벡터 $x \frown y$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 것). 이 상자를 $R \frown S$로 쓴다. 그 부피는 $\operatorname{vol}(R)\operatorname{vol}(S)$이고, $R \frown S$가 비퇴화인 것은 정확히 $R$와 $S$가 모두 비퇴화일 때이다.
9. (평행이동) $c \in \mathbb{R}^n$이면 $\{x + c : x \in R\}$는 $a + c$와 $b + c$가 정하는 닫힌 상자이고, 그 $k$번째 변의 길이는 모든 $k$에서 $R$의 $k$번째 변의 길이와 같으며, 부피는 $\operatorname{vol}(R)$이다.
10. (교집합) $R'$이 $a'$과 $b'$이 정하는 닫힌 상자이고, $p, q \in \mathbb{R}^n$을 모든 $k$에서 $p_k = \max\{a_k, a'_k\}$, $q_k = \min\{b_k, b'_k\}$로 정하자. 그러면
    $$
    \begin{aligned}
    &R \cap R' = \{x \in \mathbb{R}^n : \text{모든 } k \\
    &\qquad \text{에서 } p_k \le x_k \le q_k\}
    \end{aligned}
    $$
    이다. 따라서 $R \cap R'$가 공집합이 아닌 것은 정확히 모든 $k$에서 $p_k \le q_k$일 때이고, 그때 $R \cap R'$는 $p$와 $q$가 정하는 닫힌 상자이다.
11. (포함과 부피) $R'$이 $a'$과 $b'$이 정하는 닫힌 상자이면, $R \subseteq R'$인 것은 정확히 모든 $k$에서 $a'_k \le a_k$이고 $b_k \le b'_k$일 때이다. 이때 모든 $k$에서 $R$의 $k$번째 변의 길이는 $R'$의 $k$번째 변의 길이 이하이고, $\operatorname{vol}(R) \le \operatorname{vol}(R')$이다.
:::

:::english
$n$ is a natural number, $\mathbb{R}^n$ is as in the entry on spaces of real-valued functions, and the value of $x \in \mathbb{R}^n$ at $k$ is written $x_k$. We give $\mathbb{R}^n$ the euclidean metric $d(x, y) = \lVert x - y \rVert$ and its metric topology. Open balls $B(p, r)$, open and closed sets, the interior $\operatorname{Int} A$, compact subsets and convex sets are as in the corresponding entries. The product $s_1 s_2 \cdots s_n$ of a sequence of $n$ reals is as in the entry on finite products of reals.

**Closed boxes.** Let $a, b \in \mathbb{R}^n$ satisfy $a_k \le b_k$ for all $k \in \{1, \dots, n\}$. The set
$$
\begin{aligned}
&\{x \in \mathbb{R}^n : a_k \le x_k \le b_k \\
&\qquad \text{for all } k \in \{1, \dots, n\}\}
\end{aligned}
$$
is called the **closed box determined by** $a$ and $b$. A subset $R$ of $\mathbb{R}^n$ is a **closed box** exactly when there are such $a$, $b$ for which $R$ is the closed box determined by $a$ and $b$. By (1) below, $a$ and $b$ are determined by $R$ alone. So for each $k \in \{1, \dots, n\}$ the real number $b_k - a_k$ is called the $k$th **side length** of $R$, and the product of the sequence $b_1 - a_1, \dots, b_n - a_n$ of length $n$,
$$
\begin{aligned}
\operatorname{vol}(R) &= (b_1 - a_1)(b_2 - a_2) \\
&\qquad \cdots (b_n - a_n),
\end{aligned}
$$
is called the **volume** of $R$. If $a_k < b_k$ for all $k$, $R$ is called a **nondegenerate** closed box; if $a_k = b_k$ for some $k$, a **degenerate** closed box.

**Open boxes.** If $a, b \in \mathbb{R}^n$ satisfy $a_k < b_k$ for all $k$, the set of all $x \in \mathbb{R}^n$ with $a_k < x_k < b_k$ for all $k$ is called the **open box** determined by $a$ and $b$.

The following hold. Below, $R$ is the closed box determined by $a$ and $b$.

1. (The two points a box determines) $a \in R$ and $b \in R$. For every $k$, $\{x_k : x \in R\} = \{t \in \mathbb{R} : a_k \le t \le b_k\}$, and the minimum of this set is $a_k$ and its maximum is $b_k$. Hence if the closed box determined by $a'$ and $b'$ equals $R$, then $a' = a$ and $b' = b$.
2. (Volume)
   - (i) (Comparing products) If $N$ is a natural number and sequences of reals $s_1, \dots, s_N$ and $t_1, \dots, t_N$ of length $N$ satisfy $0 \le s_k \le t_k$ for all $k$, then $0 \le s_1 \cdots s_N \le t_1 \cdots t_N$. If $0 < s_k$ for all $k$, then $0 < s_1 \cdots s_N$.
   - (ii) $0 \le \operatorname{vol}(R)$. $\operatorname{vol}(R) = 0$ exactly when $R$ is degenerate, and $0 < \operatorname{vol}(R)$ exactly when $R$ is nondegenerate.
3. (Closed, compact and convex) $R$ is a closed set in $\mathbb{R}^n$, a compact subset of $\mathbb{R}^n$, and a convex set.
4. (Two points of one box) If $x, y \in R$, then $|x_k - y_k| \le b_k - a_k$ for all $k$. If a real number $s$ satisfies $b_k - a_k \le s$ for all $k$, then $\lVert x - y \rVert \le \sqrt{n}\,s$ for all points $x$, $y$ of $R$.
5. (Interior) $x \in \mathbb{R}^n$ belongs to $\operatorname{Int} R$ exactly when $a_k < x_k < b_k$ for all $k$. Hence if $R$ is degenerate, $\operatorname{Int} R = \emptyset$. If $R$ is nondegenerate, $\operatorname{Int} R$ is the open box determined by $a$ and $b$, contains $\frac{1}{2}(a + b)$, and is an open set in $\mathbb{R}^n$.
6. (The closed box of radius $r$) For a real number $r > 0$, the closed box determined by $(-r, \dots, -r)$ and $(r, \dots, r)$ is the closed box of radius $r$ of the entry on the Heine–Borel theorem in $\mathbb{R}^n$. It is nondegenerate, all its side lengths are $2r$, and its volume is $(2r)^n$.
7. ($n = 1$ and $n = 2$) Below, $te_1$ and the bijection $\varphi : \mathbb{R} \times \mathbb{R} \to \mathbb{R}^2$ are those of (2) and (3) of the entry on identifications and concatenation. In this item $a$, $b$, $c$, $d$ are real numbers unrelated to the points determining $R$ above.
   - (i) A subset of $\mathbb{R}^1$ is a closed box exactly when there are real numbers $a \le b$ for which it is $\{te_1 : t \in \mathbb{R},\ a \le t \le b\}$. This set is the closed box determined by $ae_1$ and $be_1$, and its volume is $b - a$.
   - (ii) For real numbers $a \le b$, $c \le d$ put
     $$
     \begin{aligned}
     E = \{&(x, y) \in \mathbb{R} \times \mathbb{R} : \\
     &a \le x \le b,\ \\
     &c \le y \le d\}.
     \end{aligned}
     $$
     A subset of $\mathbb{R}^2$ is a closed box exactly when there are such $a$, $b$, $c$, $d$ for which it is $\varphi(E)$. $\varphi(E)$ is the closed box determined by $\varphi(a, c)$ and $\varphi(b, d)$, and its volume is $(b - a)(d - c)$. If $a < b$ and $c < d$, then $E = [a, b] \times [c, d]$, and the volume of $\varphi(E)$ equals the area of $[a, b] \times [c, d]$ defined in the entry on partitions of a rectangle.
8. (Concatenated boxes) If $m$ is a natural number and $S \subseteq \mathbb{R}^m$ is the closed box determined by $c$ and $d$, then the set $\{x \frown y : x \in R,\ y \in S\}$ is the closed box in $\mathbb{R}^{n+m}$ determined by $a \frown c$ and $b \frown d$ (the concatenation $x \frown y$ is that of (4) of the entry on identifications and concatenation). This box is written $R \frown S$. Its volume is $\operatorname{vol}(R)\operatorname{vol}(S)$, and $R \frown S$ is nondegenerate exactly when both $R$ and $S$ are nondegenerate.
9. (Translation) If $c \in \mathbb{R}^n$, then $\{x + c : x \in R\}$ is the closed box determined by $a + c$ and $b + c$; its $k$th side length equals the $k$th side length of $R$ for every $k$, and its volume is $\operatorname{vol}(R)$.
10. (Intersection) Let $R'$ be the closed box determined by $a'$ and $b'$, and define $p, q \in \mathbb{R}^n$ by $p_k = \max\{a_k, a'_k\}$ and $q_k = \min\{b_k, b'_k\}$ for all $k$. Then
    $$
    \begin{aligned}
    &R \cap R' = \{x \in \mathbb{R}^n : p_k \le x_k \le q_k \\
    &\qquad \text{for all } k\}.
    \end{aligned}
    $$
    Hence $R \cap R'$ is nonempty exactly when $p_k \le q_k$ for all $k$, and then $R \cap R'$ is the closed box determined by $p$ and $q$.
11. (Inclusion and volume) If $R'$ is the closed box determined by $a'$ and $b'$, then $R \subseteq R'$ exactly when $a'_k \le a_k$ and $b_k \le b'_k$ for all $k$. In that case, for every $k$ the $k$th side length of $R$ is at most the $k$th side length of $R'$, and $\operatorname{vol}(R) \le \operatorname{vol}(R')$.
:::

## 직관

닫힌 상자는 좌표축에 나란한 벽돌입니다. 좌표마다 "이 자리의 값은 $a_k$와 $b_k$ 사이"라는 조건을 걸고, 그 조건을 모두 만족하는 점을 모은 것입니다. 비유와 정의가 맞는 곳은 "벽돌의 모서리가 축에 나란하다"는 점입니다. 조건이 좌표마다 따로 걸리므로, 모서리가 비스듬한 벽돌(돌린 정사각형 같은 것)은 이 정의의 닫힌 상자가 아닙니다.

부피는 변의 길이를 모두 곱한 것입니다. $n = 1$이면 구간의 길이, $n = 2$이면 직사각형의 넓이가 되고((7)), 상자를 다르부 합과 적분의 받침으로 쓸 때 이 수가 작은 상자의 "크기"가 됩니다. 변 하나의 길이가 $0$이면 부피가 $0$입니다. 이런 상자가 퇴화한 상자이고, 평면에서는 선분이나 점이며 내부가 비어 있습니다((5)).

(1)은 집합 $R$만 보고 $a$와 $b$를 되찾을 수 있다는 말입니다. $a_k$는 $R$의 점들의 $k$번째 좌표 가운데 가장 작은 것이고 $b_k$는 가장 큰 것입니다. 그래서 "$R$의 변의 길이", "$R$의 부피"가 $R$에만 걸린 수로 정해집니다.

## 증명

:::idea
모든 성질은 "좌표마다의 부등식"을 한 좌표씩 다루어 얻는다. 부피에 관한 것은 실수의 열의 곱을 끝항부터 떼어 내는 귀납으로, 내부는 좌표 하나만 조금 옮긴 점으로, 거리는 좌표의 차의 제곱의 합으로 보인다.
:::

:::hint
(1): $a_k \le t \le b_k$인 실수 $t$가 주어지면, $k$번째 좌표만 $t$이고 나머지 좌표는 $a$의 것과 같은 점이 $R$에 든다.
:::

:::hint
(5): $x \in R$이고 $x_k = a_k$이면, $x$에서 $k$번째 좌표만 아주 조금 줄인 점은 $x$에 얼마든지 가깝지만 $R$에 들지 않는다.
:::

:::proof
"순서 ($n$)"은 [[order-properties-of-reals]]의 번호이고, "곱 ($n$)"은 [[finite-product-of-reals]]의 번호이며, "합 ($n$)"은 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호이고, "대응 ($n$)"은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 번호이다. $\mathbb{R}^n$의 원소는 $k$마다 값이 하나씩 정해지면 [[real-function-space]]의 (G)로 정해지고, 두 원소가 같은 것은 정확히 모든 자리의 값이 같을 때이며, 합과 스칼라배는 자리마다 계산한다(같은 항목). 두 실수의 최대·최소는 [[absolute-value]]의 것이다.

**1의 증명.** 모든 $k$에서 $a_k \le a_k \le b_k$이고 $a_k \le b_k \le b_k$이므로(순서 (1)의 (iv)) $a, b \in R$이다. $x \in R$이면 정의에 의해 $a_k \le x_k \le b_k$이다. 거꾸로 실수 $t$가 $a_k \le t \le b_k$를 만족하면, $k$에서의 값이 $t$이고 $j \ne k$인 자리 $j$에서의 값이 $a_j$인 $\mathbb{R}^n$의 원소 $z$를 (G)로 잡는다. $j \ne k$에서 $a_j \le z_j = a_j \le b_j$이고 $a_k \le z_k = t \le b_k$이므로 $z \in R$이고 $z_k = t$이다. 따라서 $\{x_k : x \in R\} = \{t : a_k \le t \le b_k\}$이다. 이 집합은 $a_k$를 원소로 갖고 $a_k$는 그 하계이므로 최솟값이고, 같은 방식으로 $b_k$가 최댓값이다([[upper-bound-and-supremum]]의 최댓값과 최솟값의 정의). $a'$과 $b'$이 정하는 닫힌 상자가 $R$와 같으면, 같은 논법으로 $a'_k$와 $b'_k$도 같은 집합 $\{x_k : x \in R\}$의 최솟값과 최댓값이다. 최솟값과 최댓값은 하나뿐이므로(같은 항목) 모든 $k$에서 $a'_k = a_k$, $b'_k = b_k$이고 $a' = a$, $b' = b$이다.

**2의 증명.** (i): 길이 $N$에 대한 [[mathematical-induction|수학적 귀납법]]이다. $N = 1$이면 곱 (1)에 의해 두 곱은 $s_1$과 $t_1$이고, 가정이 곧 결론이다. 길이 $N$에서 성립한다고 하고 길이 $N + 1$인 열을 생각하자. 처음 $N$개의 곱을 $S$, $T$라 하면 귀납 가정에 의해 $0 \le S \le T$이고, 곱 (1)에 의해 두 곱은 $S s_{N+1}$과 $T t_{N+1}$이다. 순서 (4)의 (iv)에 의해 $0 \le S s_{N+1}$이고, 순서 (11)의 (i)을 $0 \le S \le T$와 $0 \le s_{N+1} \le t_{N+1}$에 쓰면 $S s_{N+1} \le T t_{N+1}$이다. 모든 $s_k$가 양수이면, 처음 $N$개의 곱 $S$는 귀납 가정에 의해 양수이고 $0 < s_{N+1}$이므로 순서 (4)의 (i)과 (K9)에 의해 $0 = 0 \cdot s_{N+1} < S s_{N+1}$이다.

(ii): 순서 (3)의 (i)에 의해 모든 $k$에서 $0 \le b_k - a_k$이므로, (i)을 $s_k = t_k = b_k - a_k$에 쓰면 $0 \le \operatorname{vol}(R)$이다. 곱 (5)에 의해 $\operatorname{vol}(R) = 0$인 것은 정확히 $b_k - a_k = 0$, 곧 ((K12)의 (v)) $a_k = b_k$인 $k$가 있을 때이고, 이것이 퇴화의 정의이다. 순서 (1)의 (i)과 (iii)에 의해, $0 \le \operatorname{vol}(R)$인 수에서 $0 < \operatorname{vol}(R)$인 것은 정확히 $\operatorname{vol}(R) \ne 0$일 때이다. 따라서 $0 < \operatorname{vol}(R)$인 것은 정확히 $R$가 퇴화가 아닐 때, 곧 모든 $k$에서 $a_k \ne b_k$이고 따라서 ($a_k \le b_k$이므로) $a_k < b_k$일 때이다.

**3의 증명.** 닫힌집합: [[open-set-in-metric-space]]의 (3)을 쓴다. $y \in \mathbb{R}^n - R$이면 "모든 $k$에서 $a_k \le y_k \le b_k$"가 거짓이므로 $y_k < a_k$이거나 $b_k < y_k$인 $k$가 있다(순서 (1)의 (iii)). $y_k < a_k$인 경우 $r = a_k - y_k$로 두면 순서 (3)의 (i)에 의해 $0 < r$이다. $z \in B(y, r)$이면 [[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (i)에 의해 $|z_k - y_k| \le d(z, y) < r$이고, [[absolute-value]]의 (8)에 의해 $z_k < y_k + r = a_k$이므로 $z \notin R$이다. $b_k < y_k$인 경우 $r = y_k - b_k$로 두면 같은 방식으로 $b_k = y_k - r < z_k$이다. 어느 경우든 $B(y, r) \cap R = \emptyset$이므로 $R$는 닫힌집합이다.

유계: $\rho = 1 + \sum_{k \in \{1, \dots, n\}} (|a_k| + |b_k|)$로 둔다. 합 (4)의 (ii)와 [[absolute-value]]의 (2)에 의해 $1 \le \rho$이므로 $0 < \rho$이다. $x \in R$이고 $k \in \{1, \dots, n\}$이라 하자. $0 \le x_k$이면 $|x_k| = x_k \le b_k \le |b_k|$이고, $x_k < 0$이면 $|x_k| = -x_k \le -a_k \le |a_k|$이다([[absolute-value]]의 (1), (6)과 순서 (3)의 (iii)). 어느 경우든 $|x_k| \le |a_k| + |b_k|$이다(순서 (2)). 합 (5)의 (iii)을 부분집합 $\{k\} \subseteq \{1, \dots, n\}$에 쓰고 합 (1)의 (iii)을 쓰면, 모든 항이 $0$ 이상이므로 $|a_k| + |b_k| \le \sum_{j} (|a_j| + |b_j|) \le \rho$이다. 따라서 $R \subseteq \{x : \text{모든 } k \text{에서 } |x_k| \le \rho\}$이고, [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (2)에 의해 $R$는 유계이다. 같은 항목의 (3)에 의해 닫혀 있고 유계인 $R$는 콤팩트하다.

볼록: $x, y \in R$이고 $0 \le t \le 1$이면 $z = (1 - t)x + ty$의 $k$번째 값은 $(1 - t)x_k + ty_k$이다. 순서 (3)의 (i)에 의해 $0 \le 1 - t$이고 $0 \le t$이므로, 순서 (4)의 (iii)과 (2)의 (iii)에 의해 $(1 - t)a_k + ta_k \le (1 - t)x_k + ty_k \le (1 - t)b_k + tb_k$이다. 실수의 계산((K3), (K12), (K4))으로 양 끝은 $a_k$와 $b_k$이므로 $z \in R$이다. [[convex-set]]의 정의에 의해 $R$는 볼록이다.

**4의 증명.** $x, y \in R$이면 $a_k \le x_k \le b_k$이고 $a_k \le y_k \le b_k$이다. 순서 (3)의 (iii)에 의해 $-y_k \le -a_k$이므로 순서 (2)의 (iii)에 의해 $x_k - y_k \le b_k - a_k$이고, $x$와 $y$를 바꾸면 $y_k - x_k \le b_k - a_k$, 곧 $-(b_k - a_k) \le x_k - y_k$이다. [[absolute-value]]의 (7)에 의해 $|x_k - y_k| \le b_k - a_k$이다.

이제 모든 $k$에서 $b_k - a_k \le s$라 하자. $0 \le b_1 - a_1 \le s$이므로 $0 \le s$이다. 모든 $k$에서 $0 \le |x_k - y_k| \le s$이므로 순서 (7)의 (ii)와 [[absolute-value]]의 (5)에 의해 $(x_k - y_k)^2 \le s^2$이다. [[euclidean-metric-on-rn|유클리드 거리]]의 정의에 의해 $d(x, y)$는 $k$번째 항이 $(x_k - y_k)^2$인 열의 합 $u$의 제곱근이다. 합 (2)의 (ii)에 의해 $u = \sum_{k \in \{1, \dots, n\}} (x_k - y_k)^2$이고, 합 (4)의 (ii)와 (iv)에 의해 $u \le n s^2$이다. [[square-root-exists|제곱근]]의 (2)에 의해(같은 수이거나 작은 수이므로) $\sqrt{u} \le \sqrt{n s^2}$이고, 같은 (2)의 둘째와 셋째 문장에 의해 $\sqrt{n s^2} = \sqrt{n}\sqrt{s^2} = \sqrt{n}\,s$이다. 따라서 $\lVert x - y \rVert = d(x, y) \le \sqrt{n}\,s$이다.

**5의 증명.** 모든 $k$에서 $a_k < x_k < b_k$인 점 전체의 집합을 $U$라 하자. $U \subseteq R$이다.

$U$는 열린집합이다: $x \in U$이면, $k$에서의 값이 $x_k - a_k$인 함수와 $b_k - x_k$인 함수(둘 다 $\{1, \dots, n\}$에서 $\mathbb{R}$로의 함수)에 의한 $\{1, \dots, n\}$의 상은 [[image-of-finite-set]]의 (1)에 의해 유한집합이고, 그 합집합 $T$는 합 (5)의 (iv)에 의해 공집합이 아닌 유한집합이며 원소가 모두 양수이다(순서 (3)의 (i)). [[maximum-of-finite-set]]의 (1)에 의해 $T$의 최솟값 $r$가 있고 $r \in T$이므로 $0 < r$이며, 모든 $k$에서 $r \le x_k - a_k$, $r \le b_k - x_k$이다. $z \in B(x, r)$이면 [[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (i)에 의해 $|z_k - x_k| < r$이므로 [[absolute-value]]의 (8)에 의해 $x_k - r < z_k < x_k + r$이고, $a_k \le x_k - r$, $x_k + r \le b_k$이므로 $a_k < z_k < b_k$이다. 따라서 $B(x, r) \subseteq U$이다. [[interior-and-closure]]의 (2)에 의해 $U \subseteq \operatorname{Int} R$이다.

$\operatorname{Int} R \subseteq U$: $x \in \operatorname{Int} R$라 하자. [[interior-and-closure]]의 (1)에 의해 $\operatorname{Int} R$는 열린집합이고 $\operatorname{Int} R \subseteq R$이므로 $x \in R$이고, $B(x, r) \subseteq R$인 $r > 0$이 있다. $x \notin U$라 하면 $a_k < x_k < b_k$가 아닌 $k$가 있고, $a_k \le x_k \le b_k$이므로 $x_k = a_k$이거나 $x_k = b_k$이다. $c = r/(2n)$로 두면 $0 < c$이다. $x_k = a_k$이면 $k$에서의 값이 $x_k - c$이고 다른 자리에서의 값이 $x_j$인 점 $z$를 잡는다. 모든 자리에서 $|z_j - x_j| \le c < 2c$이므로 [[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (iii)에 의해 $d(z, x) < n \cdot 2c = r$이고 $z \in B(x, r) \subseteq R$이다. 그런데 $z_k = a_k - c < a_k$이므로 $z \notin R$이고, 모순이다. $x_k = b_k$이면 $k$에서의 값이 $x_k + c$인 점으로 같은 모순을 얻는다. 따라서 $x \in U$이다.

나머지: $R$가 퇴화이면 $a_k = b_k$인 $k$가 있고 $a_k < x_k < b_k$인 실수 $x_k$는 없으므로 $\operatorname{Int} R = U = \emptyset$이다. $R$가 비퇴화이면 $U$는 정의에 의해 $a$와 $b$가 정하는 열린 상자이다. $w = \frac{1}{2}(a + b)$의 $k$번째 값은 $\frac{a_k + b_k}{2}$이고 순서 (8)에 의해 $a_k < w_k < b_k$이므로 $w \in U$이다. $U = \operatorname{Int} R$는 [[interior-and-closure]]의 (1)에 의해 열린집합이고, 거리위상의 열린집합은 [[topology-examples]]의 (4)에 의해 거리공간의 열린집합과 같은 말이다.

**6의 증명.** $a$, $b$를 모든 자리의 값이 $-r$, $r$인 원소라 하면 $-r < r$이므로(순서 (3)의 (ii)와 (1)의 (v)) 모든 $k$에서 $a_k < b_k$이다. [[absolute-value]]의 (7)에 의해 $-r \le x_k \le r$인 것은 정확히 $|x_k| \le r$일 때이므로, $a$와 $b$가 정하는 닫힌 상자는 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 $Q_n(r)$이다. 모든 변의 길이는 $r - (-r) = 2r$이고 곱 (4)에 의해 부피는 $(2r)^n$이다.

**7의 증명.** (i): 대응 (2)에 의해 $\mathbb{R}^1$의 모든 원소 $x$는 $x = x_1 e_1$이고, 실수 $t$에 대하여 $(te_1)_1 = t$이다. $\mathbb{R}^1$의 원소 $p$, $q$가 $p_1 \le q_1$을 만족하면, $a = p_1$, $b = q_1$로 두어 $p = ae_1$, $q = be_1$이고 $p$와 $q$가 정하는 닫힌 상자는 $\{x : a \le x_1 \le b\} = \{te_1 : a \le t \le b\}$이다. 거꾸로 $a \le b$이면 $ae_1$, $be_1$의 $1$에서의 값이 $a \le b$이므로 같은 계산으로 그 집합은 $ae_1$과 $be_1$이 정하는 닫힌 상자이다. 곱 (1)에 의해 길이 $1$인 열의 곱은 그 항이므로 부피는 $b - a$이다.

(ii): 대응 (3)에 의해 $\varphi(x, y)$는 $1$에서의 값이 $x$, $2$에서의 값이 $y$인 $\mathbb{R}^2$의 원소이고, $\varphi$는 전단사이다. $\mathbb{R}^2$의 원소 $p$, $q$가 $p_1 \le q_1$, $p_2 \le q_2$를 만족하면 $a = p_1$, $c = p_2$, $b = q_1$, $d = q_2$로 두어 $p = \varphi(a, c)$, $q = \varphi(b, d)$이다. $\mathbb{R}^2$의 원소 $z$는 $z = \varphi(z_1, z_2)$이므로, $z$가 $p$와 $q$가 정하는 닫힌 상자에 드는 것은 정확히 $(z_1, z_2) \in E$일 때이다. 따라서 그 상자는 $\varphi(E)$이다. 거꾸로 $a \le b$, $c \le d$이면 같은 계산으로 $\varphi(E)$는 $\varphi(a, c)$와 $\varphi(b, d)$가 정하는 닫힌 상자이다. 곱 (1)에 의해 부피는 $(b - a)(d - c)$이다. $a < b$, $c < d$이면 [[interval]]과 [[cartesian-product]]의 정의에 의해 $E = [a, b] \times [c, d]$이고, [[partition-of-a-rectangle|직사각형의 분할]]은 $(b - a)(d - c)$를 그 넓이라 부른다.

**8의 증명.** 대응 (4)의 (i)에 의해 $\mathbb{R}^{n+m}$의 모든 원소 $z$는 $z = x \frown y$($x \in \mathbb{R}^n$, $y \in \mathbb{R}^m$)로 정확히 한 가지로 쓰이고, $1 \le i \le n$에서 $z_i = x_i$, $1 \le j \le m$에서 $z_{n+j} = y_j$이다. $a \frown c$와 $b \frown d$도 이 꼴이므로 모든 자리에서 $(a \frown c)_i \le (b \frown d)_i$이다. $z = x \frown y$가 $a \frown c$와 $b \frown d$가 정하는 닫힌 상자에 드는 것은 정확히 $1 \le i \le n$에서 $a_i \le x_i \le b_i$이고 $1 \le j \le m$에서 $c_j \le y_j \le d_j$일 때, 곧 $x \in R$이고 $y \in S$일 때이다. 따라서 그 상자는 $\{x \frown y : x \in R, y \in S\}$이다. 그 변의 길이의 열은 $R$의 변의 길이의 열 뒤에 $S$의 것을 덧붙인 열이므로 곱 (2)에 의해 부피는 $\operatorname{vol}(R)\operatorname{vol}(S)$이다. 이 상자가 비퇴화인 것은 정확히 모든 $i \le n$에서 $a_i < b_i$이고 모든 $j \le m$에서 $c_j < d_j$일 때이다.

**9의 증명.** $(a + c)_k = a_k + c_k \le b_k + c_k = (b + c)_k$이다(순서 (2)의 (i)). $y \in \mathbb{R}^n$이 $\{x + c : x \in R\}$에 드는 것은 정확히 $x = y - c$가 $R$에 들 때, 곧 모든 $k$에서 $a_k \le y_k - c_k \le b_k$일 때이고, 순서 (2)의 (ii)에 의해 이것은 정확히 $a_k + c_k \le y_k \le b_k + c_k$일 때이다. 변의 길이는 $(b_k + c_k) - (a_k + c_k) = b_k - a_k$이므로 부피도 같다.

**10의 증명.** [[absolute-value]]의 (10)에 의해, 실수 $t$에 대하여 "$a_k \le t$이고 $a'_k \le t$"인 것은 정확히 $p_k \le t$일 때이다(한쪽 방향은 그 (10)의 마지막 성질이고, 다른 쪽은 $a_k \le p_k$, $a'_k \le p_k$와 순서 (1)의 (v)이다). 같은 방식으로 "$t \le b_k$이고 $t \le b'_k$"인 것은 정확히 $t \le q_k$일 때이다. 따라서 $x \in R \cap R'$인 것은 정확히 모든 $k$에서 $p_k \le x_k \le q_k$일 때이다. 모든 $k$에서 $p_k \le q_k$이면 $p$가 이 집합에 들어 공집합이 아니고, 이 집합은 정의에 의해 $p$와 $q$가 정하는 닫힌 상자이다. $q_k < p_k$인 $k$가 있으면 $p_k \le x_k \le q_k$인 실수 $x_k$가 없으므로(순서 (1)의 (v)와 (i)) 공집합이다.

**11의 증명.** $R \subseteq R'$이면 (1)에 의해 $a, b \in R \subseteq R'$이므로 $a'_k \le a_k$이고 $b_k \le b'_k$이다. 거꾸로 이 부등식이 모든 $k$에서 성립하고 $x \in R$이면 $a'_k \le a_k \le x_k \le b_k \le b'_k$이므로 $x \in R'$이다. 이때 순서 (3)의 (iii)과 (2)의 (iii)에 의해 $b_k - a_k \le b'_k - a'_k$이고, $0 \le b_k - a_k$이므로 (2)의 (i)에 의해 $\operatorname{vol}(R) \le \operatorname{vol}(R')$이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℝ³ 의 닫힌 상자 하나]
$\mathbb{R}^3$에서 $a = (0, -1, 2)$와 $b = (1, 1, 5)$가 정하는 닫힌 상자 $R$를 봅시다. 변의 길이는 $1$, $2$, $3$이고 부피는 $1 \cdot 2 \cdot 3 = 6$입니다. 모든 변의 길이가 $3$ 이하이므로 (4)에 의해 $R$의 두 점의 거리는 $3\sqrt{3}$ 이하입니다. 실제로 $a$와 $b$의 거리는 $\sqrt{1 + 4 + 9} = \sqrt{14}$이고, $14 \le 27$이므로 $\sqrt{14} \le 3\sqrt{3}$입니다.

$a' = (\tfrac{1}{2}, 0, 0)$과 $b' = (2, 3, 3)$이 정하는 닫힌 상자 $R'$과의 교집합은 (10)에 의해 $p = (\tfrac{1}{2}, 0, 2)$와 $q = (1, 1, 3)$이 정하는 닫힌 상자이고, 부피는 $\tfrac{1}{2} \cdot 1 \cdot 1 = \tfrac{1}{2}$입니다. 점 $(\tfrac{1}{2}, 0, 3)$은 $R$의 내부에 들지만($0 < \tfrac{1}{2} < 1$, $-1 < 0 < 1$, $2 < 3 < 5$), $R \cap R'$의 내부에는 들지 않습니다(셋째 좌표가 $q_3 = 3$과 같습니다).
:::

:::example[평면의 퇴화한 상자]
$\mathbb{R}^2$에서 $(0, 0)$과 $(2, 0)$이 정하는 닫힌 상자는 둘째 변의 길이가 $0$이어서 퇴화이고 부피는 $2 \cdot 0 = 0$입니다. (7)의 (ii)에 의해 이 상자는 $\varphi(\{(x, 0) : 0 \le x \le 2\})$, 곧 가로축 위의 선분이고, (5)에 의해 그 내부는 공집합입니다. 선분 위의 점 $(1, 0)$ 둘레의 공은 아무리 작아도 둘째 좌표가 $0$이 아닌 점을 품습니다.
:::

:::counterexample[평면의 단위 닫힌 원판]
$\mathbb{R}^2$의 닫힌 공 $C(0_{\mathbb{R}^2}, 1)$은 콤팩트하고 볼록이지만 닫힌 상자가 아닙니다. 닫힌 상자라면 (1)에 의해 그것을 정하는 $a$, $b$는 점들의 좌표의 최솟값과 최댓값이어야 합니다. 원판의 점 $(x, y)$는 $x^2 + y^2 \le 1$이므로 $-1 \le x \le 1$이고, $(-1, 0)$과 $(1, 0)$이 원판에 들므로 첫째 좌표의 최솟값과 최댓값은 $-1$과 $1$입니다. 둘째 좌표도 같습니다. 그러면 그 상자는 $(-1, -1)$과 $(1, 1)$이 정하는 닫힌 상자이고 점 $(1, 1)$을 품는데, $1^2 + 1^2 = 2 > 1$이므로 $(1, 1)$은 원판에 들지 않습니다. (3)의 세 성질은 닫힌 상자를 가려내지 못합니다.
:::

## 확인 질문

:::check[$(0, 0, 0)$과 $(2, 1, 3)$이 정하는 닫힌 상자와 $(1, 1, 1)$과 $(4, 4, 4)$가 정하는 닫힌 상자의 교집합은 무엇이고, 부피는 얼마인가?]
(10)의 $p$는 자리마다 $\max\{0, 1\} = 1$이므로 $p = (1, 1, 1)$이고, $q$는 자리마다 $\min\{2, 4\} = 2$, $\min\{1, 4\} = 1$, $\min\{3, 4\} = 3$이므로 $q = (2, 1, 3)$입니다. 모든 자리에서 $p_k \le q_k$이므로 교집합은 $p$와 $q$가 정하는 닫힌 상자입니다. 둘째 변의 길이가 $1 - 1 = 0$이므로 퇴화이고, 부피는 $1 \cdot 0 \cdot 2 = 0$입니다.
:::

:::check[$\mathbb{R}^2$의 공집합은 닫힌 상자인가?]
아닙니다. (1)에 의해 모든 닫힌 상자는 자신을 정하는 점 $a$를 원소로 가지므로 공집합이 아닙니다. 모든 자리에서 $a_k \le b_k$라는 조건이 정의에 들어 있기 때문이고, 예컨대 $(1, 0)$과 $(0, 1)$로 같은 꼴의 집합을 만들면 공집합이 되지만 $1 \le 0$이 거짓이어서 이 두 점은 닫힌 상자를 정하지 않습니다.
:::
