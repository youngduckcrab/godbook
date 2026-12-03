---
title: 상자의 분할
title_en: Partition of a Box
aliases: [닫힌 상자의 분할, 작은 상자, 첨수 열, 첨수 열의 집합, 상자의 균등 분할, 이어 붙인 분할, partition of a box, subbox, multi-index, index sequence]
kind: definition
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "ℝⁿ 의 비퇴화 닫힌 상자 R 의 분할을 변마다의 구간의 분할 P_1, …, P_n 의 열로 정의하고, 작은 상자를 첨수 열 α(모든 k 에서 1 ≤ α(k) ≤ ℓ_k 인 정수의 함수)로 부른다. 첨수 열의 집합이 유한이고 곱의 합이 합의 곱이라는 것, 작은 상자가 R 을 덮고 부피의 합이 R 의 부피라는 것, 서로 다른 두 작은 상자의 겹침, 가장 간단한 분할과 균등 분할, n = 1, 2 의 꼴, 이어 붙인 분할을 함께 진술한다."
requires: [set, subset, set-operations, function, cartesian-product, injective-surjective-bijective, inverse-function, function-composition, composition-preserves-injectivity-and-surjectivity, power-set, family-of-sets, real-number-arithmetic, real-order-axioms, order-properties-of-reals, prime-number, well-ordering-principle, mathematical-induction, finite-set, subset-of-finite-set, number-of-elements-is-unique, maximum-of-finite-set, archimedean-property, interval, real-function-space, finite-product-of-reals, power-of-a-real-number, sum-over-a-finite-set, interior-and-closure, partition-of-an-interval, uniform-partition, partition-of-a-rectangle, rn-identifications-and-concatenation, closed-box-in-rn]
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.1.1 소절, Definition 10.1.1 뒤의 분할의 정의와 그림 10.1, 작은 직사각형의 부피와 'left to reader' 문단 (p.91–92); 10.2절, Theorem 10.2.2 의 증명 (p.105); 10.5.1 소절, Proposition 10.5.3 의 증명 (p.124)"
    checked: original
    note: "출처(p.91)는 닫힌 직사각형 R = [a_1, b_1] × ⋯ × [a_n, b_n] 의 분할을 변마다의 구간의 분할 P_1, …, P_n 으로 주고 P = (P_1, …, P_n) 으로 쓰며, 정수 j_k ∈ {1, …, ℓ_k} 를 하나씩 골라 작은 직사각형 [x_{1,j_1−1}, x_{1,j_1}] × ⋯ × [x_{n,j_n−1}, x_{n,j_n}] 을 만든 뒤 'We order the subrectangles in any way' 라며 R_1, …, R_N 으로 늘어놓는다. 이 항목은 늘어놓지 않고 정수의 열 (j_1, …, j_n) 을 함수 α 로 보아 첨수 열이라 부르고, 그 전체의 집합 Λ(𝐏) 위의 합(유한집합 위의 합)으로 다룬다. 출처의 점 x_{k,j} 는 이 항목에서 t_{k,j} 로 쓴다(ℝⁿ 의 점 x 의 좌표 x_k 와 섞이지 않게). 출처는 분할의 기호를 P 로, 이 항목은 굵은 𝐏 로 쓴다. 출처 p.92 는 V(R_i) = Δx_{1,j_1} ⋯ Δx_{n,j_n} 을 적고, 작은 직사각형이 R 을 덮고 부피의 합이 V(R) 이라는 것은 'It is not difficult to see (left to reader)' 라고 적어 독자에게 남긴다. 이 항목의 (2)–(4)가 그것을 증명하고, 부피의 합은 (1)의 (iii)(곱의 합은 합의 곱)으로 보인다. 출처의 정의는 a_k = b_k 인 닫힌 직사각형도 허락하지만 분할은 a_k = x_{k,0} < ⋯ < x_{k,ℓ_k} = b_k 꼴이어서, 이 항목은 분할을 비퇴화 상자에만 정의한다. 출처 Theorem 10.2.2 의 증명(p.105)은 두 직사각형의 분할 P, P′ 을 이어 (P, P′) 로 쓰고 'The subrectangles of (P, P′) are R_i × R′_j' 라고 적는다. 이 항목의 (9)가 같은 사실을 이어 붙인 분할과 첨수 열의 이어 붙이기로 진술한다. 출처 Proposition 10.5.3 의 증명(p.124)은 'The interiors of the subrectangles R′°_j are disjoint' 라고 쓴다. 이 항목의 (5)의 (i)이 그것을 진술한다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, Definition 7.1.1 뒤의 분할의 정의, trench_real_analysis.tex:31281–31322; Definition 7.1.2 뒤 문단, trench_real_analysis.tex:31377–31383"
    checked: original
    note: "Trench(줄 31281–31300)는 변마다의 분할 P_r 의 작은 구간을 곱한 직사각형 전체의 집합을 R 의 분할이라 하고 굵은 글자로 P = P_1 × P_2 × ⋯ × P_n 이라 쓴다. 이 항목은 분할을 작은 상자의 집합이 아니라 변마다의 분할의 열로 정의한다. 줄 31301–31308 은 분할의 norm ‖P‖ 을 작은 직사각형의 변의 길이 가운데 가장 큰 것으로 정의한다. 이 항목의 (7)은 균등 분할에서 모든 변의 길이를 δ 보다 작게 하는 것만 진술한다. 줄 31315–31322 는 작은 직사각형에 '아무 순서로' 번호를 매겨 P = {R_1, R_2, …, R_k} 로도 쓴다고 적는다. 줄 31377–31383 은 퇴화한 직사각형 위에서는 적분이 늘 0 이라 적고, 그 뒤로 직사각형이라 하면 다른 말이 없는 한 비퇴화를 뜻한다고 적는다. 이 항목이 분할을 비퇴화 상자에만 정의하는 것과 같은 범위이고, 반례 '한 변이 점인 상자를 나누려 할 때'가 다루는 퇴화 상자도 이 문단의 대상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(경계 문장, 출처가 독자에게 남긴 단계의 증명). 자기 검토에서 경계 경우에서 거짓이던 설명 문장 4건과 메모 4곳을 고쳤다."
added: 2026-12-02
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$, $x_k$, 닫힌 상자, 변의 길이, 부피 $\operatorname{vol}$, 비퇴화, 이어 붙인 상자 $R \frown S$는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고("상자 ($n$)"은 그 항목의 번호이다), 내부 $\operatorname{Int}$는 [[interior-and-closure]]의 것이다. $[a, b]$의 분할과 그 점, 작은 구간, 길이는 [[partition-of-an-interval]]의 것이고, $[a, b]$의 $m$등분 균등 분할 $P_m$은 [[uniform-partition]]의 것이다. $\{1, \dots, n\}$과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique]]의 것이고, 유한집합 위의 합 $\sum_{x \in A}$는 [[sum-over-a-finite-set]]의 것이며, 실수의 열의 곱은 [[finite-product-of-reals]]의 것이고, 멱집합 $\mathscr{P}$는 [[power-set]]의 것이다.

**첨수 열의 집합.** $A_1, \dots, A_n$이 $\mathbb{Z}$의 유한 부분집합이라 하자. 모든 $k \in \{1, \dots, n\}$에서 $\alpha(k) \in A_k$인 함수 $\alpha : \{1, \dots, n\} \to \mathbb{Z}$ 전체의 집합(곧 $\mathscr{P}(\{1, \dots, n\} \times \mathbb{Z})$의 원소 가운데 이런 함수인 것 전체)을 $\Lambda(A_1, \dots, A_n)$으로 쓰고, 그 원소를 **첨수 열**(index sequence)이라 한다. 두 첨수 열은 모든 자리의 값이 같을 때 정확히 같다.

