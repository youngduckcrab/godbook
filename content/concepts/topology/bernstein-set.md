---
title: 완전집합과 베른슈타인 집합
title_en: "Perfect Sets and Bernstein Sets"
aliases: [완전집합, 베른슈타인 집합, perfect set, Bernstein set]
kind: theorem
field: topology
msc: ["03E15", "54H05", "03E25"]
level: undergrad
proof: full
summary: "실수의 공집합 아닌 닫힌집합 가운데 고립점이 없는 완전집합이 모두 실수 전체와 크기가 같고, 완전집합 전체의 집합도 실수 전체와 크기가 같다는 것을 선택 공리 없이 증명한다. ℝ 을 정렬할 수 있으면 모든 완전집합과 만나면서 어느 완전집합도 포함하지 않는 베른슈타인 집합이 있다."
requires: [open-set-in-metric-space, metric-space-examples, cluster-point-in-a-space, standard-topology-on-reals, comparing-cardinalities, equal-cardinality, well-ordered-set, neighborhood, open-and-closed-sets-of-reals, rationals-are-dense, rationals-are-countable, operations-on-countable-sets, injections-and-surjections-compared, recursion-theorem, power-of-a-real-number, geometric-sequence-limit, limit-of-sum-and-product, least-upper-bound-property, number-of-functions, reals-and-power-set-of-naturals, cantor-bernstein-theorem, cluster-point, order-type-in-a-hartogs-set, initial-ordinals, transfinite-recursion-theorem, chain-and-initial-segment, sums-and-finite-sequences-of-infinite-cardinals, section-of-a-surjection, well-order-gives-choice-function, consequences-of-cantor-bernstein, cantor-set-is-null]
sources:
  - ref: galicki-descriptive-set-theory
    loc: "1절 Bernstein sets, p.5; Definition 1.3.1 과 Example 1.2.15, p.9; Proposition 1.3.2, p.10"
    checked: original
    note: "출처는 비가산 닫힌집합마다 만나고 포함하지는 않는 집합을 베른슈타인 집합으로 정하고, 비가산 닫힌집합 전체를 실수의 크기의 서수로 번호 매겨 점을 두 개씩 고르는 초한 재귀로 만든다. 여기서는 비가산 닫힌집합 대신 완전집합으로 정했고, 고르는 점을 실수의 정렬의 최소 원소로 정했다. p.5 는 비가산 닫힌집합의 크기와 그 전체의 크기를 증명 없이 쓰고, Proposition 1.3.2 는 완전집합의 크기가 연속체와 같다는 것을 증명 없이 적는다. (1)이 뒤의 것이고 (2)가 전체의 크기이다. 완전집합의 정의는 출처의 Definition 1.3.1 과 같다."
  - ref: mathlib4-perfect-sets-and-bases
    loc: "Perfect.splitting, Topology/Perfect.lean:171; Perfect.small_diam_splitting, Perfect.exists_nat_bool_injection, Topology/MetricSpace/Perfect.lean:61, 78"
    checked: original
    note: "출처는 완비 거리공간의 공집합 아닌 완전집합에 0과 1의 무한 열 전체를 단사로 넣는다. 완전집합을 작은 두 완전집합으로 거듭 쪼개는 길이고, 쪼개는 두 집합은 선택 공리로 고른다. (1)은 실수에서 같은 길을 유리수 끝점의 구간으로 따라가며, 구간의 쌍을 번호로 정해 선택을 쓰지 않는다. 출처의 완전집합은 공집합이어도 된다."
  - ref: brendle-et-al-no-well-ordering-of-reals
    loc: "1절 p.1; Definition 2.1 (iv), p.2; Theorem 2.6, p.2–3"
    checked: original
    note: "출처의 정의는 비가산인 A 에 대하여 이 항목의 것과 같은 조건을 말한다. 출처는 F. Bernstein 이 1908년에 이런 집합을 만들었고 ℝ 의 정렬이 있다고 가정하면 얻을 수 있다고 적는다. 역사와 맥락의 근거이다. 출처의 Theorem 2.6 은 완전집합 전체에 번호를 매겨 초한 재귀로 점을 고르는 방법으로 베른슈타인 집합이면서 하멜 기저인 집합을 만든다. (4)의 증명과 같은 발상이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathbb{R}$에는 보통 거리와 보통 위상을 준다([[metric-space-examples|거리공간의 예]]의 (1), [[standard-topology-on-reals|거리위상의 기저와 실수의 보통 위상]]의 (5)). 닫힌집합은 [[open-set-in-metric-space|거리공간의 열린집합과 닫힌집합]], 고립점은 [[cluster-point-in-a-space|위상공간의 집적점]]의 것이다. 크기의 표기는 [[comparing-cardinalities|크기의 비교]]와 [[equal-cardinality|크기가 같다는 정의]], 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]]의 것이다.

