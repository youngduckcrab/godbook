---
title: 이중 추이적 작용과 기약 표현
title_en: Doubly Transitive Actions and Irreducible Representations
aliases: [이중 추이적 작용, 2-추이적 작용, 대각 작용, 합이 0 인 함수의 표현의 기약성, 순열 지표에서 자명한 지표를 뺀 것, doubly transitive action, 2-transitive action, diagonal action]
kind: theorem
field: group-theory
msc: ["20C15", "20B20"]
level: undergrad
summary: 유한군이 유한집합 X 에 작용할 때 순열 표현의 지표의 노름은 X × X 위의 대각 작용의 궤도의 개수이다. 서로 다른 두 점의 순서쌍을 어느 쌍으로도 옮길 수 있는 작용을 이중 추이적 작용이라 하고, 추이적 작용에서 합이 0 인 함수의 부분표현이 기약인 것은 정확히 이중 추이적일 때이다. 원소가 둘 이상인 집합의 대칭군과 원소가 넷 이상인 집합의 교대군의 자연스러운 작용은 이중 추이적이다.
requires: [group, injective-surjective-bijective, finite-set, image-of-finite-set, sum-over-a-finite-set-in-an-abelian-group, complex-field, complex-conjugate, group-action, group-action-examples, orbit-of-an-action, stabilizer-and-fixed-points, symmetric-group, cycle-permutation, sign-of-a-permutation, alternating-group, representation-of-a-group, subrepresentation, irreducible-representation, character-of-a-representation, class-function, irreducible-characters, regular-representation-decomposition, permutation-representation, permutation-representation-splits, character-of-permutation-representation, irreducibility-criterion, linear-characters, orbit-counting-by-characters]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "2장 Representation of a Group, Example 2.16 (p.14); 12장 Examples, 12.2절 Character Table of Some Groups, Example 12.6 (p.57), Example 12.9 (p.58–59), Example 12.10 (p.59), Exercise 12.15 (p.61)"
    checked: original
    note: "출처 Exercise 12.15(p.61)는 G 가 X 위에서 doubly transitive 라 두고 (1) X × X 위의 대각 작용에서 (1/|G|) Σ χ_{λ_{X×X}}(g) = 2, (2) k[X] ⊗ k[X] ≅ k[X × X] 이므로 χ_{λ_{X×X}} = χ_{λ_X}², (3) ⟨χ_{λ_X}, χ_{λ_X}⟩ = 2, (4) 노름이 1 임을 보여 W₀ 가 기약임을 묻는다. 출처는 doubly transitive 를 정의하지 않는다. 이 항목은 '원소가 둘 이상'을 정의에 넣었다. 원소가 하나인 X 에서는 대각 작용의 궤도가 하나이므로 (1)의 값 2 가 나오지 않는다. 이 항목의 (1)은 텐서곱 대신 고정점의 집합 (X × X)^g = X^g × X^g 로 (2)의 등식을 얻고, (4)는 (3)과 (4)를 '추이적이면 기약 ⇔ 이중 추이적' 의 꼴로 진술한다. Example 2.16(p.14)은 S_n 의 순열 표현에서 ⟨(1, …, 1)⟩ 와 W′ = {(x₁, …, x_n) : Σ x_i = 0} 이 두 기약 S_n-불변 부분공간이라 적고 증명은 없다. n = 1 이면 W′ = {0} 이라 기약이 아니다. Example 12.10(p.59)은 같은 공간을 'an n − 1 dimensional irreducible representation of S_n' 이라 다시 쓴다. 이 항목의 (5)와 (4)가 n ≥ 2 에서 이것을 증명한다. 예시 'S₃의 2차원 기약 표현' 의 값 2, 0, −1 은 Example 12.6(p.57)의 χ3 행(n3 = 2, a = 0, b = −1)과 같고, 예시 'S₄와 A₄의 3차원 기약 지표' 의 A₄ 의 값 3, 0, −1 은 Example 12.9(p.59)의 χ4 행(n4 = 3, 3-순환치환에서 0, (12)(34) 에서 −1)과 같다. 그 예시의 S₄ 쪽은 Example 12.10 의 χ3 과 같은 대상이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.3절 Examples, 4번 (p.36); 3.8절 Character tables, examples (p.40–42)"
    checked: original
    note: "출처 3.3절 Examples 의 4번(p.36)은 S₄ 의 기약 표현 C₃₋ 의 한 실현으로 \"the space of functions on the set of 4 elements (on which S4 acts by permutations) with zero sum of values\" 를 든다. 3.8절(p.42)은 A₅ 의 기약 표현 C₄ 를 {1, 2, 3, 4, 5} 위의 합이 0 인 함수의 공간으로 실현하고 \"(check that it is irreducible!)\" 이라 적으며, 그 지표가 5차원 순열 표현의 지표에서 자명한 지표를 뺀 것이고 앞의 것의 g 에서의 값이 g 의 고정점의 개수라고 적는다. 이 항목의 (5)의 교대군 쪽과 (4)가 이 확인이다. 예시 'S₃의 2차원 기약 표현' 의 값은 3.8절(p.40)의 S3 지표표의 C2 행(2, 0, −1)과 같고, 예시 'S₄와 A₄의 3차원 기약 지표' 의 A₄ 의 값은 p.41 의 A4 지표표의 C3 행(3, 0, 0, −1)과 같다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. Singh Ex 2.23 (5) 의 D_n 오류 원문 확인, 7단원이 쓸 진술(아벨군 (5), 교환자 (6))을 더했다."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며, $X$는 유한집합이고 $G$가 $X$에 작용한다. 작용과 $G$-불변은 [[group-action|군의 작용]], 궤도와 추이적 작용은 [[orbit-of-an-action|궤도]], 고정점 전체 $X^g$는 [[stabilizer-and-fixed-points|안정자와 고정점]], 순열 표현 $(\mathbb{C}^X, \rho_X)$는 [[permutation-representation|순열 표현과 정칙 표현]], $(\mathbb{C}^X)_0$은 [[permutation-representation-splits|순열 표현의 분해]], 궤도의 개수와 지표 $\chi_{(\mathbb{C}^X)_0}$은 [[orbit-counting-by-characters|순열 표현과 궤도의 개수]]의 것이다. 지표 $\chi_V$와 $u_G$는 [[character-of-a-representation|표현의 지표]], 내적 $\langle \cdot, \cdot \rangle_G$는 [[class-function|류함수와 그 내적]], $\operatorname{Irr}(G)$는 [[irreducible-characters|기약 지표 전체]], $d_\chi$는 [[regular-representation-decomposition|정칙 표현의 분해]], $S_X$, 교대군 $A_X$, $A_3$은 [[symmetric-group|대칭군]]과 [[alternating-group|교대군]], 호환은 [[cycle-permutation|순환치환]]의 것이다. $S_X$와 그 부분군 $A_X$는 늘 [[group-action-examples|군의 작용의 예]]의 (2)의 작용 $\sigma \cdot x = \sigma(x)$로 $X$에 작용한다.

