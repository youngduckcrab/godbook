---
title: 곱집합·함수 집합·멱집합의 크기
title_en: Cardinality of Products, Function Sets and Power Sets
aliases: [곱집합의 크기, 함수 집합의 크기, 멱집합의 크기 비교, cardinality of function sets, exponential law for sets]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: intro
summary: 크기가 크지 않거나 같은 집합으로 바꾸어도 곱집합, 함수 전체의 집합, 멱집합, 서로소인 합집합의 크기 비교가 유지된다는 것과, 곱집합으로 가는 함수와 함수로 가는 함수, 서로소인 합집합 위의 함수와 함수의 순서쌍이 전단사로 대응한다는 것을 증명한다. 정의역을 키우는 비교에는 공역이 공집합이 아니라는 조건이 필요하다.
requires: [set, subset, n-and-z-have-equal-cardinality, set-operations, power-set, cartesian-product, function, injective-surjective-bijective, function-composition, image-and-preimage, inverse-function, bijective-iff-inverse-is-a-function, adding-or-removing-an-element, equal-cardinality, equal-cardinality-is-an-equivalence, comparing-cardinalities, number-of-functions, properties-of-cardinality-comparison]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Defining the Basic Operations, Proposition cardplustimescommute 와 증명, Proposition cardopsmonotone, Lemma lem:SizePowerset2Exp 와 증명, content/set-theory/card-arithmetic/opps.tex:47–58, 64–93, 113–131; Some Simplification with Cardinal Exponentiation, Proposition simplecardexpo 와 증명, content/set-theory/card-arithmetic/expotough.tex:15–43"
    checked: original
    note: "출처는 기수를 서수로 정하고 기수의 덧셈·곱셈·거듭제곱을 |a ⊔ b|, |a × b|, |ᵇa| 로 정의한 뒤(opps.tex:12–25) 이 연산들의 성질을 증명한다. Proposition cardplustimescommute 의 교환법칙 증명은 a × b 와 b × a 의 크기가 같다는 것을 관찰하는 것이고(54–57행) 결합법칙은 연습문제로 남긴다(60–62행). 이 항목의 (2)는 이 두 크기 같음을 기수 없이 곱집합 사이의 전단사로 진술한 것이다. Proposition cardopsmonotone (1)은 b ≤ c 이면 a × b ≤ a × c 라는 것을 기수가 서수라는 것과 포함으로 증명한다(78–84행). 이 항목의 (1)은 같은 비교를 단사 두 개의 곱으로 증명한다. Lemma lem:SizePowerset2Exp 는 B ⊆ A 에 특성함수 χ_B 를 대응시키는 함수가 𝒫(A) 에서 함수 A → 2 의 집합으로의 전단사라는 것으로 |𝒫(A)| = 2^{|A|} 를 보인다. 이 항목의 (7)(i)은 같은 전단사를 number-of-functions 의 (5)(i)에서 인용한다. Proposition simplecardexpo 는 a^{b+c} = a^b × a^c 와 (a^b)^c = a^{b×c} 이고, 증명은 서로소인 합 위의 함수를 두 함수로 나누는 것(25–33행)과 f*(β, γ) = (f(γ))(β) 로 두 변수 함수로 바꾸는 것(35–42행)이다. 이 항목의 (6)과 (5)가 이 두 전단사를 기수 없이 진술한 것이고, (5)는 출처와 변수의 순서를 바꾸어 C^{A×B} 에서 (C^B)^A 로 간다."
  - ref: hammack-book-of-proof
    loc: "14.1절 Exercises 12, 13, p.274; 14.4절 Exercises 3, 4, 6, p.290"
    checked: original
    note: "14.1절 연습문제 13 은 𝒫(ℕ) 과 𝒫(ℤ) 의 크기가 같음을 보이라고 하고, 14.4절 연습문제 6 은 |𝒫(ℕ × ℕ)| = |𝒫(ℕ)| 를 보이라고 한다. 둘 다 이 항목의 (7)(iii)을 그 집합들에 쓴 경우이다. 14.1절 연습문제 13 은 ℕ 과 ℤ 의 크기가 같음을 보이는 연습문제 12 를 쓰라고 제안하고, 예시 '정수의 순서쌍과 자연수의 순서쌍'이 같은 길로 |𝒫(ℕ)| = |𝒫(ℤ)| 를 얻는다. 14.4절 연습문제 3 은 ℕ 에서 {0, 1} 로의 함수 전체의 집합 F 에 대해 |ℝ| = |F| 를, 연습문제 4 는 ℝ 에서 {0, 1} 로의 함수 전체의 집합에 대해 그 크기가 |ℝ| 보다 크다는 것을 보이라고 한다. 이 항목의 (7)(i)이 함수 집합과 멱집합을 잇는 같은 대응이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