**완전집합.** $P \subseteq \mathbb{R}$이 **완전집합**(perfect set)인 것은 정확히 $P$가 공집합이 아닌 닫힌집합이고 $P$의 고립점이 없을 때이다.

**베른슈타인 집합.** $B \subseteq \mathbb{R}$이 **베른슈타인 집합**(Bernstein set)인 것은 정확히 모든 완전집합 $P$에 대하여 $P \cap B \ne \emptyset$이고 $P - B \ne \emptyset$일 때이다.

다음이 성립한다.

1. (완전집합의 크기) $P$가 완전집합이면 $|P| = |\mathbb{R}|$이다.
2. (완전집합 전체의 크기) $\mathbb{R}$의 닫힌집합 전체의 집합과 완전집합 전체의 집합은 둘 다 $\mathbb{R}$과 크기가 같다.
3. (여집합) $B \subseteq \mathbb{R}$에 대하여 다음 셋은 서로 같다.
   - (가) $B$는 베른슈타인 집합이다.
   - (나) $\mathbb{R} - B$는 베른슈타인 집합이다.
   - (다) $B$도 $\mathbb{R} - B$도 완전집합을 포함하지 않는다.
4. (정렬이 주는 베른슈타인 집합) $\mathbb{R}$을 정렬할 수 있으면, $|B| = |\mathbb{R}|$이고 $|\mathbb{R} - B| = |\mathbb{R}|$인 베른슈타인 집합 $B$가 있다.

(1)–(3)에서는 $\mathbb{R}$을 정렬할 수 있다고 가정하지 않는다.
:::

:::english
We give $\mathbb{R}$ the standard metric and the standard topology. Closed sets, isolated points, the notation for sizes and well-orderability are as in the earlier entries.

**Perfect sets.** $P \subseteq \mathbb{R}$ is a **perfect set** if and only if $P$ is a nonempty closed set and has no isolated points.

**Bernstein sets.** $B \subseteq \mathbb{R}$ is a **Bernstein set** if and only if $P \cap B \ne \emptyset$ and $P - B \ne \emptyset$ for every perfect set $P$.

The following hold.

1. (The size of a perfect set) If $P$ is a perfect set, then $|P| = |\mathbb{R}|$.
2. (The size of the set of all perfect sets) The set of all closed subsets of $\mathbb{R}$ and the set of all perfect sets both have the same size as $\mathbb{R}$.
3. (Complements) For $B \subseteq \mathbb{R}$ the following three are equivalent.
   - (a) $B$ is a Bernstein set.
   - (b) $\mathbb{R} - B$ is a Bernstein set.
   - (c) Neither $B$ nor $\mathbb{R} - B$ contains a perfect set.
4. (A Bernstein set given by a well-order) If $\mathbb{R}$ is well-orderable, then there is a Bernstein set $B$ with $|B| = |\mathbb{R}|$ and $|\mathbb{R} - B| = |\mathbb{R}|$.

In (1)–(3), $\mathbb{R}$ is not assumed to be well-orderable.
:::

## 직관

완전집합의 점 가까이에는 언제나 같은 집합의 다른 점이 있습니다. 그래서 안쪽이 완전집합과 만나는 구간을 하나 잡으면, 그 안에서 완전집합과 만나는 더 작은 구간 두 개를 서로 떨어뜨려 잡을 수 있습니다. 둘 가운데 하나를 고르고, 그 안에서 또 둘을 만들고 하나를 고릅니다. 왼쪽과 오른쪽을 고른 무한한 기록마다 점 하나가 남고, 기록이 다르면 점도 다릅니다. 그런 기록이 이미 실수만큼 많습니다.

