---
title: 힐베르트 공간의 직교분해
title_en: Orthogonal Decomposition of a Hilbert Space
aliases: [사영 정리, 닫힌 부분공간으로의 직교사영, 부분집합의 생성, 두 번 취한 직교 여공간, 직교사영 작용소, projection theorem, orthogonal decomposition theorem, linear span of a set]
kind: theorem
field: functional-analysis
msc: ["46C05", "47A05"]
level: undergrad
summary: 힐베르트 공간의 닫힌 부분공간 M 에는 모든 벡터의 직교사영이 있고 공간은 M 과 그 직교 여공간의 합으로 나뉜다. 부분집합의 직교 여공간을 두 번 취하면 생성의 폐포가 되고, 생성이 조밀한 것은 직교 여공간이 영공간인 것과 같으며, 직교사영은 대칭이고 멱등인 선형사상과 같은 것임을 증명한다.
requires: [normed-space, hilbert-space, closest-point-in-a-hilbert-space, inner-product-space, complex-inner-product-space, norm-in-inner-product-space, norm-in-complex-inner-product-space, orthogonal-vectors, orthogonality-in-complex-inner-product-space, orthogonal-projection, complex-orthogonal-projection, orthogonal-complement, complex-orthogonal-complement, span-and-independence-over-a-field, linear-maps-over-a-field, cantor-complete-metric-space, norms-on-finite-dimensional-spaces, dimension-over-a-field, convex-set, bounded-linear-operator, space-of-bounded-operators, function-composition, inverse-function, closed-set, dense-subset, interior-and-closure, normed-space-examples, space-of-bounded-functions-is-banach, lp-space-on-a-set, change-of-variables]
proof: full
sources:
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "2절 Hilbert Spaces, 2.0.5 Corollary (p.6)"
    checked: original
    note: "힐베르트 공간의 닫힌 부분공간 Y 에서 벡터가 Y 와 Y^⊥ 의 원소의 합으로 하나뿐인 방법으로 쓰이고, Y 의 원소는 가장 가까운 벡터이며, (Y^⊥)^⊥ = Y 이고 Y 로의 직교사영이 있다는 진술이다. (2)와 (4)의 닫힌 부분공간의 경우이다. 출처는 가장 가까운 벡터의 정리의 따름정리로 진술만 한다."
  - ref: arcozzi-functional-analysis
    loc: "2.1.3 Projections onto subspaces, Proposition 2.2, Exercise 2.5, Theorem 2.1, Exercise 2.6, Proposition 2.3 (pp.42–44)"
    checked: original
    note: "Theorem 2.1 이 (2)이고, 출처는 거리의 제곱을 실수 t 의 함수로 보아 미분해 직교를 얻는다. 이 항목은 앞 항목의 부등식 판정과 직교사영이 가장 가까운 원소라는 정리로 얻는다. Proposition 2.2 (i)과 Exercise 2.5 가 (1)과 (4)이고, 그 (iii)은 부분공간 M 에서 (M^⊥)^⊥ 이 M 의 폐포라는 것이다. Exercise 2.6 이 (3)의 성질들이다. Proposition 2.3 은 힐베르트 공간에서 유계이고 자기수반이며 멱등인 작용소가 직교사영이라는 것이다. (6)은 유계를 가정하지 않고 대칭 등식에서 끌어내며, 완비가 아닌 내적공간에서도 성립한다."
  - ref: mathlib4-functional-analysis
    loc: "Mathlib/Analysis/InnerProductSpace/Projection/Basic.lean, HasOrthogonalProjection.ofCompleteSpace :57, isCompl_orthogonal :100, starProjection_norm_le :376, norm_starProjection :415, LinearMap.isSymmetricProjection_iff_eq_coe_starProjection_range :624"
    checked: original
    note: "완비인 부분공간에는 전체 공간이 완비가 아니어도 직교사영이 있다는 것, 부분공간과 직교 여공간이 서로 여공간이라는 것, 영공간이 아닌 부분공간으로의 직교사영의 노름이 1 이라는 것, 대칭이고 멱등인 선형사상이 자신의 상으로의 직교사영이라는 것이다. 각각 (2), (3), (6)에 해당한다."
  - ref: treil-linear-algebra-done-wrong
    loc: "Chapter 5, §2. Orthogonality. Orthogonal and orthonormal bases., Lemma 2.3 (p.126); Chapter 5, §3. Orthogonal projection and Gram-Schmidt orthogonalization, Definition 3.1, Theorem 3.2 (pp.129–130), 3.3소절 (p.133), Exercise 3.11, 3.12 (p.134), 3.13 (pp.134–135); Chapter 5, §5. Adjoint of a linear transformation. Fundamental subspaces revisited., Exercise 5.6 (p.146)"
    checked: original
    note: "출처의 공간은 유한차원이고 내적은 이 항목처럼 첫째 자리에 대하여 선형이다. Definition 3.1 은 직교사영을 E 에 들고 v 와의 차가 E 에 직교하는 벡터로 정의하고, Theorem 3.2 는 그것이 가장 가까운 점이라는 것이다. 3.3소절의 V = E ⊕ E^⊥ 가 (2)의 분해, Exercise 3.12 가 (E^⊥)^⊥ = E 이다. Exercise 3.11 은 직교사영의 행렬이 자기수반이고 멱등이라는 것으로 (3)의 (ii), Exercise 5.6 은 그 거꾸로로 (6)에 해당한다. Exercise 3.13 의 앞부분은 E 와 E^⊥ 로의 두 사영의 합과 곱을 묻는다. 이것은 (3)의 (iii)과 같은 내용이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$와 $\mathbb{K}$ 위의 내적공간은 [[normed-space|노름공간]]의 것이고, 힐베르트 공간은 [[hilbert-space|힐베르트 공간]]의 것이다. 직교 여공간 $S^\perp$, 직교사영과 사상 $\operatorname{proj}_E$는 $\mathbb{K} = \mathbb{R}$이면 [[orthogonal-complement|직교 여공간]]과 [[orthogonal-projection|직교사영]], $\mathbb{K} = \mathbb{C}$이면 [[complex-orthogonal-complement|복소 내적공간의 직교 여공간]]과 [[complex-orthogonal-projection|복소 내적공간의 직교사영]]의 것이다. 이 정의들은 유한차원을 가정하지 않으므로 그대로 쓴다. 새로 증명할 것은 직교사영이 있다는 것이다. $\operatorname{near}_M$은 [[closest-point-in-a-hilbert-space|힐베르트 공간의 가장 가까운 점]]의 것이고, $\mathscr{L}(V)$는 [[space-of-bounded-operators|유계 작용소의 공간]]의 것이다. $i_V$는 항등함수이다.

