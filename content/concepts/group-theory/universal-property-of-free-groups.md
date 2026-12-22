---
title: 자유군의 보편 성질
title_en: Universal Property of Free Groups
aliases: [자유군에서 나가는 준동형, 자유군의 유일성, 자유군의 함자, 군의 망각 함자의 왼쪽 수반, universal property of the free group, universal mapping property for free groups, free group functor]
kind: theorem
field: group-theory
msc: ["20E05", "18A40"]
level: undergrad
summary: 집합 S 에서 군 G 로의 함수는 모두 자유군 F(S) 에서 G 로의 준동형 하나로 정확히 한 가지 방법으로 늘어난다. 그 준동형의 값은 줄인 꼴의 글자를 하나씩 바꿔 곱한 것이고 상은 함수의 상이 생성하는 부분군이다. 이 성질은 F(S) 를 동형까지 하나로 정하고, 집합 사이의 함수를 자유군 사이의 준동형으로 옮긴다.
requires: [set, subset, function, injective-surjective-bijective, inverse-function, function-composition, image-and-preimage, power-set, number-of-functions, string-of-symbols, code-of-finite-sequence, monoid, free-monoid, group, group-basic-properties, power-in-a-group, subgroup, number-groups, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, finite-product-in-a-group, subgroup-generated-by-a-subset, category, categories-of-structures, functor, examples-of-functors, adjunction, unit-counit-and-triangle-identities, comma-category, adjunction-from-universal-arrows, word-and-reduced-word, free-group]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Free Groups 절, Theorem 'Universal Mapping Property for Free Groups' (thm-ump-free), source/main.ptx:6476–6496; Bases, Free Modules, Vector Spaces 장의 소절 Generated Modules (subsec-generated-modules), source/main.ptx:14454–14458"
    checked: original
    note: "출처의 진술은 (1)의 첫 문장이다. 출처는 값을 (1)의 식으로 정하고 이웃한 역글자 쌍을 지워도 값이 같다는 것을 보인 뒤, 준동형이라는 것과 유일성은 'left as an exercise' 라 적는다. 소절 Generated Modules 에는 모든 군이 자유군의 몫이라는 말이 있고, 이것은 (2)의 (i)의 마지막 문장과 준동형 정리를 합친 것이다. 이 항목은 값을 낱말의 자유 모노이드 위에서 먼저 정하고 줄인 낱말로 제한한다."
  - ref: mathlib4-free-groups
    loc: "FreeGroup/Basic.lean:618–630 (ext_hom), 652–735 (lift 와 그 성질), 740–847 (map, freeGroupCongr), 850–864 (prod), 886–918 (sum)"
    checked: original
    note: "출처의 lift 는 함수 α → β 전체와 준동형 FreeGroup α →* β 전체 사이의 전단사로, (1)의 마지막 문장과 같은 꼴이다. range_lift_eq_closure 와 lift_surjective_iff_closure_range_eq_top 이 (2)의 (i), map 과 map.id, map.comp, map_injective, map_surjective, map_bijective 가 (4)에 해당한다. prod 는 (2)의 (i)의 마지막 문장에 나오는, 항등함수가 정하는 준동형이다. sum 은 덧셈군 α 에서 항등함수가 정하는 값이고 sum.map_mul 이 곱을 합으로 옮긴다는 식이다. 예시 '지수의 합'은 모든 글자의 값을 1 로 두는 같은 종류의 준동형이다. 단사인 h 에서 map h 가 단사라는 것을 출처는 h 의 왼쪽 역함수로 보이고, 이 항목은 줄인 낱말이 줄인 낱말로 간다는 것으로 보인다."
  - ref: niu-finitely-generated-free-groups
    loc: "Appendix A, Theorem 8, Corollary 1, p. 8"
    checked: original
    note: "출처는 보편 성질과 자유군이 동형까지 하나라는 것((1), (5))을 증명 없이 적는다."
  - ref: leinster-basic-category-theory
    loc: "1.2절 Functors, Examples 1.2.4(a), p.19; 2.1절 Definition and examples, Examples 2.1.3(b), p.44"
    checked: original
    note: "출처는 자유군 함자를 집합 사이의 함수가 낱말의 글자를 바꾸는 준동형을 준다는 말로 설명하고((4)의 (i)), 자유군 함자와 망각 함자의 수반 Set ⇄ Grp 를 든다. 이 사이트의 범주 𝐒𝐞𝐭_𝔘, 𝐆𝐫𝐩_𝔘 에서는 F(X) 가 𝔘 의 부분집합이라는 보장이 없어서, (6)은 자유 모노이드 항목의 (5)처럼 F(X) 와 동형인 군이 𝔘 안에 주어진다는 가정을 둔다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
