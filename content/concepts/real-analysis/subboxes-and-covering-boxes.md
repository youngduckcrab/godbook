---
title: 작은 상자와 덮는 상자
title_en: Subboxes and Covering Boxes
aliases: [작은 상자의 부피의 합, 넓힌 상자, 유한 덮개의 부피, 부피의 유한 준가법성, finite subadditivity of volume, enlarged box]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "상자의 분할의 작은 상자 가운데 닫힌 상자 B 에 드는 것들의 부피의 합은 B 의 부피 이하이고, B 와 만나는 것들의 부피의 합은 B 를 작은 상자의 변의 길이만큼 넓힌 상자의 부피 이하이다. 넓힌 상자의 부피를 어림하고, 작은 상자들이 닫힌 상자 유한 개로 덮이면 그 부피의 합이 덮는 상자들의 부피의 합 이하라는 것을 증명한다. 특히 비퇴화 닫힌 상자를 닫힌 상자 유한 개로 덮으면 부피의 합은 그 상자의 부피 이상이다."
requires: [set, subset, set-operations, function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, prime-number, well-ordering-principle, mathematical-induction, finite-set, subset-of-finite-set, image-of-finite-set, maximum-of-finite-set, upper-bound-and-supremum, interval, real-function-space, finite-sum-of-reals, telescoping-sum, sum-over-a-finite-set, finite-product-of-reals, power-of-a-real-number, partition-of-an-interval, closed-box-in-rn, partition-of-a-box, refinement-of-a-box-partition]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.1.1 소절, 다르부 합의 정의 뒤 문단 (p.92); 10.4.2 소절, Theorem 10.4.3 의 증명 (p.118–119); 10.3.1 소절, 닫힌 직사각형을 정육면체로 덮는 문단과 Figure 10.7 (p.109); 10.3.2 소절, Example 10.3.6 (p.111–112); 10.3.4 소절, Exercise 10.3.4, Exercise 10.3.8 (p.115), Exercise 10.3.16 (p.116)"
    checked: original
    note: "출처 Theorem 10.4.3(리만–르베그 정리)의 증명(p.119)은 열린 직사각형 O_1, …, O_k 와 닫힌 직사각형 T_1, …, T_m 의 끝점으로 분할 P 를 만들고, O_ℓ 의 폐포에 드는 작은 직사각형의 부피의 합을 Σ V(O_ℓ) 로 누르며 그 근거를 'the R_j that are subsets of O_ℓ give a partition of O_ℓ and hence their volumes sum to V(O_ℓ)' 라고만 적는다. 이 항목의 (2)의 (iii)(끝점이 분할점이면 B 에 드는 작은 상자들이 B 를 덮고 부피의 합이 vol(B))와 (1)(겹치는 조각들 위의 합)이 그 문장의 근거가 된다. 출처 Example 10.3.6(p.111–112)은 1차원에서 [a, b] 를 덮는 열린구간들을 왼쪽 끝으로 정렬해 길이의 합이 b − a 보다 크다는 것을 보이고, Exercise 10.3.4(p.115)는 닫힌 직사각형 R 의 외측도가 V(R) 이라는 것을, Exercise 10.3.16(p.116)은 서로소인 열린 직사각형들의 합집합의 외측도가 부피의 합이라는 것을 묻는다. 이 항목의 (5)의 둘째 문장은 덮개가 닫힌 상자 유한 개일 때의 Exercise 10.3.4 의 한쪽 부등식이고, 정렬 대신 덮는 상자들의 끝점을 분할점으로 더한 세분으로 증명한다(n차원에는 정렬이 없다). 출처 10.3.1 소절(p.109)은 닫힌 직사각형의 각 변을 s 의 배수가 되게 늘려 부피가 2ⁿ 배 이하인 직사각형을 얻고 그것을 한 변이 s 인 정육면체들로 덮는다. 이 항목의 넓힌 상자는 변마다 같은 폭 2η 를 더하는 것이고, (4)의 (iii)은 그 부피를 η 에 비례하는 양으로 누른다. Exercise 10.3.8(p.115)은 닫힌 직사각형 R 을 부피의 합이 V(R) + ε 이하인 열린 정육면체 유한 개로 덮으라고 하고, (4)의 (iii)으로 넓힌 상자의 부피를 vol(B) 에 가깝게 하는 것과 같은 발상이다. 출처 p.92 는 다르부 합의 정의 뒤에서 분할의 작은 직사각형들이 R 을 덮고 부피의 합이 V(R) 이라는 것을 독자에게 남긴다('left to reader'). (2)의 (iii)에서 B = R 인 경우가 그것이다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, Theorem 7.1.16 의 증명, trench_real_analysis.tex:32189–32281"
    checked: original
    note: "Trench 의 Theorem 7.1.16 의 증명은 E 를 덮는 직사각형 T_1, …, T_m 의 끝점을 분할점으로 하는 분할 𝐏_0 을 만들고 'P_0 consists of rectangles whose union equals ∪T_j and other rectangles' 라고 적은 뒤, T_j 에 드는 작은 직사각형들의 부피의 합에 대하여 식 (7.1.35)에서 Σ_1 V(R_j) = Σ V(T_j) 라고 등호로 적는다. T_j 들이 겹치면 이 등호는 성립하지 않을 수 있다(T_1 = T_2 이면 왼쪽은 V(T_1), 오른쪽은 2V(T_1)). 증명에 필요한 것은 부등식 ≤ 이고, 이 항목의 (5)가 그것이다. 같은 증명은 T_j 를 '조금 키운다(enlarging slightly)'고 적고 얼마나 키우는지 정하지 않는다. 이 항목의 넓힌 상자 B^{+η} 와 (4)의 (iii)이 키운 상자의 부피를 식으로 누른다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(Trench (7.1.35)의 등호 문제 원문 대조). 자기 검토에서 거짓 문장 2건과 단원 글의 거짓 일반 문장 4건, 인용 번호 2건을 고쳤다."
added: 2026-12-02
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$, $x_k$, 닫힌 상자와 그것을 정하는 두 점, 변의 길이, 부피 $\operatorname{vol}$, 비퇴화, 퇴화, 내부 $\operatorname{Int}$는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이다. 상자의 분할 $\mathbf{P}$, 그 점 $t_{k,i}$와 $\ell_k$, 길이 $\Delta t_{k,i}$, 첨수 열의 집합 $\Lambda$, 작은 상자 $R_\alpha$는 [[partition-of-a-box|상자의 분할]]의 것이고, 세분과 부모 첨수 함수 $\pi$는 [[refinement-of-a-box-partition|상자의 분할의 세분]]의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set]]의 것이고, 실수의 열의 곱은 [[finite-product-of-reals]]의 것이다.

