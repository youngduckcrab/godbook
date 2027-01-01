---
title: 피복 사상
title_en: Covering Map
aliases: [피복 공간, 고르게 덮인 열린집합, 판, 판의 족, 들어올림, covering map, covering space, evenly covered, sheet, lift, lifting]
kind: definition
field: algebraic-topology
msc: ["57M10"]
level: undergrad
summary: 연속 전사 p 가 공역의 모든 점 둘레에서, 그 점을 품는 열린집합의 역상이 서로소인 열린집합들로 나뉘고 그 하나하나가 p 에 의해 그 열린집합과 위상동형이 되는 것을 피복 사상이라 한다. 나뉜 조각을 판이라 하고, 연속함수를 p 를 거쳐 끌어올린 연속함수를 들어올림이라 한다. 판의 기본 성질, 섬유가 이산공간이라는 것, 위상동형사상과 이산공간과의 곱의 사영이 피복 사상이라는 것을 다룬다.
requires: [set, subset, function, function-composition, injective-surjective-bijective, image-and-preimage, adding-or-removing-an-element, family-of-sets, cartesian-product, topological-space, topology-examples, subspace-topology, continuous-map, composition-of-continuous-maps, subspace-and-continuity, homeomorphism, connected-space, product-topology, maps-into-a-product, interval, order-properties-of-reals, real-number-arithmetic, prime-number, open-ball, open-and-closed-sets-of-reals, metric-subspace-topology, unit-circle-parametrization, circle-from-interval]
sources:
  - ref: fuglede-basic-topology
    loc: "Covering spaces and fundamental groups of spheres 절의 Definition(covering space), content/homotopy.tex:326–328; Definition(lifting), content/homotopy.tex:335–337"
    checked: original
    note: "출처 Definition(326–328)은 위상공간 B 의 피복 공간을 위상공간 E 와 연속 전사 p : E → B 로서 B 의 모든 점 b 에 열린 근방 U 가 있어 p⁻¹(U) 가 E 의 서로소인 열린집합들의 합집합이고 그 하나하나가 p 에 의해 U 와 위상동형으로 옮겨지는 것으로 정의한다. 이 항목의 정의는 같은 내용을 '그런 집합족이 있다'는 꼴(U 위의 판의 족)로 적은 것이고, 공간의 이름을 p : Y → X 로 바꾸었다. 출처는 조각들에 이름을 붙이지 않는다. 출처 Definition(lifting, 335–337)은 피복 사상 p : E → B 와 연속함수 f : X → B 에 대하여 f = p ∘ f̃ 인 'map' f̃ : X → E 를 f 의 lifting 이라 한다. 이 항목은 들어올림이 연속이라는 것을 정의에 적어 둔다. 판의 성질 (1)의 (iii)은 출처의 path lifting lemma 의 유일성 증명(homotopy.tex:437–442)이 쓰는 논법, 곧 연결 집합의 상이 서로소인 열린집합들의 하나에 든다는 것과 같은 내용이다. (2)는 출처의 homotopy lifting lemma 의 증명(homotopy.tex:479)이 p⁻¹({b}) 가 discrete 라고 증명 없이 쓰는 것과 같은 내용이다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "Definition 2.1, p. 5; 2절 첫 문장, p. 5"
    checked: original
    note: "출처 Definition 2.1 은 피복 사상을 연속 전사 p : Y → X 로서 모든 x ∈ X 에 근방 U(evenly covered neighborhood)와 이산집합 F 와 위상동형사상 U × F → p⁻¹(U) 가 있어, 이것을 거친 p 가 첫째 성분의 사영과 같은 것으로 정의한다. 이 항목의 판의 족은 그 위상동형사상으로 U × {d} 를 옮긴 집합들에 맞는다. 출처는 그 앞 문장에서 피복 사상이 국소적으로 사영 X × F → X 처럼 보이는 사상이라고 적는다. (4)는 그 사영 자신이 피복 사상이라는 것이다. 출처의 표기 p : Y → X 를 이 항목도 쓴다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자 확인(독립 검토 없음). 경계 경우에서 거짓인 설명 문장, 틀린 출처 부정 주장, 줄 번호를 고침"
added: 2026-12-08
updated: 2027-01-01
---

