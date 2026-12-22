---
title: 닫힌 볼록집합은 반공간의 교집합
title_en: Closed Convex Sets as Intersections of Half-Spaces
aliases: [볼록집합의 외부 표현, 반공간의 교집합, intersection of closed half-spaces, closed convex hull]
kind: corollary
field: convex-geometry
msc: ["52A20"]
level: undergrad
summary: ℝⁿ 의 부분집합이 닫힌 볼록집합인 것은 닫힌 반공간들의 교집합인 것과 같고, 이때 그 집합을 품는 닫힌 반공간 전체의 교집합이 된다. 볼록집합은 방향마다의 상한으로도 정해진다. 아무 부분집합 S 의 볼록 껍질의 폐포는 S 를 품는 닫힌 반공간 전체의 교집합이다.
requires: [set, subset, function, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, convex-set, half-space, upper-bound-and-supremum, family-of-sets, convex-hull-of-a-set, interior-and-closure, separation-of-a-point-and-a-closed-convex-set, closed-set, standard-basis, supporting-hyperplane-theorem, cauchy-schwarz-inequality]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "3.2 Supporting Hyperplanes and Minkowski's Proposition, Proposition 3.19 와 증명, p.35; 4.1 Polyhedra, H-Polytopes and V-Polytopes, 첫 문단들과 Definition 4.1, p.41"
    checked: original
    note: "출처는 공집합이 아닌 닫힌 볼록집합이 그것을 품는 닫힌 반공간 전체의 교집합이라고 진술하고, 교집합의 점 가운데 집합 밖의 점을 분리해 모순을 얻는다. (1)의 증명도 같은 분리를 쓴다. (1)은 공집합과 ℝⁿ 도 넣어 진술한다. 4.1절은 닫힌 반공간 유한 개의 교집합을 H-polyhedron 이라 한다. 확인 질문 '반공간이 유한 개로 충분한가'는 닫힌 원판이 그런 집합이 아니라는 것을 보인다. 출처는 유한 개의 점의 볼록 껍질이 닫힌 반공간 유한 개의 교집합이라는 것도 적고, 확인 질문 '볼록집합이 아닌 집합을 깎으면'의 삼각형이 그 예이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle x, y \rangle$와 [[norm-in-inner-product-space|노름]] $\lVert x \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]와 그 거리위상을 준다. 열린 공 $B(p, r)$와 닫힌 공 $C(p, r)$는 [[open-ball]]의 것이다. 볼록집합은 [[convex-set]]의 것이고 닫힌 반공간은 [[half-space|초평면과 반공간]]의 것이며, 상한과 "위로 유계"는 [[upper-bound-and-supremum]]의 것이다. 집합족의 교집합은 $\mathbb{R}^n$의 [[family-of-sets|집합족]]으로 본 것이고, 빈 집합족의 교집합은 $\mathbb{R}^n$이다. $S \subseteq \mathbb{R}^n$에 대하여 $S \subseteq P$인 닫힌 반공간 $P$ 전체의 집합족을 $\mathcal{H}_S$로 쓴다. 이 기호는 이 항목에서만 쓴다. 다음이 성립한다.

1. (반공간의 교집합) $K \subseteq \mathbb{R}^n$이 닫힌 볼록집합인 것은 정확히 $K = \bigcap \mathcal{H}_K$일 때이고, 또 정확히 $K$가 닫힌 반공간들로 이루어진 어떤 집합족의 교집합일 때이다. $K = \emptyset$과 $K = \mathbb{R}^n$도 들어간다. $\mathcal{H}_{\mathbb{R}^n} = \emptyset$이다.
2. (방향마다의 상한) $K$가 공집합이 아닌 닫힌 볼록집합이고 $x \in \mathbb{R}^n$이라 하자. $x \in K$인 것은 정확히, $\{\langle a, y \rangle : y \in K\}$가 위로 유계인 모든 $a \in \mathbb{R}^n$에 대하여 $\langle a, x \rangle \le \sup\,\{\langle a, y \rangle : y \in K\}$일 때이다.
3. (볼록 껍질의 폐포) $S \subseteq \mathbb{R}^n$이면 [[convex-hull-of-a-set|볼록 껍질]]의 [[interior-and-closure|폐포]] $\overline{\operatorname{conv} S}$는 $S$를 품는 닫힌 볼록집합 가운데 가장 작은 것이고 $\bigcap \mathcal{H}_S$와 같다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product $\langle x, y \rangle$, the norm $\lVert x \rVert$, and the euclidean metric with its metric topology. The open ball $B(p, r)$ and the closed ball $C(p, r)$ are as in the entry on open balls. Convex sets are as in their own entry, closed half-spaces are as in the entry on hyperplanes and half-spaces, and suprema and "bounded above" are as in the entry on upper bounds and suprema. Intersections of families of sets are taken as families of subsets of $\mathbb{R}^n$, and the intersection of the empty family is $\mathbb{R}^n$. For $S \subseteq \mathbb{R}^n$ let $\mathcal{H}_S$ be the family of all closed half-spaces $P$ with $S \subseteq P$; this symbol is used only in this entry. The following hold.