베른슈타인 집합은 완전집합마다 한 점은 갖고 한 점은 비워 두는 집합입니다. 완전집합을 한 줄로 세워 차례마다 새 점 두 개를 집어 하나는 $B$에, 하나는 바깥에 두기로 약속합니다. 차례가 오래 지나도 이미 쓴 점은 실수 전체보다 적고 완전집합은 실수만큼 크므로 새 점이 떨어지지 않습니다. 이 과정을 끝까지 하려면 완전집합을 한 줄로 세우는 순서와, 완전집합에서 점을 집는 규칙이 있어야 합니다. 둘 다 $\mathbb{R}$의 정렬이 줍니다.

## 증명

:::idea
(1)은 끝점이 유리수인 닫힌구간만 씁니다. 이런 구간은 가산 개이므로 구간의 쌍에 번호를 붙여 조건에 맞는 첫 번째 쌍을 고르면 선택 없이 구간을 거듭 쪼갤 수 있습니다. (2)는 닫힌집합을 그것과 만나지 않는 유리수 구간들로 기억합니다. (4)는 앞부분이 모두 $\mathbb{R}$보다 작은 정렬로 완전집합에 번호를 매기고 초한 재귀로 점을 두 개씩 고릅니다.
:::

:::hint
$x \in P$이고 $x$가 열린구간 $(p, q)$에 들면, 같은 열린구간에 $x$와 다른 $P$의 점이 있을까요?
:::

:::hint
(4)에서 $a$번째 차례 앞에서 고른 점은 얼마나 많을까요? 앞의 차례들의 집합 두 벌로 덮어 봅니다.
:::

:::proof
**1의 증명.** $P$를 완전집합이라 하자. 유리수 $p < q$에 대한 닫힌구간 $[p, q]$ 전체의 집합을 $\mathcal{I}$라 하고, $P \cap (p, q) \ne \emptyset$인 $[p, q] \in \mathcal{I}$ 전체의 집합을 $\mathcal{G}$라 하자. $[p, q]$의 길이는 $q - p$이다. $P$의 점 $x$를 잡고 $x - 1 < p < x < q < x + 1$인 유리수 $p$, $q$를 [[rationals-are-dense|유리수의 조밀성]]의 (2)로 잡으면 $[p, q] \in \mathcal{G}$이므로 $\mathcal{G} \ne \emptyset$이다.

