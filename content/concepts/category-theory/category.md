---
title: 범주
title_en: Category
aliases: [대상, 사상, 화살, 사상의 정의역, 사상의 공역, 항등사상, 사상의 합성, 사상 집합, 빈 범주, category, object, morphism, arrow, identity morphism, composite, hom-set, empty category]
kind: definition
field: category-theory
msc: ["18A05"]
level: undergrad
summary: 범주는 대상의 집합과 사상의 집합, 사상마다 정해진 정의역과 공역, 대상마다 정해진 항등사상, 이어지는 두 사상의 합성으로 이루어지고 결합법칙과 항등법칙을 만족하는 것이다. 사상 집합을 정의하고, 사상마다 사상 집합이 하나뿐이라는 것, 항등사상의 유일성, 네 사상의 합성에서 괄호를 지워도 된다는 것, 빈 범주를 보인다.
requires: [set, subset, cartesian-product, function]
sources:
  - ref: leinster-basic-category-theory
    loc: 1.1절 Categories, Definition 1.1.1 과 Remarks 1.1.2, pp.10–11. 빈 범주와 대상·사상이 하나인 범주와 •→• 는 Examples 1.1.8(a), p.13
    checked: original
    note: "출처 Definition 1.1.1 은 대상의 모임 ob(A) 와, 대상의 쌍 (A, B) 마다 사상의 모임 A(A, B) 를 두고, 합성을 대상의 세 쌍마다 함수 A(B, C) × A(A, B) → A(A, C) 로, 항등사상을 1_A ∈ A(A, A) 로 정한 뒤 결합법칙과 항등법칙을 요구한다. 이 항목은 사상 전체를 하나의 집합 Mor 𝒜 로 두고 사상마다 정의역과 공역을 함수 dom, cod 로 정하며, 사상 집합 𝒜(A, B) 는 그 두 함수로 정의한다. 출처 Remark 1.1.2(e)(p.11)는 사상마다 정의역과 공역이 정해져 있다고 하고, 두 모임의 교집합을 생각한다면 (A, B) ≠ (A′, B′) 일 때 A(A, B) ∩ A(A′, B′) = ∅ 라는 조건을 정의에 더하라고 한다. 이 항목에서는 그 조건이 정의에서 따라 나오고, (1)이 그것이다. 출처 Remark 1.1.2(d)(p.11)는 'collection' 이 'set' 과 거의 같은 뜻이지만 'class' 로 읽는 편이 낫다고 하고 3장으로 미룬다. 이 항목은 Ob 𝒜 와 Mor 𝒜 가 집합인 것만 범주라 부른다(까닭은 범주론 입문 강의 1단원 글). 사상의 기호 f : A → B 와 합성의 줄임 gf 는 출처 Remark 1.1.2(a)(p.10)의 것이다. 출처 Remark 1.1.2(b)(pp.10–11)는 사상 넷의 열에서 ((f₄f₃)f₂)f₁ 과 (f₄(1_{A₃}f₃))((f₂f₁)1_{A₀}) 를 들어 'the axioms imply that they are equal' 이라 하고, 증명을 적지 않은 채 괄호를 빼고 f₄f₃f₂f₁ 로 쓴다. (4)는 이 n = 4 경우에서 항등사상을 끼우지 않은 다섯 가지 괄호 치기가 모두 같다는 것이다. (5)의 빈 범주는 출처 Examples 1.1.8(a)(p.13)의 'a category ∅ with no objects or maps at all' 과 같다. 예시 '대상이 둘이고 항등사상이 아닌 사상이 하나인 범주'와 '대상도 사상도 하나인 범주'는 출처 Examples 1.1.8(a)(p.13)의 •→• 와 1 과 같은 범주이다. '역사와 맥락'은 출처 1장 머리글(p.9)을 따른다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
집합, 부분집합, 곱집합, 함수는 [[set]], [[subset]], [[cartesian-product]], [[function]]의 것이다.

**범주.** **범주**(category) $\mathscr{A}$는 다음 여섯 가지를 묶은 것이다.

