---
title: 순열 표현의 지표
title_en: Character of a Permutation Representation
aliases: [순열 지표, 정칙 지표, 정칙 표현의 지표, 고정점의 개수와 지표, permutation character, regular character, character of the regular representation]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 함수 공간 F^X 위의 선형사상의 대각합은 각 점 x 에서 T e_x 의 x 에서의 값을 더한 것이다. 그래서 유한집합 위의 작용의 순열 표현의 지표는 g 의 고정점의 개수이고, 켤레인 원소는 고정점의 개수가 같으며, 고정점의 개수의 합은 |G| 와 불변 함수의 차원의 곱이다(추이적이면 |G|). 정칙 표현의 지표는 항등원에서 |G|, 다른 곳에서 0 이고, 어떤 함수와의 내적도 항등원에서의 값이다.
requires: [group, group-action, stabilizer-and-fixed-points, orbit-of-an-action, finite-set, number-of-elements-is-unique, complex-field, complex-conjugate, complex-finite-sum, complex-inner-product-space, field, finite-sums-in-a-ring, matrix-over-a-ring, basis-over-a-field, dimension-over-a-field, function-space-on-a-finite-set, matrix-in-bases-over-a-field, matrices-and-linear-maps-over-a-field, subrepresentation, trace-over-a-field, trace-of-linear-map-over-a-field, sum-over-a-finite-set-in-an-abelian-group, representation-of-a-group, permutation-representation, permutation-representation-splits, character-of-a-representation, class-function, dimension-of-fixed-vectors]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "12장, Exercise 12.14 (p.61); 2장 Representation of a Group, Example 2.8, Example 2.10 (p.12–13); 11장 Main Theorem of Character Theory, Exercise 11.1, Theorem 11.2 의 증명 (p.49), Exercise 11.21 의 힌트 (p.52), Exercise 11.23 의 힌트, Exercise 11.29 와 힌트 (p.53–54)"
    checked: original
    note: "출처 Exercise 12.14(p.61)는 유한집합 X 위의 작용의 표현 λ_X 에 대하여 (1) 고정된 함수는 정확히 궤도 위에서 상수인 함수이고 그래서 k[X]^G 의 차원은 궤도의 개수이며, (2) 지표 χ_{λ_X}(g) 는 g 의 고정점의 개수이고, (3) 상수 함수와 합이 0 인 함수로 나뉜다는 것을 보이게 한다. (2)가 이 항목의 (2)이다. (4)는 이 항목의 (2)를 불변 벡터의 차원 공식에 넣은 것이고, 추이적인 경우에는 출처 (1)의 '궤도 위에서 상수인 함수' 가 상수 함수뿐이어서 차원이 1 이 된다. Exercise 11.21 의 힌트(p.52)는 순열 행렬의 대각합이 고정점의 개수라고 적는다. (1)은 이것을 아무 선형사상 T : F^X → F^X 로 넓힌 식이다. Exercise 11.1(p.49)은 정칙 표현의 지표가 1 에서 |G|, 다른 곳에서 0 이라고 진술하고, Theorem 11.2 의 증명(p.49)은 ⟨l, χ_i⟩ = (1/|G|) l(1) χ_i(1) = n_i 로 계산한다. (5)의 (i)과 (iii)이 이것이다. Exercise 11.29(p.53)의 힌트(p.54)도 e 밖에서 0 인 지표 χ 에서 ⟨χ, 1⟩ = χ(e)/|G| 라고 같은 계산을 한다. Exercise 11.23 의 힌트(p.53)는 G 가 켤레로 자기 자신에 작용할 때의 지표가 τ(g) = |Z_G(g)| 라고 적는다. 이것은 (2)를 그 작용에 쓴 것이다. 2장 Example 2.10(p.12–13)은 정칙 표현을 G 가 자기 자신에 왼쪽 곱으로 작용해 얻은 표현이라 적는다. 확인 질문 '$G$가 자기 자신에 왼쪽 곱으로 작용할 때 (4)는 무엇을 말하는가?'의 작용이 이것이다. 예시 'S₃가 세 점에 작용할 때의 고정점'의 순열 표현은 Example 2.8(p.12)의 S_n 순열 표현에서 n = 3 인 것이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.8절 Character tables, examples, A₅ 의 C⁴ (p.42)"
    checked: original
    note: "출처 3.8절의 A₅ 의 예(p.42)는 {1, 2, 3, 4, 5} 위의 5차원 순열 표현의 지표가 g 에서 g 가 고정하는 수의 개수라고 적고, C⁴ 의 지표를 이것에서 자명한 표현의 지표를 뺀 것으로 구한다. (2)가 앞 문장이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. S₃ 지표의 내적 재계산, 경계 경우(X = ∅, 부호 표현) 확인."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이다. 작용과 그 값 $g \cdot x$는 [[group-action|군의 작용]], 고정점의 집합 $X^g$는 [[stabilizer-and-fixed-points|안정자와 고정점]], 추이적 작용은 [[orbit-of-an-action|궤도]]의 것이다. 함수 공간 $F^X$와 한 점의 함수 $e_x$는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]], 대각합 $\operatorname{tr}$은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]], $L(F^X, F^X)$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 합 $\sum_{x \in X}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. 순열 표현 $(\mathbb{C}^X, \rho_X)$와 정칙 표현 $(\mathbb{C}^G, \rho_{\mathrm{reg}})$은 [[permutation-representation|순열 표현과 정칙 표현]], 불변 벡터의 공간 $(\mathbb{C}^X)^G$는 [[subrepresentation|부분표현]], 지표는 [[character-of-a-representation|표현의 지표]], 내적 $\langle \cdot, \cdot \rangle_G$는 [[class-function|류함수와 그 내적]]의 것이다. 순열 표현과 정칙 표현의 지표를 각각 $\chi_{\rho_X}$, $\chi_{\rho_{\mathrm{reg}}}$로 쓴다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

