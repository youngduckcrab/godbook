---
title: 순환군과 ℤ × ℤ 의 표시
title_en: Presentations of Cyclic Groups and of ℤ × ℤ
aliases: [순환군의 표시, 직곱의 표시, 두 순환군의 직곱의 표시, 교환 관계, presentation of a cyclic group, presentation of a direct product, commuting relation]
kind: proposition
field: group-theory
msc: ["20F05"]
level: undergrad
summary: 생성원 하나와 관계 aⁿ = 1 로 정한 군은 원소가 n 개인 순환군이고, 관계가 없으면 (ℤ, +) 이다. 두 군의 표시를 합치고 양쪽 생성원이 교환된다는 관계를 더하면 직곱의 표시가 된다. 이것으로 ℤ × ℤ 와 두 유한 순환군의 직곱의 표시를 얻는다.
requires: [set, subset, function, injective-surjective-bijective, function-composition, finite-set, congruence-modulo-n, division-theorem, group, number-groups, power-in-a-group, laws-of-exponents, subgroup, cyclic-subgroup, order-of-an-element, order-of-cyclic-subgroup, classification-of-cyclic-groups, integers-modulo-n, group-homomorphism, group-isomorphism, homomorphism-kernel-and-image, subgroup-generated-by-a-subset, centralizer-and-normalizer, external-direct-product, direct-product-of-cyclic-groups, symmetric-group, cycle-permutation, free-group, universal-property-of-free-groups, normal-closure, group-presentation, changing-a-presentation]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Presentations 절의 소절 What is a Presentation?, Definition 'Presentation' (def-presentation) 뒤의 첫 예, source/main.ptx:6546–6553; Cyclic Groups 절의 소절 Uniqueness of Cyclic Groups 의 Remark, source/main.ptx:4684–4688"
    checked: original
    note: "출처의 예는 A = {x}, R = {xⁿ} 이면 표시로 정한 군이 위수 n 인 순환군이라고 식 한 줄로 적는다. Remark 는 순환군의 표시가 xⁿ = e 하나를 관계로 하거나 관계가 없는 것이라고 적는다. (1)이 그 내용이고, 원소의 개수를 확인하는 증명은 이 사이트가 썼다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "7절의 Example 7.13, p. 23; Example 7.15 (Cayley complexes for cyclic groups), p. 24"
    checked: original
    note: "Example 7.15 는 생성원 하나와 관계 aᵐ 하나로 위수가 m 인 순환군을 적고 시작한다. (1)의 (i)의 표시와 같다. Example 7.13 은 관계 aᵐ, bⁿ, ab = ba 로 정한 군이 위수가 m, n 인 두 순환군의 직곱이라고 증명 없이 적는다. (4)의 (i)이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
표시 $\langle S \mid R \rangle$과 류 $\overline{g}$, 관계 "$u = v$", "$\varphi$로 표시를 갖는다"는 [[group-presentation|생성원과 관계로 정한 군]]의 것이다. $\mathbb{Z}$와 $\mathbb{Z}_n$은 덧셈군 $(\mathbb{Z}, +)$와 $(\mathbb{Z}_n, +)$이고([[number-groups|수로 이루어진 군]]), 순환군과 생성원은 [[cyclic-subgroup|순환 부분군]], 위수는 [[order-of-an-element|원소의 위수]], 직곱 $G_1 \times G_2$는 [[external-direct-product|두 군의 직곱]]의 것이다. $F(S)$와 $\kappa_S$는 [[free-group|자유군]]의 것이다. "$st = ts$"는 원소 $sts^{-1}t^{-1}$을 뜻하는 관계이다.