**상자의 분할.** $R$가 $a$와 $b$가 정하는 비퇴화 닫힌 상자라 하자. 모든 $k$에서 $a_k < b_k$이므로 닫힌구간 $[a_k, b_k]$가 있다. 함수 $\mathbf{P} : \{1, \dots, n\} \to \mathscr{P}(\mathbb{R})$가 $R$의 **분할**(partition of $R$)인 것은 정확히 모든 $k$에서 $\mathbf{P}(k)$가 $[a_k, b_k]$의 분할일 때이다. $P_k = \mathbf{P}(k)$로 쓰고 $\mathbf{P} = (P_1, \dots, P_n)$으로도 쓴다. 두 분할은 모든 $k$에서 $P_k$가 같을 때 정확히 같다. 집합의 분할, 구간의 분할과 섞이지 않도록 이 개념은 늘 "$R$의 분할"처럼 상자를 붙여 쓴다. 퇴화 닫힌 상자의 분할은 정의하지 않는다.

$P_k$의 점을 $t_{k,0}, \dots, t_{k,\ell_k}$라 하고($\ell_k \ge 1$), 그 $i$번째 작은 구간의 길이를 $\Delta t_{k,i} = t_{k,i} - t_{k,i-1}$로 쓴다. $\Lambda(\mathbf{P}) = \Lambda(\{1, \dots, \ell_1\}, \dots, \{1, \dots, \ell_n\})$로 둔다.

**작은 상자.** $\alpha \in \Lambda(\mathbf{P})$이면 모든 $k$에서 $t_{k,\alpha(k)-1} < t_{k,\alpha(k)}$이다. $k$에서의 값이 $t_{k,\alpha(k)-1}$인 점과 $t_{k,\alpha(k)}$인 점이 정하는 닫힌 상자
$$
\begin{aligned}
R_\alpha = \{&x \in \mathbb{R}^n : \text{모든 } k \text{에서} \\
&t_{k,\alpha(k)-1} \le x_k \le t_{k,\alpha(k)}\}
\end{aligned}
$$
를 $\mathbf{P}$의 $\alpha$번째 **작은 상자**(subbox)라 한다. 분할이 둘 이상이면 $\mathbf{P}'$의 작은 상자를 $R'_\beta$처럼 쓴다.

**균등 분할.** 자연수 $m$에 대하여, 모든 $k$에서 $P_k$가 $[a_k, b_k]$의 $P_m$인 분할을 $R$의 $m$**등분 균등 분할**(uniform partition)이라 한다.

다음이 성립한다. (2)–(7)에서 $R$는 $a$와 $b$가 정하는 비퇴화 닫힌 상자이고 $\mathbf{P}$는 $R$의 분할이며, 그 점과 작은 상자는 위와 같다.

1. (첨수 열의 집합) $A_1, \dots, A_n$이 $\mathbb{Z}$의 유한 부분집합이라 하자.
   - (i) ($n = 1$) $\Lambda(A_1)$의 원소 $\alpha$에 $\alpha(1)$을 짝짓는 함수는 $\Lambda(A_1)$에서 $A_1$로의 전단사이다.
   - (ii) (이어 붙이기) $m$이 자연수이고 $B_1, \dots, B_m$이 $\mathbb{Z}$의 유한 부분집합이라 하자. $k \le n$이면 $C_k = A_k$, $1 \le j \le m$이면 $C_{n+j} = B_j$로 둔다. $\alpha \in \Lambda(A_1, \dots, A_n)$과 $\beta \in \Lambda(B_1, \dots, B_m)$에 대하여, $1 \le k \le n$에서의 값이 $\alpha(k)$이고 $1 \le j \le m$인 $n + j$에서의 값이 $\beta(j)$인 함수를 $\alpha \frown \beta$로 쓰면 $\alpha \frown \beta \in \Lambda(C_1, \dots, C_{n+m})$이다. 순서쌍 $(\alpha, \beta)$에 $\alpha \frown \beta$를 짝짓는 함수는 곱집합 $\Lambda(A_1, \dots, A_n) \times \Lambda(B_1, \dots, B_m)$에서 $\Lambda(C_1, \dots, C_{n+m})$로의 전단사이다.
   - (iii) (유한성과 곱의 합) $\Lambda(A_1, \dots, A_n)$은 유한집합이다. $k \in \{1, \dots, n\}$과 $i \in A_k$마다 실수 $c_{k,i}$가 정해져 있으면
     $$
     \begin{aligned}
     &\sum_{\alpha \in \Lambda(A_1, \dots, A_n)} \\
     &\qquad c_{1,\alpha(1)} \cdots c_{n,\alpha(n)} \\
     &\quad = \Bigl( \sum_{i \in A_1} c_{1,i} \Bigr) \cdots \\
     &\qquad \Bigl( \sum_{i \in A_n} c_{n,i} \Bigr)
     \end{aligned}
     $$
     이다. 왼쪽 합의 항은 $k$번째 항이 $c_{k,\alpha(k)}$인 길이 $n$인 열의 곱이고, 오른쪽은 $k$번째 항이 $\sum_{i \in A_k} c_{k,i}$인 길이 $n$인 열의 곱이다. 특히 $|\Lambda(A_1, \dots, A_n)| = |A_1| \cdots |A_n|$이다(정수 $|A_k|$를 실수로 본 곱).
   - (iv) $R$의 분할 $\mathbf{P}$에 대하여 $\Lambda(\mathbf{P})$는 공집합이 아닌 유한집합이고 $|\Lambda(\mathbf{P})| = \ell_1 \cdots \ell_n$이다.
2. (작은 상자) $\alpha \in \Lambda(\mathbf{P})$이면 $R_\alpha$는 $R$에 포함되는 비퇴화 닫힌 상자이고, 그 $k$번째 변의 길이는 $\Delta t_{k,\alpha(k)}$이며, $\operatorname{vol}(R_\alpha) = \Delta t_{1,\alpha(1)} \cdots \Delta t_{n,\alpha(n)}$이고 $0 < \operatorname{vol}(R_\alpha)$이다.
3. (덮기) $x \in R$이면, 모든 $k$에서 $\alpha(k)$를 $\{i \in \{1, \dots, \ell_k\} : x_k \le t_{k,i}\}$의 최솟값으로 정한 함수 $\alpha$는 $\Lambda(\mathbf{P})$의 원소이고 $x \in R_\alpha$이다. 따라서 $R$의 모든 점은 어떤 작은 상자에 든다.
4. (부피의 합)
   $$
   \sum_{\alpha \in \Lambda(\mathbf{P})} \operatorname{vol}(R_\alpha) = \operatorname{vol}(R)
   $$
   이다.
5. (두 작은 상자의 겹침) $\alpha, \beta \in \Lambda(\mathbf{P})$라 하자.
   - (i) $x \in \operatorname{Int} R_\alpha$이고 $x \in R_\beta$이면 $\alpha = \beta$이다.
   - (ii) $\alpha \ne \beta$이면 $R_\alpha \cap R_\beta$는 공집합이거나 퇴화 닫힌 상자이다.
