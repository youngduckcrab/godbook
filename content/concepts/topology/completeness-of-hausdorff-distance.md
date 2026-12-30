---
title: 하우스도르프 거리의 완비성
title_en: Completeness of the Hausdorff Distance
aliases: [콤팩트 집합의 공간의 완비성, 콤팩트 집합의 감소열의 수렴, 연결 콤팩트 집합의 극한, completeness of the Hausdorff metric, limits of connected compact sets]
kind: theorem
field: topology
msc: ["54B20", "54E50", "54D05"]
level: undergrad
summary: 닫힌 공이 모두 콤팩트인 거리공간에서 콤팩트 집합의 코시 수열이 하우스도르프 거리로 수렴한다는 것을 극한의 식과 함께 증명한다. 콤팩트 집합의 감소열은 교집합으로 수렴하고, 연결 콤팩트 집합의 극한은 연결이라는 것도 보인다.
requires: [hausdorff-distance, cauchy-sequence-in-metric-space, complete-metric-space, interior-and-closure, open-ball, cantor-intersection-theorem, connected-space, compact-metric-closed-and-bounded, closed-set, closed-subset-of-compact, open-set-in-metric-space, closure-in-a-metric-space, convergence-in-metric-spaces, distance-to-a-set, heine-borel-in-rn, compact-space, extreme-value-theorem-for-compact-spaces]
proof: full
sources:
  - ref: barnsley-vince-chaos-game
    loc: "2절, 닫힌 공이 콤팩트인 공간 (p.4), Theorem 1 (i), (ii) (p.5), Lemma 2 (p.6), Theorem 2 (p.6–8)"
    checked: original
    note: "Theorem 1 (i)은 완비 거리공간의 공집합이 아닌 콤팩트 집합 전체가 하우스도르프 거리로 완비라는 것이고 증명은 다른 문헌에 맡긴다. Theorem 1 (ii)는 공간이 콤팩트이면 그 콤팩트 집합 전체도 콤팩트라는 것이다. 이 항목의 (1)과 (3)은 닫힌 공이 모두 콤팩트인 거리공간(출처가 proper 라 부르는 것)에서만 진술한다. Lemma 2 는 감소열이 교집합으로 수렴한다는 것으로 (2)와 같고, 역시 증명은 다른 문헌에 맡긴다. Theorem 2 는 끌개를 꼬리의 합집합의 폐포들의 교집합으로 적으며, (1)의 극한의 식과 같은 꼴이다. 이 항목의 증명은 칸토어 교집합 정리로 썼다. (4)의 증명도 이 사이트의 도구로 썼다."
  - ref: lesniak-snigireva-strobin-ifs-manual
    loc: "9.3절, Theorem 9.2 (b) (p.38)"
    checked: original
    note: "Theorem 9.2 (b)는 완비 거리공간의 공집합이 아닌 콤팩트 집합 전체가 하우스도르프 거리로 완비라는 것이고, 증명은 다른 책들에 맡긴다. (3)은 닫힌 공이 모두 콤팩트인 경우이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathscr{K}(X)$와 $\operatorname{hdist}$는 [[hausdorff-distance|하우스도르프 거리]]의 것이고, 코시 수열은 [[cauchy-sequence-in-metric-space]], 완비는 [[complete-metric-space]], 폐포 $\overline{A}$는 [[interior-and-closure]], 닫힌 공은 [[open-ball]], 집합의 감소열은 [[cantor-intersection-theorem|칸토어 교집합 정리]], 연결은 [[connected-space]]의 것이다. $(X, d)$는 거리공간이고 $(K_n)$은 $\mathscr{K}(X)$의 수열, 곧 모든 $K_n$이 $X$의 공집합이 아닌 콤팩트 부분집합인 수열이다. $(K_n)$이 $L \in \mathscr{K}(X)$로 수렴한다는 것은 거리공간 $(\mathscr{K}(X), \operatorname{hdist})$에서의 수렴을 뜻한다.

1. (코시 수열의 극한) $X$의 모든 닫힌 공이 콤팩트라 하자. $(K_n)$이 $\operatorname{hdist}$로 코시 수열이면
   $$
   L = \bigcap_{m=1}^{\infty} \overline{K_m \cup K_{m+1} \cup \cdots}
   $$
   은 공집합이 아닌 콤팩트 집합이고, $(K_n)$은 $L$로 수렴한다.