아래에서 $A$, $B$, $C$, $A'$, $B'$는 [[set|집합]]이다. 곱집합과 순서쌍은 [[cartesian-product|곱집합]]의 것이고, $B^A$는 [[number-of-functions|함수의 개수]]의 진술에서 정의한 $A$에서 $B$로의 함수 전체의 집합이며, $c_S$는 그 (5)의 함수이다. 합성 $g \circ u$는 [[function-composition|합성]], 상 $f(S)$와 역상 $f^{-1}(T)$는 [[image-and-preimage|상과 역상]], 제한 $u|_X$는 [[adding-or-removing-an-element|함수의 제한]]의 것이다. 크기의 표기는 [[comparing-cardinalities|크기의 비교]]와 [[equal-cardinality|크기가 같다는 정의]]의 것이다. 다음이 성립한다.

1. (곱집합) $f : A \to A'$와 $g : B \to B'$가 함수일 때, $(a, b) \in A \times B$에 $(f(a), g(b))$를 대응시키는 함수 $f \times g : A \times B \to A' \times B'$는 $f$와 $g$가 단사이면 단사이고, 전단사이면 전단사이다. 따라서 $|A| \le |A'|$이고 $|B| \le |B'|$이면 $|A \times B| \le |A' \times B'|$이고, $|A| = |A'|$이고 $|B| = |B'|$이면 $|A \times B| = |A' \times B'|$이다.
2. (자리 바꾸기와 묶음 바꾸기) $(a, b)$에 $(b, a)$를 대응시키는 함수 $A \times B \to B \times A$와, $((a, b), c)$에 $(a, (b, c))$를 대응시키는 함수 $(A \times B) \times C \to A \times (B \times C)$는 전단사이다. 따라서 $|A \times B| = |B \times A|$이고 $|(A \times B) \times C| = |A \times (B \times C)|$이다.
3. (공역 바꾸기) $g : B \to B'$가 함수일 때, $u \in B^A$에 $g \circ u$를 대응시키는 함수 $B^A \to B'^A$는 $g$가 단사이면 단사이고, 전단사이면 전단사이다. 따라서 $|B| \le |B'|$이면 $|B^A| \le |B'^A|$이고, $|B| = |B'|$이면 $|B^A| = |B'^A|$이다.
4. (정의역 바꾸기)
   - (i) $f : A' \to A$가 전단사이면 $u \in B^A$에 $u \circ f$를 대응시키는 함수 $B^A \to B^{A'}$는 전단사이다. 따라서 $|A| = |A'|$이면 $|B^A| = |B^{A'}|$이다.
   - (ii) $f : A \to A'$가 단사이고 $b_0 \in B$라 하자. $u \in B^A$에 대하여 $y \in f(A)$에서 값이 $u(x)$($x$는 $f(x) = y$인 하나뿐인 $A$의 원소)이고 $y \in A' - f(A)$에서 값이 $b_0$인 함수를 $E(u) : A' \to B$라 하면 $E(u) \circ f = u$이고, $u$에 $E(u)$를 대응시키는 함수 $B^A \to B^{A'}$는 단사이다. 따라서 $|A| \le |A'|$이고 $B \ne \emptyset$이면 $|B^A| \le |B^{A'}|$이다.
