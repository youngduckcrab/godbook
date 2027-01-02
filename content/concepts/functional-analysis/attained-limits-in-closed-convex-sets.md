---
title: 닫힌 볼록집합에서 극한을 얻기
title_en: Attaining Limits in Closed Convex Sets
aliases: [닫힌 볼록집합에서 얻는 극한, 노름이 유계인 어림에서 극한 얻기, attained limits in closed convex sets, bounded approximate solutions]
kind: theorem
field: functional-analysis
msc: ["46C05", "47A05"]
level: undergrad
summary: 힐베르트 공간의 닫힌 볼록집합에서 노름이 한 상수 이하인 벡터들이 유계 작용소의 값으로 목표에 얼마든지 가까이 갈 수 있으면, 같은 집합에서 노름이 같은 상수 이하이고 값이 목표와 같은 벡터가 있다.
requires: [normed-space, hilbert-space, convex-set, closed-set, closed-set-and-limits, bounded-linear-operator, space-of-bounded-operators, closest-point-in-a-hilbert-space, distance-to-a-set, sequence-in-a-space, cauchy-sequence-in-metric-space, complete-metric-space, monotone-convergence-theorem, lp-space-on-a-set, operators-on-sequence-spaces, orthonormal-family]
proof: full
sources:
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "2.0.3 Lemma (p.5), 2.0.4 Theorem 과 증명 (pp.5–6)"
    checked: original
    note: "출처의 2.0.4 는 공집합이 아닌 닫힌 볼록집합에서 가장 가까운 점이 정확히 하나 있다는 정리이고, 줄어드는 볼록집합 A_n 의 지름이 0 으로 간다는 것을 2.0.3 으로 보인다. 이 항목의 증명은 줄어드는 닫힌 볼록집합마다 원점에 가장 가까운 점을 잡고, 그 점들에 2.0.3 의 부등식을 쓴다. 이 항목의 진술은 이 사이트에서 쓸 모양으로 만든 것이다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.1 Preliminaries: Sobolev and Hölder spaces, (S4)와 식 (1.3), (1.4) (pp.4–5), Theorem 1.10 의 증명 (p.12)"
    checked: original
    note: "출처는 H¹(Ω) 의 유계인 수열에서 약하게 수렴하는 부분수열을 얻고 극한의 노름을 (1.4)로 어림한 뒤, Theorem 1.10 의 증명에서 최솟값을 주는 함수를 찾는 데 쓴다. 이 항목의 (1)은 부분수열 대신 가장 가까운 점을 써서, 노름이 유계인 어림에서 극한을 얻는 같은 구실을 한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라는 실수이다. $H$는 $\mathbb{R}$ 위의 [[hilbert-space|힐베르트 공간]]이고 $X$는 $\mathbb{R}$ 위의 [[normed-space|노름공간]]이며, $T \in \mathscr{L}(H, X)$는 [[space-of-bounded-operators|유계 작용소의 공간]]의 원소이다. 볼록집합은 [[convex-set|볼록집합]]의 것이고, 닫힌집합은 노름이 정하는 거리로 읽는다.

$K$는 $H$의 공집합이 아닌 닫힌 볼록집합이고, $C \ge 0$은 실수, $z \in X$라 하자. 예컨대 $K$는 $H$의 닫힌 부분공간일 수 있고 $H$ 자신일 수도 있다. 다음이 성립한다.

1. (극한을 얻기) 모든 양의 실수 $\varepsilon$에 대하여
   $$
   \begin{gathered}
   \lVert w \rVert \le C, \\
   \lVert Tw - z \rVert_X < \varepsilon
   \end{gathered}
   $$
   인 $w \in K$가 있다고 하자. 그러면 $\lVert w \rVert \le C$이고 $Tw = z$인 $w \in K$가 있다.
2. (하나뿐인 경우) (1)에 더해 $T$가 단사이면, $Tw = z$인 $w \in H$는 정확히 하나이고 그것은 $K$의 원소이며 $\lVert w \rVert \le C$이다.
:::

