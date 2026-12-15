---
title: 순열 표현과 궤도의 개수
title_en: Permutation Representations and the Number of Orbits
aliases: [궤도의 개수와 고정점의 개수, 궤도의 개수는 고정점 개수의 평균, 순열 지표와 자명한 지표의 내적, number of orbits, orbit counting via characters]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군이 유한집합에 작용할 때 순열 표현의 불변 벡터의 공간의 차원은 궤도의 개수이고, 따라서 궤도의 개수는 고정점의 개수의 평균, 곧 순열 표현의 지표와 자명한 지표의 내적이다. 집합이 공집합이 아닐 때 작용이 추이적인 것은 이 내적이 1 일 때이고, 합이 0 인 함수의 부분표현에서 같은 내적은 궤도의 개수에서 1 을 뺀 것이다.
requires: [group, image-of-finite-set, finite-set, function-space-on-a-finite-set, linear-maps-over-a-field, sum-over-a-finite-set-in-an-abelian-group, complex-field, group-action, orbit-of-an-action, stabilizer-and-fixed-points, representation-of-a-group, representation-examples, subrepresentation, irreducible-representation, irreducible-representations-of-abelian-groups, character-of-a-representation, class-function, permutation-representation, permutation-representation-splits, character-of-permutation-representation, dimension-of-fixed-vectors, symmetric-group, cyclic-subgroup, number-groups, integers-modulo-n, group-action-examples]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "12장 Examples, 12.2절 Character Table of Some Groups, Exercise 12.14 (p.61)"
    checked: original
    note: "출처 Exercise 12.14(p.61)는 유한집합 X 에 작용하는 G 의 표현 k[X] 에 대하여 (1) 고정되는 함수는 궤도마다 상수인 함수이고 \"In particular, dim_k k[X]^G is the number of orbits of G in X\", (2) 지표의 값은 고정점의 개수, (3) 상수 함수의 공간 W 와 합이 0 인 함수의 공간 W₀ 로 k[X] = W ⊕ W₀ 라는 것을 묻는다. 이 항목의 (1)이 (1)의 둘째 문장이다. (1)의 첫 문장, (2), (3)은 이 사이트에서 차례로 순열 표현의 상수 부분과 합이 0인 부분 항목의 (4), 순열 표현의 지표 항목의 (2), 순열 표현의 상수 부분과 합이 0인 부분 항목의 (3)이다. 이 항목의 (2)의 '궤도의 개수는 고정점의 개수의 평균'이라는 등식과 (3), (4)는 출처에 명제로 적혀 있지 않고, Exercise 12.15 (1)(p.61)이 X × X 위의 작용에서 같은 평균이 2 라는 것을 쓴다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. Singh Ex 2.23 (5) 의 D_n 오류 원문 확인, 7단원이 쓸 진술(아벨군 (5), 교환자 (6))을 더했다."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며, $X$는 유한집합이고 $G$가 $X$에 작용한다. 작용은 [[group-action|군의 작용]], 궤도 $G \cdot x$와 추이적 작용은 [[orbit-of-an-action|궤도]], 고정점 전체 $X^g$는 [[stabilizer-and-fixed-points|안정자와 고정점]], 순열 표현 $(\mathbb{C}^X, \rho_X)$는 [[permutation-representation|순열 표현과 정칙 표현]], 불변 벡터의 공간 $V^G$와 부분표현은 [[subrepresentation|부분표현]], $u_X$와 $(\mathbb{C}^X)_0$은 [[permutation-representation-splits|순열 표현의 분해]], 지표 $\chi_V$와 $u_G$는 [[character-of-a-representation|표현의 지표]], 내적 $\langle \cdot, \cdot \rangle_G$는 [[class-function|류함수와 그 내적]]의 것이다. 함수 $\iota$와 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (2), (3)을 따른다.

궤도 전체의 집합 $\{G \cdot x : x \in X\}$의 원소의 개수를 이 작용의 **궤도의 개수**라 하고, 이 항목에서 $r$로 쓴다. $X \ne \emptyset$이면 $(\mathbb{C}^X)_0$은 $G$-불변이고, 그 위의 부분표현의 지표를 $\chi_{(\mathbb{C}^X)_0}$으로 쓴다.