다음이 성립한다. (2)–(4)에서 $X$는 [[finite-set|유한집합]]이고 $G$가 $X$에 작용한다.

1. (대각합을 값으로 계산하기) $F$가 [[field|체]]이고 $X$가 유한집합이며 $T \in L(F^X, F^X)$이면
   $$
   \operatorname{tr} T = \sum_{x \in X} (Te_x)(x)
   $$
   이다. 오른쪽은 $x$에서의 값이 함수 $Te_x \in F^X$의 $x$에서의 값인 함수 $X \to F$의 합이다. $X = \emptyset$이면 두 쪽 모두 $0$이다.
2. (고정점의 개수) 모든 $g \in G$에서 $\chi_{\rho_X}(g) = \sum_{x \in X} (\rho_X(g)e_x)(x) = \iota(|X^g|)$이다. 특히 $\chi_{\rho_X}(e) = \iota(|X|)$이다.
3. (켤레인 원소) 모든 $g, h \in G$에서 $|X^{hgh^{-1}}| = |X^g|$이다.
4. (고정점의 개수의 합) $\sum_{g \in G} |X^g| = |G| \cdot \dim_{\mathbb{C}} (\mathbb{C}^X)^G$이다. 왼쪽은 정수의 합이다. 특히 $X \ne \emptyset$이고 작용이 추이적이면 $\sum_{g \in G} |X^g| = |G|$이다.
5. (정칙 표현)
   - (i) $\chi_{\rho_{\mathrm{reg}}}(e) = \iota(|G|)$이고, $g \ne e$이면 $\chi_{\rho_{\mathrm{reg}}}(g) = 0$이다.
   - (ii) 모든 $f \in \mathbb{C}^G$에서 $\langle f, \chi_{\rho_{\mathrm{reg}}} \rangle_G = f(e)$이고 $\langle \chi_{\rho_{\mathrm{reg}}}, f \rangle_G = \overline{f(e)}$이다.
   - (iii) $(V, \rho)$가 $G$의 표현이면 $\langle \chi_V, \chi_{\rho_{\mathrm{reg}}} \rangle_G = \langle \chi_{\rho_{\mathrm{reg}}}, \chi_V \rangle_G = \iota(\dim_{\mathbb{C}} V)$이다.
:::

:::english
Let $G$ be a finite group with identity $e$. Actions and their values $g \cdot x$, the fixed-point set $X^g$, and transitive actions are those of the corresponding entries. The function space $F^X$ with the point functions $e_x$, the trace $\operatorname{tr}$, $L(F^X, F^X)$, and the sum $\sum_{x \in X}$ are those of the corresponding entries. The permutation representation $(\mathbb{C}^X, \rho_X)$, the regular representation $(\mathbb{C}^G, \rho_{\mathrm{reg}})$, the space of invariant vectors $(\mathbb{C}^X)^G$, characters, and the inner product $\langle \cdot, \cdot \rangle_G$ are those of the corresponding entries. The characters of the permutation and regular representations are written $\chi_{\rho_X}$ and $\chi_{\rho_{\mathrm{reg}}}$. Real numbers written in complex positions follow convention (3) of the entry on the field of complex numbers.