**대각 작용.** $g \in G$와 $(x, y) \in X \times X$에 $(g \cdot x, g \cdot y)$를 대응시키는 함수 $G \times (X \times X) \to X \times X$를 이 작용의 **대각 작용**(diagonal action)이라 한다. 그 값도 $g \cdot (x, y)$로 쓴다. 아래 (1)에 의해 이것은 $G$의 $X \times X$ 위의 작용이고, 그 궤도의 개수를 이 항목에서 $r_2$로 쓴다.

**이중 추이적 작용.** 작용이 **이중 추이적**(doubly transitive)인 것은 정확히 $X$에 서로 다른 두 원소가 있고, $x \ne y$이고 $x' \ne y'$인 모든 $x, y, x', y' \in X$에 대하여 $g \cdot x = x'$이고 $g \cdot y = y'$인 $g \in G$가 있을 때이다.

다음이 성립한다.

1. (대각 작용) 대각 작용은 $G$의 $X \times X$ 위의 작용이다. 대각선 $\{(x, x) : x \in X\}$과 그 여집합 $\{(x, y) \in X \times X : x \ne y\}$은 $G$-불변이다. 모든 $g \in G$에서 대각 작용의 고정점 전체는 $X^g \times X^g$이고, 그 원소의 개수는 $|X^g|^2$이다.
2. (순열 지표의 노름) $\langle \chi_{\rho_X}, \chi_{\rho_X} \rangle_G = \iota(r_2)$이다. 곧 $\sum_{g \in G} |X^g|^2 = |G| \cdot r_2$이다.
3. (이중 추이성의 판정) $X$에 서로 다른 두 원소가 있다고 하자. 그러면 $r_2 \ge 2$이고, 작용이 이중 추이적인 것은 정확히 $r_2 = 2$일 때이다. 작용이 이중 추이적이면 추이적이다.
4. (기약 판정) $X$에 서로 다른 두 원소가 있고 작용이 추이적이라 하자. 그러면
   $$
   \langle \chi_{(\mathbb{C}^X)_0}, \chi_{(\mathbb{C}^X)_0} \rangle_G = \iota(r_2 - 1)
   $$
   이고, 부분표현 $(\mathbb{C}^X)_0$이 기약 표현인 것은 정확히 작용이 이중 추이적일 때이다. 이때 $\chi_{\rho_X} - u_G \in \operatorname{Irr}(G)$이고 $d_{\chi_{\rho_X} - u_G} = |X| - 1$이며, $\chi_{\rho_X} - u_G$의 $g$에서의 값은 $\iota(|X^g| - 1)$이다.
