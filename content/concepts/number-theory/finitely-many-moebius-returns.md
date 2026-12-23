---
title: 콤팩트 집합과 다시 만나는 변환은 유한 개
title_en: Finitely Many Transformations Return to a Compact Set
aliases: [SL₂(ℤ) 의 작용의 불연속성, 고유 불연속 작용, properly discontinuous action of SL2(Z), separation of inequivalent points]
kind: theorem
field: number-theory
msc: ["11", "30"]
level: undergrad
summary: "상반평면의 콤팩트 집합 K 에 대하여 γK 가 K 와 만나는 SL₂(ℤ) 의 원소 γ 는 유한 개이다. 그래서 동치가 아닌 두 점은 어떤 γ 로도 서로 겹치지 않는 원판으로 갈라지고, 한 점의 충분히 작은 원판을 자기 자신과 만나게 하는 원소는 그 점의 안정자의 원소뿐이다."
requires: [upper-half-plane, two-generators-of-sl2z, moebius-action-on-upper-half-plane, lattice-lower-bound, equivalent-points-in-fundamental-domain, modular-group-is-a-free-product, group-action, orbit-of-an-action, stabilizer-and-fixed-points, modulus-of-complex-number, complex-triangle-inequality, complex-plane-as-metric-space, open-set-in-metric-space, open-sets-of-a-metric-space, compact-subsets-of-complex-plane, complex-derivative, continuity-of-complex-operations, archimedean-property, well-ordering-principle, finite-set, subset-of-finite-set, image-of-finite-set, counting-by-fibres, maximum-of-finite-set, square-root-exists]
proof: full
sources:
  - ref: mathlib4-modular-forms
    loc: "Mathlib/Analysis/Complex/UpperHalfPlane/ProperAction.lean:74 (cdsq_le), 98 (isProperMap_smul_I), 125 (instProperlyDiscontinuousSL2RSubgroup)"
    checked: original
    note: "(1)의 진술의 근거이다. 출처는 SL₂(ℝ) 의 이산 부분군 전체에서 작용이 고유 불연속임을, SL₂(ℝ) 에서 상반평면으로 가는 궤도 사상이 고유사상이라는 것에서 끌어낸다. 이 항목은 SL₂(ℤ) 만 다루고, 아랫줄이 유한 개이고 아랫줄마다 원소가 유한 개라는 것을 세어 증명한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
이 항목에서 $G = SL_2(\mathbb{Z})$로 쓴다. 이 군은 [[modular-group-is-a-free-product|모듈러 군은 자유곱이다]], 상반평면 $\mathfrak{H}$ 위의 작용과 $\gamma A$는 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 것이다. 궤도 $G \cdot z$는 [[orbit-of-an-action|궤도]], 안정자 $G_z$는 [[stabilizer-and-fixed-points|안정자와 고정점]], $SL_2(\mathbb{Z})$-동치는 [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 것이다. 열린 공 $B(z, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]], 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것, 콤팩트 부분집합은 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]], 유한집합은 [[finite-set]]의 것이다.