:::statement
위상공간과 열린집합, 열린집합의 국소 판정은 [[topological-space]]의 것이고, 이산위상은 [[topology-examples]], 부분공간 위상은 [[subspace-topology]]의 것이다. 연속은 [[continuous-map|위상공간 사이의 연속함수]], 위상동형사상은 [[homeomorphism|위상동형사상]], 연결 부분집합은 [[connected-space|연결공간]]의 것이다. 집합족과 그 합집합 $\bigcup \mathcal{V}$는 [[family-of-sets]], 역상 $p^{-1}(U)$는 [[image-and-preimage]], 함수의 제한 $p|_V$는 [[adding-or-removing-an-element]], 곱집합과 곱위상은 [[product-topology|두 공간의 곱위상]]의 것이다. 아래에서 $X$, $Y$, $Z$는 위상공간이고, 부분집합에는 부분공간 위상을 준다.

**판의 족과 고르게 덮인 열린집합.** $p : Y \to X$가 함수이고 $U$가 $X$의 열린집합이라 하자. $Y$의 부분집합들의 집합족 $\mathcal{V}$가 **$U$ 위의 판의 족**(family of sheets over $U$)인 것은 정확히 다음 넷이 모두 성립할 때이다.

- (a) $\mathcal{V}$의 원소는 모두 $Y$의 열린집합이다.
- (b) $\mathcal{V}$의 서로 다른 두 원소는 서로소이다.
- (c) $\bigcup \mathcal{V} = p^{-1}(U)$이다.
- (d) $\mathcal{V}$의 모든 원소 $V$에서, $p$를 $V$로 제한하고 공역을 $U$로 둔 함수 $p|_V : V \to U$는 위상동형사상이다.

(c)에 의해 $V \in \mathcal{V}$이면 $V \subseteq p^{-1}(U)$이므로 $p|_V$의 값은 모두 $U$에 들고, (d)는 뜻이 있다. $U$ 위의 판의 족이 있을 때 $U$는 $p$에 대하여 **고르게 덮여 있다**(evenly covered)고 한다. $U$ 위의 판의 족 $\mathcal{V}$의 원소를 ($\mathcal{V}$의) **판**(sheet)이라 한다. 판의 족은 $U$로 하나로 정해지지 않을 수 있으므로, 판은 늘 어느 판의 족의 원소인지와 함께 말한다.

**피복 사상.** 함수 $p : Y \to X$가 **피복 사상**(covering map)인 것은 정확히 다음 셋이 모두 성립할 때이다.

- (i) $p$는 연속이다.
- (ii) $p$는 전사이다.
- (iii) $X$의 모든 점 $x$에 대하여, $x \in U$이고 $p$에 대하여 고르게 덮인 $X$의 열린집합 $U$가 있다.

이때 $Y$를 ($p$에 의한) $X$의 **피복 공간**(covering space)이라 한다.

**들어올림.** $p : Y \to X$가 피복 사상이고 $f : Z \to X$가 연속이라 하자. 연속함수 $\tilde f : Z \to Y$로서 $p \circ \tilde f = f$인 것을 $f$의 ($p$를 통한) **들어올림**(lift)이라 한다. 한 $f$의 들어올림은 여럿일 수 있고, $\tilde f$는 그 가운데 하나를 부르는 이름이다.

**기호에 관하여.** 이 강의에서 피복 사상은 $p : Y \to X$로 쓴다. 출처의 $p : E \to B$의 글자 $B$는 열린 공 $B(x, r)$와 겹치므로 쓰지 않는다. 한 항목 안에서 피복 사상과 곱공간의 사영이 함께 나오면 둘에 다른 글자를 쓴다.

다음이 성립한다.

1. (판의 성질) $p : Y \to X$가 함수이고, $U$가 $X$의 열린집합이며, $\mathcal{V}$가 $U$ 위의 판의 족이라 하자.
   - (i) $p^{-1}(U)$의 모든 점 $y$에 대하여, $y \in V$인 $V \in \mathcal{V}$가 정확히 하나 있다.
   - (ii) $V \in \mathcal{V}$이고 $x \in U$이면, $p(y) = x$인 $y \in V$가 정확히 하나 있다. 또 $x \in U$이면, $V \in \mathcal{V}$를 $V$의 그 점으로 보내는 함수 $\mathcal{V} \to p^{-1}(\{x\})$는 전단사이다.
   - (iii) $C$가 $Y$의 연결 부분집합이고 $C \ne \emptyset$이며 $C \subseteq p^{-1}(U)$이면, $C \subseteq V$인 $V \in \mathcal{V}$가 정확히 하나 있다.
   - (iv) $V \in \mathcal{V}$이고, $g : Z \to X$가 연속이며 $g$의 값이 모두 $U$에 든다고 하자. $z \in Z$에서의 값이 $(p|_V)^{-1}(g(z))$인 함수 $h : Z \to Y$는 연속이고, 값이 모두 $V$에 들며, $p \circ h = g$이다. 또 값이 모두 $V$에 들고 $p \circ h' = g$인 함수 $h' : Z \to Y$는 $h$ 하나뿐이다.
