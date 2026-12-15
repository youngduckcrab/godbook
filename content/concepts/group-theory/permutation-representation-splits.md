---
title: 순열 표현의 상수 부분과 합이 0인 부분
title_en: Constant Part and Sum-Zero Part of a Permutation Representation
aliases: [순열 표현의 분해, 상수 함수의 부분표현, 합이 0인 함수의 부분표현, 순열 표현의 불변 벡터, constant functions in a permutation representation, sum-zero subrepresentation, augmentation subrepresentation]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한집합 X 위의 작용의 순열 표현 ℂ^X 에서 상수 함수 전체 span(u_X) 는 자명한 부분표현이고, 값의 합이 0 인 함수 전체 (ℂ^X)₀ 은 합을 취하는 얽힘 사상의 핵이라 부분표현이다. X 가 공집합이 아니면 ℂ^X 는 이 둘의 내부 직합이고 (ℂ^X)₀ 의 차원은 |X| − 1 이다. 불변 벡터는 궤도마다 상수인 함수이고, 작용이 추이적이면 상수 함수뿐이다. 따라서 |X| ≥ 2 이면 순열 표현은 기약 표현이 아니고, |G| ≥ 2 이면 정칙 표현도 기약 표현이 아니다.
requires: [finite-set, function, group, group-action, group-action-examples, orbit-of-an-action, complex-field, field, ring, characteristic-of-a-ring, splitting-fields-in-complex-numbers, vector-space-over-a-field, span-and-independence-over-a-field, basis-extension-over-a-field, dimension-over-a-field, linear-maps-over-a-field, eigenvalue-over-a-field, internal-direct-sum-of-submodules, function-space-on-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, representation-of-a-group, representation-examples, permutation-representation, subrepresentation, intertwining-map, direct-sum-of-representations, irreducible-representation]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "2장 Representation of a Group, Example 2.16, Example 2.17 (p.14); 12.2절 Character Table of Some Groups, Example 12.10 (p.59), Exercise 12.14 의 (1), (3), Exercise 12.15 (p.61); 13장 Character Table of S5 (p.63)"
    checked: original
    note: "출처 Exercise 12.14 의 (1)(p.61)은 유한집합 X 위의 작용의 표현 k[X] 에서 함수 f 가 λ_X 로 고정되는 것은 정확히 f 가 G 의 궤도마다 상수일 때이고, 따라서 dim_k k[X]^G 가 궤도의 개수라고 쓴다. (4)의 첫 문장이 그 앞부분이다. 궤도의 개수와 차원의 관계는 이 항목에 없다. 같은 연습문제의 (3)은 k[X] = W ⊕ W₀ 이 G-분해라고 쓰며, W 는 상수 함수의 공간, W₀ = {f ∈ k[X] | Σ_{x∈X} f(x) = 0} 이다. (3)이 이것을 X ≠ ∅ 와 ℂ 위에서 증명한 것이다. 출처의 W₀ 을 이 항목은 (ℂ^X)₀ 으로 쓴다. 출처는 임의의 체 k 위에서 이 분해를 적는다. 이 항목의 증명은 |X|·1 ≠ 0 을 쓰며, ℂ 에서는 그것이 X ≠ ∅ 와 같다. Example 2.16(p.14)은 S_n 의 순열 표현에서 W = ⟨(1, 1, …, 1)⟩ 과 W′ = {(x₁, …, x_n) | Σx_i = 0} 이 S_n-불변이고 표현이 이 둘의 직합이라고 쓴다. (5)의 (iii)이 그 진술이다. 같은 예는 두 부분공간이 기약이라고도 쓰는데, 이 항목은 W′ 의 기약성을 일반적으로 다루지 않고 n = 3 인 경우만 예시 'S₃의 합이 0인 부분은 기약 표현이다' 에서 계산한다. Example 12.10(p.59)과 13장(p.63)은 좌표의 합이 0 인 부분공간이 S_n 의 n − 1 차원 기약 표현이라고 다시 쓰고, Exercise 12.15(p.61)는 G 가 X 에 doubly transitive 이면 W₀ 이 기약임을 지표의 노름으로 보이게 한다. Example 2.17(p.14)은 |G| ≥ 2 이면 정칙 표현이 기약이 아니라고 쓴다. (5)의 (ii)가 그것이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.3절 Examples, 2번 예 S₃ (p.35), 4번 예 S₄ (p.36); 3.8절 Character tables, examples (p.42); 3.10절 Problems, Problem 3.22 (p.44)"
    checked: original
    note: "출처 3.3절의 2번 예(p.35)는 S₃ 의 2차원 표현을 들고, ρ((12)) 와 ρ((123)) 의 고유벡터를 비교해 공통 고유벡터가 없으므로 기약이라고 논한다. 예시 'S₃의 합이 0인 부분은 기약 표현이다' 는 같은 발상으로 (1 2) 와 (2 3) 의 고유벡터를 비교한다. 같은 절의 4번 예(p.36)는 S₄ 의 3차원 표현 C₃₋ 가 네 원소 위의 함수 가운데 값의 합이 0 인 것의 공간(S₄ 가 치환으로 작용)으로도 실현된다고 쓴다. 이 항목의 (ℂ^X)₀ 이 X 가 원소 넷일 때의 그 공간이다. 3.8절(p.42)은 A₅ 의 기약 표현 C₄ 를 {1, 2, 3, 4, 5} 위의 함수 가운데 값의 합이 0 인 것의 공간으로 실현하고, 그 지표가 5차원 순열 표현의 지표에서 상수 함수가 이루는 자명한 표현의 지표를 뺀 것이라고 쓴다. (3)의 분해를 X = {1, …, 5} 에 쓴 것과 같다. Problem 3.22 의 힌트(p.44)도 𝔽_q 위의 함수 가운데 값의 합이 0 인 것의 공간을 기약 표현으로 쓴다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(경계 경우 X = ∅, |G| = 1, 출처 검색). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며, $X$는 [[finite-set|유한집합]]이고 $G$가 $X$에 [[group-action|작용]]한다. 순열 표현 $(\mathbb{C}^X, \rho_X)$와 정칙 표현은 [[permutation-representation|순열 표현과 정칙 표현]]의 것이고, $\mathbb{C}^X$와 한 점의 함수 $e_x$는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]], 합 $\sum_{x \in X}$은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]], 궤도 $G \cdot x$와 추이적 작용은 [[orbit-of-an-action|궤도]]의 것이다. $G$-불변 부분공간과 불변 벡터의 공간 $(\mathbb{C}^X)^G$는 [[subrepresentation|부분표현]], 얽힘 사상은 [[intertwining-map|얽힘 사상과 표현의 동형]], 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]], 기약 표현은 [[irreducible-representation|기약 표현]], 자명한 표현은 [[representation-examples|표현의 예]]의 (1)의 것이다. 체 $\mathbb{C}$ 자신은 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (iv)로 $\mathbb{C}$ 위의 벡터공간으로 본다.