자유군 $F(S)$와 $\kappa_S$, 줄인 꼴, $s^{\delta}$는 [[free-group|자유군]]의 것이고, 글자, 낱말, 줄이기 $\rho$는 [[word-and-reduced-word|낱말과 줄인 낱말]]의 것이다. 준동형, 핵, 상은 [[group-homomorphism|군 준동형]]과 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 것이고, $\langle X \rangle$와 "생성한다"는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 것이며, 열의 곱은 [[finite-product-in-a-group|군의 유한 곱]]의 것이다. $B^A$는 [[number-of-functions|함수의 개수]]의 것이고 $i_A$는 [[inverse-function|항등함수]]이다. 아래에서 $S$, $T$는 집합이고 공집합이어도 된다. $G$, $H$는 군이고 $e_G$는 $G$의 항등원이다.

다음이 성립한다.

1. (보편 성질) $\varphi : S \to G$가 함수이면 $f \circ \kappa_S = \varphi$인 준동형 $f : F(S) \to G$가 정확히 하나 있다. 이 준동형을 **$\varphi$가 정하는 준동형**이라 하고 $\widehat{\varphi}$로 쓴다. $n \ge 0$이고 $(s_1, \delta_1), \dots, (s_n, \delta_n)$이 글자이면, 낱말 $w = \langle (s_1, \delta_1), \dots, (s_n, \delta_n) \rangle$이 줄인 낱말이 아니어도
   $$
   \widehat{\varphi}(\rho(w)) = \varphi(s_1)^{\delta_1} \cdots \varphi(s_n)^{\delta_n}
   $$
   이다. 따라서 준동형 $f : F(S) \to G$에서의 값이 $f \circ \kappa_S$인 함수는 준동형 $F(S) \to G$ 전체의 집합에서 $G^S$로의 전단사이다.
2. (상과 핵) $\varphi : S \to G$가 함수라 하자.
   - (i) $\widehat{\varphi}$의 상은 $\langle \varphi(S) \rangle$이다. 따라서 $\widehat{\varphi}$가 전사인 것은 정확히 $\varphi(S)$가 $G$를 생성할 때이다. 특히 $\widehat{i_G} : F(G) \to G$는 전사이다.
   - (ii) $\widehat{\varphi}$가 단사인 것은 정확히, $n \ge 1$이고 $(s_1, \delta_1), \dots, (s_n, \delta_n)$이 글자이며 $\langle (s_1, \delta_1), \dots, (s_n, \delta_n) \rangle$이 줄인 낱말일 때마다 $\varphi(s_1)^{\delta_1} \cdots \varphi(s_n)^{\delta_n} \ne e_G$일 때이다. 이때 $\varphi$도 단사이다.
