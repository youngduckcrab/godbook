---
title: 기하 순서격자와 단순 매트로이드
title_en: Geometric Lattices and Simple Matroids
aliases: [기하 순서격자와 단순 매트로이드, 기하 순서격자의 매트로이드, geometric lattices and simple matroids]
kind: theorem
field: combinatorics
msc: ["05B35", "06C10"]
level: undergrad
summary: 매트로이드의 플랫의 순서격자는 언제나 기하 순서격자이다. 거꾸로 기하 순서격자가 있으면 원자의 집합 위에 단순 매트로이드가 하나 정해지고, 그 플랫의 순서격자가 처음 순서격자와 순서동형이다. 그래서 단순 매트로이드와 기하 순서격자는 동형을 빼면 같은 것이다.
requires: [matroid, rank-function-of-a-matroid, closure-in-a-matroid, loops-and-parallel-elements, lattice-of-flats, order-lattice, geometric-lattice, order-preserving-map, finite-set, prime-number, well-ordering-principle, covering-relation-and-hasse-diagram, order-lattice-examples]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "7.2 Proposition 7.2.2 의 4, p.112, 단순 매트로이드와의 대응 p.113; 4.2 p.66"
    checked: original
    note: "p.112 의 4 는 매트로이드의 플랫의 순서격자인 것과 기하 순서격자인 것이 같은 조건이라는 진술이다. p.113 에 단순 매트로이드와 기하 순서격자의 대응이 한 문장으로 있다. p.66 에는 벡터의 집합의 플랫 전체가 기하 순서격자라는 것과, 기하 순서격자가 본질적으로 매트로이드와 같다는 말이 있다. 증명은 없다."
  - ref: godsil-introduction-to-the-moebius-function
    loc: "17 Broken Circuits, p.27–28"
    checked: original
    note: "기하 순서격자의 원자의 집합 위에 (2)와 같은 랭크를 정하고 그것이 매트로이드이며 플랫이 순서격자의 원소와 대응한다고 적는다. 네 성질에 증명을 붙이지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 출처 메모의 번호와 쪽수, 인용 번호를 보완. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
매트로이드, 바탕 집합, 동형은 [[matroid]], 랭크 $r_M$은 [[rank-function-of-a-matroid|매트로이드의 랭크 함수]], 폐포 $\operatorname{cl}_M$과 플랫은 [[closure-in-a-matroid|매트로이드의 폐포와 플랫]], 고리와 단순 매트로이드는 [[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]], 플랫의 순서격자 $\mathscr{L}(M)$은 [[lattice-of-flats|플랫의 순서격자]]의 것이다. 순서격자와 $\vee$, $\wedge$, $0_L$, $\sup S$는 [[order-lattice|순서격자]], 원자, $\operatorname{At}_L(x)$, 기하 순서격자와 그 조건 (ㄱ), (ㄴ), 랭크 $\rho_L$은 [[geometric-lattice|기하 순서격자]], 순서동형사상과 순서동형은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 것이다. [[finite-set|유한집합]] $A$의 원소의 개수를 $|A|$로 쓴다. 다음이 성립한다.

1. (플랫의 순서격자는 기하 순서격자이다) $M$이 매트로이드이면 $\mathscr{L}(M)$은 기하 순서격자이고, 모든 플랫 $F$에서 $\rho_{\mathscr{L}(M)}(F) = r_M(F)$이다. $\mathscr{L}(M)$의 원자는 랭크가 $1$인 플랫이다.
2. (기하 순서격자에서 매트로이드로) $L$이 기하 순서격자이고 $P$가 $L$의 원자 전체의 집합이라 하자.
   - (i) 모든 $A \subseteq P$에서 $r_N(A) = \rho_L(\sup A)$인 $P$ 위의 매트로이드 $N$이 정확히 하나 있고, $N$은 단순하다. 이 매트로이드를 $M_L$로 쓴다.
   - (ii) $A \subseteq P$이면 $\operatorname{cl}_{M_L}(A) = \operatorname{At}_L(\sup A)$이다.
   - (iii) $x$에 $\operatorname{At}_L(x)$를 대응시키는 함수는 $L$에서 $\mathscr{L}(M_L)$로의 순서동형사상이다.
