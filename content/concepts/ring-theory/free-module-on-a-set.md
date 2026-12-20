---
title: 집합 위의 자유 가군
title_en: The Free Module on a Set
aliases: [유한 받침 함수의 가군, 함수의 받침, 형식적 일차결합, 가군의 망각 함자의 왼쪽 수반, free module on a set, finitely supported functions, support of a function, formal linear combinations]
kind: theorem
field: ring-theory
msc: ["13C10", "18A40"]
level: undergrad
summary: 집합 X 에서 환 R 로의 함수 가운데 0 이 아닌 값을 유한 개의 점에서만 갖는 것 전체 R^{(X)} 는 R^X 의 부분가군이고, X 에서 R-가군 M 으로의 함수는 모두 R^{(X)} 에서 M 으로의 R-준동형 하나로 정확히 한 가지 방법으로 늘어난다. X 가 유한이면 R^{(X)} 는 R^X 와 같고, X 가 무한이면 R^{(X)} 는 유한생성이 아니다. 𝔘 의 부분집합마다 R^{(X)} 와 동형인 가군이 𝔘 안에 주어지면 가군의 망각 함자는 왼쪽 수반 함자를 갖는다.
requires: [set, subset, function, injective-surjective-bijective, inverse-function, function-composition, power-set, finite-set, subset-of-finite-set, disjoint-union-count, number-of-functions, module, submodule, module-homomorphism, generated-submodule, independence-and-basis-of-modules, free-module, sum-over-a-finite-set-in-an-abelian-group, free-module-on-a-finite-set, category, categories-of-structures, functor, examples-of-functors, comma-category, adjunction, unit-counit-and-triangle-identities, adjunction-from-universal-arrows, free-monoid]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: 서론(Introduction), Example 0.4, pp.3–4 (bct.txt:260–294). 1.2절 Functors, Examples 1.2.4(c), p.20 (bct.txt:977–1010). 2.1절 Definition and examples, Example 2.1.3(a), pp.43–44 (bct.txt:2066–2121). 2.2절 Adjunctions via units and counits, Example 2.2.1, pp.51–52 (bct.txt:2425–2445). 2.3절 Adjunctions via initial objects, 연습문제 2.3.11, p.63 (bct.txt:3012–3016). 4.3절 Consequences of the Yoneda lemma, Example 4.3.4, pp.100–101 (bct.txt:4579–4612)
    checked: original
    note: "출처 Examples 1.2.4(c)는 체 k 위의 집합 S 의 자유 벡터공간을 형식적 일차결합으로 설명하고, 정확히는 {s ∈ S | λ(s) ≠ 0} 이 유한인 함수 λ : S → k 전체에 점마다의 덧셈과 스칼라배를 준 것으로 정의한다. 이 항목의 R^{(X)} 는 이 정의에서 체를 단위원을 갖는 가환환으로 바꾼 것이다. 출처 Example 0.4 는 기저 (v_s) 를 갖는 벡터공간에서 기저 위의 함수가 선형사상으로 하나뿐인 방법으로 늘어난다는 보편 성질을 적고, Example 2.1.3(a)는 망각 함자 Vect_k → Set 과의 수반을 'let us now check it in detail' 이라 하며 g 에서 ḡ(s) = g(s) 로, f 에서 f̄(Σ λ_s s) = Σ λ_s f(s) 로 가는 두 함수가 서로의 역함수임을 확인한다. 이 항목의 (4)의 식과 (7)의 Ψ 는 그 확인을 가환환 위에서 받침 위의 합으로 적은 것이다. Example 4.3.4(b)도 같은 보편 성질(u : S → U(F(S)) 를 거쳐 정확히 하나의 선형사상 f̄)을 적는다. Example 2.2.1 은 단위가 s 를 s 로 보내고 쌍대단위가 형식적 일차결합을 실제 합으로 계산한다고 하며, k = ℝ, V = ℝ² 이면 FU(V) 가 'uncountably infinite-dimensional' 이라고 적는다. 이것은 (6)과 같은 쪽의 관찰이다. 연습문제 2.3.11 은 어떤 대상 A 의 U(A) 가 원소를 둘 이상 가지면 모든 집합 S 에서 단위 η_S 가 단사임을 보이라고 한다. 이 항목의 (1)의 ι_X 의 단사는 0 ≠ 1 에서 직접 나온다. 받침을 품는 유한집합에 무관한 합(3)과 유한생성이 아니라는 것(6)의 증명은 이 사이트의 유한 합으로 썼다. 출처의 Vect_k ⇄ Set 을 𝐌𝐨𝐝_{R,𝔘} ⇄ 𝐒𝐞𝐭_𝔘 로 바꾸면 R^{(X)} 가 𝔘 의 부분집합이 아닐 수 있어서, (8)은 𝔘 안의 동형인 가군이 주어진다는 가정을 둔다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이다(따라서 $0 \ne 1$이다). $R$-가군, 스칼라배, $0_M$은 [[module|가군]]의 것이고, 부분가군은 [[submodule|부분가군]]의 것, $R$-준동형과 동형사상은 [[module-homomorphism|가군 준동형]]의 것, $\operatorname{span}_R$과 유한생성은 [[generated-submodule|생성한 부분가군]]의 것, 기저는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것, 자유 가군은 [[free-module|자유 가군]]의 것이다. 함수의 가군 $R^X$, 한 점의 함수 $e_a$는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 것이고, 유한집합 위의 합 $\sum_{x \in S}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. 범주, $\mathbf{Set}_{\mathfrak{U}}$, $\mathbf{Mod}_{R, \mathfrak{U}}$, 세쌍 $(S, T, f)$는 [[category|범주]]와 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이고, 망각 함자는 [[examples-of-functors|함자의 예]]의 (2)의 것, 보편 화살은 [[comma-category|쉼표 범주]]의 것, 수반과 단위는 [[adjunction|수반 함자]]와 [[unit-counit-and-triangle-identities|단위·쌍대단위와 삼각 항등식]]의 것, 보편 화살의 증인은 [[adjunction-from-universal-arrows|보편 화살로 수반 만들기]]의 것이다.