2. (감소열) $(K_n)$이 감소하면 $\bigcap_{n=1}^{\infty} K_n$은 공집합이 아닌 콤팩트 집합이고, $(K_n)$은 이 교집합으로 수렴한다. 여기서 $X$는 어떤 거리공간이어도 된다.
3. (완비성) $X$의 모든 닫힌 공이 콤팩트이면 $(\mathscr{K}(X), \operatorname{hdist})$는 완비 거리공간이다. $X = \mathbb{R}^n$이거나($n$은 자연수, 유클리드 거리) $X$가 콤팩트 거리공간이면 그렇다.
4. (연결집합의 극한) 모든 $K_n$이 연결이고 $(K_n)$이 $L \in \mathscr{K}(X)$로 수렴하면 $L$은 연결이다. 따라서 공집합이 아닌 연결 콤팩트 집합의 감소열의 교집합은 연결이다. 여기서도 $X$는 어떤 거리공간이어도 된다.
:::

:::english
$\mathscr{K}(X)$ and $\operatorname{hdist}$ are as in the entry on the Hausdorff distance; Cauchy sequences, completeness, the closure $\overline{A}$, closed balls, decreasing sequences of sets, and connectedness are as in their entries. $(X, d)$ is a metric space and $(K_n)$ is a sequence in $\mathscr{K}(X)$, that is, every $K_n$ is a nonempty compact subset of $X$. That $(K_n)$ converges to $L \in \mathscr{K}(X)$ means convergence in the metric space $(\mathscr{K}(X), \operatorname{hdist})$.

1. (The limit of a Cauchy sequence) Suppose that every closed ball of $X$ is compact. If $(K_n)$ is a Cauchy sequence for $\operatorname{hdist}$, then
   $$
   L = \bigcap_{m=1}^{\infty} \overline{K_m \cup K_{m+1} \cup \cdots}
   $$
   is a nonempty compact set, and $(K_n)$ converges to $L$.
2. (Decreasing sequences) If $(K_n)$ is decreasing, then $\bigcap_{n=1}^{\infty} K_n$ is a nonempty compact set and $(K_n)$ converges to this intersection. Here $X$ may be any metric space.
3. (Completeness) If every closed ball of $X$ is compact, then $(\mathscr{K}(X), \operatorname{hdist})$ is a complete metric space. This is the case if $X = \mathbb{R}^n$ ($n$ a natural number, with the Euclidean metric) or if $X$ is a compact metric space.
4. (Limits of connected sets) If every $K_n$ is connected and $(K_n)$ converges to $L \in \mathscr{K}(X)$, then $L$ is connected. Hence the intersection of a decreasing sequence of nonempty connected compact sets is connected. Here too $X$ may be any metric space.
:::

## 직관

콤팩트 집합 하나하나를 점으로 보는 공간에서도 "서로 점점 가까워지는 수열은 어딘가로 간다"가 성립하는지를 묻는 정리입니다. 극한의 후보는 $(K_n)$의 점들이 끝까지 자꾸 찾아오는 자리들입니다. $m$번째부터의 집합을 모두 모아 폐포를 취하면 $m$이 커질수록 줄어드는 콤팩트 집합이 되고, 그 교집합이 바로 그런 자리들의 모임입니다.

교집합이 비지 않는다는 것이 핵심이고, 여기에 닫힌 공의 콤팩트성이 쓰입니다. $K_n$의 점 하나를 잡으면 뒤의 집합들도 모두 그 근처에 점을 갖습니다. 그 점들이 모이는 자리가 공간 안에 정말로 있다는 것을 콤팩트성이 보장합니다. 자리가 빠져 있는 공간에서는 아래 반례처럼 갈 곳이 없습니다.

(4)는 끊어지지 않은 그림들의 극한이 갑자기 두 덩어리로 갈라지지 않는다는 뜻입니다. 극한이 두 덩어리라면 두 덩어리는 양의 거리만큼 떨어져 있고, 극한에 아주 가까운 $K_n$은 두 덩어리의 둘레에 나뉘어 있어야 하므로 이미 끊어져 있습니다. 거꾸로는 성립하지 않을 수 있습니다. 점을 촘촘히 늘어놓은 유한집합들은 끊어져 있지만 선분으로 수렴할 수 있습니다.

