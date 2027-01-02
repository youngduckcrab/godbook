---
title: 약위상과 약*위상
title_en: Weak and Weak-Star Topologies
aliases: [약위상, 약한 위상, 약*위상, 약 스타 위상, 약하게 수렴하는 수열, 약*수렴, 약콤팩트, 약*콤팩트, 노름의 약한 아래 반연속, weak topology, weak-star topology, weak* topology, weak convergence, weak-star convergence, weakly compact set]
kind: definition
field: functional-analysis
msc: ["46B10", "46A20", "46B20"]
level: grad
summary: 노름공간에는 유계 범함수들이 정하는 약위상을, 쌍대공간에는 벡터에서의 값들이 정하는 약*위상을 준다. 두 위상은 점마다의 수렴을 나타내고, 그것으로 연속인 범함수는 각각 쌍대공간의 원소와 벡터에서 온 것뿐이다. 무한차원이면 공집합이 아닌 약열린집합은 직선을 품으므로 유계가 아니고, 정렬 가분이면 닫힌 공은 약닫힌집합이다.
requires: [locally-convex-topology, normed-space, norm-preserving-extension-theorem, bidual-and-reflexive-space, well-orderably-separable-space, bounded-linear-operator, space-of-bounded-operators, norms-on-finite-dimensional-spaces, separable-normed-space, weak-convergence-in-a-hilbert-space, hilbert-space, limit-superior-and-inferior, sequence-in-a-space, hausdorff-space, closure-by-neighborhoods, closed-set, compact-space, subspace-topology, continuous-map, homeomorphism, comparing-topologies, dimension-over-a-field, span-and-independence-over-a-field, intermediate-value-theorem, composition-of-continuous-maps, continuity-criteria]
sources:
  - ref: ramesh-weak-topologies
    loc: "2.2절 Definition 2.7, Proposition 2.8, Theorem 2.9 (p.8), Remark 2.13 (p.9), Proposition 2.17 (pp.9–10), Theorem 2.26 (p.11), Theorem 2.29, Remark 2.30 (pp.12–13); 3절 Definition 3.1, Remark 3.2, Proposition 3.3 (p.14), Theorem 3.4, Proposition 3.5, Remark 3.6 (p.15); 연습문제 (3), (4), (5), (9) (p.19)"
    checked: original
    note: "약위상과 약*위상의 정의와 (1), (2), (6)에 해당하는 진술, (7)의 (ii)에 해당하는 Proposition 3.5 의 (2)가 있다. 출처는 약위상이 하우스도르프라는 것을 한–바나흐 정리에서 얻고 공간에 가정을 두지 않는다. 이 항목은 그 정리를 쓰는 곳에 정렬 가분을 적는다. Theorem 2.29 의 증명은 쌍대공간이 무한차원임을 쓰고, 이 항목은 공간의 차원만으로 공통 핵이 영공간이 아님을 보인다. Remark 2.13 과 연습문제 (4)는 예시 '단위벡터의 수열'과, 연습문제 (5)는 예시 '약\\*수렴하지만 약하게 수렴하지 않는 수열'과 같은 대상이다. 연습문제 (3)은 단위 구면의 약폐포에 영벡터가 든다는 것이고((7)의 (iii)), 연습문제 (9)는 부분공간의 약위상이다((5))."
  - ref: arcozzi-functional-analysis
    loc: "3.4.1.1 The weak topology, Proposition 3.3, Proposition 3.4, 식 (3.4.2) (pp.65–66); 3.4.1.2 The weak∗ topology, Proposition 3.5 (p.66)"
    checked: original
    note: "바나흐 공간에서 두 위상이 하우스도르프라는 것과, 약하게 수렴하는 수열의 극한의 노름이 하극한 이하라는 것을 보인다. 식 (3.4.2)는 힐베르트 공간의 정규직교계가 0 으로 약하게 수렴한다는 예이다. 예시 '단위벡터의 수열'과 같은 대상이다. 3.4.1.2 의 첫 문단은 공간이 반사적이지 않으면 약*위상이 쌍대공간의 약위상보다 약하다고 적는다((3)의 (iii))."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "Analysis/Normed/Module/WeakDual.lean:178 (dual_norm_topology_le_weak_dual_topology), 255 (isClosed_closedBall)"
    checked: original
    note: "쌍대공간의 노름 위상이 약*위상보다 섬세하다는 것과, 쌍대공간의 닫힌 공이 약*닫힌집합이라는 (7)의 (i)의 형식 증명이다."
  - ref: acosta-babb-exploring-convexity
    loc: "Definition 19 (p.8), Definition 25, Theorem 27 (p.10)"
    checked: original
    note: "약한 수렴과 약*수렴을 수열로 정의하고, 공간이 반사적인 것과 쌍대공간의 약위상과 약*위상이 같은 것이 동치라고 증명 없이 적는다((3)의 (iii))."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbb{K}$와 노름공간, 닫힌 공 $C(x, r)$는 [[normed-space|노름공간]]의 것이고, 선형범함수의 집합 $\Phi$가 정하는 위상 $\mathcal{T}_{\Phi}$는 [[locally-convex-topology|반노름이 정하는 위상]]의 것이다. 쌍대공간 $X'$은 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]], 두 번 쌍대공간 $X''$과 표준 사상 $J_X$, 반사적이라는 말은 [[bidual-and-reflexive-space|두 번 쌍대공간과 반사적인 노름공간]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]]의 것이다. $X$, $Y$는 $\mathbb{K}$ 위의 노름공간이다.