- 집합 $\operatorname{Ob}\mathscr{A}$. 그 원소를 $\mathscr{A}$의 **대상**(object)이라 한다.
- 집합 $\operatorname{Mor}\mathscr{A}$. 그 원소를 $\mathscr{A}$의 **사상**(morphism, map, arrow)이라 한다.
- 두 함수 $\operatorname{dom} : \operatorname{Mor}\mathscr{A} \to \operatorname{Ob}\mathscr{A}$와 $\operatorname{cod} : \operatorname{Mor}\mathscr{A} \to \operatorname{Ob}\mathscr{A}$. 사상 $f$에 대하여 $\operatorname{dom} f$를 $f$의 **정의역**(domain), $\operatorname{cod} f$를 $f$의 **공역**(codomain)이라 한다.
- 함수 $\operatorname{Ob}\mathscr{A} \to \operatorname{Mor}\mathscr{A}$. 대상 $A$에서의 값을 $1_A$로 쓰고 $A$의 **항등사상**(identity)이라 한다.
- **합성할 수 있는 쌍** 전체의 집합 $\{(g, f) \in \operatorname{Mor}\mathscr{A} \times \operatorname{Mor}\mathscr{A} : \operatorname{dom} g = \operatorname{cod} f\}$에서 $\operatorname{Mor}\mathscr{A}$로의 함수. $(g, f)$에서의 값을 $g \circ f$로 쓰고 $g$와 $f$의 **합성**(composite)이라 한다.

이 여섯 가지가 다음 네 조건을 모두 만족할 때 범주라 한다.

- (C1) 모든 $A \in \operatorname{Ob}\mathscr{A}$에서 $\operatorname{dom} 1_A = A$이고 $\operatorname{cod} 1_A = A$이다.
- (C2) $f, g \in \operatorname{Mor}\mathscr{A}$이고 $\operatorname{dom} g = \operatorname{cod} f$이면 $\operatorname{dom}(g \circ f) = \operatorname{dom} f$이고 $\operatorname{cod}(g \circ f) = \operatorname{cod} g$이다.
- (C3) (결합법칙) $f, g, h \in \operatorname{Mor}\mathscr{A}$이고 $\operatorname{dom} g = \operatorname{cod} f$, $\operatorname{dom} h = \operatorname{cod} g$이면 $(h \circ g) \circ f = h \circ (g \circ f)$이다.
- (C4) (항등법칙) $f \in \operatorname{Mor}\mathscr{A}$이고 $A = \operatorname{dom} f$, $B = \operatorname{cod} f$이면 $f \circ 1_A = f$이고 $1_B \circ f = f$이다.

(C2)에 의해 $\operatorname{dom}(h \circ g) = \operatorname{dom} g = \operatorname{cod} f$이고 $\operatorname{cod}(g \circ f) = \operatorname{cod} g = \operatorname{dom} h$이므로 (C3)의 네 합성은 모두 정해져 있다. (C1)에 의해 (C4)의 두 합성도 정해져 있다. 두 범주가 **같다**는 것은 여섯 가지가 각각 같다는 뜻이다. 여러 범주를 함께 다룰 때는 $\operatorname{dom}_{\mathscr{A}}$, $\operatorname{cod}_{\mathscr{A}}$, $\circ_{\mathscr{A}}$처럼 범주를 밝힌다.

**사상 집합과 기호.** $A, B \in \operatorname{Ob}\mathscr{A}$일 때
$$
\begin{aligned}
&\mathscr{A}(A, B) \\
&\quad = \{f \in \operatorname{Mor}\mathscr{A} : \operatorname{dom} f = A, \\
&\qquad \operatorname{cod} f = B\}
\end{aligned}
$$
를 $A$에서 $B$로의 **사상 집합**(hom-set)이라 한다. $f \in \mathscr{A}(A, B)$인 것을 "$f : A \to B$는 $\mathscr{A}$의 사상이다"라고도 쓴다. 이 기호는 함수의 기호와 모양이 같지만, $f$가 함수라는 뜻은 아니다. $f$는 집합 $\operatorname{Mor}\mathscr{A}$의 원소일 뿐이다. 합성 $g \circ f$를 $gf$로 줄여 쓰기도 한다.