모든 값이 $1$인 함수를 $u_X \in \mathbb{C}^X$로 쓰고, 값의 합이 $0$인 함수 전체의 집합을
$$
(\mathbb{C}^X)_0 = \Bigl\{f \in \mathbb{C}^X : \sum_{x \in X} f(x) = 0\Bigr\}
$$
으로 쓴다.

1. (상수 함수) $u_X = \sum_{x \in X} e_x$이고, 모든 $g \in G$에서 $\rho_X(g)u_X = u_X$이다. $\operatorname{span}_{\mathbb{C}}(u_X)$는 상수 함수 전체의 집합, 곧 모든 $x, y \in X$에서 $f(x) = f(y)$인 $f$ 전체의 집합이다. 이것은 $G$-불변 부분공간이고 $(\mathbb{C}^X)^G$에 포함되며, 그 위의 부분표현은 자명한 표현이다. $X \ne \emptyset$이면 $\dim_{\mathbb{C}} \operatorname{span}_{\mathbb{C}}(u_X) = 1$이고, $X = \emptyset$이면 $\mathbb{C}^X = \{0\}$이다.
2. (합이 $0$인 부분) $f$에서의 값이 $\sum_{x \in X} f(x)$인 함수 $\mathbb{C}^X \to \mathbb{C}$는 $(\mathbb{C}^X, \rho_X)$에서 $\mathbb{C}$ 위의 자명한 표현으로의 얽힘 사상이다. $(\mathbb{C}^X)_0$은 그 핵이고, 따라서 $\mathbb{C}^X$의 $G$-불변 부분공간이다.
3. (분해) $X \ne \emptyset$이라 하자. 그러면 $\mathbb{C}$에서 $|X| \cdot 1 \ne 0$이고, $\mathbb{C}^X$는 $G$-불변 부분공간 $\operatorname{span}_{\mathbb{C}}(u_X)$, $(\mathbb{C}^X)_0$의 내부 직합이다. $f \in \mathbb{C}^X$의 두 성분은 $c = (|X| \cdot 1)^{-1} \sum_{x \in X} f(x)$에 대하여 $c\,u_X$와 $f - c\,u_X$이다. 또
   $$
   \dim_{\mathbb{C}} (\mathbb{C}^X)_0 = |X| - 1
   $$
   이다. 특히 $|X| = 1$이면 $(\mathbb{C}^X)_0 = \{0\}$이다.