**받침과 유한 받침 함수.** $X$가 집합이고 $f \in R^X$이면 $\{x \in X : f(x) \ne 0\}$을 $f$의 **받침**(support)이라 하고 $\operatorname{supp} f$로 쓴다. (치환의 받침 $\operatorname{supp} \sigma$와 같은 기호이지만, 이것은 값이 $0$이 아닌 점의 집합이다.) 받침이 유한집합인 $f \in R^X$ 전체의 집합을 $R^{(X)}$로 쓴다. $a \in X$에서의 값이 $R^X$의 $e_a$인 함수를 $\iota_X : X \to R^{(X)}$로 쓴다(아래 (1)에서 $e_a \in R^{(X)}$이다). $R$-가군 $A$에서 $R$-가군 $M$으로의 $R$-준동형 전체의 집합을 $\operatorname{ModHom}_R(A, M)$으로 쓴다.

다음이 성립한다. 아래에서 $X$, $Y$는 집합이다.

1. (부분가군) $f, g \in R^X$이고 $r \in R$이면 $\operatorname{supp}(rf + g) \subseteq \operatorname{supp} f \cup \operatorname{supp} g$이다. $R^{(X)}$는 $R^X$의 부분가군이고, 이것을 $X$ 위의 **자유 가군**이라 한다. $a \in X$이면 $\operatorname{supp} e_a = \{a\}$이고 $e_a \in R^{(X)}$이며, $\iota_X$는 단사이다. $X$가 유한집합이면 $R^{(X)} = R^X$이다.
2. (한 점의 함수로 쓰기) $f \in R^{(X)}$이고 $S$가 $\operatorname{supp} f \subseteq S$인 $X$의 유한 부분집합이면
   $$
   f = \sum_{x \in S} f(x)\,e_x
   $$
   이다. 거꾸로 $S$가 $X$의 유한 부분집합이고 $c : S \to R$이며 $\sum_{x \in S} c(x)\,e_x = f$이면 모든 $x \in S$에서 $c(x) = f(x)$이다.