다음이 성립한다.

1. (불변 벡터의 공간) 궤도 전체의 집합은 유한집합이고 $r \le |X|$이다. $\dim_{\mathbb{C}} (\mathbb{C}^X)^G = r$이다.
2. (궤도의 개수)
   $$
   \begin{aligned}
   \iota(r) &= \frac{1}{|G|} \sum_{g \in G} \chi_{\rho_X}(g) \\
   &= \langle \chi_{\rho_X}, u_G \rangle_G \\
   &= \langle u_G, \chi_{\rho_X} \rangle_G
   \end{aligned}
   $$
   이다. 정수로 쓰면 $\sum_{g \in G} |X^g| = |G| \cdot r$이다. 곧 궤도의 개수는 $G$의 원소의 고정점의 개수의 평균이다.
3. (추이적 작용) $X \ne \emptyset$이면 다음 셋은 서로 같다: (i) 작용이 추이적이다. (ii) $r = 1$이다. (iii) $\langle \chi_{\rho_X}, u_G \rangle_G = 1$이다. $X = \emptyset$이면 $r = 0$이다.
4. (합이 $0$인 부분) $X \ne \emptyset$이면 $\chi_{(\mathbb{C}^X)_0} = \chi_{\rho_X} - u_G$이고
   $$
   \langle \chi_{(\mathbb{C}^X)_0}, u_G \rangle_G = \iota(r - 1)
   $$
   이며, 부분표현 $(\mathbb{C}^X)_0$의 불변 벡터의 공간의 차원은 $r - 1$이다. 특히 작용이 추이적이면 $\langle \chi_{(\mathbb{C}^X)_0}, u_G \rangle_G = 0$이다.
:::

:::english
Let $G$ be a finite group with identity $e$, and let $G$ act on a finite set $X$. Actions, orbits $G \cdot x$, transitive actions, the fixed-point sets $X^g$, the permutation representation $(\mathbb{C}^X, \rho_X)$, the space $V^G$ of invariant vectors and subrepresentations, $u_X$ and $(\mathbb{C}^X)_0$, characters $\chi_V$ and $u_G$, and the inner product $\langle \cdot, \cdot \rangle_G$ are those of the corresponding entries; $\iota$ and reading real numbers as complex numbers follow (2) and (3) of the entry on the complex field.

The number of elements of the set $\{G \cdot x : x \in X\}$ of orbits is called the **number of orbits** of the action, and is denoted $r$ in this entry. If $X \ne \emptyset$, then $(\mathbb{C}^X)_0$ is $G$-invariant, and the character of the subrepresentation on it is written $\chi_{(\mathbb{C}^X)_0}$.

The following hold.

1. (The space of invariant vectors) The set of orbits is finite and $r \le |X|$. Moreover $\dim_{\mathbb{C}} (\mathbb{C}^X)^G = r$.
2. (The number of orbits)
   $$
   \begin{aligned}
   \iota(r) &= \frac{1}{|G|} \sum_{g \in G} \chi_{\rho_X}(g) \\
   &= \langle \chi_{\rho_X}, u_G \rangle_G \\
   &= \langle u_G, \chi_{\rho_X} \rangle_G.
   \end{aligned}
   $$
   In integers, $\sum_{g \in G} |X^g| = |G| \cdot r$; that is, the number of orbits is the average number of fixed points of the elements of $G$.
3. (Transitive actions) If $X \ne \emptyset$, the following three are equivalent: (i) the action is transitive; (ii) $r = 1$; (iii) $\langle \chi_{\rho_X}, u_G \rangle_G = 1$. If $X = \emptyset$, then $r = 0$.
4. (The part with sum $0$) If $X \ne \emptyset$, then $\chi_{(\mathbb{C}^X)_0} = \chi_{\rho_X} - u_G$,
   $$
   \langle \chi_{(\mathbb{C}^X)_0}, u_G \rangle_G = \iota(r - 1),
   $$
   and the space of invariant vectors of the subrepresentation $(\mathbb{C}^X)_0$ has dimension $r - 1$. In particular, if the action is transitive, then $\langle \chi_{(\mathbb{C}^X)_0}, u_G \rangle_G = 0$.
