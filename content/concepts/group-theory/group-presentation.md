---
title: 생성원과 관계로 정한 군
title_en: Group Presentation
aliases: [군의 표시, 표시의 보편 성질, 유한 표시, 생성원과 관계, group presentation, generators and relations, finitely presented group]
kind: definition
field: group-theory
msc: ["20F05"]
level: undergrad
summary: 집합 S 의 원소를 생성원으로 삼고 자유군 F(S) 의 부분집합 R 의 원소를 모두 항등원으로 만든 몫군을 표시 ⟨S | R⟩ 라 한다. 이 군에서 나가는 준동형은 R 의 관계를 지키는 S 위의 함수와 하나씩 대응한다. S 의 서로 다른 원소가 이 군에서 같아질 수 있다. 어떤 군이 표시를 갖는다는 말의 뜻과 유한 표시를 정한다.
requires: [set, subset, function, injective-surjective-bijective, inverse-function, function-composition, finite-set, group, group-basic-properties, power-in-a-group, number-groups, subgroup, normal-subgroup, quotient-group, canonical-homomorphism, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, first-isomorphism-theorem, homomorphism-through-a-quotient, finite-product-in-a-group, subgroup-generated-by-a-subset, symmetric-group, cycle-permutation, free-group, universal-property-of-free-groups, normal-closure]
sources:
  - ref: macdonald-modern-algebra
    loc: "Cyclic Groups 절의 소절 Uniqueness of Cyclic Groups 의 remark, source/main.ptx:4684–4688; Presentations 절의 소절 What is a Presentation?, Definition 'Presentation' (def-presentation), source/main.ptx:6537–6544, 뒤의 두 예, 6546–6562, Theorem 'UMP of a Presentation' (thm-ump-presentation)과 뒤의 설명과 예, 6564–6598"
    checked: original
    note: "소절 Uniqueness of Cyclic Groups 의 remark 는 순환군이 관계 x^n = e 하나이거나 관계가 없는 표시를 갖고, 순환군에서 나가는 준동형이 (3)의 특수한 경우라고 적는다. 출처의 정의는 R ⊆ F(A) 에 대한 몫군 F(A)/⟨R⟩^N 이고, 관계를 r = e 꼴로도 쓴다. 출처의 정리는 (3)에서 관계를 지키는 함수가 준동형 하나로 늘어난다는 방향이고, 증명은 존재를 보인다. 뒤의 예는 정이면체군에서 행렬군으로 가는 준동형을 관계 셋만 확인해 만든다. 예시 '삼차 대칭군으로 가는 준동형 세기'는 같은 방법으로 준동형의 개수를 센다."
  - ref: mathlib4-free-groups
    loc: "PresentedGroup.lean:36–105 (정의, mk, of, map, mk_eq_one_iff, one_of_mem, mk_eq_mk_of_mul_inv_mem), 107–136 (closure_range_of, generated_by), 138–180 (toGroup, toGroup.of, toGroup.unique, ext)"
    checked: original
    note: "정의는 자유군을 normalClosure rels 로 나눈 몫이다. mk_eq_one_iff 와 mk_eq_mk_of_mul_inv_mem 이 (1), closure_range_of 가 (2), toGroup 과 toGroup.unique 가 (3)의 존재와 유일성, map 이 (8)에 해당한다. map 의 가정은 관계가 관계로 간다는 것이고, (8)은 관계가 정규닫힘 안으로 간다는 것만 가정한다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "4.1절, p. 14 (매듭의 군); 7절의 Example 7.13, p. 23; 4절의 Example 4.2, p. 10"
    checked: original
    note: "4.1절은 서로소인 두 자연수 m, n 이 정하는 매듭의 여공간의 기본군으로 표시 ⟨a, b | a^m = b^n⟩ 를 얻고, Example 7.13 은 서로소라는 가정 없이 다른 공간의 기본군으로 같은 표시를 얻는다. 확인 질문의 표시는 m = 2, n = 3 인 경우이다. Example 4.2 는 위수가 2, 3 인 두 순환군의 자유곱이 PSL(2, ℤ) 라고 증명 없이 적는다. 그 자유곱은 표시 ⟨a, b | a², b³⟩ 으로 정한 군이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$S$가 집합이고 공집합이어도 된다고 하자. 자유군 $F(S)$와 그 항등원 $\varepsilon$, 함수 $\kappa_S : S \to F(S)$는 [[free-group|자유군]]의 것이고, 함수 $\varphi : S \to G$가 정하는 준동형 $\widehat{\varphi} : F(S) \to G$는 [[universal-property-of-free-groups|자유군의 보편 성질]]의 것이다. $\operatorname{Ncl}$은 [[normal-closure|정규닫힘]], $\langle X \rangle$와 "생성한다"는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 것이다.