## 증명

:::idea
코시 수열이 한 닫힌 공 안에 든다는 것을 먼저 보고, 꼬리의 합집합의 폐포로 콤팩트 집합의 감소열을 만든다. $K_n$의 점 $x$ 가까이에 극한의 점이 있다는 것은 $x$ 둘레의 작은 닫힌 공과 이 감소열을 만나게 하여 칸토어 교집합 정리로 얻는다. 연결에 관한 주장은 두 콤팩트 조각 사이의 거리가 양수라는 것에서 나온다.
:::

:::hint
$x \in K_n$이고 뒤의 $K_m$들이 모두 $x$에서 $\frac{\varepsilon}{2}$ 안에 점을 갖는다고 하자. $C\left(x, \frac{\varepsilon}{2}\right)$와 꼬리의 폐포의 교집합들은 어떤 수열을 이루는가?
:::

:::hint
$L$이 서로소인 공집합이 아닌 두 콤팩트 집합 $P$, $Q$의 합집합이면, $P$의 점과 $Q$의 점 사이의 거리에는 양의 하한이 있다. 그 삼분의 일보다 가까운 $K_n$은 어떤 모양인가?
:::

:::proof
**준비.** 콤팩트 집합은 [[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합에 관한 정리]]의 (3)에 의해 닫혀 있고 유계이다. 닫힌집합들의 교집합은 [[closed-set]]의 (2)에 의해 닫힌집합이고, 콤팩트 집합에 포함되는 닫힌집합은 [[closed-subset-of-compact|콤팩트 집합의 닫힌 부분집합]]의 (2)에 의해 콤팩트이다. 닫힌 공은 [[open-ball]]의 (4)와 [[open-set-in-metric-space]]의 (3)에 의해 닫힌집합이다.

**1의 증명.** $m$번째부터의 합집합 $K_m \cup K_{m+1} \cup \cdots$의 폐포를 $L_m$이라 하자. 코시 수열이므로 자연수 $M$이 있어 $n \ge M$이면 $\operatorname{hdist}(K_n, K_M) < 1$이다. $p \in K_1$을 하나 잡자. $K_1, \dots, K_M$은 유계이므로 유한 개의 합집합도 유계이고, $K_1 \cup \dots \cup K_M \subseteq B(p, R)$인 $R > 0$이 있다. $n \ge M$이고 $x \in K_n$이면 [[hausdorff-distance]]의 (1)에 의해 $d(x, y) < 1$인 $y \in K_M$이 있으므로 $d(p, x) < R + 1$이다. 따라서 모든 $K_n$이 닫힌 공 $C(p, R + 1)$에 포함된다. 이 공은 닫힌집합이므로 모든 $L_m$도 이 공에 포함되고, 가정에 의해 이 공은 콤팩트이므로 $L_m$은 콤팩트이다. $L_m$은 $K_m$을 포함하므로 공집합이 아니고, $L_{m+1} \subseteq L_m$이다. 칸토어 교집합 정리의 (3)에 의해 $L = \bigcap_{m=1}^{\infty} L_m$은 공집합이 아니고, 닫힌집합이며 $L_1$에 포함되므로 콤팩트이다.

$\varepsilon > 0$이라 하고, $n \ge M'$이고 $k \ge M'$이면 $\operatorname{hdist}(K_n, K_k) < \frac{\varepsilon}{2}$인 자연수 $M'$을 잡자. $n \ge M'$이라 하고 $\operatorname{hdist}(K_n, L) \le \varepsilon$을 보인다.

*$L$의 점 가까이에 $K_n$의 점이 있다.* $y \in L$이면 $y \in L_n$이므로 [[closure-in-a-metric-space|거리공간의 폐포에 관한 정리]]의 (1)에 의해 $d(y, z) < \frac{\varepsilon}{2}$이고 $z \in K_k$인 자연수 $k \ge n$과 점 $z$가 있다. $\operatorname{hdist}(K_k, K_n) < \frac{\varepsilon}{2}$이므로 $d(z, x) < \frac{\varepsilon}{2}$인 $x \in K_n$이 있고, $d(y, x) < \varepsilon$이다.

