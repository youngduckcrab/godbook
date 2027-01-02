---
title: 크레인–밀만 정리
title_en: Krein–Milman Theorem
aliases: [극점의 닫힌 볼록 껍질, 무한차원의 크레인–밀만 정리, 약*콤팩트 볼록집합의 극점, 노름 콤팩트 볼록집합의 극점, Krein–Milman theorem, closed convex hull of extreme points]
kind: theorem
field: functional-analysis
msc: ["46A55", "46B22", "52A07"]
level: grad
summary: 정렬할 수 있는 선형범함수의 집합이 점을 가르는 위상에서 콤팩트 볼록집합은 극점 전체의 볼록 껍질의 폐포이다. 정렬 가분 노름공간의 쌍대공간의 약*콤팩트 볼록집합, 공간과 쌍대공간이 정렬 가분일 때의 약콤팩트 볼록집합, 정렬 가분 노름공간의 노름 콤팩트 볼록집합이 모두 그렇다.
requires: [extreme-point-of-a-compact-convex-set, extreme-point, convex-set, convex-hull-of-a-set, locally-convex-topology, separation-of-a-point-and-a-closed-convex-set, weak-and-weak-star-topology, mazur-theorem, norm-preserving-extension-theorem, well-orderably-separable-space, normed-space, vector-space, linear-map, closure-by-neighborhoods, interior-and-closure, dense-subset, krein-milman-theorem-in-rn, lp-space-on-a-set, compact-space, well-ordered-set]
proof: full
sources:
  - ref: karagila-zornian-functional-analysis
    loc: "4.2절 Theorem 55 (p.25), Theorem 56, Theorem 57 (p.26), Corollary 59 와 그 앞의 Remark (p.27)"
    checked: original
    note: "Theorem 55 는 선택 공리 아래에서 국소볼록공간의 모든 콤팩트 볼록집합에 대한 진술이다((1)). Corollary 59 는 선택 공리가 성립하지 않고 불 소 아이디얼 정리가 성립하면 이 일반적인 진술이 거짓이라고 적는다. 이 항목은 범함수의 집합을 정렬할 수 있다는 가정을 진술에 적는다. 그 Remark 는 볼록 껍질의 폐포가 전체이면 극점이 있다는 것을 적고, 이것이 (3)이다."
  - ref: blackadar-farah-absoluteness-for-analysts
    loc: "Proposition 2.0.1 (4) (p.3), 6.1.6 (p.29)"
    checked: original
    note: "가분 바나흐 공간의 쌍대공간의 콤팩트 볼록집합에 대하여 선택 공리 없이 증명한다((2)의 (i)에서 가분인 경우). 출처는 극점의 존재를 절대성 정리(정해진 꼴의 문장은 ZFC 의 정리이면 ZF 의 정리이기도 하다)에서 얻고, 볼록 껍질의 폐포가 전체라는 부분은 분리 정리와 면의 극점으로 보인다. 이 항목은 극점을 직접 만든다."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "Analysis/Convex/KreinMilman.lean:95 (closure_convexHull_extremePoints)"
    checked: original
    note: "국소볼록공간에서 (1)의 형식 증명이다. 한–바나흐 분리 정리로 닫힌 볼록집합과 점을 가른다. 이 항목은 유한 개의 범함수로 유한차원 공간에 옮겨 거기서 가른다."
  - ref: bachir-krein-milman-ky-fan
    loc: "1절 서론 (p.2), Examples 1 (p.3)"
    checked: original
    note: "국소볼록공간에서의 진술이 증명 없이 있다. Examples 1 은 바나흐 공간에서 볼록 껍질의 약위상에서의 폐포와 노름의 폐포가 같다는 것을 적고, (2)의 (ii)의 폐포와 관계가 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
볼록 껍질 $\operatorname{conv} S$는 [[convex-hull-of-a-set|부분집합의 볼록 껍질]], 극점 전체의 집합 $\operatorname{ext} K$는 [[extreme-point|볼록집합의 극점]], 선형범함수의 집합 $\Phi$가 점을 가른다는 말과 그것이 정하는 위상 $\mathcal{T}_{\Phi}$는 [[locally-convex-topology|반노름이 정하는 위상]], 정렬할 수 있다는 말은 [[well-ordered-set|정렬집합]], 약콤팩트와 약\*콤팩트는 [[weak-and-weak-star-topology|약위상과 약\*위상]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]]의 것이다. $\mathbb{K}$ 위의 [[normed-space|노름공간]]의 부분집합이 볼록이라는 말과 그 극점은 스칼라를 실수로 보아 쓴다. 다음이 성립한다.