2. (섬유는 이산공간) $p : Y \to X$가 피복 사상이고 $x \in X$이면, $p^{-1}(\{x\})$에 $Y$의 부분공간 위상을 준 것은 이산위상이다.
3. (위상동형사상) 위상동형사상 $p : Y \to X$는 피복 사상이다. $X$의 열린집합 $X$ 위에서 $\{Y\}$가 판의 족이다.
4. (이산공간과의 곱의 사영) $D$가 공집합이 아닌 집합이고 이산위상을 주며, $X \times D$에 곱위상을 준다고 하자. $(x, d)$를 $x$로 보내는 사영 $p : X \times D \to X$는 피복 사상이다. $X$의 열린집합 $X$ 위에서 $\{X \times \{d\} : d \in D\}$가 판의 족이다.
:::

:::english
Topological spaces, open sets and the local criterion for open sets are as in the entry on topological spaces; the discrete topology is as in the entry on examples of topologies, and the subspace topology as in the entry on the subspace topology. Continuity, homeomorphisms and connected subsets are as in the entries on continuous maps, homeomorphisms and connected spaces. Families of sets and their unions, preimages, restrictions, product sets and the product topology are as in the corresponding entries. Below, $X$, $Y$, $Z$ are topological spaces, and subsets carry the subspace topology.

**Families of sheets and evenly covered open sets.** Let $p : Y \to X$ be a function and $U$ an open set of $X$. A family $\mathcal{V}$ of subsets of $Y$ is a **family of sheets over $U$** exactly when all four of the following hold.

- (a) Every member of $\mathcal{V}$ is an open set of $Y$.
- (b) Any two distinct members of $\mathcal{V}$ are disjoint.
- (c) $\bigcup \mathcal{V} = p^{-1}(U)$.
- (d) For every member $V$ of $\mathcal{V}$, the function $p|_V : V \to U$ obtained by restricting $p$ to $V$ and taking $U$ as codomain is a homeomorphism.

By (c), if $V \in \mathcal{V}$ then $V \subseteq p^{-1}(U)$, so all values of $p|_V$ lie in $U$ and (d) makes sense. When there is a family of sheets over $U$, we say that $U$ is **evenly covered** by $p$. A member of a family of sheets $\mathcal{V}$ over $U$ is called a **sheet** (of $\mathcal{V}$). A family of sheets need not be determined by $U$ alone, so a sheet is always spoken of together with the family it belongs to.

**Covering maps.** A function $p : Y \to X$ is a **covering map** exactly when all three of the following hold.

- (i) $p$ is continuous.
- (ii) $p$ is surjective.
- (iii) For every point $x$ of $X$ there is an open set $U$ of $X$ with $x \in U$ that is evenly covered by $p$.

In this case $Y$ is called a **covering space** of $X$ (by $p$).

**Lifts.** Let $p : Y \to X$ be a covering map and $f : Z \to X$ continuous. A continuous function $\tilde f : Z \to Y$ with $p \circ \tilde f = f$ is called a **lift** of $f$ (through $p$). A map $f$ may have several lifts, and $\tilde f$ is a name for one of them.

**On notation.** In this course a covering map is written $p : Y \to X$. The letter $B$ of the source's $p : E \to B$ clashes with the open ball $B(x, r)$ and is not used. When a covering map and a projection of a product space occur in the same entry, they get different letters.

The following hold.