*쪼개기.* $I = [p, q] \in \mathcal{G}$이면, $(p, q)$에 포함되고 서로소이며 길이가 $(q - p)/2$ 이하인 $I_0, I_1 \in \mathcal{G}$가 있음을 보인다. $x \in P \cap (p, q)$를 잡자. $(p, q)$는 열린집합이므로([[open-and-closed-sets-of-reals|실수의 열린집합과 닫힌집합의 예]]의 (1)) $x$의 [[neighborhood|근방]]이고, $x$는 $P$의 고립점이 아니므로 $P$의 집적점이다. 따라서 $x' \in P \cap (p, q)$이고 $x' \ne x$인 $x'$이 있다. 둘의 이름을 바꾸어 $x < x'$이라 해도 된다.
$$
\begin{aligned}
\delta = \min\Bigl\{&x - p,\ q - x', \\
&\frac{x' - x}{3},\ \frac{q - p}{4}\Bigr\}
\end{aligned}
$$
라 하면 $\delta > 0$이다. 유리수 $p_0$, $q_0$, $p_1$, $q_1$을
$$
\begin{gathered}
x - \delta < p_0 < x < q_0 < x + \delta, \\
x' - \delta < p_1 < x' < q_1 < x' + \delta
\end{gathered}
$$
이게 잡고 $I_0 = [p_0, q_0]$, $I_1 = [p_1, q_1]$이라 하자. 안쪽에 각각 $x$와 $x'$이 있으므로 둘 다 $\mathcal{G}$의 원소이다. 길이는 $2\delta$보다 작고 $2\delta \le (q - p)/2$이다. $p \le x - \delta < p_0$이고 $q_1 < x' + \delta \le q$이며, $x' - x \ge 3\delta$이므로 $q_0 < x + \delta < x' - \delta < p_1$이다. 따라서 $I_0$과 $I_1$은 서로소이고 $(p, q)$에 포함된다.

*쌍을 하나로 정하기.* $[p, q]$에 $(p, q) \in \mathbb{Q} \times \mathbb{Q}$를 대응시키는 함수가 단사이고 $\mathbb{Q} \times \mathbb{Q}$가 가산이므로([[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (6)) $\mathcal{I}$와 $\mathcal{I} \times \mathcal{I}$는 가산이고([[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (2), (3)), 단사 $\theta : \mathcal{I} \times \mathcal{I} \to \mathbb{N}$이 있다([[injections-and-surjections-compared|단사와 전사로 크기 비교하기]]의 (5)). $I \in \mathcal{G}$에 대하여 위의 조건을 만족하는 $(I_0, I_1)$ 가운데 $\theta$의 값이 가장 작은 것을 $(L_0(I), L_1(I))$라 하자. 이렇게 함수 $L_0, L_1 : \mathcal{G} \to \mathcal{G}$가 정해진다. $J \in \mathcal{G}$를 하나 잡고 그 길이를 $\ell$이라 하자.

*열마다 점 하나.* $s \in \{0, 1\}^{\mathbb{N}}$이라 하자([[number-of-functions|함수의 개수]]의 기호). [[recursion-theorem|재귀 정리]]에 의해 $K^s_1 = J$이고 모든 자연수 $n$에서 $K^s_{n+1} = L_{s(n)}(K^s_n)$인 $\mathcal{G}$의 원소의 열 $(K^s_n)$이 정확히 하나 있다. $K^s_n = [p^s_n, q^s_n]$으로 쓰면 $K^s_{n+1} \subseteq K^s_n$이고 $K^s_n$의 길이는 $\ell\,(1/2)^{n-1}$ 이하이다. $m \ge n$이면 $p^s_m < q^s_m \le q^s_n$이고, $m < n$이면 $p^s_m \le p^s_n < q^s_n$이므로, 모든 $q^s_n$은 $\{p^s_m : m \in \mathbb{N}\}$의 상계이다. [[least-upper-bound-property|최소상계 성질]]에 의해
$$
c(s) = \sup\{p^s_m : m \in \mathbb{N}\}
$$
이 있고, 모든 $n$에서 $p^s_n \le c(s) \le q^s_n$, 곧 $c(s) \in K^s_n$이다.

$c(s) \in P$임을 보인다. 아니라면 [[open-set-in-metric-space|거리공간의 열린집합과 닫힌집합]]의 (3)에 의해, $|t - c(s)| < r$인 $t \in P$가 하나도 없는 실수 $r > 0$이 있다. $\ell\,(1/2)^{n-1} = 2\ell\,(1/2)^n$이므로([[power-of-a-real-number|실수의 거듭제곱]]) 이것을 $n$번째 항으로 하는 수열은 $0$으로 수렴한다([[geometric-sequence-limit|등비수열의 극한]]의 (1), [[limit-of-sum-and-product|극한의 사칙연산]]의 (5)). 따라서 길이가 $r$보다 작은 $K^s_n$이 있다. $K^s_n \in \mathcal{G}$이므로 $K^s_n$에는 $P$의 점 $t$가 있고, $t$와 $c(s)$가 모두 $K^s_n$에 들므로 $|t - c(s)| < r$이다. 이것은 모순이다.

*단사.* $s \ne s'$이라 하고 $s(n) \ne s'(n)$인 가장 작은 $n$을 잡자. $m < n$이면 $s(m) = s'(m)$이므로 귀납법에 의해 $K^s_n = K^{s'}_n$이다. 이 구간을 $I$라 하면 $K^s_{n+1}$과 $K^{s'}_{n+1}$은 $L_0(I)$와 $L_1(I)$ 가운데 서로 다른 둘이므로 서로소이다. $c(s) \in K^s_{n+1}$이고 $c(s') \in K^{s'}_{n+1}$이므로 $c(s) \ne c(s')$이다. 곧 $c : \{0, 1\}^{\mathbb{N}} \to P$는 단사이다.

[[reals-and-power-set-of-naturals|실수 전체와 자연수의 멱집합의 크기]]의 (3)에 의해 $|\mathbb{R}| = |\{0, 1\}^{\mathbb{N}}|$이므로 $|\mathbb{R}| \le |P|$이고, $P \subseteq \mathbb{R}$이므로 $|P| \le |\mathbb{R}|$이다. [[cantor-bernstein-theorem|칸토어–베른슈타인 정리]]에 의해 $|P| = |\mathbb{R}|$이다.

**2의 증명.** 닫힌집합 전체의 집합을 $\mathcal{C}$, 완전집합 전체의 집합을 $\mathcal{Q}$라 하자. $\mathcal{Q} \subseteq \mathcal{C}$이다. [[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (6)의 전사 $\mathbb{N} \to \mathbb{Q} \times \mathbb{Q}$의 $n$에서의 값을 순서쌍 $(p_n, q_n)$으로 쓴다. $F \in \mathcal{C}$에 대하여, $p_n < q_n$이고 $F$가 열린구간 $(p_n, q_n)$과 만나지 않는 $n \in \mathbb{N}$ 전체의 집합을 $N(F)$라 하자.

$F, F' \in \mathcal{C}$이고 $F \ne F'$이라 하자. 이름을 바꾸어 $x \in F - F'$이 있다고 해도 된다. $F'$이 닫힌집합이므로 $|t - x| < r$인 $t \in F'$이 하나도 없는 $r > 0$이 있다. $x - r < p < x < q < x + r$인 유리수 $p$, $q$를 잡고 $p_n = p$, $q_n = q$인 $n$을 잡으면, $n \in N(F')$이고 $x \in F$이므로 $n \notin N(F)$이다. 따라서 $N : \mathcal{C} \to \mathscr{P}(\mathbb{N})$은 단사이고
$$
|\mathcal{Q}| \le |\mathcal{C}| \le |\mathscr{P}(\mathbb{N})| = |\mathbb{R}|
$$
이다([[reals-and-power-set-of-naturals|실수 전체와 자연수의 멱집합의 크기]]의 (3)).

$x \in \mathbb{R}$이면 닫힌구간 $[x, x + 1]$은 공집합이 아닌 닫힌집합이고, 구간의 모든 점은 그 구간의 집적점이므로([[cluster-point|집적점]]의 (6), [[cluster-point-in-a-space|위상공간의 집적점]]의 (8)) 완전집합이다. $x$는 이 구간의 최솟값이므로 $x$에 $[x, x + 1]$을 대응시키는 함수 $\mathbb{R} \to \mathcal{Q}$는 단사이다. 따라서 $|\mathbb{R}| \le |\mathcal{Q}|$이고, 칸토어–베른슈타인 정리에 의해 $|\mathcal{Q}| = |\mathcal{C}| = |\mathbb{R}|$이다.

**3의 증명.** $B' = \mathbb{R} - B$라 하면 $P - B = P \cap B'$이고 $P \cap B = P - B'$이다. 따라서 (가)와 (나)는 같은 조건이다. $P - B = \emptyset$인 것은 정확히 $P \subseteq B$일 때이고, $P \cap B = \emptyset$인 것은 정확히 $P \subseteq B'$일 때이므로 (가)와 (다)도 같은 조건이다.

**4의 증명.** $\sqsubseteq$를 $\mathbb{R}$ 위의 정렬 순서라 하고, $E \subseteq \mathbb{R}$이 공집합이 아니면 $\sqsubseteq$에 관한 $E$의 최소 원소를 $\min_{\sqsubseteq} E$로 쓴다.

*번호.* $\operatorname{card}_{\mathbb{R}}$는 [[initial-ordinals|초기 서수와 기수]]의 것이고 $H(\mathbb{R})_{\prec \alpha}$는 [[order-type-in-a-hartogs-set|순서형과 서수]]의 것이다. $\kappa = \operatorname{card}_{\mathbb{R}}(\mathbb{R})$이라 하고 $M = H(\mathbb{R})_{\prec \kappa}$라 하자. [[initial-ordinals|초기 서수와 기수]]의 (1)에 의해 $|M| = |\mathbb{R}|$이고 $\kappa$는 기수이다. $a \in M$이면 $M_{\prec a} = H(\mathbb{R})_{\prec a}$이고, 같은 항목의 (4)에 의해 $|M_{\prec a}| < |M|$이다. (2)에 의해 $M$에서 $\mathcal{Q}$로의 전단사가 있다. 하나를 잡아 $a \in M$에서의 값을 $P_a$로 쓴다.

*재귀.* 정의역이 $M$의 시작 마디 $S$인 함수 $h : S \to \mathbb{R} \times \mathbb{R}$에 대하여, 값 $h(b)$($b \in S$)의 첫째 성분이거나 둘째 성분인 실수 전체의 집합을 $E(h)$라 하자. $S \ne M$이면 $a = \min(M - S)$에 대하여 $S = M_{\prec a}$이다([[chain-and-initial-segment|사슬과 시작 마디]]의 (8)). 이때 $P_a - E(h)$에 서로 다른 두 원소가 있으면
$$
\begin{aligned}
u &= \min\nolimits_{\sqsubseteq} (P_a - E(h)), \\
v &= \min\nolimits_{\sqsubseteq} (P_a - E(h) - \{u\})
\end{aligned}
$$
로 두고 $G(h) = (u, v)$라 하고, 그 밖의 경우에는 $G(h) = (0, 0)$이라 하자. [[transfinite-recursion-theorem|초한 재귀 정리]]에 의해 모든 $a \in M$에서 $\Psi(a) = G(\Psi|_{M_{\prec a}})$인 함수 $\Psi : M \to \mathbb{R} \times \mathbb{R}$이 있다. $\Psi(a) = (x_a, y_a)$로 쓰고
$$
E_a = \{x_b : b \prec a\} \cup \{y_b : b \prec a\}
$$
라 하면 $E_a = E(\Psi|_{M_{\prec a}})$이다.

*점이 모자라지 않는다.* $a \in M$이고 $S = M_{\prec a}$라 하자. $U = (S \times \{0\}) \cup (S \times \{1\})$이라 하면 $|S| < |M|$이고 $M$은 정렬할 수 있는 무한집합이므로([[reals-and-power-set-of-naturals|실수 전체와 자연수의 멱집합의 크기]]의 (4)) [[sums-and-finite-sequences-of-infinite-cardinals|무한 기수의 합과 곱과 유한열]]의 (4)에 의해 $|U| < |M|$이다. $(b, 0)$을 $x_b$로, $(b, 1)$을 $y_b$로 보내는 함수는 $U$에서 $E_a$로의 전사이다. $U$는 정렬할 수 있으므로([[well-ordered-set|정렬집합]]의 (5)의 (iv)) 선택함수, 곧 $U$의 공집합이 아닌 부분집합마다 그 원소 하나를 주는 함수를 갖고([[well-order-gives-choice-function|정렬할 수 있는 집합의 선택함수]]의 (1)), [[section-of-a-surjection|전사의 오른쪽 역과 선택함수]]의 (1)에 의해 $|E_a| \le |U|$이다. 따라서 $|E_a| < |\mathbb{R}|$이다([[consequences-of-cantor-bernstein|칸토어–베른슈타인 정리의 따름]]의 (4)).

(1)에 의해 $|P_a| = |\mathbb{R}|$이고 $|P_a \cap E_a| \le |E_a|$이므로 $|P_a \cap E_a| < |P_a|$이다. [[sums-and-finite-sequences-of-infinite-cardinals|무한 기수의 합과 곱과 유한열]]의 (5)를 정렬할 수 있는 무한집합 $P_a$에 쓰면 $|P_a - E_a| = |P_a| = |\mathbb{R}|$이다. 특히 $P_a - E_a$에는 서로 다른 두 원소가 있다. 따라서 모든 $a \in M$에서 $x_a$와 $y_a$는 $P_a - E_a$의 서로 다른 두 원소이다. 이것을 (라)라 부른다.

*베른슈타인 집합.* $B = \{x_a : a \in M\}$이라 하자. $b \prec a$이면 $x_b, y_b \in E_a$이므로 (라)에 의해 $x_a$와 $y_a$는 둘 다 $x_b$, $y_b$와 다르다. 따라서 $a, b \in M$이고 $a \ne b$이면 $x_a \ne x_b$, $y_a \ne y_b$, $y_a \ne x_b$이다. (라)에 의해 $y_a \ne x_a$이기도 하므로 어느 $y_a$도 $B$의 원소가 아니다.

$P$가 완전집합이면 $P = P_a$인 $a \in M$이 있고, $x_a \in P \cap B$이고 $y_a \in P - B$이다. 따라서 $B$는 베른슈타인 집합이다. $a$에 $x_a$를 대응시키는 함수와 $a$에 $y_a$를 대응시키는 함수는 각각 $M$에서 $B$로, $M$에서 $\mathbb{R} - B$로의 단사이므로 $|\mathbb{R}| \le |B|$이고 $|\mathbb{R}| \le |\mathbb{R} - B|$이다. 두 집합은 $\mathbb{R}$의 부분집합이므로 칸토어–베른슈타인 정리에 의해 $|B| = |\mathbb{R}|$이고 $|\mathbb{R} - B| = |\mathbb{R}|$이다.
:::

## 예시와 반례

:::example[칸토어 집합]
[[cantor-set-is-null|칸토어의 삼분 집합]] $C$는 완전집합입니다. 그 항목의 (7)에 의해 닫힌집합이고, (3)에 의해 공집합이 아닙니다. $x \in C$이면 $n$마다 $x$는 길이가 $\left(\tfrac{1}{3}\right)^n$인 $n$단계의 구간에 들고, 그 구간의 서로 다른 두 끝점이 (3)에 의해 $C$의 원소입니다. 둘 가운데 하나는 $x$가 아니므로 $x$ 가까이에 $C$의 다른 점이 있고, $x$는 고립점이 아닙니다. $C$를 만들 때 구간마다 남기는 왼쪽 삼분의 일과 오른쪽 삼분의 일이 (1)의 증명의 $L_0$, $L_1$과 같은 구실을 합니다. $C$는 영집합이지만 (1)에 의해 $|C| = |\mathbb{R}|$입니다.
:::

:::counterexample[닫힌집합이지만 완전집합이 아닌 것]
$\mathbb{Z}$는 닫힌집합이지만 모든 점이 고립점이므로 완전집합이 아니고, 크기도 $\mathbb{R}$과 다릅니다. $[0, 1] \cup \{2\}$는 $\mathbb{R}$과 크기가 같은 닫힌집합이지만 $2$가 고립점이므로 완전집합이 아닙니다. (1)의 역은 성립하지 않습니다.
:::

:::counterexample[고립점이 없지만 닫혀 있지 않은 것]
$\mathbb{Q}$에는 고립점이 없습니다. 그러나 $\mathbb{Q}$는 닫힌집합이 아니고 가산입니다. (1)의 증명에서 구간을 쪼개는 일은 $\mathbb{Q}$에서도 되지만, 마지막에 남는 실수 $c(s)$가 $\mathbb{Q}$에 든다는 것을 말할 수 없습니다. 그 단계에서 닫힌집합이라는 가정을 씁니다.
:::

:::counterexample[닫힌구간을 포함하는 집합]
$B$가 닫힌구간 $[a, b]$를 포함하면 $[a, b]$가 완전집합이므로 (3)에 의해 $B$는 베른슈타인 집합이 아닙니다. $\mathbb{R} - B$가 닫힌구간을 포함해도 마찬가지입니다. 그래서 구간들의 유한한 합집합처럼 쉽게 적을 수 있는 집합은 베른슈타인 집합이 아닙니다.
:::

## 역사와 맥락

브렌들레 등의 논문은 베른슈타인이 1908년에 자신도 여집합도 완전집합을 포함하지 않는 실수의 집합을 만들었고, 그런 집합은 실수의 정렬이 있다고 가정하면 얻을 수 있다고 적습니다. 갈리츠키의 글은 베른슈타인 집합이 르베그 가측이 아니라는 것을 예로 듭니다. 이 항목은 가측성을 다루지 않습니다.

## 확인 질문

:::check[(1)의 증명에서 $\theta$의 값이 가장 작은 쌍을 고르는 까닭은 무엇인가?]
조건에 맞는 쌍 $(I_0, I_1)$은 많고, 구간을 한없이 쪼개려면 $I$마다 하나를 정하는 함수가 있어야 하기 때문입니다. 끝점을 유리수로 제한하면 쌍에 자연수 번호를 붙일 수 있으므로 "번호가 가장 작은 것"이라는 규칙으로 함수를 정할 수 있습니다.
:::

:::check[(4)에서 $\mathbb{R}$의 정렬은 어디에 쓰이는가?]
세 곳입니다. $\operatorname{card}_{\mathbb{R}}(\mathbb{R})$을 정해 앞부분이 모두 $\mathbb{R}$보다 작은 번호 집합 $M$을 만들 때, $P_a - E_a$에서 점을 $\min_{\sqsubseteq}$으로 고를 때, 그리고 $E_a$를 빼고도 $P_a$에 점이 남는다는 크기 계산에서 씁니다.
:::