5. (대칭군과 교대군) $X$에 서로 다른 두 원소가 있으면 $S_X$의 작용은 이중 추이적이고, $X$의 원소가 넷 이상이면 $A_X$의 작용은 이중 추이적이다. 따라서 이 두 경우에 (4)의 결론이 성립한다. 곧 $(\mathbb{C}^X)_0$은 기약 표현이고, $G = S_X$ 또는 $G = A_X$에서 $\chi_{\rho_X} - u_G \in \operatorname{Irr}(G)$이다.
6. ($A_3$) $X = \{1, 2, 3\}$에서 $A_3$의 작용은 추이적이지만 이중 추이적이 아니고, $r_2 = 3$이며 $\langle \chi_{(\mathbb{C}^X)_0}, \chi_{(\mathbb{C}^X)_0} \rangle_{A_3} = 2$이다. 따라서 $(\mathbb{C}^X)_0$은 $A_3$의 기약 표현이 아니다.
:::

:::english
Let $G$ be a finite group with identity $e$, and let $G$ act on a finite set $X$. Actions and $G$-invariance, orbits and transitive actions, the fixed-point sets $X^g$, the permutation representation $(\mathbb{C}^X, \rho_X)$, $(\mathbb{C}^X)_0$, the number of orbits and the character $\chi_{(\mathbb{C}^X)_0}$, characters $\chi_V$ and $u_G$, the inner product $\langle \cdot, \cdot \rangle_G$, $\operatorname{Irr}(G)$, $d_\chi$, $S_X$, the alternating groups $A_X$ and $A_3$, and transpositions are those of the corresponding entries. $S_X$ and its subgroup $A_X$ always act on $X$ by $\sigma \cdot x = \sigma(x)$ as in (2) of the entry on examples of group actions.

**Diagonal action.** The function $G \times (X \times X) \to X \times X$ assigning $(g \cdot x, g \cdot y)$ to $g \in G$ and $(x, y) \in X \times X$ is called the **diagonal action**; its values are also written $g \cdot (x, y)$. By (1) below it is an action of $G$ on $X \times X$, and in this entry we write $r_2$ for its number of orbits.

**Doubly transitive action.** The action is **doubly transitive** if and only if $X$ has two distinct elements and for all $x, y, x', y' \in X$ with $x \ne y$ and $x' \ne y'$ there is $g \in G$ with $g \cdot x = x'$ and $g \cdot y = y'$.

The following hold.

1. (The diagonal action) The diagonal action is an action of $G$ on $X \times X$. The diagonal $\{(x, x) : x \in X\}$ and its complement $\{(x, y) \in X \times X : x \ne y\}$ are $G$-invariant. For every $g \in G$, the set of fixed points of $g$ under the diagonal action is $X^g \times X^g$, which has $|X^g|^2$ elements.
2. (Norm of the permutation character) $\langle \chi_{\rho_X}, \chi_{\rho_X} \rangle_G = \iota(r_2)$; that is, $\sum_{g \in G} |X^g|^2 = |G| \cdot r_2$.
3. (A test for double transitivity) Suppose $X$ has two distinct elements. Then $r_2 \ge 2$, and the action is doubly transitive if and only if $r_2 = 2$. A doubly transitive action is transitive.
4. (A test for irreducibility) Suppose $X$ has two distinct elements and the action is transitive. Then
   $$
   \langle \chi_{(\mathbb{C}^X)_0}, \chi_{(\mathbb{C}^X)_0} \rangle_G = \iota(r_2 - 1),
   $$
   and the subrepresentation $(\mathbb{C}^X)_0$ is irreducible if and only if the action is doubly transitive. In that case $\chi_{\rho_X} - u_G \in \operatorname{Irr}(G)$, $d_{\chi_{\rho_X} - u_G} = |X| - 1$, and the value of $\chi_{\rho_X} - u_G$ at $g$ is $\iota(|X^g| - 1)$.