1. (Properties of sheets) Let $p : Y \to X$ be a function, $U$ an open set of $X$ and $\mathcal{V}$ a family of sheets over $U$.
   - (i) For every point $y$ of $p^{-1}(U)$ there is exactly one $V \in \mathcal{V}$ with $y \in V$.
   - (ii) If $V \in \mathcal{V}$ and $x \in U$, there is exactly one $y \in V$ with $p(y) = x$. Moreover, if $x \in U$, the function $\mathcal{V} \to p^{-1}(\{x\})$ sending $V \in \mathcal{V}$ to that point of $V$ is a bijection.
   - (iii) If $C$ is a nonempty connected subset of $Y$ with $C \subseteq p^{-1}(U)$, there is exactly one $V \in \mathcal{V}$ with $C \subseteq V$.
   - (iv) Let $V \in \mathcal{V}$ and let $g : Z \to X$ be continuous with all values in $U$. The function $h : Z \to Y$ whose value at $z \in Z$ is $(p|_V)^{-1}(g(z))$ is continuous, all its values lie in $V$, and $p \circ h = g$. Moreover, $h$ is the only function $h' : Z \to Y$ with all values in $V$ and $p \circ h' = g$.
2. (Fibres are discrete) If $p : Y \to X$ is a covering map and $x \in X$, then the subspace topology of $Y$ on $p^{-1}(\{x\})$ is the discrete topology.
3. (Homeomorphisms) A homeomorphism $p : Y \to X$ is a covering map. Over the open set $X$ of $X$, $\{Y\}$ is a family of sheets.
4. (Projection from a product with a discrete space) Let $D$ be a nonempty set with the discrete topology, and give $X \times D$ the product topology. The projection $p : X \times D \to X$ sending $(x, d)$ to $x$ is a covering map. Over the open set $X$ of $X$, $\{X \times \{d\} : d \in D\}$ is a family of sheets.
:::

## 직관

피복 사상은 위에서 내려다본 모습이 아래 공간 $X$와 같아 보이는 여러 겹의 공간 $Y$를 납작하게 눌러 $X$ 위에 포개는 사상입니다. 아래의 작은 열린집합 $U$를 하나 들어 그 위를 보면, $Y$에서는 $U$와 똑같이 생긴 조각들이 서로 떨어져 층층이 쌓여 있습니다. 이 조각이 판이고, $p$는 판 하나하나를 $U$ 위로 겹치지 않게 그대로 내려놓습니다. 그래서 $U$의 한 점 $x$ 위에는 판마다 점이 정확히 하나씩 있습니다((1)의 (ii)).

판이 서로 떨어진 열린집합이라는 것이 가장 많이 쓰입니다. 끊기지 않은 덩어리(연결 집합)는 $p^{-1}(U)$ 안에서 두 판에 걸칠 수 없으므로 한 판에 통째로 듭니다((1)의 (iii)). 또 $U$ 안에 머무는 연속함수는 판 하나를 정해 그 판의 역으로 끌어올릴 수 있고, 그 판에서 끌어올리는 방법은 그것 하나뿐입니다((1)의 (iv)). 뒤의 들어올림의 정리들은 모두 이 두 사실을 작은 조각마다 쓴 것입니다.

피복 사상의 요구는 점 하나의 둘레에서 위상동형이 되는 것에서 그치지 않습니다. 한 열린집합 $U$의 역상 전체가 판들로 남김없이 나뉘어야 하고, 그래서 $U$의 점마다 그 위에 놓인 점들이 판들과 하나씩 짝지어집니다((1)의 (ii)). 특히 판이 유한 개이면 $U$의 모든 점 위에 같은 개수의 점이 놓입니다. 아래 반례는 그 개수가 고르지 않아 피복 사상이 되지 못하는 연속 전사입니다.

:::figure{name="covering-map" alt="아래에 원이 있고 그 위로 실수 직선이 나선으로 감겨 올라간다. 원 위의 열린 호 U 바로 위마다 나선의 파랑 조각이 하나씩 있고, 호의 한 점 x 위의 점들이 세로 점선으로 이어져 있다."}
$e(t) = \exp(2\pi i t)$로 정한 함수 $e : \mathbb{R} \to \mathbb{T}$를, 실수 직선을 원 위의 나선으로 감아 그린 것입니다. 초록 호가 $U$이고 그 바로 위에 놓인 조각이 $e^{-1}(U)$입니다. $Y$를 $(0, 2)$로 바꾸고 $U$가 $1$을 품게 하면 온전하지 않은 주황 조각이 생기는데, 이것이 아래 반례입니다.
:::

## 성질의 증명

:::proof
아래에서 "부분공간 연속 (3)의 (i)"처럼 쓴 것은 [[subspace-and-continuity|부분공간 위상과 연속]]의 번호이다. 함수 $p|_V$가 단사라는 것과 그 역함수 $(p|_V)^{-1} : U \to V$는 (d)와 [[homeomorphism|위상동형사상]]의 정의에서 나온다.