**닫힌 상자의 유한족.** $J$가 유한집합이고 $J$의 원소 $j$마다 $\mathbb{R}^n$의 닫힌 상자 $B_j$가 정해져 있을 때(곧 $J$에서 $\mathbb{R}^n$의 닫힌 상자 전체의 집합으로의 함수), 이것을 **닫힌 상자의 유한족**(finite family of closed boxes) $(B_j)_{j \in J}$라 한다. $J = \emptyset$이어도 된다. 그 합집합을
$$
\begin{aligned}
\bigcup_{j \in J} B_j = \{&x \in \mathbb{R}^n : x \in B_j \\
&\text{인 } j \in J \text{가 있다}\}
\end{aligned}
$$
로 정하고, 실수 $\sum_{j \in J} \operatorname{vol}(B_j)$를 이 유한족의 **부피의 합**이라 한다. $J = \emptyset$이면 합집합은 $\emptyset$이고 부피의 합은 $0$이다.

**넓힌 상자.** $B$가 $c$와 $d$가 정하는 닫힌 상자이고 $\eta$가 $0$ 이상인 실수이면, 모든 $k$에서 $c_k - \eta \le c_k \le d_k \le d_k + \eta$이므로, $k$에서의 값이 $c_k - \eta$인 점과 $d_k + \eta$인 점이 정하는 닫힌 상자가 있다. 이것을 $B$를 $\eta$만큼 **넓힌 상자**(enlarged box)라 하고 $B^{+\eta}$로 쓴다. [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (1)에 의해 $c$와 $d$는 $B$만으로 정해지므로 $B^{+\eta}$도 $B$와 $\eta$만으로 정해진다.

아래에서 $\sum_{\alpha \in \Lambda(\mathbf{P}),\ (\text{조건})}$은 $\Lambda(\mathbf{P})$의 원소 가운데 그 조건을 만족하는 것 전체의 집합 위의 합이다.

다음이 성립한다.

1. (합집합 위의 합) $X$가 유한집합이고 $f : X \to \mathbb{R}$가 모든 $x \in X$에서 $0 \le f(x)$를 만족한다고 하자. $J$가 유한집합이고 $j \in J$마다 $G_j \subseteq X$이며, $G \subseteq X$의 모든 원소가 어떤 $G_j$에 든다면
   $$
   \sum_{x \in G} f(x) \le \sum_{j \in J} \sum_{x \in G_j} f(x)
   $$
   이다.

(2)–(4)에서 $R$는 $a$와 $b$가 정하는 비퇴화 닫힌 상자, $\mathbf{P}$는 $R$의 분할이고, $B$는 $c$와 $d$가 정하는 닫힌 상자이다. $B$는 퇴화여도 되고 $R$에 포함되지 않아도 된다.

2. ($B$에 드는 작은 상자) $k \in \{1, \dots, n\}$마다
   $$
   \begin{aligned}
   A'_k = \{&i \in \{1, \dots, \ell_k\} : \\
   &c_k \le t_{k,i-1},\ t_{k,i} \le d_k\}
   \end{aligned}
   $$
   로 두자.
   - (i) $\{\alpha \in \Lambda(\mathbf{P}) : R_\alpha \subseteq B\} = \Lambda(A'_1, \dots, A'_n)$이다.
   - (ii)
     $$
     \begin{aligned}
     &\sum_{\alpha \in \Lambda(\mathbf{P}),\ R_\alpha \subseteq B} \operatorname{vol}(R_\alpha) \\
     &\quad \le \operatorname{vol}(B)
     \end{aligned}
     $$
     이다.
   - (iii) $B$가 비퇴화이고 모든 $k$에서 $c_k \in P_k$, $d_k \in P_k$이면, $B \subseteq R$이고 (ii)에서 등호가 성립하며, $B$의 모든 점은 $R_\alpha \subseteq B$인 어떤 작은 상자 $R_\alpha$에 든다.
3. ($B$와 만나는 작은 상자) $k \in \{1, \dots, n\}$마다
   $$
   \begin{aligned}
   A_k = \{&i \in \{1, \dots, \ell_k\} : \\
   &t_{k,i-1} \le d_k,\ c_k \le t_{k,i}\}
   \end{aligned}
   $$
   로 두자.
   - (i) $\{\alpha \in \Lambda(\mathbf{P}) : R_\alpha \cap B \ne \emptyset\} = \Lambda(A_1, \dots, A_n)$이다.
   - (ii) 실수 $\mu$가 모든 $k$와 $1 \le i \le \ell_k$인 모든 정수 $i$에서 $\Delta t_{k,i} \le \mu$를 만족하면 $0 < \mu$이고
     $$
     \begin{aligned}
     &\sum_{\alpha \in \Lambda(\mathbf{P}),\ R_\alpha \cap B \ne \emptyset} \operatorname{vol}(R_\alpha) \\
     &\quad \le \operatorname{vol}(B^{+\mu})
     \end{aligned}
     $$
     이다.
4. (넓힌 상자) $\eta$, $\eta'$은 $0$ 이상인 실수이다.
   - (i) $B^{+0} = B$이고 $B \subseteq B^{+\eta}$이며 $(B^{+\eta})^{+\eta'} = B^{+(\eta + \eta')}$이다. $B^{+\eta}$의 $k$번째 변의 길이는 $d_k - c_k + 2\eta$이고, $\operatorname{vol}(B^{+\eta})$는 $k$번째 항이 $d_k - c_k + 2\eta$인 길이 $n$인 열의 곱이다.
   - (ii) $0 < \eta$이면 $B^{+\eta}$는 비퇴화이고 $B \subseteq \operatorname{Int} B^{+\eta}$이다.
   - (iii) (부피의 어림) 실수 $D$가 $B$의 모든 변의 길이 이상이고 $0 \le \eta \le 1$이면
     $$
     \begin{aligned}
     \operatorname{vol}(B) &\le \operatorname{vol}(B^{+\eta}) \\
     &\le \operatorname{vol}(B) \\
     &\quad + 2\eta n (D + 2)^{n-1}
     \end{aligned}
     $$
     이다.