**표시.** $R$이 $F(S)$의 부분집합이라 하자. 몫군
$$
\langle S \mid R \rangle = F(S)/\operatorname{Ncl}_{F(S)}(R)
$$
을 $S$와 $R$로 정한 **표시**(presentation)라 한다. $S$의 원소를 이 표시의 **생성원**(generator), $R$의 원소를 이 표시의 **관계**(relation)라 한다. $g \in F(S)$가 이 군에서 나타내는 원소를
$$
\overline{g} = g\operatorname{Ncl}_{F(S)}(R)
$$
로 쓰고 $g$의 **류**라 한다. $s \in S$이면 $\overline{\kappa_S(s)}$를 $\overline{s}$로 줄여 쓴다. $s$에서의 값이 $\overline{s}$인 함수 $S \to \langle S \mid R \rangle$을 이 표시의 **표준 함수**라 한다. $\langle S \mid R \rangle$의 항등원은 $\overline{\varepsilon}$이다. (여기서 표시는 군을 생성원과 관계로 적는 것의 이름이다. 가군을 생성원과 관계로 적는 것은 이 사이트에서 제시라 하고, 이 항목의 표시와는 다른 정의이다.)

**적는 법.** 집합의 중괄호는 생략한다. $S = \{a, b\}$이고 $R = \{r_1, r_2\}$이면 $\langle a, b \mid r_1, r_2 \rangle$로 쓰고, $R = \emptyset$이면 $\langle S \mid \ \rangle$로 쓴다. 이렇게 늘어놓은 생성원의 글자는 서로 다른 원소를 뜻한다. $u, v \in F(S)$일 때, 관계의 자리에 적은 "$u = v$"는 원소 $uv^{-1} \in F(S)$를 뜻한다. 곧 "$u = v$"가 관계라는 말은 $uv^{-1} \in R$이라는 말이다. 이것은 $F(S)$에서 $u$와 $v$가 같다는 주장이 아니다. "$u = 1$"은 $v = \varepsilon$인 경우, 곧 원소 $u$이다. $u$와 $v$는 $s_1^{\delta_1} \cdots s_n^{\delta_n}$ 꼴로 적고, 이 곱은 줄인 꼴이 아니어도 된다.

$G$가 군이고 $e_G$가 그 항등원이라 하자. 함수 $\varphi : S \to G$가 **$R$의 관계를 지킨다**는 것은 정확히 모든 $r \in R$에서 $\widehat{\varphi}(r) = e_G$일 때이다. 관계 "$u = v$"에 대한 조건은 $\widehat{\varphi}(u) = \widehat{\varphi}(v)$이다.

다음이 성립한다.