:::english
The scalars are real. $H$ is a Hilbert space over $\mathbb{R}$, $X$ is a normed space over $\mathbb{R}$, and $T \in \mathscr{L}(H, X)$ is an element of the space of bounded operators. Convex sets are as in the entry on convex sets, and closed sets are read with the distance determined by the norm.

Let $K$ be a nonempty closed convex subset of $H$, let $C \ge 0$ be a real number, and let $z \in X$. For example, $K$ may be a closed subspace of $H$, and it may be $H$ itself. The following hold.

1. (Attaining the limit) Suppose that for every positive real number $\varepsilon$ there is $w \in K$ with
   $$
   \begin{gathered}
   \lVert w \rVert \le C, \\
   \lVert Tw - z \rVert_X < \varepsilon.
   \end{gathered}
   $$
   Then there is $w \in K$ with $\lVert w \rVert \le C$ and $Tw = z$.
2. (The case of a single solution) If, in addition to (1), $T$ is injective, then there is exactly one $w \in H$ with $Tw = z$; it is an element of $K$ and satisfies $\lVert w \rVert \le C$.
:::

## 직관

방정식 $Tw = z$의 해를 바로 찾지 못하고, 오차가 $\varepsilon$보다 작은 어림해만 찾을 수 있을 때가 많습니다. $\varepsilon$을 줄여 가면 어림해들이 진짜 해로 모일 것 같지만, 무한차원에서는 어림해들이 제멋대로 흩어질 수 있습니다. 이 정리는 어림해의 노름이 한 상수를 넘지 않고 $K$가 닫힌 볼록집합이면, 어림해들이 흩어지더라도 진짜 해가 $K$에 있다고 말합니다.

요령은 어림해를 아무렇게나 고르지 않고 가장 짧은 것을 고르는 것입니다. 오차의 한계를 줄이면 어림해의 집합은 작아지고, 그 집합에서 가장 짧은 벡터는 짧아지지 않습니다. 길이는 $C$를 넘지 못하므로 길이의 변화는 점점 없어집니다. 볼록집합에서는 가장 짧은 벡터와 길이가 거의 같은 벡터가 그 가까이에만 있으므로, 길이가 더 변하지 않으면 벡터도 더 움직이지 않습니다.

$K$에는 지키고 싶은 조건을 담습니다. 어림해들이 지키는 조건을 닫힌 볼록집합으로 쓸 수 있으면, 그 조건을 지키는 진짜 해를 얻습니다.

## 증명

:::idea
오차가 $1/m$ 이하인 어림해의 집합 $K_m$에서 원점에 가장 가까운 점 $x_m$을 잡는다. $(x_m)$이 코시 수열이라는 것을 보이고, 그 극한이 모든 $K_m$에 든다는 것을 확인한다.
:::

:::hint
$K_m = \{w \in K : \lVert w \rVert \le C,\ \lVert Tw - z \rVert_X \le 1/m\}$은 어떤 성질을 갖는가? 집합마다 벡터를 하나씩 정해 주는 방법이 있는가?
:::

:::hint
$l \ge m$이면 $x_l$도 $K_m$의 원소이다. $\lVert x_l \rVert^2$이 $\lVert x_m \rVert^2$보다 조금만 크면 $x_l$과 $x_m$은 얼마나 가까운가?
:::

:::proof
**(1).** 자연수 $m$마다
$$
\begin{aligned}
&K_m = \{w \in K : \\
&\qquad \lVert w \rVert \le C, \\
&\qquad \lVert Tw - z \rVert_X \le 1/m\}
\end{aligned}
$$
으로 둔다.