The following hold. In (2)–(4), $X$ is a finite set on which $G$ acts.

1. (Computing the trace from values) If $F$ is a field, $X$ is a finite set, and $T \in L(F^X, F^X)$, then
   $$
   \operatorname{tr} T = \sum_{x \in X} (Te_x)(x).
   $$
   The right side is the sum of the function $X \to F$ whose value at $x$ is the value at $x$ of the function $Te_x \in F^X$. If $X = \emptyset$, both sides are $0$.
2. (Number of fixed points) For all $g \in G$, $\chi_{\rho_X}(g) = \sum_{x \in X} (\rho_X(g)e_x)(x) = \iota(|X^g|)$. In particular $\chi_{\rho_X}(e) = \iota(|X|)$.
3. (Conjugate elements) $|X^{hgh^{-1}}| = |X^g|$ for all $g, h \in G$.
4. (Sum of the numbers of fixed points) $\sum_{g \in G} |X^g| = |G| \cdot \dim_{\mathbb{C}} (\mathbb{C}^X)^G$, where the left side is a sum of integers. In particular, if $X \ne \emptyset$ and the action is transitive, then $\sum_{g \in G} |X^g| = |G|$.
5. (Regular representation)
   - (i) $\chi_{\rho_{\mathrm{reg}}}(e) = \iota(|G|)$, and $\chi_{\rho_{\mathrm{reg}}}(g) = 0$ if $g \ne e$.
   - (ii) For all $f \in \mathbb{C}^G$, $\langle f, \chi_{\rho_{\mathrm{reg}}} \rangle_G = f(e)$ and $\langle \chi_{\rho_{\mathrm{reg}}}, f \rangle_G = \overline{f(e)}$.
   - (iii) If $(V, \rho)$ is a representation of $G$, then $\langle \chi_V, \chi_{\rho_{\mathrm{reg}}} \rangle_G = \langle \chi_{\rho_{\mathrm{reg}}}, \chi_V \rangle_G = \iota(\dim_{\mathbb{C}} V)$.
:::

## 직관

$F^X$의 기저 $e_x$에서 $T$의 행렬을 쓰면, $x$번째 열은 $Te_x$의 좌표이고 그 좌표는 함숫값 그대로입니다. 그래서 대각성분은 $Te_x$의 $x$에서의 값이고, 대각합은 그것을 모두 더한 것입니다((1)). 순열 표현에서는 $\rho_X(g)e_x = e_{g \cdot x}$이므로 이 값은 $g \cdot x = x$일 때만 $1$이고, 지표는 고정점의 개수를 셉니다((2)).

지표의 성질이 고정점의 개수에 대한 사실이 됩니다. 지표가 켤레 아래에서 변하지 않으므로 켤레인 원소는 고정점의 개수가 같고((3)), 지표의 평균이 불변 벡터의 차원이므로 고정점의 개수의 평균은 불변 함수의 차원입니다((4)). $X$가 공집합이 아니고 작용이 추이적이면 불변 함수는 상수 함수뿐이므로, 원소 하나가 평균적으로 고정하는 점은 정확히 하나입니다.

정칙 표현에서는 $gx = x$인 $x$가 $g = e$일 때만 있으므로 지표가 항등원에만 몰려 있고, 그래서 어떤 함수와의 내적도 항등원에서의 값만 남깁니다((5)).

## 증명

:::idea
(1)은 나열 $h$로 기저 $e_{h(1)}, \dots, e_{h(n)}$을 잡고 행렬의 대각성분을 함숫값으로 읽는 것입니다. (2)는 (1)을 $\rho_X(g)$에, (3)과 (4)는 지표의 켤레 불변성과 [[dimension-of-fixed-vectors|불변 벡터의 차원]]을 (2)에 쓴 것이고, (5)는 합에서 항 하나만 남는 계산입니다.
:::

:::proof
아래에서 그냥 "합의 ($k$)"는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 ($k$)를 가리킨다.

**1의 증명.** $X = \emptyset$이면 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (4)에 의해 $\dim_F F^X = 0$이므로 대각합의 정의에 의해 $\operatorname{tr} T = 0$이고, 합의 (1)의 (ii)에 의해 오른쪽도 $0$이다.

