---
title: 골드스타인 정리와 약콤팩트성
title_en: Goldstine's Theorem and Weak Compactness
aliases: [골드스타인 정리, 반사적인 공간의 단위 공, 반사성과 약콤팩트성, 반사적인 공간의 가장 가까운 점, Goldstine theorem, weak compactness of the unit ball, reflexivity and weak compactness]
kind: theorem
field: functional-analysis
msc: ["46B10", "46A25"]
level: grad
summary: 노름공간의 닫힌 단위 공은 두 번 쌍대공간의 닫힌 단위 공에서 약*위상으로 조밀하다. 여기에는 가정이 없다. 정렬 가분이라는 가정 아래에서 반사적이라는 것은 닫힌 단위 공이 약콤팩트라는 것과 같고, 이때 닫힌 볼록집합에는 가장 가까운 점이 있다.
requires: [helly-lemma-for-functionals, weak-and-weak-star-topology, locally-convex-topology, bidual-and-reflexive-space, banach-alaoglu-theorem, mazur-theorem, well-orderably-separable-space, normed-space, norm-preserving-extension-theorem, compact-space, closed-subset-of-compact, compact-subset-of-hausdorff-is-closed, continuous-image-of-compact, closure-by-neighborhoods, cantor-intersection-theorem, convex-set, distance-to-a-set, dense-subset, finitely-supported-and-null-functions, reflexivity-examples, homeomorphism, duals-of-lp-spaces]
proof: full
sources:
  - ref: ramesh-weak-topologies
    loc: "5절 Theorem 5.1 (pp.17–18), Theorem 5.2, Corollary 5.5 (pp.18–19)"
    checked: original
    note: "Theorem 5.1 은 바나흐 공간에서 (1)의 (i)과 같은 진술이고, 유한차원 공간에서의 분리로 증명한다. Theorem 5.2 는 실수 스칼라에서 반사적인 것과 닫힌 단위 공이 약콤팩트인 것이 같다는 진술로 (4)에 해당하고, Corollary 5.5 는 반사적인 공간의 유계인 닫힌 볼록집합에 대한 것이다((3)의 (ii)). 출처는 정렬 가분을 가정하지 않는다."
  - ref: zhou-characterizations-of-reflexive-spaces
    loc: "2절 머리글 (p.7), 6절 머리글 (p.39)"
    checked: original
    note: "골드스타인 정리를 다른 문헌에서 인용하여, 반사적인 것과 닫힌 단위 공이 약콤팩트인 것이 같다고 적는다."
  - ref: acosta-babb-exploring-convexity
    loc: "Theorem 27 (p.10), Theorem 29 의 증명 (p.11), Corollary 30 과 증명 (p.12)"
    checked: original
    note: "Theorem 27 은 반사적인 것과 쌍대공간의 약위상과 약*위상이 같은 것이 동치라고 적는다. Theorem 29 의 증명은 단위 공이 두 번 쌍대공간의 단위 공에서 약*조밀하다는 사실을 인용하여 쓴다. Corollary 30 은 반사적인 공간의 닫힌 부분공간에서 가장 가까운 점이 있다는 것을 약하게 수렴하는 부분수열로 얻는다((5))."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
쌍대공간 $X'$은 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]], 두 번 쌍대공간 $X''$, 표준 사상 $J_X$, 반사적이라는 말은 [[bidual-and-reflexive-space|두 번 쌍대공간과 반사적인 노름공간]], 약위상과 약\*위상의 말은 [[weak-and-weak-star-topology|약위상과 약\*위상]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]], $\operatorname{dist}$는 [[distance-to-a-set|점과 집합 사이의 거리]]의 것이다. $X$가 $\mathbb{K}$ 위의 [[normed-space|노름공간]]일 때
$$
\begin{aligned}
B_X &= \{x \in X : \lVert x \rVert_X \le 1\}, \\
B_{X''} &= \{\omega \in X'' : \lVert \omega \rVert_{\mathrm{op}} \le 1\}
\end{aligned}
$$
이라 한다. 다음이 성립한다.