1. (순환군)
   - (i) $n$이 자연수이면 $\mathbb{Z}_n$은 $a$에서의 값이 $[1]$인 함수로 표시 $\langle a \mid a^n = 1 \rangle$을 갖는다. $\langle a \mid a^n = 1 \rangle$의 원소는 $0 \le k \le n - 1$인 정수 $k$에 대한 $\overline{a}^{\,k}$이고, 이 $n$개는 서로 다르다. 특히 $\operatorname{ord}(\overline{a}) = n$이다.
   - (ii) $\mathbb{Z}$는 $a$에서의 값이 $1$인 함수로 표시 $\langle a \mid \ \rangle$을 갖는다. $a^0 = \varepsilon$이므로 $\langle a \mid a^0 = 1 \rangle$은 $\langle a \mid \ \rangle$과 같은 군이다.
   - (iii) $G$가 순환군이고 $g$가 $G$의 생성원이라 하자. $G$는 $a$에서의 값이 $g$인 함수로, $G$가 유한군이고 $n = |G|$이면 표시 $\langle a \mid a^n = 1 \rangle$을, $G$가 무한군이면 표시 $\langle a \mid \ \rangle$을 갖는다.
2. (직곱의 표시) $S_1$, $S_2$가 $S_1 \cap S_2 = \emptyset$인 집합이고 $R_1 \subseteq F(S_1)$, $R_2 \subseteq F(S_2)$라 하자. $i = 1, 2$에서 군 $G_i$가 $\varphi_i : S_i \to G_i$로 표시 $\langle S_i \mid R_i \rangle$를 갖고 $e_i$가 $G_i$의 항등원이라 하자. $S = S_1 \cup S_2$로 두고
   $$
   \begin{aligned}
   C = \{&\kappa_S(s)\kappa_S(t) \\
   &\cdot \kappa_S(s)^{-1}\kappa_S(t)^{-1} : \\
   &s \in S_1,\ t \in S_2\}
   \end{aligned}
   $$
   라 하자. 곧 $C$는 $s \in S_1$, $t \in S_2$에 대한 관계 "$st = ts$" 전체의 집합이다. 그러면 $G_1 \times G_2$는 $s \in S_1$에서 $(\varphi_1(s), e_2)$, $t \in S_2$에서 $(e_1, \varphi_2(t))$를 값으로 하는 함수로 표시 $\langle S \mid R_1 \cup R_2 \cup C \rangle$를 갖는다.
3. ($\mathbb{Z} \times \mathbb{Z}$) $\mathbb{Z} \times \mathbb{Z}$는 $a$에서 $(1, 0)$, $b$에서 $(0, 1)$을 값으로 하는 함수로 표시 $\langle a, b \mid ab = ba \rangle$를 갖는다. 이 표시로 정한 군의 모든 원소에 대하여 그것이 $\overline{a}^{\,k}\,\overline{b}^{\,l}$인 정수의 순서쌍 $(k, l)$이 정확히 하나 있다.
4. (유한 순환군이 들어 있는 직곱) $m$, $n$이 자연수라 하자.
   - (i) $\mathbb{Z}_m \times \mathbb{Z}_n$은 $a$에서 $([1], [0])$, $b$에서 $([0], [1])$을 값으로 하는 함수로 표시
     $$
     \begin{aligned}
     \langle a, b \mid{} &a^m = 1,\ b^n = 1, \\
     &ab = ba \rangle
     \end{aligned}
     $$
     를 갖는다. 이 표시로 정한 군의 원소는 $0 \le k \le m - 1$, $0 \le l \le n - 1$인 정수 $k$, $l$에 대한 $\overline{a}^{\,k}\,\overline{b}^{\,l}$이고, 이 $mn$개는 서로 다르다.
   - (ii) $\mathbb{Z}_m \times \mathbb{Z}$는 $a$에서 $([1], 0)$, $b$에서 $([0], 1)$을 값으로 하는 함수로 표시 $\langle a, b \mid a^m = 1,\ ab = ba \rangle$를 갖는다.
:::