$X \ne \emptyset$이고 $n = |X|$라 하자. $X$는 유한집합이므로 나열 $h : \{1, \dots, n\} \to X$가 있다. 유한집합 위의 함수 공간의 (4)에 의해 $\mathcal{B} = e_{h(1)}, \dots, e_{h(n)}$은 $F^X$의 기저이고, $f \in F^X$의 $\mathcal{B}$에 관한 좌표는 $f(h(1)), \dots, f(h(n))$이다. $H = [T]_{\mathcal{B}}$라 하면 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (2)에 의해 $H$의 $k$번째 열은 $Te_{h(k)}$의 $\mathcal{B}$에 관한 좌표이므로, 그 $k$번째 성분인 대각성분은 $h_{k,k} = (Te_{h(k)})(h(k))$이다. 대각합의 정의([[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]])와 [[trace-over-a-field|체 위의 대각합]]의 정의에 의해
$$
\operatorname{tr} T = \operatorname{tr} H = \sum_{k=1}^{n} (Te_{h(k)})(h(k))
$$
이고, 이것은 합의 정의에서 $x$에서의 값이 $(Te_x)(x)$인 함수의 나열 $h$에 대한 합이므로 $\sum_{x \in X} (Te_x)(x)$이다.

**2의 증명.** $g \in G$를 고정한다. 지표의 정의와 (1)을 $F = \mathbb{C}$, $T = \rho_X(g)$에 쓰면 $\chi_{\rho_X}(g) = \sum_{x \in X} (\rho_X(g)e_x)(x)$이다. [[permutation-representation|순열 표현과 정칙 표현]]의 정의에 의해 $\rho_X(g)e_x = e_{g \cdot x}$이므로 $(\rho_X(g)e_x)(x) = e_{g \cdot x}(x)$이고, 이것은 $g \cdot x = x$, 곧 $x \in X^g$이면 $1$, 아니면 $0$이다([[stabilizer-and-fixed-points|안정자와 고정점]]의 정의). 합의 (7)의 (iii)과 (4)의 (iii)에 의해 합은 $\sum_{x \in X^g} 1 = |X^g| \cdot 1$이고, [[complex-finite-sum|복소수의 유한 합]]의 (10)에 의해 $|X^g| \cdot 1 = \iota(|X^g|)$이다. 이것은 순열 표현과 정칙 표현의 (2)와 같다. 특히 $e \cdot x = x$이므로 $X^e = X$이고 $\chi_{\rho_X}(e) = \iota(|X|)$이다.