1. (Intersections of half-spaces) $K \subseteq \mathbb{R}^n$ is a closed convex set if and only if $K = \bigcap \mathcal{H}_K$, and also if and only if $K$ is the intersection of some family of closed half-spaces. The cases $K = \emptyset$ and $K = \mathbb{R}^n$ are included, and $\mathcal{H}_{\mathbb{R}^n} = \emptyset$.
2. (Suprema in each direction) Let $K$ be a nonempty closed convex set and $x \in \mathbb{R}^n$. Then $x \in K$ if and only if $\langle a, x \rangle \le \sup\,\{\langle a, y \rangle : y \in K\}$ for every $a \in \mathbb{R}^n$ for which $\{\langle a, y \rangle : y \in K\}$ is bounded above.
3. (Closure of the convex hull) If $S \subseteq \mathbb{R}^n$, then the closure $\overline{\operatorname{conv} S}$ of the convex hull is the smallest closed convex set containing $S$, and it equals $\bigcap \mathcal{H}_S$.
:::

## 직관

볼록 껍질은 볼록집합을 안에서 만듭니다. 점들을 놓고 그 사이를 채웁니다. 이 항목은 밖에서 만드는 방법입니다. 큰 덩어리를 평평한 칼로 잘라 나가면, 자를 때마다 반공간과의 교집합이 남습니다. 칼질을 무한히 많이 해도 되면 닫힌 볼록집합은 모두 이렇게 깎아 낼 수 있습니다. $K$에 들지 않는 점마다 그 점을 잘라 내면서 $K$는 다치지 않는 칼질이 있다는 것이 점과 닫힌 볼록집합의 분리입니다.

(3)은 두 방법이 거의 같은 곳에 이른다고 말합니다. "거의"인 까닭은 볼록 껍질이 닫혀 있지 않을 수 있기 때문입니다. 밖에서 깎아서는 빠진 경계의 점을 잘라 낼 수 없으므로 폐포가 나옵니다.

## 증명

:::idea
$K$ 밖의 점 $x$마다 $K$를 품고 $x$를 품지 않는 닫힌 반공간을 [[separation-of-a-point-and-a-closed-convex-set|점과 닫힌 볼록집합의 분리]]로 얻는다. $K = \emptyset$이면 $x$를 품지 않는 닫힌 반공간을 직접 적는다. (3)은 닫힌 반공간이 닫힌 볼록집합이므로 $S$를 품으면 $\overline{\operatorname{conv} S}$도 품는다는 것이다.
:::

:::hint
$K \subseteq \bigcap \mathcal{H}_K$는 늘 성립합니다. $x \notin K$일 때 $\mathcal{H}_K$의 원소 가운데 $x$를 품지 않는 것을 하나 찾으면 됩니다.
:::

:::proof
**(1)의 증명.** 닫힌 반공간들로 이루어진 집합족의 교집합은 [[half-space|초평면과 반공간]]의 (1), 볼록집합의 (2)의 (ii), [[closed-set|위상공간의 닫힌집합]]의 (2)에 의해 닫힌 볼록집합이다. 집합족이 비어 있으면 교집합은 $\mathbb{R}^n$이고 이때도 맞다. 그러므로 $K$가 닫힌 볼록집합일 때 $K = \bigcap \mathcal{H}_K$임을 보이면 세 조건이 서로 같다.

집합족의 (2)의 (ii)에 의해 $K \subseteq \bigcap \mathcal{H}_K$이다. $x \notin K$라 하고 $x \notin P$인 $P \in \mathcal{H}_K$를 찾는다. $K \ne \emptyset$이면 점과 닫힌 볼록집합의 분리의 (1)에 의해, 모든 $y \in K$에서 $\langle a, y \rangle \le \beta < \langle a, x \rangle$인 $a \ne 0_{\mathbb{R}^n}$과 실수 $\beta$가 있으므로 $P = \{y : \langle a, y \rangle \le \beta\}$로 두면 된다. $K = \emptyset$이면 모든 닫힌 반공간이 $\mathcal{H}_K$에 든다. [[standard-basis|표준기저]]의 첫째 항 $e_1$로 $P = \{y : \langle e_1, y \rangle \le \langle e_1, x \rangle - 1\}$로 두면 $x \notin P$이다. 따라서 $\bigcap \mathcal{H}_K \subseteq K$이다. 초평면과 반공간의 (1)에 의해 닫힌 반공간은 $\mathbb{R}^n$과 다르므로 $\mathcal{H}_{\mathbb{R}^n} = \emptyset$이다.

**(2)의 증명.** $x \in K$이면 $\langle a, x \rangle$는 $\{\langle a, y \rangle : y \in K\}$의 원소이므로 그 상한 이하이다. $x \notin K$이면 점과 닫힌 볼록집합의 분리의 (1)의 $a$와 $\beta = \langle a, \operatorname{near}_K(x) \rangle$에 대하여, $\{\langle a, y \rangle : y \in K\}$는 상계 $\beta$를 가지므로 위로 유계이고 그 상한은 $\beta$ 이하이며 $\beta < \langle a, x \rangle$이다.

