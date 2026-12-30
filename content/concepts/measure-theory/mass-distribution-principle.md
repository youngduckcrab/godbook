---
title: 질량 분포 원리
title_en: The Mass Distribution Principle
aliases: [이진 질량, mass distribution principle, dyadic mass]
kind: theorem
field: measure-theory
msc: ["28A78", "28A80"]
level: undergrad
summary: "콤팩트 집합에 총량이 1인 질량을 나누어 놓았을 때 작은 집합이 받는 질량이 지름의 s제곱의 상수배를 넘지 못하면 s차원 하우스도르프 측도가 양수임을 증명한다. 집합대수, 열의 공간에서 오는 사상, 이진 정육면체의 세 꼴로 적는다."
requires: [set, subset, function, image-and-preimage, finite-set, number-of-elements-is-unique, sum-over-a-finite-set, mathematical-induction, well-ordering-principle, order-properties-of-reals, maximum-of-finite-set, real-power, geometric-sequence-limit, metric-space, open-set-in-metric-space, compact-space, compact-metric-closed-and-bounded, diameter, euclidean-metric-on-rn, rn-identifications-and-concatenation, set-algebra-probability, probability-on-infinite-sequences, covering-number-at-a-scale, hausdorff-measure, hausdorff-measure-of-compact-sets, hausdorff-dimension, hausdorff-measure-under-lipschitz-maps, hausdorff-measure-and-volume]
proof: full
sources:
  - ref: michelucci-hausdorff-examples
    loc: "3.1절 Step 2 – Lower Bound (p.7)"
    checked: original
    note: "출처는 ℝⁿ 의 공집합이 아닌 보렐집합과 유한한 보렐 측도로 원리를 적고 증명은 다른 문헌에 맡긴다. 이 항목은 콤팩트 집합으로 좁히고, 측도 대신 집합대수 위의 유한 가법 함수를 써서 증명한다."
  - ref: semmes-hausdorff-measure
    loc: "9절 Borel measures, (9.1)–(9.4) (p.10)"
    checked: original
    note: "출처는 보렐 측도가 지름의 거듭제곱으로 눌리면 하우스도르프 함량이 아래에서 눌린다는 것을 덮개의 합으로 보인다. (1)의 증명은 같은 합을 유한 덮개에 쓴다. (2)–(5)의 꼴과 증명은 이 사이트에서 썼다. 출처는 르베그 측도가 n차원에서 이 조건을 만족한다고 적고, 예시 '$[0, 1]$에 길이를 놓기'는 n = 1 인 그 경우이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
거리공간과 그 열린집합은 [[metric-space]], [[open-set-in-metric-space]]의 것이고, 콤팩트 부분집합(콤팩트 집합)은 [[compact-space]]의 것이며, 유계와 지름 $\operatorname{diam}$은 [[compact-metric-closed-and-bounded|거리공간의 유계와 콤팩트]]와 [[diameter]]의 것이다. 하우스도르프 측도 $\mathscr{H}^s$는 [[hausdorff-measure]]의 것이고 하우스도르프 차원 $\dim_{\mathrm H}$는 [[hausdorff-dimension]]의 것이다. 집합대수는 [[set-algebra-probability|집합대수와 그 위의 확률]]의 것이고, 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. 수준 $k$의 이진 정육면체의 집합 $\mathcal{D}_k$는 [[covering-number-at-a-scale|눈금마다의 덮개 수]]의 것이다. $n$은 자연수이고, $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 아래에서 $s$는 $0$ 이상인 실수이고, $c$와 $\delta_0$은 양의 실수이다.

**유한 가법 질량.** $P$가 집합이고 $\mathcal{A}$가 $P$ 위의 집합대수라 하자. 함수 $\mu : \mathcal{A} \to \mathbb{R}$의 값이 모두 $0$ 이상이고, $\mu(P) = 1$이며, $A \cap B = \emptyset$인 $\mathcal{A}$의 모든 원소 $A$, $B$에서 $\mu(A \cup B) = \mu(A) + \mu(B)$이면 $\mu$를 $\mathcal{A}$ 위의 **유한 가법 질량**(finitely additive mass)이라 한다. 집합대수 위의 확률은 유한 가법 질량이다.

**이진 질량.** $\mathbb{R}^n$의 이진 정육면체 전체의 집합, 곧 $k = 0, 1, 2, \dots$에 대한 $\mathcal{D}_k$들의 합집합을 $\mathcal{D}$로 쓴다. 함수 $\mu : \mathcal{D} \to \mathbb{R}$가 $\mathbb{R}^n$의 **이진 질량**(dyadic mass)인 것은 정확히 다음 세 조건이 모두 성립할 때이다.

