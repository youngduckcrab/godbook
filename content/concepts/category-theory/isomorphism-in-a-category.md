---
title: 범주의 동형사상
title_en: Isomorphism in a Category
aliases: [동형사상, 역사상, 동형인 대상, 오른쪽 역, 왼쪽 역, isomorphism, inverse, isomorphic objects, right inverse, left inverse, section, retraction]
kind: definition
field: category-theory
msc: ["18A05"]
level: undergrad
summary: 범주의 사상이 동형사상이라는 것은 양쪽에서 항등사상을 주는 역사상이 있다는 것이다. 역사상은 하나뿐이고, 항등사상과 동형사상의 합성은 동형사상이며, 두 대상이 동형이라는 관계는 대상의 집합 위의 동치관계이다. 왼쪽 역과 오른쪽 역이 함께 있으면 둘은 같고, 동형사상은 양쪽에서 소거할 수 있다.
requires: [category, relation, equivalence-relation, function, function-composition, composition-is-associative, inverse-function]
sources:
  - ref: leinster-basic-category-theory
    loc: 1.1절 Categories, Definition 1.1.4, p.12, Examples 1.1.8(c), p.14 과 Exercise 1.1.13, p.16. 오른쪽 역(section)은 3.1절 Constructions with sets 의 'Choice', p.71. 동형사상이 모노사상이자 에피사상이라는 문장은 5.2절 Example 5.2.18 의 둘째 문단, p.134
    checked: original
    note: "정의와 기호 f⁻¹, A ≅ B 는 출처 Definition 1.1.4(p.12)와 그 뒤 문단의 것이다. 출처는 역사상을 'the inverse' 라 부르고 'the' 의 근거로 Exercise 1.1.13(p.16, 'Show that a map in a category can have at most one inverse')을 든다. (1)이 그 연습문제의 진술이다. 출처 3.1절(p.71)은 f ∘ i = 1_B 인 i 를 f 의 section(또는 right inverse)이라 부른다. 이 항목의 (5)의 '오른쪽 역'이 그것이다. 출처 p.134(5.2절 Example 5.2.18 의 둘째 문단)는 'Any isomorphism in any category is both monic and epic' 이라 하고, 이 항목의 (6)은 그 내용을 소거의 꼴로 적은 것이다. 예시 '대상이 하나이고 모든 사상이 동형사상인 범주'는 출처 Examples 1.1.8(c)(p.14)의 대상이 하나이고 모든 사상이 동형사상인 범주(군)와 같은 대상이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 대상, 사상, 사상 집합, 합성과 항등사상은 [[category|범주]]의 것이다. $\mathscr{A}$가 범주이고 $A, B \in \operatorname{Ob}\mathscr{A}$라 하자.

**동형사상.** $f \in \mathscr{A}(A, B)$가 $\mathscr{A}$의 **동형사상**(isomorphism)인 것은 정확히
$$
g \circ f = 1_A, \qquad f \circ g = 1_B
$$
인 $g \in \mathscr{A}(B, A)$가 있을 때이다. 이런 $g$를 $f$의 **역사상**(inverse)이라 한다. $A$와 $B$가 $\mathscr{A}$에서 **동형이다**(isomorphic)는 것은 정확히 $\mathscr{A}(A, B)$에 동형사상이 있을 때이고, 이것을 $A \cong B$로 쓴다. 같은 기호 $\cong$를 군의 동형 같은 다른 뜻에도 쓰므로, 범주를 밝혀야 하면 "$\mathscr{A}$에서 $A \cong B$"라 한다.

**한쪽 역.** $f \in \mathscr{A}(A, B)$에 대하여 $g \circ f = 1_A$인 $g \in \mathscr{A}(B, A)$를 $f$의 **왼쪽 역**(left inverse), $f \circ h = 1_B$인 $h \in \mathscr{A}(B, A)$를 $f$의 **오른쪽 역**(right inverse)이라 한다. 역사상은 왼쪽 역이면서 오른쪽 역인 사상이다.

다음이 성립한다. $C \in \operatorname{Ob}\mathscr{A}$이다.