4. (불변 벡터는 궤도마다 상수인 함수) $f \in \mathbb{C}^X$에 대하여 다음 셋은 서로 같다.
   - (i) $f \in (\mathbb{C}^X)^G$이다.
   - (ii) 모든 $g \in G$와 $x \in X$에서 $f(g \cdot x) = f(x)$이다.
   - (iii) $f$는 궤도마다 상수이다. 곧 모든 $x \in X$와 $y \in G \cdot x$에서 $f(y) = f(x)$이다.

   작용이 추이적이면 $(\mathbb{C}^X)^G = \operatorname{span}_{\mathbb{C}}(u_X)$이고 $(\mathbb{C}^X)_0 \cap (\mathbb{C}^X)^G = \{0\}$이다. 곧 $(\mathbb{C}^X)_0$ 위의 부분표현의 불변 벡터는 $0$뿐이다.
5. (기약 표현이 아니다)
   - (i) $|X| \ge 2$이면 $(\mathbb{C}^X, \rho_X)$는 기약 표현이 아니다.
   - (ii) (정칙 표현) $|G| \ge 2$이면 정칙 표현은 기약 표현이 아니다. 정칙 표현의 불변 벡터의 공간은 $\operatorname{span}_{\mathbb{C}}(u_G)$이다. $|G| = 1$이면 정칙 표현은 $1$차원이고 기약 표현이다.
   - (iii) (대칭군) $n \ge 2$인 자연수 $n$과 $X = \{1, \dots, n\}$, $G = S_n$에서([[permutation-representation|순열 표현과 정칙 표현]]의 (6)), $\mathbb{C}^n$은 $G$-불변 부분공간 $\operatorname{span}_{\mathbb{C}}((1, \dots, 1))$과 $\{x \in \mathbb{C}^n : x_1 + \cdots + x_n = 0\}$의 내부 직합이고, 뒤의 것의 차원은 $n - 1$이다. 불변 벡터의 공간은 $\operatorname{span}_{\mathbb{C}}((1, \dots, 1))$이다.
:::

:::english
Let $G$ be a finite group with identity $e$, let $X$ be a finite set, and let $G$ act on $X$. The permutation representation $(\mathbb{C}^X, \rho_X)$ and the regular representation are those of the entry on permutation and regular representations; $\mathbb{C}^X$ and the point functions $e_x$ are those of the entry on function spaces on a finite set, sums $\sum_{x \in X}$ are those of the entry on sums over a finite set, and orbits $G \cdot x$ and transitive actions are those of the entry on orbits. $G$-invariant subspaces and the space $(\mathbb{C}^X)^G$ of invariant vectors are those of the entry on subrepresentations, intertwining maps those of the entry on intertwining maps, internal direct sums those of the entry on internal direct sums of submodules, irreducible representations those of the entry on irreducible representations, and trivial representations those of (1) of the entry on examples of representations. The field $\mathbb{C}$ itself is viewed as a vector space over $\mathbb{C}$.