1. (유한 개의 원소) $K \subseteq \mathfrak{H}$가 $\mathbb{C}$의 콤팩트 부분집합이면 $\{\gamma \in G : \gamma K \cap K \ne \emptyset\}$은 유한집합이다.
2. (동치가 아닌 두 점) $z$, $w \in \mathfrak{H}$가 $SL_2(\mathbb{Z})$-동치가 아니면, 양의 실수 $r$이 있어 $B(z, r) \subseteq \mathfrak{H}$, $B(w, r) \subseteq \mathfrak{H}$이고 모든 $\gamma \in G$에서 $\gamma B(z, r) \cap B(w, r) = \emptyset$이다. 곧 $B(z, r)$의 점과 $B(w, r)$의 점은 동치가 아니다.
3. (한 점의 둘레) $z \in \mathfrak{H}$이면 양의 실수 $r_0$이 있어 $B(z, r_0) \subseteq \mathfrak{H}$이고, $0 < r \le r_0$인 모든 실수 $r$과 모든 $\gamma \in G$에 대하여 $\gamma B(z, r) \cap B(z, r) \ne \emptyset$인 것은 정확히 $\gamma \in G_z$일 때이다.
4. (안정자가 지키는 근방) $z \in \mathfrak{H}$이고 $r$이 양의 실수이면, $z \in W$이고 $W \subseteq B(z, r) \cap \mathfrak{H}$인 열린집합 $W$로서 다음을 만족하는 것이 있다.
   - (i) 모든 $\gamma \in G_z$에서 $\gamma W = W$이다.
   - (ii) $\gamma \in G$이고 $\gamma \notin G_z$이면 $\gamma W \cap W = \emptyset$이다.
   - (iii) 모든 $z' \in W$에서 $(G \cdot z') \cap W = \{\gamma \cdot z' : \gamma \in G_z\}$이다.
:::

:::english
In this entry we write $G = SL_2(\mathbb{Z})$. This group, and its action on the upper half-plane $\mathfrak{H}$ together with $\gamma A$, are those of the entries on the modular group as a free product and on the action of $SL_2(\mathbb{Z})$ on the upper half-plane. Orbits $G \cdot z$, stabilizers $G_z$ and $SL_2(\mathbb{Z})$-equivalence are those of the entries on orbits, on stabilizers and fixed points, and on equivalent points in the fundamental domain. Open balls $B(z, r)$, open sets in $(\mathbb{C}, d)$, compact subsets and finite sets are those of the entries on the metric of the complex plane, on open sets in a metric space, on compact subsets of the complex plane and on finite sets.

1. (Finitely many elements) If $K \subseteq \mathfrak{H}$ is a compact subset of $\mathbb{C}$, then $\{\gamma \in G : \gamma K \cap K \ne \emptyset\}$ is a finite set.
2. (Two inequivalent points) If $z$, $w \in \mathfrak{H}$ are not $SL_2(\mathbb{Z})$-equivalent, there is a positive real number $r$ such that $B(z, r) \subseteq \mathfrak{H}$, $B(w, r) \subseteq \mathfrak{H}$ and $\gamma B(z, r) \cap B(w, r) = \emptyset$ for every $\gamma \in G$. That is, no point of $B(z, r)$ is equivalent to a point of $B(w, r)$.
3. (Around one point) If $z \in \mathfrak{H}$, there is a positive real number $r_0$ such that $B(z, r_0) \subseteq \mathfrak{H}$ and, for every real number $r$ with $0 < r \le r_0$ and every $\gamma \in G$, $\gamma B(z, r) \cap B(z, r) \ne \emptyset$ exactly when $\gamma \in G_z$.
4. (Neighbourhoods preserved by the stabilizer) If $z \in \mathfrak{H}$ and $r$ is a positive real number, there is an open set $W$ with $z \in W$ and $W \subseteq B(z, r) \cap \mathfrak{H}$ satisfying the following.
   - (i) $\gamma W = W$ for every $\gamma \in G_z$.
   - (ii) If $\gamma \in G$ and $\gamma \notin G_z$, then $\gamma W \cap W = \emptyset$.
   - (iii) $(G \cdot z') \cap W = \{\gamma \cdot z' : \gamma \in G_z\}$ for every $z' \in W$.
:::

## 직관

$SL_2(\mathbb{Z})$는 무한군이지만, $\mathfrak{H}$의 콤팩트 부분집합 $K$를 다시 $K$와 만나게 하는 원소는 유한 개뿐입니다. $T^n$은 $|n|$이 크면 $K$를 옆으로 멀리 치워 버립니다. 아랫줄 $(c, d)$가 큰 원소는 허수부를 $|cz + d|^2$으로 나누므로 $K$를 실수축 가까이로 눌러 버립니다. $K$가 옆으로 유계이고 실수축에서 떨어져 있다는 두 사실이 차례로 여기에 쓰입니다.

(2)와 (3)은 이 유한성을 두 점 사이와 한 점의 둘레에 쓴 것입니다. 방해가 되는 원소가 유한 개뿐이므로, 원소마다 원판을 조금씩 줄이는 일을 유한 번 하면 모든 원소가 한꺼번에 해결됩니다. 원소가 무한히 많았다면 줄이다가 반지름이 $0$으로 갈 수도 있습니다.

(4)의 $W$는 $z$의 둘레의 작은 조각으로, 그 안에서는 $SL_2(\mathbb{Z})$ 전체의 작용이 유한군 $G_z$의 작용과 다르지 않습니다. 원판 $B(z, r)$ 자신은 안정자의 원소로 옮기면 조금 어긋난 원판이 될 수 있으므로, 옮긴 것들을 모두 겹친 부분을 취합니다.

## 증명

"작용 (n)"은 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]], "아랫줄 (n)"은 [[two-generators-of-sl2z|SL₂(ℤ) 의 두 행렬 S, T 와 아랫줄]], "콤팩트 (n)"은 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 번호입니다.