**부분집합의 생성.** $V$가 $\mathbb{K}$ 위의 벡터공간이고 $S \subseteq V$일 때, 모든 항이 $S$에 드는 유한한 벡터의 열(길이 $0$인 열도 허락한다)의 일차결합인 벡터 전체의 집합을 $S$의 **생성**(linear span)이라 하고 $\operatorname{span}_{\mathbb{K}} S$로 쓴다. 곧 $x \in \operatorname{span}_{\mathbb{K}} S$인 것은 정확히 $x \in \operatorname{span}_{\mathbb{K}}(v_1, \dots, v_n)$인 정수 $n \ge 0$과 $S$의 원소의 열 $v_1, \dots, v_n$이 있을 때이다. 열의 생성 $\operatorname{span}_{\mathbb{K}}(v_1, \dots, v_n)$은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이다. $S = \emptyset$이면 $\operatorname{span}_{\mathbb{K}} S = \{0_V\}$이다.

$V$는 $\mathbb{K}$ 위의 내적공간, $S \subseteq V$라 하자.

1. (생성과 직교 여공간)
   - (i) $\operatorname{span}_{\mathbb{K}} S$는 $S$를 포함하는 $V$의 부분공간이고, $S$를 포함하는 $V$의 모든 부분공간에 포함된다. $S = \{v_1, \dots, v_n\}$이면 $\operatorname{span}_{\mathbb{K}} S$는 열 $v_1, \dots, v_n$의 생성이다.
   - (ii) $S^\perp$는 $V$의 닫힌 부분공간이다. $S$, $\operatorname{span}_{\mathbb{K}} S$, $\operatorname{span}_{\mathbb{K}} S$의 폐포의 직교 여공간은 모두 같다.
