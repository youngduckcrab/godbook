---
title: 분할의 메시
title_en: Mesh of a Partition
aliases: [메시, 분할의 노름, 가장 긴 작은 구간의 길이, mesh of a partition, norm of a partition]
kind: definition
field: real-analysis
msc: ["26A42"]
level: undergrad
summary: "[a, b] 의 분할 P 의 작은 구간의 길이 가운데 가장 큰 것을 P 의 메시 mesh P 라 한다. 메시가 있다는 것과 0 < mesh P ≤ b − a, 메시가 b − a 인 것은 가장 간단한 분할뿐이라는 것, 메시가 δ 보다 작은 것은 모든 작은 구간이 δ 보다 짧은 것과 같다는 것, 세분은 작은 구간을 원래 작은 구간 안에 두고 메시를 키우지 않는다는 것, 균등 분할의 메시, 메시가 얼마든지 작은 세분이 있다는 것을 함께 진술한다."
requires: [set, subset, set-operations, mathematical-induction, finite-set, number-of-elements-is-unique, disjoint-union-count, prime-number, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, upper-bound-and-supremum, interval, maximum-of-finite-set, finite-sum-of-reals, linearity-and-order-of-finite-sums, partition-of-an-interval, refinement-of-a-partition, uniform-partition]
sources:
  - ref: trench-real-analysis
    loc: "3.1 Definition of the Integral, 절 첫머리의 분할과 norm 의 문단 (trench_real_analysis.tex:8603–8637); 3.2 Existence of the Integral, Lemma 3.2.1 의 증명 (tex:9486–9506)"
    checked: original
    note: "출처(tex:8623–8630)는 분할의 작은 구간의 길이 가운데 가장 큰 것을 분할의 norm 이라 하고 ‖P‖ = max_{1≤i≤n}(x_i − x_{i−1}) 로 쓴다. 이 사이트는 ‖·‖ 를 내적공간의 노름에, |P| 를 원소의 개수에 쓰므로, 같은 값을 '메시'라 부르고 mesh P 로 쓴다. 이름 '메시'(mesh)는 출처에 없다(검색어 'mesh' 0건). 이 항목의 (1)은 길이의 집합이 유한집합임을 귀납으로 보여 그 최댓값이 있다는 것을 증명한다. (4)의 (ii)(세분하면 메시가 커지지 않는다)는 출처 Lemma 3.2.1 의 증명(tex:9501–9502)이 점을 하나씩 더한 분할에 대해 '‖P^{(k)}‖ ≤ ‖P^{(k−1)}‖' 이라고만 적고 쓰는 사실이다. 출처의 세분의 정의(tex:8632–8637, P 의 모든 분할점이 P′ 의 분할점)는 이 사이트의 refinement-of-a-partition 과 같다. 예시 '점 하나를 더할 때의 메시'는 출처 Lemma 3.2.1 의 증명(tex:9486–9502)이 점을 하나씩 더해 P^{(1)}, P^{(2)}, … 를 만들며 노름을 비교하는 것과 같은 발상이다."
  - ref: lebl-basic-analysis
    loc: 5.1절(5.1.4 소절) 연습문제 5.1.12, 5.1.13 (p.190); 5.2절(5.2.3 소절) Lemma 5.2.7 의 증명 (p.195)
    checked: original
    note: "출처는 분할의 메시에 이름을 붙이지 않고, 연습문제 5.1.12, 5.1.13(p.190)에서 '모든 i 에서 Δx_i < δ 인 분할'이라고 적는다(검색어 'mesh' 0건. 'norm of' 2건은 함수의 고른 노름에 관한 것이다). 이 항목의 (3)은 그 꼴과 mesh P < δ 가 같은 말이라는 것이다. 출처 Lemma 5.2.7 의 증명(p.195)은 (b − a)/n < δ 인 n 으로 균등 분할을 잡아 Δx_i < δ 를 얻는데, 이 항목의 (5)와 같은 발상이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 표본점 고르기를 한 좌표씩 바꾸는 귀납으로 바꿨고 Trench Lemma 3.2.4 의 δ 를 고쳐 썼다"
added: 2026-11-29
---

