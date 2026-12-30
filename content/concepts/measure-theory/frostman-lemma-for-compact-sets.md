---
title: 콤팩트 집합의 프로스트만 보조정리
title_en: Frostman's Lemma for Compact Sets
aliases: [프로스트만 보조정리, 이진 함량, Frostman's lemma, dyadic content]
kind: theorem
field: measure-theory
msc: ["28A78"]
level: undergrad
summary: "ℝⁿ 의 콤팩트 집합의 s차원 하우스도르프 측도가 양수이면, 한 변이 2⁻ᵏ 인 이진 정육면체의 질량이 2⁻ᵏˢ 의 상수배를 넘지 않는 이진 질량이 그 집합 위에 놓임을 증명한다. 질량과 상수는 집합과 s만으로 식으로 정해진다."
requires: [set, subset, function, finite-set, number-of-elements-is-unique, sum-over-a-finite-set, mathematical-induction, well-ordering-principle, order-properties-of-reals, upper-bound-and-supremum, infimum-exists, maximum-of-finite-set, real-power, geometric-sequence-limit, compact-space, compact-metric-closed-and-bounded, diameter, euclidean-metric-on-rn, heine-borel-in-rn, extended-nonnegative-reals, covering-number-at-a-scale, hausdorff-measure, hausdorff-measure-of-compact-sets, hausdorff-dimension, mass-distribution-principle]
proof: full
sources:
  - ref: lima-moreira-marstrand
    loc: "2.2절의 성질 (4)와 Definition 2.4, Lemma 3.1 (모두 p.4)"
    checked: original
    note: "출처의 Lemma 3.1 은 평면의 보렐집합 K 에 대하여, 공 안의 측도가 반지름의 거듭제곱으로 눌리는 부분집합이 있다고 적고 증명은 적지 않는다. 덮개를 이진 정사각형의 덮개로 바꾸는 방법은 2.2절에 있다. 이 항목은 콤팩트 집합과 이진 질량으로 진술을 바꾸었고, 이진 함량을 쓰는 (1)–(4)의 증명은 이 사이트에서 썼다."
  - ref: david-weierstrass-box-dimension
    loc: "머리말 (p.2)"
    checked: original
    note: "출처는 그래프의 차원을 구하는 앞선 연구의 한 방법이 프로스트만 보조정리를 쓴다고 이름만 적는다. 그 방법은 처음에 하우스도르프 차원을 구하려고 만든 것이라고 한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$은 자연수이고, $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 수준 $k$의 이진 정육면체의 집합 $\mathcal{D}_k$는 [[covering-number-at-a-scale|눈금마다의 덮개 수]]의 것이고, 이진 정육면체 전체의 집합 $\mathcal{D}$, 이진 질량, 이진 질량이 집합 위에 놓인다는 말은 [[mass-distribution-principle|질량 분포 원리]]의 것이다. 하우스도르프 측도 $\mathscr{H}^s$는 [[hausdorff-measure]]의 것이고 하우스도르프 차원 $\dim_{\mathrm H}$는 [[hausdorff-dimension]]의 것이며, 콤팩트 부분집합은 [[compact-space]]의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. $Q \in \mathcal{D}_k$에 포함되는 $\mathcal{D}_{k+1}$의 원소 $2^n$개를 $Q$의 **자식**(child)이라 한다. $K$는 $\mathbb{R}^n$의 콤팩트 부분집합이고 $s$는 $0$ 이상인 실수이다.

**이진 함량.** $Q \in \mathcal{D}$라 하자. 모든 원소가 $Q$에 포함되고 $Q \cap K \subseteq \bigcup \mathcal{P}$인 $\mathcal{D}$의 유한 부분집합 $\mathcal{P}$를 $Q \cap K$의 **이진 덮개**라 한다. $Q \cap K = \emptyset$이면 $\mathcal{P} = \emptyset$이어도 된다. $P \in \mathcal{D}$의 수준을 $k(P)$로 쓴다. $Q \cap K$의 모든 이진 덮개 $\mathcal{P}$에 대한 $\sum_{P \in \mathcal{P}} 2^{-k(P)s}$의 하한을 $M_{K,s}(Q)$로 쓰고, $Q$에서의 $K$의 $s$차원 **이진 함량**(dyadic content)이라 한다. $\{Q\}$가 이진 덮개이고 합은 모두 $0$ 이상이므로 이것은 실수 하나로 정해진다. 또 $K$와 만나는 $\mathcal{D}_0$의 원소는 유한 개이므로
$$
T_{K,s} = \sum_{\substack{Q \in \mathcal{D}_0 \\ Q \cap K \ne \emptyset}} M_{K,s}(Q)
$$
는 실수이다.

다음이 성립한다.

1. (이진 함량의 식) $k$가 $0$ 이상인 정수이고 $Q \in \mathcal{D}_k$라 하자. $Q$의 자식 $Q'$ 전체에 걸친 $M_{K,s}(Q')$의 합을 $\sigma_{K,s}(Q)$로 쓴다.
   - (i) $0 \le M_{K,s}(Q) \le 2^{-ks}$이고, $Q \cap K = \emptyset$이면 $M_{K,s}(Q) = 0$이다.
   - (ii) $M_{K,s}(Q) \le \sigma_{K,s}(Q)$이다. $Q \cap K \ne \emptyset$이면
     $$
     \begin{aligned}
     &M_{K,s}(Q) \\
     &\quad = \min\{2^{-ks},\ \sigma_{K,s}(Q)\}
     \end{aligned}
     $$
     이다.