2. (직교분해) $M$이 $V$의 부분공간이고 칸토어 완비라 하자. $V$가 힐베르트 공간이고 $M$이 닫힌집합이면 이 가정이 성립하고, $M$이 유한차원이어도 성립한다. 이때 모든 $x \in V$에 $x$의 $M$으로의 직교사영이 있고
   $$
   \operatorname{proj}_M x = \operatorname{near}_M(x)
   $$
   이다. 따라서 모든 $x \in V$는 $x = y + z$, $y \in M$, $z \in M^\perp$의 꼴로 꼭 한 가지 방법으로 쓰이고, 그 $y$는 $\operatorname{proj}_M x$이다. 또 $(M^\perp)^\perp = M$이다.
3. (직교사영 작용소) (2)의 가정에서 $P = \operatorname{proj}_M$으로 두면 다음이 성립한다.
   - (i) $P \in \mathscr{L}(V)$이고 $M \ne \{0_V\}$이면 $\lVert P \rVert_{\mathrm{op}} = 1$이다. $M = \{0_V\}$이면 $P$는 영사상이다.
   - (ii) $P \circ P = P$이고, 모든 $x, y \in V$에서 $\langle Px, y \rangle = \langle x, Py \rangle = \langle Px, Py \rangle$이다.
   - (iii) $P$의 상은 $M$이고 핵은 $M^\perp$이다. 모든 $x$에 $M^\perp$로의 직교사영도 있고 $\operatorname{proj}_{M^\perp} = i_V - P$이다.
   - (iv) $\lVert x \rVert^2 = \lVert Px \rVert^2 + \lVert x - Px \rVert^2$이고 $\operatorname{dist}(x, M) = \lVert x - Px \rVert$이다.
4. (두 번 취한 직교 여공간) $V$가 힐베르트 공간이면 $(S^\perp)^\perp$는 $\operatorname{span}_{\mathbb{K}} S$의 폐포이다.
5. (조밀성의 판정) $V$가 힐베르트 공간이면, $\operatorname{span}_{\mathbb{K}} S$가 $V$에서 조밀한 것은 정확히 $S^\perp = \{0_V\}$일 때이다. 특히 $M$이 $V$의 닫힌 부분공간이고 $M \ne V$이면 $M^\perp \ne \{0_V\}$이다. $V$가 힐베르트 공간이 아니어도, $\operatorname{span}_{\mathbb{K}} S$가 조밀하면 $S^\perp = \{0_V\}$이다.
6. (직교사영을 알아보기) $V$가 힐베르트 공간이 아니어도 된다. $P : V \to V$가 선형사상이고 $P \circ P = P$이며 모든 $x, y \in V$에서 $\langle Px, y \rangle = \langle x, Py \rangle$라 하자. 그러면 $P$의 상 $M$은 $V$의 닫힌 부분공간이고, 모든 $x \in V$에 $M$으로의 직교사영이 있으며 $P = \operatorname{proj}_M$이다.
:::

:::english
The convention on scalars $\mathbb{K}$ and inner product spaces over $\mathbb{K}$ are as in the entry on normed spaces, and Hilbert spaces are as in the entry on Hilbert spaces. The orthogonal complement $S^\perp$, orthogonal projections, and the map $\operatorname{proj}_E$ are as in the entries on orthogonal complements and orthogonal projections if $\mathbb{K} = \mathbb{R}$, and as in the corresponding entries for complex inner product spaces if $\mathbb{K} = \mathbb{C}$. Those definitions do not assume finite dimension, so we use them as they are. What is new here is the existence of the projections. The map $\operatorname{near}_M$ is as in the entry on closest points in a Hilbert space, and $\mathscr{L}(V)$ is as in the entry on the space of bounded operators. $i_V$ is the identity function.