다음이 성립한다. $\mathscr{A}$는 범주이다.

1. (사상 집합) 모든 $f \in \operatorname{Mor}\mathscr{A}$는 $\mathscr{A}(\operatorname{dom} f, \operatorname{cod} f)$에 속한다. $A, B, A', B' \in \operatorname{Ob}\mathscr{A}$이고 $(A, B) \ne (A', B')$이면 $\mathscr{A}(A, B) \cap \mathscr{A}(A', B') = \emptyset$이다. 따라서 각 사상은 정확히 하나의 사상 집합에 속한다.
2. (합성과 항등사상의 자리) $A, B, C \in \operatorname{Ob}\mathscr{A}$이고 $f \in \mathscr{A}(A, B)$, $g \in \mathscr{A}(B, C)$이면 $(g, f)$는 합성할 수 있는 쌍이고 $g \circ f \in \mathscr{A}(A, C)$이다. 또 $1_A \in \mathscr{A}(A, A)$이다.
3. (항등사상의 유일성) $A \in \operatorname{Ob}\mathscr{A}$이고 $e \in \mathscr{A}(A, A)$라 하자.
   - (i) $\operatorname{cod} g = A$인 모든 사상 $g$에서 $e \circ g = g$이면 $e = 1_A$이다.
   - (ii) $\operatorname{dom} f = A$인 모든 사상 $f$에서 $f \circ e = f$이면 $e = 1_A$이다.
4. (괄호 지우기) $A_0, \dots, A_4 \in \operatorname{Ob}\mathscr{A}$이고 $f \in \mathscr{A}(A_0, A_1)$, $g \in \mathscr{A}(A_1, A_2)$, $h \in \mathscr{A}(A_2, A_3)$, $k \in \mathscr{A}(A_3, A_4)$라 하자. 세 사상의 합성 $(h \circ g) \circ f = h \circ (g \circ f)$를 $h \circ g \circ f$ 또는 $hgf$로 쓴다. 네 사상에 괄호를 치는 다섯 가지 합성
   $$
   \begin{gathered}
   ((kh)g)f, \quad (k(hg))f, \\
   (kh)(gf), \quad k((hg)f), \\
   k(h(gf))
   \end{gathered}
   $$
   는 모두 정해져 있고 $\mathscr{A}(A_0, A_4)$의 같은 원소이다. 이것을 $k \circ h \circ g \circ f$ 또는 $khgf$로 쓴다.
5. (빈 범주) $\operatorname{Ob}\mathscr{A} = \emptyset$이면 $\operatorname{Mor}\mathscr{A} = \emptyset$이고 네 함수 $\operatorname{dom}$, $\operatorname{cod}$, 항등사상을 정하는 함수, 합성은 모두 공집합이다. 거꾸로 이렇게 정한 여섯 가지는 범주이다. 이 범주를 **빈 범주**(empty category)라 한다.
:::

:::english
Sets, subsets, Cartesian products and functions are those of the corresponding items.

**Category.** A **category** $\mathscr{A}$ consists of the following six pieces of data:

- a set $\operatorname{Ob}\mathscr{A}$, whose elements are called the **objects** of $\mathscr{A}$;
- a set $\operatorname{Mor}\mathscr{A}$, whose elements are called the **morphisms** (maps, arrows) of $\mathscr{A}$;
- two functions $\operatorname{dom} : \operatorname{Mor}\mathscr{A} \to \operatorname{Ob}\mathscr{A}$ and $\operatorname{cod} : \operatorname{Mor}\mathscr{A} \to \operatorname{Ob}\mathscr{A}$; for a morphism $f$, $\operatorname{dom} f$ is called the **domain** and $\operatorname{cod} f$ the **codomain** of $f$;
- a function $\operatorname{Ob}\mathscr{A} \to \operatorname{Mor}\mathscr{A}$, whose value at an object $A$ is written $1_A$ and called the **identity** on $A$;
- a function from the set $\{(g, f) \in \operatorname{Mor}\mathscr{A} \times \operatorname{Mor}\mathscr{A} : \operatorname{dom} g = \operatorname{cod} f\}$ of **composable pairs** to $\operatorname{Mor}\mathscr{A}$, whose value at $(g, f)$ is written $g \circ f$ and called the **composite** of $g$ and $f$.