1. (같은 류) $u, v \in F(S)$에 대하여 $\overline{u} = \overline{v}$인 것은 정확히 $uv^{-1} \in \operatorname{Ncl}_{F(S)}(R)$일 때이다. 따라서 $r \in R$이면 $\overline{r} = \overline{\varepsilon}$이고, "$u = v$"가 관계이면 $\overline{u} = \overline{v}$이다. $u$와 $v$의 류의 곱과 역원은 $\overline{u}\,\overline{v} = \overline{uv}$, $\overline{u}^{\,-1} = \overline{u^{-1}}$이다.
2. (생성) $\{\overline{s} : s \in S\}$는 $\langle S \mid R \rangle$을 생성한다. $\langle S \mid R \rangle$의 모든 원소는 정수 $n \ge 0$과 $s_i \in S$, $\delta_i \in \{1, -1\}$에 대한 곱 $\overline{s_1}^{\,\delta_1} \cdots \overline{s_n}^{\,\delta_n}$이다.
3. (보편 성질) $\varphi : S \to G$가 함수이면, 모든 $s \in S$에서 $f(\overline{s}) = \varphi(s)$인 준동형 $f : \langle S \mid R \rangle \to G$가 있는 것은 정확히 $\varphi$가 $R$의 관계를 지킬 때이다. 그때 이런 $f$는 하나뿐이고, 모든 $g \in F(S)$에서 $f(\overline{g}) = \widehat{\varphi}(g)$이다. 이 $f$를 **$\varphi$가 표시에서 정하는 준동형**이라 한다. 그 상은 $\langle \varphi(S) \rangle$이고, $f$가 단사인 것은 정확히 $\operatorname{Ker} \widehat{\varphi} = \operatorname{Ncl}_{F(S)}(R)$일 때이다.
4. (모든 준동형) 준동형 $f : \langle S \mid R \rangle \to G$마다 $s$에서의 값이 $f(\overline{s})$인 함수 $S \to G$는 $R$의 관계를 지킨다. $f$에 이 함수를 대응시키는 것은 준동형 $\langle S \mid R \rangle \to G$ 전체의 집합에서 $R$의 관계를 지키는 함수 $S \to G$ 전체의 집합으로의 전단사이다.
5. (표준 함수는 단사가 아닐 수 있다) $s, t \in S$에 대하여 $\overline{s} = \overline{t}$인 것은 정확히 $\kappa_S(s)\kappa_S(t)^{-1} \in \operatorname{Ncl}_{F(S)}(R)$일 때이다. $s \ne t$여도 그럴 수 있다. 예컨대 $\langle a, b \mid a = b \rangle$에서는 $\overline{a} = \overline{b}$이고, 이 군은 $(\mathbb{Z}, +)$와 동형이다. $\overline{s} = \overline{\varepsilon}$일 수도 있다. 뜻이 분명하면 $\overline{g}$를 $g$로 줄여 쓰지만, 그때 "$s = t$"가 $S$에서의 등식인지 $\langle S \mid R \rangle$에서의 등식인지 밝힌다.
6. (표시를 갖는다) 함수 $\varphi : S \to G$에 대하여 다음 두 조건은 서로 동치이다.
   - (i) $\varphi$는 $R$의 관계를 지키고, $\varphi$가 표시에서 정하는 준동형 $\langle S \mid R \rangle \to G$는 동형사상이다.
   - (ii) $\varphi(S)$는 $G$를 생성하고 $\operatorname{Ker} \widehat{\varphi} = \operatorname{Ncl}_{F(S)}(R)$이다.

   이때 $G$가 **$\varphi$로 표시 $\langle S \mid R \rangle$을 갖는다**고 한다. $G$가 **표시 $\langle S \mid R \rangle$을 갖는다**는 것은 정확히 그런 함수 $\varphi$가 있을 때이고, 이것은 $G \cong \langle S \mid R \rangle$이라는 것과 같다. $S$와 $R$이 [[finite-set|유한집합]]이면 $\langle S \mid R \rangle$을 **유한 표시**라 하고, 어떤 유한 표시를 갖는 군을 **유한 표시를 갖는 군**(finitely presented group)이라 한다.
7. (두 극단) $R \subseteq \{\varepsilon\}$이면 $\langle S \mid R \rangle = F(S)/\{\varepsilon\}$이고, $\overline{g}$를 $g$로 보내는 함수는 $\langle S \mid R \rangle$에서 $F(S)$로의 동형사상이다. $S = \emptyset$이거나 $\kappa_S(S) \subseteq R$이면 $\langle S \mid R \rangle$은 원소가 하나인 군이다.
8. (표시에서 표시로) $T$가 집합이고 $Q \subseteq F(T)$이며, 함수 $\varphi : S \to F(T)$가 모든 $r \in R$에서 $\widehat{\varphi}(r) \in \operatorname{Ncl}_{F(T)}(Q)$를 만족하면, 모든 $g \in F(S)$에서 $f(\overline{g}) = \overline{\widehat{\varphi}(g)}$인 준동형 $f : \langle S \mid R \rangle \to \langle T \mid Q \rangle$가 정확히 하나 있다. 왼쪽의 류는 $\langle S \mid R \rangle$에서, 오른쪽의 류는 $\langle T \mid Q \rangle$에서 만든다.
:::

