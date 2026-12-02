---
title: 상자의 분할의 세분
title_en: Refinement of a Partition of a Box
aliases: [상자의 세분, 상자의 공통 세분, 부모 첨수, refinement of a partition of a box, common refinement of box partitions]
kind: definition
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "ℝⁿ 의 비퇴화 닫힌 상자의 분할 𝐏′ 이 𝐏 의 세분이라는 것을 모든 변에서 구간의 분할이 세분이라는 것으로 정의하고, 세분 관계와 공통 세분, 구간의 분할에서 옛 점이 새 분할의 몇 번째 점인지, 세분의 작은 상자마다 그것을 품는 원래의 작은 상자가 하나뿐이라는 것(부모 첨수), 부모가 같은 작은 상자들이 원래의 작은 상자를 덮고 부피의 합이 그 부피라는 것, 균등 분할의 세분을 함께 진술한다."
requires: [set, subset, set-operations, function, image-and-preimage, real-number-arithmetic, real-order-axioms, order-properties-of-reals, prime-number, well-ordering-principle, finite-set, subset-of-finite-set, maximum-of-finite-set, interval, real-function-space, finite-sum-of-reals, telescoping-sum, sum-over-a-finite-set, partition-of-an-interval, refinement-of-a-partition, uniform-partition, closed-box-in-rn, partition-of-a-box]
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.1.2 소절, Definition 10.1.4 와 그 뒤 문단, Proposition 10.1.5 의 증명 (p.93–94), Proposition 10.1.6 의 증명 (p.94)"
    checked: original
    note: "출처 Definition 10.1.4(p.93)는 직사각형의 분할 P̃ = (P̃_1, …, P̃_n) 이 P 의 refinement 인 것을 모든 k 에서 집합으로 P_k ⊂ P̃_k 인 것으로 정의한다. 이 항목의 정의와 같다. 그 뒤 문단은 'subrectangles of P are unions of subrectangles of P̃' 라고 적고 'Simply put' 으로 설명한다. 출처 Proposition 10.1.5 의 증명(p.93)은 R̃_j ⊂ R_k 인 j 전체의 집합 I_k 를 두고 'Then' 다음에 R_k = ⋃_{j∈I_k} R̃_j, V(R_k) = Σ_{j∈I_k} V(R̃_j) 를 적으며, 마지막 등식(p.94)에서 Σ_k Σ_{j∈I_k} 를 세분의 모든 작은 직사각형 위의 합 Σ_j 로 바꾼다. 그 등식에는 세분의 작은 직사각형이 정확히 하나의 I_k 에 든다는 것이 필요하다. 이 항목의 (4)가 그 '정확히 하나'를, (5)의 (i)(ii)(iii)이 I_k 의 꼴과 두 등식을 증명한다(출처의 I_k 가 이 항목의 π⁻¹({α}) 이다). 예시 '가로로 한 번, 세로로 한 번 더 자른 세분'에서 한 작은 상자가 네 조각으로 잘리는 것은 출처 p.93 의 예 I_4 = {6, 7, 8, 9}(그림 10.1 의 R_4 가 그림 10.2 의 네 작은 직사각형으로 잘린다)와 같은 발상이다. 출처 Proposition 10.1.6 의 증명(p.94)은 두 분할 P, Q 에서 P̃_k = P_k ∪ Q_k 로 둔 P̃ 가 둘의 세분이라고 적는다. 이 항목의 (2)와 같다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, 분할의 정의 뒤 문단, trench_real_analysis.tex:31333–31338"
    checked: original
    note: "Trench 는 P = P_1 × ⋯ × P_n 과 P′ = P′_1 × ⋯ × P′_n 이 같은 직사각형의 분할일 때 모든 i 에서 P′_i 가 P_i 의 세분(3.1절의 뜻)이면 P′ 을 P 의 refinement 라 한다. 이 항목의 정의와 같다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(경계 문장, 출처가 독자에게 남긴 단계의 증명). 자기 검토에서 경계 경우에서 거짓이던 설명 문장 4건과 메모 4곳을 고쳤다."