1. (**크레인–밀만 정리**, Krein–Milman theorem) $V$가 [[vector-space|벡터공간]](스칼라는 $\mathbb{R}$)이고, $\Phi$는 정렬할 수 있고 점을 가르는 $V$ 위의 [[linear-map|선형범함수]]의 집합이며, $\mathcal{T}$는 $\mathcal{T}_{\Phi} \subseteq \mathcal{T}$인 $V$ 위의 위상이라 하자. $K \subseteq V$가 $\mathcal{T}$에서 콤팩트인 볼록집합이면
   $$
   K = \overline{\operatorname{conv}(\operatorname{ext} K)}
   $$
   이다. 폐포는 $\mathcal{T}$에서 취해도 되고 $\mathcal{T}_{\Phi}$에서 취해도 된다.
2. (노름공간에서) $X$가 $\mathbb{K}$ 위의 정렬 가분 노름공간이라 하자.
   - (i) $K \subseteq X'$이 약\*콤팩트 볼록집합이면 $K$는 $\operatorname{conv}(\operatorname{ext} K)$의 약\*폐포이다.
   - (ii) $X'$도 정렬 가분이고 $K \subseteq X$가 약콤팩트 볼록집합이면 $K$는 $\operatorname{conv}(\operatorname{ext} K)$의 노름의 폐포이다.
   - (iii) $K \subseteq X$가 노름의 위상에서 콤팩트인 볼록집합이면 $K$는 $\operatorname{conv}(\operatorname{ext} K)$의 노름의 폐포이다.
3. (극점이 있다) (1)과 (2)의 각 경우에 $K \ne \emptyset$이면 $\operatorname{ext} K \ne \emptyset$이다.
4. (가분인 경우) $X$가 가분이면 (2)의 (i)과 (iii)이, $X$와 $X'$이 가분이면 (2)의 (ii)가 정렬 가분에 대한 가정을 따로 두지 않아도 성립한다.
:::

:::english
The convex hull $\operatorname{conv} S$, the set $\operatorname{ext} K$ of extreme points, separation of points by a set $\Phi$ of linear functionals and the topology $\mathcal{T}_{\Phi}$ it defines, well-orderability, weak and weak-star compactness and well-orderable separability are as in their entries. Convexity and extreme points of subsets of a normed space over $\mathbb{K}$ refer to real scalars. The following hold.

1. (**Krein–Milman theorem**) Let $V$ be a real vector space, let $\Phi$ be a well-orderable set of linear functionals on $V$ that separates points, and let $\mathcal{T}$ be a topology on $V$ with $\mathcal{T}_{\Phi} \subseteq \mathcal{T}$. If $K \subseteq V$ is a convex set that is compact in $\mathcal{T}$, then
   $$
   K = \overline{\operatorname{conv}(\operatorname{ext} K)}.
   $$
   The closure may be taken in $\mathcal{T}$ or in $\mathcal{T}_{\Phi}$.
2. (In normed spaces) Let $X$ be a well-orderably separable normed space over $\mathbb{K}$.
   - (i) If $K \subseteq X'$ is weak-star compact and convex, $K$ is the weak-star closure of $\operatorname{conv}(\operatorname{ext} K)$.
   - (ii) If $X'$ is also well-orderably separable and $K \subseteq X$ is weakly compact and convex, $K$ is the norm closure of $\operatorname{conv}(\operatorname{ext} K)$.
   - (iii) If $K \subseteq X$ is convex and compact in the norm topology, $K$ is the norm closure of $\operatorname{conv}(\operatorname{ext} K)$.
3. (Extreme points exist) In each case of (1) and (2), if $K \ne \emptyset$ then $\operatorname{ext} K \ne \emptyset$.
4. (The separable case) If $X$ is separable, (2)(i) and (2)(iii) hold without assuming well-orderable separability separately; if $X$ and $X'$ are separable, so does (2)(ii).
:::

## 직관

볼록 다면체는 꼭짓점만 알면 되살릴 수 있습니다. 꼭짓점을 섞어 얻는 점이 전부이기 때문입니다. 유한차원의 콤팩트 볼록집합에서도 극점의 볼록 결합이 집합 전체입니다. 무한차원에서는 극점을 유한 개씩 섞어서는 모든 점에 닿지 못할 수 있습니다. 그래도 얼마든지 가까이 갈 수는 있습니다. 식에 폐포가 붙은 까닭입니다.