These data form a category when the following four conditions hold.

- (C1) For every $A \in \operatorname{Ob}\mathscr{A}$, $\operatorname{dom} 1_A = A$ and $\operatorname{cod} 1_A = A$.
- (C2) If $f, g \in \operatorname{Mor}\mathscr{A}$ and $\operatorname{dom} g = \operatorname{cod} f$, then $\operatorname{dom}(g \circ f) = \operatorname{dom} f$ and $\operatorname{cod}(g \circ f) = \operatorname{cod} g$.
- (C3) (Associativity) If $f, g, h \in \operatorname{Mor}\mathscr{A}$, $\operatorname{dom} g = \operatorname{cod} f$ and $\operatorname{dom} h = \operatorname{cod} g$, then $(h \circ g) \circ f = h \circ (g \circ f)$.
- (C4) (Identity laws) If $f \in \operatorname{Mor}\mathscr{A}$, $A = \operatorname{dom} f$ and $B = \operatorname{cod} f$, then $f \circ 1_A = f$ and $1_B \circ f = f$.

By (C2), $\operatorname{dom}(h \circ g) = \operatorname{dom} g = \operatorname{cod} f$ and $\operatorname{cod}(g \circ f) = \operatorname{cod} g = \operatorname{dom} h$, so all four composites in (C3) are defined; by (C1) so are the two composites in (C4). Two categories are **equal** when their six pieces of data are equal. When several categories are in play we write $\operatorname{dom}_{\mathscr{A}}$, $\operatorname{cod}_{\mathscr{A}}$, $\circ_{\mathscr{A}}$ and so on.

**Hom-sets and notation.** For $A, B \in \operatorname{Ob}\mathscr{A}$, the set $\mathscr{A}(A, B) = \{f \in \operatorname{Mor}\mathscr{A} : \operatorname{dom} f = A,\ \operatorname{cod} f = B\}$ is the **hom-set** from $A$ to $B$. We also say "$f : A \to B$ is a morphism of $\mathscr{A}$" for $f \in \mathscr{A}(A, B)$. This looks like the notation for functions, but it does not mean that $f$ is a function: $f$ is just an element of the set $\operatorname{Mor}\mathscr{A}$. The composite $g \circ f$ is also written $gf$.

The following hold for a category $\mathscr{A}$.

1. (Hom-sets) Every $f \in \operatorname{Mor}\mathscr{A}$ lies in $\mathscr{A}(\operatorname{dom} f, \operatorname{cod} f)$. If $A, B, A', B' \in \operatorname{Ob}\mathscr{A}$ and $(A, B) \ne (A', B')$, then $\mathscr{A}(A, B) \cap \mathscr{A}(A', B') = \emptyset$. Hence every morphism lies in exactly one hom-set.
2. (Where composites and identities live) If $A, B, C \in \operatorname{Ob}\mathscr{A}$, $f \in \mathscr{A}(A, B)$ and $g \in \mathscr{A}(B, C)$, then $(g, f)$ is a composable pair and $g \circ f \in \mathscr{A}(A, C)$. Also $1_A \in \mathscr{A}(A, A)$.
3. (Uniqueness of identities) Let $A \in \operatorname{Ob}\mathscr{A}$ and $e \in \mathscr{A}(A, A)$.
   - (i) If $e \circ g = g$ for every morphism $g$ with $\operatorname{cod} g = A$, then $e = 1_A$.
   - (ii) If $f \circ e = f$ for every morphism $f$ with $\operatorname{dom} f = A$, then $e = 1_A$.