5. (Symmetric and alternating groups) If $X$ has two distinct elements, the action of $S_X$ is doubly transitive; if $X$ has at least four elements, the action of $A_X$ is doubly transitive. Hence the conclusion of (4) holds in these two cases: $(\mathbb{C}^X)_0$ is irreducible, and $\chi_{\rho_X} - u_G \in \operatorname{Irr}(G)$ for $G = S_X$ or $G = A_X$.
6. ($A_3$) On $X = \{1, 2, 3\}$ the action of $A_3$ is transitive but not doubly transitive, $r_2 = 3$, and $\langle \chi_{(\mathbb{C}^X)_0}, \chi_{(\mathbb{C}^X)_0} \rangle_{A_3} = 2$. Hence $(\mathbb{C}^X)_0$ is not an irreducible representation of $A_3$.
:::

## 직관

순열 표현의 지표는 고정점의 개수이고, 그 노름 $\langle \chi_{\rho_X}, \chi_{\rho_X} \rangle_G$는 고정점의 개수의 제곱의 평균입니다. $g$가 고정하는 순서쌍 $(x, y)$는 $x$와 $y$를 둘 다 고정하는 것이므로 그 개수가 바로 제곱이고, 앞 항목의 "궤도의 개수 = 고정점의 평균"을 $X \times X$에 쓰면 노름은 $X \times X$ 위의 궤도의 개수가 됩니다((1), (2)).

$X \times X$는 대각선과 그 바깥으로 나뉘고 작용은 둘을 섞지 않으므로, $X$에 서로 다른 두 점이 있어 두 부분이 모두 공집합이 아니면 궤도는 적어도 둘입니다. 정확히 둘이려면 "서로 다른 두 점의 순서쌍"이 모두 한 궤도에 들어야 하고, 이것이 이중 추이성입니다((3)). 추이적이면 순열 표현은 자명한 표현 하나와 $(\mathbb{C}^X)_0$으로 나뉘므로, 노름 $2$에서 자명한 표현의 몫 $1$을 빼면 $(\mathbb{C}^X)_0$의 노름이 $1$, 곧 기약입니다((4)). 원소가 넷 이상이면 짝치환만으로도 순서쌍을 원하는 곳으로 옮길 수 있어 교대군에도 같은 결론이 나오지만, 원소가 셋이면 $A_3$의 원소가 셋뿐이라 여섯 개의 순서쌍을 다 옮기지 못합니다((5), (6)).

## 증명

:::idea
(1)은 작용의 두 조건을 성분마다 확인하는 것입니다. (2)는 [[orbit-counting-by-characters|순열 표현과 궤도의 개수]]의 (2)를 대각 작용에 쓰고, 지표의 값이 실수라 켤레가 그대로라는 것을 씁니다. (3)은 궤도가 대각선이나 그 바깥 가운데 한쪽에만 들어 있다는 것입니다. (4)는 $\chi_{(\mathbb{C}^X)_0} = \chi_{\rho_X} - u_G$를 내적에 넣고 [[irreducibility-criterion|기약성 판정법]]의 (3)을 씁니다. (5)는 호환을 많아야 두 번 곱해 순서쌍을 옮깁니다.
:::

:::proof
**1의 증명.** $(x, y) \in X \times X$이면 [[group-action|군의 작용]]의 정의의 두 조건에 의해 $e \cdot (x, y) = (e \cdot x, e \cdot y) = (x, y)$이고, $g, h \in G$에서
$$
\begin{aligned}
(gh) \cdot (x, y) &= ((gh) \cdot x, (gh) \cdot y) \\
&= (g \cdot (h \cdot x), g \cdot (h \cdot y)) \\
&= g \cdot (h \cdot (x, y))
\end{aligned}
$$
이다. 따라서 대각 작용은 작용이다. $g \cdot (x, x) = (g \cdot x, g \cdot x)$는 대각선의 원소이다. $x \ne y$이면 군의 작용의 (1)에 의해 $x$에서의 값이 $g \cdot x$인 함수는 [[injective-surjective-bijective|전단사]]이므로 $g \cdot x \ne g \cdot y$이고, $g \cdot (x, y)$는 여집합의 원소이다. $g \cdot (x, y) = (x, y)$인 것은 정확히 $g \cdot x = x$이고 $g \cdot y = y$일 때, 곧 $x, y \in X^g$일 때이므로 고정점 전체는 $X^g \times X^g$이다. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (9)에 의해 그 원소의 개수는 $|X^g| \cdot |X^g| = |X^g|^2$이다.