6. (가장 간단한 분할, 분할 전체의 집합) 모든 $k$에서 $P_k = \{a_k, b_k\}$인 함수는 $R$의 분할이다. 이 분할에서 $\Lambda(\mathbf{P})$의 원소는 모든 자리의 값이 $1$인 함수 하나뿐이고, 그 작은 상자는 $R$이다. $R$의 분할 전체의 집합은 $\mathscr{P}(\{1, \dots, n\} \times \mathscr{P}(\mathbb{R}))$의 원소 가운데 $R$의 분할인 것 전체로 이루어진 부분집합이고, 이 분할을 원소로 가지므로 공집합이 아니다.
7. (균등 분할) $m$이 자연수이면 $R$의 $m$등분 균등 분할은 $R$의 분할이고, 모든 $k$에서 $\ell_k = m$이다. 그 모든 작은 상자 $R_\alpha$의 $k$번째 변의 길이는 $(b_k - a_k)/m$이고 $\operatorname{vol}(R_\alpha) = (1/m)^n \operatorname{vol}(R)$이다. 또 모든 양수 $\delta$에 대하여 다음을 만족하는 자연수 $N$이 있다: $N \le m$인 모든 자연수 $m$에서, $m$등분 균등 분할의 모든 작은 상자의 모든 변의 길이가 $\delta$보다 작다.
8. ($n = 1$과 $n = 2$) $te_1$과 $\varphi$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2), (3)의 것이다.
   - (i) $a < b$이고 $R = \{te_1 : a \le t \le b\} \subseteq \mathbb{R}^1$이면, 함수 $\mathbf{P}$가 $R$의 분할인 것은 정확히 $P_1$이 $[a, b]$의 분할일 때이다. 이때 $\alpha$에 $\alpha(1)$을 짝짓는 함수는 $\Lambda(\mathbf{P})$에서 $\{1, \dots, \ell_1\}$로의 전단사이고, $R_\alpha = \{te_1 : t_{1,\alpha(1)-1} \le t \le t_{1,\alpha(1)}\}$이며 $\operatorname{vol}(R_\alpha)$는 $P_1$의 $\alpha(1)$번째 작은 구간의 길이이다.
   - (ii) $a < b$, $c < d$이고 $R = \varphi([a, b] \times [c, d]) \subseteq \mathbb{R}^2$이면, 함수 $\mathbf{P}$가 $R$의 분할인 것은 정확히 순서쌍 $(P_1, P_2)$가 [[partition-of-a-rectangle|직사각형의 분할]]의 뜻으로 $[a, b] \times [c, d]$의 분할일 때이다. 이때 $\alpha$에 $(\alpha(1), \alpha(2))$를 짝짓는 함수는 $\Lambda(\mathbf{P})$에서 $\{1, \dots, \ell_1\} \times \{1, \dots, \ell_2\}$로의 전단사이고, $R_\alpha$는 $(P_1, P_2)$의 $(\alpha(1), \alpha(2))$번째 작은 직사각형의 $\varphi$에 의한 상이며, $\operatorname{vol}(R_\alpha)$는 그 작은 직사각형의 넓이이다.
9. (이어 붙인 분할) $R \subseteq \mathbb{R}^n$이 $a$와 $b$가 정하는 비퇴화 닫힌 상자, $m$이 자연수, $S \subseteq \mathbb{R}^m$이 $c$와 $d$가 정하는 비퇴화 닫힌 상자이고, $\mathbf{P}$, $\mathbf{Q}$가 $R$, $S$의 분할이라 하자. 상자 (8)에 의해 $R \frown S$는 비퇴화 닫힌 상자이다. $k \le n$에서의 값이 $P_k$이고 $1 \le j \le m$인 $n + j$에서의 값이 $Q_j$인 함수를 $\mathbf{P} \frown \mathbf{Q}$로 쓰면 다음이 성립한다.
   - (i) $\mathbf{P} \frown \mathbf{Q}$는 $R \frown S$의 분할이다. $R \frown S$의 모든 분할은 정확히 한 쌍 $(\mathbf{P}, \mathbf{Q})$에 대하여 $\mathbf{P} \frown \mathbf{Q}$이다.
   - (ii) 순서쌍 $(\alpha, \beta)$에 (1)의 (ii)의 $\alpha \frown \beta$를 짝짓는 함수는 $\Lambda(\mathbf{P}) \times \Lambda(\mathbf{Q})$에서 $\Lambda(\mathbf{P} \frown \mathbf{Q})$로의 전단사이다.
   - (iii) $\alpha \in \Lambda(\mathbf{P})$, $\beta \in \Lambda(\mathbf{Q})$이면 $\mathbf{P} \frown \mathbf{Q}$의 $\alpha \frown \beta$번째 작은 상자는 $R_\alpha \frown S_\beta$이다. 여기서 $S_\beta$는 $\mathbf{Q}$의 $\beta$번째 작은 상자이다.
:::

:::english
$n$ is a natural number. $\mathbb{R}^n$, $x_k$, closed boxes, side lengths, volume $\operatorname{vol}$, nondegeneracy and concatenated boxes $R \frown S$ are as in the entry on closed boxes in $\mathbb{R}^n$, and $\operatorname{Int}$ is the interior. Partitions of $[a, b]$, their points, subintervals and lengths are as in the entry on partitions of an interval, and the uniform partition $P_m$ of $[a, b]$ is as in the entry on uniform partitions. $\{1, \dots, n\}$, the number of elements $|A|$, sums $\sum_{x \in A}$ over finite sets, products of sequences of reals and power sets $\mathscr{P}$ are as in the corresponding entries.

**Sets of index sequences.** Let $A_1, \dots, A_n$ be finite subsets of $\mathbb{Z}$. The set of all functions $\alpha : \{1, \dots, n\} \to \mathbb{Z}$ with $\alpha(k) \in A_k$ for all $k \in \{1, \dots, n\}$ (that is, the elements of $\mathscr{P}(\{1, \dots, n\} \times \mathbb{Z})$ that are such functions) is written $\Lambda(A_1, \dots, A_n)$, and its elements are called **index sequences**. Two index sequences are equal exactly when all their values are equal.

**Partitions of a box.** Let $R$ be the nondegenerate closed box determined by $a$ and $b$. Since $a_k < b_k$ for all $k$, the closed interval $[a_k, b_k]$ exists. A function $\mathbf{P} : \{1, \dots, n\} \to \mathscr{P}(\mathbb{R})$ is a **partition of $R$** exactly when $\mathbf{P}(k)$ is a partition of $[a_k, b_k]$ for every $k$. We write $P_k = \mathbf{P}(k)$ and also $\mathbf{P} = (P_1, \dots, P_n)$. Two partitions are equal exactly when $P_k$ agree for all $k$. To avoid confusion with partitions of a set and of an interval, this notion is always written with the box attached, as in "partition of $R$". Partitions of degenerate closed boxes are not defined.

Let the points of $P_k$ be $t_{k,0}, \dots, t_{k,\ell_k}$ ($\ell_k \ge 1$), and write the length of its $i$th subinterval as $\Delta t_{k,i} = t_{k,i} - t_{k,i-1}$. Put $\Lambda(\mathbf{P}) = \Lambda(\{1, \dots, \ell_1\}, \dots, \{1, \dots, \ell_n\})$.

**Subboxes.** If $\alpha \in \Lambda(\mathbf{P})$, then $t_{k,\alpha(k)-1} < t_{k,\alpha(k)}$ for all $k$. The closed box determined by the point whose value at $k$ is $t_{k,\alpha(k)-1}$ and the point whose value at $k$ is $t_{k,\alpha(k)}$,
$$
\begin{aligned}
R_\alpha = \{&x \in \mathbb{R}^n : t_{k,\alpha(k)-1} \le x_k \\
&\le t_{k,\alpha(k)} \text{ for all } k\},
\end{aligned}
$$
is called the $\alpha$th **subbox** of $\mathbf{P}$. When there are several partitions, subboxes of $\mathbf{P}'$ are written $R'_\beta$ and so on.

