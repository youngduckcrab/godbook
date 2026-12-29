---
title: 단순 리 대수
title_en: Simple Lie Algebra
aliases: [단순 리 대수의 정의, 2차원 리 대수의 분류, sl₂의 단순성, simple Lie algebra, two-dimensional Lie algebras]
kind: definition
field: lie-groups
msc: ["17B05", "17B20"]
level: undergrad
summary: 가환이 아니고 아이디얼이 {0} 과 자신뿐인 리 대수를 단순 리 대수라 정의하고, 단순이면 중심이 {0} 이고 [L, L] = L 이라는 것, 단순 리 대수에서 나가는 준동형이 단사이거나 0 이라는 것, 차원이 2 이하인 리 대수의 분류와 단순 리 대수의 차원이 3 이상이라는 것, 1 + 1 ≠ 0 인 체 위의 sl₂ 가 단순이라는 것을 보인다.
requires: [field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, basis-extension-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, trace-over-a-field, integers-modulo-n, standard-inner-product, cross-product, simple-group, lie-algebra, representation-of-a-lie-algebra, ideals-and-centralizers-in-a-lie-algebra, quotient-lie-algebra, homomorphism-theorems-for-lie-algebras]
sources:
  - ref: etingof-lie-groups
    loc: "16절 Semisimple and reductive Lie algebras, the Cartan criteria, 16.1 Semisimple and reductive Lie algebras, the radical, Definition 16.3 의 (ii), Proposition 16.4 의 (ii)의 증명, Example 16.5, p.82; 16.2 의 Example 16.15, p.84"
    checked: original
    note: "출처 Definition 16.3 의 (ii)는 가환이 아닌 g 에 {0} 과 g 말고 아이디얼이 없을 때 단순이라 한다. 이 항목의 정의와 같다. 16.1 은 유한차원 리 대수만 다루지만 이 항목은 차원에 가정을 두지 않는다. Proposition 16.4 의 (ii)의 증명이 (1)의 [L, L] = L 을 적는다. Example 16.5 는 표수가 2 가 아니면 sl₂ 가 단순이고 so₃ 도 단순이라고 증명 없이 적는다. (5)와 예 '외적의 리 대수' 는 그 증명을 적었다. Example 16.15 는 n 이 표수로 나누어떨어지지 않으면 sl_n 이 단순이라고 증명 없이 적는다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.1 Non-associative algebras, Example 1.1.7, p.5–6, Definition 1.1.11, p.7; 1.2 Matrix Lie algebras and derivations, Exercise 1.2.4, p.9, Exercise 1.2.12 의 (a), p.13; 1.5 Lie's Theorem, Lemma 1.5.9 의 증명, p.33"
    checked: original
    note: "출처 Definition 1.1.11 은 곱이 모두 0 이지는 않은 대수에서 같은 조건을 둔다. Exercise 1.2.4 가 (4)의 (i)–(iv)의 내용이고, Exercise 1.2.12 의 (a)가 (5)를 묻는다. 둘 다 풀이가 없어 이 항목은 증명을 적었다. 표수 2 인 경우와 ℝ³ 의 외적도 그 연습문제가 묻는다. 예 '외적의 리 대수' 는 Example 1.1.7 의 리 대수이다. 마지막 확인 질문의 2차원 부분 리 대수는 Lemma 1.5.9 의 증명이 쓰는 S 이다."
  - ref: hall-groups-and-representations
    loc: "Chapter 6 The Representations of SU(3), and Beyond, 7. Complex Semisimple Lie Algebras 의 둘째 문단, p.115; Chapter 3 Lie Algebras and the Exponential Mapping, 10. Exercises, 연습문제 9, p.51"
    checked: original
    note: "출처는 차원이 2 이상이고 아이디얼이 {0} 과 자신뿐인 것으로 단순을 정한다. 이 항목은 차원 대신 가환이 아니라는 조건을 두며, 차원이 2 이상이고 가환이면 1차원 부분공간이 아이디얼이므로 두 정의는 같다. Chapter 3 의 연습문제 9 는 su(2) 를 ℝ³ 의 외적의 리 대수와 동일시하게 한다. 예 '외적의 리 대수' 와 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$가 [[field|체]]이고 $L$이 $F$ 위의 [[lie-algebra|리 대수]]라 하자. 가환 리 대수, 아이디얼, 부분 리 대수, 준동형, 동형사상, 딸림 표현 $\operatorname{ad}$, 리 대수 $\mathfrak{gl}_n(F)$와 $\mathfrak{sl}_n(F)$는 그 항목의 것이다. 부분공간의 괄호 $[U, W]$와 중심 $Z(L)$은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]]의 것이고, 몫 리 대수는 [[quotient-lie-algebra|몫 리 대수]]의 것이다.