**The span of a subset.** Let $V$ be a vector space over $\mathbb{K}$ and $S \subseteq V$. The set of all vectors that are linear combinations of a finite list of vectors with all terms in $S$ (the list of length $0$ is allowed) is called the **linear span** of $S$ and written $\operatorname{span}_{\mathbb{K}} S$. That is, $x \in \operatorname{span}_{\mathbb{K}} S$ exactly when there are an integer $n \ge 0$ and a list $v_1, \dots, v_n$ in $S$ with $x \in \operatorname{span}_{\mathbb{K}}(v_1, \dots, v_n)$. The span of a list is as in the entry on span and linear independence over a field. If $S = \emptyset$, then $\operatorname{span}_{\mathbb{K}} S = \{0_V\}$.

Let $V$ be an inner product space over $\mathbb{K}$ and $S \subseteq V$.

1. (Span and orthogonal complement)
   - (i) $\operatorname{span}_{\mathbb{K}} S$ is a subspace of $V$ containing $S$, and it is contained in every subspace of $V$ containing $S$. If $S = \{v_1, \dots, v_n\}$, then $\operatorname{span}_{\mathbb{K}} S$ is the span of the list $v_1, \dots, v_n$.
   - (ii) $S^\perp$ is a closed subspace of $V$. The sets $S$, $\operatorname{span}_{\mathbb{K}} S$ and the closure of $\operatorname{span}_{\mathbb{K}} S$ all have the same orthogonal complement.
2. (Orthogonal decomposition) Let $M$ be a subspace of $V$ that is Cantor complete. This holds if $V$ is a Hilbert space and $M$ is closed, and it also holds if $M$ is finite-dimensional. Then every $x \in V$ has an orthogonal projection onto $M$, and
   $$
   \operatorname{proj}_M x = \operatorname{near}_M(x).
   $$
   Hence every $x \in V$ can be written in exactly one way as $x = y + z$ with $y \in M$ and $z \in M^\perp$, and that $y$ is $\operatorname{proj}_M x$. Moreover $(M^\perp)^\perp = M$.
3. (The orthogonal projection operator) Under the assumption of (2), put $P = \operatorname{proj}_M$. The following hold.
   - (i) $P \in \mathscr{L}(V)$, and $\lVert P \rVert_{\mathrm{op}} = 1$ if $M \ne \{0_V\}$. If $M = \{0_V\}$, then $P$ is the zero map.
   - (ii) $P \circ P = P$, and $\langle Px, y \rangle = \langle x, Py \rangle = \langle Px, Py \rangle$ for all $x, y \in V$.
   - (iii) The image of $P$ is $M$ and its kernel is $M^\perp$. Every $x$ also has an orthogonal projection onto $M^\perp$, and $\operatorname{proj}_{M^\perp} = i_V - P$.
   - (iv) $\lVert x \rVert^2 = \lVert Px \rVert^2 + \lVert x - Px \rVert^2$ and $\operatorname{dist}(x, M) = \lVert x - Px \rVert$.
4. (The double orthogonal complement) If $V$ is a Hilbert space, then $(S^\perp)^\perp$ is the closure of $\operatorname{span}_{\mathbb{K}} S$.
5. (Criterion for density) If $V$ is a Hilbert space, then $\operatorname{span}_{\mathbb{K}} S$ is dense in $V$ exactly when $S^\perp = \{0_V\}$. In particular, if $M$ is a closed subspace of $V$ and $M \ne V$, then $M^\perp \ne \{0_V\}$. Even if $V$ is not a Hilbert space, density of $\operatorname{span}_{\mathbb{K}} S$ implies $S^\perp = \{0_V\}$.
6. (Recognizing orthogonal projections) Here $V$ need not be a Hilbert space. Let $P : V \to V$ be a linear map with $P \circ P = P$ and $\langle Px, y \rangle = \langle x, Py \rangle$ for all $x, y \in V$. Then the image $M$ of $P$ is a closed subspace of $V$, every $x \in V$ has an orthogonal projection onto $M$, and $P = \operatorname{proj}_M$.
:::