3. (단순 매트로이드)
   - (i) $M$이 단순 매트로이드이면 $M$의 바탕 집합의 원소 $e$에 $\{e\}$를 대응시키는 함수는 $M$에서 $M_{\mathscr{L}(M)}$으로의 동형이다.
   - (ii) 두 단순 매트로이드 $M$과 $M'$이 동형인 것은 정확히 $\mathscr{L}(M)$과 $\mathscr{L}(M')$이 순서동형일 때이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
Matroids, ground sets and isomorphisms of matroids are as in the entry on matroids, the rank $r_M$ as in the entry on the rank function of a matroid, the closure $\operatorname{cl}_M$ and flats as in the entry on closure and flats, loops and simple matroids as in the entry on loops and parallel elements, and the lattice of flats $\mathscr{L}(M)$ as in its entry. Lattices with $\vee$, $\wedge$, $0_L$, $\sup S$ are as in the entry on lattices in the sense of order theory, atoms, $\operatorname{At}_L(x)$, geometric lattices with their conditions (ㄱ), (ㄴ), and the rank $\rho_L$ as in the entry on geometric lattices, and order isomorphisms and order-isomorphic sets as in the entry on order-preserving maps. Write $|A|$ for the number of elements of a finite set $A$. The following hold.

1. (The lattice of flats is a geometric lattice) If $M$ is a matroid, then $\mathscr{L}(M)$ is a geometric lattice, and $\rho_{\mathscr{L}(M)}(F) = r_M(F)$ for every flat $F$. The atoms of $\mathscr{L}(M)$ are the flats of rank $1$.
2. (From a geometric lattice to a matroid) Let $L$ be a geometric lattice and let $P$ be the set of all atoms of $L$.
   - (i) There is exactly one matroid $N$ on $P$ such that $r_N(A) = \rho_L(\sup A)$ for every $A \subseteq P$, and $N$ is simple. Write $M_L$ for this matroid.
   - (ii) If $A \subseteq P$, then $\operatorname{cl}_{M_L}(A) = \operatorname{At}_L(\sup A)$.
   - (iii) The function sending $x$ to $\operatorname{At}_L(x)$ is an order isomorphism from $L$ to $\mathscr{L}(M_L)$.
3. (Simple matroids)
   - (i) If $M$ is a simple matroid, then the function sending an element $e$ of the ground set of $M$ to $\{e\}$ is an isomorphism from $M$ to $M_{\mathscr{L}(M)}$.
   - (ii) Two simple matroids $M$ and $M'$ are isomorphic if and only if $\mathscr{L}(M)$ and $\mathscr{L}(M')$ are order-isomorphic.

For computations and the order of integers, the proof uses (Z1) from the entry on prime numbers and the laws of computation, (Z5)–(Z7) and (L1)–(L3) accepted in the statement of the entry on the well-ordering principle.
:::

## 직관

매트로이드는 "점들의 모임에 랭크를 준 것"이고, 기하 순서격자는 "점, 직선, 평면, …이 서로 어떻게 포함되는가"를 적은 것입니다. 점들에서 시작하면 점들이 만드는 직선과 평면이 정해지고, 거꾸로 포함 관계만 알아도 점은 가장 아래의 것(원자)이므로 되찾을 수 있습니다. 정리는 이 두 가지 기록이 같은 정보를 담는다는 것입니다.

단서가 하나 있습니다. 플랫의 순서격자는 고리와 평행을 기억하지 못합니다. 고리는 모든 플랫에 들어 있고, 평행한 두 원소는 늘 함께 들어 있어서, 포함 관계만 보면 있는지 없는지 알 수 없습니다. 그래서 되찾는 것은 단순 매트로이드입니다.