:::english
The presentation $\langle S \mid R \rangle$, the class $\overline{g}$, a relation "$u = v$" and "has a presentation via $\varphi$" are as in the entry on groups given by generators and relations. $\mathbb{Z}$ and $\mathbb{Z}_n$ are the additive groups $(\mathbb{Z}, +)$ and $(\mathbb{Z}_n, +)$; cyclic groups and their generators, the order of an element and the direct product $G_1 \times G_2$ are as in the corresponding entries. $F(S)$ and $\kappa_S$ are as in the entry on free groups. "$st = ts$" is the relation given by the element $sts^{-1}t^{-1}$.

(1) (Cyclic groups) (i) If $n$ is a natural number, then $\mathbb{Z}_n$ has the presentation $\langle a \mid a^n = 1 \rangle$ via the function with value $[1]$ at $a$. The elements of $\langle a \mid a^n = 1 \rangle$ are the $\overline{a}^{\,k}$ for integers $k$ with $0 \le k \le n - 1$, and these $n$ elements are distinct. In particular $\operatorname{ord}(\overline{a}) = n$. (ii) $\mathbb{Z}$ has the presentation $\langle a \mid \ \rangle$ via the function with value $1$ at $a$. Since $a^0 = \varepsilon$, $\langle a \mid a^0 = 1 \rangle$ is the same group as $\langle a \mid \ \rangle$. (iii) Let $G$ be a cyclic group and $g$ a generator of $G$. Via the function with value $g$ at $a$, $G$ has the presentation $\langle a \mid a^n = 1 \rangle$ if $G$ is finite and $n = |G|$, and the presentation $\langle a \mid \ \rangle$ if $G$ is infinite.

(2) (Presentation of a direct product) Let $S_1$, $S_2$ be sets with $S_1 \cap S_2 = \emptyset$ and let $R_1 \subseteq F(S_1)$, $R_2 \subseteq F(S_2)$. For $i = 1, 2$ let $G_i$ be a group with identity $e_i$ having the presentation $\langle S_i \mid R_i \rangle$ via $\varphi_i : S_i \to G_i$. Put $S = S_1 \cup S_2$ and let $C$ be the set of the elements $\kappa_S(s)\kappa_S(t)\kappa_S(s)^{-1}\kappa_S(t)^{-1}$ with $s \in S_1$, $t \in S_2$, that is, the set of all relations "$st = ts$" with $s \in S_1$, $t \in S_2$. Then $G_1 \times G_2$ has the presentation $\langle S \mid R_1 \cup R_2 \cup C \rangle$ via the function with value $(\varphi_1(s), e_2)$ at $s \in S_1$ and $(e_1, \varphi_2(t))$ at $t \in S_2$.

(3) ($\mathbb{Z} \times \mathbb{Z}$) $\mathbb{Z} \times \mathbb{Z}$ has the presentation $\langle a, b \mid ab = ba \rangle$ via the function with value $(1, 0)$ at $a$ and $(0, 1)$ at $b$. For every element of the group given by this presentation there is exactly one ordered pair $(k, l)$ of integers such that the element is $\overline{a}^{\,k}\,\overline{b}^{\,l}$.

(4) (Direct products involving finite cyclic groups) Let $m$, $n$ be natural numbers. (i) $\mathbb{Z}_m \times \mathbb{Z}_n$ has the presentation $\langle a, b \mid a^m = 1,\ b^n = 1,\ ab = ba \rangle$ via the function with value $([1], [0])$ at $a$ and $([0], [1])$ at $b$. The elements of the group given by this presentation are the $\overline{a}^{\,k}\,\overline{b}^{\,l}$ for integers $k$, $l$ with $0 \le k \le m - 1$, $0 \le l \le n - 1$, and these $mn$ elements are distinct. (ii) $\mathbb{Z}_m \times \mathbb{Z}$ has the presentation $\langle a, b \mid a^m = 1,\ ab = ba \rangle$ via the function with value $([1], 0)$ at $a$ and $([0], 1)$ at $b$.
:::