:::statement
$[a, b]$의 분할과 그 점, $i$번째 작은 구간, 길이 $\Delta x_i$는 [[partition-of-an-interval]]의 것이고, 세분은 [[refinement-of-a-partition]]의 것이며, $n$등분 균등 분할 $P_n$과 $h_n = (b - a)/n$은 [[uniform-partition]]의 것이다. 유한집합은 [[finite-set]]의 것이고, 최댓값 $\max$는 [[upper-bound-and-supremum]]의 것이다. 아래에서 $a$, $b$는 $a < b$인 실수이다.

**메시.** $P$를 점이 $x_0, \dots, x_n$인 $[a, b]$의 분할이라 하자. 실수 $t$ 가운데 "$t = \Delta x_i$인 정수 $i$($1 \le i \le n$)가 있다"를 만족하는 것 전체의 집합을 $\{\Delta x_i : 1 \le i \le n\}$으로 쓴다. 아래 (1)에 의해 이 집합은 최댓값을 가지며, 그 최댓값
$$
\operatorname{mesh} P = \max\{\Delta x_i : 1 \le i \le n\}
$$
을 $P$의 **메시**(mesh)라 한다. 곧 $P$의 작은 구간 가운데 가장 긴 것의 길이이다. 이 사이트는 이 값에 $\|P\|$나 $|P|$를 쓰지 않는다($|P|$는 $P$의 원소의 개수이다).

다음이 성립한다. 아래에서 $P$는 점이 $x_0, \dots, x_n$인 $[a, b]$의 분할이다.

1. (있다는 것과 범위) $\{\Delta x_i : 1 \le i \le n\}$은 공집합이 아닌 유한집합이고 최댓값을 가진다. $\Delta x_k = \operatorname{mesh} P$인 정수 $k$($1 \le k \le n$)가 있고, $1 \le i \le n$인 모든 정수 $i$에서 $0 < \Delta x_i \le \operatorname{mesh} P$이며, $0 < \operatorname{mesh} P \le b - a$이다.
2. (가장 간단한 분할) $\operatorname{mesh} \{a, b\} = b - a$이다. 거꾸로 $\operatorname{mesh} P = b - a$인 것은 정확히 $P = \{a, b\}$일 때이다.
3. (메시와 비교하기) 실수 $\delta$에 대하여, $\operatorname{mesh} P < \delta$인 것은 정확히 $1 \le i \le n$인 모든 정수 $i$에서 $\Delta x_i < \delta$일 때이고, $\operatorname{mesh} P \le \delta$인 것은 정확히 모든 $i$에서 $\Delta x_i \le \delta$일 때이다.
4. (세분) $Q$가 $P$의 세분이고 $Q$의 점이 $y_0, \dots, y_m$이라 하자.
   - (i) $1 \le j \le m$인 모든 정수 $j$에 대하여, $Q$의 $j$번째 작은 구간 $[y_{j-1}, y_j]$가 $P$의 $i$번째 작은 구간 $[x_{i-1}, x_i]$의 부분집합이 되는 정수 $i$($1 \le i \le n$)가 있다.
   - (ii) $\operatorname{mesh} Q \le \operatorname{mesh} P$이다.
5. (균등 분할) 모든 자연수 $n$에서 $\operatorname{mesh} P_n = h_n$이다. 모든 양수 $\delta$에 대하여 자연수 $N$이 있어, $N \le n$인 모든 자연수 $n$에서 $\operatorname{mesh} P_n < \delta$이다. 특히 메시가 $\delta$보다 작은 $[a, b]$의 분할이 있다.
6. (메시를 작게 하는 세분) 모든 양수 $\delta$에 대하여, (5)의 $N$으로 둔 $P \cup P_N$은 $P$의 세분이고 $\operatorname{mesh}(P \cup P_N) < \delta$이다.
:::

:::english
Partitions of $[a, b]$, their points, the $i$-th subinterval, and its length $\Delta x_i$ are those of the entry on partitions of an interval; refinements are those of the entry on refinements of a partition; and the uniform partition $P_n$ into $n$ parts and $h_n = (b - a)/n$ are those of the entry on uniform partitions. Finite sets are those of the entry on finite sets, and the maximum $\max$ is that of the entry on upper bounds and suprema. Below, $a$ and $b$ are real numbers with $a < b$.