added: 2026-12-02
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$, 닫힌 상자와 그 부피는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, 상자의 분할, 그 점 $t_{k,i}$와 $\ell_k$, 길이 $\Delta t_{k,i}$, 첨수 열의 집합 $\Lambda$, 작은 상자 $R_\alpha$, 균등 분할은 [[partition-of-a-box|상자의 분할]]의 것이다. $[a, b]$의 분할과 그 점, 세분은 [[partition-of-an-interval]]과 [[refinement-of-a-partition]]의 것이다. 역상 $\pi^{-1}(\{\alpha\})$는 [[image-and-preimage]]의 것이고, 유한 합 $\sum_{i=m}^{n}$과 유한집합 위의 합은 [[finite-sum-of-reals|실수의 유한 합]]과 [[sum-over-a-finite-set]]의 것이다. 아래에서 $R$는 $a$와 $b$가 정하는 비퇴화 닫힌 상자이다.

**세분.** $\mathbf{P}$, $\mathbf{P}'$이 $R$의 분할일 때, $\mathbf{P}'$이 $\mathbf{P}$의 **세분**(refinement)인 것은 정확히 모든 $k$에서 $P'_k$가 $P_k$의 세분일 때, 곧 모든 $k$에서 $P_k \subseteq P'_k$일 때이다. $\mathbf{P} = \mathbf{P}'$인 경우도 포함한다. $R$의 두 분할의 세분이 되는 $R$의 분할을 두 분할의 **공통 세분**(common refinement)이라 한다.

$\mathbf{P}'$이 $\mathbf{P}$의 세분일 때 $P_k$의 점을 $t_{k,0}, \dots, t_{k,\ell_k}$, $P'_k$의 점을 $t'_{k,0}, \dots, t'_{k,\ell'_k}$라 쓰고, $\mathbf{P}'$의 $\beta$번째 작은 상자를 $R'_\beta$로 쓴다.

다음이 성립한다.

1. (세분 관계) $R$의 분할 $\mathbf{P}$, $\mathbf{P}'$, $\mathbf{P}''$에 대하여, $\mathbf{P}$는 $\mathbf{P}$의 세분이다. $\mathbf{P}'$이 $\mathbf{P}$의 세분이고 $\mathbf{P}$가 $\mathbf{P}'$의 세분이면 $\mathbf{P} = \mathbf{P}'$이다. $\mathbf{P}'$이 $\mathbf{P}$의 세분이고 $\mathbf{P}''$이 $\mathbf{P}'$의 세분이면 $\mathbf{P}''$은 $\mathbf{P}$의 세분이다.
2. (공통 세분) $\mathbf{P}$, $\mathbf{Q}$가 $R$의 분할이면, $k$에서의 값이 $P_k \cup Q_k$인 함수는 $R$의 분할이고 $\mathbf{P}$와 $\mathbf{Q}$의 공통 세분이다. $\mathbf{P}$와 $\mathbf{Q}$의 모든 공통 세분 $\mathbf{S}$에서 모든 $k$에 대하여 $P_k \cup Q_k \subseteq S_k$이다.
3. (구간의 분할에서 옛 점의 자리) $c < d$인 실수 $c$, $d$에 대하여 $P$, $P'$이 $[c, d]$의 분할이고 $P \subseteq P'$이며, $P$의 점이 $x_0, \dots, x_\ell$, $P'$의 점이 $y_0, \dots, y_{\ell'}$이라 하자.
   - (i) $0 \le i \le \ell$인 정수 $i$마다 $y_{\sigma(i)} = x_i$인 정수 $\sigma(i)$($0 \le \sigma(i) \le \ell'$)가 정확히 하나 있다. $\sigma(0) = 0$, $\sigma(\ell) = \ell'$이고, $0 \le i < i' \le \ell$이면 $\sigma(i) < \sigma(i')$이다.
   - (ii) $1 \le j \le \ell'$, $1 \le i \le \ell$인 정수 $j$, $i$에 대하여, "$x_{i-1} \le y_{j-1}$이고 $y_j \le x_i$"인 것은 정확히 $\sigma(i - 1) < j \le \sigma(i)$일 때이다.
   - (iii) $1 \le j \le \ell'$인 정수 $j$마다 (ii)의 조건을 만족하는 정수 $i$($1 \le i \le \ell$)가 정확히 하나 있다.
   - (iv) $1 \le i \le \ell$이면 $\sum_{j=\sigma(i-1)+1}^{\sigma(i)} (y_j - y_{j-1}) = x_i - x_{i-1}$이다.