**정의.** $L$이 **단순 리 대수**(simple Lie algebra)인 것은 정확히 다음 두 조건이 모두 성립할 때이다.

- $L$은 가환이 아니다.
- $L$의 아이디얼은 $\{0_L\}$과 $L$뿐이다.

[[simple-group|단순군]]과 닮은 정의이지만 정규부분군이 아니라 리 대수의 아이디얼에 관한 것이다. $\{0_L\}$은 가환이므로 단순 리 대수가 아니다.

다음이 성립한다.

1. (단순 리 대수의 기본 성질) $L$이 단순이면 $L \ne \{0_L\}$이고 $[L, L] = L$이며 $Z(L) = \{0_L\}$이다. 또 $\operatorname{ad} : L \to L(L, L)$은 단사이고 $L$은 $\operatorname{Ran} \operatorname{ad}$와 리 대수로서 동형이다.
2. (준동형) $L'$이 $F$ 위의 리 대수라 하자.
   - (i) $L$이 단순이고 $\varphi : L \to L'$이 리 대수 준동형이면, $\varphi$는 단사이거나 모든 $x \in L$을 $0_{L'}$으로 보낸다. 더하여 $\varphi$가 전사이고 $L' \ne \{0_{L'}\}$이면 $\varphi$는 동형사상이다.
   - (ii) $L$과 $L'$이 리 대수로서 동형이면, $L$이 단순인 것은 정확히 $L'$이 단순일 때이다.
3. (몫) $I$가 $L$의 아이디얼일 때, $L/I$가 단순인 것은 정확히 $[L, L] \nsubseteq I$이고 $I \subseteq P$인 $L$의 아이디얼 $P$가 $I$와 $L$뿐일 때이다.
4. (차원이 $2$ 이하인 리 대수)
   - (i) $\dim_F L \le 1$이면 $L$은 가환이다.
   - (ii) $\dim_F L = 2$이고 $L$이 가환이 아니면, $[x, y] = y$인 $L$의 기저 $x, y$가 있다. 이때 $[L, L] = \operatorname{span}_F(y)$이고 $Z(L) = \{0_L\}$이다.
   - (iii) $F$ 위의 가환이 아닌 $2$차원 리 대수는 있고, 그런 두 리 대수는 언제나 리 대수로서 동형이다.
   - (iv) $L$이 단순이고 유한차원이면 $\dim_F L \ge 3$이다.
5. ($\mathfrak{sl}_2(F)$) $\mathfrak{sl}_2(F)$가 단순인 것은 정확히 $F$에서 $1 + 1 \ne 0$일 때이다. 특히 $\mathfrak{sl}_2(\mathbb{C})$와 $\mathfrak{sl}_2(\mathbb{R})$는 단순이다.
:::

:::english
Let $F$ be a field and let $L$ be a Lie algebra over $F$. Abelian Lie algebras, ideals, Lie subalgebras, homomorphisms, isomorphisms, the adjoint representation $\operatorname{ad}$ and the Lie algebras $\mathfrak{gl}_n(F)$ and $\mathfrak{sl}_n(F)$ are those of that entry. The bracket $[U, W]$ of subspaces and the center $Z(L)$ are those of the entry on operations on ideals, centralizers and normalizers, and quotient Lie algebras are those of that entry.