5. (유한 덮개의 부피) $R$가 비퇴화 닫힌 상자, $\mathbf{P}$가 $R$의 분할이고 $(B_j)_{j \in J}$가 닫힌 상자의 유한족이라 하자. $\Gamma \subseteq \Lambda(\mathbf{P})$의 모든 원소 $\alpha$에서 $R_\alpha \subseteq \bigcup_{j \in J} B_j$이면
   $$
   \sum_{\alpha \in \Gamma} \operatorname{vol}(R_\alpha) \le \sum_{j \in J} \operatorname{vol}(B_j)
   $$
   이다. 특히 비퇴화 닫힌 상자 $C$가 $C \subseteq \bigcup_{j \in J} B_j$를 만족하면 $\operatorname{vol}(C) \le \sum_{j \in J} \operatorname{vol}(B_j)$이다.
:::

:::english
$n$ is a natural number. $\mathbb{R}^n$, $x_k$, closed boxes and the two points determining them, side lengths, the volume $\operatorname{vol}$, nondegenerate and degenerate boxes, and the interior $\operatorname{Int}$ are as in the entry on closed boxes in $\mathbb{R}^n$. Partitions $\mathbf{P}$ of a box, their points $t_{k,i}$ and $\ell_k$, lengths $\Delta t_{k,i}$, sets of index sequences $\Lambda$ and subboxes $R_\alpha$ are as in the entry on partitions of a box, and refinements and the parent index function $\pi$ are as in the entry on refinements. Sums over finite sets and products of sequences of reals are as in the corresponding entries.

**Finite families of closed boxes.** When $J$ is a finite set and for each element $j$ of $J$ a closed box $B_j$ in $\mathbb{R}^n$ is given (that is, a function from $J$ to the set of all closed boxes in $\mathbb{R}^n$), this is called a **finite family of closed boxes** $(B_j)_{j \in J}$. $J = \emptyset$ is allowed. Its union is defined by
$$
\begin{aligned}
\bigcup_{j \in J} B_j = \{&x \in \mathbb{R}^n : x \in B_j \\
&\text{for some } j \in J\},
\end{aligned}
$$
and the real number $\sum_{j \in J} \operatorname{vol}(B_j)$ is called the **total volume** of the family. If $J = \emptyset$, the union is $\emptyset$ and the total volume is $0$.

**Enlarged boxes.** If $B$ is the closed box determined by $c$ and $d$ and $\eta$ is a real number with $\eta \ge 0$, then $c_k - \eta \le c_k \le d_k \le d_k + \eta$ for all $k$, so there is the closed box determined by the point with value $c_k - \eta$ at $k$ and the point with value $d_k + \eta$ at $k$. It is called the box obtained by **enlarging** $B$ by $\eta$ and is written $B^{+\eta}$. By (1) of the entry on closed boxes, $c$ and $d$ are determined by $B$ alone, so $B^{+\eta}$ is determined by $B$ and $\eta$.

Below, $\sum_{\alpha \in \Lambda(\mathbf{P}),\ (\text{condition})}$ is the sum over the set of all elements of $\Lambda(\mathbf{P})$ satisfying the condition.

The following hold.

1. (Sums over a union) Let $X$ be a finite set and $f : X \to \mathbb{R}$ satisfy $0 \le f(x)$ for all $x \in X$. If $J$ is a finite set, $G_j \subseteq X$ for each $j \in J$, and every element of $G \subseteq X$ lies in some $G_j$, then
   $$
   \sum_{x \in G} f(x) \le \sum_{j \in J} \sum_{x \in G_j} f(x).
   $$

In (2)–(4), $R$ is the nondegenerate closed box determined by $a$ and $b$, $\mathbf{P}$ is a partition of $R$, and $B$ is the closed box determined by $c$ and $d$. $B$ may be degenerate and need not be contained in $R$.

2. (Subboxes contained in $B$) For each $k \in \{1, \dots, n\}$ put
   $$
   \begin{aligned}
   A'_k = \{&i \in \{1, \dots, \ell_k\} : \\
   &c_k \le t_{k,i-1},\ t_{k,i} \le d_k\}.
   \end{aligned}
   $$
   - (i) $\{\alpha \in \Lambda(\mathbf{P}) : R_\alpha \subseteq B\} = \Lambda(A'_1, \dots, A'_n)$.
   - (ii)
     $$
     \begin{aligned}
     &\sum_{\alpha \in \Lambda(\mathbf{P}),\ R_\alpha \subseteq B} \operatorname{vol}(R_\alpha) \\
     &\quad \le \operatorname{vol}(B)
     \end{aligned}.
     $$
   - (iii) If $B$ is nondegenerate and $c_k \in P_k$, $d_k \in P_k$ for all $k$, then $B \subseteq R$, equality holds in (ii), and every point of $B$ lies in some subbox $R_\alpha$ with $R_\alpha \subseteq B$.
3. (Subboxes meeting $B$) For each $k \in \{1, \dots, n\}$ put
   $$
   \begin{aligned}
   A_k = \{&i \in \{1, \dots, \ell_k\} : \\
   &t_{k,i-1} \le d_k,\ c_k \le t_{k,i}\}.
   \end{aligned}
   $$
   - (i) $\{\alpha \in \Lambda(\mathbf{P}) : R_\alpha \cap B \ne \emptyset\} = \Lambda(A_1, \dots, A_n)$.
   - (ii) If a real number $\mu$ satisfies $\Delta t_{k,i} \le \mu$ for all $k$ and all integers $i$ with $1 \le i \le \ell_k$, then $0 < \mu$ and
     $$
     \begin{aligned}
     &\sum_{\alpha \in \Lambda(\mathbf{P}),\ R_\alpha \cap B \ne \emptyset} \operatorname{vol}(R_\alpha) \\
     &\quad \le \operatorname{vol}(B^{+\mu})
     \end{aligned}.
     $$