**3의 증명.** [[character-of-a-representation|표현의 지표]]의 (2)와 (2)에 의해 $\iota(|X^{hgh^{-1}}|) = \chi_{\rho_X}(hgh^{-1}) = \chi_{\rho_X}(g) = \iota(|X^g|)$이고, [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 단사이므로 $|X^{hgh^{-1}}| = |X^g|$이다.

**4의 증명.** $d = \dim_{\mathbb{C}} (\mathbb{C}^X)^G$라 하자. 불변 벡터의 차원의 (2)를 $(\mathbb{C}^X, \rho_X)$에 쓰고 (2)를 넣으면 $\sum_{g \in G} \iota(|X^g|) = \iota(|G| \cdot d)$이다. 복소수체의 (2)에 의해 $\iota$는 덧셈군 $(\mathbb{R}, +)$에서 $(\mathbb{C}, +)$로의 준동형이므로 합의 (5)의 (i)에 의해 왼쪽은 $\iota\bigl(\sum_{g \in G} |X^g|\bigr)$이고, $\iota$가 단사이므로 $\sum_{g \in G} |X^g| = |G| \cdot d$이다. $X \ne \emptyset$이고 작용이 추이적이면 [[permutation-representation-splits|순열 표현의 분해]]의 (4)에 의해 $(\mathbb{C}^X)^G = \operatorname{span}_{\mathbb{C}}(u_X)$이고, 그 (1)에 의해 이 공간의 차원은 $1$이므로 $d = 1$이다.

**5의 증명.** (i) 순열 표현과 정칙 표현의 (5)의 (ii)와 지표의 정의이다.

(ii) $g \ne e$이면 (i)에 의해 $\overline{\chi_{\rho_{\mathrm{reg}}}(g)} = \overline{0} = 0$이고, [[complex-conjugate|켤레복소수]]의 (4)에 의해 $\overline{\chi_{\rho_{\mathrm{reg}}}(e)} = \overline{\iota(|G|)} = \iota(|G|)$이다. 따라서 내적의 정의의 합에서 $g = e$인 항만 남고(합의 (4)의 (iv))
$$
\begin{aligned}
\langle f, \chi_{\rho_{\mathrm{reg}}} \rangle_G &= \iota(|G|)^{-1} f(e)\,\iota(|G|) \\
&= f(e)
\end{aligned}
$$
이다. [[class-function|류함수와 그 내적]]의 (4)에 의해 $\langle \cdot, \cdot \rangle_G$는 복소 내적이므로 [[complex-inner-product-space|복소 내적과 복소 내적공간]]의 조건 (i)에 의해 $\langle \chi_{\rho_{\mathrm{reg}}}, f \rangle_G = \overline{\langle f, \chi_{\rho_{\mathrm{reg}}} \rangle_G} = \overline{f(e)}$이다.

(iii) (ii)를 $f = \chi_V$에 쓰고 표현의 지표의 (1)에 의해 $\chi_V(e) = \iota(\dim_{\mathbb{C}} V)$이다. 켤레복소수의 (4)에 의해 $\overline{\iota(\dim_{\mathbb{C}} V)} = \iota(\dim_{\mathbb{C}} V)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[S₃가 세 점에 작용할 때의 고정점]
$S_3$이 $X = \{1, 2, 3\}$에 작용하면 항등치환은 세 점, 호환 하나는 한 점, $3$-순환치환은 아무 점도 고정하지 않습니다. (2)에 의해 순열 표현의 지표는 켤레류마다 $3$, $1$, $0$이고, 같은 켤레류의 원소는 (3)이 말하는 대로 고정점의 개수가 같습니다. 이 작용은 추이적이고, (4)가 말하는 대로
$$
\begin{aligned}
\sum_{g \in S_3} |X^g| &= 3 + 3 \cdot 1 + 2 \cdot 0 \\
&= 6 = |S_3|
\end{aligned}
$$
입니다.
:::

:::example[ℤ₂의 정칙 표현]
$G = \mathbb{Z}_2$의 정칙 표현에서 $\rho_{\mathrm{reg}}([1])$은 $e_{[0]}$과 $e_{[1]}$을 맞바꾸므로 (1)의 합은 $e_{[1]}([0]) + e_{[0]}([1]) = 0 + 0 = 0$이고, (5)의 (i)과 맞습니다. 부호를 주는 $1$차원 표현의 지표 $\chi$(값 $1$, $-1$)에 대하여 (5)의 (iii)은 $\langle \chi, \chi_{\rho_{\mathrm{reg}}} \rangle_G = \frac{1}{2}(1 \cdot 2 + (-1) \cdot 0) = 1 = \dim_{\mathbb{C}} \mathbb{C}^1$을 줍니다.
:::

:::counterexample[추이적이 아니면 고정점의 평균이 1이 아닐 수 있다]
(4)의 둘째 문장에서 추이적이라는 가정은 빼면 안 됩니다. 아무 유한군 $G$가 원소 두 개인 집합 $X = \{a, b\}$에 모든 $g \cdot x = x$로 작용하면, 모든 $g$에서 $X^g = X$이므로 $\sum_{g \in G} |X^g| = 2|G| \ne |G|$입니다. 궤도가 $\{a\}$, $\{b\}$ 둘이고, 불변 함수는 $\mathbb{C}^X$ 전체여서 그 차원이 $2$입니다.
:::

## 확인 질문

:::check[(1)을 $T = i_{F^X}$에 쓰면 무엇이 되는가?]
$i_{F^X} e_x = e_x$이고 $e_x(x) = 1$이므로 합은 $|X| \cdot 1$입니다. 이것은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (3)의 (iii)의 $\operatorname{tr} i_V = (\dim V) \cdot 1$과 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (4)의 $\dim_F F^X = |X|$와 맞습니다.
:::

:::check[$G$가 자기 자신에 왼쪽 곱으로 작용할 때 (4)는 무엇을 말하는가?]
이 작용은 추이적입니다($y = (yx^{-1})x$). $|X^e| = |G|$이고 $g \ne e$이면 $gx = x$에서 $g = e$이므로 $X^g = \emptyset$입니다. 그래서 $\sum_{g} |X^g| = |G|$이고 (4)와 맞습니다. 이것은 정칙 표현의 지표 (5)의 (i)을 고정점으로 읽은 것입니다.
:::