- (DM1) 모든 $Q \in \mathcal{D}$에서 $0 \le \mu(Q)$이다.
- (DM2) $k$가 $0$ 이상인 정수이고 $Q \in \mathcal{D}_k$이면, $\mu(Q)$는 $Q$에 포함되는 $\mathcal{D}_{k+1}$의 원소 $2^n$개에서의 $\mu$의 값의 합이다.
- (DM3) $\mu(Q) \ne 0$인 $Q \in \mathcal{D}_0$은 유한 개이고, 그 값의 합은 $1$이다.

$K \subseteq \mathbb{R}^n$이라 하자. 이진 질량 $\mu$가 **$K$ 위에 놓인다**(is carried by $K$)는 것은 정확히, $0 < \mu(Q)$인 모든 $Q \in \mathcal{D}$에서 $Q \cap K \ne \emptyset$일 때이다.

다음이 성립한다.

1. (집합대수 꼴) $K$가 거리공간 $X$의 콤팩트 부분집합이고 $\mu$가 $K$ 위의 집합대수 $\mathcal{A}$ 위의 유한 가법 질량이라 하자. $0 < r < \delta_0$인 모든 실수 $r$과, 공집합이 아니고 유계이며 $\operatorname{diam} U \le r$인 $X$의 모든 열린집합 $U$에 대하여
   $$
   U \cap K \subseteq A, \quad \mu(A) \le c\,r^s
   $$
   인 $A \in \mathcal{A}$가 있으면, $\mathscr{H}^s(K) \ge 1/c$이고 $\dim_{\mathrm H} K \ge s$이다.
2. (사상 꼴) $K$가 거리공간 $X$의 콤팩트 부분집합이고, $P$가 집합이며 $\pi : P \to K$가 함수이고, $\mu$가 $P$ 위의 집합대수 $\mathcal{A}$ 위의 유한 가법 질량이라 하자.
   - (i) $0 < r < \delta_0$인 모든 실수 $r$과, 공집합이 아니고 유계이며 $\operatorname{diam} U \le r$인 $X$의 모든 열린집합 $U$에 대하여
     $$
     \begin{gathered}
     \pi^{-1}(U \cap K) \subseteq A, \\
     \mu(A) \le c\,r^s
     \end{gathered}
     $$
     인 $A \in \mathcal{A}$가 있으면, $\mathscr{H}^s(K) \ge 1/c$이고 $\dim_{\mathrm H} K \ge s$이다.
   - (ii) $X$의 공집합이 아닌 유계인 열린집합의 지름이 모두 양수이면, (1)과 (i)의 가정은 $0 < \operatorname{diam} U < \delta_0$인 유계인 열린집합 $U$마다 $r = \operatorname{diam} U$에서만 확인하면 된다. $\mathbb{R}$과 $\mathbb{R}^n$이 그런 공간이다.

   $\pi$가 연속이거나 전사일 필요는 없다. 특히 $P$가 글자의 무한 열의 집합 $S^{\mathbb{N}}$이고 $\mu$가 [[probability-on-infinite-sequences|무한 열 위의 확률]]의 집합대수 $\mathcal{C}_S$ 위의 확률일 때 쓸 수 있다.
3. (이진 꼴) $K$가 $\mathbb{R}^n$의 콤팩트 부분집합이고 $\mu$가 $K$ 위에 놓인 이진 질량이며 $k_0$이 $0$ 이상인 정수라 하자. $k_0$ 이상인 모든 정수 $k$와 모든 $Q \in \mathcal{D}_k$에서 $\mu(Q) \le c\,2^{-ks}$이면
   $$
   \mathscr{H}^s(K) \ge \frac{1}{2^{n+s}\,c}
   $$
   이고 $\dim_{\mathrm H} K \ge s$이다.