## 직관

표시로 정한 군이 어떤 군인지 알아내는 일은 두 부분으로 나뉩니다. 하나는 관계를 써서 모든 원소를 정해진 모양으로 고치는 것입니다. $a^n = 1$이 있으면 $\overline{a}$의 지수를 $0$부터 $n - 1$까지로 줄일 수 있으므로 원소는 많아야 $n$개입니다. 그러나 이것만으로는 원소가 정말 $n$개인지 알 수 없습니다. 적어 놓은 관계에서 뜻밖의 등식이 더 따라 나올 수도 있기 때문입니다.

다른 하나는 그 원소들이 서로 다르다는 것을 보이는 일이고, 여기에는 이미 아는 군을 씁니다. 관계를 지키는 함수를 하나 정해 아는 군으로 가는 준동형을 만들고, 두 원소의 값이 다르면 두 원소도 다르다고 말합니다. $\mathbb{Z}_n$에서 $[0], \dots, [n-1]$이 서로 다르다는 사실이 (1)의 (i)의 뒤 절반을 맡습니다.

(2)는 두 군을 나란히 놓고 "양쪽의 원소는 서로 교환된다"고만 약속한 것이 직곱이라는 말입니다. 생성원끼리 교환된다고만 적어도 두 군의 모든 원소가 서로 교환됩니다. $G_1$과 $G_2$ 안에서는 교환되지 않는 원소가 있어도 됩니다.

## 증명

:::idea
(1)에서는 원소를 $\overline{a}^{\,k}$ 꼴로 줄이고 $\mathbb{Z}_n$으로 보내 구별합니다. (2)에서는 표시에서 직곱으로 가는 준동형과 직곱에서 표시로 가는 준동형을 각각 만들어 서로 역인지 확인합니다. 두 번째 준동형이 곱을 지키려면 두 군의 상이 서로 교환되어야 하고, 이것은 생성원에서의 교환 관계를 두 번 넓혀 얻습니다. (3)과 (4)는 (2)에 (1)을 넣은 것입니다.
:::

:::hint
(2)에서 $t \in S_2$ 하나를 고정하고, $\overline{t}$와 교환되는 원소 전체를 생각해 보세요. 이것은 부분군입니다. $S_1$의 생성원의 류는 이 부분군에 들어가나요?
:::

:::proof
"표시의 ($n$)"은 [[group-presentation|생성원과 관계로 정한 군]]의 번호이다. 군 $G$가 $\varphi$로 어떤 표시를 갖고 $\theta : G \to H$가 [[group-isomorphism|동형사상]]이면 $H$는 $\theta \circ \varphi$로 같은 표시를 갖는다. $\varphi$가 표시에서 정하는 동형사상을 $f$라 하면 $\theta \circ f$는 생성원의 류 $\overline{s}$를 $\theta(\varphi(s))$로 보내는 동형사상이고, 표시의 (4)와 (3)에 의해 이것이 $\theta \circ \varphi$가 표시에서 정하는 준동형이기 때문이다. 이것을 "옮기기"라 부르자.