**Mesh.** Let $P$ be a partition of $[a, b]$ with points $x_0, \dots, x_n$. The set of all real numbers $t$ such that "there is an integer $i$ ($1 \le i \le n$) with $t = \Delta x_i$" is written $\{\Delta x_i : 1 \le i \le n\}$. By (1) below this set has a maximum, and that maximum
$$
\operatorname{mesh} P = \max\{\Delta x_i : 1 \le i \le n\}
$$
is called the **mesh** of $P$; it is the length of the longest subinterval of $P$. This site does not use $\|P\|$ or $|P|$ for this value ($|P|$ is the number of elements of $P$).

The following hold. Below, $P$ is a partition of $[a, b]$ with points $x_0, \dots, x_n$.

1. (Existence and range) $\{\Delta x_i : 1 \le i \le n\}$ is a nonempty finite set and has a maximum. There is an integer $k$ ($1 \le k \le n$) with $\Delta x_k = \operatorname{mesh} P$; for every integer $i$ with $1 \le i \le n$, $0 < \Delta x_i \le \operatorname{mesh} P$; and $0 < \operatorname{mesh} P \le b - a$.
2. (The simplest partition) $\operatorname{mesh} \{a, b\} = b - a$. Conversely, $\operatorname{mesh} P = b - a$ exactly when $P = \{a, b\}$.
3. (Comparing with the mesh) For a real number $\delta$, $\operatorname{mesh} P < \delta$ exactly when $\Delta x_i < \delta$ for every integer $i$ with $1 \le i \le n$, and $\operatorname{mesh} P \le \delta$ exactly when $\Delta x_i \le \delta$ for every $i$.
4. (Refinements) Let $Q$ be a refinement of $P$ with points $y_0, \dots, y_m$.
   - (i) For every integer $j$ with $1 \le j \le m$, there is an integer $i$ ($1 \le i \le n$) such that the $j$-th subinterval $[y_{j-1}, y_j]$ of $Q$ is a subset of the $i$-th subinterval $[x_{i-1}, x_i]$ of $P$.
   - (ii) $\operatorname{mesh} Q \le \operatorname{mesh} P$.
5. (Uniform partitions) For every natural number $n$, $\operatorname{mesh} P_n = h_n$. For every positive number $\delta$ there is a natural number $N$ such that $\operatorname{mesh} P_n < \delta$ for every natural number $n$ with $N \le n$. In particular, there is a partition of $[a, b]$ with mesh less than $\delta$.
6. (Refinements with small mesh) For every positive number $\delta$, with $N$ as in (5), $P \cup P_N$ is a refinement of $P$ and $\operatorname{mesh}(P \cup P_N) < \delta$.
:::

## 직관

분할이 구간을 얼마나 잘게 나누었는지를 수 하나로 나타내려면 작은 구간 가운데 가장 긴 것을 보면 됩니다. 메시가 $\delta$보다 작다는 것은 모든 작은 구간이 $\delta$보다 짧다는 것과 같습니다((3)). 줄자로 재는 일에 비유하면, 가장 긴 토막이 $\delta$보다 짧으면 어느 토막도 $\delta$를 넘지 않습니다. "모든 토막"에 대한 조건이 "가장 긴 토막" 하나에 대한 조건으로 바뀌는 것은 토막이 유한 개라서 가장 긴 것이 실제로 있기 때문입니다((1)).

원소가 셋 이상인 분할에서는 원소의 개수만으로 메시가 정해지지 않습니다. 점이 많아도 한쪽에만 몰려 있으면 남은 긴 작은 구간 때문에 메시가 클 수 있습니다. 세분은 점을 더하기만 하므로 작은 구간이 원래의 작은 구간 안에서 쪼개질 뿐이고, 메시는 작아지거나 그대로입니다((4)). 균등 분할은 메시가 $h_n$이므로, 어떤 분할에 균등 분할을 합쳐 메시를 원하는 만큼 작게 할 수 있습니다((6)).

## 증명

:::idea
길이의 집합 $\{\Delta x_i : 1 \le i \le k\}$가 유한집합이라는 것을 $k$에 대한 귀납으로 보이고 유한집합의 최댓값을 쓴다. (4)의 (i)은 세분을 점 하나씩 더해 얻는다는 것으로 귀납한다.
:::