**Uniform partitions.** For a natural number $m$, the partition with $P_k$ equal to the $P_m$ of $[a_k, b_k]$ for every $k$ is called the $m$-part **uniform partition** of $R$.

The following hold. In (2)–(7), $R$ is the nondegenerate closed box determined by $a$ and $b$, $\mathbf{P}$ is a partition of $R$, and its points and subboxes are as above.

1. (Sets of index sequences) Let $A_1, \dots, A_n$ be finite subsets of $\mathbb{Z}$.
   - (i) ($n = 1$) The function assigning $\alpha(1)$ to $\alpha \in \Lambda(A_1)$ is a bijection from $\Lambda(A_1)$ to $A_1$.
   - (ii) (Concatenation) Let $m$ be a natural number and $B_1, \dots, B_m$ finite subsets of $\mathbb{Z}$. Put $C_k = A_k$ for $k \le n$ and $C_{n+j} = B_j$ for $1 \le j \le m$. For $\alpha \in \Lambda(A_1, \dots, A_n)$ and $\beta \in \Lambda(B_1, \dots, B_m)$, write $\alpha \frown \beta$ for the function whose value at $1 \le k \le n$ is $\alpha(k)$ and whose value at $n + j$ with $1 \le j \le m$ is $\beta(j)$; then $\alpha \frown \beta \in \Lambda(C_1, \dots, C_{n+m})$. The function assigning $\alpha \frown \beta$ to the ordered pair $(\alpha, \beta)$ is a bijection from the product $\Lambda(A_1, \dots, A_n) \times \Lambda(B_1, \dots, B_m)$ to $\Lambda(C_1, \dots, C_{n+m})$.
   - (iii) (Finiteness and sums of products) $\Lambda(A_1, \dots, A_n)$ is finite. If a real number $c_{k,i}$ is given for each $k \in \{1, \dots, n\}$ and $i \in A_k$, then
     $$
     \begin{aligned}
     &\sum_{\alpha \in \Lambda(A_1, \dots, A_n)} \\
     &\qquad c_{1,\alpha(1)} \cdots c_{n,\alpha(n)} \\
     &\quad = \Bigl( \sum_{i \in A_1} c_{1,i} \Bigr) \cdots \\
     &\qquad \Bigl( \sum_{i \in A_n} c_{n,i} \Bigr).
     \end{aligned}
     $$
     The terms on the left are products of the sequence of length $n$ whose $k$th term is $c_{k,\alpha(k)}$, and the right side is the product of the sequence of length $n$ whose $k$th term is $\sum_{i \in A_k} c_{k,i}$. In particular $|\Lambda(A_1, \dots, A_n)| = |A_1| \cdots |A_n|$ (the product of the integers $|A_k|$ regarded as reals).
   - (iv) For a partition $\mathbf{P}$ of $R$, $\Lambda(\mathbf{P})$ is a nonempty finite set and $|\Lambda(\mathbf{P})| = \ell_1 \cdots \ell_n$.
2. (Subboxes) If $\alpha \in \Lambda(\mathbf{P})$, then $R_\alpha$ is a nondegenerate closed box contained in $R$, its $k$th side length is $\Delta t_{k,\alpha(k)}$, $\operatorname{vol}(R_\alpha) = \Delta t_{1,\alpha(1)} \cdots \Delta t_{n,\alpha(n)}$, and $0 < \operatorname{vol}(R_\alpha)$.
3. (Covering) If $x \in R$, the function $\alpha$ for which $\alpha(k)$ is the minimum of $\{i \in \{1, \dots, \ell_k\} : x_k \le t_{k,i}\}$ for every $k$ belongs to $\Lambda(\mathbf{P})$, and $x \in R_\alpha$. Hence every point of $R$ lies in some subbox.
4. (Sum of volumes)
   $$
   \sum_{\alpha \in \Lambda(\mathbf{P})} \operatorname{vol}(R_\alpha) = \operatorname{vol}(R).
   $$
5. (Overlap of two subboxes) Let $\alpha, \beta \in \Lambda(\mathbf{P})$.
   - (i) If $x \in \operatorname{Int} R_\alpha$ and $x \in R_\beta$, then $\alpha = \beta$.
   - (ii) If $\alpha \ne \beta$, then $R_\alpha \cap R_\beta$ is empty or a degenerate closed box.
6. (The simplest partition; the set of all partitions) The function with $P_k = \{a_k, b_k\}$ for all $k$ is a partition of $R$. For this partition the only element of $\Lambda(\mathbf{P})$ is the function with value $1$ everywhere, and its subbox is $R$. The set of all partitions of $R$ is the subset of $\mathscr{P}(\{1, \dots, n\} \times \mathscr{P}(\mathbb{R}))$ consisting of the elements that are partitions of $R$, and it is nonempty since it contains this partition.
7. (Uniform partitions) If $m$ is a natural number, the $m$-part uniform partition of $R$ is a partition of $R$ with $\ell_k = m$ for all $k$. Every subbox $R_\alpha$ of it has $k$th side length $(b_k - a_k)/m$ and $\operatorname{vol}(R_\alpha) = (1/m)^n \operatorname{vol}(R)$. Moreover, for every positive $\delta$ there is a natural number $N$ such that for every natural number $m$ with $N \le m$, all side lengths of all subboxes of the $m$-part uniform partition are less than $\delta$.
8. ($n = 1$ and $n = 2$) $te_1$ and $\varphi$ are those of (2), (3) of the entry on identifications and concatenation.
   - (i) If $a < b$ and $R = \{te_1 : a \le t \le b\} \subseteq \mathbb{R}^1$, a function $\mathbf{P}$ is a partition of $R$ exactly when $P_1$ is a partition of $[a, b]$. Then the function assigning $\alpha(1)$ to $\alpha$ is a bijection from $\Lambda(\mathbf{P})$ to $\{1, \dots, \ell_1\}$, $R_\alpha = \{te_1 : t_{1,\alpha(1)-1} \le t \le t_{1,\alpha(1)}\}$, and $\operatorname{vol}(R_\alpha)$ is the length of the $\alpha(1)$th subinterval of $P_1$.
   - (ii) If $a < b$, $c < d$ and $R = \varphi([a, b] \times [c, d]) \subseteq \mathbb{R}^2$, a function $\mathbf{P}$ is a partition of $R$ exactly when the ordered pair $(P_1, P_2)$ is a partition of $[a, b] \times [c, d]$ in the sense of the entry on partitions of a rectangle. Then the function assigning $(\alpha(1), \alpha(2))$ to $\alpha$ is a bijection from $\Lambda(\mathbf{P})$ to $\{1, \dots, \ell_1\} \times \{1, \dots, \ell_2\}$, $R_\alpha$ is the image under $\varphi$ of the $(\alpha(1), \alpha(2))$th subrectangle of $(P_1, P_2)$, and $\operatorname{vol}(R_\alpha)$ is the area of that subrectangle.