4. (Enlarged boxes) $\eta$ and $\eta'$ are real numbers with $\eta, \eta' \ge 0$.
   - (i) $B^{+0} = B$, $B \subseteq B^{+\eta}$, and $(B^{+\eta})^{+\eta'} = B^{+(\eta + \eta')}$. The $k$th side length of $B^{+\eta}$ is $d_k - c_k + 2\eta$, and $\operatorname{vol}(B^{+\eta})$ is the product of the sequence of length $n$ whose $k$th term is $d_k - c_k + 2\eta$.
   - (ii) If $0 < \eta$, then $B^{+\eta}$ is nondegenerate and $B \subseteq \operatorname{Int} B^{+\eta}$.
   - (iii) (Estimate of the volume) If a real number $D$ is at least every side length of $B$ and $0 \le \eta \le 1$, then
     $$
     \begin{aligned}
     \operatorname{vol}(B) &\le \operatorname{vol}(B^{+\eta}) \\
     &\le \operatorname{vol}(B) \\
     &\quad + 2\eta n (D + 2)^{n-1}.
     \end{aligned}
     $$
5. (Volume of a finite cover) Let $R$ be a nondegenerate closed box, $\mathbf{P}$ a partition of $R$, and $(B_j)_{j \in J}$ a finite family of closed boxes. If $R_\alpha \subseteq \bigcup_{j \in J} B_j$ for every element $\alpha$ of $\Gamma \subseteq \Lambda(\mathbf{P})$, then
   $$
   \sum_{\alpha \in \Gamma} \operatorname{vol}(R_\alpha) \le \sum_{j \in J} \operatorname{vol}(B_j).
   $$
   In particular, if a nondegenerate closed box $C$ satisfies $C \subseteq \bigcup_{j \in J} B_j$, then $\operatorname{vol}(C) \le \sum_{j \in J} \operatorname{vol}(B_j)$.
:::

## 직관

분할은 상자를 작은 벽돌로 자른 것이고, 이 항목은 그 벽돌들을 다른 닫힌 상자 $B$와 견주어 부피를 셉니다. $B$ 안에 통째로 들어가는 벽돌들은 $B$ 안에서 안쪽이 겹치지 않게 놓이므로 부피를 다 더해도 $B$의 부피를 넘지 못합니다((2)). $B$에 조금이라도 닿는 벽돌들은 $B$ 밖으로 삐져나올 수 있지만, 삐져나오는 폭은 벽돌의 변의 길이를 넘지 못합니다. 그래서 $B$를 모든 방향으로 그만큼 넓힌 상자가 그 벽돌들을 다 품고, 부피의 합도 넓힌 상자의 부피 이하입니다((3)). 넓힌 폭 $\eta$가 작으면 넓힌 상자의 부피는 원래 부피보다 $\eta$에 비례하는 양 이상으로 커지지 않습니다((4)의 (iii)).

비유가 맞는 곳은 "좌표마다 따로 센다"는 점입니다. 벽돌이 $B$에 드는지, $B$와 만나는지는 좌표마다의 조건으로 갈리고((2)의 (i)과 (3)의 (i)), 그래서 부피의 합은 좌표마다의 길이의 합을 곱한 것이 됩니다. 한 좌표에서는 조건을 만족하는 작은 구간들이 이웃해 늘어서므로 길이의 합이 망원 합이 됩니다.

(5)는 "닫힌 상자 몇 개로 덮으면 부피의 합이 덮인 것의 부피 이상"이라는 말입니다. 덮는 상자들은 서로 겹칠 수 있으므로 부피의 합이 덮인 것의 부피와 같아지지는 않을 수 있습니다. 증명은 덮는 상자들의 끝점을 분할점으로 더해 잘게 자른 뒤, 잘린 벽돌마다 그것을 통째로 품는 덮는 상자가 있다는 것을 씁니다. 겹친 곳의 벽돌은 여러 번 세어지므로 (1)의 부등식이 됩니다.

## 증명

:::idea
모든 것은 좌표마다의 1차원 계산과 [[partition-of-a-box|상자의 분할]]의 (1)의 (iii)(첨수 열 위의 곱의 합은 합의 곱)으로 된다. 한 좌표에서 조건을 만족하는 작은 구간의 번호는 이웃한 정수들이므로 길이의 합이 망원 합이다. (5)는 덮는 상자들의 끝점을 더한 세분을 만들어, 세분의 작은 상자를 그 가운데 점이 드는 덮는 상자에 넣는다.
:::

:::hint
(2)와 (3)의 (ii): $A'_k$나 $A_k$가 공집합이 아니면 그 최솟값 $p$와 최댓값 $q$ 사이의 정수가 모두 그 집합에 든다. 그러면 길이의 합은 $t_{k,q} - t_{k,p-1}$이다.
:::

:::hint
(5): 세분의 작은 상자 $R'_\beta$의 가운데 점이 덮는 상자 $B_j$에 들면, $B_j$의 끝점이 $R'_\beta$의 변 안쪽에 오지 못하므로 $R'_\beta$ 전체가 $B_j$에 든다.
:::

:::proof
"상자 ($n$)"은 [[closed-box-in-rn]], "상자 분할 ($n$)"은 [[partition-of-a-box]], "세분 ($n$)"은 [[refinement-of-a-box-partition]], "구간 분할 ($n$)"은 [[partition-of-an-interval]], "합 ($n$)"은 [[sum-over-a-finite-set]], "곱 ($n$)"은 [[finite-product-of-reals]], "순서 ($n$)"은 [[order-properties-of-reals]], "거듭제곱 ($n$)"은 [[power-of-a-real-number]]의 번호이다. 정수의 순서는 [[prime-number]]의 (Z1)(정수 $p < q$이면 $p + 1 \le q$)과 [[well-ordering-principle]]의 (Z5)로 다루고, 순서 (10)에 의해 실수의 부등식으로 읽는다. 함수는 각 원소에서의 값이 하나씩 정해지면 [[real-function-space]]의 (G)로 정해진다. 유한집합의 부분집합은 [[subset-of-finite-set]]의 (1)에 의해 유한집합이다. 두 실수의 최대·최소 $\max\{s, t\}$, $\min\{s, t\}$는 [[absolute-value]]의 (10)의 것이다.

구간 분할 (1)에 의해 $P_k$의 점은 $t_{k,0} < t_{k,1} < \cdots < t_{k,\ell_k}$이고, $0 \le i, i' \le \ell_k$이면 $t_{k,i} \le t_{k,i'}$인 것은 정확히 $i \le i'$일 때이다. 이것을 "점의 순서"라 부른다. $\alpha \in \Lambda(\mathbf{P})$이면 $R_\alpha$는 $k$에서의 값이 $t_{k,\alpha(k)-1}$인 점과 $t_{k,\alpha(k)}$인 점이 정하는 닫힌 상자이다(상자 분할의 정의).