2. (하우스도르프 측도와의 비교)
   - (i) $T_{K,s} \le 2^{n+s} \mathscr{H}^s(K)$이다.
   - (ii) $T_{K,s} = 0$인 것은 정확히 $\mathscr{H}^s(K) = 0$일 때이다.
3. (**프로스트만 보조정리**, Frostman's lemma) $\mathscr{H}^s(K) > 0$이라 하자. 함수 $\mu_{K,s} : \mathcal{D} \to \mathbb{R}$를 다음과 같이 정한다.
   - $Q \in \mathcal{D}_0$이면 $\mu_{K,s}(Q) = M_{K,s}(Q)/T_{K,s}$이다.
   - $Q \in \mathcal{D}_k$에서 값이 정해졌고 $Q'$이 $Q$의 자식이면, $\sigma_{K,s}(Q) > 0$일 때
     $$
     \begin{aligned}
     &\mu_{K,s}(Q') \\
     &\quad = \mu_{K,s}(Q)\,\frac{M_{K,s}(Q')}{\sigma_{K,s}(Q)}
     \end{aligned}
     $$
     이고, $\sigma_{K,s}(Q) = 0$일 때 $\mu_{K,s}(Q') = 0$이다.

   그러면 $\mu_{K,s}$는 $K$ 위에 놓인 이진 질량이고, $0$ 이상인 모든 정수 $k$와 모든 $Q \in \mathcal{D}_k$에서
   $$
   \begin{aligned}
   \mu_{K,s}(Q) &\le \frac{M_{K,s}(Q)}{T_{K,s}} \\
   &\le \frac{1}{T_{K,s}}\, 2^{-ks}
   \end{aligned}
   $$
   이다. $\mu_{K,s}$와 상수 $1/T_{K,s}$은 $K$와 $s$만으로 위의 식으로 정해진다. 그래서 $\mathscr{H}^s(K) > 0$인 여러 $s$에 대하여 $\mu_{K,s}$를 한꺼번에 쓸 수 있다.
4. (동치와 차원) 다음 둘은 서로 같은 말이다.
   - (a) $\mathscr{H}^s(K) > 0$이다.
   - (b) $K$ 위에 놓인 이진 질량 $\mu$와 양의 실수 $c$가 있어, $0$ 이상인 모든 정수 $k$와 모든 $Q \in \mathcal{D}_k$에서 $\mu(Q) \le c\,2^{-ks}$이다.

   $K \ne \emptyset$이면 $\dim_{\mathrm H} K$는 (b)가 성립하는 $0$ 이상인 실수 $s$ 전체의 집합의 상한이고, 그 집합은 $0$을 원소로 갖는다.
:::

:::english
Let $K$ be a compact subset of $\mathbb{R}^n$ and $s \ge 0$. The $2^n$ elements of $\mathcal{D}_{k+1}$ contained in $Q \in \mathcal{D}_k$ are the **children** of $Q$. For $Q \in \mathcal{D}$, a **dyadic cover** of $Q \cap K$ is a finite set $\mathcal{P}$ of dyadic cubes contained in $Q$ with $Q \cap K \subseteq \bigcup \mathcal{P}$ (possibly empty when $Q \cap K = \emptyset$). The **dyadic content** $M_{K,s}(Q)$ is the infimum of $\sum_{P \in \mathcal{P}} 2^{-k(P)s}$ over all dyadic covers, where $k(P)$ is the level of $P$. Let $T_{K,s}$ be the (finite) sum of $M_{K,s}(Q)$ over the $Q \in \mathcal{D}_0$ meeting $K$.

1. For $Q \in \mathcal{D}_k$ let $\sigma_{K,s}(Q)$ be the sum of $M_{K,s}(Q')$ over the children $Q'$ of $Q$.
   - (i) $0 \le M_{K,s}(Q) \le 2^{-ks}$, and $M_{K,s}(Q) = 0$ if $Q \cap K = \emptyset$.
   - (ii) $M_{K,s}(Q) \le \sigma_{K,s}(Q)$, and $M_{K,s}(Q) = \min\{2^{-ks}, \sigma_{K,s}(Q)\}$ if $Q \cap K \ne \emptyset$.
2. (i) $T_{K,s} \le 2^{n+s} \mathscr{H}^s(K)$. (ii) $T_{K,s} = 0$ exactly when $\mathscr{H}^s(K) = 0$.
3. (**Frostman's lemma**) Let $\mathscr{H}^s(K) > 0$. Define $\mu_{K,s}(Q) = M_{K,s}(Q)/T_{K,s}$ for $Q \in \mathcal{D}_0$, and for a child $Q'$ of $Q$ put $\mu_{K,s}(Q') = \mu_{K,s}(Q) M_{K,s}(Q')/\sigma_{K,s}(Q)$ if $\sigma_{K,s}(Q) > 0$ and $\mu_{K,s}(Q') = 0$ if $\sigma_{K,s}(Q) = 0$. Then $\mu_{K,s}$ is a dyadic mass carried by $K$, and $\mu_{K,s}(Q) \le M_{K,s}(Q)/T_{K,s} \le 2^{-ks}/T_{K,s}$ for all $k \ge 0$ and $Q \in \mathcal{D}_k$. Both $\mu_{K,s}$ and the constant $1/T_{K,s}$ are given by explicit formulas in $K$ and $s$ alone, so they may be used for many values of $s$ at once.
4. The following are equivalent: (a) $\mathscr{H}^s(K) > 0$; (b) there are a dyadic mass $\mu$ carried by $K$ and $c > 0$ with $\mu(Q) \le c\,2^{-ks}$ for all $k \ge 0$ and $Q \in \mathcal{D}_k$. If $K \ne \emptyset$, then $\dim_{\mathrm H} K$ is the supremum of the set of all $s \ge 0$ satisfying (b), and this set contains $0$.
:::

## 직관

[[mass-distribution-principle|질량 분포 원리]]는 질량을 잘 놓으면 차원의 하한이 나온다고 말합니다. 그렇다면 하한이 참일 때 그것을 증명해 줄 질량이 늘 있을까요? 콤팩트 집합에서는 있다는 것이 프로스트만 보조정리입니다. 질량 분포 원리는 운이 좋을 때만 통하는 요령이 아니라, 콤팩트 집합의 차원을 정확히 잡아내는 방법입니다.

질량을 어떻게 놓아야 할까요? 정육면체 $Q$에는 $2^{-ks}$보다 많이 줄 수 없습니다. 그런데 $Q$ 안의 집합이 성기면 $2^{-ks}$도 너무 많습니다. $Q \cap K$를 작은 정육면체들로 싸게 덮을 수 있다면 $Q$는 그 값보다 많이 받을 수 없습니다. 작은 정육면체들이 저마다 받을 수 있는 양의 합이 그 값이기 때문입니다. 그래서 $Q$가 받을 수 있는 한도는 가장 싼 이진 덮개의 값, 곧 이진 함량 $M_{K,s}(Q)$입니다.

(1)의 식은 이 한도가 어떻게 정해지는지 말합니다. 통째로 덮는 값 $2^{-ks}$과 자식들의 한도의 합 가운데 작은 쪽입니다. 그러니 부모가 한도까지 받아도 자식들이 나누어 받을 자리가 모자라지 않습니다. 위에서부터 자식들의 한도에 비례하여 나누어 주면 누구도 한도를 넘지 않습니다. (3)의 식이 이 나누기입니다.

출발점의 총량은 $T_{K,s}$입니다. 이것이 $0$이면 나누어 줄 것이 없습니다. (2)는 $T_{K,s}$가 $0$이 되는 것이 꼭 하우스도르프 측도가 $0$일 때임을 말합니다. $T_{K,s}$는 측도 자체가 아닙니다. 측도가 $\infty$여도 $T_{K,s}$는 실수입니다.

## 증명

:::idea
이진 정육면체로만 덮는 값의 하한 $M_{K,s}$를 만든다. 이것은 부모의 값이 자식들의 값의 합을 넘지 않는 함수이다. 총량을 $1$로 맞추고 자식들에게 $M_{K,s}$에 비례하여 나누어 주면, 부모의 몫이 한도 이하일 때 자식의 몫도 한도 이하이다.
:::

:::hint
$Q$ 자신이 들지 않은 이진 덮개의 원소는 모두 $Q$의 자식 하나에 포함된다. 그래서 자식마다의 이진 덮개로 쪼갤 수 있다.
:::

:::hint
$\sigma_{K,s}(Q) = 0$이면 $M_{K,s}(Q) = 0$이고, 한도가 $0$인 $Q$는 이미 질량 $0$을 받았다. 그래서 자식에게 모두 $0$을 주어도 합이 맞는다.
:::

:::proof
"측도 (n)"은 [[hausdorff-measure]]의 번호, "콤팩트 (n)"은 [[hausdorff-measure-of-compact-sets|콤팩트 집합의 하우스도르프 측도에 관한 정리]]의 번호, "덮개 수 (n)"은 [[covering-number-at-a-scale|눈금마다의 덮개 수]]의 번호, "유한 합 (n)"은 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호, "질량 (n)"은 [[mass-distribution-principle|질량 분포 원리]]의 번호이다. $K$와 $s$가 정해져 있으므로 $M_{K,s}$, $T_{K,s}$, $\sigma_{K,s}$, $\mu_{K,s}$를 $M$, $T$, $\sigma$, $\mu$로 줄여 쓴다. $\mathcal{D}$의 유한 부분집합 $\mathcal{P}$에 대하여 $v(\mathcal{P}) = \sum_{P \in \mathcal{P}} 2^{-k(P)s}$로 둔다.

수준 $k(P)$가 정해지는 것은 덮개 수 (6)의 (i)이다. $K$는 [[heine-borel-in-rn|하이네–보렐 정리]]의 3에 의해 유계이므로 $K$와 만나는 $\mathcal{D}_0$의 원소가 유한 개인 것은 덮개 수 (4)의 (ii)이다. $P, Q \in \mathcal{D}$이고 $P \subseteq Q$이면 $k(Q) \le k(P)$이다. $k(P) < k(Q)$이면 만나는 두 정육면체에 덮개 수 (6)의 (ii)를 써서 $Q \subseteq P$, 곧 $P = Q$를 얻고 이것은 (6)의 (i)에 어긋나기 때문이다. 같은 까닭으로 $P \subseteq Q$이고 $k(P) = k(Q)$이면 $P = Q$이다.

**(1).** (i) 합 $v(\mathcal{P})$는 모두 $0$ 이상이고 $\{Q\}$가 이진 덮개이므로 $0 \le M(Q) \le 2^{-ks}$이다. 하한은 [[infimum-exists]]의 4에 의해 있다. $Q \cap K = \emptyset$이면 $\emptyset$이 이진 덮개이고 $v(\emptyset) = 0$이므로 $M(Q) = 0$이다.

(ii) $\varepsilon$을 양의 실수라 하자. $Q$의 자식 $Q'$은 유한 개이므로, 자식마다 $v(\mathcal{P}_{Q'}) \le M(Q') + 2^{-n}\varepsilon$인 $Q' \cap K$의 이진 덮개 $\mathcal{P}_{Q'}$을 한꺼번에 잡을 수 있다. $Q$는 자식들의 합집합이므로(덮개 수 (6)의 (iii)) $\mathcal{P}_{Q'}$들의 합집합 $\mathcal{P}$는 $Q \cap K$의 이진 덮개이다. $\mathcal{P}$ 위의 합은 $\mathcal{P}_{Q'}$ 위의 합들의 합 이하이므로 $M(Q) \le v(\mathcal{P}) \le \sigma(Q) + \varepsilon$이다. $\varepsilon$이 임의이므로 $M(Q) \le \sigma(Q)$이다.

$Q \cap K \ne \emptyset$이라 하자. (i)과 방금 보인 것에 의해 $M(Q)$는 $2^{-ks}$과 $\sigma(Q)$ 가운데 작은 쪽 이하이다. 거꾸로 $\mathcal{P}$를 $Q \cap K$의 이진 덮개라 하자. $Q \in \mathcal{P}$이면 $v(\mathcal{P}) \ge 2^{-ks}$이다. $Q \notin \mathcal{P}$이면 $\mathcal{P}$의 원소 $P$는 $Q$에 포함되고 $Q$와 다르므로 위에서 본 대로 수준이 $k + 1$ 이상이고, 덮개 수 (6)의 (ii)에 의해 $P$를 포함하는 $\mathcal{D}_{k+1}$의 원소가 정확히 하나 있다. 그 원소는 $Q$와 만나므로 $Q$의 자식이다. $Q$의 자식 $Q'$마다 $Q'$에 포함되는 $\mathcal{P}$의 원소 전체의 집합을 $\mathcal{P}_{Q'}$이라 하자. $x \in Q' \cap K$이면 $x$를 원소로 갖는 $P \in \mathcal{P}$가 있고, $P$를 포함하는 자식은 $x$를 원소로 가지므로 $Q'$이다. 따라서 $\mathcal{P}_{Q'}$은 $Q' \cap K$의 이진 덮개이다. $\mathcal{P}$는 서로소인 $\mathcal{P}_{Q'}$들로 나누어지므로 유한 합 (6)에 의해 $v(\mathcal{P}) = \sum_{Q'} v(\mathcal{P}_{Q'}) \ge \sigma(Q)$이다. 어느 경우에나 $v(\mathcal{P})$는 $\min\{2^{-ks}, \sigma(Q)\}$ 이상이므로 하한 $M(Q)$도 그렇다.

**(2).** (i) $V_1, \dots, V_N$을 $K$의 열린 유한 $1$-덮개라 하고, 공집합인 것을 뺀다. $\mathbb{R}^n$의 공집합이 아닌 유계인 열린집합의 지름은 양수이다(질량 (2)의 (ii)). $i$마다 $\operatorname{diam} V_i \le 2^{-k}$인 $0$ 이상인 정수 $k$ 가운데 가장 큰 것을 $k_i$라 하자. $\operatorname{diam} V_i \le 1$이고 $2^{-k}$은 $0$으로 수렴하므로([[geometric-sequence-limit|등비수열의 극한]]의 1) [[well-ordering-principle|정렬 원리]]에 의해 $k_i$가 있다. $2^{-k_i} < 2\operatorname{diam} V_i$이므로 $2^{-k_i s} \le 2^s \operatorname{dm}_s(V_i)$이다($s = 0$이면 양쪽이 $1$이다). $V_i$와 만나는 $\mathcal{D}_{k_i}$의 원소는 덮개 수 (4)의 (iii)에 의해 많아야 $2^n$개이고 $V_i$를 덮는다. 이것들을 $i = 1, \dots, N$에 걸쳐 모두 모은 유한집합을 $\mathcal{Q}$라 하면 $K \subseteq \bigcup \mathcal{Q}$이고
$$
v(\mathcal{Q}) \le 2^{n+s} \sum_{i=1}^{N} \operatorname{dm}_s(V_i)
$$
이다.

$K$와 만나는 $Q \in \mathcal{D}_0$마다 $Q$에 포함되는 $\mathcal{Q}$의 원소 전체의 집합 $\mathcal{Q}_Q$는 $Q \cap K$의 이진 덮개이다. $x \in Q \cap K$를 원소로 갖는 $P \in \mathcal{Q}$는 $Q$와 만나므로 덮개 수 (6)의 (ii)에 의해 $Q$에 포함되기 때문이다. $\mathcal{D}_0$의 서로 다른 원소는 서로소이므로 $\mathcal{Q}_Q$들도 서로소이고, 유한 합 (5)의 (iii)과 (6)에 의해 $T \le \sum_{Q} v(\mathcal{Q}_Q) \le v(\mathcal{Q})$이다. 따라서 $T \le 2^{n+s} \sum_{i=1}^{N} \operatorname{dm}_s(V_i)$이고, 덮개가 임의이므로 콤팩트 (2)의 $\mathscr{F}^s_1(K)$에 대하여 $T \le 2^{n+s} \mathscr{F}^s_1(K)$이다. 콤팩트 (2)의 (ii)에 의해 $\mathscr{F}^s_1(K) \le \mathscr{H}^s(K)$이므로 부등식이 성립한다.

(ii) $\mathscr{H}^s(K) = 0$이면 (i)에 의해 $T = 0$이다. $T = 0$이라 하자. $K$와 만나는 모든 $Q \in \mathcal{D}_0$에서 $M(Q) = 0$이다. $\varepsilon$을 양의 실수라 하고 그런 $Q$의 개수를 $a$라 하자. 유한 개의 $Q$마다 $v(\mathcal{P}_Q) < \varepsilon/(a + 1)$인 $Q \cap K$의 이진 덮개 $\mathcal{P}_Q$를 잡고 그 합집합을 $\mathcal{P}$라 하면 $K \subseteq \bigcup \mathcal{P}$이고 $v(\mathcal{P}) < \varepsilon$이다. $P \in \mathcal{P}$는 유계이고 덮개 수 (5)의 (i)에 의해 지름이 $\sqrt{n}\,2^{-k(P)}$ 이하이므로 측도 (1)의 (iii)에 의해
$$
\operatorname{dm}_s(P) \le (\sqrt{n})^s\, 2^{-k(P)s}
$$
이다. 따라서 $\sum_{P \in \mathcal{P}} \operatorname{dm}_s(P) < (\sqrt{n})^s \varepsilon$이다. $(\sqrt{n})^s$은 $\varepsilon$과 상관없는 양수이므로 콤팩트 (2)의 (iii)의 (c)가 성립하고 $\mathscr{H}^s(K) = 0$이다.

**(3).** (2)의 (ii)에 의해 $T > 0$이다. $Q \in \mathcal{D}_k$이면 $0 \le j \le k$인 $j$마다 $Q$를 포함하는 $\mathcal{D}_j$의 원소 $Q_j$가 하나씩 정해지고 $Q_{j+1}$은 $Q_j$의 자식이므로, $\mu(Q)$는 $\mu(Q_0), \dots, \mu(Q_k)$를 차례로 셈하여 하나로 정해진다. 이 셈에는 $M$의 값만 들어가므로 $\mu$는 $K$와 $s$만으로 정해진다.

(DM1)은 $M$의 값이 $0$ 이상인 데서 나온다. 모든 $Q \in \mathcal{D}$에서 $\mu(Q) \le M(Q)/T$임을 수준에 대한 귀납법으로 보이자. 수준 $0$에서는 등호이다. $Q$에서 성립하고 $Q'$이 $Q$의 자식이라 하자. $\sigma(Q) = 0$이면 $\mu(Q') = 0 \le M(Q')/T$이다. $\sigma(Q) > 0$이면 (1)의 (ii)에 의해 $\mu(Q) \le M(Q)/T \le \sigma(Q)/T$이므로
$$
\begin{aligned}
\mu(Q') &= \mu(Q)\,\frac{M(Q')}{\sigma(Q)} \\
&\le \frac{M(Q')}{T}
\end{aligned}
$$
이다. 둘째 부등식 $M(Q)/T \le 2^{-ks}/T$은 (1)의 (i)이다.

(DM2)를 보이자. $Q \in \mathcal{D}_k$라 하자. $\sigma(Q) > 0$이면 자식들의 값의 합은 $\mu(Q)\,\sigma(Q)/\sigma(Q) = \mu(Q)$이다. $\sigma(Q) = 0$이면 (1)의 (ii)에 의해 $M(Q) = 0$이고, 따라서 $0 \le \mu(Q) \le M(Q)/T = 0$이다. 자식들의 값도 모두 $0$이므로 합이 맞는다.

(DM3)을 보이자. $Q \in \mathcal{D}_0$이고 $\mu(Q) \ne 0$이면 $M(Q) \ne 0$이므로 (1)의 (i)에 의해 $Q$는 $K$와 만난다. 그런 $Q$는 유한 개이고, $K$와 만나는 $\mathcal{D}_0$의 원소 전체에 걸친 $\mu$의 값의 합은 $T/T = 1$이다. 값이 $0$인 것을 빼도 합은 같다.

끝으로 $\mu(Q) > 0$이면 $M(Q) \ge T\mu(Q) > 0$이므로 (1)의 (i)에 의해 $Q \cap K \ne \emptyset$이다. 곧 $\mu$는 $K$ 위에 놓인다.

**(4).** (a)이면 (3)의 $\mu_{K,s}$와 $c = 1/T_{K,s}$이 (b)를 만족한다. (b)이면 $k_0 = 0$으로 질량 (3)을 써서 $\mathscr{H}^s(K) \ge 1/(2^{n+s}c) > 0$이다.

$K \ne \emptyset$이라 하고, (b)가 성립하는, 곧 $\mathscr{H}^s(K) > 0$인 $0$ 이상인 실수 $s$ 전체의 집합을 $Z$라 하자. 측도 (5)에 의해 $\mathscr{H}^0(K) \ge 1$이므로 $0 \in Z$이다. $s \in Z$이면 [[hausdorff-dimension]]의 (2)의 (iii)에 의해 $s \le \dim_{\mathrm H} K$이다. $0 \le s < \dim_{\mathrm H} K$이면 같은 항목의 (1)에 의해 $\mathscr{H}^s(K) = \infty$이므로 $s \in Z$이다. 같은 항목의 (3)의 (ii)에 의해 $\dim_{\mathrm H} K$는 실수이다. 따라서 $\dim_{\mathrm H} K = 0$이면 $Z = \{0\}$이고, $\dim_{\mathrm H} K > 0$이면 $Z$는 $\dim_{\mathrm H} K$보다 작은 $0$ 이상인 모든 실수를 원소로 갖고 $\dim_{\mathrm H} K$를 상계로 갖는다. 어느 경우에나 $\sup Z = \dim_{\mathrm H} K$이다.
:::

## 예시와 반례

:::example[$[0, 1]$에서 식을 따라가기]
$\mathbb{R}^1$에서 $K = \{te_1 : 0 \le t \le 1\}$, $s = 1$이라 합시다. $K$와 만나는 $\mathcal{D}_0$의 원소는 $[0, 1)$에 해당하는 $Q_1(0)$과, 점 $1$만 걸치는 $Q_1(1)$입니다. $Q_1(1) \cap K$는 한 점이어서 변이 $2^{-k}$인 정육면체 하나로 덮을 수 있고 $k$는 얼마든지 크므로, 이진 함량은 $0$입니다. $Q_1(0)$의 이진 함량은 $1$입니다. 덮개의 변의 길이를 더하면 $1$보다 작을 수 없기 때문입니다.

그래서 $T_{K,1} = 1$이고 $\mu_{K,1}(Q_1(0)) = 1$입니다. $Q_1(0)$에 포함되는 정육면체의 이진 함량은 모두 자신의 변의 길이이므로 질량은 반씩 나뉘고, $\mu_{K,1}(Q)$는 $Q$의 변의 길이입니다. 보통 길이를 재는 이진 질량이 식에서 저절로 나왔습니다.
:::

:::example[유한집합과 $s = 0$]
$K$가 원소 $q$개짜리 유한집합이고 $s = 0$이라 합시다. $K$와 만나는 $Q$에서 $M_{K,0}(Q) = 1$입니다. 공집합이 아닌 집합을 덮으려면 정육면체가 하나는 있어야 하고 하나면 충분하기 때문입니다. $T_{K,0}$은 $K$와 만나는 $\mathcal{D}_0$의 원소의 개수입니다. $\mu_{K,0}$은 정육면체의 질량을 $K$와 만나는 자식들에게 똑같이 나눕니다. 점마다 질량이 $\frac1q$이 되는 것은 아닙니다. 예컨대 $\mathbb{R}^1$의 세 점 $0$, $\frac14$, $\frac12$에서는 $0$과 $\frac14$이 질량 $\frac14$씩, $\frac12$이 질량 $\frac12$을 받습니다.
:::

:::counterexample[자식에게 똑같이 나누면]
$K$와 만나는 자식들에게 늘 똑같이 나누는 규칙은 한도를 어길 수 있습니다. $\mathbb{R}^1$에서 $K = \{te_1 : t = 0\text{이거나 } \frac12 \le t \le \frac34\}$이라 하고 $s = 1$이라 합시다. $K$와 만나는 수준 $0$의 정육면체는 $Q_1(0)$ 하나이고 그 두 자식이 모두 $K$와 만나므로 질량을 반씩 받고, 왼쪽 자식의 질량은 그 뒤로 점 $0$을 품은 정육면체 하나에 줄곧 남습니다. 변이 $2^{-k}$인 정육면체의 질량이 $\frac12$이어서 $c\,2^{-k}$으로 누를 수 없습니다. (3)의 식은 왼쪽 자식의 이진 함량이 $0$이므로 질량을 주지 않습니다.
:::

:::counterexample[거꾸로 읽을 때: 질량의 상수와 측도]
$K = \{te_1 : 0 \le t \le 1\} \subseteq \mathbb{R}^1$이고 $s = \frac12$이면 $\mathscr{H}^s(K) = \infty$이지만 $T_{K,s}$는 $2$ 이하인 실수입니다. $K$와 만나는 수준 $0$의 정육면체가 둘이고 이진 함량이 저마다 $1$ 이하이기 때문입니다. (2)의 (i)은 한쪽 부등식이고, $T_{K,s}$에서 측도의 크기를 거꾸로 읽어 낼 수는 없습니다.
:::

## 확인 질문

:::check[$M_{K,s}(Q) < 2^{-ks}$이고 $Q \cap K \ne \emptyset$이면 $M_{K,s}(Q)$는 자식들의 값과 어떤 관계인가?]
$M_{K,s}(Q) = \sigma_{K,s}(Q)$, 곧 자식들의 이진 함량의 합입니다. (1)의 (ii)에서 최솟값이 $2^{-ks}$이 아니므로 나머지 하나입니다.
:::

:::check[콤팩트라는 가정은 어디에 쓰였는가?]
세 곳입니다. $K$와 만나는 $\mathcal{D}_0$의 원소가 유한 개라는 데(유계), 아무 덮개를 유한 개의 정육면체로 바꾸는 (2)에, 그리고 질량 분포 원리를 쓰는 (4)에 쓰였습니다.
:::

:::check[$K$가 수준 $0$의 정육면체 하나에 들지 않으면 증명을 고쳐야 하는가?]
고칠 것이 없습니다. $T_{K,s}$를 $K$와 만나는 수준 $0$의 정육면체 전체에 걸친 합으로 잡았으므로, $K$가 여러 칸에 걸쳐 있으면 질량을 이진 함량에 비례하여 칸들에 먼저 나눕니다.
:::