*$K_n$의 점 가까이에 $L$의 점이 있다.* $x \in K_n$이라 하자. 자연수 $j$에 대하여
$$
A_j = C\left(x, \tfrac{\varepsilon}{2}\right) \cap L_{n+j}
$$
로 둔다. $A_j$는 콤팩트이고 $A_{j+1} \subseteq A_j$이다. $\operatorname{hdist}(K_n, K_{n+j}) < \frac{\varepsilon}{2}$이므로 $d(x, z) < \frac{\varepsilon}{2}$인 $z \in K_{n+j} \subseteq L_{n+j}$가 있어 $A_j \ne \emptyset$이다. 칸토어 교집합 정리의 (3)에 의해 모든 $A_j$에 드는 점 $y$가 있다. $y$는 모든 $L_{n+j}$에 들고 $(L_m)$은 감소하므로 $y \in L$이며, $d(x, y) \le \frac{\varepsilon}{2}$이다.

두 결과와 [[hausdorff-distance]]의 (1)에 의해 $\operatorname{hdist}(K_n, L) \le \varepsilon$이다. $\varepsilon$은 임의의 양수였으므로 [[convergence-in-metric-spaces]]의 (1)에 의해 $(K_n)$은 $L$로 수렴한다.

**2의 증명.** $K = \bigcap_{n=1}^{\infty} K_n$은 칸토어 교집합 정리의 (3)에 의해 공집합이 아니고, 닫힌집합이며 $K_1$에 포함되므로 콤팩트이다. $\varepsilon > 0$이라 하고
$$
A_n = \{x \in K_n : \operatorname{dist}(x, K) \ge \varepsilon\}
$$
로 두자. $\operatorname{dist}(x, K)$는 [[distance-to-a-set]]의 (3)에 의해 $x$에 대하여 연속이므로 $\operatorname{dist}(x, K) \ge \varepsilon$인 점 전체는 닫힌집합이고, $A_n$은 콤팩트이다. $A_{n+1} \subseteq A_n$이다. 모든 $A_n$이 공집합이 아니라면 칸토어 교집합 정리의 (3)에 의해 모든 $A_n$에 드는 점 $x$가 있다. 그런데 $x$는 모든 $K_n$에 들어 $x \in K$이고 $\operatorname{dist}(x, K) = 0$이므로 모순이다. 따라서 $A_M = \emptyset$인 자연수 $M$이 있고, $n \ge M$이면 $A_n = \emptyset$이다. 이런 $n$에서 $K_n$의 점은 모두 $K$까지의 거리가 $\varepsilon$보다 작고, $K \subseteq K_n$이므로 $K$의 점에서 $K_n$까지의 거리는 $0$이다. 따라서 $\operatorname{hdist}(K_n, K) \le \varepsilon$이다.

**3의 증명.** $\operatorname{hdist}$는 [[hausdorff-distance]]의 (2)에 의해 거리이고, (1)에 의해 모든 코시 수열이 수렴한다. $\mathbb{R}^n$의 닫힌 공은 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이다. $X$가 콤팩트이면 닫힌 공은 콤팩트 공간의 닫힌집합이므로 콤팩트이다.

**4의 증명.** $L$이 연결이 아니라고 하자. $L$의 분리 $(P, Q)$가 있고, [[connected-space]]의 (1)에 의해 $P$와 $Q$는 콤팩트 공간 $L$의 닫힌집합이므로 콤팩트이며, [[compact-space]]의 (4)에 의해 $X$의 콤팩트 부분집합이다. $P \cap Q = \emptyset$이고 $Q$는 닫힌집합이므로 [[distance-to-a-set]]의 (5)에 의해 $P$의 모든 점 $p$에서 $\operatorname{dist}(p, Q) > 0$이다. 이 연속함수는 공집합이 아닌 콤팩트 집합 $P$에서 최솟값을 가지므로([[extreme-value-theorem-for-compact-spaces|콤팩트 공간의 최대·최소]]의 (2)), 그 최솟값을 $3\eta$로 쓰면 $\eta > 0$이고 모든 $p \in P$와 $q \in Q$에서 $d(p, q) \ge 3\eta$이다.