논법은 이렇습니다. 극점들을 섞어 다가갈 수 없는 점 $x$가 집합 안에 있다고 해 봅시다. 그러면 그 점을 극점들과 갈라놓는 방향이 있습니다. 그 방향으로 집합을 기울이면 가장 낮은 곳은 $x$보다도 아래에 있는데, 앞 정리에 따르면 그 가장 낮은 곳에 극점이 하나 있어야 합니다. 그 극점은 갈라놓은 선의 잘못된 쪽에 있으므로 모순입니다.

어떤 위상에서 콤팩트인지가 결론의 세기를 정합니다. 쌍대공간의 닫힌 단위 공은 약\*위상에서 콤팩트이므로 약\*폐포로 되살아납니다.

## 증명

:::idea
$x \in K$가 오른쪽 집합에 없다고 하고, 그것을 알아보는 유한 개의 범함수로 $\mathbb{R}^n$에 옮겨 가른다. 가르는 범함수의 최댓값은 극점에서 나온다.
:::

:::hint
$\mathcal{T}_{\Phi}$의 기본 근방은 유한 개의 범함수 $\varphi_1, \dots, \varphi_n$만 본다. $V$에서 $\mathbb{R}^n$으로 가는 사상 $(\varphi_1, \dots, \varphi_n)$을 생각한다.
:::

:::hint
(2)의 (iii)에서는 정렬된 조밀한 집합 $D$의 두 원소의 차마다 그 노름을 재는 범함수를 하나씩 정한다.
:::

:::proof
**(1).** $K = \emptyset$이면 양쪽이 공집합이다. $K \ne \emptyset$이라 하자. [[extreme-point-of-a-compact-convex-set|콤팩트 볼록집합의 극점의 존재]]의 (3)에 의해 $K$는 두 위상에서 닫힌집합이고 두 위상이 $K$에 주는 위상이 같다. $C = \operatorname{conv}(\operatorname{ext} K)$는 $K$에 포함되므로 두 위상에서 $C$의 폐포는 같은 집합 $\overline{C} \subseteq K$이다.

$x \in K - \overline{C}$라 하자. $\mathcal{T}_{\Phi}$의 기본 근방을 보면 $\varphi_1, \dots, \varphi_n \in \Phi$와 $\varepsilon > 0$이 있어 모든 $y \in C$에 대하여 어떤 $i$에서 $|\varphi_i(y) - \varphi_i(x)| \ge \varepsilon$이다. 극점이 있으므로 $C \ne \emptyset$이고 따라서 $n \ge 1$이다. $T(y) = (\varphi_1(y), \dots, \varphi_n(y))$로 선형사상 $T : V \to \mathbb{R}^n$을 정하자. $T(C)$는 볼록집합이고 그 점들은 $T(x)$에서 $\varepsilon$ 이상 떨어져 있으므로 $T(x)$는 닫힌 볼록집합 $\overline{T(C)}$에 들지 않는다. [[separation-of-a-point-and-a-closed-convex-set|점과 닫힌 볼록집합의 분리]]의 (1)에 의해 실수 $\gamma$와 $a \in \mathbb{R}^n$이 있어 모든 $y \in C$에서
$$
\langle a, T(y) \rangle \le \gamma < \langle a, T(x) \rangle
$$
이다. $\psi = \sum_{i=1}^{n} a_i \varphi_i$는 선형이므로 볼록이고 연속이다. 콤팩트 볼록집합의 극점의 존재의 (2)에 의해 모든 $z \in K$에서 $\psi(z) \le \psi(e)$인 $e \in \operatorname{ext} K$가 있다. 그러면 $\psi(x) \le \psi(e) \le \gamma < \psi(x)$가 되어 모순이다.

**(2).** $(D, \preceq)$를 $X$의 정렬된 조밀한 집합이라 하자. 정렬할 수 있는 집합으로 첨자가 붙은 범함수 전체의 집합은 [[well-orderably-separable-space|정렬 가분 공간]]의 (3)의 (i)에 의해 정렬할 수 있고, $D \times \{1, 2\}$와 $D \times D$는 그 항목의 (4)에 의해 정렬할 수 있다.

(i) $V = X'$을 실벡터공간으로 보고 $\Phi$를 $\varphi$를 $\operatorname{Re} \varphi(d)$로, $\operatorname{Im} \varphi(d)$로 보내는 범함수들($d \in D$)의 집합이라 하자. $\varphi \ne o$이면 연속성에 의해 $\varphi(d) \ne 0$인 $d \in D$가 있으므로 $\Phi$는 점을 가른다. $\mathcal{T}_{\Phi}$는 약\*위상에 포함되므로 (1)을 쓴다.