## 직관

바닥 위의 한 점에서 천장의 전등까지 벡터를 그으면, 그 벡터는 바닥을 따라간 부분과 바닥에 수직으로 올라간 부분의 합입니다. (2)는 이 그림이 힐베르트 공간의 닫힌 부분공간에서 언제나 그려진다고 말합니다. 수선의 발은 가장 가까운 점이고, 가장 가까운 점이 있다는 것은 앞에서 보았습니다.

부분공간이 닫혀 있지 않으면 바닥에 구멍이 나서 수선의 발이 빠질 수 있습니다. 유한차원에서는 부분공간이 모두 닫혀 있어 이런 걱정이 없었습니다.

(4)와 (5)는 직교 여공간으로 폐포를 재는 방법입니다. 어떤 벡터들의 일차결합으로 모든 벡터를 어림할 수 있는지 알고 싶을 때, 어림을 직접 만들지 않고 "그 벡터들 모두에 수직인 벡터가 $0$뿐인가"만 물으면 됩니다. (6)은 거꾸로 사상의 대수적인 성질 두 개만 보고 그것이 수선의 발을 주는 사상임을 알아봅니다.

## 증명

:::idea
부분공간에서는 가장 가까운 점과 직교사영이 같은 말이므로 존재는 앞 항목이 준다. 직교 여공간을 두 번 취한 것이 폐포 $W$보다 크지 않다는 것은, 그 원소를 $W$와 $W^\perp$로 나누고 둘째 부분이 자기 자신과 직교한다는 것을 보면 된다.
:::

:::hint
$\{x\}^\perp$가 닫힌집합이라는 것과, $S \subseteq \{x\}^\perp$인 것은 정확히 $x \in S^\perp$일 때라는 것을 쓰면 (1)의 (ii)가 나온다.
:::

:::hint
(4)에서 $W$를 $\operatorname{span}_{\mathbb{K}} S$의 폐포라 하고 $x \in (S^\perp)^\perp$를 $x = y + z$, $y \in W$, $z \in W^\perp$로 나누어 $\langle x, z \rangle$를 두 가지로 계산하라.
:::

:::hint
(6)에서 $\langle x - Px, Pz \rangle$를 계산하라. $P$의 상은 $i_V - P$의 핵이다.
:::

:::proof
$\mathbb{K} = \mathbb{R}$이면 직교, 직교 여공간, 직교사영 항목을, $\mathbb{K} = \mathbb{C}$이면 그 복소수판을 인용한다. 직교 여공간과 직교사영은 두 판의 진술 (1), (2), (4), (5)의 번호가 같다. 벡터들과 직교하는 벡터가 그 일차결합과도 직교한다는 것은 두 판의 직교 여공간의 (1)에 있고, 직교는 대칭인 관계이다([[orthogonal-vectors|직교]], [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]]).

**(1).** (i) $U = \operatorname{span}_{\mathbb{K}} S$라 하자. 빈 열에서 $0_V \in U$이고, 길이 $1$인 열에서 $S \subseteq U$이다. $x$, $y$가 $S$의 원소의 열 $v$, $w$의 일차결합이면 $\alpha x + y$는 두 열을 이어 붙인 열의 일차결합이다. 따라서 $U$는 부분공간이다. $S$를 포함하는 부분공간은 체 위의 생성과 일차독립의 (2)의 (ii)에 의해 $S$의 원소의 열의 생성을 모두 포함하므로 $U$를 포함한다. $S = \{v_1, \dots, v_n\}$이면 열 $v_1, \dots, v_n$의 생성은 $S$를 포함하는 부분공간이고 정의에 의해 $U$에 포함되므로 $U$와 같다.