5. (곱집합으로 가는 함수) $u \in C^{A \times B}$와 $a \in A$에 대하여 $b \in B$에서 값이 $u(a, b)$인 함수를 $u_a : B \to C$라 하고, $a \in A$에서 값이 $u_a$인 함수를 $\Lambda(u) : A \to C^B$라 하자. 곧 모든 $a \in A$, $b \in B$에서 $\Lambda(u)(a)(b) = u(a, b)$이다. 그러면 $u$에 $\Lambda(u)$를 대응시키는 함수 $\Lambda : C^{A \times B} \to (C^B)^A$는 전단사이고, $w \in (C^B)^A$에 대하여 $(a, b)$에서 값이 $w(a)(b)$인 함수 $A \times B \to C$가 $\Lambda^{-1}(w)$이다. 따라서 $|C^{A \times B}| = |(C^B)^A|$이다.
6. (서로소인 합집합 위의 함수) $A \cap B = \emptyset$이면 $u \in C^{A \cup B}$에 $(u|_A, u|_B)$를 대응시키는 함수 $C^{A \cup B} \to C^A \times C^B$는 전단사이고, $(p, q) \in C^A \times C^B$에 대하여 $p \cup q$가 그 역함수의 값이다. 따라서 $|C^{A \cup B}| = |C^A \times C^B|$이다.
7. (멱집합)
   - (i) $|\mathscr{P}(A)| = |\{0, 1\}^A|$이다. 실제로 $S$에 $c_S$를 대응시키는 함수가 전단사이다([[number-of-functions|함수의 개수]]의 (5)(i)).
   - (ii) $f : A \to B$가 단사이면 $S \in \mathscr{P}(A)$에 상 $f(S)$를 대응시키는 함수 $\mathscr{P}(A) \to \mathscr{P}(B)$는 단사이다. 따라서 $|A| \le |B|$이면 $|\mathscr{P}(A)| \le |\mathscr{P}(B)|$이다.
   - (iii) $f : A \to B$가 전단사이면 (ii)의 함수는 전단사이고, $T \in \mathscr{P}(B)$에서 역함수의 값은 역상 $f^{-1}(T)$이다. 따라서 $|A| = |B|$이면 $|\mathscr{P}(A)| = |\mathscr{P}(B)|$이다.
   - (iv) $A \cap B = \emptyset$이면 $S \in \mathscr{P}(A \cup B)$에 $(S \cap A, S \cap B)$를 대응시키는 함수 $\mathscr{P}(A \cup B) \to \mathscr{P}(A) \times \mathscr{P}(B)$는 전단사이고, $(P, Q)$에서 역함수의 값은 $P \cup Q$이다. 따라서 $|\mathscr{P}(A \cup B)| = |\mathscr{P}(A) \times \mathscr{P}(B)|$이다.
8. (서로소인 합집합) $A \cap B = \emptyset$이고 $A' \cap B' = \emptyset$이며 $f : A \to A'$와 $g : B \to B'$가 함수라 하자. 그러면 $f \cup g$는 $A \cup B$에서 $A' \cup B'$로의 함수이고, $f$와 $g$가 단사이면 단사이고, 전단사이면 전단사이다. 따라서 $|A| \le |A'|$이고 $|B| \le |B'|$이면 $|A \cup B| \le |A' \cup B'|$이고, 등호끼리도 같다.
:::

:::english
Let $A, B, C, A', B'$ be sets, and let $B^A$ denote the set of all functions $A \to B$.