**2의 증명.** [[orbit-counting-by-characters|순열 표현과 궤도의 개수]]의 (2)를 $X \times X$ 위의 대각 작용에 쓰고 (1)을 넣으면 $\sum_{g \in G} |X^g|^2 = |G| \cdot r_2$이다. 한편 [[character-of-permutation-representation|순열 표현의 지표]]의 (2)에 의해 $\chi_{\rho_X}(g) = \iota(|X^g|)$이고, 이것은 실수이므로 [[complex-conjugate|켤레복소수]]의 (4)에 의해 $\overline{\chi_{\rho_X}(g)} = \chi_{\rho_X}(g)$이다. $\iota$는 환 준동형이므로([[complex-field|복소수체]]의 (2)) [[class-function|류함수와 그 내적]]의 정의에 의해
$$
\begin{aligned}
&\langle \chi_{\rho_X}, \chi_{\rho_X} \rangle_G \\
&\quad = \frac{1}{|G|} \sum_{g \in G} \iota(|X^g|)\,\iota(|X^g|) \\
&\quad = \frac{1}{|G|}\, \iota\Bigl(\sum_{g \in G} |X^g|^2\Bigr) \\
&\quad = \frac{1}{|G|}\, \iota(|G| \cdot r_2) = \iota(r_2)
\end{aligned}
$$
이다.

**3의 증명.** $\Delta = \{(x, x) : x \in X\}$, $E = \{(x, y) \in X \times X : x \ne y\}$라 하자(이 증명 안에서만 쓰는 이름이다). $X$에 서로 다른 두 원소 $a$, $b$가 있으므로 $(a, a) \in \Delta$, $(a, b) \in E$이다. (1)에 의해 $\Delta$와 $E$는 $G$-불변이므로 [[orbit-of-an-action|궤도]]의 (4)에 의해 $G \cdot (a, a) \subseteq \Delta$, $G \cdot (a, b) \subseteq E$이고, $\Delta \cap E = \emptyset$이므로 이 두 궤도는 다르다. 따라서 $r_2 \ge 2$이다.

*이중 추이적이면 추이적이다.* $x, x' \in X$라 하자. $X$에 서로 다른 두 원소가 있으므로 $x$와 다른 원소 $y$와 $x'$과 다른 원소 $y'$이 있다(서로 다른 두 원소 가운데 적어도 하나는 $x$와 다르다). 이중 추이성에 의해 $g \cdot x = x'$인 $g$가 있다. $X \ne \emptyset$이므로 작용은 추이적이다.

*이중 추이적이면 $r_2 = 2$이다.* 추이적이므로 모든 $(x, x) \in \Delta$에 $g \cdot a = x$인 $g$가 있고 $g \cdot (a, a) = (x, x)$이다. 이중 추이성에 의해 모든 $(x, y) \in E$에 $g \cdot (a, b) = (x, y)$인 $g$가 있다. 따라서 $\Delta \subseteq G \cdot (a, a)$, $E \subseteq G \cdot (a, b)$이고, $X \times X = \Delta \cup E$이므로 궤도의 (2)에 의해 모든 궤도는 이 둘 가운데 하나이다. 곧 $r_2 = 2$이다.

*$r_2 = 2$이면 이중 추이적이다.* 궤도는 $G \cdot (a, a)$와 $G \cdot (a, b)$ 둘뿐이다. $(x, y) \in E$이면 $G \cdot (x, y) \subseteq E$이므로 $(a, a) \notin G \cdot (x, y)$이고, $G \cdot (x, y) \ne G \cdot (a, a)$이므로 $G \cdot (x, y) = G \cdot (a, b)$이다. 따라서 $E$의 원소는 모두 같은 궤도에 들고, $(x, y), (x', y') \in E$이면 궤도의 (2)에 의해 $g \cdot (x, y) = (x', y')$인 $g$가 있다. 이것이 이중 추이성이다.