3. (받침을 품는 유한집합에 무관한 합) $M$이 $R$-가군이고 $w : X \to M$이 함수이며 $f \in R^{(X)}$라 하자. $S$와 $S'$이 둘 다 $\operatorname{supp} f$를 품는 $X$의 유한 부분집합이면
   $$
   \sum_{x \in S} f(x)\,w(x) = \sum_{x \in S'} f(x)\,w(x)
   $$
   이다.
4. (보편 성질) $M$이 $R$-가군이고 $w : X \to M$이 함수이면, 모든 $x \in X$에서 $T(e_x) = w(x)$인, 곧 $T \circ \iota_X = w$인 $R$-준동형 $T : R^{(X)} \to M$이 정확히 하나 있다. 그것은 모든 $f \in R^{(X)}$에서
   $$
   T(f) = \sum_{x \in \operatorname{supp} f} f(x)\,w(x)
   $$
   인 함수이고, (3)에 의해 오른쪽의 $\operatorname{supp} f$를 그것을 품는 아무 유한 부분집합 $S \subseteq X$로 바꾸어도 같다.
5. (유한집합) $X$가 유한집합이면 (4)의 $T$는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (5)의 $T$와 같은 함수이다.
6. (무한집합) $X$가 유한집합이 아니면 $R^{(X)}$는 유한생성 가군이 아니고, 따라서 [[free-module|자유 가군]]의 뜻에서 자유 가군이 아니다. 따라서 $R^{(X)}$가 그 뜻에서 자유 가군인 것은 정확히 $X$가 유한집합일 때이다.
7. (자연 전단사) $h : X \to Y$가 함수이면 $h_\sharp(e_x) = e_{h(x)}$($x \in X$)인 $R$-준동형 $h_\sharp : R^{(X)} \to R^{(Y)}$가 정확히 하나 있다. $(i_X)_\sharp$는 $R^{(X)}$ 위의 항등함수이고, $k : Y \to Z$가 함수이면 $(k \circ h)_\sharp = k_\sharp \circ h_\sharp$이다. $R$-가군 $M$에 대하여 $T \in \operatorname{ModHom}_R(R^{(X)}, M)$에서의 값이 $T \circ \iota_X$인 함수
   $$
   \begin{aligned}
   \Psi_{X,M} :\ &\operatorname{ModHom}_R(R^{(X)}, M) \\
   &\to M^X
   \end{aligned}
   $$
   는 전단사이고, $h : X' \to X$가 함수이고 $q : M \to M'$이 $R$-준동형이면 모든 $T$에서
   $$
   \begin{aligned}
   &\Psi_{X',M'}(q \circ T \circ h_\sharp) \\
   &\quad = q \circ \Psi_{X,M}(T) \circ h
   \end{aligned}
   $$
   이다.
8. ($\mathfrak{U}$ 안의 동형인 가군이 주어지면) $\mathfrak{U}$가 집합이고 $U : \mathbf{Mod}_{R, \mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U}}$가 망각 함자라 하자. 함수 $F_0 : \mathscr{P}(\mathfrak{U}) \to \operatorname{Ob}\mathbf{Mod}_{R, \mathfrak{U}}$와, 정의역이 $\mathscr{P}(\mathfrak{U})$이고 $X$에서의 값 $\theta_X$가 동형사상 $R^{(X)} \to F_0(X)$인 함수 $\theta$가 주어졌다고 하자. $X \subseteq \mathfrak{U}$에서의 값이 $(X, U(F_0(X)), \theta_X \circ \iota_X)$인 함수를 $\eta$로 쓰면 $(F_0, \eta)$는 $U$의 보편 화살의 증인이다. 사상 $(X, X', k)$를 $(F_0(X), F_0(X'), \theta_{X'} \circ k_\sharp \circ \theta_X^{-1})$로 보내는 함수를 $F_{\mathrm{Mor}}$로 쓰면 $F = (F_0, F_{\mathrm{Mor}})$는 함자 $\mathbf{Set}_{\mathfrak{U}} \to \mathbf{Mod}_{R, \mathfrak{U}}$이고, 단위가 $\eta$인 $F$와 $U$ 사이의 수반이 정확히 하나 있다. 따라서 $U$는 왼쪽 수반 함자를 갖는다.
:::

:::english
Let $R$ be a commutative ring with identity ($0 \ne 1$). For a set $X$ and $f \in R^X$, the support of $f$ is $\operatorname{supp} f = \{x \in X : f(x) \ne 0\}$; let $R^{(X)}$ be the set of $f \in R^X$ with finite support, let $\iota_X : X \to R^{(X)}$ have value $e_a$ at $a$, and let $\operatorname{ModHom}_R(A, M)$ be the set of $R$-homomorphisms $A \to M$. (1) $\operatorname{supp}(rf + g) \subseteq \operatorname{supp} f \cup \operatorname{supp} g$; $R^{(X)}$ is a submodule of $R^X$, called the free module on $X$; $\operatorname{supp} e_a = \{a\}$, $e_a \in R^{(X)}$, $\iota_X$ is injective, and $R^{(X)} = R^X$ when $X$ is finite. (2) If $f \in R^{(X)}$ and $S$ is a finite subset of $X$ containing $\operatorname{supp} f$, then $f = \sum_{x \in S} f(x) e_x$; conversely, if $c : S \to R$ and $\sum_{x \in S} c(x) e_x = f$, then $c(x) = f(x)$ for all $x \in S$. (3) For an $R$-module $M$, a function $w : X \to M$ and $f \in R^{(X)}$, the sum $\sum_{x \in S} f(x) w(x)$ is the same for all finite $S \subseteq X$ containing $\operatorname{supp} f$. (4) For an $R$-module $M$ and a function $w : X \to M$ there is exactly one $R$-homomorphism $T : R^{(X)} \to M$ with $T(e_x) = w(x)$ for all $x$, namely $T(f) = \sum_{x \in \operatorname{supp} f} f(x) w(x)$. (5) If $X$ is finite, this $T$ is the $T$ of the universal property of $R^X$ for finite $X$. (6) If $X$ is not finite, $R^{(X)}$ is not finitely generated, hence not free in the sense of finite bases; thus $R^{(X)}$ is free in that sense exactly when $X$ is finite. (7) For a function $h : X \to Y$ there is exactly one $R$-homomorphism $h_\sharp : R^{(X)} \to R^{(Y)}$ with $h_\sharp(e_x) = e_{h(x)}$; $(i_X)_\sharp$ is the identity and $(k \circ h)_\sharp = k_\sharp \circ h_\sharp$. The function $\Psi_{X,M} : \operatorname{ModHom}_R(R^{(X)}, M) \to M^X$ with value $T \circ \iota_X$ at $T$ is a bijection, and $\Psi_{X',M'}(q \circ T \circ h_\sharp) = q \circ \Psi_{X,M}(T) \circ h$. (8) Let $\mathfrak{U}$ be a set and $U : \mathbf{Mod}_{R, \mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U}}$ the forgetful functor. Given a function $F_0 : \mathscr{P}(\mathfrak{U}) \to \operatorname{Ob}\mathbf{Mod}_{R, \mathfrak{U}}$ and a function $\theta$ on $\mathscr{P}(\mathfrak{U})$ whose value $\theta_X$ is an isomorphism $R^{(X)} \to F_0(X)$, put $\eta_X = (X, U(F_0(X)), \theta_X \circ \iota_X)$. Then $(F_0, \eta)$ is a witness of universal arrows for $U$; sending $(X, X', k)$ to $(F_0(X), F_0(X'), \theta_{X'} \circ k_\sharp \circ \theta_X^{-1})$ makes $F = (F_0, F_{\mathrm{Mor}})$ a functor, there is exactly one adjunction between $F$ and $U$ with unit $\eta$, and so $U$ has a left adjoint.
:::

## 직관

$R^{(X)}$의 원소 $f$는 "$x$를 $f(x)$개 모은 것"을 유한 개의 $x$에 대해 적어 둔 장부로 볼 수 있습니다. (2)가 말하듯 $f$는 $f(x)e_x$들의 합이고, 이것이 출처가 말하는 형식적 일차결합입니다. 받침이 유한이어야 하는 까닭은 가군에서는 유한 개만 더할 수 있기 때문입니다. $X$가 무한이고 받침이 무한인 함수, 예를 들어 모든 점에서 $1$인 함수는 $e_x$를 무한히 많이 더해야 만들어지므로 $R^{(X)}$에 들지 않습니다.

(4)는 각 $e_x$를 어디로 보낼지만 정하면 준동형이 하나로 정해진다는 것입니다. $T(f)$는 장부에 적힌 대로 $w(x)$를 $f(x)$배 해서 더한 것이고, 장부에 $0$으로 적힌 점은 더해도 바뀌지 않으므로 어떤 유한 범위에서 더할지는 상관없습니다((3)). 그래서 $R^{(X)}$는 "$X$의 원소를 기저처럼 쓰는 가장 자유로운 가군"입니다. 다만 이 사이트의 자유 가군은 유한한 길이의 기저를 갖는 가군이어서, $X$가 무한이면 같은 이름이 그 뜻과 어긋납니다((6)).

## 증명

:::idea
(1)과 (2)는 점마다 값을 계산하는 것이고, 유한집합 위의 합을 한 점에서 계산하는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (2)를 씁니다. (3)은 받침 바깥의 항이 모두 $0$이라는 것으로, 두 합을 둘 다 받침 위의 합과 비교합니다. (4)의 준동형 확인은 두 함수의 받침의 합집합 위에서 한꺼번에 계산합니다. (6)은 생성원들의 받침을 모은 유한집합 바깥의 점 $a$에서 $e_a$를 만들 수 없다는 것입니다. (7), (8)은 [[free-monoid|자유 모노이드]]의 (3)–(5)와 같은 길입니다.
:::

:::proof
아래에서 "$x$에서의 값을 계산한다"는 것은 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (2)를 쓴다는 뜻이다. 곧 $S$가 유한집합이고 $u : S \to R^X$이면 $\bigl(\sum_{y \in S} u(y)\bigr)(a) = \sum_{y \in S} u(y)(a)$이다. 같은 항목의 (1)에 의해 $R^X$의 두 원소는 모든 점에서 값이 같을 때 같다.

**(1)** $x \notin \operatorname{supp} f \cup \operatorname{supp} g$이면 $f(x) = g(x) = 0$이므로 $(rf + g)(x) = r0 + 0 = 0$이고 $x \notin \operatorname{supp}(rf + g)$이다. 모든 값이 $0$인 함수의 받침은 $\emptyset$이므로 $R^{(X)} \ne \emptyset$이다. $f, g \in R^{(X)}$이면 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)에 의해 $\operatorname{supp} f \cup \operatorname{supp} g$는 유한집합이고, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 그 부분집합 $\operatorname{supp}(rf + g)$도 유한집합이다. 따라서 [[submodule|부분가군]]의 (1)의 (c)에 의해 $R^{(X)}$는 부분가군이다. $e_a$는 $a$에서 $1 \ne 0$이고 다른 점에서 $0$이므로 $\operatorname{supp} e_a = \{a\}$이고 $e_a \in R^{(X)}$이다. $a \ne b$이면 $e_a(a) = 1 \ne 0 = e_b(a)$이므로 $e_a \ne e_b$이고, $\iota_X$는 단사이다. $X$가 유한집합이면 모든 $f \in R^X$의 받침은 $X$의 부분집합이어서 유한이므로 $R^{(X)} = R^X$이다.