Write $u_X \in \mathbb{C}^X$ for the function all of whose values are $1$, and write
$$
(\mathbb{C}^X)_0 = \Bigl\{f \in \mathbb{C}^X : \sum_{x \in X} f(x) = 0\Bigr\}
$$
for the set of functions whose values sum to $0$.

1. (Constant functions) $u_X = \sum_{x \in X} e_x$, and $\rho_X(g)u_X = u_X$ for all $g \in G$. $\operatorname{span}_{\mathbb{C}}(u_X)$ is the set of constant functions, that is, of all $f$ with $f(x) = f(y)$ for all $x, y \in X$. It is a $G$-invariant subspace contained in $(\mathbb{C}^X)^G$, and the subrepresentation on it is a trivial representation. If $X \ne \emptyset$ then $\dim_{\mathbb{C}} \operatorname{span}_{\mathbb{C}}(u_X) = 1$, and if $X = \emptyset$ then $\mathbb{C}^X = \{0\}$.
2. (The sum-zero part) The function $\mathbb{C}^X \to \mathbb{C}$ with value $\sum_{x \in X} f(x)$ at $f$ is an intertwining map from $(\mathbb{C}^X, \rho_X)$ to the trivial representation on $\mathbb{C}$. $(\mathbb{C}^X)_0$ is its kernel, and hence a $G$-invariant subspace of $\mathbb{C}^X$.
3. (Decomposition) Let $X \ne \emptyset$. Then $|X| \cdot 1 \ne 0$ in $\mathbb{C}$, and $\mathbb{C}^X$ is the internal direct sum of the $G$-invariant subspaces $\operatorname{span}_{\mathbb{C}}(u_X)$ and $(\mathbb{C}^X)_0$. The two components of $f \in \mathbb{C}^X$ are $c\,u_X$ and $f - c\,u_X$, where $c = (|X| \cdot 1)^{-1} \sum_{x \in X} f(x)$. Moreover
   $$
   \dim_{\mathbb{C}} (\mathbb{C}^X)_0 = |X| - 1.
   $$
   In particular, if $|X| = 1$ then $(\mathbb{C}^X)_0 = \{0\}$.
4. (Invariant vectors are the functions constant on orbits) For $f \in \mathbb{C}^X$ the following three are equivalent.
   - (i) $f \in (\mathbb{C}^X)^G$.
   - (ii) $f(g \cdot x) = f(x)$ for all $g \in G$ and $x \in X$.
   - (iii) $f$ is constant on each orbit; that is, $f(y) = f(x)$ for all $x \in X$ and $y \in G \cdot x$.

   If the action is transitive, then $(\mathbb{C}^X)^G = \operatorname{span}_{\mathbb{C}}(u_X)$ and $(\mathbb{C}^X)_0 \cap (\mathbb{C}^X)^G = \{0\}$; that is, the only invariant vector of the subrepresentation on $(\mathbb{C}^X)_0$ is $0$.
5. (Not irreducible)
   - (i) If $|X| \ge 2$, then $(\mathbb{C}^X, \rho_X)$ is not an irreducible representation.
   - (ii) (Regular representation) If $|G| \ge 2$, the regular representation is not an irreducible representation. The space of invariant vectors of the regular representation is $\operatorname{span}_{\mathbb{C}}(u_G)$. If $|G| = 1$, the regular representation is one-dimensional and irreducible.
   - (iii) (Symmetric groups) For a natural number $n \ge 2$, $X = \{1, \dots, n\}$ and $G = S_n$ (as in (6) of the entry on permutation representations), $\mathbb{C}^n$ is the internal direct sum of the $G$-invariant subspaces $\operatorname{span}_{\mathbb{C}}((1, \dots, 1))$ and $\{x \in \mathbb{C}^n : x_1 + \cdots + x_n = 0\}$, and the latter has dimension $n - 1$. The space of invariant vectors is $\operatorname{span}_{\mathbb{C}}((1, \dots, 1))$.
:::

## 직관

군이 점들을 섞으면 함수 공간 $\mathbb{C}^X$의 함수들도 섞입니다. 그런데 섞어도 변하지 않는 것이 둘 있습니다. 하나는 모든 점에서 같은 값을 갖는 상수 함수이고, 다른 하나는 값의 합입니다. 점을 어떻게 바꿔 놓아도 값을 모두 더한 수는 그대로이기 때문입니다. 그래서 상수 함수의 직선과 합이 $0$인 함수의 공간이 둘 다 부분표현이 됩니다.