4. (Omitting brackets) Let $A_0, \dots, A_4 \in \operatorname{Ob}\mathscr{A}$ and $f \in \mathscr{A}(A_0, A_1)$, $g \in \mathscr{A}(A_1, A_2)$, $h \in \mathscr{A}(A_2, A_3)$, $k \in \mathscr{A}(A_3, A_4)$. The composite of three morphisms $(h \circ g) \circ f = h \circ (g \circ f)$ is written $h \circ g \circ f$ or $hgf$. The five bracketings $((kh)g)f$, $(k(hg))f$, $(kh)(gf)$, $k((hg)f)$, $k(h(gf))$ of four morphisms are all defined and are the same element of $\mathscr{A}(A_0, A_4)$, written $k \circ h \circ g \circ f$ or $khgf$.
5. (The empty category) If $\operatorname{Ob}\mathscr{A} = \emptyset$, then $\operatorname{Mor}\mathscr{A} = \emptyset$ and the four functions $\operatorname{dom}$, $\operatorname{cod}$, the function giving identities and the composition are all empty. Conversely, these six pieces of data form a category, called the **empty category**.
:::

## 직관

범주는 점과 화살로 된 그림을 떠올리면 됩니다. 대상은 점이고 사상은 한 점에서 다른 점(또는 같은 점)으로 가는 화살입니다. 화살마다 출발점 $\operatorname{dom} f$와 도착점 $\operatorname{cod} f$가 정해져 있고, 한 화살의 도착점이 다른 화살의 출발점이면 두 화살을 이어서 하나의 화살 $g \circ f$를 얻습니다. 점마다 "제자리에 머무는" 화살 $1_A$가 있습니다. 결합법칙은 화살 셋을 이을 때 어느 둘을 먼저 이어도 같다는 것이고, 항등법칙은 제자리 화살을 앞이나 뒤에 이어도 화살이 바뀌지 않는다는 것입니다.

정의에서 화살의 합성은 아무 두 화살이 아니라 **이어지는** 두 화살에만 정해집니다. 그래서 합성은 $\operatorname{Mor}\mathscr{A}$ 위의 [[binary-operation|이항연산]]이 아니고, 합성할 수 있는 쌍의 집합 위의 함수입니다. 대상이 하나뿐인 범주에서는 모든 쌍이 이어지므로 합성이 $\operatorname{Mor}\mathscr{A}$ 위의 이항연산이 됩니다.

사상마다 정의역과 공역을 함수 $\operatorname{dom}$, $\operatorname{cod}$로 정해 두었으므로, 한 사상이 두 사상 집합에 동시에 들어가는 일은 생기지 않습니다((1)). 집합의 함수에서는 사정이 다릅니다. [[function]]의 "공역은 선언하기 나름이다"처럼 같은 집합 $f$가 $A \to B$의 함수이면서 $A \to B'$의 함수일 수 있습니다. 함수를 사상으로 삼는 범주를 만들 때는 그래서 사상에 공역을 따로 붙여 둡니다.

(3)은 항등사상이 합성으로 정해진다는 것입니다. 한쪽에서만 항등처럼 구는 사상도 $1_A$뿐인데, 증명에서 그 사상에 $1_A$ 자신을 합성해 보면 되기 때문입니다. 이때 (C4)의 다른 쪽 법칙이 함께 쓰입니다.

:::remark[(1)–(3)의 증명]
(1) $f \in \operatorname{Mor}\mathscr{A}$이면 $\operatorname{dom} f$와 $\operatorname{cod} f$는 $\operatorname{Ob}\mathscr{A}$의 원소이고, $f$는 사상 집합의 정의의 두 조건을 $A = \operatorname{dom} f$, $B = \operatorname{cod} f$로 만족하므로 $f \in \mathscr{A}(\operatorname{dom} f, \operatorname{cod} f)$이다. $f$가 $\mathscr{A}(A, B)$와 $\mathscr{A}(A', B')$에 모두 속하면 $A = \operatorname{dom} f = A'$이고 $B = \operatorname{cod} f = B'$이므로 [[cartesian-product|순서쌍의 같음]]에 의해 $(A, B) = (A', B')$이다. 따라서 $(A, B) \ne (A', B')$이면 두 사상 집합에 함께 속하는 사상은 없다.