**(2)** $a \in X$에서 값을 계산한다. $a \in S$이면, $x \in S$이고 $x \ne a$일 때 $f(x)e_x(a) = f(x)0 = 0$이므로 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (4)의 (iv)에 의해 $\bigl(\sum_{x \in S} f(x)e_x\bigr)(a) = f(a)e_a(a) = f(a)$이다. $a \notin S$이면 모든 $x \in S$에서 $x \ne a$이므로 모든 항이 $0$이고, 같은 항목의 (4)의 (iii)에 의해 합은 $0$이다. 그런데 $a \notin S \supseteq \operatorname{supp} f$이므로 $f(a) = 0$이다. 따라서 두 함수는 모든 점에서 값이 같다. 거꾸로 $\sum_{x \in S} c(x)e_x = f$이고 $a \in S$이면 같은 계산으로 $a$에서의 값은 $c(a)$이므로 $c(a) = f(a)$이다.

**(3)** $E = \operatorname{supp} f$는 $S$의 부분집합이고, $x \in S - E$이면 $f(x) = 0$이므로 [[module|가군]]의 (1)의 (i)에 의해 $f(x)w(x) = 0_M$이다. 아벨군 값의 유한집합 위의 합의 (7)의 (iii)을 $M$의 덧셈군에 쓰면 $\sum_{x \in S} f(x)w(x) = \sum_{x \in E} f(x)w(x)$이다. $S'$에 대해서도 같으므로 두 합은 같다.