(ii) $S^\perp$는 부분공간이다. $x$가 $S^\perp$의 폐포에 들고 $s \in S$라 하자. $\delta > 0$이면 $\lVert x - a \rVert < \delta$인 $a \in S^\perp$가 있고, $\langle a, s \rangle = 0$이므로 힐베르트 공간의 (5)에 의해 $|\langle x, s \rangle| \le \delta \lVert s \rVert$이다. $\delta$는 임의의 양수이므로 $\langle x, s \rangle = 0$이다. 따라서 $x \in S^\perp$이고 $S^\perp$는 닫힌집합이다.

$W$를 $U$의 폐포라 하자. $S \subseteq U \subseteq W$이므로 $W^\perp \subseteq U^\perp \subseteq S^\perp$이다. $x \in S^\perp$이면 $S \subseteq \{x\}^\perp$이다. $\{x\}^\perp$는 닫힌 부분공간이므로 (i)에 의해 $U$를 포함하고, 닫혀 있으므로 $W$도 포함한다. 곧 $x \in W^\perp$이다. 그러므로 세 직교 여공간은 같다.

**(2).** $V$가 힐베르트 공간이고 $M$이 닫힌집합이면 $M$은 힐베르트 공간의 (2)의 (i)에 의해 칸토어 완비이고, $M$이 유한차원이면 그 (3)에 의해 칸토어 완비이다.

$M$은 공집합이 아니고 볼록이다($\mathbb{K} = \mathbb{C}$이면 스칼라를 실수로 읽어도 부분공간이다). 앞 항목 힐베르트 공간의 가장 가까운 점의 (2)에 의해 $w = \operatorname{near}_M(x)$가 있다. $w$는 모든 $y \in M$에서 $\lVert x - w \rVert \le \lVert x - y \rVert$이므로 직교사영의 (2)에 의해 $x$의 $M$으로의 직교사영이다. 이것이 모든 $x$에서 성립하므로 사상 $\operatorname{proj}_M$이 정해진다. 직교 여공간의 (2)에 의해 $x - w \in M^\perp$이고, $x = y + z$로 쓰는 방법은 하나뿐이다.

$M \subseteq (M^\perp)^\perp$는 직교 여공간의 (1)이다. 거꾸로 $x \in (M^\perp)^\perp$를 $x = y + z$로 나누면 $\langle x, z \rangle = 0$이고 $\langle y, z \rangle = 0$이므로
$$
\lVert z \rVert^2 = \langle x, z \rangle - \langle y, z \rangle = 0
$$
이다. 따라서 $x = y \in M$이다.

**(3).** (i) $P$는 직교사영의 (4)의 (i)에 의해 선형이고 (5)에 의해 $\lVert Px \rVert \le \lVert x \rVert$이므로, 유계이고 $\lVert P \rVert_{\mathrm{op}} \le 1$이다. $M$에 영벡터가 아닌 $y$가 있으면 $Py = y$이므로 $\lVert P \rVert_{\mathrm{op}} \ge 1$이다. $M = \{0_V\}$이면 $P$의 모든 값은 $0_V$이다.

(ii) $Px \in M$이므로 $P(Px) = Px$이다. $y - Py \in M^\perp$이므로 $\langle Px, y \rangle = \langle Px, Py \rangle$이고, $x - Px \in M^\perp$이므로 $\langle x, Py \rangle = \langle Px, Py \rangle$이다.

(iii) 상이 $M$이라는 것은 직교사영의 (4)의 (ii)이다. $Px = 0_V$이면 $x = x - Px \in M^\perp$이다. 거꾸로 $x \in M^\perp$이면 $x = 0_V + x$가 (2)의 분해이므로 $Px = 0_V$이다. 또 $x - Px \in M^\perp$이고 $x - (x - Px) = Px \in M = (M^\perp)^\perp$이므로, 직교 여공간의 (2)에 의해 $x - Px$는 $x$의 $M^\perp$로의 직교사영이다.