## 증명

:::idea
(1)은 랭크의 준모듈러 부등식이 (ㄴ)이 된다는 것이다. (2)에서는 거꾸로 $\rho_L$의 준모듈러 부등식으로 원자의 집합 위의 함수가 랭크의 조건을 만족하는 것을 보고, 폐포를 계산하면 플랫이 $\operatorname{At}_L(x)$ 꼴임을 안다. (3)은 두 과정을 이어 본 것이다.
:::

:::hint
$F \cap G \lessdot F$이면 $r_M(F \cup G)$는 $r_M(G)$보다 얼마나 클 수 있습니까? 또 $F \subseteq G$일 수 있습니까?
:::

:::hint
원자의 집합 $A$에 원자 $p$를 더해도 $\rho_L(\sup A)$가 그대로라면 $p$와 $\sup A$는 어떤 관계입니까?
:::

:::proof
**(1)의 증명.** $E$를 $M$의 바탕 집합이라 하고, $\mathscr{L}(M)$이 유한집합이고 순서격자라는 것과 두 연산의 식([[lattice-of-flats|플랫의 순서격자]]의 (1))을 쓴다. $r_M(\operatorname{cl}_M(\emptyset)) = r_M(\emptyset) = 0$이므로 그 항목의 (2)의 (ii)에 의해 원자는 정확히 랭크가 $1$인 플랫이다. 최소 원소 $\operatorname{cl}_M(\emptyset)$은 모든 플랫의 부분집합이기 때문이다.

(ㄱ): $F$가 플랫이고 $\mathcal{S} = \{\operatorname{cl}_M(\{e\}) : e \in F - \operatorname{cl}_M(\emptyset)\}$라 하자. $e$가 고리가 아니면 $r_M(\{e\}) = 1$이므로 $\mathcal{S}$의 원소는 원자이고, $\operatorname{cl}_M(\{e\}) \subseteq \operatorname{cl}_M(F) = F$이다. $H = \sup \mathcal{S}$라 하면 $H \subseteq F$이다. $H$는 플랫이므로 고리를 모두 포함하고, $F$의 고리가 아닌 원소도 모두 포함한다. 따라서 $H = F$이다. $F$는 원자로 이루어진 집합의 상한이다.

(ㄴ): $F$, $G$가 플랫이고 $F \cap G \lessdot F$라 하자. $r_M(F) = r_M(F \cap G) + 1$이다. 준모듈러 부등식에 의해
$$
\begin{aligned}
&r_M(F \vee G) \\
&\quad = r_M(F \cup G) \\
&\quad \le r_M(F) + r_M(G) - r_M(F \cap G) \\
&\quad = r_M(G) + 1
\end{aligned}
$$
이다. 첫 등식은 $F \vee G = \operatorname{cl}_M(F \cup G)$와 [[closure-in-a-matroid|매트로이드의 폐포와 플랫]]의 (1)의 (iv)이다. $F \subseteq G$이면 $F \cap G = F$가 되어 어긋나므로 $G \ne F \vee G$이고, 플랫의 순서격자의 (2)의 (i)에 의해 $r_M(G) < r_M(F \vee G)$이다. 따라서 $r_M(F \vee G) = r_M(G) + 1$이고 $G \lessdot F \vee G$이다.

$\operatorname{cl}_M(\emptyset)$에서 $F$까지 $\lessdot$로 이은 열의 길이는 플랫의 순서격자의 (4)에 의해 $r_M(F) - 0$이므로 $\rho_{\mathscr{L}(M)}(F) = r_M(F)$이다.