:::

## 직관

불변 벡터, 곧 $G$가 움직여도 바뀌지 않는 함수는 궤도마다 상수인 함수입니다. 그런 함수는 궤도마다 값 하나를 정하는 것과 같으므로, 그 공간의 차원은 궤도의 개수입니다((1)). 한편 불변 벡터의 공간의 차원은 지표의 평균이고, 순열 표현의 지표의 $g$에서의 값은 $g$의 고정점의 개수입니다. 두 사실을 이으면 "궤도의 개수 = 고정점의 개수의 평균"이 됩니다((2)). 이 등식은 지표가 아닌 정수의 등식이지만, 증명은 표현을 거쳐 갑니다.

$X$가 공집합이 아니면 순열 표현은 상수 함수의 직선(자명한 표현)과 합이 $0$인 함수의 공간으로 나뉩니다. 자명한 표현이 불변 벡터의 몫 $1$을 가져가므로 합이 $0$인 부분에는 $r - 1$이 남습니다((4)). 추이적이면 $0$이고, 이것이 다음 항목에서 $(\mathbb{C}^X)_0$이 기약인지를 따질 때의 출발점입니다.

## 증명

:::idea
(1)은 궤도 위의 함수와 궤도마다 상수인 함수를 짝짓는 선형 동형사상을 만드는 것입니다. (2)는 (1)을 [[dimension-of-fixed-vectors|불변 벡터의 공간의 차원]]의 (1)과 [[character-of-permutation-representation|순열 표현의 지표]]의 (2), (4)에 넣은 것입니다. (4)는 순열 표현의 분해의 (3)의 직합에서 지표가 더해진다는 것과 내적의 선형성입니다.
:::

:::proof
궤도 전체의 집합을 이 증명 안에서 $\mathcal{O}$로 쓴다.