**(4)** 정의대로의 $T$가 $R$-준동형임을 [[module-homomorphism|가군 준동형]]의 (2)로 보인다. $f, g \in R^{(X)}$, $r \in R$이고 $S = \operatorname{supp} f \cup \operatorname{supp} g$라 하자. (1)에 의해 $S$는 $f$, $g$, $rf + g$의 받침을 모두 품는 유한집합이므로 (3)에 의해 세 값 모두 $S$ 위의 합으로 계산해도 된다. 가군의 스칼라배의 조건과 아벨군 값의 유한집합 위의 합의 (4)의 (i), 유한집합 위의 자유 가군의 (9)의 첫 등식에서
$$
\begin{aligned}
&T(rf + g) \\
&\quad = \sum_{x \in S} \bigl(rf(x) + g(x)\bigr) w(x) \\
&\quad = \sum_{x \in S} \bigl(r\,(f(x)w(x)) \\
&\qquad\qquad + g(x)w(x)\bigr) \\
&\quad = r \sum_{x \in S} f(x)w(x) \\
&\qquad + \sum_{x \in S} g(x)w(x) \\
&\quad = rT(f) + T(g)
\end{aligned}
$$
이다. $T(e_a)$는 $\operatorname{supp} e_a = \{a\}$ 위의 합이므로 아벨군 값의 유한집합 위의 합의 (1)의 (iii)에 의해 $e_a(a)w(a) = 1w(a) = w(a)$이다.