(iv) 첫 등식은 직교사영의 (5)이고, 둘째는 앞 항목의 (2)이다.

**(4).** $W$를 $\operatorname{span}_{\mathbb{K}} S$의 폐포라 하자. 부분공간의 폐포는 부분공간이므로(노름공간의 (5)의 (ii)) $W$는 닫힌 부분공간이고, (1)의 (ii)에 의해 $W^\perp = S^\perp$이다. $V$가 힐베르트 공간이므로 (2)에 의해 $(S^\perp)^\perp = (W^\perp)^\perp = W$이다.

**(5).** $W$를 (4)에서처럼 두자. $W = V$이면 $S^\perp = W^\perp = V^\perp = \{0_V\}$이다. 여기에는 $V$의 완비를 쓰지 않았다. 거꾸로 $V$가 힐베르트 공간이고 $S^\perp = \{0_V\}$이면 (4)에 의해 $W = \{0_V\}^\perp = V$이다. 닫힌 부분공간 $M$에 $S = M$으로 쓰면 $W = M$이므로 가운데 문장이 나온다.

**(6).** 코시–슈바르츠 부등식에 의해
$$
\begin{aligned}
\lVert Px \rVert^2 &= \langle Px, Px \rangle = \langle P(Px), x \rangle \\
&= \langle Px, x \rangle \le \lVert Px \rVert\, \lVert x \rVert
\end{aligned}
$$
이므로 $\lVert Px \rVert \le \lVert x \rVert$이고 $P$는 유계이다. $x$가 $M$에 들면 $x = Pz$인 $z$가 있어 $Px = P(Pz) = Pz = x$이고, 거꾸로 $Px = x$이면 $x \in M$이다. 따라서 $M$은 유계 작용소 $i_V - P$의 핵이고, [[bounded-linear-operator|유계 작용소와 작용소 노름]]의 (5)에 의해 닫힌 부분공간이다.

$x \in V$라 하자. $Px \in M$이고, $M$의 원소는 $Pz$ 꼴이며
$$
\begin{aligned}
\langle x - Px, Pz \rangle &= \langle P(x - Px), z \rangle \\
&= \langle Px - Px, z \rangle = 0
\end{aligned}
$$
이다. 따라서 $x - Px \in M^\perp$이고 $Px$는 $x$의 $M$으로의 직교사영이다.
:::

## 예시와 반례

:::example[한 벡터에 수직인 부분공간까지의 거리]
$\ell^2(\mathbb{N})$에서 $a(n) = 2^{-n}$으로 두고 $M = \{a\}^\perp$라 합시다. $L = \operatorname{span}_{\mathbb{K}} \{a\}$는 유한차원이므로 (2)의 가정을 만족하고, $L^\perp = M$입니다. 그래서 (3)의 (iii)에 의해 $M$으로의 직교사영은 $x$에서 $L$로의 직교사영을 뺀 것입니다. $\lVert a \rVert^2 = \frac{1}{3}$이고 $\langle e_1, a \rangle = \frac{1}{2}$이므로
$$
\begin{aligned}
\operatorname{proj}_L e_1 &= \frac{1/2}{1/3}\, a = \frac{3}{2} a, \\
\operatorname{proj}_M e_1 &= e_1 - \frac{3}{2} a
\end{aligned}
$$
입니다. $e_1$에서 $M$까지의 거리는 $\frac{3}{2} \lVert a \rVert = \frac{\sqrt{3}}{2}$입니다.
:::