**1의 증명.** $j \in J$마다 $G_j$는 $X$의 부분집합이므로 유한집합이고, $G$도 그렇다. 곱집합 $G \times J$ 위의 함수 $t$를 $x \in G_j$이면 $t(x, j) = f(x)$, 아니면 $t(x, j) = 0$으로 정한다. 모든 값이 $0$ 이상이다. $x \in G$이면 가정에 의해 $x \in G_{j_0}$인 $j_0 \in J$가 있고, 합 (5)의 (iii)을 $\{j_0\} \subseteq J$에 쓰고 합 (1)의 (iii)을 쓰면 $f(x) = t(x, j_0) \le \sum_{j \in J} t(x, j)$이다. 합 (4)의 (ii), 합 (7)을 차례로 쓰면
$$
\begin{aligned}
\sum_{x \in G} f(x) &\le \sum_{x \in G} \sum_{j \in J} t(x, j) \\
&= \sum_{j \in J} \sum_{x \in G} t(x, j)
\end{aligned}
$$
이다. $j \in J$를 고정하면 $G \cap G_j \subseteq G$이고 $G - G_j$에서 $t(x, j) = 0$이므로, 합 (5)의 (iii)의 등호에 의해 $\sum_{x \in G} t(x, j) = \sum_{x \in G \cap G_j} f(x)$이다. $G \cap G_j \subseteq G_j$이고 $f$의 값이 $0$ 이상이므로 같은 (iii)에 의해 이것은 $\sum_{x \in G_j} f(x)$ 이하이다. 합 (4)의 (ii)로 $j$에 대하여 더하면 결론이 나온다.

**2의 증명.** (i): $\alpha \in \Lambda(\mathbf{P})$라 하자. 상자 (11)을 $R_\alpha$와 $B$에 쓰면, $R_\alpha \subseteq B$인 것은 정확히 모든 $k$에서 $c_k \le t_{k,\alpha(k)-1}$이고 $t_{k,\alpha(k)} \le d_k$일 때, 곧 모든 $k$에서 $\alpha(k) \in A'_k$일 때이다. 거꾸로 $\Lambda(A'_1, \dots, A'_n)$의 원소는 $A'_k \subseteq \{1, \dots, \ell_k\}$이므로 $\Lambda(\mathbf{P})$의 원소이다. 따라서 두 집합은 같다.