**약위상과 약\*위상.** $X'$이 정하는 $X$ 위의 위상을 $X$의 **약위상**(weak topology)이라 하고 $\mathcal{T}_w(X)$로 쓴다. 값 매기기 $J_X x$($x \in X$) 전체, 곧 $J_X(X) \subseteq X''$이 정하는 $X'$ 위의 위상을 $X'$의 **약\*위상**(weak-star topology)이라 하고 $\mathcal{T}_{w*}(X')$으로 쓴다. 약위상에서 열린집합, 닫힌집합, 콤팩트 부분집합, 폐포를 각각 **약열린집합**, **약닫힌집합**, **약콤팩트 집합**, **약폐포**라 하고, 수열이 약위상에서 수렴하면 **약하게 수렴한다**고 한다. 약\*위상에서는 "약" 자리에 "약\*"를 써서 **약\*닫힌집합**, **약\*콤팩트 집합**처럼 부르고 **약\*수렴한다**고 한다. 아무 말이 없으면 위상은 노름의 위상이다.

다음이 성립한다.

1. (수열) $X$의 수열 $(x_n)$이 $x$로 약하게 수렴하는 것은 정확히 모든 $\varphi \in X'$에서 $(\varphi(x_n))$이 $\varphi(x)$로 수렴할 때이다. $X'$의 수열 $(\varphi_n)$이 $\varphi$로 약\*수렴하는 것은 정확히 모든 $x \in X$에서 $(\varphi_n(x))$가 $\varphi(x)$로 수렴할 때이다. $X$가 힐베르트 공간이면 약하게 수렴한다는 말은 [[weak-convergence-in-a-hilbert-space|힐베르트 공간의 약한 수렴]]의 것과 같다.
2. (하우스도르프) $\mathcal{T}_{w*}(X')$은 언제나 하우스도르프이다. $X$가 정렬 가분이면 $\mathcal{T}_w(X)$는 하우스도르프이다.
3. (비교와 연속인 범함수)
   - (i) $\mathcal{T}_w(X)$는 노름의 위상에 포함된다. $X$ 위의 선형범함수가 $\mathcal{T}_w(X)$에 대하여 연속인 것은 정확히 $X'$의 원소일 때이다.
   - (ii) $\mathcal{T}_{w*}(X') \subseteq \mathcal{T}_w(X')$이다. $X'$ 위의 선형범함수가 $\mathcal{T}_{w*}(X')$에 대하여 연속인 것은 정확히 $J_X(X)$의 원소일 때이다.
   - (iii) $\mathcal{T}_{w*}(X') = \mathcal{T}_w(X')$인 것은 정확히 $J_X$가 전사일 때이다.