1. If $f : A \to A'$ and $g : B \to B'$ are injective (bijective), so is the map $f \times g$ sending $(a, b)$ to $(f(a), g(b))$. Hence $|A| \le |A'|$ and $|B| \le |B'|$ imply $|A \times B| \le |A' \times B'|$, and likewise with equalities.
2. The maps sending $(a, b)$ to $(b, a)$ and $((a, b), c)$ to $(a, (b, c))$ are bijections, so $|A \times B| = |B \times A|$ and $|(A \times B) \times C| = |A \times (B \times C)|$.
3. If $g : B \to B'$ is injective (bijective), so is the map sending $u \in B^A$ to $g \circ u \in B'^A$.
4. (i) If $f : A' \to A$ is bijective, so is the map sending $u \in B^A$ to $u \circ f \in B^{A'}$. (ii) If $f : A \to A'$ is injective and $b_0 \in B$, extending each $u$ by the value $b_0$ outside $f(A)$ gives an injection $E : B^A \to B^{A'}$ with $E(u) \circ f = u$. Hence $|A| \le |A'|$ and $B \ne \emptyset$ imply $|B^A| \le |B^{A'}|$.
5. The map $\Lambda : C^{A \times B} \to (C^B)^A$ with $\Lambda(u)(a)(b) = u(a, b)$ is a bijection.
6. If $A \cap B = \emptyset$, then the map sending $u$ to $(u|_A, u|_B)$ is a bijection $C^{A \cup B} \to C^A \times C^B$, whose inverse sends $(p, q)$ to $p \cup q$.
7. (i) $|\mathscr{P}(A)| = |\{0, 1\}^A|$. (ii) If $f : A \to B$ is injective, so is the map sending $S$ to $f(S)$ from $\mathscr{P}(A)$ to $\mathscr{P}(B)$. (iii) If $f$ is bijective, this map is a bijection whose inverse sends $T$ to $f^{-1}(T)$. (iv) If $A \cap B = \emptyset$, then the map sending $S$ to $(S \cap A, S \cap B)$ is a bijection $\mathscr{P}(A \cup B) \to \mathscr{P}(A) \times \mathscr{P}(B)$.
8. If $A \cap B = \emptyset = A' \cap B'$ and $f : A \to A'$, $g : B \to B'$ are injective (bijective), then so is $f \cup g : A \cup B \to A' \cup B'$.
:::

## 직관

유한집합에서는 $|A \times B| = |A|\,|B|$, $|B^A| = |B|^{|A|}$이고 곱은 인수를 키워도 작아지지 않고, 거듭제곱도 밑을 키우면 작아지지 않으며 밑이 $0$이 아니면 지수를 키워도 작아지지 않습니다($0^0 = 1$이고 $0^1 = 0$입니다). 무한집합의 크기는 수가 아니므로 이 항목은 수를 쓰지 않고, 한 집합을 크기가 크지 않거나 같은 집합으로 바꾸었을 때 곱집합이나 함수 전체의 집합 사이에도 단사나 전단사가 생긴다는 것을 함수를 직접 만들어 보입니다. 만드는 방법은 거의 늘 같습니다. 주어진 단사를 성분마다 적용하거나(곱집합), 함수 뒤에 합성하거나(공역), 앞에 합성합니다(정의역).

정의역을 키우는 (4)(ii)만은 사정이 다릅니다. $A$의 함수를 더 큰 $A'$의 함수로 늘리려면 $f(A)$ 밖의 점에 줄 값이 하나 있어야 하고, 그래서 $B$가 공집합이 아니어야 합니다. $B$가 공집합이 아니면 원소 $b_0$ 하나를 이름 붙여 쓰는데, 이것은 "어떤 원소가 있다"는 문장에서 그 원소에 이름을 붙이는 것일 뿐이고 여러 집합에서 원소를 한꺼번에 고르는 선택함수를 쓰는 것이 아닙니다. 모든 $u$가 같은 $b_0$을 씁니다.

(5)는 두 변수의 함수를 "첫째 변수를 먼저 정하면 둘째 변수의 함수가 되는 것"으로 읽는 것이고, (6)은 서로 겹치지 않는 두 조각 위의 함수를 조각마다의 함수 둘로 나누는 것입니다. 유한집합에서 이 둘은 지수법칙 $|C|^{|A||B|} = (|C|^{|B|})^{|A|}$와 $|C|^{|A| + |B|} = |C|^{|A|}|C|^{|B|}$에 해당합니다.