:::english
Let $S$ be a set, possibly empty. The free group $F(S)$, its identity $\varepsilon$ and the function $\kappa_S : S \to F(S)$ are as in the entry on free groups, and the homomorphism $\widehat{\varphi} : F(S) \to G$ determined by a function $\varphi : S \to G$ is as in the entry on the universal property of free groups. $\operatorname{Ncl}$ is the normal closure, and $\langle X \rangle$ and "generates" are as in the entry on the subgroup generated by a subset.

**Presentations.** Let $R$ be a subset of $F(S)$. The quotient group $\langle S \mid R \rangle = F(S)/\operatorname{Ncl}_{F(S)}(R)$ is called the **presentation** given by $S$ and $R$. The elements of $S$ are the **generators** and the elements of $R$ the **relations** of this presentation. The element of this group represented by $g \in F(S)$ is written $\overline{g} = g\operatorname{Ncl}_{F(S)}(R)$ and called the **class** of $g$. For $s \in S$ we write $\overline{s}$ for $\overline{\kappa_S(s)}$. The function $S \to \langle S \mid R \rangle$ with value $\overline{s}$ at $s$ is the **canonical function** of the presentation. The identity of $\langle S \mid R \rangle$ is $\overline{\varepsilon}$. (Here "presentation" is the name for writing a group by generators and relations. Writing a module by generators and relations is a different definition, with a different name in Korean on this site.)

**Notation.** Set braces are omitted. If $S = \{a, b\}$ and $R = \{r_1, r_2\}$ we write $\langle a, b \mid r_1, r_2 \rangle$, and if $R = \emptyset$ we write $\langle S \mid \ \rangle$. Letters listed as generators in this way denote distinct elements. For $u, v \in F(S)$, "$u = v$" written in the place of a relation means the element $uv^{-1} \in F(S)$. That is, saying that "$u = v$" is a relation means $uv^{-1} \in R$. It does not assert that $u$ and $v$ are equal in $F(S)$. "$u = 1$" is the case $v = \varepsilon$, that is, the element $u$. We write $u$ and $v$ in the form $s_1^{\delta_1} \cdots s_n^{\delta_n}$, and this product need not be a reduced form.

Let $G$ be a group with identity $e_G$. A function $\varphi : S \to G$ **respects the relations in $R$** if and only if $\widehat{\varphi}(r) = e_G$ for all $r \in R$. For a relation "$u = v$" the condition is $\widehat{\varphi}(u) = \widehat{\varphi}(v)$.

The following hold.

(1) (Equal classes) For $u, v \in F(S)$ we have $\overline{u} = \overline{v}$ if and only if $uv^{-1} \in \operatorname{Ncl}_{F(S)}(R)$. Hence $\overline{r} = \overline{\varepsilon}$ for $r \in R$, and $\overline{u} = \overline{v}$ if "$u = v$" is a relation. Products and inverses of classes are $\overline{u}\,\overline{v} = \overline{uv}$ and $\overline{u}^{\,-1} = \overline{u^{-1}}$.

(2) (Generation) $\{\overline{s} : s \in S\}$ generates $\langle S \mid R \rangle$. Every element of $\langle S \mid R \rangle$ is a product $\overline{s_1}^{\,\delta_1} \cdots \overline{s_n}^{\,\delta_n}$ with an integer $n \ge 0$, $s_i \in S$ and $\delta_i \in \{1, -1\}$.