(ii) $D'$을 $X'$의 정렬할 수 있는 조밀한 집합이라 하고 $V = X$, $\Phi = \{\operatorname{Re} \varphi : \varphi \in D'\} \cup \{\operatorname{Im} \varphi : \varphi \in D'\}$라 하자. $x \ne 0_X$이면 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]]의 (3)의 (i)에 의해 $\varphi(x) \ne 0$인 $\varphi \in X'$이 있고, $D'$에서 $\varphi$에 충분히 가까운 원소도 $x$에서 $0$이 아니다. 곧 $\Phi$는 점을 가른다. $\mathcal{T}_{\Phi}$는 약위상에 포함되므로 (1)에 의해 $K$는 $\operatorname{conv}(\operatorname{ext} K)$의 약폐포이고, [[mazur-theorem|마주르 정리]]의 (1)에 의해 그것은 노름의 폐포이다.

(iii) 노름을 지키는 연장과 쌍대공간의 (6)의 (ii)에 의해, $d \ne d'$인 $d, d' \in D$마다 $\lVert \varphi_{d,d'} \rVert_{\mathrm{op}} = 1$이고 $\varphi_{d,d'}(d - d') = \lVert d - d' \rVert_X$인 $\varphi_{d,d'} \in X'$을 한꺼번에 정할 수 있다. $\Phi$를 이들의 실수부와 허수부 전체의 집합이라 하자. $x \ne 0_X$이고 $r = \lVert x \rVert_X$이면 $\lVert x - (d - d') \rVert_X < r/4$인 $d, d' \in D$가 있다. $\lVert d - d' \rVert_X > 3r/4$이므로 $d \ne d'$이고
$$
\begin{aligned}
&|\varphi_{d,d'}(x)| \\
&\quad \ge \lVert d - d' \rVert_X - \lVert x - (d - d') \rVert_X \\
&\quad > \tfrac{3r}{4} - \tfrac{r}{4} > 0
\end{aligned}
$$
이다. 곧 $\Phi$는 점을 가른다. $\mathcal{T}_{\Phi}$는 노름의 위상에 포함되므로 (1)을 쓴다.

**(3).** $\operatorname{ext} K = \emptyset$이면 오른쪽이 $\overline{\emptyset} = \emptyset$이다.

**(4).** 정렬 가분 공간의 (1)의 (i)에 의해 가분이면 정렬 가분이다.
:::

## 예시와 반례

:::example[폐포가 필요한 콤팩트 볼록집합]
$\ell^2(\mathbb{N})$에서 $K$를 모든 $k$에서 $0 \le x(k)$이고 $\sum_k k\,x(k) \le 1$인 $x$ 전체라 합시다. $0 \le x(k) \le \frac{1}{k}$이므로 $K$는 노름의 위상에서 콤팩트인 볼록집합이고 극점은 $0$과 $\frac{1}{k}e_k$들입니다. 극점의 볼록 결합은 $0$이 아닌 항이 유한 개뿐입니다. $x(k) = 2^{-k}/k$인 $x$는 $K$의 원소이지만 모든 항이 $0$이 아니므로 극점의 볼록 결합이 아니고, 극한으로만 얻습니다.
:::

:::example[쌍대공간의 단위 공]
$\ell^1(\mathbb{N})$을 $\mathrm{c}_0(\mathbb{N})$의 쌍대공간으로 보면 닫힌 단위 공은 약\*콤팩트입니다. 극점은 절댓값이 $1$인 스칼라 $\lambda$와 자연수 $k$로 쓴 $\lambda e_k$입니다. 여기서는 볼록 결합의 노름의 폐포가 이미 단위 공 전체입니다.
:::

:::counterexample[유계 닫힌 볼록집합으로 바꾸기]
$\mathrm{c}_0(\mathbb{N})$은 가분이고 그 닫힌 단위 공은 유계인 닫힌 볼록집합이지만 극점이 하나도 없습니다. (2)의 (iii)에서 콤팩트를 유계 닫힌집합으로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[유한차원에서는 폐포를 없앨 수 있는가?]
있습니다. [[krein-milman-theorem-in-rn|ℝⁿ 의 크레인–밀만 정리]]의 (1)이 $K = \operatorname{conv}(\operatorname{ext} K)$라고 말합니다.
:::

:::check[(1)의 증명에서 $\Phi$가 점을 가른다는 가정은 어디에 쓰이는가?]
위상이 하우스도르프라는 데와 극점의 존재에 쓰입니다. 예를 들어 $\Phi = \emptyset$이고 $V = \mathbb{R}$이면 $V$ 전체가 콤팩트 볼록집합이지만 극점이 없습니다.
:::