**Definition.** $L$ is a **simple Lie algebra** exactly when the following two conditions both hold.

- $L$ is not abelian.
- The only ideals of $L$ are $\{0_L\}$ and $L$.

This resembles the definition of a simple group, but it is about ideals of a Lie algebra and not about normal subgroups. Since $\{0_L\}$ is abelian, it is not a simple Lie algebra.

The following hold.

1. (Basic properties of simple Lie algebras) If $L$ is simple, then $L \ne \{0_L\}$, $[L, L] = L$ and $Z(L) = \{0_L\}$. Moreover $\operatorname{ad} : L \to L(L, L)$ is injective, and $L$ is isomorphic as a Lie algebra to $\operatorname{Ran} \operatorname{ad}$.
2. (Homomorphisms) Let $L'$ be a Lie algebra over $F$.
   - (i) If $L$ is simple and $\varphi : L \to L'$ is a Lie algebra homomorphism, then $\varphi$ is injective or sends every $x \in L$ to $0_{L'}$. If in addition $\varphi$ is surjective and $L' \ne \{0_{L'}\}$, then $\varphi$ is an isomorphism.
   - (ii) If $L$ and $L'$ are isomorphic as Lie algebras, then $L$ is simple exactly when $L'$ is simple.
3. (Quotients) For an ideal $I$ of $L$, $L/I$ is simple exactly when $[L, L] \nsubseteq I$ and the only ideals $P$ of $L$ with $I \subseteq P$ are $I$ and $L$.
4. (Lie algebras of dimension at most $2$)
   - (i) If $\dim_F L \le 1$, then $L$ is abelian.
   - (ii) If $\dim_F L = 2$ and $L$ is not abelian, then there is a basis $x, y$ of $L$ with $[x, y] = y$. In this case $[L, L] = \operatorname{span}_F(y)$ and $Z(L) = \{0_L\}$.
   - (iii) There is a non-abelian $2$-dimensional Lie algebra over $F$, and any two such Lie algebras are isomorphic as Lie algebras.
   - (iv) If $L$ is simple and finite-dimensional, then $\dim_F L \ge 3$.
5. ($\mathfrak{sl}_2(F)$) $\mathfrak{sl}_2(F)$ is simple exactly when $1 + 1 \ne 0$ in $F$. In particular $\mathfrak{sl}_2(\mathbb{C})$ and $\mathfrak{sl}_2(\mathbb{R})$ are simple.
:::

## 직관

아이디얼 $I$가 있으면 리 대수 $L$을 $I$와 $L/I$라는 두 조각으로 나누어 볼 수 있습니다. 단순 리 대수는 더 나눌 아이디얼이 없는 리 대수입니다. 정수를 소수의 곱으로 나누어 볼 때 소수가 맡는 자리에 견줄 수 있습니다. 비유가 덜 맞는 곳은 조각을 다시 붙이는 방법입니다. 소수는 곱하기만 하면 되지만, $I$와 $L/I$를 안다고 $L$이 하나로 정해지지는 않습니다.

가환이 아니라는 조건은 $1$차원 리 대수를 빼려고 둡니다. $1$차원 리 대수는 부분공간부터 $\{0\}$과 자신뿐이라 아이디얼도 둘뿐이지만, 괄호가 모두 $0$이라 $Z(L) = \{0\}$이나 $[L, L] = L$ 같은 성질을 하나도 갖지 않습니다. 소수를 정할 때 $1$을 빼는 것과 비슷한 약속입니다.

단순 리 대수는 준동형 앞에서 "전부 아니면 아무것도 아닌" 태도를 보입니다. 핵이 아이디얼이므로, 하나라도 $0$으로 보내면(물론 $0$이 아닌 원소를 말합니다) 모두 $0$으로 보내야 합니다.