비유하자면 교실의 학생들이 자리를 바꿔 앉을 때의 점수표와 같습니다. 모두가 같은 점수인 점수표는 자리를 바꿔도 같고, 점수의 합은 자리를 어떻게 바꿔도 같습니다. 아무 점수표나 "평균 점수만큼의 상수 점수표"와 "평균에서 벗어난 만큼"으로 나눌 수 있고, 뒤의 것은 합이 $0$입니다((3)). 비유가 맞는 곳은 평균을 내려면 학생 수로 나누어야 한다는 점입니다. 학생이 없으면(공집합) 나눌 수 없고, 실제로 그때는 두 조각이 모두 $\{0\}$입니다.

어떤 함수가 모든 원소에 대해 고정되는지는 궤도가 정합니다. 한 점이 갈 수 있는 곳에서는 값이 같아야 하므로, 고정되는 함수는 궤도마다 상수인 함수입니다((4)). 작용이 추이적이면 궤도가 하나뿐이라 상수 함수만 남습니다. 합이 $0$인 부분은 늘 쪼갤 수 없는 것은 아닙니다. 이 항목은 그 부분이 기약인지를 일반적으로 판정하지 않습니다.

## 증명

:::idea
상수 함수는 순열이 값을 옮겨도 같은 함수이고, 합은 순열로 첨자를 바꿔도 변하지 않으므로 얽힘 사상이 됩니다. 평균을 빼서 함수를 두 조각으로 나누고, 고정되는 함수의 조건은 $g$를 $g^{-1}$로 바꿔 읽습니다.
:::

:::hint
- $\rho_X(g)$가 함수에 하는 일은 [[permutation-representation|순열 표현과 정칙 표현]]의 (1)의 $(\rho_X(g)f)(y) = f(g^{-1} \cdot y)$입니다.
- 합의 첨자를 $x$를 $g^{-1} \cdot x$로 보내는 전단사로 바꾸는 것은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3)입니다.
- $\mathbb{C}$에서 $|X| \cdot 1$이 $0$이 아닌 것은 정수 $|X|$를 $\iota$로 옮긴 것이기 때문입니다.
:::