1. (역사상의 유일성) $g$와 $g'$이 둘 다 $f \in \mathscr{A}(A, B)$의 역사상이면 $g = g'$이다. 동형사상 $f$의 하나뿐인 역사상을 $f^{-1}$로 쓴다. 이때 $f^{-1}$도 동형사상이고 $(f^{-1})^{-1} = f$이다.
2. (항등사상) $1_A$는 동형사상이고 $1_A^{-1} = 1_A$이다.
3. (합성) $f \in \mathscr{A}(A, B)$와 $g \in \mathscr{A}(B, C)$가 동형사상이면 $g \circ f$도 동형사상이고 $(g \circ f)^{-1} = f^{-1} \circ g^{-1}$이다.
4. (동형의 세 성질) $\operatorname{Ob}\mathscr{A}$ 위의 [[relation|관계]] $\{(A, B) \in \operatorname{Ob}\mathscr{A} \times \operatorname{Ob}\mathscr{A} : A \cong B\}$는 [[equivalence-relation|동치관계]]이다. 곧 $A \cong A$이고, $A \cong B$이면 $B \cong A$이며, $A \cong B$이고 $B \cong C$이면 $A \cong C$이다.
5. (왼쪽 역과 오른쪽 역) $f \in \mathscr{A}(A, B)$가 왼쪽 역 $g$와 오른쪽 역 $h$를 가지면 $g = h$이다. 따라서 $f$는 동형사상이고 $f^{-1} = g = h$이다.
6. (소거) $f \in \mathscr{A}(A, B)$가 동형사상이라 하자.
   - (i) $x, y \in \mathscr{A}(C, A)$이고 $f \circ x = f \circ y$이면 $x = y$이다.
   - (ii) $x, y \in \mathscr{A}(B, C)$이고 $x \circ f = y \circ f$이면 $x = y$이다.
:::

:::english
Categories, objects, morphisms, hom-sets, composites and identities are those of the item on categories. Let $\mathscr{A}$ be a category and $A, B \in \operatorname{Ob}\mathscr{A}$.

**Isomorphisms.** A morphism $f \in \mathscr{A}(A, B)$ is an **isomorphism** of $\mathscr{A}$ exactly when there is $g \in \mathscr{A}(B, A)$ with $g \circ f = 1_A$ and $f \circ g = 1_B$. Such a $g$ is called an **inverse** of $f$. The objects $A$ and $B$ are **isomorphic** in $\mathscr{A}$ exactly when $\mathscr{A}(A, B)$ contains an isomorphism; we write $A \cong B$. Since the symbol $\cong$ is also used in other senses, such as isomorphism of groups, we say "$A \cong B$ in $\mathscr{A}$" when the category must be named.

**One-sided inverses.** For $f \in \mathscr{A}(A, B)$, a morphism $g \in \mathscr{A}(B, A)$ with $g \circ f = 1_A$ is a **left inverse** of $f$, and $h \in \mathscr{A}(B, A)$ with $f \circ h = 1_B$ is a **right inverse** of $f$. An inverse is a morphism that is both a left and a right inverse.

The following hold, where $C \in \operatorname{Ob}\mathscr{A}$.

1. (Uniqueness of inverses) If $g$ and $g'$ are both inverses of $f \in \mathscr{A}(A, B)$, then $g = g'$. The unique inverse of an isomorphism $f$ is written $f^{-1}$. Then $f^{-1}$ is also an isomorphism and $(f^{-1})^{-1} = f$.
2. (Identities) $1_A$ is an isomorphism and $1_A^{-1} = 1_A$.
3. (Composites) If $f \in \mathscr{A}(A, B)$ and $g \in \mathscr{A}(B, C)$ are isomorphisms, then so is $g \circ f$, and $(g \circ f)^{-1} = f^{-1} \circ g^{-1}$.
4. (Three properties of isomorphism) The relation $\{(A, B) \in \operatorname{Ob}\mathscr{A} \times \operatorname{Ob}\mathscr{A} : A \cong B\}$ on $\operatorname{Ob}\mathscr{A}$ is an equivalence relation. That is, $A \cong A$; if $A \cong B$ then $B \cong A$; and if $A \cong B$ and $B \cong C$ then $A \cong C$.
5. (Left and right inverses) If $f \in \mathscr{A}(A, B)$ has a left inverse $g$ and a right inverse $h$, then $g = h$. Hence $f$ is an isomorphism and $f^{-1} = g = h$.
6. (Cancellation) Let $f \in \mathscr{A}(A, B)$ be an isomorphism.
   - (i) If $x, y \in \mathscr{A}(C, A)$ and $f \circ x = f \circ y$, then $x = y$.
   - (ii) If $x, y \in \mathscr{A}(B, C)$ and $x \circ f = y \circ f$, then $x = y$.
:::

## 직관

동형사상은 "되돌릴 수 있는" 사상입니다. $f$로 $A$에서 $B$로 갔다가 $g$로 돌아오면 제자리($1_A$)이고, $g$로 $B$에서 $A$로 갔다가 $f$로 돌아와도 제자리($1_B$)입니다. 범주의 정의는 사상이 무엇으로 이루어졌는지 말하지 않으므로, "전단사" 같은 말은 일반 범주에서 뜻이 없고 되돌릴 수 있다는 것만 말할 수 있습니다.