**(2)의 증명.** (i): $A \subseteq P$에서 $r(A) = \rho_L(\sup A)$로 둔다. [[rank-function-of-a-matroid|매트로이드의 랭크 함수]]의 (4)의 세 조건을 확인한다. [[geometric-lattice|기하 순서격자]]의 (5)에 의해 $0 \le r(A) \le |A|$이다. $A \subseteq B$이면 $\sup A \preceq \sup B$이므로 $r(A) \le r(B)$이다. $\sup(A \cup B) = \sup A \vee \sup B$이고, $\sup(A \cap B)$는 $\sup A$ 이하이고 $\sup B$ 이하이므로 $\sup(A \cap B) \preceq \sup A \wedge \sup B$이다([[order-lattice|순서격자]]의 (4)의 (ii)와 (2)의 (i)). 기하 순서격자의 (2)의 (ii)와 (3)에 의해
$$
\begin{aligned}
&r(A \cup B) + r(A \cap B) \\
&\quad \le \rho_L(\sup A \vee \sup B) \\
&\qquad + \rho_L(\sup A \wedge \sup B) \\
&\quad \le r(A) + r(B)
\end{aligned}
$$
이다. 따라서 랭크 함수가 $r$인 매트로이드 $N$이 정확히 하나 있다. $r(\emptyset) = 0$이고, $p \in P$이면 $r(\{p\}) = \rho_L(p) = 1$이며, 서로 다른 $p, q \in P$에서 $r(\{p, q\}) = 2$이다(기하 순서격자의 (5)). 크기가 $2$ 이하인 부분집합이 모두 독립이므로 $N$은 단순하다([[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]]의 (4)).

(ii): $p \in P$이고 $s = \sup A$라 하자. $\sup(A \cup \{p\}) = s \vee p$이므로 $p \in \operatorname{cl}_{M_L}(A)$인 것은 $\rho_L(s \vee p) = \rho_L(s)$인 것이다. $s \preceq s \vee p$이고 $s \prec s \vee p$이면 $\rho_L(s) < \rho_L(s \vee p)$이므로, 이것은 $s \vee p = s$, 곧 $p \preceq s$인 것과 같다.

(iii): $x \in L$이면 (ㄱ)에 의해 $\sup \operatorname{At}_L(x) = x$이므로 (ii)에 의해 $\operatorname{At}_L(x)$의 폐포는 $\operatorname{At}_L(x)$이다. 곧 $\operatorname{At}_L(x)$는 $M_L$의 플랫이다. $F$가 $M_L$의 플랫이면 (ii)에 의해 $F = \operatorname{At}_L(\sup F)$이므로 이 함수는 $\mathscr{L}(M_L)$로의 전사이다. $x \preceq y$이면 $\operatorname{At}_L(x) \subseteq \operatorname{At}_L(y)$이고, 거꾸로 $\operatorname{At}_L(x) \subseteq \operatorname{At}_L(y)$이면 두 집합의 상한을 잡아 $x \preceq y$이다. 따라서 단사이고 순서동형사상이다.

**(3)의 증명.** (i): $M$이 단순하므로 $\operatorname{cl}_M(\emptyset) = \emptyset$이고 모든 $e \in E$에서 $\{e\}$는 플랫이다(고리와 평행한 원소의 (4)). $r_M(\{e\}) = 1$이므로 $\{e\}$는 $\mathscr{L}(M)$의 원자이다. 거꾸로 $F$가 원자이면 $r_M(F) = 1$이므로 $F \ne \emptyset$이다. $e \in F$이면 $\{e\} \subseteq F$이고 두 플랫의 랭크가 같으므로 $F = \{e\}$이다. 따라서 $e$에 $\{e\}$를 대응시키는 함수 $\varphi$는 $E$에서 원자 전체의 집합으로의 전단사이다. $A \subseteq E$이면 플랫의 순서격자의 (1)의 (ii)에 의해 $\sup \varphi(A) = \operatorname{cl}_M(A)$이므로 $M_{\mathscr{L}(M)}$에서 $\varphi(A)$의 랭크는 (1)에 의해 $r_M(\operatorname{cl}_M(A)) = r_M(A)$이다. $|\varphi(A)| = |A|$이고, 독립인 것은 랭크가 크기와 같은 것이므로 $\varphi$는 동형이다.