(3) (Universal property) If $\varphi : S \to G$ is a function, there is a homomorphism $f : \langle S \mid R \rangle \to G$ with $f(\overline{s}) = \varphi(s)$ for all $s \in S$ if and only if $\varphi$ respects the relations in $R$. In that case there is only one such $f$, and $f(\overline{g}) = \widehat{\varphi}(g)$ for all $g \in F(S)$. This $f$ is called the **homomorphism determined by $\varphi$ on the presentation**. Its image is $\langle \varphi(S) \rangle$, and $f$ is injective if and only if $\operatorname{Ker} \widehat{\varphi} = \operatorname{Ncl}_{F(S)}(R)$.

(4) (All homomorphisms) For every homomorphism $f : \langle S \mid R \rangle \to G$ the function $S \to G$ with value $f(\overline{s})$ at $s$ respects the relations in $R$. Assigning this function to $f$ is a bijection from the set of all homomorphisms $\langle S \mid R \rangle \to G$ to the set of all functions $S \to G$ respecting the relations in $R$.

(5) (The canonical function need not be injective) For $s, t \in S$ we have $\overline{s} = \overline{t}$ if and only if $\kappa_S(s)\kappa_S(t)^{-1} \in \operatorname{Ncl}_{F(S)}(R)$. This can happen even if $s \ne t$. For example $\overline{a} = \overline{b}$ in $\langle a, b \mid a = b \rangle$, and this group is isomorphic to $(\mathbb{Z}, +)$. It can also happen that $\overline{s} = \overline{\varepsilon}$. When the meaning is clear we write $g$ for $\overline{g}$, but then we say whether "$s = t$" is an equality in $S$ or in $\langle S \mid R \rangle$.

(6) (Having a presentation) For a function $\varphi : S \to G$ the following two conditions are equivalent: (i) $\varphi$ respects the relations in $R$, and the homomorphism $\langle S \mid R \rangle \to G$ determined by $\varphi$ is an isomorphism; (ii) $\varphi(S)$ generates $G$ and $\operatorname{Ker} \widehat{\varphi} = \operatorname{Ncl}_{F(S)}(R)$. In this case we say that $G$ **has the presentation $\langle S \mid R \rangle$ via $\varphi$**. $G$ **has the presentation $\langle S \mid R \rangle$** if and only if there is such a function $\varphi$, and this is the same as $G \cong \langle S \mid R \rangle$. If $S$ and $R$ are finite sets, $\langle S \mid R \rangle$ is called a **finite presentation**, and a group having some finite presentation is called **finitely presented**.

(7) (Two extremes) If $R \subseteq \{\varepsilon\}$, then $\langle S \mid R \rangle = F(S)/\{\varepsilon\}$, and the function sending $\overline{g}$ to $g$ is an isomorphism from $\langle S \mid R \rangle$ to $F(S)$. If $S = \emptyset$ or $\kappa_S(S) \subseteq R$, then $\langle S \mid R \rangle$ is a group with one element.

(8) (From presentation to presentation) Let $T$ be a set and $Q \subseteq F(T)$, and let $\varphi : S \to F(T)$ be a function with $\widehat{\varphi}(r) \in \operatorname{Ncl}_{F(T)}(Q)$ for all $r \in R$. Then there is exactly one homomorphism $f : \langle S \mid R \rangle \to \langle T \mid Q \rangle$ with $f(\overline{g}) = \overline{\widehat{\varphi}(g)}$ for all $g \in F(S)$. The class on the left is taken in $\langle S \mid R \rangle$ and the class on the right in $\langle T \mid Q \rangle$.
:::

## 직관

자유군 $F(S)$는 생성원 사이에 아무 약속도 없는 군입니다. 표시는 여기에 약속을 몇 개 더합니다. "$ab = ba$"나 "$a^2 = 1$"처럼 성립하기를 바라는 등식을 적으면, 그 등식과 군의 법칙에서 어쩔 수 없이 따라 나오는 것만 성립하는 군이 $\langle S \mid R \rangle$입니다. 관계를 $uv^{-1}$ 꼴의 원소로 적는 것은 등식 $u = v$가 군에서 $uv^{-1}$이 항등원이라는 말과 같기 때문입니다.