:::idea
$z$와 $\gamma \cdot z$가 모두 $K$에 들면 $|cz + d|$가 위로 눌리므로 아랫줄이 유한 개이고, 아랫줄이 같은 원소는 $T^n$만큼만 다르므로 $K$가 옆으로 유계라는 것이 $n$을 누른다. 나머지는 방해하는 유한 개의 원소마다 반지름을 줄여 얻는다.
:::

:::hint
$|cz + d|^2$을 $\operatorname{Im} z$와 $\operatorname{Im}(\gamma \cdot z)$로 나타내면 무엇인가?
:::

:::hint
아랫줄이 같은 $\gamma_0$과 $\gamma$에서 $\gamma \cdot z - \gamma_0 \cdot z$는 무엇인가?
:::

:::hint
(4)에서는 $z$를 중심으로 하는 작은 원판을 안정자의 원소들로 옮긴 것을 모두 겹쳐 보라.
:::

:::proof
**1의 증명.** $K = \emptyset$이면 이런 $\gamma$는 없다. $K \ne \emptyset$이라 하고 진술의 집합을 $E$라 하자. [[upper-half-plane|상반평면]]의 (6)에 의해 모든 $z \in K$에서 $y_0 \le \operatorname{Im} z$이고 $|z| \le R$인 실수 $y_0 > 0$과 $R \ge 1$이 있다.

$\gamma \in E$이고 아랫줄이 $(c, d)$라 하자. $z \in K$이고 $\gamma \cdot z \in K$인 $z$가 있다. $\operatorname{Im} z \le |z| \le R$이고 $\operatorname{Im}(\gamma \cdot z) \ge y_0$이므로 작용 (2)에 의해
$$
|cz + d|^2 = \frac{\operatorname{Im} z}{\operatorname{Im}(\gamma \cdot z)} \le \frac{R}{y_0}
$$
이다. 따라서 $(c, d)$는 [[lattice-lower-bound|격자점 mz + n 의 아래 어림]]의 (2)에서 $L = \sqrt{R/y_0}$으로 둔 유한집합의 원소이다. 이 유한집합을 $P$라 하고, $\gamma$에 그 아랫줄을 대응시키는 함수를 $p : E \to P$라 하자. [[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해, $p$의 섬유가 모두 유한집합임을 보이면 된다.

$(c, d) \in P$라 하고 그 위의 섬유를 $E'$이라 하자. $E' = \emptyset$이면 유한집합이다. $\gamma_0 \in E'$이 있다고 하자. $z$에서의 값이 $\gamma_0 \cdot z$인 함수 $\mathfrak{H} \to \mathbb{C}$는 작용 (6)과 [[complex-derivative|복소 미분]]의 (3)에 의해 연속이므로, 콤팩트 (4)의 (ii)에 의해 모든 $z \in K$에서 $|\gamma_0 \cdot z| \le M$인 실수 $M$이 있다. $\gamma \in E'$이면 아랫줄 (4)에 의해 $\gamma = T^n\gamma_0$인 정수 $n$이 있다. $z$, $\gamma \cdot z \in K$인 $z$를 잡으면 $\gamma \cdot z = \gamma_0 \cdot z + n$이므로
$$
|n| \le |\gamma \cdot z| + |\gamma_0 \cdot z| \le R + M
$$
이다. [[archimedean-property|아르키메데스 성질]]의 (1)로 $R + M \le N$인 자연수 $N$을 잡으면, 격자점의 아래 어림의 (3)에 의해 $\max\{|m|, |n|\} \le N$인 정수의 순서쌍 $(m, n)$은 유한 개이다. $E'$은 $(m, n)$에 $T^n\gamma_0$을 대응시키는 함수에 의한 그 집합의 상에 포함되므로 유한집합이다([[image-of-finite-set|유한집합의 상]]의 1, [[subset-of-finite-set|유한집합의 부분집합]]의 1).

**보조정리.** $z$, $w \in \mathfrak{H}$이고 $\gamma \in G$이며 $\gamma \cdot z \ne w$이면, 자연수 $m$이 있어 $r \le 1/m$인 모든 양의 실수 $r$에서 $B(z, r) \subseteq \mathfrak{H}$이고 $\gamma B(z, r) \cap B(w, r) = \emptyset$이다.

증명. $\varepsilon = |\gamma \cdot z - w|/2 > 0$이라 하자. $z'$에서의 값이 $\gamma \cdot z'$인 함수는 $z$에서 연속이므로 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (6)의 (i)에 의해, $z' \in \mathfrak{H}$이고 $|z' - z| < \delta$이면 $|\gamma \cdot z' - \gamma \cdot z| < \varepsilon$인 실수 $\delta > 0$이 있다. $1/m$이 $\delta$, $\varepsilon$, $(\operatorname{Im} z)/2$ 이하인 자연수 $m$을 잡는다(아르키메데스 성질의 (3)). $0 < r \le 1/m$이라 하자. 상반평면의 (4)에 의해 $B(z, r) \subseteq \mathfrak{H}$이다. $z' \in B(z, r)$이면
$$
\begin{aligned}
|\gamma \cdot z' - w| &\ge |\gamma \cdot z - w| \\
&\qquad - |\gamma \cdot z' - \gamma \cdot z| \\
&> 2\varepsilon - \varepsilon \ge r
\end{aligned}
$$
이므로 $\gamma \cdot z' \notin B(w, r)$이다.

**2와 3의 증명.** $z$, $w \in \mathfrak{H}$라 하자. $w = z$여도 된다. $s = \min\{\operatorname{Im} z, \operatorname{Im} w\}/2$라 하면 상반평면의 (4)에 의해 닫힌 공 $C(z, s)$, $C(w, s)$는 $\mathfrak{H}$의 부분집합이다. $K = C(z, s) \cup C(w, s)$는 닫힌집합 둘의 합집합이므로 닫힌집합이고([[open-sets-of-a-metric-space|거리공간의 열린집합의 성질]]의 (5)의 (iii)), 모든 원소의 절댓값이 $\max\{|z|, |w|\} + s$ 이하이므로 콤팩트 (1)에 의해 콤팩트 부분집합이다. (1)에 의해
$$
\begin{aligned}
E = \{\gamma \in G :\ &\gamma K \cap K \ne \emptyset, \\
&\gamma \cdot z \ne w\}
\end{aligned}
$$
는 유한집합이다. $\gamma \in E$마다 보조정리의 $m$ 가운데 가장 작은 것을 $m_\gamma$라 한다([[well-ordering-principle|정렬 원리]]의 2). $\{m_\gamma : \gamma \in E\} \cup \{1\}$은 공집합이 아닌 유한집합이므로 최댓값 $N$을 갖는다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)). $r_0 = \min\{s, 1/N\}$으로 두고 $0 < r \le r_0$이라 하자. $B(z, r)$와 $B(w, r)$는 $\mathfrak{H}$의 부분집합이다. $\gamma \in G$이고 $\gamma \cdot z \ne w$이면
$$
\gamma B(z, r) \cap B(w, r) = \emptyset
$$
이다. $\gamma \in E$이면 $r \le 1/N \le 1/m_\gamma$이므로 보조정리에서 나오고, $\gamma \notin E$이면 왼쪽이 $\gamma K \cap K = \emptyset$의 부분집합이기 때문이다.