## 증명

:::idea
모든 부분에서 함수를 진술에 적은 대로 만들고, 단사는 두 원소의 값이 같다고 놓아 원소가 같음을 보이며, 전사는 역함수의 값을 적어 보입니다. 크기에 관한 문장은 [[comparing-cardinalities|크기의 비교]]와 [[equal-cardinality|크기가 같다는 정의]]를 그대로 읽은 것입니다.
:::

:::hint
(4)(ii)에서 $E(u) \circ f = u$를 먼저 보이면, $E(u) = E(v)$일 때 양쪽에 $f$를 합성해 $u = v$를 얻습니다.
:::

:::hint
(6)과 (8)에서 $p \cup q$나 $f \cup g$가 함수인 것은, $A \cup B$의 원소가 $A$와 $B$ 가운데 정확히 하나에 들기 때문입니다.
:::

:::proof
아래에서 두 함수가 같다는 것은 [[function]]에 의해 정의역의 모든 원소에서 값이 같다는 것이다. 크기에 관한 결론은 각 부분에서 만든 함수가 단사(전단사)라는 것과 [[comparing-cardinalities|크기의 비교]], [[equal-cardinality|크기가 같다는 정의]]의 정의에서 바로 나온다. 다만 $|A| \le |A'|$에서 단사 $A \to A'$를, $|A| = |A'|$에서 전단사 $A' \to A$를 얻을 때는 [[equal-cardinality-is-an-equivalence|크기 같음의 성질]]의 (2)를 쓴다.

**(1)** $f \times g = \{((a, b), (f(a), g(b))) : (a, b) \in A \times B\}$는 $A \times B$의 각 원소에 $A' \times B'$의 원소 하나를 짝짓는 함수이다. $f$, $g$가 단사이고 $(f(a), g(b)) = (f(a_1), g(b_1))$이면 [[cartesian-product|순서쌍의 같음]]에 의해 $f(a) = f(a_1)$, $g(b) = g(b_1)$이므로 $a = a_1$, $b = b_1$이다. $f$, $g$가 전사이고 $(a', b') \in A' \times B'$이면 $f(a) = a'$, $g(b) = b'$인 $a$, $b$가 있어 $(f \times g)(a, b) = (a', b')$이다.

**(2)** 첫째 함수는 단사이다($(b, a) = (b_1, a_1)$이면 $a = a_1$, $b = b_1$). $(b, a) \in B \times A$는 $(a, b)$의 값이므로 전사이다. 둘째 함수도 같은 방법으로, 순서쌍의 같음을 두 번 써서 단사이고, $(a, (b, c))$가 $((a, b), c)$의 값이므로 전사이다.

**(3)** $u \in B^A$이면 $g \circ u$는 $A$에서 $B'$로의 함수이므로 $B'^A$의 원소이다. $g$가 단사이고 $g \circ u = g \circ v$이면 모든 $a \in A$에서 $g(u(a)) = g(v(a))$이므로 $u(a) = v(a)$이고 $u = v$이다. $g$가 전단사이면 [[bijective-iff-inverse-is-a-function|전단사일 조건]]에 의해 역관계 $g^{-1}$은 $B'$에서 $B$로의 함수이고, $y \in B'$에서의 값 $g^{-1}(y)$는 $g(b) = y$인 하나뿐인 $b \in B$이다. $w \in B'^A$에 대하여 $u = g^{-1} \circ w \in B^A$이면 모든 $a \in A$에서 $g(u(a)) = g(g^{-1}(w(a))) = w(a)$이므로 $g \circ u = w$이고, 따라서 전사이다.