(3)이 표시를 쓰는 까닭입니다. 표시로 정한 군에서 다른 군으로 준동형을 만들려면 생성원의 값을 정하고 적어 놓은 관계가 그 값에서도 성립하는지만 보면 됩니다. 자유군에서는 확인할 것이 없었고 여기서는 관계만큼만 확인합니다.

조심할 점은 관계를 적으면 뜻하지 않은 등식까지 따라 나올 수 있다는 것입니다. 생성원 둘이 같아지거나 생성원이 항등원이 되기도 합니다. 그래서 두 원소가 다르다는 것을 보일 때는 흔히 두 원소를 다른 값으로 보내는 준동형을 하나 찾습니다. 관계만 들여다보아서는 알기 어려운 일이 많습니다. (5)의 예에서 $\overline{a}$가 항등원이 아니라는 것도 $\mathbb{Z}$로 가는 준동형으로 압니다.

## 성질의 증명

:::proof
$N = \operatorname{Ncl}_{F(S)}(R)$이라 하고, $\pi : F(S) \to \langle S \mid R \rangle$, $\pi(g) = \overline{g}$를 [[canonical-homomorphism|표준 준동형]]이라 하자. "정규닫힘의 ($n$)"은 [[normal-closure|정규닫힘]], "보편 성질의 ($n$)"은 [[universal-property-of-free-groups|자유군의 보편 성질]]의 번호이다.

관계 "$u = v$"에 대한 조건은 $\widehat{\varphi}(uv^{-1}) = \widehat{\varphi}(u)\widehat{\varphi}(v)^{-1}$이 $e_G$라는 것이므로 $\widehat{\varphi}(u) = \widehat{\varphi}(v)$와 같다.

**(1)** $\operatorname{Ker} \pi = N$이므로(표준 준동형의 (2)) 첫 문장은 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (2)이다. $R \subseteq N$이므로(정규닫힘의 (1)) 둘째 문장이 따른다. 마지막 문장은 [[quotient-group|몫군]]의 (2)이다.

**(2)** $\pi$는 전사이고 [[free-group|자유군]]의 (3)의 (ii)에 의해 $F(S)$의 모든 원소는 $s_1^{\delta_1} \cdots s_n^{\delta_n}$ 꼴이다. 준동형 $\pi$는 이것을 $\overline{s_1}^{\,\delta_1} \cdots \overline{s_n}^{\,\delta_n}$으로 보낸다([[finite-product-in-a-group|군의 유한 곱]]의 (7)). 따라서 $\{\overline{s} : s \in S\}$는 $\langle S \mid R \rangle$을 생성한다.