(ii): $\varphi$가 $M$에서 $M'$으로의 동형이라 하자. $A$의 부분집합인 독립집합과 $\varphi(A)$의 부분집합인 독립집합이 $\varphi$로 짝지어지므로 $r_{M'}(\varphi(A)) = r_M(A)$이고, $\operatorname{cl}_{M'}(\varphi(A)) = \varphi(\operatorname{cl}_M(A))$이다. 따라서 $F$가 $M$의 플랫인 것은 정확히 $\varphi(F)$가 $M'$의 플랫일 때이다. $\varphi$가 전단사이므로 $F$에 $\varphi(F)$를 대응시키는 함수는 $\mathscr{L}(M)$에서 $\mathscr{L}(M')$으로의 순서동형사상이다.

거꾸로 $\theta$가 $L = \mathscr{L}(M)$에서 $L' = \mathscr{L}(M')$으로의 순서동형사상이라 하자. $\theta(0_L) = 0_{L'}$이고 $\theta$는 두 원소의 상한을 상한으로 보내므로(순서격자의 (6)의 (ii)), 유한집합의 상한도 상한으로 보낸다. $\theta$와 그 역함수는 $\lessdot$를 지키므로([[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]]의 (5)의 (i)) 원자를 원자로 짝짓고 $\rho_{L'}(\theta(x)) = \rho_L(x)$이다. 따라서 원자의 집합 $A$에 대하여 $\rho_{L'}(\sup \theta(A)) = \rho_L(\sup A)$이고, 랭크가 같으므로 $\theta$를 원자의 집합으로 좁힌 것은 $M_L$에서 $M_{L'}$으로의 동형이다. (i)에 의해 $M$은 $M_L$과, $M'$은 $M_{L'}$과 동형이므로 $M$과 $M'$은 동형이다([[matroid]]의 (4)의 (i)).
:::

## 예시와 반례

:::example[나란한 원소가 셋인 순서격자]
[[order-lattice-examples|순서격자의 예와 순서격자가 아닌 예]]의 $M_3$에는 원자가 $a$, $b$, $c$의 셋 있고, 둘 이상의 상한은 최대 원소이며 그 랭크는 $2$입니다. 그러므로 이 순서격자에서 나온 매트로이드에서는 크기가 $2$ 이하인 부분집합이 독립이고, 이것은 $U_{2,3}$과 동형입니다. $U_{2,3}$의 플랫의 순서격자를 구하면 다시 처음의 것이 됩니다.
:::

:::counterexample[단순하지 않으면 순서격자가 매트로이드를 정하지 못한다]
$U_{1,1}$의 플랫은 $\emptyset$과 $\{1\}$이고, $U_{1,2}$의 플랫은 $\emptyset$과 $\{1, 2\}$입니다. 두 순서격자는 모두 원소가 둘인 사슬이라 순서동형이지만, 바탕 집합의 크기가 달라 두 매트로이드는 동형이 아닙니다. $U_{1,2}$에서는 $1$과 $2$가 평행합니다. $U_{1,2}$에서 (2)로 매트로이드를 만들면 원자가 하나이므로 $U_{1,1}$과 동형인 것이 나옵니다. 평행한 원소가 하나로 합쳐진 셈입니다.
:::

## 확인 질문

:::check[원소가 하나인 순서격자에서 나오는 매트로이드는 무엇인가?]
원자가 없으므로 바탕 집합이 $\emptyset$인 매트로이드입니다. 플랫은 $\emptyset$ 하나이고, 그 순서격자는 다시 원소가 하나입니다.
:::

:::check[$X$가 유한집합일 때 $\mathscr{P}(X)$에서 나오는 매트로이드는 무엇인가?]
원자는 원소가 하나인 부분집합이고, 그 가운데 $k$개의 상한은 원소가 $k$개인 집합이라 랭크가 $k$입니다. 모든 부분집합이 독립이므로 자유 매트로이드이고, $X$ 위의 자유 매트로이드와 동형입니다.
:::