**(1)의 (i).** $y \in p^{-1}(U) = \bigcup \mathcal{V}$이므로 (c)에 의해 $y \in V$인 $V \in \mathcal{V}$가 있다. $y \in V$이고 $y \in V'$인 $V, V' \in \mathcal{V}$에 대하여 $V \ne V'$이면 (b)에 의해 $V \cap V' = \emptyset$인데 $y \in V \cap V'$이므로 어긋난다. 따라서 $V = V'$이다.

**(1)의 (ii).** $p|_V : V \to U$는 전단사이므로 $x \in U$에 대하여 $p|_V(y) = x$, 곧 $p(y) = x$인 $y \in V$가 정확히 하나 있다. $x \in U$라 하고, $V \in \mathcal{V}$에 그 점 $y_V$를 대응시키는 관계 $\Phi$를 생각하자. 앞 문장에 의해 $\Phi$는 $\mathcal{V}$에서 $p^{-1}(\{x\})$로의 함수이다. $\Phi(V) = \Phi(V')$이면 그 점이 $V \cap V'$에 들므로 (b)에 의해 $V = V'$이고, $\Phi$는 단사이다. $y \in p^{-1}(\{x\})$이면 $p(y) = x \in U$이므로 $y \in p^{-1}(U)$이고, (i)에 의해 $y \in V$인 $V \in \mathcal{V}$가 있다. 앞의 하나뿐임에 의해 $\Phi(V) = y$이므로 $\Phi$는 전사이다.

**(1)의 (iii).** $C \ne \emptyset$이므로 $y \in C$가 있고, $y \in p^{-1}(U)$이므로 (i)에 의해 $y \in V$인 $V \in \mathcal{V}$가 있다. $W = \bigcup (\mathcal{V} - \{V\})$로 두자. (a)와 [[topological-space]]의 정의의 (ii)에 의해 $V$와 $W$는 $Y$의 열린집합이다. (b)에 의해 $V \cap W = \emptyset$이고, (c)에 의해 $V \cup W = \bigcup \mathcal{V} = p^{-1}(U)$이므로 $C \subseteq V \cup W$이고 $V \cap W \cap C = \emptyset$이다. [[connected-space|연결공간]]의 (4)의 (i)에 의해 $C \subseteq V$이거나 $C \subseteq W$이다. $y \in C$이고 $y \in V$이므로 $y \notin W$이고, 따라서 $C \subseteq W$가 아니다. 그러므로 $C \subseteq V$이다. $C \subseteq V'$인 $V' \in \mathcal{V}$가 또 있으면 $y \in V \cap V'$이므로 (b)에 의해 $V' = V$이다.

**(1)의 (iv).** $g$의 공역을 $U$로 둔 함수 $g_U : Z \to U$는 부분공간 연속 (3)의 (i)에 의해 연속이다. [[homeomorphism|위상동형사상]]의 (3)의 (ii)에 의해 $(p|_V)^{-1} : U \to V$는 연속이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $(p|_V)^{-1} \circ g_U : Z \to V$는 연속이고, 그 공역을 $Y$로 키운 것이 $h$이므로 부분공간 연속 (3)의 (i)에 의해 $h$는 연속이다. $h$의 값은 $(p|_V)^{-1}$의 값이므로 $V$에 들고, $z \in Z$에서 $p(h(z)) = p|_V\bigl((p|_V)^{-1}(g(z))\bigr) = g(z)$이다. 값이 모두 $V$에 들고 $p \circ h' = g$인 $h'$에 대하여 $z \in Z$이면 $h'(z)$와 $h(z)$는 둘 다 $V$의 점이고 $p|_V(h'(z)) = g(z) = p|_V(h(z))$이므로, $p|_V$가 단사라는 것에 의해 $h'(z) = h(z)$이다. 따라서 $h' = h$이다.