(2) $\operatorname{dom} g = B = \operatorname{cod} f$이므로 $(g, f)$는 합성할 수 있는 쌍이다. (C2)에 의해 $\operatorname{dom}(g \circ f) = \operatorname{dom} f = A$이고 $\operatorname{cod}(g \circ f) = \operatorname{cod} g = C$이므로 $g \circ f \in \mathscr{A}(A, C)$이다. (C1)에 의해 $1_A \in \mathscr{A}(A, A)$이다.

(3) (i) (C1)에 의해 $\operatorname{cod} 1_A = A$이므로 가정을 $g = 1_A$에 쓰면 $e \circ 1_A = 1_A$이다. 한편 $\operatorname{dom} e = A$이므로 (C4)에 의해 $e \circ 1_A = e$이다. 두 등식에서 $e = 1_A$이다. (ii) $\operatorname{dom} 1_A = A$이므로 가정을 $f = 1_A$에 쓰면 $1_A \circ e = 1_A$이다. $\operatorname{cod} e = A$이므로 (C4)에 의해 $1_A \circ e = e$이다. 따라서 $e = 1_A$이다.
:::

:::remark[(4)와 (5)의 증명]
(4) (2)를 거듭 쓰면 $gf \in \mathscr{A}(A_0, A_2)$, $hg \in \mathscr{A}(A_1, A_3)$, $kh \in \mathscr{A}(A_2, A_4)$, $hgf \in \mathscr{A}(A_0, A_3)$, $(kh)g, k(hg) \in \mathscr{A}(A_1, A_4)$이므로 다섯 합성은 모두 정해져 있고 $\mathscr{A}(A_0, A_4)$에 속한다. (C3)을 네 번 쓴다. $g$, $h$, $k$에 쓰면 $(kh)g = k(hg)$이므로 $((kh)g)f = (k(hg))f$이다. $f$, $hg$, $k$에 쓰면 $(k(hg))f = k((hg)f)$이다. $f$, $g$, $h$에 쓰면 $(hg)f = h(gf)$이므로 $k((hg)f) = k(h(gf))$이다. $f$, $g$, $kh$에 쓰면 $((kh)g)f = (kh)(gf)$이다. 따라서 다섯 합성은 모두 같다.

(5) [[function]]의 정의에 의해 $\operatorname{dom} : \operatorname{Mor}\mathscr{A} \to \emptyset$이 함수이면 $\operatorname{Mor}\mathscr{A}$의 각 원소 $f$에 $(f, b) \in \operatorname{dom}$인 $b \in \emptyset$이 있어야 하는데 그런 $b$는 없으므로 $\operatorname{Mor}\mathscr{A} = \emptyset$이다. 그러면 네 함수는 각각 공집합과의 곱집합, 곧 공집합의 부분집합이므로 공집합이다. 거꾸로 $\operatorname{Ob} = \operatorname{Mor} = \emptyset$이면 합성할 수 있는 쌍의 집합도 공집합이고, 공집합은 공집합에서 공집합으로의 함수이다(정의의 두 조건이 공집합의 모든 원소에 대해 성립한다). (C1)–(C4)는 모두 "모든 대상" 또는 "모든 사상"에 대한 조건이므로 대상과 사상이 없으면 성립한다.
:::

## 예시와 반례

:::example[대상이 둘이고 항등사상이 아닌 사상이 하나인 범주]
$\operatorname{Ob}\mathscr{A} = \{0, 1\}$, $\operatorname{Mor}\mathscr{A} = \{(0, 0), (0, 1), (1, 1)\}$로 두고, 사상 $(a, b)$의 정의역을 $a$, 공역을 $b$로, 항등사상을 $1_0 = (0, 0)$, $1_1 = (1, 1)$로 정합니다. 합성할 수 있는 쌍 $((b, c), (a, b))$의 합성을 $(a, c)$로 정합니다. 합성할 수 있는 쌍은
$$
\begin{gathered}
((0,0),(0,0)),\ ((0,1),(0,0)), \\
((1,1),(0,1)),\ ((1,1),(1,1))
\end{gathered}
$$
의 넷이고 합성은 차례로 $(0, 0)$, $(0, 1)$, $(0, 1)$, $(1, 1)$이며 모두 $\operatorname{Mor}\mathscr{A}$에 속합니다. (C1)과 (C2)는 정의에서 바로 나옵니다. (C3): $f = (a, b)$, $g = (b, c)$, $h = (c, d)$이면 두 쪽이 모두 $(a, d)$입니다. (C4): $(a, b) \circ (a, a) = (a, b)$이고 $(b, b) \circ (a, b) = (a, b)$입니다. 따라서 $\mathscr{A}$는 범주이고, 항등사상이 아닌 사상은 $(0, 1)$ 하나입니다. $\mathscr{A}(1, 0) = \emptyset$이므로 사상 집합은 공집합일 수 있습니다.
:::