(ii): 먼저 모든 $k$에서
$$
\sum_{i \in A'_k} \Delta t_{k,i} \le d_k - c_k
$$
임을 보인다. 이 합을 $s_k$라 하자. $A'_k = \emptyset$이면 합 (1)의 (ii)에 의해 $s_k = 0$이고, $c_k \le d_k$이므로 순서 (3)의 (i)에 의해 $0 \le d_k - c_k$이다. $A'_k \ne \emptyset$이면 [[maximum-of-finite-set]]의 (1)에 의해 최솟값 $p$와 최댓값 $q$가 있다. $p \le i \le q$인 정수 $i$는 점의 순서에 의해 $c_k \le t_{k,p-1} \le t_{k,i-1}$이고 $t_{k,i} \le t_{k,q} \le d_k$이므로 $A'_k$의 원소이고, 거꾸로 $A'_k$의 원소는 $p$ 이상 $q$ 이하이다([[upper-bound-and-supremum]]의 최댓값과 최솟값의 정의). 따라서 $A'_k = \{i \in \mathbb{Z} : p \le i \le q\}$이다. $1 \le p$이므로 합 (2)의 (i)과 [[telescoping-sum|망원 합]]의 (1)(점 $t_{k,0}, \dots, t_{k,\ell_k}$, $j = p - 1$, $k = q$)에 의해
$$
\begin{aligned}
s_k &= \sum_{i=p}^{q} (t_{k,i} - t_{k,i-1}) \\
&= t_{k,q} - t_{k,p-1}
\end{aligned}
$$
이다. $p, q \in A'_k$이므로 $c_k \le t_{k,p-1}$이고 $t_{k,q} \le d_k$이며, 순서 (3)의 (iii)과 (2)의 (iii)에 의해 $s_k \le d_k - c_k$이다. 어느 경우든 구간 분할 (2)에 의해 모든 항이 양수이므로 합 (4)의 (ii)에 의해 $0 \le s_k$이다.

상자 분할 (2)에 의해 $\operatorname{vol}(R_\alpha)$는 $k$번째 항이 $\Delta t_{k,\alpha(k)}$인 열의 곱이다. (i)과 상자 분할 (1)의 (iii)을 $c_{k,i} = \Delta t_{k,i}$에 쓰면, 왼쪽 합은 $\sum_{\alpha \in \Lambda(A'_1, \dots, A'_n)} \operatorname{vol}(R_\alpha)$이고 이것은 $k$번째 항이 $s_k$인 열의 곱 $s_1 \cdots s_n$이다. $0 \le s_k \le d_k - c_k$이므로 상자 (2)의 (i)에 의해 $s_1 \cdots s_n \le (d_1 - c_1) \cdots (d_n - c_n) = \operatorname{vol}(B)$이다.

(iii): 구간 분할 (1)에 의해 $P_k = \{t_{k,i} : 0 \le i \le \ell_k\}$이므로 $c_k = t_{k,p'}$, $d_k = t_{k,q'}$인 정수 $p'$, $q'$($0 \le p', q' \le \ell_k$)이 있다. $B$가 비퇴화이므로 $c_k < d_k$이고, 점의 순서에 의해 $p' < q'$이다. 구간 분할 (1)에 의해 $a_k \le c_k$이고 $d_k \le b_k$이므로 상자 (11)에 의해 $B \subseteq R$이다. 점의 순서에 의해, $1 \le i \le \ell_k$인 정수 $i$가 $A'_k$의 원소인 것은 정확히 $p' \le i - 1$이고 $i \le q'$일 때, 곧 ((Z1)에 의해) $p' + 1 \le i \le q'$일 때이다. 따라서 (ii)의 계산에서 $p = p' + 1$, $q = q'$이고 $s_k = t_{k,q'} - t_{k,p'} = d_k - c_k$이므로, 왼쪽 합은 $\operatorname{vol}(B)$와 같다.

$x \in B$라 하자. $k$마다 집합 $\{i \in A'_k : x_k \le t_{k,i}\}$는 $q'$을 원소로 가지므로($x_k \le d_k = t_{k,q'}$) 공집합이 아닌 유한집합이고, 그 최솟값을 $\alpha(k)$라 하자([[maximum-of-finite-set]]의 (1)). $\alpha(k) \in A'_k$이고 $x_k \le t_{k,\alpha(k)}$이다. $\alpha(k) = p' + 1$이면 $t_{k,\alpha(k)-1} = c_k \le x_k$이다. $\alpha(k) > p' + 1$이면 $\alpha(k) - 1$은 $p' + 1$ 이상 $q'$ 이하이므로 $A'_k$의 원소이고, $\alpha(k)$가 최솟값이므로 $x_k \le t_{k,\alpha(k)-1}$이 아니다. 순서 (1)의 (iii)에 의해 $t_{k,\alpha(k)-1} < x_k$이다. 어느 경우든 $t_{k,\alpha(k)-1} \le x_k \le t_{k,\alpha(k)}$이다. 이렇게 정한 함수 $\alpha$는 $\Lambda(A'_1, \dots, A'_n)$의 원소이므로 (i)에 의해 $R_\alpha \subseteq B$이고, $x \in R_\alpha$이다.

**3의 증명.** (i): $\alpha \in \Lambda(\mathbf{P})$라 하자. 상자 (10)을 $R_\alpha$와 $B$에 쓰면, $R_\alpha \cap B \ne \emptyset$인 것은 정확히 모든 $k$에서 $\max\{t_{k,\alpha(k)-1}, c_k\} \le \min\{t_{k,\alpha(k)}, d_k\}$일 때이다. [[absolute-value]]의 (10)과 순서 (1)의 (v)에 의해 이 부등식은 정확히 네 부등식 $t_{k,\alpha(k)-1} \le t_{k,\alpha(k)}$, $t_{k,\alpha(k)-1} \le d_k$, $c_k \le t_{k,\alpha(k)}$, $c_k \le d_k$가 모두 성립할 때 성립한다. 첫째와 넷째는 늘 성립하므로, 이것은 정확히 $\alpha(k) \in A_k$일 때이다. $A_k \subseteq \{1, \dots, \ell_k\}$이므로 (2)의 (i)에서와 같이 두 집합은 같다.

(ii): $\Delta t_{1,1} > 0$이므로 $0 < \mu$이다. 모든 $k$에서
$$
\sum_{i \in A_k} \Delta t_{k,i} \le d_k - c_k + 2\mu
$$
임을 보인다. 이 합을 $s_k$라 하자. $A_k = \emptyset$이면 $s_k = 0$이고, $0 \le d_k - c_k$와 $0 < 2\mu$에 의해 오른쪽은 양수이다. $A_k \ne \emptyset$이면 최솟값 $p$와 최댓값 $q$가 있고, $p \le i \le q$인 정수 $i$는 점의 순서에 의해 $t_{k,i-1} \le t_{k,q-1} \le d_k$이고 $c_k \le t_{k,p} \le t_{k,i}$이므로 $A_k$의 원소이다. (2)의 (ii)에서와 같이 $A_k = \{i \in \mathbb{Z} : p \le i \le q\}$이고 $s_k = t_{k,q} - t_{k,p-1}$이다. $q \in A_k$이므로 $t_{k,q} = t_{k,q-1} + \Delta t_{k,q} \le d_k + \mu$이고, $p \in A_k$이므로 $t_{k,p-1} = t_{k,p} - \Delta t_{k,p} \ge c_k - \mu$이다(순서 (2)의 (iii), (3)의 (iii)). 따라서 $s_k \le (d_k + \mu) - (c_k - \mu) = d_k - c_k + 2\mu$이다. 어느 경우든 $0 \le s_k$이다.

(i)과 상자 분할 (1)의 (iii), (2)에 의해 왼쪽 합은 $s_1 \cdots s_n$이고, 상자 (2)의 (i)과 (4)의 (i)에 의해 이것은 $\operatorname{vol}(B^{+\mu})$ 이하이다.

**4의 증명.** (i): $\eta = 0$이면 두 점이 $c$, $d$이므로 $B^{+0} = B$이다. 모든 $k$에서 $c_k - \eta \le c_k$이고 $d_k \le d_k + \eta$이므로(순서 (2)의 (i)) 상자 (11)에 의해 $B \subseteq B^{+\eta}$이다. $B^{+\eta}$를 정하는 두 점은 상자 (1)에 의해 $k$에서의 값이 $c_k - \eta$, $d_k + \eta$인 점이므로, $(B^{+\eta})^{+\eta'}$는 $k$에서의 값이 $c_k - \eta - \eta'$, $d_k + \eta + \eta'$인 두 점이 정하는 닫힌 상자, 곧 $B^{+(\eta + \eta')}$이다. $k$번째 변의 길이는 실수의 계산으로 $(d_k + \eta) - (c_k - \eta) = d_k - c_k + 2\eta$이고, 부피는 정의에 의해 그 열의 곱이다.

(ii): $0 < \eta$이면 순서 (2)의 (ii)에 의해 $c_k - \eta < c_k \le d_k < d_k + \eta$이므로 $B^{+\eta}$는 비퇴화이다. $x \in B$이면 모든 $k$에서 $c_k - \eta < c_k \le x_k \le d_k < d_k + \eta$이므로 순서 (1)의 (v)와 상자 (5)에 의해 $x \in \operatorname{Int} B^{+\eta}$이다.

(iii): 첫째 부등식은 (i)의 $B \subseteq B^{+\eta}$와 상자 (11)이다. 둘째 부등식을 위해, 자연수 $N$에 대한 [[mathematical-induction|수학적 귀납법]]으로 다음을 보인다: "길이 $N$인 실수의 열 $s_1, \dots, s_N$이 모든 $k$에서 $0 \le s_k \le D$를 만족하고 $0 \le \eta \le 1$이면
$$
\begin{aligned}
&(s_1 + 2\eta) \cdots (s_N + 2\eta) \\
&\quad \le s_1 \cdots s_N + 2\eta N (D + 2)^{N-1}
\end{aligned}
$$
이다." 이것을 $N = n$, $s_k = d_k - c_k$에 쓰면 (i)에 의해 결론이 나온다($0 \le d_k - c_k \le D$).

$0 \le s_1 \le D$이므로 $0 \le D$이고 $0 < D + 2$이다. $0 \le \eta \le 1$이므로 모든 $k$에서 $0 \le s_k + 2\eta \le D + 2$이다(순서 (2)의 (iii), (4)의 (iii)).

$N = 1$: 곱 (1)에 의해 길이 $1$인 열의 곱은 그 항이고, 거듭제곱의 정의에 의해 $(D + 2)^0 = 1$이므로 양변은 모두 $s_1 + 2\eta$이다.

$N$에서 $N + 1$로: 길이 $N + 1$인 열이 주어졌다고 하고, 처음 $N$개의 항으로 만든 두 곱을 $S = s_1 \cdots s_N$, $S' = (s_1 + 2\eta) \cdots (s_N + 2\eta)$, $s = s_{N+1}$이라 하자. 귀납 가정에 의해 $S' \le S + 2\eta N (D + 2)^{N-1}$이다. 상자 (2)의 (i)과 곱 (4)에 의해 $0 \le S' \le (D + 2)^N$이다. 곱 (1)에 의해 구하는 왼쪽은 $S'(s + 2\eta) = S's + 2\eta S'$이다. $0 \le s$이므로 순서 (4)의 (iii)에 의해
$$
\begin{aligned}
S's &\le Ss + 2\eta N (D + 2)^{N-1} s \\
&\le Ss + 2\eta N (D + 2)^{N}
\end{aligned}
$$
이다. 둘째 부등식은 $s \le D + 2$와 $0 \le 2\eta N (D + 2)^{N-1}$(거듭제곱 (6)의 (i)), 순서 (4)의 (iii), 거듭제곱 (1)이다. 또 $2\eta S' \le 2\eta (D + 2)^N$이다. 두 부등식을 더하면(순서 (2)의 (iii))
$$
\begin{aligned}
&S'(s + 2\eta) \\
&\quad \le Ss + 2\eta (N + 1)(D + 2)^{N} \\
&\quad = s_1 \cdots s_{N+1} \\
&\qquad + 2\eta (N + 1)(D + 2)^{N}
\end{aligned}
$$
이고(곱 (1)), 이것이 $N + 1$에 대한 주장이다.

**5의 증명.** $j \in J$마다 $B_j$를 정하는 두 점을 $c^{(j)}$, $d^{(j)}$라 하자. 상자 (1)에 의해 이 두 점은 $B_j$만으로 정해진다. 실수 $s$와 $k$에 대하여 $\kappa_k(s) = \min\{\max\{s, a_k\}, b_k\}$로 둔다. [[absolute-value]]의 (10)에 의해 $\max\{s, a_k\}$와 $b_k$가 모두 $a_k$ 이상이므로 $a_k \le \kappa_k(s) \le b_k$이다. 또 $a_k \le s \le b_k$이면 $\max\{s, a_k\} = s$이고 $\kappa_k(s) = s$이다(같은 (10)의 값은 둘 중 하나이고, $a_k$가 값이면 $s \le a_k$와 순서 (1)의 (ii)에 의해 $s = a_k$이다. 최소도 같다).

$k$마다
$$
\begin{aligned}
P'_k = P_k &\cup \{\kappa_k(c^{(j)}_k) : j \in J\} \\
&\cup \{\kappa_k(d^{(j)}_k) : j \in J\}
\end{aligned}
$$
로 둔다. 뒤의 두 집합은 유한집합 $J$의 상이므로 [[image-of-finite-set]]의 (1)에 의해 유한집합이고, 합 (5)의 (iv)에 의해 $P'_k$는 유한집합이다. $P'_k \subseteq [a_k, b_k]$이고 $a_k, b_k \in P_k \subseteq P'_k$이므로 $P'_k$는 $[a_k, b_k]$의 분할이고, $k$에서의 값이 $P'_k$인 함수 $\mathbf{P}'$은 $R$의 분할이며 $P_k \subseteq P'_k$이므로 $\mathbf{P}$의 세분이다. $P'_k$의 점을 $t'_{k,0}, \dots, t'_{k,\ell'_k}$, $\mathbf{P}'$의 작은 상자를 $R'_\beta$, 부모 첨수 함수를 $\pi$라 하자.

주장: $\beta \in \Lambda(\mathbf{P}')$이고 $j \in J$이며, $k$에서의 값이 $w_k = \frac{1}{2}(t'_{k,\beta(k)-1} + t'_{k,\beta(k)})$인 점 $w$가 $B_j$에 들면 $R'_\beta \subseteq B_j$이다. $k$를 고정하고 $u = t'_{k,\beta(k)-1}$, $v = t'_{k,\beta(k)}$, $c = c^{(j)}_k$, $d = d^{(j)}_k$라 쓰자. 순서 (8)에 의해 $u < w_k < v$이고, $w \in B_j$이므로 $c \le w_k \le d$이다. $u < c$라 하면 $a_k \le u < c \le w_k < v \le b_k$이므로 $\kappa_k(c) = c$는 $P'_k$의 원소이고 $u < c < v$이다. 구간 분할 (1)에 의해 $c = t'_{k,i}$인 $i$가 있고, 점의 순서에 의해 $\beta(k) - 1 < i < \beta(k)$인데, (Z1)에 의해 이런 정수 $i$는 없다. 따라서 순서 (1)의 (iii)에 의해 $c \le u$이다. 같은 논법으로 $d < v$라 하면 $u < w_k \le d < v$이고 $\kappa_k(d) = d \in P'_k$가 되어 모순이므로 $v \le d$이다. 모든 $k$에서 $c \le u$, $v \le d$이므로 상자 (11)에 의해 $R'_\beta \subseteq B_j$이다.

이제 $G = \{\beta \in \Lambda(\mathbf{P}') : \pi(\beta) \in \Gamma\}$, $j \in J$마다 $G_j = \{\beta \in \Lambda(\mathbf{P}') : R'_\beta \subseteq B_j\}$로 두자. $\beta \in G$이면 $\alpha = \pi(\beta) \in \Gamma$이고, 세분 (4)에 의해 $R'_\beta \subseteq R_\alpha \subseteq \bigcup_{j \in J} B_j$이다. 위 주장의 점 $w$는 순서 (8)에 의해 $R'_\beta$에 들므로 어떤 $j$에서 $w \in B_j$이고, 주장에 의해 $\beta \in G_j$이다. 세분 (5)의 (iii)과 합 (6)(함수 $\pi$를 $G$로 제한한 것, $\alpha \in \Gamma$이면 $\{\beta \in G : \pi(\beta) = \alpha\} = \pi^{-1}(\{\alpha\})$), (1), (2)의 (ii)를 $\mathbf{P}'$과 $B_j$에 쓴 것을 차례로 쓰면
$$
\begin{aligned}
&\sum_{\alpha \in \Gamma} \operatorname{vol}(R_\alpha) \\
&\quad = \sum_{\alpha \in \Gamma} \sum_{\beta \in \pi^{-1}(\{\alpha\})} \operatorname{vol}(R'_\beta) \\
&\quad = \sum_{\beta \in G} \operatorname{vol}(R'_\beta) \\
&\quad \le \sum_{j \in J} \sum_{\beta \in G_j} \operatorname{vol}(R'_\beta) \\
&\quad \le \sum_{j \in J} \operatorname{vol}(B_j)
\end{aligned}
$$
이다. (1)을 쓸 때 상자 분할 (2)에 의해 $\operatorname{vol}(R'_\beta) > 0$이고, 마지막 부등식은 합 (4)의 (ii)로 $j$마다의 부등식을 더한 것이다.

"특히": $C$를 정하는 두 점으로 $R = C$를 두고, $\mathbf{P}$를 상자 분할 (6)의 가장 간단한 분할로 두면 $\Lambda(\mathbf{P})$의 원소는 하나 $\alpha_0$뿐이고 $R_{\alpha_0} = C$이다. $\Gamma = \Lambda(\mathbf{P}) = \{\alpha_0\}$에 위의 결과를 쓰면 합 (1)의 (iii)에 의해 왼쪽은 $\operatorname{vol}(C)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[평면의 상자 하나와 단위 정사각형 아홉 개]
$\mathbb{R}^2$에서 $(0, 0)$과 $(3, 3)$이 정하는 상자 $R$와 그 $3$등분 균등 분할 $\mathbf{P}$를 봅시다. 작은 상자는 변의 길이가 $1$인 정사각형 아홉 개입니다. $B$를 $(\tfrac{1}{2}, 0)$과 $(2, 1)$이 정하는 닫힌 상자라 하면 $\operatorname{vol}(B) = \tfrac{3}{2} \cdot 1 = \tfrac{3}{2}$입니다.

(2)의 $A'_1$은 $[i - 1, i] \subseteq [\tfrac{1}{2}, 2]$인 $i$, 곧 $\{2\}$이고, $A'_2$는 $[j - 1, j] \subseteq [0, 1]$인 $j$, 곧 $\{1\}$입니다. $B$에 드는 작은 상자는 하나뿐이고 부피의 합은 $1 \le \tfrac{3}{2}$입니다.

(3)의 $A_1$은 $[i - 1, i]$가 $[\tfrac{1}{2}, 2]$와 만나는 $i$, 곧 $\{1, 2, 3\}$이고($[2, 3]$은 점 $2$에서 만납니다), $A_2$는 $\{1, 2\}$입니다($[1, 2]$는 점 $1$에서 만납니다). $B$와 만나는 작은 상자는 여섯 개이고 부피의 합은 $6$입니다. $\mu = 1$로 두면 $B^{+1}$은 $(-\tfrac{1}{2}, -1)$과 $(3, 2)$가 정하는 상자이고 $\operatorname{vol}(B^{+1}) = \tfrac{7}{2} \cdot 3 = \tfrac{21}{2}$이므로 $6 \le \tfrac{21}{2}$입니다. $D = \tfrac{3}{2}$, $\eta = 1$로 (4)의 (iii)의 오른쪽을 계산하면 $\tfrac{3}{2} + 2 \cdot 1 \cdot 2 \cdot \tfrac{7}{2} = \tfrac{31}{2}$이고, 실제로 $\tfrac{21}{2} \le \tfrac{31}{2}$입니다.
:::

:::counterexample[끝점이 분할점이 아닌 상자 하나]
바로 위의 예에서 $B$의 첫째 좌표의 왼쪽 끝 $\tfrac{1}{2}$는 분할점이 아닙니다. 그래서 (2)의 (ii)의 부등식이 엄격하게 $1 < \tfrac{3}{2}$이고, $B$의 점 $(\tfrac{3}{4}, \tfrac{1}{2})$는 $B$에 드는 유일한 작은 상자($(1, 0)$과 $(2, 1)$이 정하는 상자)에 들지 않습니다. (2)의 (iii)의 "끝점이 모두 분할점"이라는 가정을 빼면 등호도, 덮는다는 것도 깨질 수 있습니다. 같은 $B$를 $\mathbf{P}$에 점 $\tfrac{1}{2}$을 더한 분할(첫째 좌표의 점 $0, \tfrac{1}{2}, 1, 2, 3$)에서 보면, $B$에 드는 작은 상자는 $[\tfrac{1}{2}, 1] \times [0, 1]$과 $[1, 2] \times [0, 1]$에 해당하는 두 개이고 부피의 합은 $\tfrac{1}{2} + 1 = \tfrac{3}{2} = \operatorname{vol}(B)$입니다.
:::

## 확인 질문

:::check[$(0, 0)$과 $(1, 1)$이 정하는 정사각형을 닫힌 상자 세 개로 덮었는데 세 부피의 합이 $0.9$일 수 있는가?]
그럴 수 없습니다. 정사각형은 비퇴화이고 부피가 $1$이므로, (5)의 둘째 문장에 의해 닫힌 상자 유한 개로 덮으면 부피의 합은 $1$ 이상입니다. 덮는 상자가 퇴화여도, 서로 겹쳐도 마찬가지입니다.
:::

:::check[$(0, 0)$과 $(1, 0)$이 정하는 퇴화 상자 $B$를 $\eta = 0.1$만큼 넓힌 상자의 부피는 얼마이고, (4)의 (iii)의 어림과 비교하면 어떤가?]
$B^{+0.1}$은 $(-0.1, -0.1)$과 $(1.1, 0.1)$이 정하는 상자이고, 변의 길이는 $1.2$와 $0.2$이므로 부피는 $0.24$입니다. $B$는 퇴화이므로 $\operatorname{vol}(B) = 0$이고, 모든 변의 길이가 $1$ 이하이므로 $D = 1$로 두면 어림의 오른쪽은 $0 + 2 \cdot 0.1 \cdot 2 \cdot 3^{1} = 1.2$입니다. $0 \le 0.24 \le 1.2$이고, (4)의 (ii)에 의해 넓힌 상자는 비퇴화입니다.
:::