**4의 증명.** [[orbit-counting-by-characters|순열 표현과 궤도의 개수]]의 (4)에 의해 $\chi_{(\mathbb{C}^X)_0} = \chi_{\rho_X} - u_G$이고, 작용이 추이적이므로 그 (3)과 (2)에 의해 $\langle \chi_{\rho_X}, u_G \rangle_G = \langle u_G, \chi_{\rho_X} \rangle_G = 1$이다. [[irreducible-characters|기약 지표 전체]]의 (1)에 의해 $u_G \in \operatorname{Irr}(G)$이고 $\langle u_G, u_G \rangle_G = 1$이다. [[class-function|류함수와 그 내적]]의 (4)에 의해 내적은 첫째 자리에 대해 선형이고 둘째 자리에 대해 켤레선형이므로, (2)와 함께
$$
\begin{aligned}
&\langle \chi_{\rho_X} - u_G, \chi_{\rho_X} - u_G \rangle_G \\
&\quad = \iota(r_2) - 1 - 1 + 1 = \iota(r_2 - 1)
\end{aligned}
$$
이다. [[irreducibility-criterion|기약성 판정법]]의 (3)에 의해 $(\mathbb{C}^X)_0$이 기약인 것은 정확히 $\iota(r_2 - 1) = 1$, 곧($\iota$가 단사이므로) $r_2 = 2$일 때이고, (3)에 의해 이것은 이중 추이적일 때이다.

이때 $\chi_{\rho_X} - u_G$는 기약 표현 $(\mathbb{C}^X)_0$의 지표이므로 기약 지표 전체의 정의에 의해 $\operatorname{Irr}(G)$의 원소이다. 순열 표현의 지표의 (2)에 의해 그 $g$에서의 값은 $\iota(|X^g|) - 1 = \iota(|X^g| - 1)$이고, $e$에서의 값은 $\iota(|X| - 1)$이므로 기약 지표 전체의 (4)에 의해 $d_{\chi_{\rho_X} - u_G} = |X| - 1$이다.

**5의 증명.** *대칭군.* $X$에 서로 다른 두 원소가 있고, $x \ne y$, $x' \ne y'$이라 하자. $x = x'$이면 $\tau_1 = i_X$, 아니면 $\tau_1$을 호환 $(x\ x')$이라 하면 $\tau_1(x) = x'$이다. $y_1 = \tau_1(y)$라 하면 $\tau_1$이 단사이고 $y \ne x$이므로 $y_1 \ne x'$이다. $y_1 = y'$이면 $\tau_2 = i_X$, 아니면 $\tau_2$를 호환 $(y_1\ y')$이라 하면 $\tau_2(y_1) = y'$이고, $y_1$과 $y'$이 모두 $x'$과 다르므로 [[cycle-permutation|순환치환]]의 호환의 정의에 의해 $\tau_2(x') = x'$이다. $\sigma = \tau_2\tau_1 \in S_X$는 $\sigma(x) = \tau_2(x') = x'$, $\sigma(y) = \tau_2(y_1) = y'$을 만족한다.