유일성: $T'$이 $R$-준동형이고 모든 $x$에서 $T'(e_x) = w(x)$라 하자. $f \in R^{(X)}$에 (2)를 $S = \operatorname{supp} f$로 쓰면, $T'$은 덧셈군의 준동형이므로([[module-homomorphism|가군 준동형]]의 (1)) 아벨군 값의 유한집합 위의 합의 (5)의 (i)에 의해
$$
\begin{aligned}
T'(f) &= \sum_{x \in S} T'\bigl(f(x)e_x\bigr) \\
&= \sum_{x \in S} f(x)\,w(x) = T(f)
\end{aligned}
$$
이다.

**(5)** $X$가 유한집합이면 (1)에 의해 $R^{(X)} = R^X$이고, (3)에 의해 $T(f)$를 $S = X$ 위의 합으로 계산해도 되므로 $T(f) = \sum_{x \in X} f(x)w(x)$이다. 이것은 유한집합 위의 자유 가군의 (5)의 식과 같다.

**(6)** $R^{(X)}$가 유한생성 가군이라 하고, 길이 $n$인 열 $g_1, \dots, g_n$이 $R^{(X)}$를 생성한다고 하자. $S = \operatorname{supp} g_1 \cup \cdots \cup \operatorname{supp} g_n$은 유한집합의 합집합이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)과 $n$에 대한 귀납법으로 유한집합이다($n = 0$이면 $S = \emptyset$이다). $X \subseteq S$이면 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $X$가 유한집합이 되므로, $a \in X - S$가 있다. [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (2)에 의해 $a$에서의 값을 주는 함수 $R^X \to R$는 $R$-준동형이므로, [[module-homomorphism|가군 준동형]]의 (1)에 의해 $R$의 원소의 열 $r_1, \dots, r_n$마다
$$
\Bigl(\sum_{k=1}^{n} r_k g_k\Bigr)(a) = \sum_{k=1}^{n} r_k\,g_k(a) = 0
$$
이다($a \notin \operatorname{supp} g_k$이므로 $g_k(a) = 0$). 따라서 $\operatorname{span}_R(g_1, \dots, g_n)$의 원소는 모두 $a$에서 값이 $0$인데, $e_a \in R^{(X)}$는 $a$에서 값이 $1 \ne 0$이다. 이것은 열이 $R^{(X)}$를 생성한다는 것에 어긋난다. 자유 가군은 [[free-module|자유 가군]]의 정의에 의해 유한한 길이의 기저를 갖고, 기저는 가군을 생성하므로 자유 가군은 유한생성이다. 따라서 $R^{(X)}$는 자유 가군이 아니다. $X$가 유한집합이면 (1)에 의해 $R^{(X)} = R^X$이고 유한집합 위의 자유 가군의 (4)에 의해 자유 가군이다.

**(7)** $h_\sharp$의 존재와 유일성은 (4)를 $M = R^{(Y)}$, $w = \iota_Y \circ h$에 쓴 것이다. $i_{R^{(X)}}$와 $k_\sharp \circ h_\sharp$는 $R$-준동형이고([[module-homomorphism|가군 준동형]]의 (3)) 각각 $e_x$를 $e_x$, $e_{k(h(x))}$로 보내므로 (4)의 유일성에 의해 $(i_X)_\sharp$, $(k \circ h)_\sharp$와 같다. (4)는 모든 $w \in M^X$에서 $\Psi_{X,M}(T) = w$인 $T$가 정확히 하나라는 말이므로 $\Psi_{X,M}$은 전단사이다. $q \circ T \circ h_\sharp$는 $R$-준동형이고, 모든 $x \in X'$에서 $(q \circ T \circ h_\sharp)(e_x) = q(T(e_{h(x)}))$이므로 둘째 등식이 성립한다.

**(8)** [[free-monoid|자유 모노이드]]의 (5)의 증명에서 모노이드를 $R$-가군으로, 모노이드 준동형을 $R$-준동형으로, $X^*$, $\iota_X$, 그 항목의 (2), (3)을 각각 $R^{(X)}$, 이 항목의 $\iota_X$, (4), (7)로 바꾸면 그대로 된다. 동형사상의 역함수가 $R$-준동형이라는 것은 [[module-homomorphism|가군 준동형]]의 (4)의 (i)이다.
:::

## 예시와 반례

:::example[정수 전체 위의 유한 받침 함수]
$R = \mathbb{Z}$이고 $X = \mathbb{Z}$이면 $\mathbb{Z}^{(\mathbb{Z})}$의 원소는 유한 개의 정수에서만 $0$이 아닌 정수값 함수입니다. 예를 들어 $3$에서 $2$, $-1$에서 $5$, 나머지에서 $0$인 함수는 $2e_3 + 5e_{-1}$입니다. 함수 $w : \mathbb{Z} \to \mathbb{Z}$, $w(x) = x^2$을 (4)에 넣으면 이 원소는 $2 \cdot 9 + 5 \cdot 1 = 23$으로 갑니다. 모든 점에서 값이 $1$인 함수는 받침이 $\mathbb{Z}$ 전체여서 유한이 아니므로 $\mathbb{Z}^{(\mathbb{Z})}$에 들지 않습니다. (6)에 의해 $\mathbb{Z}^{(\mathbb{Z})}$는 유한생성이 아닙니다. 예를 들어 $e_0, e_1, \dots, e_9$가 생성하는 부분가군의 원소는 모두 $10$에서 값이 $0$이어서 $e_{10}$을 만들지 못합니다.
:::

:::counterexample[무한집합 위의 상수함수는 한 점의 함수들의 일차결합이 아니다]
$X$가 유한집합이 아니면 $R^{(X)} \ne R^X$이고, 따라서 유한집합 위의 자유 가군의 (3)의 식 $f = \sum_{x \in X} f(x)e_x$는 $X$ 전체 위의 합으로는 뜻이 없습니다. 모든 점에서 값이 $1$인 함수 $u \in R^X$를 봅시다. $1 \ne 0$이므로 $\operatorname{supp} u = X$이고, 이것은 유한집합이 아니므로 $u \notin R^{(X)}$입니다. 그런데 $a_1, \dots, a_n \in X$와 $r_1, \dots, r_n \in R$로 만든 일차결합 $\sum_{k=1}^{n} r_k e_{a_k}$는 (1)을 $n$번 쓰면 받침이 유한집합 $\{a_1, \dots, a_n\}$의 부분집합이므로 $R^{(X)}$에 듭니다. 따라서 $u$는 한 점의 함수들의 어떤 유한 일차결합과도 같지 않습니다. 유한집합에서는 $u = \sum_{x \in X} e_x$이므로, 이것은 $X$가 무한일 때에만 생기는 일입니다.
:::

## 확인 질문

:::check[X = ∅ 이면 R^{(X)} 와 (4) 는 무엇인가?]
$R^\emptyset$은 빈 함수 하나만을 원소로 갖는 영가군이고([[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (1)), 그 받침은 $\emptyset$이므로 $R^{(\emptyset)} = R^\emptyset$입니다. (4)는 모든 $R$-가군 $M$에 대해 $R$-준동형 $R^{(\emptyset)} \to M$이 정확히 하나, 곧 영 준동형뿐이라는 말이 됩니다. $M^\emptyset$에는 빈 함수 하나만 있으므로 (7)의 $\Psi_{\emptyset,M}$은 원소가 하나인 두 집합 사이의 전단사입니다.
:::

:::check[(7)의 h 가 단사가 아니면 h♯ 는 단사인가?]
아닙니다. $h(a) = h(b)$이고 $a \ne b$이면 $e_a - e_b \ne 0$이지만($a$에서의 값이 $1$입니다) $h_\sharp(e_a - e_b) = e_{h(a)} - e_{h(b)} = 0$입니다. 따라서 $h_\sharp$의 핵에 $0$이 아닌 원소가 있어 단사가 아닙니다.
:::