9. (Concatenated partitions) Let $R \subseteq \mathbb{R}^n$ be the nondegenerate closed box determined by $a$ and $b$, $m$ a natural number, $S \subseteq \mathbb{R}^m$ the nondegenerate closed box determined by $c$ and $d$, and $\mathbf{P}$, $\mathbf{Q}$ partitions of $R$, $S$. By (8) of the entry on closed boxes, $R \frown S$ is a nondegenerate closed box. Writing $\mathbf{P} \frown \mathbf{Q}$ for the function whose value at $k \le n$ is $P_k$ and whose value at $n + j$ with $1 \le j \le m$ is $Q_j$, the following hold.
   - (i) $\mathbf{P} \frown \mathbf{Q}$ is a partition of $R \frown S$. Every partition of $R \frown S$ is $\mathbf{P} \frown \mathbf{Q}$ for exactly one pair $(\mathbf{P}, \mathbf{Q})$.
   - (ii) The function assigning $\alpha \frown \beta$ of (1)(ii) to the ordered pair $(\alpha, \beta)$ is a bijection from $\Lambda(\mathbf{P}) \times \Lambda(\mathbf{Q})$ to $\Lambda(\mathbf{P} \frown \mathbf{Q})$.
   - (iii) If $\alpha \in \Lambda(\mathbf{P})$ and $\beta \in \Lambda(\mathbf{Q})$, the $\alpha \frown \beta$th subbox of $\mathbf{P} \frown \mathbf{Q}$ is $R_\alpha \frown S_\beta$, where $S_\beta$ is the $\beta$th subbox of $\mathbf{Q}$.
:::

## 직관

상자를 나누는 방법은 좌표축마다 칼집을 넣을 자리를 정하는 것입니다. $k$번째 축의 칼집 자리가 $[a_k, b_k]$의 분할 $P_k$이고, 모든 축의 칼집이 정해지면 작은 상자가 모두 정해집니다. 비유와 정의가 맞는 곳은 "칼집이 상자의 한쪽 면에서 맞은편 면까지 이어진다"는 점입니다. 그래서 분할은 변마다의 분할의 열 $(P_1, \dots, P_n)$이고, 작은 상자는 축마다 몇 번째 조각인지를 적은 번호표 $\alpha$로 부릅니다. $\alpha(k)$가 $k$번째 축에서의 조각 번호입니다.

작은 상자를 한 줄로 늘어놓지 않고 첨수 열의 집합 $\Lambda(\mathbf{P})$ 위에서 더하면, 부피의 합 같은 계산이 "축마다의 합의 곱"으로 바로 바뀝니다((1)의 (iii)). 작은 상자의 부피는 축마다의 길이 $\Delta t_{k,\alpha(k)}$의 곱이므로, 모든 작은 상자의 부피를 더하면 축마다 길이의 합 $b_k - a_k$를 곱한 것, 곧 $R$의 부피가 됩니다((4)). $n = 2$에서 이것은 넓이의 합이 $(b - a)(d - c)$라는 직사각형의 경우와 같은 계산입니다.

서로 다른 두 작은 상자는 겹치더라도 경계에서만 겹칩니다. (5)가 그 말입니다. 겹친 부분은 공집합이거나 변 하나의 길이가 $0$인 퇴화 상자이고, 한 작은 상자의 내부의 점은 다른 작은 상자에 들지 않습니다.

## 증명

:::idea
첨수 열에 관한 (1)은 자리 수 $n$에 대한 귀납이다. 끝 자리를 떼어 내면 첨수 열의 집합이 "자리가 하나 적은 첨수 열의 집합"과 끝 자리의 집합의 곱집합과 전단사로 대응하고, 곱집합 위의 합은 두 합의 곱이다. 작은 상자에 관한 것은 축마다 구간의 분할의 사실을 쓴 것이다.
:::

:::hint
(1)의 (iii): $n + 1$자리의 첨수 열 $\gamma$를 처음 $n$자리의 첨수 열과 끝 자리의 값 $\gamma(n + 1)$의 쌍으로 본다. 끝항 떼기를 실수의 열의 곱에 쓴다.
:::

:::hint
(5)의 (i): $\alpha(k) < \beta(k)$이면 $\beta(k) - 1 \ge \alpha(k)$이므로, $R_\beta$의 점의 $k$번째 좌표는 $t_{k,\alpha(k)}$ 이상이다.
:::