:::hint
$\{\Delta x_i : 1 \le i \le k + 1\} = \{\Delta x_i : 1 \le i \le k\} \cup \{\Delta x_{k+1}\}$이다.
:::

:::hint
점 $y$를 더하면 새 작은 구간 $[z_{k-1}, y]$와 $[y, z_k]$는 원래의 작은 구간 $[z_{k-1}, z_k]$ 안에 든다.
:::

:::proof
실수의 계산은 [[real-number-arithmetic]]의 (K1)–(K12)로, 순서는 [[real-order-axioms]]와 [[order-properties-of-reals]]로 다루며, 그 (10)에 의해 정수 사이의 부등식도 실수의 부등식으로 읽는다. 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z7)로 다룬다. "분할 ($k$)", "세분 ($k$)", "균등 ($k$)", "최댓값 ($k$)"은 각각 [[partition-of-an-interval]], [[refinement-of-a-partition]], [[uniform-partition]], [[maximum-of-finite-set]]의 번호이다. 분할 (2)에 의해 모든 $i$에서 $x_{i-1} < x_i$이고 $\Delta x_i > 0$이다.

**1의 증명.** $1 \le k \le n$인 정수 $k$마다 $D_k = \{\Delta x_i : 1 \le i \le k\}$($t = \Delta x_i$인 정수 $i$, $1 \le i \le k$가 있는 실수 $t$ 전체)로 두고, $1$ 이상의 정수 $k$에 대한 명제 "$k \le n$이면 $D_k$는 $\Delta x_1$을 원소로 갖는 유한집합이다"를 시작점 $1$인 [[mathematical-induction|수학적 귀납법]]으로 보인다.

$k = 1$: $1 \le i \le 1$인 정수 $i$는 [[well-ordering-principle]]의 (L2)에 의해 $1$뿐이므로 $D_1 = \{\Delta x_1\}$이다. $1$을 $\Delta x_1$로 보내는 함수는 $\{1\}$에서 $D_1$로의 전단사이므로 $D_1$은 원소를 $1$개 갖는 유한집합이다([[finite-set]]).

$k$에서 $k + 1$로: $k + 1 \le n$이고 $D_k$가 $\Delta x_1$을 원소로 갖는 유한집합이라 하자. 정수 $i$가 $1 \le i \le k + 1$이면 (Z5)에 의해 $i = k + 1$이거나 $i < k + 1$이고, 뒤의 경우 (Z1)에 의해 $i + 1 \le k + 1$, 곧 $i \le k$이다(Z7). 거꾸로 $1 \le i \le k$이거나 $i = k + 1$이면 $1 \le i \le k + 1$이다. 따라서 $D_{k+1} = D_k \cup \{\Delta x_{k+1}\}$이다. $\{\Delta x_{k+1}\}$은 원소를 $1$개 갖는 유한집합이므로 [[disjoint-union-count]]의 (3)에 의해 $D_{k+1}$은 유한집합이고, $\Delta x_1 \in D_k \subseteq D_{k+1}$이다.

$k = n$으로 두면 $\{\Delta x_i : 1 \le i \le n\} = D_n$은 공집합이 아닌 유한집합이다. 최댓값 (1)에 의해 최댓값을 가지므로 $\operatorname{mesh} P$가 정해진다. 최댓값의 정의([[upper-bound-and-supremum]])에 의해 $\operatorname{mesh} P \in D_n$이므로 $\Delta x_k = \operatorname{mesh} P$인 $k$가 있고, $\operatorname{mesh} P$는 $D_n$의 상계이므로 모든 $i$에서 $\Delta x_i \le \operatorname{mesh} P$이다. $\Delta x_k > 0$이므로 $\operatorname{mesh} P > 0$이다. 끝으로 분할 (1)에 의해 $a = x_0 \le x_{k-1}$이고 $x_k \le x_n = b$이므로 [[order-properties-of-reals]]의 (2)의 (iii)과 (3)의 (iii)에 의해 $\operatorname{mesh} P = x_k - x_{k-1} \le b - a$이다.