**(2).** $F = p^{-1}(\{x\})$로 두고 $y \in F$라 하자. 피복 사상의 정의의 (iii)에 의해 $x \in U$이고 고르게 덮인 열린집합 $U$가 있고, $U$ 위의 판의 족 $\mathcal{V}$가 있다. $p(y) = x \in U$이므로 (1)의 (i)에 의해 $y \in V$인 $V \in \mathcal{V}$가 있다. $y' \in V \cap F$이면 $y'$과 $y$는 둘 다 $p$의 값이 $x$인 $V$의 점이므로 (1)의 (ii)에 의해 $y' = y$이다. 따라서 $V \cap F = \{y\}$이고, $V$는 $Y$의 열린집합이므로 $\{y\}$는 $F$에서 열려 있다. $A \subseteq F$이면 $A = \bigcup \{\{y\} : y \in A\}$이므로 [[topological-space]]의 정의의 (ii)에 의해 $A$는 $F$에서 열려 있다. 따라서 $F$의 부분공간 위상은 $F$의 모든 부분집합을 원소로 갖고, 곧 이산위상이다([[topology-examples]]).

**(3).** $p$는 위상동형사상이므로 연속인 전단사이고, 특히 전사이다. $X$는 $X$의 열린집합이다. $\mathcal{V} = \{Y\}$로 두면 (a) $Y$는 $Y$의 열린집합이고, (b) 서로 다른 두 원소가 없으며, (c) $\bigcup \mathcal{V} = Y = p^{-1}(X)$이고, (d) $p|_Y = p$이며 공역이 $X$이므로 위상동형사상이다. 따라서 $X$는 고르게 덮여 있고, $X$의 모든 점이 $X$에 드므로 정의의 (iii)이 성립한다.

**(4).** [[maps-into-a-product]]의 (1)의 (i)에 의해 $p$는 연속이고, $D \ne \emptyset$이므로 [[product-topology|두 공간의 곱위상]]의 (6)의 (c)에 의해 $p$는 전사이다. $\mathcal{V} = \{X \times \{d\} : d \in D\}$로 두자.
- (a) 이산위상에서 $\{d\}$는 열린집합이므로 곱위상의 (4)에 의해 $X \times \{d\}$는 열려 있다.
- (b) $d \ne d'$이면 $(x, d'') \in (X \times \{d\}) \cap (X \times \{d'\})$에서 $d'' = d$이고 $d'' = d'$이어야 하므로 교집합은 공집합이다. ($X = \emptyset$이면 모든 $X \times \{d\}$가 공집합이어서 같은 원소이므로 따질 것이 없다.)
- (c) $(x, d) \in X \times D$이면 $(x, d) \in X \times \{d\}$이므로 $\bigcup \mathcal{V} = X \times D = p^{-1}(X)$이다.
- (d) [[maps-into-a-product]]의 (4)의 (iii)에 의해 $k(x) = (x, d)$로 정한 $k$를 $X$에서 $X \times \{d\}$로의 함수로 본 것은 위상동형사상이고, 그 역함수는 사영을 $X \times \{d\}$로 제한한 것, 곧 공역을 $X$로 둔 $p|_{X \times \{d\}}$이다. [[homeomorphism|위상동형사상]]의 (3)의 (ii)에 의해 $p|_{X \times \{d\}}$는 위상동형사상이다.

따라서 $\mathcal{V}$는 $X$ 위의 판의 족이고, (3)과 같이 정의의 (iii)이 성립한다.
:::

## 예시와 반례

:::example[두 겹의 직선]
(4)를 $X = \mathbb{R}$, $D = \{0, 1\}$에 쓰면 사영 $p : \mathbb{R} \times \{0, 1\} \to \mathbb{R}$은 피복 사상입니다. $\mathbb{R}$ 위의 판의 족 $\{\mathbb{R} \times \{0\}, \mathbb{R} \times \{1\}\}$은 직선 두 줄이고, 실수 $x$ 위에는 $(x, 0)$과 $(x, 1)$이 하나씩 있습니다. 이것이 (1)의 (ii)의 전단사이고, 섬유 $\{(x, 0), (x, 1)\}$의 부분공간 위상은 (2)에 의해 이산위상입니다.

연속함수 $f : \mathbb{R} \to \mathbb{R}$이 주어지면 $z$에서의 값이 $(f(z), 0)$인 함수와 $(f(z), 1)$인 함수는 둘 다 [[maps-into-a-product]]의 (4)의 (i)에 의해 연속이고 $p$를 거치면 $f$가 되므로, $f$의 들어올림입니다. 한 $f$에 들어올림이 둘 있습니다.
:::