4. (부모 첨수) $\mathbf{P}'$이 $\mathbf{P}$의 세분이라 하고, $k$마다 (3)의 $\sigma$를 $P_k \subseteq P'_k$에 쓴 것을 $\sigma_k$라 하자. $\beta \in \Lambda(\mathbf{P}')$이면 $k$에서의 값이 "(3)의 (iii)에서 $j = \beta(k)$에 대한 $i$"인 함수 $\pi(\beta)$는 $\Lambda(\mathbf{P})$의 원소이다. 이것을 $\beta$의 **부모 첨수**라 하고, 함수 $\pi : \Lambda(\mathbf{P}') \to \Lambda(\mathbf{P})$를 **부모 첨수 함수**라 한다. $\alpha \in \Lambda(\mathbf{P})$이면, $R'_\beta \subseteq R_\alpha$인 것은 정확히 $\alpha = \pi(\beta)$일 때이다. 따라서 $\mathbf{P}'$의 작은 상자마다 그것을 포함하는 $\mathbf{P}$의 작은 상자가 정확히 하나 있다.
5. (부모가 같은 작은 상자들) (4)와 같이 두고 $\alpha \in \Lambda(\mathbf{P})$라 하자. $k$마다
   $$
   \begin{aligned}
   J_k = \{&j \in \mathbb{Z} : \sigma_k(\alpha(k) - 1) < j \\
   &\le \sigma_k(\alpha(k))\}
   \end{aligned}
   $$
   로 두면 다음이 성립한다.
   - (i) $\pi^{-1}(\{\alpha\}) = \Lambda(J_1, \dots, J_n)$이다.
   - (ii) $R_\alpha$의 모든 점은 $\pi(\beta) = \alpha$인 어떤 $\beta$의 $R'_\beta$에 들고, $\pi(\beta) = \alpha$이면 $R'_\beta \subseteq R_\alpha$이다.
   - (iii)
     $$
     \sum_{\beta \in \pi^{-1}(\{\alpha\})} \operatorname{vol}(R'_\beta) = \operatorname{vol}(R_\alpha)
     $$
     이다.
   - (iv) $g$가 $\Lambda(\mathbf{P}')$ 위의 실숫값 함수이면 $\sum_{\beta \in \Lambda(\mathbf{P}')} g(\beta) = \sum_{\alpha \in \Lambda(\mathbf{P})} \sum_{\beta \in \pi^{-1}(\{\alpha\})} g(\beta)$이다.
6. (균등 분할의 세분) $m$, $q$가 자연수이면 $R$의 $qm$등분 균등 분할은 $R$의 $m$등분 균등 분할의 세분이다.
:::

:::english
$n$ is a natural number. $\mathbb{R}^n$, closed boxes and their volume are as in the entry on closed boxes in $\mathbb{R}^n$, and partitions of a box, their points $t_{k,i}$ and $\ell_k$, lengths $\Delta t_{k,i}$, sets of index sequences $\Lambda$, subboxes $R_\alpha$ and uniform partitions are as in the entry on partitions of a box. Partitions of $[a, b]$, their points and refinements are as in the corresponding entries. The preimage $\pi^{-1}(\{\alpha\})$, finite sums $\sum_{i=m}^{n}$ and sums over finite sets are as in the corresponding entries. Below, $R$ is the nondegenerate closed box determined by $a$ and $b$.

**Refinement.** For partitions $\mathbf{P}$, $\mathbf{P}'$ of $R$, $\mathbf{P}'$ is a **refinement** of $\mathbf{P}$ exactly when $P'_k$ is a refinement of $P_k$ for every $k$, that is, $P_k \subseteq P'_k$ for every $k$. The case $\mathbf{P} = \mathbf{P}'$ is included. A partition of $R$ that is a refinement of each of two partitions of $R$ is called a **common refinement** of the two.