:::example[대상도 사상도 하나인 범주]
$x$가 대상이면 $\operatorname{Ob}\mathscr{A} = \{x\}$, $\operatorname{Mor}\mathscr{A} = \{x\}$, $\operatorname{dom} x = \operatorname{cod} x = x$, $1_x = x$, $x \circ x = x$로 정한 여섯 가지는 범주입니다. 합성할 수 있는 쌍은 $(x, x)$ 하나이고, (C1)–(C4)의 등식은 모두 양쪽이 $x$입니다. 한 집합의 원소가 대상과 사상을 겸해도 정의는 막지 않습니다. 대상과 사상은 각각 두 집합의 원소일 뿐이기 때문입니다.
:::

:::counterexample[모든 합성이 p 인 두 사상의 자료는 범주가 아니다]
$p$와 $q$가 서로 다른 대상이고 $x$가 대상이라 합시다. $\operatorname{Ob} = \{x\}$, $\operatorname{Mor} = \{p, q\}$, 정의역과 공역은 모두 $x$, 모든 합성을 $p$로 정합니다. 결합법칙은 성립합니다. 세 사상을 어떻게 묶어도 합성은 $p$이기 때문입니다. 그러나 항등사상을 어떻게 정해도 (C4)가 깨집니다. $1_x = p$이면 $q \circ 1_x = p \ne q$이고, $1_x = q$이면 $q \circ 1_x = p \ne q$입니다. 결합법칙만으로는 범주가 되지 않습니다.
:::

## 역사와 맥락

1940년대 초 대수적 위상수학에서는 "자연 변환"이라는 말을 정의 없이 쓰고 있었습니다. 새뮤얼 에일렌베르크(Samuel Eilenberg)와 손더스 매클레인(Saunders Mac Lane)은 그것을 정확히 하려고 했고, 자연 변환을 정의하려면 함자를, 함자를 정의하려면 범주를 먼저 정의해야 했습니다. 범주론은 이렇게 생겨났습니다.

## 확인 질문

:::check[범주에서 f 의 공역과 g 의 정의역이 다르면 g ∘ f 는 무엇인가?]
정해지지 않습니다. 합성은 합성할 수 있는 쌍, 곧 $\operatorname{dom} g = \operatorname{cod} f$인 쌍 $(g, f)$에서만 정의된 함수의 값입니다. 대상이 하나뿐인 범주에서는 이런 일이 없습니다. 모든 사상의 정의역과 공역이 그 대상이기 때문입니다.
:::

:::check[대상 A 의 항등사상 대신 e ∘ 1_A = e 와 1_A ∘ e = e 를 만족하는 e ∈ 𝒜(A, A) 를 찾으면 e 는 1_A 인가?]
그렇다고 할 수 없습니다. 두 등식은 (C4)에 의해 $\mathscr{A}(A, A)$의 모든 $e$가 만족합니다. (3)이 요구하는 것은 $e$가 $\operatorname{cod} g = A$인 **모든** $g$에 대해 $e \circ g = g$인 것이고, 그중 $g = 1_A$를 넣으면 $e \circ 1_A = 1_A$이며 $e \circ 1_A = e$와 합쳐 $e = 1_A$가 나옵니다. 예를 들어 위 반례와 달리 $p$, $q$의 합성을 $p \circ p = p$, $p \circ q = q \circ p = q$, $q \circ q = p$로 정하면 범주가 되고 $1_x = p$입니다. 이때 $q$도 $q \circ 1_x = q$, $1_x \circ q = q$를 만족하지만 $q \ne 1_x$입니다.
:::