**2의 증명.** 분할 (4)에 의해 $\{a, b\}$의 유일한 작은 구간의 길이는 $b - a$이므로 길이의 집합은 $\{b - a\}$이고, 최댓값 (2)에 의해 $\operatorname{mesh}\{a, b\} = b - a$이다. 거꾸로 $P \ne \{a, b\}$라 하자. 분할 (4)에 의해 $P$는 원소를 $2$개 갖지 않으므로(분할 (1)에 의해 $n \ge 1$이고 $n + 1 \ne 2$) $n \ge 2$이다. (1)의 $k$에 대하여, $k \ge 2$이면 분할 (1)에 의해 $x_0 < x_{k-1}$이고 $x_k \le x_n$이며, $k = 1$이면 $x_0 = x_{k-1}$이고 $1 < n$에서 $x_k = x_1 < x_n$이다. 어느 경우나 [[order-properties-of-reals]]의 (2)의 (iv)와 (3)의 (iii)에 의해 $\operatorname{mesh} P = x_k - x_{k-1} < x_n - x_0 = b - a$이다. 따라서 $\operatorname{mesh} P = b - a$이면 $P = \{a, b\}$이다.

**3의 증명.** (1)에 의해 $\operatorname{mesh} P = \max D_n$이고 $D_n$은 공집합이 아닌 유한집합이다. 최댓값 (5)에 의해 $D_n$의 모든 원소가 $\delta$보다 작은 것은 정확히 $\max D_n < \delta$일 때이고, 모든 원소가 $\delta$ 이하인 것은 정확히 $\max D_n \le \delta$일 때이다. $D_n$의 원소는 정확히 $1 \le i \le n$인 $i$의 $\Delta x_i$들이다.

**4의 증명.** (i) 세분 (1)에 의해 $Q - P$는 유한집합이고, 원소의 개수 $d$는 $0$ 이상인 정수이다. $0$ 이상의 정수 $d$에 대한 명제 $S_d$를 "$Q - P$가 원소를 $d$개 갖는 $P$의 모든 세분 $Q$에서 (i)이 성립한다"로 두고 시작점 $0$인 귀납으로 보인다.

$d = 0$이면 세분 (1)에 의해 $Q = P$이고, $j$번째 작은 구간은 $P$의 $j$번째 작은 구간 자신의 부분집합이다($i = j$).

$S_d$가 참이라 하고 $Q - P$가 원소를 $d + 1$개 갖는 세분 $Q$를 생각하자. $d + 1 \ge 1$이므로 [[finite-set]]의 (F2)와 [[number-of-elements-is-unique]]에 의해 $Q - P \ne \emptyset$이고 $Q \ne P$이다. 세분 (4)에 의해 $Q - P$의 원소 $y$가 있고, $Q' = Q - \{y\}$는 $P$의 세분이며 $Q' - P$는 원소를 $d$개 갖고, $Q$는 $Q'$에 세분 (3)의 방법으로 점 $y$를 더한 것이다. $Q'$의 점을 $z_0, \dots, z_s$라 하고 세분 (3)의 (i)의 정수 $k$($z_{k-1} < y < z_k$)를 생각하자. 세분 (3)의 (iii)에 의해 $Q$의 작은 구간은 다음 셋 가운데 하나이다: $Q'$의 어떤 작은 구간 자신; $[z_{k-1}, y]$나 $[y, z_k]$이고 둘 다 $Q'$의 $k$번째 작은 구간 $[z_{k-1}, z_k]$의 부분집합. 어느 경우나 $Q$의 작은 구간은 $Q'$의 어떤 작은 구간의 부분집합이고, 귀납 가정에 의해 그 작은 구간은 $P$의 어떤 작은 구간의 부분집합이다. 부분집합 관계의 추이성([[subset]])에 의해 $S_{d+1}$이 참이다.

(ii) $1 \le j \le m$이라 하고 (i)의 $i$를 생각하자. $y_{j-1}$과 $y_j$는 $[y_{j-1}, y_j]$의 원소이므로 $[x_{i-1}, x_i]$의 원소이고, $x_{i-1} \le y_{j-1}$, $y_j \le x_i$이다. [[order-properties-of-reals]]의 (2)의 (iii)과 (3)의 (iii)에 의해 $y_j - y_{j-1} \le x_i - x_{i-1} = \Delta x_i$이고, (1)에 의해 이 값은 $\operatorname{mesh} P$ 이하이다. 따라서 $Q$의 모든 작은 구간의 길이가 $\operatorname{mesh} P$ 이하이고, (3)을 $Q$에 쓰면 $\operatorname{mesh} Q \le \operatorname{mesh} P$이다.