**(1)** (i) $P = \langle a \mid a^n = 1 \rangle$이라 하자. 표시의 (2)에 의해 $P = \langle \{\overline{a}\} \rangle$이므로 모든 원소는 정수 $k$에 대한 $\overline{a}^{\,k}$이다([[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (3)). [[division-theorem|나눗셈 정리]]에 의해 $k = nq + r$, $0 \le r \le n - 1$인 정수 $q$, $r$가 있고, $\overline{a}^{\,n}$은 항등원이므로 [[laws-of-exponents|지수법칙]]의 (1)과 (2)에 의해 $\overline{a}^{\,k} = \overline{a}^{\,r}$이다. 곧 $P$의 원소는 $\overline{a}^{\,0}, \dots, \overline{a}^{\,n-1}$뿐이다.

$\mathbb{Z}_n$에서 $n \cdot [1] = [n] = [0]$이므로([[power-in-a-group|군의 거듭제곱]]의 (7)) $a$에서의 값이 $[1]$인 함수는 관계를 지키고, 표시의 (3)에 의해 모든 정수 $k$에서 $f(\overline{a}^{\,k}) = [k]$인 준동형 $f : P \to \mathbb{Z}_n$이 있다. $[0], \dots, [n-1]$은 서로 다르고 $\mathbb{Z}_n$의 모든 원소이므로([[integers-modulo-n|법 n의 정수]]의 (1)), $\overline{a}^{\,0}, \dots, \overline{a}^{\,n-1}$은 서로 다르고 $f$는 전단사이다. 따라서 $f$는 동형사상이다. $1 \le k \le n - 1$이면 $\overline{a}^{\,k}$은 항등원이 아니므로 $\operatorname{ord}(\overline{a}) = n$이다.

(ii) 표시의 (7)에 의해 $\overline{g}$를 $g$로 보내는 동형사상 $\langle a \mid \ \rangle \to F(\{a\})$가 있고, 자유군의 (9)의 (ii)에 의해 $a^k$을 $k$로 보내는 동형사상 $F(\{a\}) \to \mathbb{Z}$가 있다. 합성은 $\overline{a}$를 $1$로 보내는 동형사상이므로 표시의 (4)와 (3)에 의해 $a$에서의 값이 $1$인 함수가 정하는 준동형이다. $\operatorname{Ncl}_{F(\{a\})}(\{\varepsilon\}) = \operatorname{Ncl}_{F(\{a\})}(\emptyset)$이므로([[normal-closure|정규닫힘]]의 (8)) 뒷말이 성립한다.

(iii) $G$가 유한군이면 $[k]$를 $g^k$으로 보내는 동형사상 $\mathbb{Z}_n \to G$가, 무한군이면 $k$를 $g^k$으로 보내는 동형사상 $\mathbb{Z} \to G$가 있다([[classification-of-cyclic-groups|순환군의 분류]]의 (2), (1)과 [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (5)). (i), (ii)를 이 동형사상으로 옮기면 된다.

**(2)** $P = \langle S \mid R_1 \cup R_2 \cup C \rangle$이라 하고 진술의 함수를 $\varphi : S \to G_1 \times G_2$라 하자.

*표시에서 직곱으로.* $G_1$에서 $G_1 \times G_2$로 가는 준동형 $\iota_1(x) = (x, e_2)$에 대하여 $\varphi|_{S_1} = \iota_1 \circ \varphi_1$이다. [[universal-property-of-free-groups|자유군의 보편 성질]]의 (3)의 (ii)와 (i)에 의해 $r \in R_1$이면 $\widehat{\varphi}(r) = \iota_1(\widehat{\varphi_1}(r)) = (e_1, e_2)$이다. $r \in R_2$일 때도 같다. $s \in S_1$, $t \in S_2$이면
$$
\begin{aligned}
&(\varphi_1(s), e_2)(e_1, \varphi_2(t)) \\
&\quad = (\varphi_1(s), \varphi_2(t)) \\
&\quad = (e_1, \varphi_2(t))(\varphi_1(s), e_2)
\end{aligned}
$$
이므로 $\varphi$는 관계 "$st = ts$"도 지킨다. 표시의 (3)에 의해 $\varphi$가 표시에서 정하는 준동형 $f : P \to G_1 \times G_2$가 있다.

*직곱에서 표시로.* [[changing-a-presentation|표시를 바꾸는 방법]]의 (6)의 (i)과 (2)에 의해, $i = 1, 2$에서 모든 $s \in S_i$를 $j_i(\varphi_i(s)) = \overline{s}$로 만족시키는 준동형 $j_i : G_i \to \langle S \mid R_1 \cup R_2 \rangle \to P$가 있다. $j_1(G_1)$의 원소와 $j_2(G_2)$의 원소가 교환됨을 보이자. $t \in S_2$라 하자. $P$에서 $\overline{t}$와 교환되는 원소 전체는 부분군이고([[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 (1)) $C$의 관계 때문에 모든 $\overline{s}$($s \in S_1$)를 포함한다. $\varphi_1(S_1)$이 $G_1$을 생성하므로 이 부분군은 $j_1(G_1)$을 포함한다. 이제 $x \in j_1(G_1)$이라 하자. $x$와 교환되는 원소 전체는 부분군이고 방금 본 것에 의해 모든 $\overline{t}$($t \in S_2$)를 포함하므로 $j_2(G_2)$를 포함한다.

$h(x, y) = j_1(x)j_2(y)$로 함수 $h : G_1 \times G_2 \to P$를 정하면
$$
\begin{aligned}
&j_1(xx')j_2(yy') \\
&\quad = j_1(x)j_1(x')j_2(y)j_2(y') \\
&\quad = j_1(x)j_2(y)j_1(x')j_2(y')
\end{aligned}
$$
이므로 $h$는 준동형이다.

*서로 역이다.* $s \in S_1$이면 $h(f(\overline{s})) = h(\varphi_1(s), e_2) = \overline{s}$이고 $t \in S_2$이면 $h(f(\overline{t})) = \overline{t}$이다. $P$는 생성원의 류로 생성되므로 $h \circ f$는 항등함수이다(생성한 부분군의 (7)). $f \circ h$는 $(\varphi_1(s), e_2)$와 $(e_1, \varphi_2(t))$를 그대로 둔다. $\varphi_i(S_i)$가 $G_i$를 생성하므로 이 원소들이 생성하는 부분군은 $G_1 \times \{e_2\}$와 $\{e_1\} \times G_2$를 포함하고, $(x, y) = (x, e_2)(e_1, y)$이므로 $G_1 \times G_2$ 전체이다. 따라서 $f \circ h$도 항등함수이고 $f$는 동형사상이다.

**(3)** (2)에서 $S_1 = \{a\}$, $S_2 = \{b\}$, $R_1 = R_2 = \emptyset$으로 두고 (1)의 (ii)를 쓰면 첫 문장을 얻는다. 이때의 동형사상은 $\overline{a}^{\,k}\,\overline{b}^{\,l}$을 $k \cdot (1, 0) + l \cdot (0, 1) = (k, l)$로 보내므로 뒷말이 성립한다.

**(4)** (2)에서 $S_1 = \{a\}$, $S_2 = \{b\}$로 두고 $a$의 쪽에는 (1)의 (i)을, $b$의 쪽에는 (i)에서는 (1)의 (i)을, (ii)에서는 (1)의 (ii)를 쓴다. (i)의 동형사상은 $\overline{a}^{\,k}\,\overline{b}^{\,l}$을 $([k], [l])$로 보내고, $0 \le k \le m - 1$, $0 \le l \le n - 1$일 때 이 값들은 서로 다르며 $\mathbb{Z}_m \times \mathbb{Z}_n$의 모든 원소이다.
:::

## 예시와 반례

:::example[교환 관계로 글자 모으기]
$\langle a, b \mid ab = ba \rangle$에서 $b^2ab^{-1}a^2$의 류를 정리해 봅시다. 관계는 $\overline{a}$와 $\overline{b}$가 교환된다는 것뿐이고, 그러면 두 원소의 거듭제곱끼리도 교환되므로 $\overline{a}$를 앞으로 모으면 $\overline{a}^{\,3}\,\overline{b}$입니다. (3)의 동형에서 $(3, 1)$에 해당합니다. $a^3b$, $aba^2$, $ba^3$은 $F(\{a, b\})$에서 서로 다른 원소이지만 류는 모두 $\overline{a}^{\,3}\,\overline{b}$입니다.
:::

:::example[생성원 둘로 적은 순환군]
$\langle a, b \mid a^2 = 1,\ b^3 = 1,\ ab = ba \rangle$는 (4)에 의해 $\mathbb{Z}_2 \times \mathbb{Z}_3$과 동형이고, $\gcd(2, 3) = 1$이므로 [[direct-product-of-cyclic-groups|순환군의 직곱]]의 (3)에 의해 $\mathbb{Z}_6$과 동형입니다. 따라서 (1)의 $\langle c \mid c^6 = 1 \rangle$과 동형입니다. $c$를 $\overline{a}\,\overline{b}$로 보내면 $\overline{c}^{\,3}$은 $\overline{a}^{\,3}\,\overline{b}^{\,3} = \overline{a}$로, $\overline{c}^{\,4}$는 $\overline{a}^{\,4}\,\overline{b}^{\,4} = \overline{b}$로 갑니다. 생성원의 개수와 관계의 개수가 달라도 같은 모양의 군일 수 있습니다.
:::

:::example[자명한 군의 표시]
$\langle a, b \mid aba^{-1} = b^2,\ bab^{-1} = a^2 \rangle$는 언뜻 큰 군처럼 보입니다. 이 군에서 $x = \overline{a}$, $y = \overline{b}$라 합시다. 첫 관계의 오른쪽에 $y^{-1}$을 곱하면 $xyx^{-1}y^{-1} = y$이고, 둘째 관계의 오른쪽에 $x^{-1}$을 곱하면 $yxy^{-1}x^{-1} = x$입니다. 두 왼쪽은 서로 역원이므로 $x = y^{-1}$입니다. 그러면 $x$와 $y$는 교환되고, 첫 관계는 $y = y^2$이 되어 $y$는 항등원이고 $x$도 항등원입니다. 따라서 원소가 하나뿐인 군입니다. 관계만 보고 군의 크기를 짐작하기는 어렵습니다.
:::

:::counterexample[교환 관계를 빼고 적은 표시]
$\langle a, b \mid a^2 = 1,\ b^2 = 1 \rangle$은 $\mathbb{Z}_2 \times \mathbb{Z}_2$의 표시가 아닙니다. $a$를 $(1\ 2)$로, $b$를 $(2\ 3)$으로 보내는 함수 $\{a, b\} \to S_3$은 두 관계를 지키는데, $(1\ 2)(2\ 3) = (1\ 2\ 3)$과 $(2\ 3)(1\ 2) = (1\ 3\ 2)$는 다릅니다. 그래서 $\overline{a}$와 $\overline{b}$는 교환되지 않고 이 군은 아벨군이 아닙니다. (2)에서 $C$는 $R_1 \cup R_2$에서 저절로 따라 나오지 않습니다.
:::

## 확인 질문

:::check[$n$이 자연수일 때 $\langle a \mid a^{-n} = 1 \rangle$은 어떤 군인가?]
$a^{-n} = (a^n)^{-1}$이므로 이 관계는 "$1 = a^n$"과 같은 말이고, [[changing-a-presentation|표시를 바꾸는 방법]]의 (1)의 (ii)에 의해 $\langle a \mid a^n = 1 \rangle$과 같은 군이고, (1)에 의해 $\mathbb{Z}_n$과 동형입니다. $n = 1$이면 원소가 하나인 군입니다.
:::

:::check[$\langle a, b \mid ab = ba,\ a = b^3 \rangle$은 어떤 군과 동형인가?]
표시를 바꾸는 방법의 (4)로 $a$를 지우면 첫 관계 $aba^{-1}b^{-1}$은 $b^3bb^{-3}b^{-1} = \varepsilon$이 되어 없어지고 $\langle b \mid \ \rangle$이 남습니다. (1)의 (ii)에 의해 $\mathbb{Z}$와 동형입니다. $\overline{a}$는 $3$에, $\overline{b}$는 $1$에 해당합니다.
:::