4. (사상)
   - (i) $T \in \mathscr{L}(X, Y)$이면 $T$는 $\mathcal{T}_w(X)$와 $\mathcal{T}_w(Y)$에 대하여 연속이고, $\psi$를 $\psi \circ T$로 보내는 사상 $Y' \to X'$은 $\mathcal{T}_{w*}(Y')$과 $\mathcal{T}_{w*}(X')$에 대하여 연속이다.
   - (ii) $J_X$는 $\mathcal{T}_w(X)$와 $\mathcal{T}_{w*}(X'')$에 대하여 연속이다. $J_X$가 단사이면 $J_X$는 약위상을 준 $X$에서 $\mathcal{T}_{w*}(X'')$의 부분공간 위상을 준 $J_X(X)$로의 위상동형사상이다.
5. (부분공간) $X$가 정렬 가분이고 $M$이 $X$의 부분공간이면 $\mathcal{T}_w(M)$은 $\mathcal{T}_w(X)$가 $M$에 주는 부분공간 위상이다.
6. (차원)
   - (i) $X$가 유한차원이면 $\mathcal{T}_w(X)$는 노름의 위상이고, $\mathcal{T}_{w*}(X')$도 노름의 위상이다.
   - (ii) $X$가 무한차원이면 공집합이 아닌 약열린집합 $G$와 $x \in G$마다 $v \ne 0_X$가 있어 $\{x + \lambda v : \lambda \in \mathbb{K}\} \subseteq G$이다. 따라서 $G$는 유계가 아니고, $\mathcal{T}_w(X)$는 노름의 위상과 다르다.
   - (iii) $X'$이 무한차원이면 공집합이 아닌 약\*열린집합에 대하여 (ii)와 같은 말이 성립한다.
7. (노름과 닫힌 공) $r \ge 0$이 실수라 하자.
   - (i) $\{\varphi \in X' : \lVert \varphi \rVert_{\mathrm{op}} \le r\}$은 약\*닫힌집합이다. $X$가 정렬 가분이면 $\{x \in X : \lVert x \rVert_X \le r\}$은 약닫힌집합이다.
   - (ii) $(\varphi_n)$이 $X'$의 유계인 수열이고 $\varphi$로 약\*수렴하면 $\lVert \varphi \rVert_{\mathrm{op}} \le \liminf_{n \to \infty} \lVert \varphi_n \rVert_{\mathrm{op}}$이다. $X$가 정렬 가분이고 $(x_n)$이 $X$의 유계인 수열이며 $x$로 약하게 수렴하면 $\lVert x \rVert_X \le \liminf_{n \to \infty} \lVert x_n \rVert_X$이다.
   - (iii) $X$가 무한차원이고 정렬 가분이면 $\{x \in X : \lVert x \rVert_X = 1\}$의 약폐포는 $\{x \in X : \lVert x \rVert_X \le 1\}$이다.
8. (유계집합에서는 조밀한 만큼만 본다)
   - (i) $D \subseteq X$이고 $\operatorname{span}_{\mathbb{K}} D$가 $X$에서 조밀하며 $E \subseteq X'$이 유계이면, $\mathcal{T}_{w*}(X')$과 $\{J_X d : d \in D\}$가 정하는 위상은 $E$에 같은 부분공간 위상을 준다.
   - (ii) $\Psi \subseteq X'$이고 $\operatorname{span}_{\mathbb{K}} \Psi$가 $X'$에서 조밀하며 $E \subseteq X$가 유계이면, $\mathcal{T}_w(X)$와 $\Psi$가 정하는 위상은 $E$에 같은 부분공간 위상을 준다.
9. (가분인 경우) $X$가 가분이면 (2), (5), (7)이 정렬 가분이라는 가정을 따로 두지 않아도 성립한다.
:::

:::english
$\mathbb{K}$, normed spaces, closed balls $C(x, r)$, the topology $\mathcal{T}_{\Phi}$ defined by a set $\Phi$ of linear functionals, the dual $X'$, the bidual $X''$, the canonical map $J_X$, reflexivity and well-orderable separability are as in their entries. $X$ and $Y$ are normed spaces over $\mathbb{K}$.

**The weak and weak-star topologies.** The topology on $X$ defined by $X'$ is called the **weak topology** of $X$ and written $\mathcal{T}_w(X)$. The topology on $X'$ defined by all evaluations $J_X x$ ($x \in X$), that is, by $J_X(X) \subseteq X''$, is called the **weak-star topology** of $X'$ and written $\mathcal{T}_{w*}(X')$. Open sets, closed sets, compact subsets and closures for the weak topology are called **weakly open**, **weakly closed** and **weakly compact** sets and **weak closures**, and a sequence converging in the weak topology is said to **converge weakly**. For the weak-star topology one says **weak-star closed**, **weak-star compact** and **converges weak-star**, and so on. When nothing is said, the topology is that of the norm.