*교대군.* $X$의 원소가 넷 이상이고 $x \ne y$, $x' \ne y'$이라 하자. 앞 문단의 $\sigma$가 짝치환이면 그것으로 된다. $\sigma$가 홀치환이라 하자. $X - \{x', y'\}$의 원소는 둘 이상이므로 그 서로 다른 두 원소 $a$, $b$가 있고, 호환 $\tau = (a\ b)$는 $x'$과 $y'$을 고정한다. [[sign-of-a-permutation|치환의 부호]]의 (1), (4)에 의해 $\operatorname{sgn}(\tau\sigma) = (-1)(-1) = 1$이므로 $\tau\sigma \in A_X$이고, $(\tau\sigma)(x) = \tau(x') = x'$, $(\tau\sigma)(y) = \tau(y') = y'$이다.

두 경우 모두 $X$에 서로 다른 두 원소가 있고, $X \ne \emptyset$이다. 이중 추이적이므로 (3)에 의해 추이적이고, (4)의 결론이 성립한다.

**6의 증명.** [[alternating-group|교대군]]의 (4)에 의해 $A_3 = \{i, (1\ 2\ 3), (1\ 3\ 2)\}$이다. $(1\ 2\ 3)$은 $1$을 $2$로, $(1\ 3\ 2)$는 $1$을 $3$으로 보내므로 $A_3 \cdot 1 = X$이고 작용은 추이적이다. 고정점의 개수는 $|X^{i}| = 3$이고 두 순환치환은 고정점이 없으므로, (2)에 의해
$$
r_2 = \frac{3^2 + 0^2 + 0^2}{3} = 3
$$
이다. (3)에 의해 이중 추이적이 아니고, (4)의 등식에 의해 $\langle \chi_{(\mathbb{C}^X)_0}, \chi_{(\mathbb{C}^X)_0} \rangle_{A_3} = \iota(2) = 2$이다. [[irreducibility-criterion|기약성 판정법]]의 (3)에 의해 $(\mathbb{C}^X)_0$은 기약이 아니다. $\blacksquare$
:::

## 예시와 반례

:::example[S₃의 2차원 기약 표현]
$X = \{1, 2, 3\}$이면 (5)에 의해 $(\mathbb{C}^X)_0$은 $S_3$의 $2$차원 기약 표현이고, 그 지표 $\chi = \chi_{\rho_X} - u_{S_3}$의 값은 (4)에 의해 고정점의 개수에서 $1$을 뺀 것입니다. 항등치환은 고정점이 $3$개, 호환은 $1$개, 길이 $3$인 순환치환은 $0$개이므로
$$
\begin{gathered}
\chi(i) = 2, \quad \chi((1\ 2)) = 0, \\
\chi((1\ 2\ 3)) = -1
\end{gathered}
$$
입니다. 노름을 직접 계산하면 $\frac{1}{6}(2^2 + 3 \cdot 0^2 + 2 \cdot (-1)^2) = 1$로 (4)와 맞습니다([[alternating-group|교대군]]의 (7)에 의해 호환은 셋, 길이 $3$인 순환치환은 둘입니다).
:::

:::example[S₄와 A₄의 3차원 기약 지표]
$X = \{1, 2, 3, 4\}$이면 (5)에 의해 $\chi_{\rho_X} - u$는 $S_4$에서도, $A_4$에서도 $3$차원 기약 지표입니다. $A_4$의 원소에서 고정점의 개수는 항등치환이 $4$, 길이 $3$인 순환치환이 $1$, $(1\ 2)(3\ 4)$ 꼴이 $0$이므로 값은 $3$, $0$, $-1$입니다. (2)로 확인하면 [[alternating-group|교대군]]의 (5)의 $|C| = 8$, $|D| = 3$에 의해 $\frac{1}{12}(16 + 8 \cdot 1 + 3 \cdot 0) = 2 = r_2$입니다.
:::

:::counterexample[추이적이 아니면 합이 0인 부분이 기약이어도 이중 추이적이 아닐 수 있다]
$X = \{1, 2\}$이고 $G$가 자명한 작용으로 $X$에 작용한다고 합시다. 모든 $g$가 두 점을 고정하므로 $g \cdot 1 = 2$인 $g$가 없어 추이적도 이중 추이적도 아닙니다. 그러나 [[permutation-representation-splits|순열 표현의 분해]]의 (3)에 의해 $(\mathbb{C}^X)_0$은 $1$차원이고, [[irreducible-representation|기약 표현]]의 (1)에 의해 기약 표현입니다. (4)의 "추이적"이라는 가정이 없으면 "기약 ⇒ 이중 추이적"이 깨집니다.
:::

## 확인 질문

:::check[$X$의 원소가 둘이면 $S_X$의 $\chi_{\rho_X} - u$는 무엇인가?]
(4)에 의해 $1$차원 기약 지표이고, 값은 항등치환에서 $2 - 1 = 1$, 호환에서 $0 - 1 = -1$입니다. 곧 [[linear-characters|1차원 지표]]의 (6)의 $\iota \circ \operatorname{sgn}$입니다.
:::

:::check[$X$의 원소가 하나뿐이면 이중 추이적인가?]
정의가 서로 다른 두 원소를 요구하므로 이중 추이적이 아닙니다. 이때 $X \times X$는 원소가 하나라 $r_2 = 1$이고, (3)의 "$r_2 \ge 2$"는 성립하지 않습니다. (3)이 서로 다른 두 원소를 가정하는 까닭입니다.
:::

:::check[(2)에서 $G$가 자명군이면 $r_2$는 무엇인가?]
$\sum_g |X^g|^2 = |X|^2$이고 $|G| = 1$이므로 $r_2 = |X|^2$입니다. 자명군의 궤도는 원소 하나짜리 집합이므로 $X \times X$의 원소의 개수와 같습니다.
:::