**(4)** (i) $u \circ f$는 $A'$에서 $B$로의 함수이다. $u \circ f = v \circ f$라 하자. $a \in A$이면 $f$가 전사이므로 $f(a') = a$인 $a' \in A'$가 있고 $u(a) = u(f(a')) = v(f(a')) = v(a)$이므로 $u = v$이다. $w \in B^{A'}$라 하자. 전단사일 조건에 의해 역관계 $f^{-1}$은 $A$에서 $A'$로의 함수이고, $f^{-1}(f(a'))$는 $f(x) = f(a')$인 하나뿐인 $x \in A'$, 곧 $a'$이다. 따라서 $u = w \circ f^{-1} \in B^A$에 대하여 모든 $a' \in A'$에서 $u(f(a')) = w(a')$, 곧 $u \circ f = w$이므로 전사이다.

(ii) $f$가 단사이므로 [[properties-of-cardinality-comparison|크기 비교의 성질]]의 (5)에 의해 $y \in f(A)$마다 $f(x) = y$인 $x \in A$가 정확히 하나 있고, 그것이 $f^{-1}(y)$이다. 그래서
$$
\begin{aligned}
E(u) = {}&\{(f(x), u(x)) : x \in A\} \\
&\cup \{(y, b_0) : y \in A' - f(A)\}
\end{aligned}
$$
는 $A' \times B$의 부분집합이다. $y \in A'$가 $f(A)$에 들면 첫째 집합의 순서쌍 가운데 첫 성분이 $y$인 것은 $(y, u(f^{-1}(y)))$ 하나이고 둘째 집합에는 첫 성분이 $y$인 것이 없다. $y \notin f(A)$이면 첫 성분이 $y$인 순서쌍은 $(y, b_0)$ 하나이다. 따라서 $E(u) : A' \to B$는 함수이고, 진술에 적은 값을 갖는다. $x \in A$이면 $E(u)(f(x)) = u(x)$이므로 $E(u) \circ f = u$이다. $E(u) = E(v)$이면 $u = E(u) \circ f = E(v) \circ f = v$이므로 $E$는 단사이다. 마지막 문장: $|A| \le |A'|$이면 단사 $f : A \to A'$가 있고, $B \ne \emptyset$이면 $b_0 \in B$인 원소가 있으므로 $E$가 $B^A$에서 $B^{A'}$로의 단사이다.

**(5)** $u \in C^{A \times B}$와 $a \in A$에 대하여 $u_a = \{(b, u(a, b)) : b \in B\}$는 $B$에서 $C$로의 함수이므로 $C^B$의 원소이고, $\Lambda(u) = \{(a, u_a) : a \in A\}$는 $A$에서 $C^B$로의 함수이므로 $(C^B)^A$의 원소이다. $w \in (C^B)^A$에 대하여 $M(w) = \{((a, b), w(a)(b)) : (a, b) \in A \times B\}$는 $A \times B$에서 $C$로의 함수이다.

*단사.* $\Lambda(u) = \Lambda(v)$이면 모든 $(a, b)$에서 $u(a, b) = \Lambda(u)(a)(b) = \Lambda(v)(a)(b) = v(a, b)$이므로 $u = v$이다.

*전사.* $w \in (C^B)^A$와 $a \in A$에 대하여 $M(w)_a$는 $b$에서 값이 $M(w)(a, b) = w(a)(b)$인 함수이므로 $w(a)$와 같다. 따라서 $\Lambda(M(w)) = w$이다. 이것은 또 $\Lambda^{-1}(w) = M(w)$라는 것이다.

**(6)** $u \in C^{A \cup B}$이면 [[adding-or-removing-an-element|제한]]에 의해 $u|_A \in C^A$, $u|_B \in C^B$이다. $(u|_A, u|_B) = (v|_A, v|_B)$이면 $A \cup B$의 각 원소 $x$에서, $x \in A$이면 $u(x) = u|_A(x) = v|_A(x) = v(x)$이고 $x \in B$이면 같은 방법으로 $u(x) = v(x)$이므로 $u = v$이다. $(p, q) \in C^A \times C^B$라 하자. $x \in A \cup B$이면 $A \cap B = \emptyset$이므로 $x$는 $A$와 $B$ 가운데 정확히 하나에 들고, $p \cup q$에서 첫 성분이 $x$인 순서쌍은 $x \in A$이면 $(x, p(x))$ 하나, $x \in B$이면 $(x, q(x))$ 하나이다. 따라서 $p \cup q \in C^{A \cup B}$이고 $(p \cup q)|_A = p$, $(p \cup q)|_B = q$이므로 전사이다.

**(7)** (i)은 [[number-of-functions|함수의 개수]]의 (5)(i)이다.

(ii) $S \subseteq A$이면 $f(S) \subseteq B$이다. $f(S) = f(T)$라 하자. $x \in S$이면 $f(x) \in f(T)$이므로 $f(x) = f(t)$인 $t \in T$가 있고, $f$가 단사이므로 $x = t \in T$이다. 곧 $S \subseteq T$이고, $S$와 $T$를 바꾸어 $T \subseteq S$이므로 $S = T$이다.

(iii) $f$가 전단사이고 $T \in \mathscr{P}(B)$라 하자. $S = f^{-1}(T)$이면 $f(S) \subseteq T$이고, $y \in T$이면 $f(x) = y$인 $x \in A$가 있어 $x \in S$이므로 $y \in f(S)$이다. 곧 $f(f^{-1}(T)) = T$이므로 (ii)의 함수는 전사이고, (ii)에 의해 전단사이다. 그 역함수의 $T$에서의 값은 상이 $T$인 하나뿐인 $S$, 곧 $f^{-1}(T)$이다.

(iv) $S \subseteq A \cup B$이면 $S \cap A \in \mathscr{P}(A)$, $S \cap B \in \mathscr{P}(B)$이고 $S = (S \cap A) \cup (S \cap B)$이다. 따라서 $(S \cap A, S \cap B) = (T \cap A, T \cap B)$이면 $S = T$이다. $(P, Q) \in \mathscr{P}(A) \times \mathscr{P}(B)$이면 $A \cap B = \emptyset$이므로 $(P \cup Q) \cap A = P$이고 $(P \cup Q) \cap B = Q$이다. 실제로 $x \in (P \cup Q) \cap A$가 $Q$에 들면 $x \in A \cap B$가 되어 모순이므로 $x \in P$이고, 거꾸로 $P \subseteq A$이다($B$ 쪽도 같다). 따라서 전사이다.

**(8)** $f \cup g \subseteq (A \cup B) \times (A' \cup B')$이고, (6)과 같은 까닭으로 $A \cup B$의 각 원소 $x$에 첫 성분이 $x$인 순서쌍이 하나뿐이므로 $f \cup g$는 함수이다. $f$, $g$가 단사이고 $(f \cup g)(x) = (f \cup g)(y)$라 하자. $x, y \in A$이거나 $x, y \in B$이면 $f$나 $g$의 단사에서 $x = y$이다. $x \in A$, $y \in B$이면 $f(x) \in A'$, $g(y) \in B'$이고 $A' \cap B' = \emptyset$이므로 $f(x) \ne g(y)$이어서 이 경우는 일어나지 않는다($x \in B$, $y \in A$도 같다). $f$, $g$가 전사이면 $A' \cup B'$의 원소는 $f$나 $g$의 값이므로 $f \cup g$의 값이다.
:::

## 예시와 반례

:::example[원소 둘인 집합 위의 두 변수 함수]
$A = B = \{1, 2\}$, $C = \{0, 1\}$이라 합시다. $A \times B$는 원소가 $4$개이므로 [[number-of-functions|함수의 개수]]의 (3)에 의해 $C^{A \times B}$는 원소가 $2^4 = 16$개이고, $C^B$는 원소가 $4$개이므로 $(C^B)^A$도 원소가 $4^2 = 16$개입니다. (5)의 $\Lambda$는 예컨대 $u(1, 1) = 1$, $u(1, 2) = 0$, $u(2, 1) = 0$, $u(2, 2) = 0$인 $u$를, $1$에서는 "$1$에서 $1$, $2$에서 $0$"인 함수, $2$에서는 값이 늘 $0$인 함수를 값으로 갖는 함수로 보냅니다. 표의 행마다 하나의 함수를 읽어 내는 것입니다.
:::

:::example[정수의 순서쌍과 자연수의 순서쌍]
[[n-and-z-have-equal-cardinality|ℕ 과 ℤ 의 크기]]에 의해 $|\mathbb{N}| = |\mathbb{Z}|$이므로 (1)에서 $|\mathbb{N} \times \mathbb{N}| = |\mathbb{Z} \times \mathbb{Z}|$입니다. (7)(iii)에서 또 $|\mathscr{P}(\mathbb{N})| = |\mathscr{P}(\mathbb{Z})|$이고, (3)에서 $|\mathbb{N}^{A}| = |\mathbb{Z}^{A}|$가 모든 집합 $A$에서 성립합니다. 전단사 하나가 곱집합, 멱집합, 함수 집합의 전단사를 모두 줍니다.
:::

:::counterexample[공역이 공집합일 때 (4)(ii)의 결론이 성립하지 않는 경우]
$B = \emptyset$, $A = \emptyset$, $A' = \{1\}$이라 합시다. $|A| \le |A'|$이지만([[properties-of-cardinality-comparison|크기 비교의 성질]]의 (4)) [[number-of-functions|함수의 개수]]의 (1)에 의해 $B^A = \emptyset^\emptyset = \{\emptyset\}$이고 $B^{A'} = \emptyset^{\{1\}} = \emptyset$입니다. 원소가 있는 집합에서 공집합으로의 함수는 없으므로 $|B^A| \le |B^{A'}|$가 아닙니다(크기 비교의 성질의 (6)). (4)(ii)에서 $B \ne \emptyset$은 빼면 안 되는 조건입니다.
:::

:::counterexample[단사가 아닌 함수의 상은 부분집합을 구별하지 못할 수 있다]
$A = \{1, 2\}$, $B = \{1\}$이고 $f$가 값이 늘 $1$인 함수이면 $f(\{1\}) = f(\{2\}) = \{1\}$입니다. 그래서 $S$에 $f(S)$를 대응시키는 함수는 $f$가 단사가 아닐 때 단사가 아닐 수 있습니다. 실제로 $\mathscr{P}(A)$는 원소가 $4$개, $\mathscr{P}(B)$는 원소가 $2$개입니다.
:::

## 확인 질문

:::check[(5)에서 $A = \emptyset$이면 양쪽 집합은 무엇인가?]
$A \times B = \emptyset$이므로 [[number-of-functions|함수의 개수]]의 (1)에 의해 $C^{A \times B} = C^\emptyset = \{\emptyset\}$이고, $(C^B)^A = (C^B)^\emptyset = \{\emptyset\}$입니다. $\Lambda$는 공집합인 함수를 공집합인 함수로 보내는 전단사입니다. $C$나 $B$가 공집합이어도 그렇습니다.
:::

:::check[(4)(ii)에서 $f$가 전단사이면 $E(u)$는 무엇인가?]
$f(A) = A'$이므로 $A' - f(A) = \emptyset$이고 $b_0$은 어디에도 쓰이지 않습니다. 모든 $y \in A'$에서 $E(u)(y) = u(f^{-1}(y))$이므로 $E(u) = u \circ f^{-1}$이고, 이것은 (4)(i)을 $f^{-1} : A' \to A$에 쓴 함수입니다.
:::

:::check[(7)(iv)에서 $S = A \cup B$이면 그 값은 무엇인가?]
$A \cap B = \emptyset$이므로 $(A \cup B) \cap A = A$, $(A \cup B) \cap B = B$이고 값은 $(A, B)$입니다. $S = \emptyset$의 값은 $(\emptyset, \emptyset)$입니다.
:::