:::proof
"상자 ($n$)", "분할 ($n$)", "균등 ($n$)", "합 ($n$)", "곱 ($n$)", "대응 ($n$)"은 각각 [[closed-box-in-rn]], [[partition-of-an-interval]], [[uniform-partition]], [[sum-over-a-finite-set]], [[finite-product-of-reals]], [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 번호이고, "순서 ($n$)"은 [[order-properties-of-reals]]의 번호이며, (F…)는 [[finite-set]]의 기본 사실이다. 정수의 순서는 [[prime-number]]의 (Z1)(정수 $p < q$이면 $p + 1 \le q$)과 [[well-ordering-principle]]의 (Z5)로 다루고, [[order-properties-of-reals]]의 (10)에 의해 실수의 부등식으로 읽는다. 함수는 각 원소에서의 값이 하나씩 정해지면 [[real-function-space]]의 (G)로 정해지고, 정의역이 같은 두 함수는 모든 값이 같을 때 같다([[function]]).

**정의가 뜻을 갖는다는 것.** 분할 (1)에 의해 $\ell_k \ge 1$과 점 $t_{k,i}$는 $P_k$만으로 정해진다. $\alpha \in \Lambda(\mathbf{P})$이면 $1 \le \alpha(k) \le \ell_k$이므로 $0 \le \alpha(k) - 1$이고, 분할 (2)에 의해 $t_{k,\alpha(k)-1} < t_{k,\alpha(k)}$이다. 그래서 $R_\alpha$는 상자의 정의의 꼴이다.

**1의 증명.** (i): $\alpha \in \Lambda(A_1)$이면 $\alpha(1) \in A_1$이다. $\alpha(1) = \alpha'(1)$이면 두 함수는 정의역 $\{1\}$의 유일한 원소에서 값이 같으므로 같다. $i \in A_1$이면 $1$에서의 값이 $i$인 함수가 $\Lambda(A_1)$의 원소이고 그것이 $i$로 간다. 따라서 전단사이다.

(ii): $1 \le k \le n$이면 $(\alpha \frown \beta)(k) = \alpha(k) \in A_k = C_k$이고, $1 \le j \le m$이면 $(\alpha \frown \beta)(n + j) = \beta(j) \in B_j = C_{n+j}$이다. $\{1, \dots, n + m\}$의 원소는 $k \le n$이거나 $n < k$이고, 뒤의 경우 (Z1)에 의해 $j = k - n$은 $1 \le j \le m$이다. 따라서 $\alpha \frown \beta \in \Lambda(C_1, \dots, C_{n+m})$이다. 단사: $\alpha \frown \beta = \alpha' \frown \beta'$이면 $k \le n$에서 $\alpha(k) = \alpha'(k)$이고 $n + j$에서 $\beta(j) = \beta'(j)$이므로 $\alpha = \alpha'$, $\beta = \beta'$이고 순서쌍이 같다([[cartesian-product]]). 전사: $\gamma \in \Lambda(C_1, \dots, C_{n+m})$이면, $k \le n$에서의 값이 $\gamma(k)$인 함수 $\alpha$와 $j$에서의 값이 $\gamma(n + j)$인 함수 $\beta$는 $\alpha(k) \in C_k = A_k$, $\beta(j) \in C_{n+j} = B_j$이므로 각각 $\Lambda(A_1, \dots, A_n)$, $\Lambda(B_1, \dots, B_m)$의 원소이고, 모든 자리에서 값이 같으므로 $\alpha \frown \beta = \gamma$이다.

(iii): $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로, "$\mathbb{Z}$의 모든 유한 부분집합 $A_1, \dots, A_n$과 모든 실수 $c_{k,i}$에 대하여 $\Lambda(A_1, \dots, A_n)$이 유한집합이고 등식이 성립한다"를 보인다.

$n = 1$: (i)의 전단사를 $h$라 하면, $A_1$이 원소를 $|A_1|$개 가지므로 (F3), (F4)에 의해 $h^{-1} : A_1 \to \Lambda(A_1)$도 전단사이고 $\Lambda(A_1)$은 원소를 $|A_1|$개 갖는 유한집합이다. 곱 (1)에 의해 길이 $1$인 열의 곱은 그 항이므로 왼쪽 합의 항은 $c_{1,\alpha(1)}$이다. 합 (3)을 전단사 $h^{-1}$에 쓰면 $\sum_{\alpha \in \Lambda(A_1)} c_{1,\alpha(1)} = \sum_{i \in A_1} c_{1,h^{-1}(i)(1)} = \sum_{i \in A_1} c_{1,i}$이고, 오른쪽은 길이 $1$인 열의 곱이므로 같은 수이다.

$n$에서 $n + 1$로: $\mathbb{Z}$의 유한 부분집합 $A_1, \dots, A_{n+1}$과 실수 $c_{k,i}$가 주어졌다고 하자. $\Lambda_n = \Lambda(A_1, \dots, A_n)$, $\Lambda_{n+1} = \Lambda(A_1, \dots, A_{n+1})$로 두고, $i \in A_{n+1}$마다 $1$에서의 값이 $i$인 함수를 $\beta_i \in \Lambda(A_{n+1})$이라 하자. (ii)를 $m = 1$, $B_1 = A_{n+1}$에 쓰고 (i)을 쓰면, $(\alpha, i)$에 $\alpha \frown \beta_i$를 짝짓는 함수 $\psi : \Lambda_n \times A_{n+1} \to \Lambda_{n+1}$은 두 전단사(쌍 $(\alpha, i)$를 $(\alpha, \beta_i)$로 보내는 것과 (ii)의 것)의 [[function-composition|합성]]이므로 [[composition-preserves-injectivity-and-surjectivity|합성과 단사·전사]]의 (3)에 의해 전단사이다. 앞의 것이 전단사인 것은 (i)에서 $i$와 $\beta_i$가 서로 짝지어지기 때문이다. 귀납 가정에 의해 $\Lambda_n$은 유한집합이고, 합 (7)에 의해 $\Lambda_n \times A_{n+1}$은 유한집합이므로 (F4)에 의해 $\Lambda_{n+1}$도 유한집합이다.

$\gamma \in \Lambda_{n+1}$마다 $g(\gamma)$를 $k$번째 항이 $c_{k,\gamma(k)}$인 길이 $n + 1$인 열의 곱이라 하자. $\gamma = \psi(\alpha, i)$이면 처음 $n$개의 항은 $c_{k,\alpha(k)}$이고 끝항은 $c_{n+1,i}$이므로, 곱 (1)에 의해 $g(\psi(\alpha, i)) = F(\alpha)\,c_{n+1,i}$이다. 여기서 $F(\alpha)$는 $k$번째 항이 $c_{k,\alpha(k)}$인 길이 $n$인 열의 곱이다. 합 (3), 합 (8), 귀납 가정, 곱 (1)을 차례로 쓰면
$$
\begin{aligned}
&\sum_{\gamma \in \Lambda_{n+1}} g(\gamma) \\
&\quad = \sum_{(\alpha, i) \in \Lambda_n \times A_{n+1}} F(\alpha)\,c_{n+1,i} \\
&\quad = \Bigl( \sum_{\alpha \in \Lambda_n} F(\alpha) \Bigr) \Bigl( \sum_{i \in A_{n+1}} c_{n+1,i} \Bigr) \\
&\quad = \Bigl( \sum_{i \in A_1} c_{1,i} \Bigr) \cdots \\
&\qquad\quad \Bigl( \sum_{i \in A_{n+1}} c_{n+1,i} \Bigr)
\end{aligned}
$$
이다. 마지막 등식은 앞 줄의 첫째 인수에 귀납 가정을 쓰고, 그 곱에 끝항을 곱한 것을 곱 (1)로 길이 $n + 1$인 열의 곱으로 읽은 것이다.

"특히": 모든 $k$, $i$에서 $c_{k,i} = 1$로 두면, 곱 (4)에 의해 왼쪽 합의 항은 모두 $1$이므로 합 (4)의 (iv)에 의해 왼쪽은 $|\Lambda(A_1, \dots, A_n)|$이고, 같은 (iv)에 의해 $\sum_{i \in A_k} 1 = |A_k|$이다.

(iv): $A_k = \{1, \dots, \ell_k\}$는 (F2)에 의해 원소를 $\ell_k$개 갖는 유한집합이므로 (iii)에 의해 $\Lambda(\mathbf{P})$는 유한집합이고 $|\Lambda(\mathbf{P})| = \ell_1 \cdots \ell_n$이다. 모든 $\ell_k$가 양수이므로 상자 (2)의 (i)에 의해 이 곱은 양수이고, (F2)에 의해 원소를 $0$개 갖는 집합은 $\emptyset$뿐이므로 $\Lambda(\mathbf{P})$는 공집합이 아니다.

**2의 증명.** $k$에서의 값이 $t_{k,\alpha(k)-1}$, $t_{k,\alpha(k)}$인 점을 $u$, $v$라 하면 "정의가 뜻을 갖는다는 것"에 의해 모든 $k$에서 $u_k < v_k$이므로 $R_\alpha$는 비퇴화 닫힌 상자이고, $k$번째 변의 길이는 $v_k - u_k = \Delta t_{k,\alpha(k)}$이다. 분할 (1)에 의해 $a_k = t_{k,0} \le u_k$이고 $v_k \le t_{k,\ell_k} = b_k$이므로 상자 (11)에 의해 $R_\alpha \subseteq R$이다. 부피는 정의에 의해 변의 길이의 곱이고, 상자 (2)의 (ii)에 의해 양수이다.

**3의 증명.** $k$를 고정하고 $E_k = \{i \in \{1, \dots, \ell_k\} : x_k \le t_{k,i}\}$로 두자. $x \in R$이므로 $x_k \le b_k = t_{k,\ell_k}$이고 $\ell_k \in E_k$이다. $E_k$는 유한집합 $\{1, \dots, \ell_k\}$의 부분집합이므로 [[subset-of-finite-set]]에 의해 유한집합이고, 공집합이 아니므로 [[maximum-of-finite-set]]의 (1)에 의해 최솟값을 갖는다. 그 최솟값을 $\alpha(k)$로 정한 함수 $\alpha$는 $\alpha(k) \in \{1, \dots, \ell_k\}$이므로 $\Lambda(\mathbf{P})$의 원소이다. $\alpha(k) \in E_k$이므로 $x_k \le t_{k,\alpha(k)}$이다. (Z5)와 (Z1)에 의해 $\alpha(k) = 1$이거나 $2 \le \alpha(k)$이다. $\alpha(k) = 1$이면 $t_{k,0} = a_k \le x_k$이다. $2 \le \alpha(k)$이면 $\alpha(k) - 1 \in \{1, \dots, \ell_k\}$이고 $\alpha(k) - 1 < \alpha(k)$이므로 최솟값의 정의에 의해 $\alpha(k) - 1 \notin E_k$, 곧 $t_{k,\alpha(k)-1} < x_k$이다(순서 (1)의 (iii)). 어느 경우든 $t_{k,\alpha(k)-1} \le x_k \le t_{k,\alpha(k)}$이고, 이것이 모든 $k$에서 성립하므로 $x \in R_\alpha$이다.

**4의 증명.** (1)의 (iii)을 $A_k = \{1, \dots, \ell_k\}$, $c_{k,i} = \Delta t_{k,i}$에 쓰면, (2)에 의해 왼쪽 합의 항은 $\operatorname{vol}(R_\alpha)$이다. 합 (2)의 (i)과 분할 (7)에 의해 $\sum_{i \in \{1, \dots, \ell_k\}} \Delta t_{k,i} = \sum_{i=1}^{\ell_k} \Delta t_{k,i} = b_k - a_k$이므로 오른쪽은 $(b_1 - a_1) \cdots (b_n - a_n) = \operatorname{vol}(R)$이다.

**5의 증명.** (i): 상자 (5)를 $R_\alpha$에 쓰면 모든 $k$에서 $t_{k,\alpha(k)-1} < x_k < t_{k,\alpha(k)}$이고, $x \in R_\beta$이므로 $t_{k,\beta(k)-1} \le x_k \le t_{k,\beta(k)}$이다. 어떤 $k$에서 $\alpha(k) < \beta(k)$라 하면 (Z1)에 의해 $\alpha(k) \le \beta(k) - 1$이고, 분할 (1)에 의해 $t_{k,\alpha(k)} \le t_{k,\beta(k)-1} \le x_k$이므로 $x_k < t_{k,\alpha(k)}$와 어긋난다(순서 (1)의 (i)). 어떤 $k$에서 $\beta(k) < \alpha(k)$라 하면 $\beta(k) \le \alpha(k) - 1$이고 $x_k \le t_{k,\beta(k)} \le t_{k,\alpha(k)-1} < x_k$이므로 어긋난다. (Z5)에 의해 모든 $k$에서 $\alpha(k) = \beta(k)$이고 $\alpha = \beta$이다.

(ii): $\alpha \ne \beta$이고 $R_\alpha \cap R_\beta$가 공집합이 아니라 하자. 상자 (10)에 의해 $D = R_\alpha \cap R_\beta$는 닫힌 상자이다. $D$가 비퇴화이면 상자 (5)에 의해 $\operatorname{Int} D$의 원소 $w$가 있다. $D \subseteq R_\alpha$이므로 [[interior-and-closure]]의 (4)에 의해 $w \in \operatorname{Int} R_\alpha$이고, 같은 항목의 (1)에 의해 $w \in D \subseteq R_\beta$이다. (i)에 의해 $\alpha = \beta$이고, 가정과 어긋난다. 따라서 $D$는 퇴화이다.

**6의 증명.** 분할 (4)에 의해 $\{a_k, b_k\}$는 $[a_k, b_k]$의 분할이고 $\ell_k = 1$, $t_{k,0} = a_k$, $t_{k,1} = b_k$이다. (1)의 (iii)과 곱 (4)에 의해 $|\Lambda(\mathbf{P})| = 1 \cdots 1 = 1$이고, 모든 자리의 값이 $1$인 함수는 $\Lambda(\{1\}, \dots, \{1\})$의 원소이므로 유일한 원소이다. 그 작은 상자는 $a$와 $b$가 정하는 닫힌 상자, 곧 $R$이다. 함수 $\{1, \dots, n\} \to \mathscr{P}(\mathbb{R})$는 $\{1, \dots, n\} \times \mathscr{P}(\mathbb{R})$의 부분집합이므로([[function]]) 분할 전체는 적힌 부분집합이고([[family-of-sets]]의 조건으로 정한 부분집합), 방금 본 분할이 그 원소이다.

**7의 증명.** 균등 (1)에 의해 $[a_k, b_k]$의 $P_m$은 원소를 $m + 1$개 갖는 $[a_k, b_k]$의 분할이므로 $\ell_k = m$이고, 모든 작은 구간의 길이는 $(b_k - a_k)/m$이다. (2)에 의해 $R_\alpha$의 $k$번째 변의 길이는 이 수이다. 곱 (3)과 (4)에 의해 이 길이들의 곱은 $(b_1 - a_1) \cdots (b_n - a_n)$과 $(1/m)^n$의 곱이다.

$\delta > 0$이 주어졌다고 하자. $L = \sum_{k \in \{1, \dots, n\}} (b_k - a_k)$로 두면, 모든 항이 양수이므로 합 (5)의 (iii)을 $E = \{k\}$에 쓰고 합 (1)의 (iii)을 쓰면 모든 $k$에서 $b_k - a_k \le L$이고, $0 < L$이다. [[archimedean-property]]의 (2)에 의해 $L < N\delta$인 자연수 $N$이 있다. $N \le m$이면 순서 (6)의 (ii)에 의해 $1/m \le 1/N$이고(등호는 $m = N$일 때), 순서 (4)의 (iii)과 (6)의 (iv)에 의해
$$
\frac{b_k - a_k}{m} \le \frac{L}{m} \le \frac{L}{N} < \delta
$$
이다.

**8의 증명.** (i): 상자 (7)의 (i)에 의해 $R$는 $ae_1$과 $be_1$이 정하는 닫힌 상자이고, 대응 (2)에 의해 $(ae_1)_1 = a$, $(be_1)_1 = b$이다. 따라서 $\mathbf{P}$가 $R$의 분할인 것은 정확히 $P_1$이 $[a, b]$의 분할일 때이다. 전단사는 (1)의 (i)이다. $R_\alpha$는 $t_{1,\alpha(1)-1}e_1$과 $t_{1,\alpha(1)}e_1$이 정하는 닫힌 상자이므로 상자 (7)의 (i)에 의해 적힌 집합이고, 부피는 (2)에 의해 $\Delta t_{1,\alpha(1)}$이다.

(ii): 상자 (7)의 (ii)에 의해 $R$는 $\varphi(a, c)$와 $\varphi(b, d)$가 정하는 닫힌 상자이고, 그 두 점의 $1$, $2$에서의 값은 $a$, $c$와 $b$, $d$이다. 따라서 $\mathbf{P}$가 $R$의 분할인 것은 정확히 $P_1$이 $[a, b]$의 분할이고 $P_2$가 $[c, d]$의 분할일 때이고, [[partition-of-a-rectangle|직사각형의 분할]]의 정의에 의해 이것은 정확히 $(P_1, P_2)$가 $[a, b] \times [c, d]$의 분할일 때이다. 전단사는 (1)의 (ii)를 $n = m = 1$에 쓰고 두 자리에 (1)의 (i)을 쓴 것이다. $R_\alpha$는 $\varphi(t_{1,\alpha(1)-1}, t_{2,\alpha(2)-1})$과 $\varphi(t_{1,\alpha(1)}, t_{2,\alpha(2)})$가 정하는 닫힌 상자이므로, 상자 (7)의 (ii)에 의해 $\varphi([t_{1,\alpha(1)-1}, t_{1,\alpha(1)}] \times [t_{2,\alpha(2)-1}, t_{2,\alpha(2)}])$이다. 안의 집합이 $(P_1, P_2)$의 $(\alpha(1), \alpha(2))$번째 작은 직사각형이고, 그 넓이는 $\Delta t_{1,\alpha(1)} \Delta t_{2,\alpha(2)} = \operatorname{vol}(R_\alpha)$이다(곱 (1)).

**9의 증명.** 상자 (8)에 의해 $R \frown S$는 $a \frown c$와 $b \frown d$가 정하는 닫힌 상자이고, 대응 (4)에 의해 $k \le n$에서 $(a \frown c)_k = a_k$, $(b \frown d)_k = b_k$이며 $n + j$에서 $(a \frown c)_{n+j} = c_j$, $(b \frown d)_{n+j} = d_j$이다.

(i): 따라서 함수 $\mathbf{R} : \{1, \dots, n + m\} \to \mathscr{P}(\mathbb{R})$가 $R \frown S$의 분할인 것은 정확히 $k \le n$에서 $\mathbf{R}(k)$가 $[a_k, b_k]$의 분할이고 $1 \le j \le m$에서 $\mathbf{R}(n + j)$가 $[c_j, d_j]$의 분할일 때이다. $\mathbf{P} \frown \mathbf{Q}$는 이 조건을 만족한다. 거꾸로 $\mathbf{R}$가 $R \frown S$의 분할이면, $k$에서의 값이 $\mathbf{R}(k)$인 함수 $\mathbf{P}$와 $j$에서의 값이 $\mathbf{R}(n + j)$인 함수 $\mathbf{Q}$는 $R$, $S$의 분할이고 $\mathbf{P} \frown \mathbf{Q} = \mathbf{R}$이다. 다른 쌍 $(\mathbf{P}', \mathbf{Q}')$에서 $\mathbf{P}' \frown \mathbf{Q}' = \mathbf{R}$이면 모든 자리의 값을 비교해 $\mathbf{P}' = \mathbf{P}$, $\mathbf{Q}' = \mathbf{Q}$이다.

(ii): $\mathbf{Q}$의 $j$번째 집합 $Q_j$의 점의 개수를 $\ell'_j + 1$이라 하면, $\mathbf{P} \frown \mathbf{Q}$의 $k$번째 집합은 $k \le n$에서 $P_k$, $n + j$에서 $Q_j$이다. 그래서 $k \le n$에서 $C_k = \{1, \dots, \ell_k\}$, $1 \le j \le m$에서 $C_{n+j} = \{1, \dots, \ell'_j\}$로 두면 $\Lambda(\mathbf{P} \frown \mathbf{Q}) = \Lambda(C_1, \dots, C_{n+m})$이고, 전단사는 (1)의 (ii)를 $A_k = \{1, \dots, \ell_k\}$, $B_j = \{1, \dots, \ell'_j\}$에 쓴 것이다.

(iii): $\mathbf{P} \frown \mathbf{Q}$의 $k$번째 집합의 점은 $k \le n$에서 $P_k$의 점이고 $n + j$에서 $Q_j$의 점이다. 그래서 $\alpha \frown \beta$번째 작은 상자를 정하는 두 점은 $R_\alpha$를 정하는 두 점과 $S_\beta$를 정하는 두 점을 각각 이어 붙인 벡터이고, 상자 (8)에 의해 그 상자는 $R_\alpha \frown S_\beta$이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℝ³ 의 상자를 네 조각으로 나눈 분할]
$\mathbb{R}^3$에서 $(0, 0, 0)$과 $(2, 1, 3)$이 정하는 닫힌 상자 $R$와 그 분할 $P_1 = \{0, 1, 2\}$, $P_2 = \{0, 1\}$, $P_3 = \{0, 1, 3\}$을 봅시다. $\ell_1 = 2$, $\ell_2 = 1$, $\ell_3 = 2$이므로 (1)의 (iv)에 의해 작은 상자는 $2 \cdot 1 \cdot 2 = 4$개입니다. 첨수 열을 값의 차례 $(\alpha(1), \alpha(2), \alpha(3))$로 적으면 다음과 같습니다.
$$
\begin{aligned}
(1, 1, 1)&: \text{부피 } 1 \cdot 1 \cdot 1 = 1, \\
(1, 1, 2)&: \text{부피 } 1 \cdot 1 \cdot 2 = 2, \\
(2, 1, 1)&: \text{부피 } 1 \cdot 1 \cdot 1 = 1, \\
(2, 1, 2)&: \text{부피 } 1 \cdot 1 \cdot 2 = 2.
\end{aligned}
$$
합은 $6$이고 (4)대로 $\operatorname{vol}(R) = 2 \cdot 1 \cdot 3 = 6$입니다.