두 등식이 모두 필요합니다. 한쪽만 성립하는 경우가 있기 때문입니다(아래 반례). (5)는 그런 한쪽 역이 양쪽에 하나씩 있으면 두 역이 같아져서 동형사상이 된다는 것이고, (1)은 그 특별한 경우입니다. 증명은 $g = g(fh) = (gf)h = h$라는 한 줄이고, 결합법칙이 가운데 등호에 쓰입니다.

$A \cong B$는 "$A$와 $B$는 범주 안에서 구별할 수 없다"는 뜻으로 읽습니다. 같은 대상은 아닐 수 있습니다. (4)는 이 관계가 같음처럼 반사적, 대칭적, 추이적이라는 것입니다.

:::remark[(1)–(3)과 (5)의 증명]
(5) [[category|범주]]의 (C4), (C3), (C4)를 차례로 쓰면
$$
\begin{aligned}
g &= g \circ 1_B = g \circ (f \circ h) \\
&= (g \circ f) \circ h = 1_A \circ h = h
\end{aligned}
$$
이다. 두 번째 등호는 $f \circ h = 1_B$, 네 번째는 $g \circ f = 1_A$이다. 따라서 $g$는 $g \circ f = 1_A$이고 $f \circ g = f \circ h = 1_B$이므로 $f$의 역사상이다.

(1) $g$는 왼쪽 역이고 $g'$은 오른쪽 역이므로 (5)에 의해 $g = g'$이다. 역사상의 두 등식 $f^{-1} \circ f = 1_A$, $f \circ f^{-1} = 1_B$는 $f$가 $f^{-1}$의 역사상이라는 것과 같은 말이므로 $f^{-1}$은 동형사상이고, 역사상의 유일성에 의해 $(f^{-1})^{-1} = f$이다.

(2) [[category|범주]]의 (C1)과 (C4)에 의해 $1_A \circ 1_A = 1_A$이다. 이 등식이 $1_A$가 $1_A$의 역사상이라는 두 조건이다.

(3) $f^{-1} \circ g^{-1} \in \mathscr{A}(C, A)$이다([[category|범주]]의 (2)). 범주의 (4)의 괄호 지우기와 (C4)에 의해
$$
\begin{aligned}
(f^{-1} g^{-1})(g f) &= f^{-1} (g^{-1} g) f \\
&= f^{-1} 1_B f \\
&= f^{-1} f = 1_A
\end{aligned}
$$
이고, 같은 방법으로 $(g f)(f^{-1} g^{-1}) = g (f f^{-1}) g^{-1} = g 1_B g^{-1} = g g^{-1} = 1_C$이다. 따라서 $f^{-1} g^{-1}$은 $gf$의 역사상이고, (1)에 의해 $(gf)^{-1} = f^{-1} g^{-1}$이다.
:::

:::remark[(4)와 (6)의 증명]
(4) 반사성은 (2)이다. $f \in \mathscr{A}(A, B)$가 동형사상이면 (1)에 의해 $f^{-1} \in \mathscr{A}(B, A)$가 동형사상이므로 $B \cong A$이다. $f \in \mathscr{A}(A, B)$와 $g \in \mathscr{A}(B, C)$가 동형사상이면 (3)에 의해 $g \circ f \in \mathscr{A}(A, C)$가 동형사상이므로 $A \cong C$이다.

(6) (i) $f \circ x = f \circ y$의 양쪽에 왼쪽에서 $f^{-1}$을 합성하면 [[category|범주]]의 (C3)에 의해 $(f^{-1} \circ f) \circ x = (f^{-1} \circ f) \circ y$, 곧 $1_A \circ x = 1_A \circ y$이고, (C4)에 의해 $x = y$이다. (ii) 오른쪽에서 $f^{-1}$을 합성하면 같은 방법으로 $x \circ 1_B = y \circ 1_B$, 곧 $x = y$이다.
:::

## 예시와 반례

:::example[항등사상이 아닌 사상이 하나뿐인 두 대상의 범주에서]
[[category|범주]]의 예시 '대상이 둘이고 항등사상이 아닌 사상이 하나인 범주'에서 사상 $(0, 1)$은 동형사상이 아닙니다. 역사상은 $\mathscr{A}(1, 0)$에 있어야 하는데 $\mathscr{A}(1, 0) = \emptyset$이기 때문입니다. 이 범주의 동형사상은 두 항등사상뿐이고, $0 \cong 1$이 아닙니다.
:::