4. (이진 질량의 기본 성질) $\mu$가 $\mathbb{R}^n$의 이진 질량이라 하자.
   - (i) $k \le l$이 $0$ 이상인 정수이고 $Q \in \mathcal{D}_k$이면, $\mu(Q)$는 $Q$에 포함되는 $\mathcal{D}_l$의 원소 전체에 걸친 $\mu$의 값의 합이다. 따라서 $Q, Q' \in \mathcal{D}$이고 $Q' \subseteq Q$이면 $\mu(Q') \le \mu(Q)$이다.
   - (ii) $0$ 이상인 모든 정수 $k$에서, $\mu(Q) > 0$인 $Q \in \mathcal{D}_k$는 유한 개이고 그 값의 합은 $1$이다.
   - (iii) $\mathcal{Q}$가 $\mathcal{D}$의 유한 부분집합이라 하자. $\mathcal{Q}$의 서로 다른 두 원소가 언제나 서로소이면 $\sum_{Q \in \mathcal{Q}} \mu(Q) \le 1$이다. $\mu$가 $K \subseteq \mathbb{R}^n$ 위에 놓이고 $K \subseteq \bigcup \mathcal{Q}$이면 $1 \le \sum_{Q \in \mathcal{Q}} \mu(Q)$이다. 특히 $K \ne \emptyset$이다.
5. ($\mathbb{R}$의 부분집합) $K$가 $\mathbb{R}$의 콤팩트 부분집합이면 $K^{*} = \{te_1 : t \in K\}$는 $\mathbb{R}^1$의 콤팩트 부분집합이고 $\mathscr{H}^s(K) = \mathscr{H}^s(K^{*})$, $\dim_{\mathrm H} K = \dim_{\mathrm H} K^{*}$이다. 따라서 $K^{*}$에 (3)을 $n = 1$로 써서 $K$의 측도와 차원을 아래에서 누를 수 있다.
:::

:::english
For $s \ge 0$, $c > 0$, $\delta_0 > 0$. A **finitely additive mass** on an algebra $\mathcal{A}$ of subsets of a set $P$ is a function $\mu : \mathcal{A} \to \mathbb{R}$ with nonnegative values, $\mu(P) = 1$, and $\mu(A \cup B) = \mu(A) + \mu(B)$ whenever $A \cap B = \emptyset$. Let $\mathcal{D}$ be the set of all dyadic cubes of $\mathbb{R}^n$ of levels $k \ge 0$. A function $\mu : \mathcal{D} \to \mathbb{R}$ is a **dyadic mass** if (DM1) its values are nonnegative; (DM2) for $Q \in \mathcal{D}_k$, $\mu(Q)$ is the sum of the values at the $2^n$ elements of $\mathcal{D}_{k+1}$ contained in $Q$; (DM3) only finitely many $Q \in \mathcal{D}_0$ have $\mu(Q) \ne 0$, and these values add up to $1$. It is **carried by** $K \subseteq \mathbb{R}^n$ if $Q \cap K \ne \emptyset$ whenever $\mu(Q) > 0$.

1. (Algebra form) Let $K$ be a compact subset of a metric space $X$ and $\mu$ a finitely additive mass on an algebra $\mathcal{A}$ on $K$. If for every real $0 < r < \delta_0$ and every nonempty bounded open $U \subseteq X$ with $\operatorname{diam} U \le r$ there is $A \in \mathcal{A}$ with $U \cap K \subseteq A$ and $\mu(A) \le c\,r^s$, then $\mathscr{H}^s(K) \ge 1/c$ and $\dim_{\mathrm H} K \ge s$.
2. (Map form) Let $K \subseteq X$ be compact, $\pi : P \to K$ any function, and $\mu$ a finitely additive mass on an algebra $\mathcal{A}$ on $P$.
   - (i) If for all $r$ and $U$ as in (1) there is $A \in \mathcal{A}$ with $\pi^{-1}(U \cap K) \subseteq A$ and $\mu(A) \le c\,r^s$, then $\mathscr{H}^s(K) \ge 1/c$ and $\dim_{\mathrm H} K \ge s$.
   - (ii) If every nonempty bounded open subset of $X$ has positive diameter (as in $\mathbb{R}$ and $\mathbb{R}^n$), it suffices to check the hypothesis for $0 < \operatorname{diam} U < \delta_0$ with $r = \operatorname{diam} U$.

   The map $\pi$ need not be continuous or surjective. In particular $\mu$ may be a probability on the algebra $\mathcal{C}_S$ of subsets of a space of sequences $S^{\mathbb{N}}$.
3. (Dyadic form) Let $K \subseteq \mathbb{R}^n$ be compact, $\mu$ a dyadic mass carried by $K$, and $k_0 \ge 0$ an integer. If $\mu(Q) \le c\,2^{-ks}$ for all $k \ge k_0$ and $Q \in \mathcal{D}_k$, then $\mathscr{H}^s(K) \ge 1/(2^{n+s} c)$ and $\dim_{\mathrm H} K \ge s$.
4. (Basic properties) Let $\mu$ be a dyadic mass on $\mathbb{R}^n$.
   - (i) If $k \le l$ and $Q \in \mathcal{D}_k$, then $\mu(Q)$ is the sum of $\mu$ over the elements of $\mathcal{D}_l$ contained in $Q$. Hence $\mu(Q') \le \mu(Q)$ if $Q' \subseteq Q$.
   - (ii) At each level only finitely many cubes have positive mass, and their masses add up to $1$.
   - (iii) Let $\mathcal{Q} \subseteq \mathcal{D}$ be finite. If its elements are pairwise disjoint, then $\sum_{Q \in \mathcal{Q}} \mu(Q) \le 1$. If $\mu$ is carried by $K$ and $K \subseteq \bigcup \mathcal{Q}$, then $1 \le \sum_{Q \in \mathcal{Q}} \mu(Q)$. In particular $K \ne \emptyset$.
5. (Subsets of $\mathbb{R}$) If $K \subseteq \mathbb{R}$ is compact, then $K^{*} = \{te_1 : t \in K\} \subseteq \mathbb{R}^1$ is compact and has the same $\mathscr{H}^s$ and $\dim_{\mathrm H}$, so (3) with $n = 1$ applies to $K$ through $K^{*}$.
:::

## 직관

하우스도르프 측도를 위에서 누르려면 좋은 덮개를 하나씩 보이면 됩니다. 아래에서 받치는 일은 다릅니다. 덮개가 아무리 교묘해도 합이 어떤 수보다 작아질 수 없음을 보여야 하므로, 모든 덮개를 한꺼번에 상대해야 합니다.

질량 분포 원리는 이 일을 저울로 바꿉니다. 집합 위에 질량 $1$을 고루 펴 놓았다고 합시다. 지름이 $r$인 집합이 가져가는 질량이 많아야 $c\,r^s$라면, 덮개를 이루는 집합들이 가져가는 질량을 모두 더해야 $1$ 이상이 되므로 $r^s$의 합은 $1/c$ 이상입니다. 덮개가 무엇이었는지는 쓰지 않았습니다. 질량을 한 번 잘 놓으면 모든 덮개가 한꺼번에 처리됩니다.

질량은 온전한 측도일 필요가 없습니다. 콤팩트 집합은 유한 개의 열린집합으로 덮을 수 있으므로 유한 개를 더하는 것으로 충분합니다. 그래서 (1)은 집합대수 위의 유한 가법 함수만 요구합니다. (2)는 질량을 $K$가 아니라 $K$의 점을 가리키는 주소들의 집합 $P$에 놓는 꼴입니다. 한 점의 주소가 여럿이어도 되므로 겹치는 조각을 가진 집합에도 쓸 수 있습니다.

(3)은 $\mathbb{R}^n$에서 가장 손쉬운 꼴입니다. 정육면체를 반씩 잘라 가며 질량을 잘린 조각들에게 나누어 주는 규칙만 정하면 이진 질량이 됩니다. 확인할 부등식도 정육면체에 관한 것뿐입니다. 대신 지름이 비슷한 집합 하나가 정육면체 $2^n$개에 걸칠 수 있어서 상수 $2^{n+s}$만큼 손해를 봅니다. 차원을 구할 때는 이 손해가 문제되지 않습니다.

(1)에서 지름의 상계로 쓰는 수 $r$을 $\operatorname{diam} U$와 따로 둔 까닭은 고립점입니다. 점 하나로 된 열린집합은 지름이 $0$이어서, 지름의 거듭제곱만 보아서는 그 점에 놓인 질량을 누를 수 없습니다.

## 증명

:::idea
덮개의 원소마다 그것이 가져가는 질량을 위에서 누르고 모두 더한다. 콤팩트성으로 덮개를 유한 개로 줄여 두었으므로 유한 가법성만 있으면 된다. (3)에서는 덮는 집합 하나를 크기가 비슷한 이진 정육면체 $2^n$개 이하로 바꾼 뒤 같은 셈을 한다.
:::

:::hint
지름이 $0$인 열린집합이 덮개에 섞여 있으면 어떻게 할까? $0 < s$이면 $r^s$이 아주 작은 $r$을 대신 쓰고, $s = 0$이면 $r^0 = 1$이 지름값과 같다는 것을 쓴다.
:::

:::hint
(4)의 (iii)은 $\mathcal{Q}$에서 가장 작은 정육면체의 수준으로 모두 잘게 나누어 비교한다. 잘게 나눈 정육면체 가운데 질량이 양수인 것은 $K$의 점을 품고, 그 점을 품은 $\mathcal{Q}$의 원소에 통째로 들어간다.
:::

:::proof
"콤팩트 (n)"은 [[hausdorff-measure-of-compact-sets|콤팩트 집합의 하우스도르프 측도에 관한 정리]]의 번호, "차원 (n)"은 [[hausdorff-dimension]]의 번호, "덮개 수 (n)"은 [[covering-number-at-a-scale|눈금마다의 덮개 수]]의 번호, "유한 합 (n)"은 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호, "거듭제곱 (n)"은 [[real-power]]의 번호이다. 열린 유한 $\delta$-덮개와 하한 $\mathscr{F}^s_\delta(K)$는 콤팩트 정리의 것이고, $\operatorname{dm}_s$는 [[hausdorff-measure]]의 $s$-지름값이다. (4)를 먼저 증명하고 (2), (1), (3), (5)의 순서로 간다.

**(4).** (i) $l$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $l = k$이면 $Q$에 포함되는 $\mathcal{D}_k$의 원소는 덮개 수 (6)의 (iii)에 의해 하나이고 그것은 $Q$이다. $l$에서 성립한다고 하자. $Q$에 포함되는 $\mathcal{D}_{l+1}$의 원소 전체의 집합을 $\mathcal{E}'$, $Q$에 포함되는 $\mathcal{D}_l$의 원소 전체의 집합을 $\mathcal{E}$라 하면 둘 다 유한집합이다. $Q'' \in \mathcal{E}'$이면 덮개 수 (6)의 (ii)에 의해 $Q'' \subseteq Q'$인 $Q' \in \mathcal{D}_l$이 정확히 하나 있다. $Q'$은 $Q$와 만나므로 다시 (6)의 (ii)에 의해 $Q' \in \mathcal{E}$이다. 따라서 유한 합 (6)에 의해 $\mathcal{E}'$ 위의 합은 $Q' \in \mathcal{E}$마다 $Q'$에 포함되는 $\mathcal{D}_{l+1}$의 원소에 걸쳐 더한 것의 합이고, (DM2)와 귀납 가정에 의해
$$
\begin{aligned}
\sum_{Q'' \in \mathcal{E}'} \mu(Q'') &= \sum_{Q' \in \mathcal{E}} \mu(Q') \\
&= \mu(Q)
\end{aligned}
$$
이다. 뒤 문장은 다음과 같다. $Q' \subseteq Q$이고 $Q \in \mathcal{D}_k$, $Q' \in \mathcal{D}_l$이라 하자. $l < k$이면 두 정육면체가 만나므로 (6)의 (ii)에 의해 $Q \subseteq Q'$이고 $Q = Q'$이다. $k \le l$이면 $\mu(Q')$은 $0$ 이상인 항의 합 $\mu(Q)$의 한 항이다.

(ii) $\mathcal{D}_0$의 원소 가운데 $\mu$의 값이 양수인 것 전체의 집합을 $\mathcal{E}_0$이라 하자. (DM3)에 의해 유한집합이고 값의 합은 $1$이다. $Q \in \mathcal{D}_k$이고 $\mu(Q) > 0$이면, $Q$를 포함하는 $\mathcal{D}_0$의 원소의 값이 (i)에 의해 $\mu(Q)$ 이상이므로 그 원소는 $\mathcal{E}_0$에 든다. $\mathcal{E}_0$의 원소마다 그것에 포함되는 $\mathcal{D}_k$의 원소는 $2^{nk}$개이므로 $\mu(Q) > 0$인 $Q \in \mathcal{D}_k$는 유한 개이다. $\mathcal{E}_0$의 어떤 원소에 포함되는 $\mathcal{D}_k$의 원소 전체에 걸친 합은 유한 합 (6)과 (i)에 의해 $\mathcal{E}_0$ 위의 합 $1$이고, 유한 합 (5)의 (iii)에 의해 값이 $0$인 것을 빼도 합은 같다.

(iii) $\mathcal{Q}$가 공집합이면 첫째 부등식은 $0 \le 1$이다. $\mathcal{Q} \ne \emptyset$이라 하고, $\mathcal{Q}$의 원소들의 수준 가운데 가장 큰 것을 $l$이라 하자. $\mu(Q') > 0$인 $Q' \in \mathcal{D}_l$ 전체의 집합을 $\mathcal{E}$라 하면 (ii)에 의해 유한집합이고 값의 합은 $1$이다. $Q' \in \mathcal{E}$마다 $Q' \subseteq Q$인 $Q \in \mathcal{Q}$의 개수를 $a(Q')$이라 하자. (i)과 유한 합 (7)에 의해
$$
\begin{aligned}
\sum_{Q \in \mathcal{Q}} \mu(Q) &= \sum_{Q \in \mathcal{Q}}\ \sum_{\substack{Q' \in \mathcal{E} \\ Q' \subseteq Q}} \mu(Q') \\
&= \sum_{Q' \in \mathcal{E}} a(Q')\,\mu(Q')
\end{aligned}
$$
이다($Q' \subseteq Q$이면 $\mu(Q')$, 아니면 $0$인 함수를 $\mathcal{Q} \times \mathcal{E}$ 위에서 더한 것이다). $\mathcal{Q}$의 원소들이 서로소이면 공집합이 아닌 $Q'$은 많아야 하나의 원소에 포함되므로 $a(Q') \le 1$이고 합은 $1$ 이하이다.

$\mu$가 $K$ 위에 놓이고 $K \subseteq \bigcup \mathcal{Q}$라 하자. (ii)에 의해 $\mu(Q') > 0$인 $Q' \in \mathcal{D}_0$이 있고 그것은 $K$와 만나므로 $K \ne \emptyset$이다. 따라서 $\mathcal{Q} \ne \emptyset$이고 위의 식을 쓸 수 있다. $Q' \in \mathcal{E}$이면 $x \in Q' \cap K$가 있고, $x$를 원소로 갖는 $Q \in \mathcal{Q}$가 있다. $Q$의 수준은 $l$ 이하이고 $Q$와 $Q'$이 만나므로 덮개 수 (6)의 (ii)에 의해 $Q' \subseteq Q$이다. 그래서 $1 \le a(Q')$이고 합은 $1$ 이상이다.

**(2).** (i) 먼저 유한 가법 질량의 두 성질을 적는다. $A, B \in \mathcal{A}$이고 $A \subseteq B$이면 $\mu(B) = \mu(A) + \mu(B - A) \ge \mu(A)$이다. $A, B \in \mathcal{A}$이면 $A \cup B$는 서로소인 $A$와 $B - A$의 합집합이므로 $\mu(A \cup B) \le \mu(A) + \mu(B)$이고, 귀납법으로 $\mathcal{A}$의 원소 $A_1, \dots, A_N$($N$은 자연수)에서 $\mu(A_1 \cup \dots \cup A_N) \le \mu(A_1) + \dots + \mu(A_N)$이다. 집합대수가 이 연산들에서 닫혀 있다는 것은 [[set-algebra-probability|집합대수와 그 위의 확률]]의 (1)이다. 또 $\mu(\emptyset) = \mu(\emptyset) + \mu(\emptyset)$이므로 $\mu(\emptyset) = 0$이고, 따라서 $P \ne \emptyset$이며 $K \ne \emptyset$이다.

$\delta = \delta_0/2$로 두고 $\mathscr{F}^s_\delta(K) \ge 1/c$를 보이자. $V_1, \dots, V_N$이 $K$의 열린 유한 $\delta$-덮개라 하자. 공집합인 것은 지름값이 $0$이므로 빼고 번호를 다시 붙여, 모든 $V_i$가 공집합이 아니라고 해도 된다. $K \ne \emptyset$이므로 $1 \le N$이다. $\varepsilon$을 양의 실수라 하고 $1 \le i \le N$인 $i$마다 실수 $r_i$를 다음과 같이 정한다.

- $\operatorname{diam} V_i > 0$이면 $r_i = \operatorname{diam} V_i$이다.
- $\operatorname{diam} V_i = 0$이고 $0 < s$이면 $r_i = \min\{\delta, (\varepsilon/N)^{1/s}\}$이다.
- $\operatorname{diam} V_i = 0$이고 $s = 0$이면 $r_i = \delta$이다.

어느 경우에나 $0 < r_i \le \delta < \delta_0$이고 $\operatorname{diam} V_i \le r_i$이다. 또 $r_i^s \le \operatorname{dm}_s(V_i) + \varepsilon/N$이다. 첫째 경우에는 $r_i^s = \operatorname{dm}_s(V_i)$이다($s = 0$이면 둘 다 $1$이다). 둘째 경우에는 거듭제곱 (4)의 (iii)과 (6)의 (ii)에 의해 $r_i^s \le \varepsilon/N$이고, 셋째 경우에는 $r_i^0 = 1 = \operatorname{dm}_0(V_i)$이다.

가정에 의해 $\pi^{-1}(V_i \cap K) \subseteq A_i$이고 $\mu(A_i) \le c\,r_i^s$인 $A_i \in \mathcal{A}$가 있다. $i$가 유한 개이므로 $A_1, \dots, A_N$을 한꺼번에 잡을 수 있다. $p \in P$이면 $\pi(p) \in K$는 어떤 $V_i$에 들므로 $p \in A_i$이다. 곧 $P = A_1 \cup \dots \cup A_N$이고
$$
\begin{aligned}
1 = \mu(P) &\le \sum_{i=1}^{N} \mu(A_i) \\
&\le c \sum_{i=1}^{N} r_i^s \\
&\le c \Bigl( \sum_{i=1}^{N} \operatorname{dm}_s(V_i) + \varepsilon \Bigr)
\end{aligned}
$$
이다. $\varepsilon$이 임의이므로 $1/c \le \sum_{i=1}^{N} \operatorname{dm}_s(V_i)$이다. 덮개가 임의이므로 $\mathscr{F}^s_\delta(K) \ge 1/c$이고, 콤팩트 (2)의 (ii)에 의해 $\mathscr{H}^s(K) \ge 1/c > 0$이다. 차원 (2)의 (iii)에 의해 $\dim_{\mathrm H} K \ge s$이다.

(ii) $0 < \operatorname{diam} U < \delta_0$인 유계인 열린집합 $U$마다 $r = \operatorname{diam} U$일 때의 $A$가 있다고 하자. $0 < r < \delta_0$이고 $U$가 공집합이 아닌 유계인 열린집합이며 $\operatorname{diam} U \le r$이면, $0 < \operatorname{diam} U < \delta_0$이므로 그런 $A$가 있고 거듭제곱 (6)의 (ii)에 의해 $\mu(A) \le c(\operatorname{diam} U)^s \le c\,r^s$이다. $\mathbb{R}^n$의 열린집합 $U$에 점 $x$가 있으면 $B(x, \rho) \subseteq U$인 양수 $\rho$가 있고, $x$와 $x + \frac{\rho}{2} e_1$은 거리가 $\frac{\rho}{2}$인 $U$의 두 점이다. $\mathbb{R}$에서는 $x$와 $x + \frac{\rho}{2}$를 쓴다. 따라서 이런 $U$가 유계이면 지름이 양수이다.

$\mathcal{C}_S$ 위의 확률이 유한 가법 질량인 것은 [[set-algebra-probability|집합대수와 그 위의 확률]]의 (2)의 (ii)이다. 일반의 집합대수 위의 확률도 그렇다.

**(1).** $P = K$, $\pi(x) = x$로 두면 $\pi^{-1}(U \cap K) = U \cap K$이므로 (2)의 (i)이다.

**(3).** $\delta = 2^{-k_0}$으로 두고 $V_1, \dots, V_N$을 $K$의 열린 유한 $\delta$-덮개라 하자. 앞에서처럼 모두 공집합이 아니라고 하면 (2)의 (ii)에 의해 지름이 양수이다. $i$마다 $\operatorname{diam} V_i \le 2^{-k}$인 $0$ 이상인 정수 $k$ 가운데 가장 큰 것을 $k_i$라 하자. $k_0$이 그런 정수이고, [[geometric-sequence-limit|등비수열의 극한]]의 1에 의해 그런 정수는 위로 유계이므로 [[well-ordering-principle|정렬 원리]]에 의해 $k_i$가 있고 $k_0 \le k_i$이다. $k_i + 1$은 그런 정수가 아니므로 $2^{-k_i} < 2 \operatorname{diam} V_i$이고
$$
\begin{aligned}
2^{-k_i s} = (2^{-k_i})^s &\le (2 \operatorname{diam} V_i)^s \\
&= 2^s \operatorname{dm}_s(V_i)
\end{aligned}
$$
이다($s = 0$이면 양끝이 $1$이다). $V_i$와 만나는 $\mathcal{D}_{k_i}$의 원소 전체의 집합을 $\mathcal{Q}_i$라 하면 덮개 수 (4)의 (iii)에 의해 $|\mathcal{Q}_i| \le 2^n$이고, 덮개 수 (4)의 (i)에 의해 $V_i \subseteq \bigcup \mathcal{Q}_i$이다. $\mathcal{Q} = \mathcal{Q}_1 \cup \dots \cup \mathcal{Q}_N$은 $\mathcal{D}$의 유한 부분집합이고 $K$를 덮는다. (4)의 (iii)과 가정에 의해
$$
\begin{aligned}
1 &\le \sum_{Q \in \mathcal{Q}} \mu(Q) \le \sum_{i=1}^{N} \sum_{Q \in \mathcal{Q}_i} \mu(Q) \\
&\le \sum_{i=1}^{N} 2^n c\,2^{-k_i s} \\
&\le 2^{n+s} c \sum_{i=1}^{N} \operatorname{dm}_s(V_i)
\end{aligned}
$$
이다. 따라서 $\mathscr{F}^s_\delta(K) \ge 1/(2^{n+s} c)$이고, 콤팩트 (2)의 (ii)와 차원 (2)의 (iii)에서 결론이 나온다.

**(5).** $t$에서의 값이 $te_1$인 함수는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응]]의 (2)에 의해 $\mathbb{R}$에서 $\mathbb{R}^1$로의 거리를 보존하는 전단사이고, 같은 항목의 (1)의 (iv)에 의해 $K^{*}$는 콤팩트이다. 측도와 차원이 같은 것은 [[hausdorff-measure-under-lipschitz-maps|립시츠·횔더 사상과 하우스도르프 측도]]의 (5)의 (iii)이다.
:::

## 예시와 반례

:::example[$[0, 1]$에 길이를 놓기]
$K = [0, 1]$이라 하고 $\mathbb{R}^1$의 $K^{*}$를 봅시다. $Q \in \mathcal{D}_k$가 $\{te_1 : 0 \le t < 1\}$에 포함되면 $\mu(Q) = 2^{-k}$, 아니면 $\mu(Q) = 0$으로 둡니다. 앞의 경우 $Q$에 포함되는 수준 $k + 1$의 정육면체 둘도 같은 집합에 포함되어 $2 \cdot 2^{-(k+1)} = 2^{-k}$이고, 뒤의 경우 $Q$는 그 집합과 서로소여서 그 안의 정육면체의 값도 모두 $0$입니다. 수준 $0$에서는 한 칸의 값만 $1$입니다. 그래서 $\mu$는 $K^{*}$ 위에 놓인 이진 질량이고, $s = 1$, $c = 1$, $k_0 = 0$으로 (3)을 쓰면 $\mathscr{H}^1([0, 1]) \ge \frac14$입니다.

실제 값은 [[hausdorff-measure-and-volume|길이·부피와의 비교]]의 (1)에 의해 $1$입니다. (3)의 상수는 가장 좋은 것이 아니지만, $\dim_{\mathrm H} [0, 1] \ge 1$을 얻는 데는 충분합니다.
:::

:::example[이진 전개에 질량을 놓기]
$S = \{1, 2\}$, $P = S^{\mathbb{N}}$이고 $\pi(x) = \sum_{i=1}^{\infty} (x_i - 1)2^{-i}$라 합시다. $\pi$의 값은 $[0, 1]$에 들고, 한 점의 주소가 둘일 때도 있습니다. $\frac12$의 주소는 $2111\cdots$과 $1222\cdots$입니다. 길이 $k$인 낱말 $u$마다 $p(u) = 2^{-k}$으로 두면 [[probability-on-infinite-sequences|무한 열 위의 확률]]의 (2)의 (ii)가 $\mu([u]) = 2^{-k}$인 확률 $\mu$를 줍니다.

$0 < r = \operatorname{diam} U < 1$이고 $2^{-k-1} < r \le 2^{-k}$이라 합시다. 길이 $k$인 낱말 $u$로 시작하는 열의 상은 길이가 $2^{-k}$인 닫힌구간 $[j2^{-k}, (j+1)2^{-k}]$ 하나에 들고, 낱말이 다르면 $j$도 다릅니다. $U$는 이런 구간 많아야 세 개와 만납니다. 번호의 차가 $3$ 이상인 두 구간의 점은 거리가 $2 \cdot 2^{-k}$ 이상이기 때문입니다. 그런 구간에 해당하는 낱말들의 기둥집합의 합집합을 $A$로 잡으면 $\mu(A) \le 3 \cdot 2^{-k} < 6r$이므로 (2)에 의해 $\mathscr{H}^1([0, 1]) \ge \frac16$입니다.
:::

:::counterexample[지름이 $0$인 열린집합을 잊으면]
$X = K = \{0\}$이라 합시다. $\mathcal{A} = \{\emptyset, K\}$이고 $\mu(K) = 1$입니다. $X$의 공집합이 아닌 열린집합은 $\{0\}$ 하나이고 지름이 $0$입니다. (1)의 가정을 "지름이 양수인 열린집합 $U$에서 $r = \operatorname{diam} U$일 때"로만 요구하면, 그런 $U$가 없으므로 모든 $s$와 $c$에서 가정이 성립합니다. 그러나 $0 < s$이면 $\mathscr{H}^s(K) = 0$입니다. (1)이 말하는 대로 모든 $0 < r < \delta_0$에서 요구하면 $1 \le c\,r^s$이 되어, $r$이 작을 때 가정이 깨집니다.
:::

:::counterexample[질량이 $K$ 위에 놓이지 않으면]
$\mathbb{R}^1$에서 $K = \{0\}$이고 $\mu$는 첫째 예의 이진 질량이라 합시다. 모든 $Q \in \mathcal{D}_k$에서 $\mu(Q) \le 2^{-k}$이지만 $\mathscr{H}^1(K) = 0$입니다. $\mu$는 $K$와 만나지 않는 정육면체에도 양의 값을 주므로 $K$ 위에 놓이지 않습니다. 이때 $K$를 덮는 정육면체 하나의 질량 $2^{-k}$은 $1$보다 작을 수 있어 (4)의 (iii)이 성립하지 않습니다.
:::

## 확인 질문

:::check[$\mathbb{R}^n$의 콤팩트 집합 $K$에 점이 하나뿐일 때, $K$ 위에 놓인 이진 질량은 몇 개인가?]
하나입니다. 수준마다 $K$와 만나는 정육면체는 하나뿐이고, (4)의 (ii)에 의해 그 값은 $1$이며 나머지의 값은 $0$입니다. 모든 $k$에서 값 $1$을 $c\,2^{-ks}$ 이하로 누르는 $c$는 $s = 0$일 때만 있습니다. 한 점의 차원이 $0$인 것과 맞습니다.
:::

:::check[(3)의 가정을 $k_0 = 5$ 이상인 수준에서만 확인했다. 결론의 상수가 나빠지는가?]
나빠지지 않습니다. 결론의 상수 $2^{n+s}c$에는 $k_0$이 없습니다. 하우스도르프 측도는 지름이 얼마든지 작은 덮개만 보아도 정해지므로 큰 정육면체의 질량은 상관이 없습니다.
:::

:::check[(2)에서 $\pi$가 전사가 아니어도 되는 까닭은?]
질량이 $\pi(P)$에만 놓였다고 보면 됩니다. $K$를 덮는 집합들은 $\pi(P)$도 덮으므로 $P$의 모든 점이 $A_1, \dots, A_N$ 가운데 하나에 듭니다. 증명에서 쓴 것은 이것뿐입니다.
:::