$2$차원까지는 단순 리 대수가 없습니다. $2$차원에서는 독립인 괄호가 $[x, y]$ 하나뿐이어서 $[L, L]$이 기껏 $1$차원이고, $[L, L] = L$이 될 수 없기 때문입니다. $3$차원에서 처음으로 $\mathfrak{sl}_2$가 나타납니다.

## 성질의 증명

:::proof
**쓰는 사실.** "LA의 (n)"은 [[lie-algebra|리 대수]], "괄호의 (n)"은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]], "몫의 (n)"은 [[quotient-lie-algebra|몫 리 대수]], "정리의 (n)"은 [[homomorphism-theorems-for-lie-algebras|리 대수의 준동형 정리와 동형 정리]]의 (n)이다.

**1의 증명.** $\{0_L\}$은 가환이므로 $L \ne \{0_L\}$이다. $[L, L]$은 아이디얼이고(괄호의 (2)의 (v)), $L$이 가환이 아니므로 $\{0_L\}$이 아니다(괄호의 (2)의 (vi)). 따라서 $[L, L] = L$이다. $Z(L)$은 아이디얼이고 $L$이 가환이 아니므로 $L$이 아니다(괄호의 (3)의 (ii)). 따라서 $Z(L) = \{0_L\}$이다. 나머지는 정리의 (6)이다.