**(3)** $f$가 진술의 준동형이면 $f \circ \pi$는 준동형이고 $f \circ \pi \circ \kappa_S = \varphi$이므로 보편 성질의 (1)에 의해 $f \circ \pi = \widehat{\varphi}$이다. 그러므로 모든 $g$에서 $f(\overline{g}) = \widehat{\varphi}(g)$이고, $\pi$가 전사이므로 $f$는 하나뿐이며, $r \in R$이면 $\widehat{\varphi}(r) = f(\overline{\varepsilon}) = e_G$이므로 $\varphi$는 $R$의 관계를 지킨다. 거꾸로 $\varphi$가 $R$의 관계를 지키면 $R \subseteq \operatorname{Ker} \widehat{\varphi}$이므로, 정규닫힘의 (3)에 의해 $\overline{g}$를 $\widehat{\varphi}(g)$로 보내는 준동형 $f$가 있고 $f(\overline{s}) = \widehat{\varphi}(\kappa_S(s)) = \varphi(s)$이다. [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (2)에 의해 $f$의 상은 $\widehat{\varphi}$의 상이고, 이것은 보편 성질의 (2)의 (i)에 의해 $\langle \varphi(S) \rangle$이다. 같은 항목의 (2)에 의해 $f$가 단사인 것은 정확히 $\operatorname{Ker} \widehat{\varphi} = N$일 때이다.

**(4)** $f$가 준동형이고 $\varphi(s) = f(\overline{s})$이면 (3)에 의해 $\varphi$는 $R$의 관계를 지킨다. 대응이 단사라는 것은 (3)의 유일성이고 전사라는 것은 (3)의 존재이다.

**(5)** 첫 문장은 (1)이다. $S = \{a, b\}$, $a \ne b$, $R = \{ab^{-1}\}$이라 하자. (1)에 의해 $\overline{a} = \overline{b}$이다. $\varphi(a) = \varphi(b) = 1$인 함수 $\varphi : S \to \mathbb{Z}$는 $\widehat{\varphi}(ab^{-1}) = 1 - 1 = 0$이므로 관계를 지키고, (3)의 준동형 $f : \langle S \mid R \rangle \to \mathbb{Z}$가 있다. (2)에 의해 $\langle S \mid R \rangle$은 $\{\overline{a}\}$로 생성되므로 그 모든 원소는 $\overline{a}^{\,k}$ 꼴이고($k \in \mathbb{Z}$), $f(\overline{a}^{\,k}) = k$이다. 따라서 $f$는 전단사이고 동형사상이다. $\overline{s} = \overline{\varepsilon}$인 예는 (7)의 마지막 문장이 준다.

**(6)** (3)에 의해, $\varphi$가 $R$의 관계를 지킬 때 그 준동형이 전사인 것은 정확히 $\langle \varphi(S) \rangle = G$일 때이고 단사인 것은 정확히 $\operatorname{Ker} \widehat{\varphi} = N$일 때이다. (ii)를 가정하면 $R \subseteq N = \operatorname{Ker} \widehat{\varphi}$이므로 $\varphi$는 $R$의 관계를 지킨다. 그래서 (i)과 (ii)는 동치이다. 그런 $\varphi$가 있으면 $\langle S \mid R \rangle \cong G$이다. 거꾸로 동형사상 $f : \langle S \mid R \rangle \to G$가 있으면 $\varphi(s) = f(\overline{s})$로 두면 (4)와 (3)의 유일성에 의해 $f$는 $\varphi$가 표시에서 정하는 준동형이고 (i)이 성립한다. $\cong$은 [[group-isomorphism|군의 동형]]의 (2)에 의해 대칭이다.

**(7)** $R \subseteq \{\varepsilon\}$이면 정규닫힘의 (8)과 (5)의 (i)에 의해 $N = \{\varepsilon\}$이고, 나머지는 [[first-isomorphism-theorem|제1 동형 정리]]의 (4)의 (i)이다. $S = \emptyset$이면 (2)의 곱에서 $n = 0$뿐이므로 모든 원소가 $\overline{\varepsilon}$이다. $\kappa_S(S) \subseteq R$이면 (1)에 의해 모든 $\overline{s}$가 $\overline{\varepsilon}$이고 다시 (2)에 의해 모든 원소가 $\overline{\varepsilon}$이다.

**(8)** $\pi' : F(T) \to \langle T \mid Q \rangle$를 표준 준동형이라 하고 $\psi = \pi' \circ \varphi$라 하자. 보편 성질의 (3)의 (i)에 의해 $\widehat{\psi} = \pi' \circ \widehat{\varphi}$이다. $r \in R$이면 $\widehat{\varphi}(r) \in \operatorname{Ncl}_{F(T)}(Q)$이므로 $\widehat{\psi}(r)$은 항등원이고, $\psi$는 $R$의 관계를 지킨다. (3)을 $\psi$에 쓰면 $f(\overline{g}) = \widehat{\psi}(g) = \overline{\widehat{\varphi}(g)}$인 준동형 $f$가 정확히 하나 나온다.
:::

## 예시와 반례

:::example[삼차 대칭군으로 가는 준동형 세기]
$\langle a, b \mid a^2 = 1,\ b^3 = 1 \rangle$에서 $S_3$으로 가는 준동형은 몇 개일까요? (4)에 의해 $x^2 = e$, $y^3 = e$인 순서쌍 $(x, y) \in S_3 \times S_3$의 개수와 같습니다. $x$는 항등치환과 호환 셋으로 네 개, $y$는 항등치환과 길이 $3$인 순환치환 둘로 세 개이므로 준동형은 $4 \cdot 3 = 12$개입니다. $x = (1\ 2)$, $y = (1\ 2\ 3)$으로 정한 준동형은 $\langle \{x, y\} \rangle = S_3$이므로 전사입니다. 그래서 이 표시로 정한 군은 아벨군이 아닙니다. 군이 정확히 어떤 모양인지 몰라도 이만큼은 알 수 있습니다.
:::

:::example[지수가 다른 두 관계]
$\langle a \mid a^4 = 1,\ a^6 = 1 \rangle$에서는 $\overline{a}^{\,2} = \overline{a}^{\,6}(\overline{a}^{\,4})^{-1} = \overline{\varepsilon}$입니다. (2)에 의해 이 군의 원소는 $\overline{a}$의 거듭제곱이므로 $\overline{\varepsilon}$과 $\overline{a}$뿐입니다. $\varphi(a) = [1]$인 함수 $\{a\} \to \mathbb{Z}_2$는 $4 \cdot [1] = 6 \cdot [1] = [0]$이어서 두 관계를 지키고, (3)의 준동형은 $\overline{a}$를 $[1] \ne [0]$으로 보냅니다. 따라서 두 원소는 다르고 이 군은 $\mathbb{Z}_2$와 동형입니다. 적은 관계는 $4$제곱과 $6$제곱뿐이지만 $2$제곱도 항등원이 되었습니다.
:::

:::counterexample[관계를 지키지 않는 함수]
$\varphi(a) = [1]$인 함수 $\{a\} \to \mathbb{Z}_3$은 $2 \cdot [1] = [2] \ne [0]$이므로 $\langle a \mid a^2 = 1 \rangle$의 관계를 지키지 않습니다. (3)에 의해 $\overline{a}$를 $[1]$로 보내는 준동형 $\langle a \mid a^2 = 1 \rangle \to \mathbb{Z}_3$은 없습니다.
:::

:::counterexample[관계를 지키고 생성하지만 동형이 아닌 경우]
$\varphi(a) = [1]$인 함수 $\{a\} \to \mathbb{Z}_2$는 $\langle a \mid a^4 = 1 \rangle$의 관계를 지키고 $[1]$은 $\mathbb{Z}_2$를 생성합니다. 그러나 (3)의 준동형은 단사가 아닙니다. $\overline{a}^{\,2}$은 $2 \cdot [1] = [0]$으로 가지만 항등원이 아닙니다. $\varphi'(a) = [1]$인 함수 $\{a\} \to \mathbb{Z}_4$도 관계를 지키고, 그것이 정하는 준동형은 $\overline{a}^{\,2}$을 $[2] \ne [0]$으로 보내기 때문입니다. $G$가 표시를 갖는다고 하려면 관계가 성립하는 것과 생성하는 것 말고도 핵의 조건 (6)의 (ii)가 필요합니다.
:::

## 확인 질문

:::check[$\langle a, b \mid aba = 1 \rangle$은 어떤 군과 동형인가?]
$(\mathbb{Z}, +)$입니다. 이 군에서 $\overline{b} = \overline{a}^{\,-2}$이므로 모든 원소가 $\overline{a}^{\,k}$ 꼴입니다. $\varphi(a) = 1$, $\varphi(b) = -2$인 함수는 $1 - 2 + 1 = 0$이므로 관계를 지키고, (3)의 준동형은 $\overline{a}^{\,k}$을 $k$로 보내므로 전단사입니다.
:::

:::check[$\langle a, b \mid a^2 = b^3 \rangle$에서 $(\mathbb{Z}, +)$로 가는 준동형을 모두 구하면?]
(4)에 의해 $2x = 3y$인 정수의 순서쌍 $(x, y)$를 찾으면 됩니다. $3y$가 짝수이므로 $y = 2k$이고 $x = 3k$입니다. 따라서 정수 $k$마다 $\overline{a}$를 $3k$, $\overline{b}$를 $2k$로 보내는 준동형이 하나씩 있고 이것이 전부입니다.
:::