1. (**골드스타인 정리**, Goldstine's theorem) $X$에 대한 가정은 없다.
   - (i) $J_X(B_X) \subseteq B_{X''}$이고, $J_X(B_X)$의 약\*폐포는 $B_{X''}$이다.
   - (ii) $J_X(X)$는 $X''$에서 약\*위상으로 조밀하다.
2. (약콤팩트이면 반사적) $X$가 정렬 가분이고 $B_X$가 약콤팩트이면 $X$는 반사적이다.
3. (반사적이면 약콤팩트) $X$가 반사적이고 $X'$이 정렬 가분이라 하자.
   - (i) $B_X$는 약콤팩트이고, $X$의 유계인 약닫힌집합은 모두 약콤팩트이다.
   - (ii) $X$도 정렬 가분이면 $X$의 유계인 닫힌 볼록집합은 모두 약콤팩트이다.
4. (반사성의 판정) $X$와 $X'$이 정렬 가분이면, $X$가 반사적인 것은 정확히 $B_X$가 약콤팩트일 때이다.
5. (가장 가까운 점) $X$가 반사적이고 $X$와 $X'$이 정렬 가분이며 $C$가 $X$의 공집합이 아닌 닫힌 볼록집합이고 $z \in X$라 하자. 그러면 $\lVert z - c \rVert_X = \operatorname{dist}(z, C)$인 $c \in C$가 있다. 특히 $C$에는 노름이 가장 작은 원소가 있다.
6. (가분인 경우) $X$와 $X'$이 가분이면 (2)–(5)에서 정렬 가분이라는 가정을 따로 두지 않아도 된다.
:::

:::english
The dual $X'$, the bidual $X''$, the canonical map $J_X$, reflexivity, the weak and weak-star topologies, well-orderable separability and $\operatorname{dist}$ are as in their entries. For a normed space $X$ over $\mathbb{K}$ write
$$
\begin{aligned}
B_X &= \{x \in X : \lVert x \rVert_X \le 1\}, \\
B_{X''} &= \{\omega \in X'' : \lVert \omega \rVert_{\mathrm{op}} \le 1\}.
\end{aligned}
$$
The following hold.

1. (**Goldstine's theorem**) Nothing is assumed about $X$.
   - (i) $J_X(B_X) \subseteq B_{X''}$, and the weak-star closure of $J_X(B_X)$ is $B_{X''}$.
   - (ii) $J_X(X)$ is dense in $X''$ for the weak-star topology.
2. (Weakly compact implies reflexive) If $X$ is well-orderably separable and $B_X$ is weakly compact, then $X$ is reflexive.
3. (Reflexive implies weakly compact) Let $X$ be reflexive and $X'$ well-orderably separable.
   - (i) $B_X$ is weakly compact, and so is every bounded weakly closed subset of $X$.
   - (ii) If $X$ is also well-orderably separable, every bounded closed convex subset of $X$ is weakly compact.
4. (Criterion for reflexivity) If $X$ and $X'$ are well-orderably separable, then $X$ is reflexive if and only if $B_X$ is weakly compact.
5. (Nearest points) Let $X$ be reflexive, let $X$ and $X'$ be well-orderably separable, let $C$ be a nonempty closed convex subset of $X$ and let $z \in X$. Then there is $c \in C$ with $\lVert z - c \rVert_X = \operatorname{dist}(z, C)$. In particular $C$ has an element of least norm.
6. (The separable case) If $X$ and $X'$ are separable, well-orderable separability need not be assumed separately in (2)–(5).
:::

## 직관

$X''$의 원소는 $X'$의 계기들에 눈금을 하나씩 정해 준 것입니다. 벡터 $x$도 그런 눈금표를 하나 만들지만, 벡터에서 오지 않은 눈금표도 있을 수 있습니다. 골드스타인 정리는 그런 눈금표도 계기를 유한 개만 보면 벡터의 눈금표와 거의 같다고 말합니다. 헬리의 보조정리가 바로 그 벡터를 줍니다.

약\*위상은 계기를 유한 개씩 보는 위상이므로, 벡터의 눈금표들은 $B_{X''}$ 안에 빈틈없이 흩어져 있습니다. 여기에 콤팩트성을 더하면 극한이 밖으로 새지 않습니다. $B_X$가 약콤팩트이면 벡터의 눈금표 전체가 이미 닫힌집합이고, 조밀하면서 닫혀 있으므로 $B_{X''}$ 전체와 같습니다. 이것이 반사적이라는 말입니다.

(5)는 이 정리를 쓰는 전형적인 방법입니다. 거리가 거의 가장 작은 점들의 집합은 닫힌 볼록집합이고, 허용 오차를 줄이면 작아집니다. 약콤팩트성은 이 집합들에 공통인 점이 남는다고 보장합니다.

## 증명

:::idea
(1)은 헬리의 보조정리를 기본 근방의 말로 옮긴 것이다. (2)와 (3)은 $J_X$가 약위상과 약\*위상을 잇는다는 것과 콤팩트 집합의 성질에서 나온다.
:::

:::hint
반사적이면 $X''$의 약\*위상은 $X'$의 쌍대공간의 약\*위상이다. $X'$에 어떤 정리를 쓸 수 있는가?
:::

:::proof
**(1).** (i) 두 번 쌍대공간과 반사적인 노름공간의 (1)에 의해 $J_X(B_X) \subseteq B_{X''}$이고, 약위상과 약\*위상의 (7)의 (i)에 의해 $B_{X''}$은 약\*닫힌집합이므로 약\*폐포는 $B_{X''}$에 포함된다. 거꾸로 $\omega \in B_{X''}$이고 $\varphi_1, \dots, \varphi_n \in X'$, $\varepsilon > 0$이라 하자. [[helly-lemma-for-functionals|헬리의 보조정리]]의 (3)에 의해 모든 $i$에서
$$
\begin{aligned}
&|(J_X x)(\varphi_i) - \omega(\varphi_i)| \\
&\quad = |\varphi_i(x) - \omega(\varphi_i)| < \varepsilon
\end{aligned}
$$
인 $x \in B_X$가 있다. 곧 $\omega$의 모든 기본 근방이 $J_X(B_X)$와 만난다. [[closure-by-neighborhoods|근방으로 본 폐포]]의 (1)에 의해 $\omega$는 약\*폐포에 든다.

(ii) $\omega \in X''$이고 $R > 0$이 $\lVert \omega \rVert_{\mathrm{op}} \le R$를 만족하면 $R^{-1}\omega$에 (i)을 쓰고 $R$배한다.

**(2).** 약위상과 약\*위상의 (4)의 (ii)에 의해 $J_X$는 약위상과 $X''$의 약\*위상에 대하여 연속이므로 $J_X(B_X)$는 약\*콤팩트이다. $X''$의 약\*위상은 하우스도르프이므로 $J_X(B_X)$는 약\*닫힌집합이고, (1)에 의해 $J_X(B_X) = B_{X''}$이다. 따라서 $J_X$는 전사이다. $X$가 정렬 가분이므로 두 번 쌍대공간과 반사적인 노름공간의 (1)에 의해 $X$는 반사적이다.

**(3).** (i) 정렬 가분인 $X'$에 [[banach-alaoglu-theorem|바나흐–알라오글루 정리]]의 (1)을 쓰면 $B_{X''}$은 $X'' = (X')'$의 약\*위상에서 콤팩트이다. $X$가 반사적이므로 $J_X$는 노름을 보존하는 전단사이고, 약위상과 약\*위상의 (4)의 (ii)에 의해 약위상을 준 $X$에서 약\*위상을 준 $X''$으로의 위상동형사상이다. $J_X(B_X) = B_{X''}$이므로 $B_X$는 약콤팩트이다. 양수배도 약위상의 위상동형사상이므로 유계인 약닫힌집합은 어떤 약콤팩트 집합 $R\,B_X$의 약닫힌 부분집합이고, 따라서 약콤팩트이다.

(ii) [[mazur-theorem|마주르 정리]]의 (1)에 의해 닫힌 볼록집합은 약닫힌집합이므로 (i)을 쓴다.

**(4).** (2)와 (3)의 (i)이다.

**(5).** $\delta = \operatorname{dist}(z, C)$라 하고 자연수 $n$마다 $C_n = \{c \in C : \lVert z - c \rVert_X \le \delta + 1/n\}$이라 하자. $C_n$은 공집합이 아닌 유계 닫힌 볼록집합이므로 마주르 정리의 (1)과 (3)의 (ii)에 의해 약닫힌집합이고 약콤팩트이다. $C_{n+1} \subseteq C_n$이므로 [[cantor-intersection-theorem|칸토어 교집합 정리]]의 (2)에 의해 모든 $C_n$에 드는 $c$가 있고, $\lVert z - c \rVert_X = \delta$이다. 마지막 문장은 $z = 0_X$인 경우이다.

**(6).** 정렬 가분 공간의 (1)의 (i)에 의해 가분이면 정렬 가분이다.
:::

## 예시와 반례

:::example[유계 수열을 0 으로 가는 수열로 흉내 내기]
$X = \mathrm{c}_0(\mathbb{N})$의 $X''$은 $\ell^\infty(\mathbb{N})$으로 볼 수 있습니다. $z \in \ell^\infty(\mathbb{N})$이고 $|z(k)| \le 1$이면, 처음 $n$개의 항만 남긴 $z_n \in \mathrm{c}_0(\mathbb{N})$은 노름이 $1$ 이하입니다. $y \in \ell^1(\mathbb{N})$에서 $\sum_k z_n(k)y(k)$는 $\sum_k z(k)y(k)$로 수렴하므로 $z_n$은 $z$로 약\*수렴합니다.
:::

:::counterexample[가장 가까운 점이 없는 닫힌 볼록집합]
$X = \mathrm{c}_0(\mathbb{N})$에 실수 스칼라를 쓰고 $C = \{x \in X : \sum_k 2^{-k} x(k) = 1\}$이라 합시다. $\varphi(x) = \sum_k 2^{-k}x(k)$의 노름이 $1$이므로 $C$의 원소의 노름은 $1$ 이상이고, 처음 $n$개의 항이 $(1 - 2^{-n})^{-1}$이고 나머지가 $0$인 수열은 $C$의 원소이므로 하한은 $1$입니다. 그런데 노름이 $1$인 $x \in X$에서는 $|x(k)| < 1$인 $k$가 있어 $\varphi(x) < 1$입니다. $C$에는 노름이 가장 작은 원소가 없습니다. $\mathrm{c}_0(\mathbb{N})$은 반사적이지 않습니다.
:::

:::counterexample[볼록이 아닌 닫힌집합]
$X = \ell^2(\mathbb{N})$에서 $C = \{(1 + 1/n)e_n : n \in \mathbb{N}\}$은 닫힌집합이지만 노름이 가장 작은 원소가 없습니다. (5)에서 볼록이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$X = \{0_X\}$이면 (1)은 무엇을 말하는가?]
$X' = \{o\}$이고 $X''$도 한 점이므로 $B_X$와 $B_{X''}$이 모두 한 점입니다.
:::

:::check[(1)에서 약\*폐포를 노름의 폐포로 바꿀 수 있는가?]
일반으로는 바꿀 수 없습니다. $X$가 정렬 가분인 바나흐 공간이면 $J_X$는 노름을 보존하므로 $J_X(B_X)$는 완비이고 노름으로 닫힌집합입니다. 따라서 $X$가 반사적이지 않으면 그 노름의 폐포는 $B_{X''}$보다 작습니다.
:::