3. (합성과 제한) $\varphi : S \to G$가 함수라 하자.
   - (i) $\psi : G \to H$가 준동형이면 $\psi \circ \widehat{\varphi} = \widehat{\psi \circ \varphi}$이다.
   - (ii) $S' \subseteq S$이면 $\widehat{\varphi}$를 $F(S')$으로 제한한 것은 $\widehat{\varphi|_{S'}}$이다.
   - (iii) $\widehat{\kappa_S}$는 $F(S)$ 위의 항등함수이다.
4. (집합 사이의 함수) 함수 $h : S \to T$에 대하여 $F(h) = \widehat{\kappa_T \circ h} : F(S) \to F(T)$로 정한다.
   - (i) $F(h) \circ \kappa_S = \kappa_T \circ h$이고, 글자 $(s_1, \delta_1), \dots, (s_n, \delta_n)$에 대하여 $F(h)(s_1^{\delta_1} \cdots s_n^{\delta_n}) = h(s_1)^{\delta_1} \cdots h(s_n)^{\delta_n}$이다. $F(i_S)$는 항등함수이고, $k : T \to V$가 함수이면 $F(k \circ h) = F(k) \circ F(h)$이다. $\varphi : T \to G$가 함수이면 $\widehat{\varphi} \circ F(h) = \widehat{\varphi \circ h}$이다.
   - (ii) $F(h)$의 상은 $F(h(S))$이다. $F(h)$가 전사인 것은 정확히 $h$가 전사일 때이다.
   - (iii) $F(h)$가 단사인 것은 정확히 $h$가 단사일 때이다. 이때 $g \in F(S)$에 대하여 $\operatorname{len}(F(h)(g)) = \operatorname{len}(g)$이다.
   - (iv) $F(h)$가 동형사상인 것은 정확히 $h$가 전단사일 때이고, 이때 $F(h)^{-1} = F(h^{-1})$이다.
5. (보편 성질이 자유군을 정한다) $E$가 군이고 $j : S \to E$가 함수라 하자. 다음 두 조건은 서로 같다.
   - (가) 모든 군 $G$와 모든 함수 $\varphi : S \to G$에 대하여 $f \circ j = \varphi$인 준동형 $f : E \to G$가 정확히 하나 있다.
   - (나) $\widehat{j} : F(S) \to E$가 동형사상이다.

   이때 $j$는 단사이고, $j(S)$는 $E$를 생성하며, $\theta \circ \kappa_S = j$인 준동형 $\theta : F(S) \to E$는 $\widehat{j}$뿐이다.
6. ($\mathfrak{U}$ 안의 동형인 군이 주어지면) 범주, $\mathbf{Set}_{\mathfrak{U}}$, $\mathbf{Grp}_{\mathfrak{U}}$, 세쌍 $(S, T, f)$는 [[category|범주]]와 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이고, 망각 함자는 [[examples-of-functors|함자의 예]]의 (2)의 것이며, 보편 화살의 증인은 [[adjunction-from-universal-arrows|보편 화살로 수반 만들기]]의 것이다. $\mathfrak{U}$가 집합이고 $U : \mathbf{Grp}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U}}$가 망각 함자라 하자. 함수 $L_0 : \mathscr{P}(\mathfrak{U}) \to \operatorname{Ob}\mathbf{Grp}_{\mathfrak{U}}$와, 정의역이 $\mathscr{P}(\mathfrak{U})$이고 $X$에서의 값 $\theta_X$가 군의 동형사상 $F(X) \to L_0(X)$인 함수 $\theta$가 주어졌다고 하자. $X \subseteq \mathfrak{U}$에서의 값이 $(X, U(L_0(X)), \theta_X \circ \kappa_X)$인 함수를 $\eta$로 쓰면 다음이 성립한다.
   - (i) $(L_0, \eta)$는 $U$의 보편 화살의 증인이다.
   - (ii) 사상 $(X, X', k)$를 $(L_0(X), L_0(X'), \theta_{X'} \circ F(k) \circ \theta_X^{-1})$로 보내는 함수를 $L_{\mathrm{Mor}}$로 쓰면 $L = (L_0, L_{\mathrm{Mor}})$는 함자 $\mathbf{Set}_{\mathfrak{U}} \to \mathbf{Grp}_{\mathfrak{U}}$이고, 단위가 $\eta$인 $L$과 $U$ 사이의 수반이 정확히 하나 있다. 따라서 $U$는 왼쪽 수반 함자를 갖는다.
:::

:::english
The free group $F(S)$, the function $\kappa_S$, reduced forms and $s^{\delta}$ are as in the entry on free groups; letters, words and the reduction $\rho$ are as in the entry on words and reduced words. Let $S$, $T$ be sets, possibly empty, let $G$, $H$ be groups, and let $e_G$ be the identity of $G$. The following hold.

(1) (Universal property) If $\varphi : S \to G$ is a function, there is exactly one homomorphism $f : F(S) \to G$ with $f \circ \kappa_S = \varphi$. It is called the **homomorphism determined by $\varphi$** and written $\widehat{\varphi}$. If $n \ge 0$ and $(s_1, \delta_1), \dots, (s_n, \delta_n)$ are letters, then for the word $w = \langle (s_1, \delta_1), \dots, (s_n, \delta_n) \rangle$, reduced or not, $\widehat{\varphi}(\rho(w)) = \varphi(s_1)^{\delta_1} \cdots \varphi(s_n)^{\delta_n}$. Hence sending a homomorphism $f$ to $f \circ \kappa_S$ is a bijection from the set of homomorphisms $F(S) \to G$ to $G^S$.

(2) Let $\varphi : S \to G$ be a function. (i) The image of $\widehat{\varphi}$ is $\langle \varphi(S) \rangle$. Hence $\widehat{\varphi}$ is surjective if and only if $\varphi(S)$ generates $G$. In particular $\widehat{i_G} : F(G) \to G$ is surjective. (ii) $\widehat{\varphi}$ is injective if and only if $\varphi(s_1)^{\delta_1} \cdots \varphi(s_n)^{\delta_n} \ne e_G$ whenever $n \ge 1$, the $(s_i, \delta_i)$ are letters and $\langle (s_1, \delta_1), \dots, (s_n, \delta_n) \rangle$ is reduced. In that case $\varphi$ is injective too.

(3) Let $\varphi : S \to G$ be a function. (i) If $\psi : G \to H$ is a homomorphism, then $\psi \circ \widehat{\varphi} = \widehat{\psi \circ \varphi}$. (ii) If $S' \subseteq S$, the restriction of $\widehat{\varphi}$ to $F(S')$ is $\widehat{\varphi|_{S'}}$. (iii) $\widehat{\kappa_S}$ is the identity function on $F(S)$.

(4) For a function $h : S \to T$ put $F(h) = \widehat{\kappa_T \circ h} : F(S) \to F(T)$. (i) $F(h) \circ \kappa_S = \kappa_T \circ h$, and $F(h)(s_1^{\delta_1} \cdots s_n^{\delta_n}) = h(s_1)^{\delta_1} \cdots h(s_n)^{\delta_n}$ for letters $(s_1, \delta_1), \dots, (s_n, \delta_n)$. $F(i_S)$ is the identity function, $F(k \circ h) = F(k) \circ F(h)$ for a function $k : T \to V$, and $\widehat{\varphi} \circ F(h) = \widehat{\varphi \circ h}$ for a function $\varphi : T \to G$. (ii) The image of $F(h)$ is $F(h(S))$, and $F(h)$ is surjective if and only if $h$ is. (iii) $F(h)$ is injective if and only if $h$ is, and then $\operatorname{len}(F(h)(g)) = \operatorname{len}(g)$ for $g \in F(S)$. (iv) $F(h)$ is an isomorphism if and only if $h$ is a bijection, and then $F(h)^{-1} = F(h^{-1})$.

(5) (The universal property determines the free group) Let $E$ be a group and $j : S \to E$ a function. The following are equivalent: (a) for every group $G$ and every function $\varphi : S \to G$ there is exactly one homomorphism $f : E \to G$ with $f \circ j = \varphi$; (b) $\widehat{j} : F(S) \to E$ is an isomorphism. In that case $j$ is injective, $j(S)$ generates $E$, and $\widehat{j}$ is the only homomorphism $\theta : F(S) \to E$ with $\theta \circ \kappa_S = j$.

(6) (Given isomorphic groups inside $\mathfrak{U}$) Categories, $\mathbf{Set}_{\mathfrak{U}}$, $\mathbf{Grp}_{\mathfrak{U}}$, triples, forgetful functors and witnesses of universal arrows are as in the entries of the course on category theory. Let $\mathfrak{U}$ be a set and $U : \mathbf{Grp}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U}}$ the forgetful functor. Suppose we are given a function $L_0 : \mathscr{P}(\mathfrak{U}) \to \operatorname{Ob}\mathbf{Grp}_{\mathfrak{U}}$ and a function $\theta$ on $\mathscr{P}(\mathfrak{U})$ whose value $\theta_X$ at $X$ is a group isomorphism $F(X) \to L_0(X)$. Let $\eta$ be the function whose value at $X \subseteq \mathfrak{U}$ is $(X, U(L_0(X)), \theta_X \circ \kappa_X)$. Then: (i) $(L_0, \eta)$ is a witness of universal arrows for $U$. (ii) If $L_{\mathrm{Mor}}$ sends a morphism $(X, X', k)$ to $(L_0(X), L_0(X'), \theta_{X'} \circ F(k) \circ \theta_X^{-1})$, then $L = (L_0, L_{\mathrm{Mor}})$ is a functor $\mathbf{Set}_{\mathfrak{U}} \to \mathbf{Grp}_{\mathfrak{U}}$, and there is exactly one adjunction between $L$ and $U$ with unit $\eta$. Hence $U$ has a left adjoint.
:::

## 직관

어떤 군에서 나가는 준동형을 만들려면 보통 두 가지를 해야 합니다. 생성하는 원소를 어디로 보낼지 정하고, 그 원소들 사이의 등식이 보낸 곳에서도 성립하는지 확인하는 것입니다. 자유군에는 군이면 늘 성립하는 등식밖에 없으므로 둘째 일이 없습니다. $S$의 원소마다 $G$의 원소를 마음대로 정하기만 하면 준동형이 하나 나옵니다.

값을 구하는 방법은 글자 바꾸기입니다. 낱말의 글자 $s$를 $\varphi(s)$로, $s^{-1}$을 $\varphi(s)^{-1}$로 바꾸고 $G$에서 곱하면 됩니다. $G$가 군이라는 것은, 낱말에서 이웃한 역글자 쌍을 지웠을 때 이 곱이 달라지지 않는다는 곳에 쓰입니다.

(5)는 이 성질만 알면 자유군이 어떻게 만들어졌는지는 몰라도 된다는 말입니다. 줄인 낱말로 만들든 낱말의 몫으로 만들든, 보편 성질을 가지면 $S$의 원소를 $S$의 원소로 보내는 동형사상 하나로 이어집니다.

## 증명

:::idea
낱말 전체의 자유 모노이드에서 글자를 바꿔 곱하는 모노이드 준동형 $\mu$를 얻습니다. 이웃한 역글자 쌍은 $G$에서 상쇄되므로 $\mu(\rho(w)) = \mu(w)$이고, 그래서 $\mu$를 줄인 낱말로 제한하면 $F(S)$에서 나가는 준동형이 됩니다. 유일성은 $\kappa_S(S)$가 $F(S)$를 생성한다는 것입니다. (2)–(6)은 모두 "준동형은 $\kappa_S$와 합성한 함수로 정해진다"는 유일성을 되풀이해 써서 얻습니다.
:::

:::hint
글자 $(s, \delta)$를 $\varphi(s)^{\delta}$로 보내는 함수에 자유 모노이드의 보편 성질을 써 보세요. 서로 역인 두 글자는 $G$에서 어떤 두 원소로 가나요?
:::

:::hint
(5)의 (가)에서 (나)로 갈 때는 $G = F(S)$, $\varphi = \kappa_S$로 두고 얻은 준동형이 $\widehat{j}$의 역함수인지 살펴보세요.
:::

:::proof
"낱말의 ($n$)"은 [[word-and-reduced-word|낱말과 줄인 낱말]], "자유군의 ($n$)"은 [[free-group|자유군]], "생성의 ($n$)"은 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 번호이다.

**(1)** 유일성: $f \circ \kappa_S = f' \circ \kappa_S$인 두 준동형 $f$, $f'$은 $\kappa_S(S)$에서 값이 같고, 자유군의 (4)에 의해 $\kappa_S(S)$는 $F(S)$를 생성하므로 생성의 (7)에 의해 $f = f'$이다.

존재: 글자 $a = (s, \delta)$에서 $m(a) = \varphi(s)^{\delta}$로 정한다. $\varphi(s)^1 = \varphi(s)$이고 $\varphi(s)^{-1}$은 역원이므로([[power-in-a-group|군의 거듭제곱]]의 (1)), $(\varphi(s)^{-1})^{-1} = \varphi(s)$에 의해 두 $\delta$에서 모두 $m(\operatorname{inv}(a)) = m(a)^{-1}$이다. [[monoid|모노이드]]의 (1)에 의해 $G$는 모노이드이므로, [[free-monoid|자유 모노이드]]의 (2)에 의해 $\mu(\langle a \rangle) = m(a)$인 모노이드 준동형 $\mu : (S^{\pm})^* \to G$가 있다. $\mu(w \frown \langle a \rangle) = \mu(w)m(a)$이고 $\mu(\varepsilon) = e_G$이므로, 군의 유한 곱의 (2)와 길이에 대한 귀납법으로
$$
\begin{aligned}
&\mu(\langle (s_1, \delta_1), \dots, (s_n, \delta_n) \rangle) \\
&\quad = \varphi(s_1)^{\delta_1} \cdots \varphi(s_n)^{\delta_n}
\end{aligned}
$$
이다. 낱말 $u$, $v$와 글자 $a$에 대하여
$$
\begin{aligned}
&\mu(u \frown \langle a, \operatorname{inv}(a) \rangle \frown v) \\
&\quad = \mu(u)\, m(a)\, m(a)^{-1} \mu(v) \\
&\quad = \mu(u \frown v)
\end{aligned}
$$
이므로 이웃한 역글자 쌍을 한 번 지워도 $\mu$의 값은 같다. 낱말의 (6)의 (i)에 의해 $w$에서 지우기 몇 번으로 $\rho(w)$에 이르므로 모든 낱말 $w$에서 $\mu(\rho(w)) = \mu(w)$이다.

$f$를 $\mu$의 $F(S)$로의 제한이라 하자. $g, h \in F(S)$이면
$$
\begin{aligned}
f(gh) &= \mu(\rho(g \frown h)) = \mu(g \frown h) \\
&= \mu(g)\mu(h) = f(g)f(h)
\end{aligned}
$$
이므로 $f$는 준동형이고, $f(\kappa_S(s)) = m(s, 1) = \varphi(s)$이다. $\widehat{\varphi}(\rho(w)) = \mu(\rho(w)) = \mu(w)$가 값의 식이다. 마지막 문장은 모든 $\varphi \in G^S$에 $f \circ \kappa_S = \varphi$인 준동형 $f$가 정확히 하나 있다는 말이다.

**(2)** (i) 자유군의 (4)와 생성의 (6)에 의해
$$
\begin{aligned}
\widehat{\varphi}(F(S)) &= \widehat{\varphi}(\langle \kappa_S(S) \rangle) \\
&= \langle \widehat{\varphi}(\kappa_S(S)) \rangle \\
&= \langle \varphi(S) \rangle
\end{aligned}
$$
이다. $\varphi = i_G$이면 $\varphi(G) = G$는 $G$를 생성한다. (ii) [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (3)에 의해 $\widehat{\varphi}$가 단사인 것은 정확히 $\varepsilon$이 아닌 모든 $g \in F(S)$에서 $\widehat{\varphi}(g) \ne e_G$일 때이다. $\varepsilon$이 아닌 $g$는 길이가 $1$ 이상인 줄인 낱말이고 $\rho(g) = g$이므로 (1)의 식을 쓰면 된다. 이때 $\varphi = \widehat{\varphi} \circ \kappa_S$는 단사함수의 합성이다.

**(3)** 세 경우 모두 양쪽이 준동형이고 $\kappa$와의 합성이 같음을 확인하면 (1)의 유일성에 의해 같다. (i) $\psi \circ \widehat{\varphi} \circ \kappa_S = \psi \circ \varphi$이다. (ii) 자유군의 (6)에 의해 $F(S')$은 $F(S)$의 부분군이고 $s \in S'$이면 $\kappa_{S'}(s) = \kappa_S(s)$이므로, 제한한 준동형의 $\kappa_{S'}(s)$에서의 값은 $\varphi(s)$이다. (iii) 항등함수는 준동형이고 $\kappa_S$와 합성하면 $\kappa_S$이다.

**(4)** (i) 첫 두 식은 (1)이다(자유군의 (3)의 (i)에 의해 $s_1^{\delta_1} \cdots s_n^{\delta_n} = \rho(w)$이다). $F(i_S) = \widehat{\kappa_S}$이므로 (3)의 (iii)에 의해 항등함수이다. $\widehat{\varphi} \circ F(h) = \widehat{\widehat{\varphi} \circ \kappa_T \circ h} = \widehat{\varphi \circ h}$는 (3)의 (i)이고, $\varphi = \kappa_V \circ k$로 두면 $F(k) \circ F(h) = F(k \circ h)$이다.

(ii) (2)의 (i)과 자유군의 (6)에 의해 상은 $\langle \kappa_T(h(S)) \rangle = F(h(S))$이다. $h$가 전사이면 이것은 $F(T)$이다. 거꾸로 $F(h(S)) = F(T)$이면, $t \in T$일 때 $\kappa_T(t) \in F(h(S))$이므로 자유군의 (6)에 의해 $t \in h(S)$이다.

(iii) $h$가 단사라 하고 글자 $a = (s, \delta)$에 $h^{\pm}(a) = (h(s), \delta)$를 대응시키자. $s \ne s'$이거나 $\delta = \delta'$이면 $h(s) \ne h(s')$이거나 $\delta = \delta'$이므로, $b \ne \operatorname{inv}(a)$이면 $h^{\pm}(b) \ne \operatorname{inv}(h^{\pm}(a))$이다. 그래서 줄인 낱말 $g = \langle a_1, \dots, a_n \rangle$에 대하여 $\langle h^{\pm}(a_1), \dots, h^{\pm}(a_n) \rangle$도 줄인 낱말이고, (i)과 자유군의 (3)에 의해 이것이 $F(h)(g)$이다. 따라서 길이가 같고, $g \ne \varepsilon$이면 $F(h)(g) \ne \varepsilon$이므로 $F(h)$는 단사이다. 거꾸로 $F(h)$가 단사이면 $\kappa_T \circ h = F(h) \circ \kappa_S$가 단사이므로 $h$도 단사이다.

(iv) (ii)와 (iii)에 의해 전단사인 것이 서로 같다. 이때 (i)에 의해 $F(h^{-1}) \circ F(h)$와 $F(h) \circ F(h^{-1})$은 항등함수이다.

**(5)** (가)를 가정하자. $G = F(S)$, $\varphi = \kappa_S$로 두면 $r \circ j = \kappa_S$인 준동형 $r : E \to F(S)$가 있다. $r \circ \widehat{j} \circ \kappa_S = r \circ j = \kappa_S$이므로 (1)의 유일성에 의해 $r \circ \widehat{j}$는 항등함수이다. $\widehat{j} \circ r \circ j = \widehat{j} \circ \kappa_S = j$이고 $E$의 항등함수도 $j$와 합성하면 $j$이므로, $G = E$, $\varphi = j$에 대한 (가)의 유일성에 의해 $\widehat{j} \circ r$도 항등함수이다. 따라서 $\widehat{j}$는 전단사인 준동형이다.

(나)를 가정하자. 준동형 $f : E \to G$에 대하여 $f \circ j = \varphi$인 것은 $f \circ \widehat{j} \circ \kappa_S = \varphi$인 것과 같고, (1)에 의해 $f \circ \widehat{j} = \widehat{\varphi}$인 것과 같으며, 이것은 $f = \widehat{\varphi} \circ \widehat{j}^{-1}$인 것과 같다. [[group-isomorphism|군의 동형]]의 (1)에 의해 오른쪽은 준동형이므로 그런 $f$는 정확히 하나 있다.

(나)이면 $j = \widehat{j} \circ \kappa_S$는 단사이고, (2)의 (i)에 의해 $j(S)$는 $E$를 생성한다. 마지막 문장은 (1)의 유일성이다.

**(6)** (i) $X \subseteq \mathfrak{U}$이면 $U(L_0(X))$는 $L_0(X)$의 바탕 집합이므로 $\eta_X \in \mathbf{Set}_{\mathfrak{U}}(X, U(L_0(X)))$이다. [[comma-category|쉼표 범주]]의 보편 화살의 정의대로, $G$가 $\mathbf{Grp}_{\mathfrak{U}}$의 대상이고 $(X, U(G), \varphi)$가 $\mathbf{Set}_{\mathfrak{U}}$의 사상일 때 $U(q) \circ \eta_X = (X, U(G), \varphi)$인 사상 $q = (L_0(X), G, f)$가 정확히 하나 있음을 보이면 된다. 망각 함자와 합성의 정의에 의해 이 식은 $f \circ \theta_X \circ \kappa_X = \varphi$와 같다. $\theta_X \circ \kappa_X = j$로 두면 (3)의 (i)과 (iii)에 의해 $\widehat{j} = \theta_X \circ \widehat{\kappa_X} = \theta_X$는 동형사상이므로, (5)에 의해 그런 준동형 $f$가 정확히 하나 있다.

(ii) [[adjunction-from-universal-arrows|보편 화살로 수반 만들기]]의 (3)에 의해, 사상 $p = (X, X', k)$마다 $U(q) \circ \eta_X = \eta_{X'} \circ p$인 하나뿐인 $q$를 값으로 하는 함수와 $L_0$의 순서쌍이 함자이고, 단위가 $\eta$인 수반이 정확히 하나 있다. (4)의 (i)에 의해
$$
\begin{aligned}
&\theta_{X'} \circ F(k) \circ \theta_X^{-1} \circ \theta_X \circ \kappa_X \\
&\quad = \theta_{X'} \circ F(k) \circ \kappa_X \\
&\quad = \theta_{X'} \circ \kappa_{X'} \circ k
\end{aligned}
$$
이므로 그 $q$는 $(L_0(X), L_0(X'), \theta_{X'} \circ F(k) \circ \theta_X^{-1})$이다. $\blacksquare$
:::

## 예시와 반례

:::example[지수의 합]
모든 $s \in S$에서 $\varphi(s) = 1$인 함수 $\varphi : S \to \mathbb{Z}$가 정하는 준동형 $\widehat{\varphi} : F(S) \to (\mathbb{Z}, +)$는 원소의 지수를 모두 더한 값을 줍니다. $S = \{x, y\}$, $x \ne y$이면 $\widehat{\varphi}(x y^{-1} x x) = 1 - 1 + 1 + 1 = 2$입니다. 줄이지 않은 낱말로 셈해도 (1)에 의해 같은 값이 나옵니다. $x y y^{-1} y^{-1} x x$에서도 $1 + 1 - 1 - 1 + 1 + 1 = 2$입니다. $S \ne \emptyset$이면 $1$이 $(\mathbb{Z}, +)$를 생성하므로 $\widehat{\varphi}$는 전사이고, $S = \emptyset$이면 상은 $\{0\}$입니다.
:::

:::example[원소 하나를 고르는 것과 거듭제곱]
$S = \{s\}$이고 $a \in G$이면 $\varphi(s) = a$인 함수가 정하는 준동형은 $\widehat{\varphi}(s^k) = a^k$입니다($k$는 정수). 상은 순환 부분군 $\langle a \rangle$이고, (2)의 (ii)에 의해 단사인 것은 정확히 $a$의 위수가 무한할 때입니다. $F(S)$를 $(\mathbb{Z}, +)$와 동형사상으로 맞춰 보면 이것은 정수의 덧셈군에서 나가는 준동형이 $1$의 값으로 정해진다는 [[group-homomorphism|군 준동형]]의 (7)입니다.
:::

:::example[0 이상인 정수 안의 자유군]
$\mathfrak{U} = \mathbb{Z}_{\ge 0}$이면 (6)의 가정을 식으로 채울 수 있습니다. $X \subseteq \mathbb{Z}_{\ge 0}$일 때 글자 $(n, 1)$을 $2n$으로, $(n, -1)$을 $2n + 1$로 보내는 단사함수를 $\lambda$라 하면, 기호마다 $\lambda$를 적용한 뒤 [[code-of-finite-sequence|유한열의 부호]]의 부호 $\operatorname{code}$를 취하는 함수 $c_X : F(X) \to \mathbb{Z}_{\ge 0}$은 그 항목의 (1)에 의해 단사입니다. 상 $c_X(F(X))$에 $c_X(g) \star c_X(h) = c_X(gh)$로 곱을 주면 군이 되고 $c_X$는 그 군으로의 동형사상입니다. 이 군을 $L_0(X)$로, $c_X$를 $\theta_X$로 두면 됩니다.
:::

:::counterexample[생성하는 집합에서 정한 함수가 준동형으로 늘어나지 않는 경우]
(1)에서 $\kappa_S(S)$를 $F(S)$의 다른 생성 집합으로 바꾸면 성립하지 않을 수 있습니다. $S = \{x\}$이면 $\{x, x^2\}$도 $F(S)$를 생성합니다. 그러나 $f(x) = 0$, $f(x^2) = 1$인 준동형 $f : F(S) \to (\mathbb{Z}, +)$는 없습니다. 준동형이면 $f(x^2) = f(x) + f(x) = 0$이어야 하기 때문입니다. $x$와 $x^2$ 사이에는 $x^2 = xx$라는 등식이 있어서 값을 따로 정할 수 없습니다.
:::

:::counterexample[단사인 함수가 정하는 준동형이 단사가 아닌 경우]
$S = \{x, y\}$, $x \ne y$이고 $\varphi : S \to \mathbb{Z}$가 $\varphi(x) = 1$, $\varphi(y) = 2$라 합시다. $\varphi$는 단사이지만 $\widehat{\varphi}(xxy^{-1}) = 1 + 1 - 2 = 0$이고 $xxy^{-1}$은 길이가 $3$인 줄인 꼴이므로 $\widehat{\varphi}$는 단사가 아닙니다. (2)의 (ii)의 마지막 문장은 한 방향만 말합니다.
:::

## 확인 질문

:::check[$S = \emptyset$이면 (1)은 무슨 말인가?]
$\emptyset$에서 $G$로의 함수는 빈 함수 하나이고 $F(\emptyset) = \{\varepsilon\}$이므로, 자명군 $\{\varepsilon\}$에서 아무 군 $G$로 가는 준동형이 정확히 하나, 곧 $\varepsilon$을 $e_G$로 보내는 것뿐이라는 말입니다. 그 상은 $\langle \emptyset \rangle = \{e_G\}$입니다.
:::

:::check[$\mathfrak{U}$가 유한집합이면 (6)의 가정이 성립할 수 있는가?]
성립할 수 없습니다. $\mathfrak{U} \ne \emptyset$이면 $X = \mathfrak{U}$에서 $F(X)$는 [[free-group|자유군]]의 (8)에 의해 무한집합인데, $L_0(X)$의 바탕 집합은 유한집합 $\mathfrak{U}$의 부분집합이므로 둘 사이에 전단사가 없습니다. $\mathfrak{U} = \emptyset$이면 바탕 집합이 $\emptyset$인 군이 없어서 $\mathbf{Grp}_{\emptyset}$에 대상이 없고, 그래서 $\emptyset \in \mathscr{P}(\emptyset)$에서의 값 $L_0(\emptyset)$을 정할 수 없습니다.
:::