**5의 증명.** 균등 (1)에 의해 $P_n$의 모든 작은 구간의 길이는 $h_n$이므로 길이의 집합은 $\{h_n\}$이고, 최댓값 (2)에 의해 $\operatorname{mesh} P_n = h_n$이다. 균등 (2)에 의해 $\delta > 0$이면 $N \le n$인 모든 자연수 $n$에서 $h_n < \delta$인 자연수 $N$이 있다. $n = N$으로 두면 $P_N$은 메시가 $\delta$보다 작은 분할이다.

**6의 증명.** 균등 (1)에 의해 $P_N$은 $[a, b]$의 분할이므로 세분 (2)에 의해 $P \cup P_N$은 $P$와 $P_N$의 공통 세분이다. (4)의 (ii)를 $P_N$과 그 세분 $P \cup P_N$에 쓰면 $\operatorname{mesh}(P \cup P_N) \le \operatorname{mesh} P_N = h_N < \delta$이다. $\blacksquare$
:::

## 예시와 반례

:::example[점 하나를 더할 때의 메시]
$[0, 3]$의 분할 $P = \{0, 1/2, 2, 3\}$의 작은 구간의 길이는 $1/2$, $3/2$, $1$이므로 $\operatorname{mesh} P = 3/2$이고, 가장 긴 것은 둘째 작은 구간 $[1/2, 2]$입니다. 이 구간 안에 점 $1$을 더한 $Q = \{0, 1/2, 1, 2, 3\}$의 길이는 $1/2$, $1/2$, $1$, $1$이므로 $\operatorname{mesh} Q = 1$이고 (4)대로 작아졌습니다. $Q$의 작은 구간 $[1/2, 1]$과 $[1, 2]$는 $P$의 $[1/2, 2]$ 안에 듭니다.

반면 $P$에 점 $5/2$를 더하면 길이가 $1/2$, $3/2$, $1/2$, $1/2$이어서 메시는 $3/2$ 그대로입니다. 가장 긴 작은 구간이 아닌 곳에 점을 더하면 메시는 줄지 않습니다.
:::

:::counterexample[메시가 작아도 세분이 아닌 분할]
$[0, 2]$의 분할 $P = \{0, 1, 2\}$의 메시는 $1$이고, $Q = \{0, 2/3, 4/3, 2\}$의 메시는 $2/3$입니다. $\operatorname{mesh} Q < \operatorname{mesh} P$이지만 $1 \notin Q$이므로 $Q$는 $P$의 세분이 아닙니다. 실제로 $Q$의 둘째 작은 구간 $[2/3, 4/3]$은 $P$의 어느 작은 구간에도 들지 않습니다. (4)는 세분이면 메시가 커지지 않는다는 것이고, 그 거꾸로는 성립하지 않습니다.
:::

## 확인 질문

:::check[원소가 $3$개인 $[0, 1]$의 분할 가운데 메시가 가장 작은 것은?]
$\{0, 1/2, 1\}$이고 메시는 $1/2$입니다. 원소가 $3$개인 분할의 점은 $0 < x_1 < 1$이고 두 길이 $x_1$, $1 - x_1$의 합이 $1$이므로, 둘 다 $1/2$보다 작을 수는 없어 메시는 $1/2$ 이상입니다. 메시가 $1/2$인 것은 큰 쪽 길이가 $1/2$, 곧 $x_1 = 1/2$일 때뿐입니다.
:::

:::check[$\operatorname{mesh} P < \delta$이면 $P$는 원소를 적어도 몇 개 갖는가?]
$n$을 작은 구간의 개수라 하면 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (4)와 [[partition-of-an-interval|구간의 분할]]의 (7)에 의해 $b - a = \sum_{i=1}^{n} \Delta x_i \le n \operatorname{mesh} P < n\delta$이므로 $n > (b - a)/\delta$입니다. 그래서 $P$는 원소를 $(b - a)/\delta + 1$보다 많이 갖습니다. 예컨대 $[0, 1]$에서 $\delta = 1/10$이면 작은 구간이 $10$개보다 많아야 하므로 원소는 $12$개 이상입니다.
:::