$K_m$은 공집합이 아닌 닫힌 볼록집합이다. 가정을 $\varepsilon = 1/m$에 쓰면 $K_m$의 원소가 있다. $w, w' \in K_m$이고 $0 \le t \le 1$이며 $w'' = (1 - t)w + tw'$이라 하자. $K$가 볼록집합이므로 $w'' \in K$이다. 또 $\lVert w'' \rVert \le (1 - t)C + tC = C$이고
$$
\begin{aligned}
&\lVert Tw'' - z \rVert_X \\
&\quad = \lVert (1 - t)(Tw - z) \\
&\qquad\quad + t(Tw' - z) \rVert_X \\
&\quad \le 1/m
\end{aligned}
$$
이므로 $w'' \in K_m$이다. $K_m$의 벡터의 수열이 $w \in H$로 수렴하면, $K$가 닫혀 있으므로 $w \in K$이고, 노름과 [[bounded-linear-operator|유계 작용소]] $T$가 연속이므로 두 부등식도 극한에서 성립한다. 곧 $w \in K_m$이다. 그래서 [[closed-set-and-limits|닫힌집합은 수렴하는 수열의 극한을 포함한다]]의 (3)에 의해 $K_m$은 닫힌집합이다.

[[closest-point-in-a-hilbert-space|힐베르트 공간의 가장 가까운 점]]의 (2)에 의해 $K_m$에서 $0_H$에 가장 가까운 점이 정확히 하나 있다. 그 점을 $x_m = \operatorname{near}_{K_m}(0_H)$라 하자. [[distance-to-a-set|점과 집합 사이의 거리]]로 쓰면
$$
\lVert x_m \rVert = \operatorname{dist}(0_H, K_m)
$$
이다. $x_m$은 $K_m$에서 하나로 정해지므로 $(x_m)$은 $H$의 수열이다.

$l \ge m$이면 $K_l \subseteq K_m$이므로 $x_l \in K_m$이고 $\lVert x_m \rVert \le \lVert x_l \rVert \le C$이다. 따라서 $(\lVert x_m \rVert^2)$은 줄어들지 않고 위로 유계인 실수열이고, [[monotone-convergence-theorem|단조수렴정리]]에 의해 수렴한다. $\varepsilon$이 양의 실수라 하자. 수렴하는 실수열은 코시 수열이므로 자연수 $N$이 있어 $l \ge N$인 모든 $l$에서
$$
\begin{aligned}
\lVert 0_H - x_l \rVert^2 &< \lVert x_N \rVert^2 + \varepsilon \\
&= \operatorname{dist}(0_H, K_N)^2 + \varepsilon
\end{aligned}
$$
이다. $x_l \in K_N$이므로 힐베르트 공간의 가장 가까운 점의 (2)의 마지막 문장에 의해 $\lVert x_l - x_N \rVert^2 < 4\varepsilon$이다. 그러므로 $l, k \ge N$이면 $\lVert x_l - x_k \rVert < 4\sqrt{\varepsilon}$이다. $\varepsilon$은 아무 양의 실수이므로 $(x_m)$은 [[cauchy-sequence-in-metric-space|코시 수열]]이고, $H$가 완비이므로 어떤 $w \in H$로 수렴한다.

$m$을 고정하면 $l \ge m$인 모든 $l$에서 $x_l \in K_m$이고 $K_m$은 닫혀 있으므로 $w \in K_m$이다. 곧 $w \in K$이고 $\lVert w \rVert \le C$이며, 모든 자연수 $m$에서 $\lVert Tw - z \rVert_X \le 1/m$이다. 따라서 $Tw = z$이다.

**(2).** (1)의 $w$는 $Tw = z$를 만족하고 $K$의 원소이며 $\lVert w \rVert \le C$이다. $T$가 단사이므로 $Tw' = z$인 $w' \in H$는 $w$뿐이다.
:::

## 예시와 반례

:::example[좌표마다 1/n 을 곱하는 작용소]
실수값 함수의 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]] $\ell^2(\mathbb{N})$에서 $(Tw)(n) = \frac{1}{n}\, w(n)$으로 둡시다. [[operators-on-sequence-spaces|수열공간의 곱셈 작용소와 밀기 작용소]]의 (1)과 (3)에 의해 $T$는 단사인 유계 작용소입니다. $K$는 모든 $n$에서 $w(n) \ge 0$인 $w$ 전체의 집합이라 하면, $K$는 공집합이 아닌 닫힌 볼록집합입니다. $z(n) = \frac{1}{n^2}$이라 하고, $n \le N$이면 $w_N(n) = \frac{1}{n}$, $n > N$이면 $w_N(n) = 0$으로 둡시다.