점 $x = (1, \tfrac{1}{2}, 1)$에 (3)을 쓰면, 첫째 좌표에서 $\{i : 1 \le t_{1,i}\} = \{1, 2\}$의 최솟값이 $1$이고 셋째 좌표에서도 $1$이므로 $x$는 $(1, 1, 1)$번째 작은 상자에 듭니다. 그런데 $x$는 네 작은 상자 모두에 듭니다. 첫째와 셋째 좌표가 칼집 자리 $1$에 있기 때문입니다. $(1, 1, 1)$번째와 $(2, 1, 2)$번째 작은 상자의 교집합은 첫째·셋째 좌표가 $1$이고 둘째 좌표가 $0$과 $1$ 사이인 점 전체, 곧 $(1, 0, 1)$과 $(1, 1, 1)$이 정하는 퇴화 닫힌 상자이고 (5)의 (ii)의 경우입니다.
:::

:::counterexample[한 변이 점인 상자를 나누려 할 때]
$(0, 0)$과 $(1, 0)$이 정하는 퇴화 닫힌 상자 $D$에서 둘째 변은 한 점 $0$뿐입니다. 둘째 축에 칼집 자리로 $\{0\}$을 두면, 원소가 하나뿐이어서 점 $t_{2,0}$ 하나만 있고 작은 구간이 없습니다($\ell_2 = 0$). 그러면 첨수 열의 집합 $\Lambda(\{1, \dots, \ell_1\}, \emptyset)$은 공집합이고 작은 상자가 하나도 없으므로, 공집합이 아닌 $D$의 점 $(\tfrac{1}{2}, 0)$은 어느 작은 상자에도 들지 않습니다. (3)이 깨지는 것입니다. 부피의 합은 빈 합 $0$이 되어 $\operatorname{vol}(D) = 0$과 같지만, 덮기는 성립하지 않습니다. $\{0\}$은 [[partition-of-an-interval|구간의 분할]]의 뜻으로 어떤 구간의 분할도 아니고, 이 항목은 분할을 비퇴화 닫힌 상자에만 정의하므로 이런 일이 생기지 않습니다.
:::

## 확인 질문

:::check[$P_1$, $P_2$, $P_3$이 원소를 각각 $4$개, $3$개, $2$개 갖는 집합일 때 ℝ³ 의 비퇴화 닫힌 상자의 분할 $(P_1, P_2, P_3)$의 작은 상자는 몇 개인가?]
$6$개입니다. [[partition-of-an-interval|구간의 분할]]의 (1)에 의해 $\ell_1 = 3$, $\ell_2 = 2$, $\ell_3 = 1$이고, (1)의 (iv)에 의해 $|\Lambda(\mathbf{P})| = 3 \cdot 2 \cdot 1 = 6$입니다.
:::

:::check[$(0, 0)$과 $(3, 1)$이 정하는 닫힌 상자의 $2$등분 균등 분할에서 작은 상자 하나의 부피는 얼마인가?]
$\tfrac{3}{4}$입니다. (7)에 의해 작은 상자의 변의 길이는 $3/2$와 $1/2$이고, 부피는 $(1/2)^2 \cdot \operatorname{vol}(R) = \tfrac{1}{4} \cdot 3 = \tfrac{3}{4}$입니다. 작은 상자는 $2 \cdot 2 = 4$개이고 부피의 합은 $3$입니다.
:::