:::example[대상이 하나이고 모든 사상이 동형사상인 범주]
$x$, $p$, $q$가 대상이고 $p \ne q$라 합시다. $\operatorname{Ob} = \{x\}$, $\operatorname{Mor} = \{p, q\}$, 모든 사상의 정의역과 공역을 $x$, $1_x = p$로 두고 합성을
$$
\begin{gathered}
p \circ p = p, \quad q \circ q = p, \\
p \circ q = q \circ p = q
\end{gathered}
$$
로 정합니다. (C1), (C2)는 바로 나오고 (C4)는 $p$가 들어간 세 등식입니다. (C3)은 세 사상 가운데 $q$의 개수가 짝수이면 두 쪽이 모두 $p$, 홀수이면 두 쪽이 모두 $q$이므로 성립합니다(합성의 결과가 $q$의 개수의 홀짝으로 정해지기 때문입니다). 이 범주에서 $q \circ q = p = 1_x$이므로 $q$는 동형사상이고 $q^{-1} = q$입니다. 모든 사상이 동형사상입니다.
:::

:::counterexample[왼쪽 역은 있지만 동형사상이 아닌 사상]
$A = \{0\}$, $B = \{0, 1\}$로 두고, 함수 $i = \{(0, 0)\} : A \to B$, $c = \{(0, 0), (1, 0)\} : B \to A$, $d = \{(0, 0), (1, 0)\} : B \to B$와 항등함수 $i_A$, $i_B$를 생각합니다. $c$와 $d$는 집합으로 같지만 공역이 다르므로([[function]]의 "공역은 선언하기 나름이다"), 순서쌍 $((S, T), h)$를 세쌍 $(S, T, h)$로 줄여 쓰고 공역을 붙인 세쌍으로 다섯 사상을 만듭니다.
$$
\begin{gathered}
1_A = (A, A, i_A), \quad 1_B = (B, B, i_B), \\
f = (A, B, i), \quad g = (B, A, c), \\
e = (B, B, d)
\end{gathered}
$$
세쌍 $(S, T, h)$의 정의역은 $S$, 공역은 $T$이고, $(T, V, k) \circ (S, T, h) = (S, V, k \circ h)$로 정합니다. [[function-composition|함수의 합성]]을 계산하면 $c \circ i = i_A$, $i \circ c = d$, $d \circ i = i$, $c \circ d = c$, $d \circ d = d$이므로, 항등사상이 아닌 사상끼리의 합성은
$$
\begin{gathered}
g \circ f = 1_A, \quad f \circ g = e, \\
e \circ f = f, \quad g \circ e = g, \quad e \circ e = e
\end{gathered}
$$
이고 모두 다섯 사상 안에 있습니다. (C1)과 (C2)는 세쌍의 첫째·둘째 성분에서 바로 나오고, 결합법칙은 [[composition-is-associative|합성의 결합법칙]]에서 나옵니다. 항등법칙은 $h : S \to T$이면 $h \circ i_S$, $i_T \circ h$, $h$가 정의역이 같고 모든 점에서 값이 같다는 것([[function]]의 함수의 같음, [[inverse-function|항등함수]])에서 나옵니다. 따라서 이것은 범주입니다. $g$는 $f$의 왼쪽 역이지만 $f \circ g = e \ne 1_B$입니다($d(1) = 0 \ne 1 = i_B(1)$). $f$의 역사상은 $\mathscr{A}(B, A) = \{g\}$에 있어야 하므로 $f$는 동형사상이 아니고, (5)에 의해 $f$는 오른쪽 역을 갖지 않습니다.
:::

## 확인 질문

:::check[동형사상 f ∈ 𝒜(A, B) 와 g ∈ 𝒜(B, C) 에 대하여 (g ∘ f)⁻¹ 를 g⁻¹ ∘ f⁻¹ 로 쓸 수 있는가?]
일반적으로 쓸 수 없습니다. $g^{-1} \in \mathscr{A}(C, B)$이고 $f^{-1} \in \mathscr{A}(B, A)$이므로 $g^{-1} \circ f^{-1}$은 $\operatorname{dom} g^{-1} = C$가 $\operatorname{cod} f^{-1} = A$와 같을 때만 정해집니다. 정해진 쪽은 (3)의 $f^{-1} \circ g^{-1} \in \mathscr{A}(C, A)$입니다. 양말을 신고 신발을 신었으면 신발을 먼저 벗어야 하는 것과 같습니다.
:::

:::check[동형사상 f 의 역사상 f⁻¹ 의 역사상은 무엇인가?]
$f$입니다((1)). 역사상의 두 등식 $f^{-1} \circ f = 1_A$와 $f \circ f^{-1} = 1_B$를 $f^{-1}$의 입장에서 읽으면, $f$가 $f^{-1}$의 오른쪽 역이자 왼쪽 역이라는 말이 됩니다.
:::