$w_N \in K$이고 $\lVert w_N \rVert^2 = \sum_{n=1}^{N} \frac{1}{n^2} \le 2$입니다. $Tw_N$과 $z$는 $n \le N$에서 같으므로 $\lVert Tw_N - z \rVert^2 = \sum_{n > N} \frac{1}{n^4}$이고, 이 수는 $N$이 커질 때 $0$으로 갑니다. 정리에 의해 $Tw = z$인 $w \in K$가 있고 $\lVert w \rVert \le \sqrt{2}$입니다. 실제로 $w(n) = \frac{1}{n}$입니다.
:::

:::counterexample[어림해의 노름이 커지면]
같은 $T$에서 $K = \ell^2(\mathbb{N})$이고 $z(n) = \frac{1}{n}$이라 합시다. $n \le N$이면 $w_N(n) = 1$, $n > N$이면 $w_N(n) = 0$으로 두면 $\lVert Tw_N - z \rVert^2 = \sum_{n > N} \frac{1}{n^2}$은 $0$으로 갑니다. 그러나 $Tw = z$이면 모든 $n$에서 $w(n) = 1$이어야 하고, 이런 $w$는 $\ell^2(\mathbb{N})$에 없습니다. $\lVert w_N \rVert = \sqrt{N}$이 한 상수 이하로 머물지 않아서 정리를 쓸 수 없는 경우입니다.
:::

:::counterexample[볼록이 아닌 닫힌집합]
같은 $T$에서 $K = \{e_n : n \in \mathbb{N}\}$이라 합시다. $e_n$은 $n$에서 값이 $1$이고 다른 점에서 $0$인 함수입니다. $K$의 서로 다른 두 점의 거리는 $\sqrt{2}$이므로 $K$의 수렴하는 수열은 어느 번호부터 한 점에 머물고, 따라서 $K$는 닫힌집합입니다. $\lVert e_n \rVert = 1$이고 $\lVert Te_n \rVert = \frac{1}{n}$이므로 $z = 0$, $C = 1$에서 (1)의 가정이 성립합니다. 그러나 $T$가 단사이므로 $Tw = 0$인 $w$는 $0$뿐이고 $0 \notin K$입니다.
:::

## 확인 질문

:::check[$K$가 닫혀 있다는 가정을 빼도 (1)이 성립하는가?]
성립하지 않습니다. $H = X = \mathbb{R}$이고 $T$는 항등함수, $K = \{w \in \mathbb{R} : 0 < w \le 1\}$, $z = 0$, $C = 1$이라 합시다. $K$는 볼록집합이고, 양의 실수 $\varepsilon$마다 $w < \varepsilon$인 $w \in K$가 있습니다. 그러나 $0 \notin K$입니다.
:::

:::check[$T$가 단사가 아니면 (1)의 $w$는 여러 개일 수 있는가?]
그럴 수 있습니다. $H = K = \mathbb{R}$이고 $T$가 모든 값이 $0$인 작용소, $z = 0$, $C = 1$이면 $\lvert w \rvert \le 1$인 모든 $w$가 결론을 만족합니다.
:::

:::check[$C = 0$이면 (1)은 무엇을 말하는가?]
가정을 만족하는 $w$는 $0_H$뿐이므로 $0_H \in K$이고, 모든 양의 실수 $\varepsilon$에서 $\lVert z \rVert_X < \varepsilon$이므로 $z = 0_X$입니다. 결론의 $w$도 $0_H$입니다.
:::