The following hold.

1. (Sequences) A sequence $(x_n)$ in $X$ converges weakly to $x$ if and only if $(\varphi(x_n))$ converges to $\varphi(x)$ for every $\varphi \in X'$. A sequence $(\varphi_n)$ in $X'$ converges weak-star to $\varphi$ if and only if $(\varphi_n(x))$ converges to $\varphi(x)$ for every $x \in X$. If $X$ is a Hilbert space, weak convergence has the same meaning as in the entry on weak convergence in a Hilbert space.
2. (Hausdorff) $\mathcal{T}_{w*}(X')$ is always Hausdorff. If $X$ is well-orderably separable, $\mathcal{T}_w(X)$ is Hausdorff.
3. (Comparison and continuous functionals)
   - (i) $\mathcal{T}_w(X)$ is contained in the norm topology. A linear functional on $X$ is continuous for $\mathcal{T}_w(X)$ if and only if it is an element of $X'$.
   - (ii) $\mathcal{T}_{w*}(X') \subseteq \mathcal{T}_w(X')$. A linear functional on $X'$ is continuous for $\mathcal{T}_{w*}(X')$ if and only if it is an element of $J_X(X)$.
   - (iii) $\mathcal{T}_{w*}(X') = \mathcal{T}_w(X')$ if and only if $J_X$ is surjective.
4. (Maps)
   - (i) If $T \in \mathscr{L}(X, Y)$, then $T$ is continuous for $\mathcal{T}_w(X)$ and $\mathcal{T}_w(Y)$, and the map $Y' \to X'$ sending $\psi$ to $\psi \circ T$ is continuous for $\mathcal{T}_{w*}(Y')$ and $\mathcal{T}_{w*}(X')$.
   - (ii) $J_X$ is continuous for $\mathcal{T}_w(X)$ and $\mathcal{T}_{w*}(X'')$. If $J_X$ is injective, it is a homeomorphism of $X$ with the weak topology onto $J_X(X)$ with the subspace topology of $\mathcal{T}_{w*}(X'')$.