$z$와 $w$가 동치가 아니면 모든 $\gamma$에서 $\gamma \cdot z \ne w$이므로 $r = r_0$에서 (2)를 얻는다. $w = z$로 두면 $\gamma \cdot z \ne z$인 것은 정확히 $\gamma \notin G_z$일 때이므로, $\gamma \notin G_z$이면 $\gamma B(z, r) \cap B(z, r) = \emptyset$이다. $\gamma \in G_z$이면 $z = \gamma \cdot z$가 두 집합에 모두 든다. 이것이 (3)이다.

**4의 증명.** (3)의 $r_0$을 잡고 $r_1 = \min\{r, r_0\}$, $B = B(z, r_1)$로 둔다. [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 (5)에 의해 $G_z$는 유한집합이므로 $\{\gamma B : \gamma \in G_z\}$는 유한 집합족이고, 그 원소는 작용 (7)에 의해 모두 열린집합이다. 이 집합족의 교집합을 $W$라 하면 거리공간의 열린집합의 성질의 (4)에 의해 $W$는 열린집합이다. $\gamma \in G_z$이면 $z = \gamma \cdot z \in \gamma B$이므로 $z \in W$이고, $I_2 \in G_z$이므로 $W \subseteq B \subseteq B(z, r) \cap \mathfrak{H}$이다.

(i) $\gamma \in G_z$라 하자. $z' \in W$이면 모든 $\delta \in G_z$에서 $\gamma^{-1}\delta \in G_z$이므로 $z' \in \gamma^{-1}\delta B$이고, 따라서 $\gamma \cdot z' \in \delta B$이다. 곧 $\gamma W \subseteq W$이다. $\gamma^{-1} \in G_z$에도 같은 것을 쓰면 $\gamma^{-1}W \subseteq W$, 곧 $W \subseteq \gamma W$이다.

(ii) $\gamma \notin G_z$이면 $\gamma W \cap W \subseteq \gamma B \cap B$이고, $r_1 \le r_0$이므로 (3)에 의해 오른쪽은 공집합이다.

(iii) $z' \in W$라 하자. $\gamma \in G_z$이면 (i)에 의해 $\gamma \cdot z' \in W$이다. 거꾸로 $\gamma \in G$이고 $\gamma \cdot z' \in W$이면 $\gamma W \cap W \ne \emptyset$이므로 (ii)에 의해 $\gamma \in G_z$이다.
:::

## 예시와 반례

:::example[$K = \{i\}$]
한 점 집합은 콤팩트이고, $\gamma K \cap K \ne \emptyset$인 것은 $\gamma \cdot i = i$일 때입니다. 따라서 (1)의 집합은 안정자 $G_i = \{I_2, -I_2, S, -S\}$입니다. 일반적으로 점 $z$가 $K$의 원소이면 $G_z$는 (1)의 집합의 부분집합입니다.
:::

:::example[$z = 2i$에서 원판의 크기]
$2i$의 안정자는 $\{I_2, -I_2\}$입니다. $r = 1/2$이면 $\gamma B(2i, 1/2) \cap B(2i, 1/2) \ne \emptyset$인 $\gamma$는 이 둘뿐입니다. $z' \in B(2i, 1/2)$의 허수부는 $3/2$보다 크므로 $c \ne 0$이면 $|cz' + d| \ge \operatorname{Im} z' > 3/2$이고, $\gamma \cdot z'$의 허수부는 $1/\operatorname{Im} z'$ 이하, 곧 $2/3$보다 작아서 원판 밖입니다. $c = 0$이면 $\gamma$는 정수 $n$만큼 옆으로 옮기는데, $n \ne 0$이면 폭이 $1$인 원판이 자기 자신과 만나지 않습니다. 반지름을 $1/2$보다 조금이라도 크게 하면 $T$로 옮긴 원판이 처음 원판과 만납니다.
:::

:::counterexample[콤팩트가 아닌 $K = \{z \in \mathfrak{H} : \operatorname{Im} z \ge 1\}$]
모든 정수 $n$에서 $T^nK = K$이므로 $\gamma K \cap K \ne \emptyset$인 $\gamma$는 무한히 많습니다. 이 $K$는 닫힌집합이고 실수축에서 떨어져 있지만 유계가 아닙니다.
:::

:::counterexample[유계이지만 실수축에 다가가는 $K = \{x + ti : |x| \le 1,\ 0 < t \le 1\}$]
자연수 $n$에 대하여 $\gamma_n = \begin{pmatrix} 1 & 0 \\ n & 1 \end{pmatrix}$이라 하면 $\gamma_n \cdot i = \dfrac{i}{ni + 1} = \dfrac{n + i}{n^2 + 1}$입니다. 이 점은 모든 $n$에서 $K$의 점이고 $i \in K$이므로, $\gamma K \cap K \ne \emptyset$인 $\gamma$가 무한히 많습니다. 유계라는 것만으로는 (1)의 결론을 얻지 못합니다.
:::

## 확인 질문

:::check[(2)에서 $z$와 $w$가 동치이면 어디에서 막히는가?]
$w = \gamma \cdot z$인 $\gamma$에서는 반지름 $r$이 무엇이든 $w = \gamma \cdot z \in \gamma B(z, r) \cap B(w, r)$이므로 결론이 성립할 수 없습니다. 증명에서는 이런 $\gamma$에 보조정리를 쓸 수 없습니다.
:::

:::check[(4)의 $W$로 원판 $B(z, r)$ 자신을 쓸 수 없는 까닭은 무엇인가?]
안정자의 원소가 원판을 자기 자신으로 옮긴다는 보장이 없기 때문입니다. 예컨대 $S$는 $i$를 그대로 두지만, $B(i, 1/2)$의 점 $z' = \dfrac{3i}{5}$를 $-1/z' = \dfrac{5i}{3}$로 보내고, $|5i/3 - i| = 2/3 > 1/2$이므로 이 점은 $B(i, 1/2)$의 점이 아닙니다.
:::