**2의 증명.** (i) $\operatorname{Ker} \varphi$는 아이디얼이므로(LA의 (7)의 (ii)) $\{0_L\}$이거나 $L$이다. 앞의 경우 단사이고 뒤의 경우 모든 값이 $0_{L'}$이다. $\varphi$가 전사이고 $L' \ne \{0_{L'}\}$이면 뒤의 경우가 아니므로 전단사이다. (ii) 정리의 (5)의 (v)에 의해 동형사상은 가환을 보존하고 아이디얼을 아이디얼로 옮기며, 그 역함수도 그러하다.

**3의 증명.** $L/I$가 가환이 아닌 것은 정확히 $[L, L] \nsubseteq I$일 때이다(몫의 (4)의 (ii)). 정리의 (4)의 (i), (ii)에 의해 $L/I$의 아이디얼은 정확히 $I$를 포함하는 $L$의 아이디얼 $P$의 상 $\pi_I(P)$이고, 서로 다른 $P$의 상은 다르다. $\pi_I(I)$는 $L/I$의 영벡터만의 부분공간이고 $\pi_I(L) = L/I$이다. 따라서 $L/I$의 아이디얼이 이 둘뿐인 것은 정확히 그런 $P$가 $I$와 $L$뿐일 때이다.

**4의 증명.** (i) LA의 (3)이다($1$차원이면 길이 $1$인 열로, $0$차원이면 빈 열로 생성된다).

(ii) $u, v$를 $L$의 기저라 하자. 괄호의 (2)의 (iii)에 의해 $[L, L]$은 $[u, u]$, $[u, v]$, $[v, u]$, $[v, v]$를 포함하는 가장 작은 부분공간이고, 이것은 $\operatorname{span}_F([u, v])$이다. $z = [u, v]$라 하면 $L$이 가환이 아니므로 $z \ne 0_L$이다. 길이 $1$인 열 $z$는 일차독립이므로 $w, z$가 $L$의 기저인 $w \in L$이 있다([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (2)). 같은 계산을 기저 $w, z$에 쓰면 $[L, L] = \operatorname{span}_F([w, z])$이므로 $[w, z] \ne 0_L$이다. $[w, z] \in [L, L] = \operatorname{span}_F(z)$이므로 $[w, z] = cz$인 $c \in F$가 있고 $c \ne 0$이다. $x = c^{-1}w$, $y = z$로 두면 $x, y$는 기저이고 $[x, y] = c^{-1}cz = y$이다. $[L, L] = \operatorname{span}_F(y)$이다. $\alpha x + \gamma y \in Z(L)$이면 $y$, $x$와의 괄호가 $0_L$이므로 $\alpha y = 0_L$, $-\gamma y = 0_L$이고 $\alpha = \gamma = 0$이다.

(iii) 둘째 줄이 $0$인 $2 \times 2$ 행렬 전체는 $\mathfrak{gl}_2(F)$의 부분공간이고, 기저 $E_{1,1}$, $E_{1,2}$(차례로 $(1,1)$ 성분, $(1,2)$ 성분만 $1$인 [[matrix-over-a-ring|행렬]])에 대하여 $[E_{1,1}, E_{1,2}] = E_{1,2}$이므로 LA의 (5)의 (iii)에 의해 부분 리 대수이고 가환이 아니다. $L$, $L'$이 가환이 아닌 $2$차원 리 대수이고 $x, y$와 $x', y'$이 (ii)의 기저이면, $x$를 $x'$으로, $y$를 $y'$으로 보내는 전단사 선형사상 $\varphi : L \to L'$이 있고 $\varphi([x, y]) = \varphi(y) = y' = [\varphi(x), \varphi(y)]$이다. LA의 (7)의 (iii)에 의해 $\varphi$는 동형사상이다.

(iv) $\dim_F L \le 1$이면 (i)에 의해 단순이 아니다. $\dim_F L = 2$이고 가환이 아니면 (ii)에 의해 $\dim_F [L, L] = 1$이므로 $[L, L] \ne L$이고, (1)에 의해 단순이 아니다.

**5의 증명.** $2 \times 2$ 행렬
$$
\begin{aligned}
e &= \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \quad
h = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, \\
f &= \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}
\end{aligned}
$$
은 $\mathfrak{sl}_2(F)$의 기저이다($a_{1,1} + a_{2,2} = 0$인 행렬은 $a_{1,2}e + a_{1,1}h + a_{2,1}f$이고, 이 표현은 하나뿐이다). 곱을 계산하면
$$
\begin{aligned}
[h, e] &= e + e, \\
[h, f] &= -(f + f), \\
[e, f] &= h
\end{aligned}
$$
이다. $[e, f] = h \ne O$이므로 $\mathfrak{sl}_2(F)$는 가환이 아니다. $F$의 원소 $1 + 1$을 $2$로 쓴다.

$2 \ne 0$이라 하자. $I$가 $\{O\}$가 아닌 아이디얼이고 $O \ne z = ae + bh + cf \in I$라 하자. 그러면
$$
\begin{aligned}
[e, z] &= -2b\,e + c\,h \in I, \\
[e, [e, z]] &= -2c\,e \in I
\end{aligned}
$$
이다. $c \ne 0$이면 둘째 식에 의해 $e \in I$이다. $c = 0$이고 $b \ne 0$이면 첫째 식에 의해 $e \in I$이다. $b = c = 0$이면 $z = ae$이고 $a \ne 0$이므로 $e \in I$이다. 어느 경우에나 $e \in I$이다. 따라서 $h = [e, f] = -[f, e] \in I$이고, $[f, h] = 2f \in I$이므로 $f \in I$이다. 곧 $I = \mathfrak{sl}_2(F)$이다.

$2 = 0$이라 하자. $[h, e] = O$, $[h, f] = O$, $[h, h] = O$이므로 $h \in Z(\mathfrak{sl}_2(F))$이다. $h \ne O$이므로 중심이 $\{O\}$가 아니고, (1)에 의해 단순이 아니다.

$\mathbb{C}$와 $\mathbb{R}$에서는 $1 + 1 \ne 0$이다(LA의 (1)의 (iii)).
:::

## 예시와 반례

:::example[외적의 리 대수]
$\mathbb{R}^3$에 [[cross-product|외적]]을 괄호로 준 리 대수는 단순입니다. $e_1 \times e_2 = e_3$이므로 가환이 아닙니다. $I$가 $\{0\}$이 아닌 아이디얼이고 $0 \ne u \in I$라 합시다. $u$와 직교하는 벡터 $w$마다

$$
\begin{aligned}
&u \times (w \times u) \\
&= \langle u, u \rangle w - \langle u, w \rangle u \\
&= \langle u, u \rangle w
\end{aligned}
$$

입니다([[lie-algebra|리 대수]]의 (4)의 (i)). 여기서 $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]입니다. $w \times u = -(u \times w)$는 $u \in I$이므로 $I$에 속하고, $u$와의 외적을 한 번 더 취해도 $I$에 속합니다. $\langle u, u \rangle \ne 0$이므로 $w \in I$입니다. $I$는 $u$와, $u$에 직교하는 벡터를 모두 포함하므로 $\mathbb{R}^3$ 전체입니다.
:::

:::example[차원이 2 이하인 리 대수의 표]
체 $F$ 위에서 차원이 $2$ 이하인 리 대수를 동형을 빼고 모두 적으면 네 개입니다.

- $0$차원: $\{0\}$
- $1$차원: 가환인 것 하나
- $2$차원: 가환인 것 하나와, $[x, y] = y$인 기저 $x, y$를 갖는 것 하나

이 가운데 단순인 것은 없습니다.
:::

:::counterexample[아이디얼이 둘뿐이지만 단순이 아닌 리 대수]
$1$차원 리 대수는 부분공간이 $\{0\}$과 자신뿐이므로 아이디얼도 그 둘뿐입니다. 그러나 가환이므로 단순 리 대수가 아닙니다. 정의에서 가환이 아니라는 조건을 뺄 수 없는 예입니다.
:::

:::counterexample[𝔤𝔩ₙ(F)]
$n \ge 2$이면 $\mathfrak{gl}_n(F)$는 가환이 아니지만 단순이 아닙니다. [[trace-over-a-field|대각합]]이 $0$인 행렬 전체 $\mathfrak{sl}_n(F)$가 아이디얼이고, $(1, 1)$ 성분만 $1$인 행렬은 대각합이 $1$이므로 $\mathfrak{sl}_n(F)$는 전체가 아닙니다. 또 $(1, 2)$ 성분만 $1$인 행렬이 $\mathfrak{sl}_n(F)$에 속하므로 $\{O\}$도 아닙니다.
:::

:::counterexample[원소가 두 개인 체 위의 𝔰𝔩₂]
$F = \mathbb{Z}_2$([[integers-modulo-n|법 2의 정수]])이면 $1 + 1 = 0$이므로 $[h, e] = O$, $[h, f] = O$이고 $h$는 단위행렬과 같습니다. $\operatorname{span}_F(h) = \{O, h\}$는 $\{O\}$도 전체도 아닌 아이디얼입니다. 같은 식으로 쓴 리 대수라도 체가 바뀌면 단순이 아닐 수 있습니다.
:::

## 확인 질문

:::check[$L$이 단순 리 대수이고 $\varphi : L \to \mathfrak{gl}_1(F)$가 리 대수 준동형이면 $\varphi$는 무엇인가?]
모든 원소를 $0$으로 보냅니다. $\mathfrak{gl}_1(F)$는 $1$차원이고 $L$은 가환이 아니므로 차원이 $2$ 이상이거나 무한차원입니다. 그래서 $\varphi$는 단사일 수 없고 (2)의 (i)에 의해 모든 값이 $0$입니다. $[L, L] = L$과 $\varphi([x, y]) = [\varphi(x), \varphi(y)] = 0$으로도 알 수 있습니다.
:::

:::check[$\mathfrak{sl}_2(\mathbb{C})$에 $2$차원 부분 리 대수가 있는가? 있다면 (5)와 어긋나는가?]
있습니다. $\operatorname{span}_{\mathbb{C}}(H, X)$는 $[H, X] = 2X$이므로 부분 리 대수입니다([[representation-of-a-lie-algebra|리 대수의 표현]]의 (6)). 그러나 $[Y, X] = -H$, $[Y, H] = 2Y$에서 둘째 값이 이 부분공간에 속하지 않으므로 아이디얼이 아닙니다. 단순이라는 것은 아이디얼에 관한 조건이지 부분 리 대수에 관한 조건이 아닙니다.
:::