**(3)의 증명.** 볼록 껍질의 (2)의 (i)에 의해 $\operatorname{conv} S$는 $S$를 품는 볼록집합이므로, [[supporting-hyperplane-theorem|받침 초평면 정리]]의 (4)와 폐포의 (1)에 의해 $\overline{\operatorname{conv} S}$는 $S$를 품는 닫힌 볼록집합이다. $D$가 $S$를 품는 닫힌 볼록집합이면 볼록 껍질의 (2)의 (ii)에 의해 $\operatorname{conv} S \subseteq D$이고 폐포의 (2)에 의해 $\overline{\operatorname{conv} S} \subseteq D$이다. 특히 닫힌 반공간 $P$에 대하여 $S \subseteq P$인 것은 정확히 $\overline{\operatorname{conv} S} \subseteq P$인 것이다. 곧 $T = \overline{\operatorname{conv} S}$로 두면 $\mathcal{H}_S = \mathcal{H}_T$이고, (1)에 의해 $T = \bigcap \mathcal{H}_T = \bigcap \mathcal{H}_S$이다.
:::

## 예시와 반례

:::example[닫힌 원판을 깎기]
$C(0_{\mathbb{R}^2}, 1)$은 $\lVert a \rVert = 1$인 모든 $a$에 대한 닫힌 반공간 $\{y : \langle a, y \rangle \le 1\}$의 교집합입니다. $\lVert y \rVert \le 1$이면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 이 부등식이 모두 성립하고, $\lVert y \rVert > 1$이면 $a = \lVert y \rVert^{-1}y$에서 $\langle a, y \rangle = \lVert y \rVert > 1$입니다. $C(0_{\mathbb{R}^2}, 1)$을 품는 닫힌 반공간은 이것 말고도 많지만 이것만으로 충분합니다.
:::

:::example[유계가 아닌 볼록집합]
$\mathbb{R}^2$에서 $K = \{x : x_1 \ge 0,\ x_2 \ge 0\}$이라 합시다. $\{\langle a, y \rangle : y \in K\}$가 위로 유계인 것은 정확히 $a_1 \le 0$이고 $a_2 \le 0$일 때이고 그때 상한은 $0$입니다. (2)는 $x \in K$인 것이 정확히 $a_1, a_2 \le 0$인 모든 $a$에서 $\langle a, x \rangle \le 0$인 것이라고 말합니다. $a = (-1, 0)$과 $a = (0, -1)$만 보아도 $x_1 \ge 0$과 $x_2 \ge 0$을 얻습니다.
:::

:::counterexample[닫혀 있지 않은 볼록집합]
$K = B(0_{\mathbb{R}^2}, 1)$은 볼록이지만 닫혀 있지 않습니다. $K$를 품는 닫힌 반공간은 (3)에 의해 $K$의 폐포인 닫힌 원판 $C(0_{\mathbb{R}^2}, 1)$도 품으므로 그 교집합은 $K$보다 큽니다.
:::

## 확인 질문

:::check[볼록집합이 아닌 집합을 깎으면]
$S = \{(0, 0), (1, 0), (0, 1)\}$이면 $\bigcap \mathcal{H}_S$는 무엇입니까?

---

(3)에 의해 $\operatorname{conv} S$의 폐포입니다. $S$가 유한집합이므로 볼록 껍질은 콤팩트이고 이미 닫혀 있습니다. 따라서 답은 꼭짓점이 $S$인 삼각형 $\{x : x_1 \ge 0,\ x_2 \ge 0,\ x_1 + x_2 \le 1\}$입니다. 이 삼각형은 식에 적힌 닫힌 반공간 세 개만으로도 교집합이 됩니다.
:::

:::check[반공간이 유한 개로 충분한가]
닫힌 볼록집합은 늘 닫힌 반공간 유한 개의 교집합입니까?

---

아닙니다. $\mathbb{R}^2$의 닫힌 원판 $K = C(0_{\mathbb{R}^2}, 1)$이 그런 예입니다. $K$가 닫힌 반공간 $\{y : \langle a_i, y \rangle \le \beta_i\}$ 유한 개의 교집합이라 합시다. $\lVert p \rVert = 1$인 점 $p$마다 $\langle a_i, p \rangle = \beta_i$인 $i$가 있어야 합니다. 모두 $\langle a_i, p \rangle < \beta_i$이면 $p$ 둘레의 작은 공이 교집합에 들어 $p$가 $K$의 내부의 점이 되기 때문입니다. 그런데 $K$가 이 반공간에 들고 $\langle a_i, p \rangle = \beta_i$이면 $y = \lVert a_i \rVert^{-1}a_i \in K$에서 $\lVert a_i \rVert \le \langle a_i, p \rangle$이고, 코시–슈바르츠 부등식의 등호에서 $p = \lVert a_i \rVert^{-1}a_i$입니다. 이런 $p$는 유한 개뿐이지만 $\lVert p \rVert = 1$인 점은 무한히 많습니다.
:::