:::counterexample[$(0, 2)$로 제한한 $e$]
[[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 함수 $e(t) = \exp(2\pi i t)$를 열린구간 $(0, 2)$로 제한하고 공역을 원 $\mathbb{T}$로 둔 함수를 $q : (0, 2) \to \mathbb{T}$라 합시다. $q$는 연속인 전사이지만 피복 사상이 아닙니다.

연속은 그 항목의 (1)의 (i)과 [[subspace-and-continuity|부분공간 위상과 연속]]의 (2)에서 나옵니다. $\tfrac{1}{2} \le t < \tfrac{3}{2}$인 $t$는 모두 $(0, 2)$에 들므로, 그 항목의 (1)의 (iii)을 $a = \tfrac{1}{2}$에 쓰면 $q$는 전사입니다.

$1 \in \mathbb{T}$를 품는 열린집합 $U$가 $q$에 대하여 고르게 덮여 있고 $\mathcal{V}$가 $U$ 위의 판의 족이라 해 봅시다. 먼저 $q^{-1}(\{1\}) = \{1\}$입니다. $0 < s < 2$이고 $e(s) = 1 = e(1)$이면 그 항목의 (1)의 (ii)에 의해 $s - 1$은 정수이고 $-1 < s - 1 < 1$이므로, [[prime-number]]의 (Z1)에 의해 $s - 1 = 0$입니다. 그러면 (1)의 (ii)의 전단사 $\mathcal{V} \to q^{-1}(\{1\})$에 의해 $\mathcal{V}$는 원소가 하나뿐이고, 그것을 $V$라 하면 (c)에 의해 $V = q^{-1}(U)$입니다.

$q$가 연속이므로 $q^{-1}(U)$는 $(0, 2)$에서 열려 있고 $1$을 품습니다. $(0, 2)$는 $\mathbb{R}$에서 열려 있으므로([[open-and-closed-sets-of-reals]]의 (1)) [[subspace-topology]]의 (3)의 (ii)에 의해 $q^{-1}(U)$는 $\mathbb{R}$에서도 열려 있고, [[open-ball]]의 (5)에 의해 $(1 - \varepsilon, 1 + \varepsilon) \subseteq q^{-1}(U)$인 $\varepsilon > 0$이 있습니다. $\varepsilon' = \min(\varepsilon, 1)$, $s = 1 - \varepsilon'/2$로 두면 $0 < s < 1$이고 $s \in q^{-1}(U)$입니다. 또 $s + 1 \in (1, 2)$이고 $q(s + 1) = q(s) \in U$이므로 $s + 1 \in q^{-1}(U)$입니다. 서로 다른 두 점 $s$, $s + 1$이 판 $V$에 들고 $q$의 값이 같으므로 $q|_V$는 단사가 아니고, (d)와 어긋납니다. 따라서 $1$을 품는 열린집합은 어느 것도 고르게 덮여 있지 않습니다.

판이 하나뿐이라는 것이 문제의 뿌리입니다. $1$ 바로 왼쪽의 점 $s$에서 $q(s)$ 위에는 $s$와 $s + 1$ 두 점이 있는데 $1$ 위에는 점이 하나뿐이어서, $1$을 품는 열린집합 위의 점들 위에 놓인 점의 개수가 고르지 않습니다.
:::

## 확인 질문

:::check[피복 사상 $p : Y \to X$에서 $Y = \emptyset$일 수 있는가?]
$X = \emptyset$일 때만 그렇습니다. $p$는 전사이므로 $X$의 점 $x$가 있으면 $p(y) = x$인 $y \in Y$가 있어 $Y \ne \emptyset$입니다. 거꾸로 $X = Y = \emptyset$이면 함수 $\emptyset : \emptyset \to \emptyset$은 [[continuous-map]]의 (7)에 의해 연속이고, 전사이며, 정의의 (iii)은 따질 점이 없어 성립하므로 피복 사상입니다. (3)의 위상동형사상의 경우이기도 합니다.
:::

:::check[(1)의 (iii)에서 $C$가 연결이라는 가정을 빼면 무엇이 잘못되는가?]
두 판에 걸칠 수 있습니다. 예시 '두 겹의 직선'에서 $U = \mathbb{R}$이고 $C = \{(0, 0), (0, 1)\}$이면 $C \subseteq p^{-1}(\mathbb{R})$이지만 $C$는 어느 한 판에도 들지 않습니다. 이 $C$는 서로소인 두 열린집합 $\mathbb{R} \times \{0\}$, $\mathbb{R} \times \{1\}$에 나뉘어 들므로 연결이 아닙니다.
:::