5. (Subspaces) If $X$ is well-orderably separable and $M$ is a linear subspace of $X$, then $\mathcal{T}_w(M)$ is the subspace topology on $M$ given by $\mathcal{T}_w(X)$.
6. (Dimension)
   - (i) If $X$ is finite-dimensional, then $\mathcal{T}_w(X)$ is the norm topology, and so is $\mathcal{T}_{w*}(X')$.
   - (ii) If $X$ is infinite-dimensional, then for every nonempty weakly open set $G$ and every $x \in G$ there is $v \ne 0_X$ with $\{x + \lambda v : \lambda \in \mathbb{K}\} \subseteq G$. Hence $G$ is unbounded, and $\mathcal{T}_w(X)$ differs from the norm topology.
   - (iii) If $X'$ is infinite-dimensional, the same as in (ii) holds for nonempty weak-star open sets.
7. (The norm and closed balls) Let $r \ge 0$ be real.
   - (i) $\{\varphi \in X' : \lVert \varphi \rVert_{\mathrm{op}} \le r\}$ is weak-star closed. If $X$ is well-orderably separable, $\{x \in X : \lVert x \rVert_X \le r\}$ is weakly closed.
   - (ii) If $(\varphi_n)$ is a bounded sequence in $X'$ converging weak-star to $\varphi$, then $\lVert \varphi \rVert_{\mathrm{op}} \le \liminf_{n \to \infty} \lVert \varphi_n \rVert_{\mathrm{op}}$. If $X$ is well-orderably separable and $(x_n)$ is a bounded sequence in $X$ converging weakly to $x$, then $\lVert x \rVert_X \le \liminf_{n \to \infty} \lVert x_n \rVert_X$.
   - (iii) If $X$ is infinite-dimensional and well-orderably separable, the weak closure of $\{x \in X : \lVert x \rVert_X = 1\}$ is $\{x \in X : \lVert x \rVert_X \le 1\}$.
8. (On bounded sets a dense part suffices)
   - (i) If $D \subseteq X$, $\operatorname{span}_{\mathbb{K}} D$ is dense in $X$ and $E \subseteq X'$ is bounded, then $\mathcal{T}_{w*}(X')$ and the topology defined by $\{J_X d : d \in D\}$ give $E$ the same subspace topology.
   - (ii) If $\Psi \subseteq X'$, $\operatorname{span}_{\mathbb{K}} \Psi$ is dense in $X'$ and $E \subseteq X$ is bounded, then $\mathcal{T}_w(X)$ and the topology defined by $\Psi$ give $E$ the same subspace topology.
9. (The separable case) If $X$ is separable, (2), (5) and (7) hold without separately assuming well-orderable separability.
:::

## 직관

벡터를 직접 보지 않고 계기판으로만 본다고 생각해 봅시다. 계기 하나가 유계 범함수 하나입니다. 약위상에서 $x_n$이 $x$에 다가간다는 것은 어느 계기를 보더라도 눈금이 $x$의 눈금으로 간다는 뜻입니다. 계기마다 눈금이 안정되는 때가 달라도 됩니다. 그래서 노름으로는 멀리 있는 벡터들이 약하게는 다가갈 수 있습니다.

쌍대공간에서는 벡터와 범함수의 자리가 바뀝니다. 범함수를 벡터에서의 값으로 시험하는 것이 약\*위상입니다. $X'$에도 그 자신의 약위상이 있지만, 그쪽은 $X''$ 전체를 계기로 씁니다. 약\*위상은 $X$에서 온 계기만 씁니다. 계기가 적으면 열린집합이 적고, 열린집합이 적으면 콤팩트가 되기 쉽습니다.

무한차원에서는 계기를 유한 개 골라도 그 모두가 $0$을 가리키는 방향이 남습니다. 그래서 약한 뜻의 근방은 직선을 통째로 품습니다. (7)의 (iii)은 여기서 나오는 놀라운 결과입니다. 공 안쪽의 점에서 계기가 보지 못하는 방향으로 걸어 나가면 구면에 닿으므로, 구면은 약한 뜻으로 공 전체에 가깝습니다.

## 증명

:::idea
두 위상은 모두 선형범함수의 집합이 정하는 위상이므로 연속, 수렴, 하우스도르프의 판정을 그대로 쓴다. 차원에 대한 말은 유한 개의 범함수의 공통 핵을 보고, 노름에 대한 말은 노름을 재는 범함수를 쓴다.
:::

:::hint
$X$가 무한차원이면 유한 개의 범함수의 공통 핵이 $\{0_X\}$일 수 없다. $x$를 $(\varphi_1(x), \dots, \varphi_n(x))$로 보내는 사상을 본다.
:::

:::hint
(8)은 $|(\psi - \varphi)(x)|$를 $D$의 일차결합 $u$에서의 값과 $\lVert x - u \rVert_X$로 나누어 어림한다.
:::

:::proof
**(1).** 반노름이 정하는 위상의 (2)를 $|\varphi|$들과 $|J_X x|$들에 쓴 것이다. 힐베르트 공간에서는 힐베르트 공간의 약한 수렴의 (1)의 (iii)이 같은 조건을 말한다.

**(2).** 반노름이 정하는 위상의 (3)에 의해 점을 가르는지만 보면 된다. $\varphi \in X'$이 영사상이 아니면 $\varphi(x) \ne 0$인 $x$가 있다. $X$가 정렬 가분이고 $x \ne 0_X$이면 노름을 지키는 연장과 쌍대공간의 (3)의 (i)에 의해 $\varphi(x) \ne 0$인 $\varphi \in X'$이 있다.

**(3).** (i) $|\varphi(x)| \le \lVert \varphi \rVert_{\mathrm{op}} \lVert x \rVert_X$이므로 반노름이 정하는 위상의 (4)를 항등사상에 쓰면 포함관계가 나온다. 같은 항목의 (5)의 (ii)에 의해 연속인 선형범함수는 $\operatorname{span}_{\mathbb{K}} X' = X'$의 원소이다. (ii) $J_X(X) \subseteq X''$이므로 포함관계가 성립하고, $J_X$가 선형이므로 $J_X(X)$는 부분공간이어서 같은 (5)의 (ii)가 나머지를 준다. (iii) $J_X$가 전사이면 두 위상은 같은 집합 $X''$이 정한다. 거꾸로 두 위상이 같으면 연속인 선형범함수도 같으므로 (i)을 $X'$에 쓰고 (ii)를 써서 $X'' = J_X(X)$이다.

**(4).** 반노름이 정하는 위상의 (5)의 (iii)을 쓴다. (i) $\psi \in Y'$이면 $\psi \circ T \in X'$이므로 약위상에서 연속이다. $x \in X$에서 $(\psi \circ T)(x) = (J_Y(Tx))(\psi)$이므로 둘째 사상과 $J_X x$의 합성은 $J_Y(Tx)$이고 연속이다. (ii) $\varphi \in X'$에서 $(J_X x)(\varphi) = \varphi(x)$이므로 $J_X$와 $\varphi$에서의 값 매기기의 합성은 $\varphi$이고 연속이다. $J_X$가 단사이면 역함수 $J_X(X) \to X$와 $\varphi$의 합성은 $\omega$를 $\omega(\varphi)$로 보내는 사상이므로 연속이고, 따라서 역함수도 연속이다.

**(5).** 반노름이 정하는 위상의 (7)에 의해 부분공간 위상은 $\{\varphi|_M : \varphi \in X'\}$이 정한다. $\varphi|_M \in M'$이고, 노름을 지키는 연장과 쌍대공간의 (2)에 의해 $M'$의 원소는 모두 이 꼴이다.

**(6).** (i) $b_1, \dots, b_n$이 $X$의 기저이고 $b_k^*$가 $k$번째 좌표라 하자. [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (4)에 의해 $b_k^* \in X'$이고, $\lVert x \rVert_X \le \sum_k \lVert b_k \rVert_X |b_k^*(x)|$이다. 반노름이 정하는 위상의 (4)에 의해 약위상에서 노름의 위상으로 가는 항등사상은 연속이고 (3)의 (i)과 합하면 두 위상이 같다. $X'$은 좌표들이 기저인 유한차원 공간이고 $\psi \in X'$에서
$$
\begin{aligned}
\lVert \psi \rVert_{\mathrm{op}} &= \Bigl\lVert \sum_k \psi(b_k)\,b_k^* \Bigr\rVert_{\mathrm{op}} \\
&\le \sum_k \lVert b_k^* \rVert_{\mathrm{op}}\, |\psi(b_k)|
\end{aligned}
$$
이므로 약\*위상도 같은 방법으로 노름의 위상이다.

(ii) $U(x; F, \varepsilon) \subseteq G$이고 $F$의 원소가 $|\varphi_1|, \dots, |\varphi_n|$이라 하자. $y$를 $(\varphi_1(y), \dots, \varphi_n(y))$로 보내는 선형사상 $X \to \mathbb{K}^n$이 단사이면 $X$는 유한차원이 된다. 따라서 모든 $i$에서 $\varphi_i(v) = 0$인 $v \ne 0_X$가 있고, $\varphi_i(x + \lambda v) = \varphi_i(x)$이므로 $x + \lambda v \in G$이다. $\lVert x + \lambda v \rVert_X \ge |\lambda| \lVert v \rVert_X - \lVert x \rVert_X$이므로 $G$는 유계가 아니다. 열린 공 $B(0_X, 1)$은 유계이므로 약열린집합이 아니다. (iii) $X'$과 $J_X(X)$의 유한 개의 원소에 같은 논법을 쓴다.

**(7).** (i) 첫 집합은 $\lVert x \rVert_X \le 1$인 $x$마다 정한 집합 $\{\varphi \in X' : |\varphi(x)| \le r\}$들의 교집합이고, $J_X x$가 약\*연속이므로 이 집합들은 약\*닫힌집합이다. $X$가 정렬 가분이면 노름을 지키는 연장과 쌍대공간의 (3)의 (ii)에 의해 둘째 집합은 $\lVert \varphi \rVert_{\mathrm{op}} \le 1$인 $\varphi \in X'$마다 정한 약닫힌집합 $\{x \in X : |\varphi(x)| \le r\}$들의 교집합이다.

(ii) $r = \liminf_{n \to \infty} \lVert \varphi_n \rVert_{\mathrm{op}}$라 하고 $\varepsilon > 0$이라 하자. [[limit-superior-and-inferior|상극한과 하극한]]의 (4)에 의해 모든 $k$에서 $\inf\{\lVert \varphi_n \rVert_{\mathrm{op}} : n \ge k\} \le r$이므로, $n \ge k$이고 $\lVert \varphi_n \rVert_{\mathrm{op}} < r + \varepsilon$인 $n$이 있다. $\lVert \varphi \rVert_{\mathrm{op}} > r + \varepsilon$이면 (i)에 의해 $\{\psi \in X' : \lVert \psi \rVert_{\mathrm{op}} > r + \varepsilon\}$은 $\varphi$를 원소로 갖는 약\*열린집합이므로 어떤 번호부터 $\varphi_n$이 모두 여기에 들어 모순이다. 따라서 $\lVert \varphi \rVert_{\mathrm{op}} \le r + \varepsilon$이고 $\varepsilon$은 임의이다. $X$에서도 같다.

(iii) (i)에 의해 구면의 약폐포는 닫힌 단위 공에 포함된다. $\lVert x \rVert_X < 1$이라 하고 $G$를 $x$를 원소로 갖는 약열린집합이라 하자. (6)의 (ii)의 $v$를 잡으면 실수 $t \ge 0$의 함수 $\lVert x + tv \rVert_X$는 연속이고 $t = 0$에서 $1$보다 작으며 얼마든지 커지므로, [[intermediate-value-theorem|중간값 정리]]에 의해 값이 $1$인 $t$가 있다. 이때 $x + tv \in G$는 구면의 점이다. [[closure-by-neighborhoods|근방으로 본 폐포]]의 (1)에 의해 $x$는 약폐포에 든다.

**(8).** (i) $D$가 정하는 위상은 약\*위상에 포함된다. 거꾸로 $\varphi \in E$, $x_1, \dots, x_n \in X$, $\varepsilon > 0$이라 하자. 모든 $\psi \in E$에서 $\lVert \psi \rVert_{\mathrm{op}} \le R$인 $R > 0$을 잡는다. $i$마다 $\lVert x_i - u_i \rVert_X < \varepsilon/(4R)$인 $u_i \in \operatorname{span}_{\mathbb{K}} D$가 있다. $\psi \in E$가 모든 $i$에서 $|(\psi - \varphi)(u_i)| < \varepsilon/2$를 만족하면
$$
\begin{aligned}
&|(\psi - \varphi)(x_i)| \\
&\quad \le |(\psi - \varphi)(u_i)| + 2R\,\lVert x_i - u_i \rVert_X \\
&\quad < \varepsilon
\end{aligned}
$$
이다. 반노름이 정하는 위상의 (5)의 (ii)에 의해 $J_X u_i$들은 $D$가 정하는 위상에서 연속이므로, 약\*기본 근방과 $E$의 교집합은 그 점마다 $D$가 정하는 위상의 열린집합과 $E$의 교집합을 안에 품는다. 따라서 두 부분공간 위상이 같다. (ii) $x, y \in E$, $\varphi_i \in X'$, $\psi_i \in \operatorname{span}_{\mathbb{K}} \Psi$에서 $|\varphi_i(y - x)| \le |\psi_i(y - x)| + 2R\,\lVert \varphi_i - \psi_i \rVert_{\mathrm{op}}$이므로 같은 방법으로 된다.

**(9).** 정렬 가분 공간의 (1)의 (i)에 의해 가분이면 정렬 가분이다.
:::

## 예시와 반례

:::example[단위벡터의 수열]
$X = \ell^2(\mathbb{N})$의 단위벡터 $e_n$은 $0$으로 약하게 수렴하지만 모든 $n$에서 노름이 $1$입니다. (7)의 (ii)의 부등식은 여기서 $0 \le 1$이고 등호가 아닙니다.
:::

:::example[약\*수렴하지만 약하게 수렴하지 않는 수열]
$X = \mathrm{c}_0(\mathbb{N})$이라 하고 $X'$을 $\ell^1(\mathbb{N})$으로 봅시다. $e_n \in \ell^1(\mathbb{N})$은 $x \in \mathrm{c}_0(\mathbb{N})$에서 값 $x(n)$을 주므로 영사상으로 약\*수렴합니다. 그러나 모든 항의 합을 주는 유계 범함수 $y \in \ell^1(\mathbb{N})$의 값 $\sum_k y(k)$는 $e_n$에서 늘 $1$이므로 약하게는 $0$으로 수렴하지 않습니다.
:::

:::counterexample[유계라는 조건을 뺀 (8)]
$X = \mathrm{c}_0(\mathbb{N})$, $D = \{e_k : k \in \mathbb{N}\}$이고 $\varphi_n(x) = n\,x(n)$이라 합시다. 모든 $k$에서 $\varphi_n(e_k)$는 $n > k$이면 $0$이므로 $D$가 정하는 위상에서 $(\varphi_n)$은 $0$으로 수렴합니다. 그러나 $x(n) = 1/\sqrt{n}$이면 $\varphi_n(x) = \sqrt{n}$이므로 약\*수렴하지 않습니다.
:::

:::counterexample[유한차원에서의 단위 구면]
$X = \mathbb{R}^2$에서는 약위상이 보통 위상이므로 단위원은 약닫힌집합입니다. (7)의 (iii)에서 무한차원이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$X$가 무한차원이면 단위 공의 내부 $\{x : \lVert x \rVert_X < 1\}$은 약위상에서 어떤 내부를 갖는가?]
공집합입니다. (6)의 (ii)에 따르면 공집합이 아닌 약열린집합은 유계가 아니므로 이 집합에 들어갈 수 없습니다.
:::

:::check[$X$가 반사적이면 $X'$의 약위상과 약\*위상은 어떤 관계인가?]
같습니다. 반사적이면 $J_X$가 전사이므로 (3)의 (iii)이 그렇게 말합니다.
:::