When $\mathbf{P}'$ is a refinement of $\mathbf{P}$, we write the points of $P_k$ as $t_{k,0}, \dots, t_{k,\ell_k}$ and those of $P'_k$ as $t'_{k,0}, \dots, t'_{k,\ell'_k}$, and the $\beta$th subbox of $\mathbf{P}'$ as $R'_\beta$.

The following hold.

1. (The refinement relation) For partitions $\mathbf{P}$, $\mathbf{P}'$, $\mathbf{P}''$ of $R$: $\mathbf{P}$ is a refinement of $\mathbf{P}$. If $\mathbf{P}'$ is a refinement of $\mathbf{P}$ and $\mathbf{P}$ is a refinement of $\mathbf{P}'$, then $\mathbf{P} = \mathbf{P}'$. If $\mathbf{P}'$ is a refinement of $\mathbf{P}$ and $\mathbf{P}''$ is a refinement of $\mathbf{P}'$, then $\mathbf{P}''$ is a refinement of $\mathbf{P}$.
2. (Common refinement) If $\mathbf{P}$, $\mathbf{Q}$ are partitions of $R$, the function whose value at $k$ is $P_k \cup Q_k$ is a partition of $R$ and a common refinement of $\mathbf{P}$ and $\mathbf{Q}$. For every common refinement $\mathbf{S}$ of $\mathbf{P}$ and $\mathbf{Q}$, $P_k \cup Q_k \subseteq S_k$ for all $k$.
3. (Positions of old points in a partition of an interval) For real numbers $c < d$, let $P$, $P'$ be partitions of $[c, d]$ with $P \subseteq P'$, the points of $P$ being $x_0, \dots, x_\ell$ and those of $P'$ being $y_0, \dots, y_{\ell'}$.
   - (i) For each integer $0 \le i \le \ell$ there is exactly one integer $\sigma(i)$ ($0 \le \sigma(i) \le \ell'$) with $y_{\sigma(i)} = x_i$. $\sigma(0) = 0$, $\sigma(\ell) = \ell'$, and $\sigma(i) < \sigma(i')$ whenever $0 \le i < i' \le \ell$.
   - (ii) For integers $1 \le j \le \ell'$ and $1 \le i \le \ell$, "$x_{i-1} \le y_{j-1}$ and $y_j \le x_i$" holds exactly when $\sigma(i - 1) < j \le \sigma(i)$.
   - (iii) For each integer $1 \le j \le \ell'$ there is exactly one integer $i$ ($1 \le i \le \ell$) satisfying the condition of (ii).
   - (iv) If $1 \le i \le \ell$, then $\sum_{j=\sigma(i-1)+1}^{\sigma(i)} (y_j - y_{j-1}) = x_i - x_{i-1}$.
4. (Parent index) Let $\mathbf{P}'$ be a refinement of $\mathbf{P}$, and for each $k$ let $\sigma_k$ be the $\sigma$ of (3) for $P_k \subseteq P'_k$. If $\beta \in \Lambda(\mathbf{P}')$, the function $\pi(\beta)$ whose value at $k$ is "the $i$ of (3)(iii) for $j = \beta(k)$" belongs to $\Lambda(\mathbf{P})$. It is called the **parent index** of $\beta$, and the function $\pi : \Lambda(\mathbf{P}') \to \Lambda(\mathbf{P})$ the **parent index function**. For $\alpha \in \Lambda(\mathbf{P})$, $R'_\beta \subseteq R_\alpha$ holds exactly when $\alpha = \pi(\beta)$. Hence each subbox of $\mathbf{P}'$ is contained in exactly one subbox of $\mathbf{P}$.
5. (Subboxes with the same parent) With (4), let $\alpha \in \Lambda(\mathbf{P})$, and for each $k$ put
   $$
   \begin{aligned}
   J_k = \{&j \in \mathbb{Z} : \sigma_k(\alpha(k) - 1) < j \\
   &\le \sigma_k(\alpha(k))\}.
   \end{aligned}
   $$
   Then:
   - (i) $\pi^{-1}(\{\alpha\}) = \Lambda(J_1, \dots, J_n)$.
   - (ii) Every point of $R_\alpha$ lies in $R'_\beta$ for some $\beta$ with $\pi(\beta) = \alpha$, and $R'_\beta \subseteq R_\alpha$ whenever $\pi(\beta) = \alpha$.
   - (iii)
     $$
     \sum_{\beta \in \pi^{-1}(\{\alpha\})} \operatorname{vol}(R'_\beta) = \operatorname{vol}(R_\alpha).
     $$
   - (iv) If $g$ is a real-valued function on $\Lambda(\mathbf{P}')$, then $\sum_{\beta \in \Lambda(\mathbf{P}')} g(\beta) = \sum_{\alpha \in \Lambda(\mathbf{P})} \sum_{\beta \in \pi^{-1}(\{\alpha\})} g(\beta)$.
6. (Refinements of uniform partitions) If $m$, $q$ are natural numbers, the $qm$-part uniform partition of $R$ is a refinement of the $m$-part uniform partition of $R$.
:::

## 직관

세분은 칼집을 더 넣는 것입니다. 축마다 칼집 자리를 더하면 원래의 작은 상자가 더 작은 상자들로 잘립니다. 비유와 정의가 맞는 곳은 "원래의 칼집은 지우지 않는다"는 점, 곧 $P_k \subseteq P'_k$입니다. 칼집을 하나라도 지우면 새 작은 상자가 원래의 두 작은 상자에 걸칠 수 있습니다(아래 반례).

(4)의 부모 첨수는 새 작은 상자가 원래의 어느 작은 상자에서 잘려 나왔는지를 적은 것입니다. 축마다 새 작은 구간 $[y_{j-1}, y_j]$가 원래의 어느 작은 구간 안에 있는지를 찾으면 되고, (3)이 그 번호를 정합니다. 옛 점 $x_i$가 새 분할의 $\sigma(i)$번째 점이므로, 원래의 $i$번째 작은 구간은 새 분할의 $\sigma(i - 1) + 1$번째부터 $\sigma(i)$번째까지의 작은 구간으로 잘립니다.

(5)는 한 작은 상자에서 잘려 나온 조각들이 그 작은 상자를 빈틈없이 덮고 부피를 나누어 갖는다는 말입니다. 조각들의 첨수 열은 축마다의 조각 번호의 집합 $J_k$로 만든 첨수 열 전체이므로, 부피의 합은 축마다 길이의 합을 곱한 것이 됩니다.

## 증명

:::idea
모든 것을 축마다 구간의 분할의 사실로 줄인다. (3)은 두 분할의 점이 크기순으로 놓인다는 것에서, (4)는 닫힌 상자의 포함이 좌표마다의 부등식이라는 것에서, (5)는 첨수 열의 집합 위의 곱의 합과 망원 합에서 나온다.
:::

:::hint
(3)의 (iii): $\{i : j \le \sigma(i)\}$의 최솟값을 잡는다. $\sigma$가 증가하므로 그 앞의 $i$에서는 $\sigma(i) < j$이다.
:::

:::hint
(5)의 (ii): $x \in R_\alpha$이면 축마다 $J_k$ 안에서 $x_k \le t'_{k,j}$인 가장 작은 $j$를 잡는다.
:::

:::proof
"상자 ($n$)", "상자 분할 ($n$)", "분할 ($n$)", "세분 ($n$)", "균등 ($n$)", "합 ($n$)"은 각각 [[closed-box-in-rn]], [[partition-of-a-box]], [[partition-of-an-interval]], [[refinement-of-a-partition]], [[uniform-partition]], [[sum-over-a-finite-set]]의 번호이고, "순서 ($n$)"은 [[order-properties-of-reals]]의 번호이다. 정수의 순서는 [[prime-number]]의 (Z1)(정수 $p < q$이면 $p + 1 \le q$)과 [[well-ordering-principle]]의 (Z5)로 다루고, 순서 (10)에 의해 실수의 부등식으로 읽는다. 분할 (1)에 의해 분할의 점은 크기순이다: $0 \le p, q \le \ell'$이면 $y_p < y_q$인 것은 정확히 $p < q$일 때이고, $y_p \le y_q$인 것은 정확히 $p \le q$일 때이며, $y_p = y_q$인 것은 정확히 $p = q$일 때이다. 이것을 "크기순"이라 부른다.

**1의 증명.** 세분 (6)을 $k$마다 $[a_k, b_k]$의 분할 $P_k$, $P'_k$, $P''_k$에 쓴다. 둘째 문장에서는 모든 $k$에서 $P_k = P'_k$이므로 두 함수가 같다.

**2의 증명.** 세분 (2)에 의해 $k$마다 $P_k \cup Q_k$는 $[a_k, b_k]$의 분할이고 $P_k$와 $Q_k$의 공통 세분이므로, 그 함수는 $R$의 분할이고 정의에 의해 $\mathbf{P}$와 $\mathbf{Q}$의 세분이다. $\mathbf{S}$가 공통 세분이면 $k$마다 $S_k$는 $P_k$와 $Q_k$의 공통 세분이므로 세분 (2)의 마지막 문장에 의해 $P_k \cup Q_k \subseteq S_k$이다.

**3의 증명.** (i): 분할 (1)에 의해 $x_i \in P \subseteq P' = \{y_j : 0 \le j \le \ell'\}$이므로 $y_j = x_i$인 $j$가 있고, 크기순에 의해 그런 $j$는 하나뿐이다. 분할 (1)에 의해 $x_0 = c = y_0$, $x_\ell = d = y_{\ell'}$이므로 $\sigma(0) = 0$, $\sigma(\ell) = \ell'$이다. $i < i'$이면 분할 (1)에 의해 $y_{\sigma(i)} = x_i < x_{i'} = y_{\sigma(i')}$이고, 크기순에 의해 $\sigma(i) < \sigma(i')$이다.

(ii): $\sigma(i - 1) < j \le \sigma(i)$라 하자. (Z1)에 의해 $\sigma(i - 1) \le j - 1$이므로 크기순에 의해 $x_{i-1} = y_{\sigma(i-1)} \le y_{j-1}$이고, $j \le \sigma(i)$에서 $y_j \le y_{\sigma(i)} = x_i$이다. 거꾸로 $x_{i-1} \le y_{j-1}$이고 $y_j \le x_i$라 하자. $y_{\sigma(i-1)} \le y_{j-1}$이므로 크기순에 의해 $\sigma(i - 1) \le j - 1 < j$이고, $y_j \le y_{\sigma(i)}$이므로 $j \le \sigma(i)$이다.

(iii): 존재: $E = \{i \in \{1, \dots, \ell\} : j \le \sigma(i)\}$로 두면 $\sigma(\ell) = \ell' \ge j$이므로 $\ell \in E$이다. $E$는 유한집합 $\{1, \dots, \ell\}$의 공집합이 아닌 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]과 [[maximum-of-finite-set]]의 (1)에 의해 최솟값 $i_0$를 갖는다. $j \le \sigma(i_0)$이다. (Z5)와 (Z1)에 의해 $i_0 = 1$이거나 $2 \le i_0$이다. $i_0 = 1$이면 $\sigma(0) = 0 < 1 \le j$이다. $2 \le i_0$이면 $i_0 - 1 \in \{1, \dots, \ell\}$이고 $i_0 - 1 < i_0$이므로 $i_0 - 1 \notin E$, 곧 (Z5)에 의해 $\sigma(i_0 - 1) < j$이다. 어느 경우든 $\sigma(i_0 - 1) < j \le \sigma(i_0)$이므로 (ii)에 의해 $i_0$가 조건을 만족한다. 하나뿐: $i < i''$인 두 정수가 모두 조건을 만족한다고 하자. (Z1)에 의해 $i \le i'' - 1$이고, (i)에 의해 $\sigma(i) \le \sigma(i'' - 1)$이다(같거나 작다). 그러면 $j \le \sigma(i) \le \sigma(i'' - 1) < j$이므로 순서 (1)의 (v)와 (i)에 의해 모순이다.

(iv): (i)에 의해 $0 \le \sigma(i - 1) < \sigma(i) \le \ell'$이다. [[telescoping-sum|망원 합]]의 (1)을 $0$부터 번호가 붙은 실수 $y_0, \dots, y_{\ell'}$과 $\sigma(i - 1) \le \sigma(i)$에 쓰면 왼쪽은 $y_{\sigma(i)} - y_{\sigma(i-1)} = x_i - x_{i-1}$이다.

**4의 증명.** $\beta(k) \in \{1, \dots, \ell'_k\}$이므로 (3)의 (iii)이 $1 \le i \le \ell_k$인 $i$를 하나 정하고, 그 값을 $k$에서 갖는 함수 $\pi(\beta)$는 $\Lambda(\mathbf{P})$의 원소이다. $R'_\beta$는 $k$에서의 값이 $t'_{k,\beta(k)-1}$, $t'_{k,\beta(k)}$인 두 점이 정하는 닫힌 상자이고, $R_\alpha$는 $t_{k,\alpha(k)-1}$, $t_{k,\alpha(k)}$인 두 점이 정하는 닫힌 상자이다. 상자 (11)에 의해 $R'_\beta \subseteq R_\alpha$인 것은 정확히 모든 $k$에서 $t_{k,\alpha(k)-1} \le t'_{k,\beta(k)-1}$이고 $t'_{k,\beta(k)} \le t_{k,\alpha(k)}$일 때이다. 이것은 $k$마다 (3)의 (ii)의 조건($i = \alpha(k)$, $j = \beta(k)$)이고, (3)의 (iii)의 "하나뿐"에 의해 정확히 $\alpha(k) = \pi(\beta)(k)$일 때이다. 따라서 $R'_\beta \subseteq R_\alpha$인 것은 정확히 $\alpha = \pi(\beta)$일 때이다. 마지막 문장은 $\alpha = \pi(\beta)$가 조건을 만족하는 유일한 첨수 열이라는 것이다.

**5의 증명.** (i): $j \in J_k$이면 $0 \le \sigma_k(\alpha(k) - 1) < j$이므로 (Z1)에 의해 $1 \le j$이고, $j \le \sigma_k(\alpha(k)) \le \ell'_k$이다. 따라서 $J_k \subseteq \{1, \dots, \ell'_k\}$이고 $\Lambda(J_1, \dots, J_n) \subseteq \Lambda(\mathbf{P}')$이다. $\beta \in \Lambda(\mathbf{P}')$에 대하여 $\pi(\beta) = \alpha$인 것은 정확히 모든 $k$에서 $\pi(\beta)(k) = \alpha(k)$일 때이고, (3)의 (iii)의 "하나뿐"과 (3)의 (ii)에 의해 이것은 정확히 모든 $k$에서 $\sigma_k(\alpha(k) - 1) < \beta(k) \le \sigma_k(\alpha(k))$, 곧 $\beta(k) \in J_k$일 때이다. 따라서 $\pi^{-1}(\{\alpha\}) = \Lambda(J_1, \dots, J_n)$이다.

(ii): 뒤 문장은 (4)이다. $x \in R_\alpha$라 하고 $k$를 고정하자. (3)의 (i)에 의해 $\sigma_k(\alpha(k) - 1) < \sigma_k(\alpha(k))$이므로 $\sigma_k(\alpha(k)) \in J_k$이고, $t'_{k,\sigma_k(\alpha(k))} = t_{k,\alpha(k)} \ge x_k$이다. 그래서 $E_k = \{j \in J_k : x_k \le t'_{k,j}\}$는 유한집합 $\{1, \dots, \ell'_k\}$의 공집합이 아닌 부분집합이고 최솟값 $\beta(k)$를 갖는다([[subset-of-finite-set]], [[maximum-of-finite-set]]의 (1)). 이 값을 $k$에서 갖는 함수 $\beta$는 $\Lambda(J_1, \dots, J_n)$의 원소이므로 (i)에 의해 $\pi(\beta) = \alpha$이다. $\beta(k) \in E_k$이므로 $x_k \le t'_{k,\beta(k)}$이다. $s = \sigma_k(\alpha(k) - 1)$이라 하면 (Z5)와 (Z1)에 의해 $\beta(k) = s + 1$이거나 $s + 1 < \beta(k)$이다. $\beta(k) = s + 1$이면 $t'_{k,\beta(k)-1} = t'_{k,s} = t_{k,\alpha(k)-1} \le x_k$이다. $s + 1 < \beta(k)$이면 $s < \beta(k) - 1$이므로 $\beta(k) - 1 \in J_k$이고, $\beta(k) - 1 < \beta(k)$이므로 최솟값의 정의에 의해 $\beta(k) - 1 \notin E_k$, 곧 $t'_{k,\beta(k)-1} < x_k$이다(순서 (1)의 (iii)). 어느 경우든 $t'_{k,\beta(k)-1} \le x_k \le t'_{k,\beta(k)}$이고, 모든 $k$에서 이러하므로 $x \in R'_\beta$이다.

(iii): 상자 분할 (2)에 의해 $\operatorname{vol}(R'_\beta) = \Delta t'_{1,\beta(1)} \cdots \Delta t'_{n,\beta(n)}$이다. (i)과 상자 분할 (1)의 (iii)을 $A_k = J_k$, $c_{k,j} = \Delta t'_{k,j}$에 쓰면
$$
\begin{aligned}
&\sum_{\beta \in \pi^{-1}(\{\alpha\})} \operatorname{vol}(R'_\beta) \\
&\quad = \Bigl( \sum_{j \in J_1} \Delta t'_{1,j} \Bigr) \cdots \Bigl( \sum_{j \in J_n} \Delta t'_{n,j} \Bigr)
\end{aligned}
$$
이다. $m_k = \sigma_k(\alpha(k) - 1) + 1$, $M_k = \sigma_k(\alpha(k))$로 두면 $1 \le m_k$이고 $m_k - 1 \le M_k$이며 $J_k = \{j \in \mathbb{Z} : m_k \le j \le M_k\}$이므로((Z1)), 합 (2)의 (i)과 (3)의 (iv)에 의해 $\sum_{j \in J_k} \Delta t'_{k,j} = \sum_{j=m_k}^{M_k} \Delta t'_{k,j} = \Delta t_{k,\alpha(k)}$이다. 상자 분할 (2)에 의해 그 곱은 $\operatorname{vol}(R_\alpha)$이다.

(iv): 합 (6)을 $A = \Lambda(\mathbf{P}')$, $J = \Lambda(\mathbf{P})$, $p = \pi$에 쓴 것이다. 그 항목의 $A_j$가 여기서 $\pi^{-1}(\{\alpha\})$이고, 두 유한집합은 상자 분할 (1)의 (iv)의 것이다.

**6의 증명.** 균등 (3)에 의해 $k$마다 $[a_k, b_k]$의 $P_{qm}$은 $P_m$의 세분이다. $\blacksquare$
:::

## 예시와 반례

:::example[가로로 한 번, 세로로 한 번 더 자른 세분]
$\mathbb{R}^2$에서 $(0, 0)$과 $(3, 2)$가 정하는 닫힌 상자 $R$와 그 분할 $\mathbf{P} = (\{0, 1, 3\}, \{0, 2\})$, $\mathbf{P}' = (\{0, 1, 2, 3\}, \{0, 1, 2\})$를 봅시다. 모든 축에서 $P_k \subseteq P'_k$이므로 $\mathbf{P}'$은 $\mathbf{P}$의 세분입니다. 첫째 축에서 옛 점 $0, 1, 3$은 새 분할의 $0, 1, 3$번째 점이므로 $\sigma_1(0) = 0$, $\sigma_1(1) = 1$, $\sigma_1(2) = 3$이고, 둘째 축에서 $\sigma_2(0) = 0$, $\sigma_2(1) = 2$입니다.

$\mathbf{P}$의 $\alpha$번째 작은 상자에서 $\alpha(1) = 2$, $\alpha(2) = 1$이면 $R_\alpha$는 $(1, 0)$과 $(3, 2)$가 정하는 상자이고 부피는 $4$입니다. (5)의 $J_1 = \{2, 3\}$, $J_2 = \{1, 2\}$이므로 부모가 $\alpha$인 $\beta$는 넷이고, 그 작은 상자는 모두 변의 길이가 $1$, $1$이어서 부피의 합이 $4$입니다. $\beta(1) = 3$, $\beta(2) = 1$인 작은 상자, 곧 $(2, 0)$과 $(3, 1)$이 정하는 상자의 부모 첨수는 $\sigma_1(1) = 1 < 3 \le \sigma_1(2) = 3$과 $\sigma_2(0) = 0 < 1 \le \sigma_2(1) = 2$에서 $\alpha$입니다.
:::

:::counterexample[칼집을 지운 두 분할]
같은 $R$에서 $\mathbf{Q} = (\{0, 2, 3\}, \{0, 1, 2\})$를 봅시다. $1 \in P_1$이지만 $1 \notin Q_1$이므로 $\mathbf{Q}$는 $\mathbf{P}$의 세분이 아닙니다. 이때 $\mathbf{Q}$의 작은 상자 가운데 $(0, 0)$과 $(2, 1)$이 정하는 것은 $\mathbf{P}$의 어느 작은 상자에도 포함되지 않습니다. $\mathbf{P}$의 작은 상자의 첫째 변은 $0$과 $1$ 사이이거나 $1$과 $3$ 사이인데, 이 상자의 첫째 변은 $0$에서 $2$까지여서 어느 쪽에도 들지 않기 때문입니다(상자 (11)). (2)의 공통 세분 $(\{0, 1, 2, 3\}, \{0, 1, 2\})$에서는 이 상자가 두 작은 상자로 갈립니다.
:::

## 확인 질문

:::check[$\mathbf{P}'$이 $\mathbf{P}$의 세분이면 $\mathbf{P}'$의 작은 상자의 개수는 $\mathbf{P}$의 것 이상인가?]
그렇습니다. 축마다 [[refinement-of-a-partition|세분]]의 (1)에 의해 $\ell_k \le \ell'_k$이고, $0 < \ell_k$이므로 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (2)의 (i)에 의해 $\ell_1 \cdots \ell_n \le \ell'_1 \cdots \ell'_n$입니다. [[partition-of-a-box|상자의 분할]]의 (1)의 (iv)에 의해 두 곱이 작은 상자의 개수입니다.
:::

:::check[$[0, 4]$의 분할 $P = \{0, 1, 4\}$와 그 세분 $P' = \{0, 1, 2, 3, 4\}$에서 (3)의 $\sigma$는 무엇이고, $P'$의 $3$번째 작은 구간은 $P$의 몇 번째 작은 구간 안에 있는가?]
$P$의 점은 $x_0 = 0$, $x_1 = 1$, $x_2 = 4$이고 $P'$의 점은 $y_j = j$($0 \le j \le 4$)이므로 $\sigma(0) = 0$, $\sigma(1) = 1$, $\sigma(2) = 4$입니다. $j = 3$이면 $\sigma(1) = 1 < 3 \le \sigma(2) = 4$이므로 (3)의 (ii), (iii)에 의해 $P'$의 $3$번째 작은 구간 $[2, 3]$은 $P$의 $2$번째 작은 구간 $[1, 4]$ 안에 있습니다.
:::