:::proof
**1의 증명.** [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (2)에 의해 $\bigl(\sum_{x \in X} e_x\bigr)(a) = \sum_{x \in X} e_x(a)$이고, 이 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (4)의 (iv)에 의해 $e_a(a) = 1$이므로, 함수 공간의 (1)에 의해 $u_X = \sum_{x \in X} e_x$이다. [[permutation-representation|순열 표현과 정칙 표현]]의 (1)에 의해 $(\rho_X(g)u_X)(y) = u_X(g^{-1} \cdot y) = 1$이므로 $\rho_X(g)u_X = u_X$이다.

$f = c\,u_X$이면 모든 $x$에서 $f(x) = c$이므로 상수 함수이다. 거꾸로 $f$가 상수 함수이고 $X \ne \emptyset$이면 $a \in X$를 잡아 $c = f(a)$로 두면 모든 $x$에서 $f(x) = f(a) = c\,u_X(x)$이므로 $f = c\,u_X$이다. $X = \emptyset$이면 함수 공간의 (4)에 의해 $\mathbb{C}^X = \{0\}$이고, 이 경우 $u_X$와 모든 함수가 영벡터이므로 두 집합이 모두 $\{0\}$이다.

[[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (2)의 (i)에 의해 $\operatorname{span}_{\mathbb{C}}(u_X)$는 부분공간이다. $f = c\,u_X$이면 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)에 의해 $\rho_X(g)f = c\,\rho_X(g)u_X = f$이므로 $f \in (\mathbb{C}^X)^G$이다. [[subrepresentation|부분표현]]의 (7)의 (iii)에 의해 $\operatorname{span}_{\mathbb{C}}(u_X)$는 $G$-불변이고 그 위의 부분표현은 자명하다. $X \ne \emptyset$이면 $a \in X$에서 $u_X(a) = 1 \ne 0$이므로 $u_X \ne 0$이고, 부분표현의 (9)에 의해(모든 $\rho_X(g)$에서 $u_X$는 고윳값 $1$의 고유벡터이다) $\operatorname{span}_{\mathbb{C}}(u_X)$는 $1$차원이다.

**2의 증명.** 이 함수를 $\Sigma$라 하자. 함수 공간의 (7)에 의해 $\Sigma$는 선형이다. $g \in G$와 $f \in \mathbb{C}^X$에서, [[group-action|군의 작용]]에 의해 $x$를 $g^{-1} \cdot x$로 보내는 함수 $X \to X$는 전단사이므로 아벨군 값의 유한집합 위의 합의 (3)에 의해
$$
\begin{aligned}
\Sigma(\rho_X(g)f) &= \sum_{x \in X} f(g^{-1} \cdot x) \\
&= \sum_{x \in X} f(x) = \Sigma(f)
\end{aligned}
$$
이다. $\mathbb{C}$ 위의 자명한 표현은 모든 $g$에서 $i_{\mathbb{C}}$이므로 $\Sigma \circ \rho_X(g) = i_{\mathbb{C}} \circ \Sigma$, 곧 $\Sigma$는 얽힘 사상이다. 정의에 의해 $(\mathbb{C}^X)_0 = \operatorname{Ker} \Sigma$이고, [[intertwining-map|얽힘 사상과 표현의 동형]]의 (2)에 의해 $G$-불변 부분공간이다.

**3의 증명.** [[complex-field|복소수체]]의 (1)에 의해 $\mathbb{C}$는 [[field|체]]이고, [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (i)을 $\mathbb{C}$ 자신에 쓰면 $\mathbb{C}$에서 $|X| \cdot 1 = \iota(|X|)$이다. $|X| \ge 1$이므로 복소수체의 (2)의 (i)에 의해 $\iota(|X|) \ne 0$이고, $(|X| \cdot 1)^{-1}$이 있다.

$f \in \mathbb{C}^X$이고 $c$가 문장의 수라 하자. 합의 (4)의 (i), (iii)과 [[characteristic-of-a-ring|환의 표수]]의 (1)의 $n \cdot a = (n \cdot 1)a$에 의해
$$
\begin{aligned}
\Sigma(f - c\,u_X) &= \Sigma(f) - |X| \cdot c \\
&= \Sigma(f) - (|X| \cdot 1)c \\
&= 0
\end{aligned}
$$
이므로 $f - c\,u_X \in (\mathbb{C}^X)_0$이고, $f = c\,u_X + (f - c\,u_X)$이다. 그래서 두 부분공간의 합은 $\mathbb{C}^X$이다. $f \in \operatorname{span}_{\mathbb{C}}(u_X) \cap (\mathbb{C}^X)_0$이면 (1)에 의해 $f = c\,u_X$인 $c$가 있고, $0 = \Sigma(f) = (|X| \cdot 1)c$에서 $c = 0$이므로 $f = 0$이다. [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (3)에 의해 $\mathbb{C}^X$는 두 부분공간의 내부 직합이고, 그 (2)에 의해 위의 분해가 $f$의 두 성분이다.

차원: [[direct-sum-of-representations|표현의 직합]]의 (3)의 (i)과 함수 공간의 (4), 위 (1)에 의해 $|X| = 1 + \dim_{\mathbb{C}} (\mathbb{C}^X)_0$이다. $|X| = 1$이면 $\dim_{\mathbb{C}} (\mathbb{C}^X)_0 = 0$이므로 [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $(\mathbb{C}^X)_0 = \{0\}$이다.

**4의 증명.** (i)과 (ii): $f \in (\mathbb{C}^X)^G$인 것은 정의에 의해 모든 $g$에서 $\rho_X(g)f = f$, 곧 함수 공간의 (1)과 순열 표현의 (1)에 의해 모든 $g \in G$와 $y \in X$에서 $f(g^{-1} \cdot y) = f(y)$일 때이다. 이것이 성립하면 $g \in G$, $x \in X$에서 $g^{-1}$을 $g$ 자리에, $x$를 $y$ 자리에 넣어 $f(g \cdot x) = f(x)$를 얻는다. 거꾸로 (ii)가 성립하면 $g^{-1}$을 $g$ 자리에, $y$를 $x$ 자리에 넣어 $f(g^{-1} \cdot y) = f(y)$를 얻는다.

(ii)와 (iii): [[orbit-of-an-action|궤도]]의 정의에 의해 $y \in G \cdot x$인 것은 정확히 $y = g \cdot x$인 $g \in G$가 있을 때이므로, 두 조건은 같은 말이다.

작용이 추이적이면 궤도의 (6)에 의해 $X \ne \emptyset$이고, $a \in X$를 잡으면 $G \cdot a = X$이다. $f \in (\mathbb{C}^X)^G$이면 (iii)에 의해 모든 $y \in X$에서 $f(y) = f(a)$이므로 $f$는 상수 함수이고, (1)에 의해 $f \in \operatorname{span}_{\mathbb{C}}(u_X)$이다. 반대 포함은 (1)이다. 따라서 $(\mathbb{C}^X)_0 \cap (\mathbb{C}^X)^G = (\mathbb{C}^X)_0 \cap \operatorname{span}_{\mathbb{C}}(u_X) = \{0\}$이고((3)), $(\mathbb{C}^X)_0$ 위의 부분표현의 불변 벡터는 정의에 의해 $(\mathbb{C}^X)_0$의 원소 가운데 $(\mathbb{C}^X)^G$에 드는 것이다.

**5의 증명.** (i) $|X| \ge 2$이면 (3)에 의해 $\mathbb{C}^X$는 $\operatorname{span}_{\mathbb{C}}(u_X)$와 $(\mathbb{C}^X)_0$의 내부 직합이다. 앞의 것은 $1$차원이고 뒤의 것은 $|X| - 1 \ge 1$차원이므로, 체 위의 차원의 (6)에 의해 둘 다 $\{0\}$이 아니다. [[irreducible-representation|기약 표현]]의 (7)에 의해 $(\mathbb{C}^X, \rho_X)$는 기약 표현이 아니다.

(ii) 정칙 표현은 $X = G$ 위의 왼쪽 곱 작용의 순열 표현이므로 (i)에서 $|G| \ge 2$로 둔 것이다. 궤도의 (6)의 (다)에 의해 왼쪽 곱 작용은 추이적이므로 (4)에 의해 불변 벡터의 공간은 $\operatorname{span}_{\mathbb{C}}(u_G)$이다. $|G| = 1$이면 순열 표현과 정칙 표현의 (5)의 (i)에 의해 정칙 표현은 $1$차원이고, 기약 표현의 (1)에 의해 기약 표현이다.

(iii) 함수 공간의 (5)에 의해 $\mathbb{C}^X = \mathbb{C}^n$이고, $u_X = (1, \dots, 1)$이다. 합의 (2)의 (i)에 의해 $\sum_{x \in X} f(x) = f(1) + \cdots + f(n)$이므로 $(\mathbb{C}^X)_0 = \{x \in \mathbb{C}^n : x_1 + \cdots + x_n = 0\}$이다. 첫 문장과 차원은 (3)이다. 궤도의 (6)의 (나)에 의해 $S_n$의 $\{1, \dots, n\}$ 위의 작용은 추이적이므로 마지막 문장은 (4)이다. $\blacksquare$
:::

## 예시와 반례

:::example[S₃의 합이 0인 부분은 기약 표현이다]
$X = \{1, 2, 3\}$, $G = S_3$이고 $V = (\mathbb{C}^3)_0 = \{(a, b, c) : a + b + c = 0\}$이라 합시다. (3)에 의해 $\dim_{\mathbb{C}} V = 2$입니다. $\rho_X(\sigma)e_k = e_{\sigma(k)}$이므로 $\rho_X((1\ 2))(a, b, c) = (b, a, c)$이고 $\rho_X((2\ 3))(a, b, c) = (a, c, b)$입니다.

$V$의 $G$-불변 부분공간 $W$가 $\{0\}$도 $V$도 아니면 $W$는 $1$차원이고, [[subrepresentation|부분표현]]의 (9)에 의해 $W = \operatorname{span}_{\mathbb{C}}(v)$이며 $v$는 모든 $\rho_X(\sigma)$의 고유벡터입니다. 이런 $v$가 없음을 보이면 됩니다.

- $\rho_X((1\ 2))v = \mu v$이고 $v \ne 0$이면, 두 번 작용시켜 $v = \mu^2 v$이므로 $\mu = 1$ 또는 $\mu = -1$입니다. $\mu = 1$이면 $a = b$이고 $c = -2a$이므로 $v$는 $(1, 1, -2)$의 배수입니다. $\mu = -1$이면 $b = -a$, $c = 0$이므로 $v$는 $(1, -1, 0)$의 배수입니다.
- $\rho_X((2\ 3))(1, 1, -2) = (1, -2, 1)$은 $(1, 1, -2)$의 배수가 아니고(첫 성분이 같은데 둘째 성분이 다릅니다), $\rho_X((2\ 3))(1, -1, 0) = (1, 0, -1)$은 $(1, -1, 0)$의 배수가 아닙니다.

그래서 공통 고유벡터가 없고, $V$ 위의 부분표현은 $2$차원 기약 표현입니다.
:::

:::example[정칙 표현의 두 조각]
$G = \mathbb{Z}_2$의 정칙 표현에서 $\mathbb{C}^G$의 원소를 $(f([0]), f([1]))$로 적으면 $\rho_{\mathrm{reg}}([1])$은 $(a, b)$를 $(b, a)$로 보냅니다. (5)의 (ii)에 의해 불변 벡터의 공간은 $\operatorname{span}_{\mathbb{C}}((1, 1))$이고, (3)에 의해 $(\mathbb{C}^G)_0 = \operatorname{span}_{\mathbb{C}}((1, -1))$이 다른 조각입니다. $(1, -1)$에서 $\rho_{\mathrm{reg}}([1])$은 $-1$배이므로 이 조각은 $1$차원이고 자명하지 않은 표현입니다.
:::

:::counterexample[추이적이 아니면 불변 벡터가 상수 함수보다 많을 수 있다]
$G = \mathbb{Z}_2$가 $X = \{1, 2\}$에 자명하게 작용하면([[group-action-examples|군의 작용의 예]]의 (1)의 자명한 작용) 궤도는 $\{1\}$과 $\{2\}$ 둘입니다. 이때 $\rho_X$는 [[permutation-representation|순열 표현과 정칙 표현]]의 (1)에 의해 자명한 표현이므로 $(\mathbb{C}^X)^G = \mathbb{C}^X$이고, 이것은 $2$차원이라 $1$차원인 $\operatorname{span}_{\mathbb{C}}(u_X)$보다 큽니다. 예컨대 $e_1$은 불변 벡터이지만 상수 함수가 아닙니다. 다만 $e_1$도 (4)의 (iii)대로 각 궤도 위에서는 상수입니다. (4)의 마지막 문장에서 추이적이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$X = \emptyset$이면 (3)의 분해는 어떻게 되는가?]
$\mathbb{C}^X = \{0\}$이므로 $\operatorname{span}_{\mathbb{C}}(u_X)$와 $(\mathbb{C}^X)_0$이 모두 $\{0\}$이고, $\mathbb{C}^X$는 이 둘의 내부 직합입니다. 그러나 $|X| - 1 = -1$은 차원이 될 수 없고 $|X| \cdot 1 = 0$이라 평균 $c$도 만들 수 없습니다. 그래서 (3)은 $X \ne \emptyset$을 가정합니다.
:::

:::check[$f \in \mathbb{C}^X$가 $(\mathbb{C}^X)_0$과 $(\mathbb{C}^X)^G$에 둘 다 들면 늘 $f = 0$인가?]
작용이 추이적이면 그렇습니다((4)). 추이적이 아니면 아닐 수 있습니다. $\mathbb{Z}_2$가 $\{1, 2\}$에 자명하게 작용할 때 $f = e_1 - e_2$는 값의 합이 $0$이고, 모든 $\rho_X(g)$가 항등이므로 불변 벡터입니다.
:::