**1의 증명.** $x$에서의 값이 $G \cdot x$인 함수 $X \to \mathcal{O}$는 전사이므로, [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 $\mathcal{O}$는 유한집합이고 $r = |\mathcal{O}| \le |X|$이다.

$w \in \mathbb{C}^{\mathcal{O}}$에 대하여 $x$에서의 값이 $w(G \cdot x)$인 함수를 $\widetilde{w} \in \mathbb{C}^X$라 하자(이 증명 안에서만 쓰는 이름이다).

*값은 불변 벡터이다.* $g \in G$, $x \in X$이면 [[orbit-of-an-action|궤도]]의 (2)에 의해 $G \cdot (g \cdot x) = G \cdot x$이므로 $\widetilde{w}(g \cdot x) = \widetilde{w}(x)$이다. [[permutation-representation-splits|순열 표현의 분해]]의 (4)에 의해 $\widetilde{w} \in (\mathbb{C}^X)^G$이다.

*선형이다.* 모든 $x$에서 $\widetilde{w + w'}(x) = w(G \cdot x) + w'(G \cdot x)$이고 $\widetilde{\alpha w}(x) = \alpha w(G \cdot x)$이므로, [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (1)에 의해 $\widetilde{w + w'} = \widetilde{w} + \widetilde{w'}$, $\widetilde{\alpha w} = \alpha\widetilde{w}$이다.

*단사이다.* $\widetilde{w}$가 영함수라 하자. $O \in \mathcal{O}$이면 $O = G \cdot x$인 $x \in X$가 있고 $w(O) = \widetilde{w}(x) = 0$이다. 따라서 $w$는 영함수이고, [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)에 의해 이 사상은 단사이다.

*상은 $(\mathbb{C}^X)^G$이다.* $f \in (\mathbb{C}^X)^G$라 하자. 순열 표현의 분해의 (4)에 의해 $f$는 궤도마다 상수이다. 궤도의 (1)에 의해 $x \in G \cdot x$이므로 모든 궤도는 공집합이 아니고, $O \in \mathcal{O}$에서의 값이 $O$의 원소에서의 $f$의 값인 함수 $w_f \in \mathbb{C}^{\mathcal{O}}$가 정해진다. 모든 $x$에서 $x \in G \cdot x$이므로 $\widetilde{w_f}(x) = w_f(G \cdot x) = f(x)$, 곧 $\widetilde{w_f} = f$이다.

*차원.* [[subrepresentation|부분표현]]의 (7)의 (i)에 의해 $(\mathbb{C}^X)^G$는 부분공간이고, 위의 사상은 $\mathbb{C}^{\mathcal{O}}$에서 $(\mathbb{C}^X)^G$로의 동형사상이다. 유한집합 위의 함수 공간의 (4)에 의해 $\dim_{\mathbb{C}} \mathbb{C}^{\mathcal{O}} = r$이므로, 체 위의 선형사상과 핵의 (4)에 의해 $\dim_{\mathbb{C}} (\mathbb{C}^X)^G = r$이다.

**2의 증명.** [[dimension-of-fixed-vectors|불변 벡터의 공간의 차원]]의 (1)을 표현 $(\mathbb{C}^X, \rho_X)$에 쓰고 (1)을 넣으면 세 등식이 나온다. [[character-of-permutation-representation|순열 표현의 지표]]의 (4)에 (1)을 넣으면 $\sum_{g \in G} |X^g| = |G| \cdot r$이다.

**3의 증명.** $X \ne \emptyset$이라 하자. 궤도의 (6)에 의해 작용이 추이적인 것은 어떤 $x$에서 $G \cdot x = X$인 것과 같다. 추이적이면 모든 $y$에서 궤도의 (2)에 의해 $G \cdot y = G \cdot x$이므로 $\mathcal{O} = \{X\}$이고 $r = 1$이다. 거꾸로 $r = 1$이면 $\mathcal{O} = \{O\}$인 궤도 $O$가 있다. 모든 $y \in X$에서 궤도의 (1)에 의해 $y \in G \cdot y$이고 $G \cdot y \in \mathcal{O}$이므로 $G \cdot y = O$, 따라서 $y \in O$이다. 곧 모든 $y$에서 $G \cdot y = O = X$이고, $X \ne \emptyset$이므로 궤도의 (6)의 (iii)에 의해 추이적이다. (ii)와 (iii)이 같은 것은 (2)와 $\iota$가 단사라는 것([[complex-field|복소수체]]의 (2))이다. $X = \emptyset$이면 $\mathcal{O}$는 공집합이므로 $r = 0$이다.

**4의 증명.** $X \ne \emptyset$이라 하자. 순열 표현의 분해의 (3)에 의해 $\mathbb{C}^X$는 $G$-불변 부분공간 $\operatorname{span}_{\mathbb{C}}(u_X)$와 $(\mathbb{C}^X)_0$의 내부 직합이고, 그 (1)에 의해 앞의 것 위의 부분표현은 $1$차원 자명한 표현이므로 [[character-of-a-representation|표현의 지표]]의 (5)의 (ii)에 의해 그 지표는 $u_G$이다. 표현의 지표의 (4)의 (i)에 의해 $\chi_{\rho_X} = u_G + \chi_{(\mathbb{C}^X)_0}$이고, 이것이 첫 등식이다.

[[class-function|류함수와 그 내적]]의 (4)에 의해 내적은 첫째 자리에 대해 선형이므로
$$
\begin{aligned}
&\langle \chi_{(\mathbb{C}^X)_0}, u_G \rangle_G \\
&\quad = \langle \chi_{\rho_X}, u_G \rangle_G - \langle u_G, u_G \rangle_G
\end{aligned}
$$
이다. 첫째 항은 (2)에 의해 $\iota(r)$이다. 둘째 항은 불변 벡터의 공간의 차원의 (1)을 $\mathbb{C}^1$ 위의 자명한 표현에 쓴 것이고, 그 표현의 불변 벡터의 공간은 $\mathbb{C}^1$ 전체이므로([[subrepresentation|부분표현]]의 (7)의 (iii)) $\iota(1)$이다. 따라서 이 내적은 $\iota(r) - \iota(1) = \iota(r - 1)$이다. 불변 벡터의 공간의 차원의 (1)을 부분표현 $(\mathbb{C}^X)_0$에 쓰면 그 불변 벡터의 공간의 차원 $m$은 $\iota(m) = \iota(r - 1)$을 만족하고, $\iota$가 단사이므로 $m = r - 1$이다. 작용이 추이적이면 (3)에 의해 $r = 1$이므로 마지막 문장이 나온다. $\blacksquare$
:::

## 예시와 반례

:::example[S₃의 부분군 ⟨(1 2)⟩가 {1, 2, 3}에 작용할 때]
$G = \langle (1\ 2) \rangle = \{i, (1\ 2)\}$가 $X = \{1, 2, 3\}$에 치환으로 작용한다고 하자([[group-action-examples|군의 작용의 예]]의 (2)를 부분군으로 제한한 것). 고정점의 개수는 $|X^{i}| = 3$, $|X^{(1\ 2)}| = 1$이므로 (2)에 의해
$$
r = \frac{3 + 1}{2} = 2
$$
입니다. 실제로 궤도는 $\{1, 2\}$와 $\{3\}$ 둘입니다. 불변 벡터는 $f(1) = f(2)$인 함수이고 그 공간은 $2$차원입니다((1)). 추이적이 아니므로 (4)에 의해 $(\mathbb{C}^X)_0$에 $1$차원의 불변 벡터의 공간이 남고, 예를 들어 $f(1) = f(2) = 1$, $f(3) = -2$인 함수가 그것입니다.
:::

:::example[대칭군의 자연스러운 작용에서 고정점의 평균은 1 이다]
$X$가 공집합이 아닌 유한집합이면 $S_X$의 $X$ 위의 자연스러운 작용은 추이적이므로([[orbit-of-an-action|궤도]]의 (6)의 (나)) (2), (3)에 의해 $\sum_{\sigma \in S_X} |X^\sigma| = |S_X|$입니다. $X = \{1, 2, 3\}$에서 세어 보면 항등치환이 $3$, 호환 셋이 $1$씩, 길이 $3$인 순환치환 둘이 $0$씩이어서 합은 $3 + 3 + 0 = 6 = |S_3|$입니다.
:::

:::counterexample[추이적이어도 합이 0인 부분은 기약이 아닐 수 있다]
(4)는 추이적이면 $(\mathbb{C}^X)_0$에 불변 벡터가 $0$뿐이라고 할 뿐, 그것이 기약 표현이라고 하지는 않습니다. $G = (\mathbb{Z}_3, +)$가 왼쪽 곱 작용(덧셈)으로 $X = \mathbb{Z}_3$에 작용하면 추이적이고([[orbit-of-an-action|궤도]]의 (6)의 (다)), [[permutation-representation-splits|순열 표현의 분해]]의 (3)에 의해 $\dim_{\mathbb{C}} (\mathbb{C}^X)_0 = 2$입니다. 그런데 $\mathbb{Z}_3$은 아벨군이므로 [[irreducible-representations-of-abelian-groups|아벨군의 기약 표현]]의 (2)에 의해 기약 표현은 모두 $1$차원이고, $(\mathbb{C}^X)_0$은 기약이 아닙니다. 기약인지는 다음 항목의 이중 추이성이 판정합니다.
:::

## 확인 질문

:::check[$X$의 원소가 하나뿐이면 (2)와 (4)는 무엇을 말하는가?]
모든 $g$가 그 원소를 고정하므로 $\sum_g |X^g| = |G|$이고 $r = 1$입니다. (4)에서 $(\mathbb{C}^X)_0 = \{0\}$이고 그 지표는 영함수이므로 $\chi_{\rho_X} - u_G = u_G - u_G = 0$과 맞고, 불변 벡터의 공간의 차원도 $1 - 1 = 0$입니다.
:::

:::check[$G$가 자명군이면 궤도의 개수는 무엇인가?]
궤도는 원소 하나짜리 집합 $\{x\}$들이므로 $r = |X|$입니다. (2)로도 $\sum_g |X^g| = |X^e| = |X|$이고 $|G| = 1$이므로 같습니다.
:::

:::check[작용이 자명한 작용이면 (4)의 내적은 무엇인가?]
모든 $g$에서 $X^g = X$이므로 (2)에 의해 $r = |X|$이고, $X \ne \emptyset$이면 (4)의 내적은 $\iota(|X| - 1)$입니다. 곧 $(\mathbb{C}^X)_0$ 전체가 불변 벡터입니다.
:::