$U = \{x \in X : \operatorname{dist}(x, P) < \eta\}$, $V = \{x \in X : \operatorname{dist}(x, Q) < \eta\}$로 두자. 거리함수가 연속이므로 $U$와 $V$는 열린집합이다. $x \in U \cap V$이면 $d(x, p) < \eta$, $d(x, q) < \eta$인 $p \in P$, $q \in Q$가 있어 $d(p, q) < 2\eta$가 되므로, $U \cap V = \emptyset$이다. $\operatorname{hdist}(K_n, L) < \eta$인 자연수 $n$을 하나 잡자. $x \in K_n$이면 $d(x, y) < \eta$인 $y \in L = P \cup Q$가 있으므로 $x \in U \cup V$이다. 따라서 $K_n \subseteq U \cup V$이다. $P$의 점 $p$를 잡으면 $p \in L$이므로 $d(p, x) < \eta$인 $x \in K_n$이 있고 $x \in U$이다. 마찬가지로 $K_n \cap V \ne \emptyset$이다. 그런데 $K_n$은 연결이므로 [[connected-space]]의 (4)의 (i)에 의해 $K_n \subseteq U$이거나 $K_n \subseteq V$이다. $U \cap V = \emptyset$이므로 이것은 $K_n$이 $U$와도 $V$와도 만난다는 것에 어긋난다. 따라서 $L$은 연결이다.

감소열에 관한 문장은 (2)와 방금 보인 것을 합친 것이다.
:::

## 예시와 반례

:::example[유한집합들이 선분으로 가는 수열]
$\mathbb{R}$에서 $K_n = \left\{0, \frac1n, \frac2n, \dots, 1\right\}$이라 합시다. $[0, 1]$의 점은 $K_n$의 어떤 점에서 $\frac{1}{2n}$ 안에 있으므로 $\operatorname{hdist}(K_n, [0, 1]) = \frac{1}{2n}$이고, 수열은 $[0, 1]$로 수렴합니다. 모든 $K_n$은 연결이 아니지만 극한은 연결입니다. (4)의 거꾸로는 성립하지 않습니다.
:::

:::example[점점 자라는 구간]
$K_n = \left[0, 1 - \frac{1}{n+1}\right]$이면 $K_n \subseteq K_{n+1}$이고 $\operatorname{hdist}(K_n, [0, 1]) = \frac{1}{n+1}$입니다. 극한은 합집합 $\{x \in \mathbb{R} : 0 \le x < 1\}$이 아니라 그 폐포 $[0, 1]$입니다. (1)의 식에 폐포가 있는 까닭입니다.
:::

:::counterexample[점이 하나 빠진 공간]
$X = \{x \in \mathbb{R} : 0 < x \le 1\}$에 보통 거리를 주고 $K_n = \left\{\frac1n\right\}$이라 합시다. $\operatorname{hdist}(K_n, K_k) = \left\lvert \frac1n - \frac1k \right\rvert$이므로 코시 수열입니다. 그런데 $L \in \mathscr{K}(X)$로 수렴한다면 $x \in L$에서 $\left\lvert x - \frac1n \right\rvert \le \operatorname{hdist}(L, K_n)$이고 오른쪽이 $0$으로 가므로 $x = 0$이어야 하는데, $0 \notin X$입니다. 이 공간에서는 중심이 $1$이고 반지름이 $1$인 닫힌 공이 $X$ 전체이고 콤팩트가 아닙니다. (1)의 가정이 깨집니다.
:::

## 확인 질문

:::check[멀어지는 점을 더한 집합]
$\mathbb{R}$에서 $K_n = \{0, n\}$은 수렴할까요?

---

수렴하지 않습니다. $n < k$이면 $K_k$의 점 $k$에서 $K_n$까지의 거리가 $k - n \ge 1$이므로 코시 수열이 아닙니다. $0$은 모든 $K_n$에 들어 있지만 그것만으로는 $\{0\}$으로 가지 않습니다. 하우스도르프 거리는 가장 멀리 남은 점까지 봅니다.
:::

:::check[닫힌 공이 콤팩트라는 가정이 없는 감소열]
$X$가 위의 반례의 공간일 때도 (2)는 성립합니다. $K_n = \{x \in X : x \le \frac1n\}$은 감소하고 교집합이 공집합입니다. 무엇이 어긋난 것일까요?

---

어긋난 것이 없습니다. 이 $K_n$은 $X$의 콤팩트 부분집합이 아니므로 (2)의 가정을 만족하지 않습니다. $K_n$에는 $0$으로 가는 점들이 있는데 그 극한이 $X$에 없습니다.
:::