:::example[짝함수 부분]
$V = C([-1, 1], \mathbb{K})$에 내적 $\langle f, g \rangle = \int_{-1}^{1} f(t)\, \overline{g(t)}\, dt$를 줍시다. $V$는 [[normed-space-examples|노름공간의 예]]의 (2)에 의해 완비가 아니므로 힐베르트 공간이 아닙니다. 그래도 (6)은 쓸 수 있습니다. $(Pf)(t) = \frac{1}{2}\bigl(f(t) + f(-t)\bigr)$로 정하면 $P \circ P = P$이고, [[change-of-variables|치환적분]]으로 $t$를 $-t$로 바꾸면
$$
\begin{aligned}
&\int_{-1}^{1} f(-t)\, \overline{g(t)}\, dt \\
&\quad = \int_{-1}^{1} f(t)\, \overline{g(-t)}\, dt
\end{aligned}
$$
이므로 $\langle Pf, g \rangle = \langle f, Pg \rangle$입니다. 따라서 $P$는 짝함수 전체의 부분공간으로의 직교사영입니다. $f$에 가장 가까운 짝함수는 $f(t)$와 $f(-t)$의 평균이고, 이 부분공간의 직교 여공간은 $P$의 핵, 곧 홀함수 전체입니다.
:::

:::counterexample[닫혀 있지 않은 부분공간]
$V = C([0, 1], \mathbb{K})$에 적분으로 내적을 주고, $M$을 다항함수 전체의 부분공간이라 합시다. $M$은 고른 노름으로 $V$에서 조밀하고([[space-of-bounded-functions-is-banach|유계 함수의 공간은 바나흐 공간이다]]의 (5)의 (ii)), 구간의 길이가 $1$이므로 내적이 정하는 노름은 고른 노름 이하입니다(노름공간의 예의 (1)의 (iii)). 그래서 $M$은 내적이 정하는 노름으로도 조밀하고, (5)의 마지막 문장에 의해 $M^\perp = \{0\}$입니다. $f(t) = \left|t - \frac{1}{2}\right|$은 $\frac{1}{2}$에서 미분가능하지 않으므로 $M$에 들지 않습니다. 따라서 $M + M^\perp = M \ne V$이고, $f$의 $M$으로의 직교사영은 없습니다.
:::

:::counterexample[멱등이지만 대칭이 아닌 사상]
$\mathbb{R}^2$에서 $P(x_1, x_2) = (x_1 + x_2, 0)$은 선형이고 $P \circ P = P$입니다. 그러나 $\langle Pe_2, e_1 \rangle = 1$이고 $\langle e_2, Pe_1 \rangle = 0$입니다. $P$는 상인 가로축으로 비스듬히 내려 보내는 사상이고, $\lVert Pe_2 \rVert = 1$, $\lVert P(1, 1) \rVert = 2 > \sqrt{2}$이므로 직교사영이 아닙니다.
:::

## 확인 질문

:::check[힐베르트 공간이 아닌 내적공간 $V$에서도 $\bigl((S^\perp)^\perp\bigr)^\perp = S^\perp$인가?]
그렇습니다. $S \subseteq (S^\perp)^\perp$에서 직교 여공간을 취하면 포함이 뒤집혀 $\bigl((S^\perp)^\perp\bigr)^\perp \subseteq S^\perp$입니다. 반대 포함은 $T \subseteq (T^\perp)^\perp$에서 $T = S^\perp$로 둔 것입니다. 완비가 필요한 것은 두 번 취한 직교 여공간이 생성의 폐포보다 크지 않다는 데서입니다.
:::

:::check[$P = \operatorname{proj}_M$, $Q = \operatorname{proj}_N$이 힐베르트 공간의 닫힌 부분공간으로의 직교사영이고 $P \circ Q = Q \circ P$이면, $P \circ Q$는 어떤 부분공간으로의 직교사영인가?]
$M \cap N$으로의 직교사영입니다. $R = P \circ Q$는 $R \circ R = P \circ P \circ Q \circ Q = R$이고
$$
\begin{aligned}
\langle PQx, y \rangle &= \langle Qx, Py \rangle \\
&= \langle x, QPy \rangle = \langle x, PQy \rangle
\end{aligned}
$$
이므로 (6)을 쓸 수 있습니다. $R$의 상은 $P$의 상에도, $R = Q \circ P$이므로 $Q$의 상에도 들고, $x \in M \cap N$이면 $Rx = x$입니다.
:::
