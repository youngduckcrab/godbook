---
title: 함수로 만든 쌍대유도 가군
title_en: The Coinduced Module of Functions on a Group
aliases: [쌍대유도 가군, 함수의 G-가군, 군 위의 함수의 가군, 코호몰로지가 사라지는 가군, coinduced module, module of functions on a group, cohomologically trivial module]
kind: theorem
field: group-theory
msc: ["20J06"]
level: undergrad
summary: 군 G 에서 아벨군 A 로의 함수 전체는 변수의 오른쪽에 곱하는 작용으로 G-가군이고, 1차부터의 코호몰로지가 모두 사라진다. 코사이클을 코경계로 적는 식이 있다. 왼쪽 대표계가 있는 부분군으로 제한해도 사라지며, 모든 G-가군은 이런 가군 안에 들어가고 유한군에서는 이런 가군의 몫이기도 하다.
requires: [group, g-module, invariants-and-norm-map, group-cochain-complex, cohomology-groups-of-a-group, induced-maps-in-group-cohomology, schreier-transversal, normal-subgroup, sum-over-a-finite-set-in-an-abelian-group, group-basic-properties]
proof: full
sources:
  - ref: class-field-theory-lean
    loc: "IndCoind/Finite.lean:133–137 (coind₁AsPi), 157 (coind₁AsPi_apply), 159–199 (coind₁', coind₁'_lequiv_coind₁, coind₁'_ι), 237–252 (ind₁'_π, ind₁'_π_comm, ind₁'_π_surjective), 378–452 (coind₁_quotientToInvariants_iso); IndCoind/TrivialCohomology.lean:64–65 (resCoind₁AsPiLinearEquiv), 82–84 (resCoind₁AsPiIso), 96–104 (trivialCohomology_coind₁AsPi)"
    checked: original
    note: "M_G(A) 의 작용 (gf)(x) = f(xg) 는 출처의 coind₁AsPi 와 같다. 출처는 A 가 표현일 때 작용이 (gf)(x) = g f(xg) 인 coind₁' 을 따로 두고 A 를 상수함수로 넣으며, f 를 x 에서의 값이 x f(x) 인 함수로 보내는 동형으로 둘을 잇는다. 이 항목의 ι 는 그 상수함수의 넣기를 이 동형으로 옮긴 것이다. 출처는 부분군으로 제한한 것까지 코호몰로지가 사라진다는 것을 잉여류의 대표를 고르고 샤피로 보조정리를 써서 보인다. 이 항목의 (3)은 식으로 적은 호모토피로 직접 보이고, (4)는 대표계가 있다는 것을 가정으로 둔다. (5)는 출처의 coind₁_quotientToInvariants_iso 를 정규부분군의 몫군에 대하여 적은 것이다. (7)의 p 는 출처의 ind₁'_π, 곧 유한 받침 함수의 값을 모두 더하는 사상에 해당하는 것을 유한군의 M_G(A) 에서 적은 것이다."
  - ref: lim-cohomology-of-p-adic-fields
    loc: "1.1절, Definition 1.1 p.6; 2.1절, Proposition 2.3 의 증명 p.14; 2.4절, Corollary 2.1 p.20"
    checked: original
    note: "출처는 쌍대유도 가군을 부분군의 군환 위의 준동형의 가군으로 정의한다. 부분군이 자명한 경우 ℤ[G] 에서 M 으로의 ℤ-준동형은 G 에서 M 으로의 함수와 같고, 이것이 M_G(M) 이다. Proposition 2.3 의 증명은 원소 h 를 맨 앞에 끼워 넣는 호모토피로 분해가 완전함을 보인다. (3)의 h^n 이 첫 변수의 자리에 x 를 넣는 것과 같은 발상이다. Corollary 2.1 은 그 코호몰로지가 0 이라고 차수의 범위를 밝히지 않고 적는다. (2)에 의해 0차에서는 그렇지 않으므로 이 항목은 n ≥ 1 로 적는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이며 $A$, $A'$, $A''$이 덧셈 표기로 쓰는 아벨군이라 하자. $G$-가군, $G$-준동형, 군을 바꾼 가군은 [[g-module|G-가군]]의 것이고, 불변원의 군은 [[invariants-and-norm-map|불변원과 노름 사상]]의 것이다. 코사슬과 $d^n$은 [[group-cochain-complex|군의 코사슬 복합체]]의 것, $Z^n$과 $H^n$은 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것, 맞는 쌍은 [[induced-maps-in-group-cohomology|군 코호몰로지의 유도 사상]]의 것이다.

**함수의 $G$-가군.** $G$에서 $A$로의 함수 전체의 집합을 $M_G(A)$로 쓴다. $f, f' \in M_G(A)$의 합은 값마다의 합이고, $g \in G$와 $f \in M_G(A)$에 대하여 $gf \in M_G(A)$를 모든 $x \in G$에서
$$
(gf)(x) = f(xg)
$$
로 정한다. 아래 (1)에 의해 $M_G(A)$는 $G$-가군이다. 이것을 $A$가 주는 **쌍대유도 가군**(coinduced module)이라 한다. $A$에는 $G$의 작용이 없어도 되고, 있어도 쓰지 않는다.

**함수에 하는 일.** $w : A \to A'$이 군 준동형이면 $f$를 $w \circ f$로 보내는 함수 $M_G(A) \to M_G(A')$을 $M_G(w)$로 쓴다. $f$를 $f(e)$로 보내는 함수 $M_G(A) \to A$를 $\operatorname{ev}_A$로 쓴다.

다음이 성립한다.

1. (가군과 준동형) $M_G(A)$는 $G$-가군이다. $w : A \to A'$과 $w' : A' \to A''$이 군 준동형이면 $M_G(w)$는 $G$-준동형이고, $M_G(i_A)$는 항등함수이며 $M_G(w' \circ w) = M_G(w') \circ M_G(w)$이다. $\operatorname{ev}_A$는 전사인 군 준동형이다.
2. (불변원) $M_G(A)$의 불변원은 정확히 상수함수이고, $a \in A$를 값이 $a$뿐인 함수로 보내는 함수 $A \to M_G(A)^G$는 군의 동형사상이다.
3. (1차부터 사라진다) $n \ge 1$인 정수 $n$과 $F \in C^n(G, M_G(A))$에 대하여 $h^nF \in C^{n-1}(G, M_G(A))$를
   $$
   \begin{aligned}
   &(h^nF)(g_1, \dots, g_{n-1})(x) \\
   &\quad = F(x, g_1, \dots, g_{n-1})(e)
   \end{aligned}
   $$
   로 정하면
   $$
   h^{n+1}(d^nF) + d^{n-1}(h^nF) = F
   $$
   이다. 따라서 $F \in Z^n(G, M_G(A))$이면 $F = d^{n-1}(h^nF)$이고, $n \ge 1$인 모든 $n$에서 $H^n(G, M_G(A)) = \{0\}$이다.
4. (부분군으로 제한) $H$가 $G$의 부분군이고 $T$가 $H$의 [[schreier-transversal|왼쪽 대표계]]라 하자. $T$에서 $A$로의 함수 전체에 값마다의 덧셈을 준 아벨군을 $P$라 하고, $f \in M_G(A)$에 대하여 $\Psi(f) \in M_H(P)$를 $h \in H$, $t \in T$에서 $\Psi(f)(h)(t) = f(th)$로 정하자. $M_G(A)$를 $H$-가군으로 보면 $\Psi : M_G(A) \to M_H(P)$는 $H$-동형사상이다. 따라서 $n \ge 1$인 모든 $n$에서 $H^n(H, M_G(A)) = \{0\}$이다. $H$의 지표가 유한하면 이런 $T$가 있다.
5. (정규부분군의 불변원) $N$이 $G$의 [[normal-subgroup|정규부분군]]이라 하자. $f \in M_G(A)$가 $M_G(A)^N$의 원소인 것은 정확히 $f$가 $N$의 왼쪽 잉여류마다 값이 일정할 때이다. 그런 $f$에 대하여 각 $xN$에서의 값이 $f(x)$인 함수를 $\bar{f} : G/N \to A$라 하면, $f$를 $\bar{f}$로 보내는 함수 $M_G(A)^N \to M_{G/N}(A)$는 $G/N$-동형사상이다.
6. ($G$-가군을 넣기) $A$와 $A'$이 $G$-가군이라 하자. $a \in A$에 대하여 $x \in G$에서의 값이 $xa$인 함수를 $\iota_A(a) \in M_G(A)$라 하자.
   - (i) $\iota_A : A \to M_G(A)$는 단사인 $G$-준동형이고 $\operatorname{ev}_A \circ \iota_A = i_A$이다.
   - (ii) $w : A \to A'$이 $G$-준동형이면 $M_G(w) \circ \iota_A = \iota_{A'} \circ w$이다.
   - (iii) $\varphi : G' \to G$가 군 준동형이고 $E$가 $G'$-가군이며 $(\varphi, w)$가 $(G, A)$에서 $(G', E)$로의 맞는 쌍이라 하자. $f \in M_G(A)$를 $w \circ f \circ \varphi$로 보내는 함수를 $M_\varphi(w) : M_G(A) \to M_{G'}(E)$라 하면 $(\varphi, M_\varphi(w))$는 맞는 쌍이고 $M_\varphi(w) \circ \iota_A = \iota_E \circ w$이다.
7. (유한군에서의 몫) $G$가 유한군이고 $A$, $A'$이 $G$-가군이라 하자. $f \in M_G(A)$에 대하여
   $$
   p_A(f) = \sum_{x \in G} x^{-1}f(x)
   $$
   로 정한 $p_A : M_G(A) \to A$는 전사인 $G$-준동형이다. 모든 $a \in A$에서 $p_A(\iota_A(a)) = |G| \cdot a$이고, 값이 $a$뿐인 함수에서의 $p_A$의 값은 $\operatorname{Nm}_G(a)$이다. $w : A \to A'$이 $G$-준동형이면 $p_{A'} \circ M_G(w) = w \circ p_A$이다. 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.
:::

:::english
Let $G$ be a group with identity element $e$, and let $A$, $A'$, $A''$ be abelian groups written additively. $G$-modules, $G$-homomorphisms and modules with changed group are those of the entry on $G$-modules, and groups of invariants are those of the entry on invariants. Cochains and $d^n$, the groups $Z^n$ and $H^n$, and compatible pairs are those of their own entries.

**The $G$-module of functions.** Write $M_G(A)$ for the set of all functions from $G$ to $A$. The sum of $f, f' \in M_G(A)$ is formed value by value, and for $g \in G$ and $f \in M_G(A)$ the element $gf \in M_G(A)$ is defined by
$$
(gf)(x) = f(xg)
$$
for all $x \in G$. By (1) below, $M_G(A)$ is a $G$-module. It is called the **coinduced module** given by $A$. No action of $G$ on $A$ is needed, and if there is one it is not used.

**Operations on functions.** If $w : A \to A'$ is a group homomorphism, write $M_G(w)$ for the function $M_G(A) \to M_G(A')$ sending $f$ to $w \circ f$. Write $\operatorname{ev}_A$ for the function $M_G(A) \to A$ sending $f$ to $f(e)$.

The following hold.

1. (Module and homomorphisms) $M_G(A)$ is a $G$-module. If $w : A \to A'$ and $w' : A' \to A''$ are group homomorphisms, then $M_G(w)$ is a $G$-homomorphism, $M_G(i_A)$ is the identity function and $M_G(w' \circ w) = M_G(w') \circ M_G(w)$. The function $\operatorname{ev}_A$ is a surjective group homomorphism.
2. (Invariants) The invariants of $M_G(A)$ are exactly the constant functions, and the function $A \to M_G(A)^G$ sending $a \in A$ to the function whose only value is $a$ is an isomorphism of groups.
3. (Vanishing from degree 1 on) For an integer $n \ge 1$ and $F \in C^n(G, M_G(A))$ define $h^nF \in C^{n-1}(G, M_G(A))$ by
   $$
   \begin{aligned}
   &(h^nF)(g_1, \dots, g_{n-1})(x) \\
   &\quad = F(x, g_1, \dots, g_{n-1})(e).
   \end{aligned}
   $$
   Then
   $$
   h^{n+1}(d^nF) + d^{n-1}(h^nF) = F.
   $$
   Hence $F = d^{n-1}(h^nF)$ for $F \in Z^n(G, M_G(A))$, and $H^n(G, M_G(A)) = \{0\}$ for all $n \ge 1$.
4. (Restriction to a subgroup) Let $H$ be a subgroup of $G$ and let $T$ be a left transversal of $H$. Let $P$ be the abelian group of all functions from $T$ to $A$ with addition value by value, and for $f \in M_G(A)$ define $\Psi(f) \in M_H(P)$ by $\Psi(f)(h)(t) = f(th)$ for $h \in H$, $t \in T$. If $M_G(A)$ is regarded as an $H$-module, then $\Psi : M_G(A) \to M_H(P)$ is an $H$-isomorphism. Hence $H^n(H, M_G(A)) = \{0\}$ for all $n \ge 1$. If the index of $H$ is finite, then such a $T$ exists.
5. (Invariants of a normal subgroup) Let $N$ be a normal subgroup of $G$. An element $f \in M_G(A)$ belongs to $M_G(A)^N$ if and only if $f$ is constant on each left coset of $N$. For such $f$ let $\bar{f} : G/N \to A$ be the function whose value at each $xN$ is $f(x)$. Then the function $M_G(A)^N \to M_{G/N}(A)$ sending $f$ to $\bar{f}$ is a $G/N$-isomorphism.
6. (Embedding a $G$-module) Let $A$ and $A'$ be $G$-modules. For $a \in A$ let $\iota_A(a) \in M_G(A)$ be the function whose value at $x \in G$ is $xa$.
   - (i) $\iota_A : A \to M_G(A)$ is an injective $G$-homomorphism and $\operatorname{ev}_A \circ \iota_A = i_A$.
   - (ii) If $w : A \to A'$ is a $G$-homomorphism, then $M_G(w) \circ \iota_A = \iota_{A'} \circ w$.
   - (iii) Let $\varphi : G' \to G$ be a group homomorphism, let $E$ be a $G'$-module and let $(\varphi, w)$ be a compatible pair from $(G, A)$ to $(G', E)$. Let $M_\varphi(w) : M_G(A) \to M_{G'}(E)$ be the function sending $f \in M_G(A)$ to $w \circ f \circ \varphi$. Then $(\varphi, M_\varphi(w))$ is a compatible pair and $M_\varphi(w) \circ \iota_A = \iota_E \circ w$.
7. (Quotients for a finite group) Let $G$ be a finite group and let $A$, $A'$ be $G$-modules. The function $p_A : M_G(A) \to A$ defined for $f \in M_G(A)$ by
   $$
   p_A(f) = \sum_{x \in G} x^{-1}f(x)
   $$
   is a surjective $G$-homomorphism. For all $a \in A$ we have $p_A(\iota_A(a)) = |G| \cdot a$, and the value of $p_A$ at the function whose only value is $a$ is $\operatorname{Nm}_G(a)$. If $w : A \to A'$ is a $G$-homomorphism, then $p_{A'} \circ M_G(w) = w \circ p_A$. The sum is that of the entry on sums over a finite set in an abelian group.
:::

## 직관

$G$ 위의 함수 $f$를 $G$의 원소를 칸으로 하는 표라고 생각합시다. $g$의 작용은 칸을 옮길 뿐이고 칸 안의 값에는 손대지 않습니다. $gf$의 $x$번째 칸에는 $f$의 $xg$번째 칸에 있던 값이 들어갑니다. 특히 $(xf)(e) = f(x)$이므로, 함수 $f$의 모든 값을 "작용한 다음 $e$번째 칸만 읽기"로 알아낼 수 있습니다.

(3)의 식은 이것을 씁니다. $F$가 $n$-코사이클이면 $h^nF$는 $F$의 첫 변수에 $x$를 넣고 $e$번째 칸을 읽은 것을 $x$번째 칸에 적은 표입니다. 값을 적을 칸이 $G$의 원소마다 하나씩 있으므로 변수 하나를 표 안에 넣어 둘 수 있고, 그 덕분에 차수가 하나 낮은 코사슬로 $F$를 되살립니다.

(6)과 (7)은 이런 가군이 어디에나 있다는 말입니다. $G$-가군 $A$의 원소 $a$를 $x$번째 칸에 $xa$를 적은 표로 바꾸면 $A$가 $M_G(A)$ 안에 들어갑니다. 그래서 $A$의 코호몰로지를 알고 싶을 때 $1$차부터 사라지는 가군 안에 $A$를 넣고 비교할 수 있습니다.

## 증명

:::idea
모든 것을 "$x$에서의 값"으로 적어 비교한다. (3)에서는 $(d^nF)(x, g_1, \dots, g_n)(e)$를 펼치면 첫 항이 $F(g_1, \dots, g_n)(x)$이고, 나머지 항이 $d^{n-1}(h^nF)$의 항들과 부호만 반대이다. (4)는 $G$의 원소를 $th$로 쓰는 방법이 하나뿐이라는 것이고, 나머지는 대입이다.
:::

:::hint
$(xF(g_1, \dots, g_n))(e)$는 $F(g_1, \dots, g_n)$의 어느 원소에서의 값인가?
:::

:::hint
(4)에서 $G$의 원소마다 $x = th$인 $t \in T$, $h \in H$가 정확히 하나씩 있다. $h' \in H$에 대하여 $(h'f)(th)$를 두 가지로 읽어 본다.
:::

:::proof
**(1)** 값마다의 합으로 $M_G(A)$는 아벨군이다. $x, g, h \in G$에서 $(ef)(x) = f(x)$이고
$$
\begin{aligned}
(g(hf))(x) &= (hf)(xg) = f(xgh) \\
&= ((gh)f)(x)
\end{aligned}
$$
이며 $(g(f + f'))(x) = f(xg) + f'(xg) = (gf + gf')(x)$이다. 따라서 $M_G(A)$는 $G$-가군이다.

$w$가 준동형이므로 $M_G(w)$는 합을 보존하고, $(w \circ (gf))(x) = w(f(xg)) = (g(w \circ f))(x)$이므로 $G$-준동형이다. 항등함수와 합성에 관한 등식은 함수의 합성의 것이다. $\operatorname{ev}_A$는 값마다의 합의 정의에 의해 준동형이고, 값이 $a$뿐인 함수를 $a$로 보내므로 전사이다.

**(2)** 상수함수 $f$는 $f(xg) = f(x)$이므로 불변원이다. 거꾸로 $f$가 불변원이면 모든 $g \in G$에서 $f(g) = (gf)(e) = f(e)$이므로 $f$는 상수함수이다. $a$를 값이 $a$뿐인 함수로 보내는 함수는 합을 보존하고 전단사이다.

**(3)** $g_1, \dots, g_n, x \in G$라 하자. $d^nF$의 정의에 $(x, g_1, \dots, g_n)$을 넣고 $e$에서의 값을 읽으면, $(xF(g_1, \dots, g_n))(e) = F(g_1, \dots, g_n)(x)$이므로
$$
\begin{aligned}
&h^{n+1}(d^nF)(g_1, \dots, g_n)(x) \\
&\ = F(g_1, \dots, g_n)(x) \\
&\quad - F(xg_1, g_2, \dots, g_n)(e) \\
&\quad - \sum_{i=1}^{n-1} (-1)^i \\
&\qquad\quad F(x, \dots, g_ig_{i+1}, \dots)(e) \\
&\quad - (-1)^n F(x, g_1, \dots, g_{n-1})(e)
\end{aligned}
$$
이다. $g_i$와 $g_{i+1}$을 곱하는 항은 $(x, g_1, \dots, g_n)$에서 $i + 1$번째 항과 $i + 2$번째 항을 곱하는 것이므로 부호가 $(-1)^{i+1} = -(-1)^i$이다. 한편 $(g_1\,(h^nF)(g_2, \dots, g_n))(x) = (h^nF)(g_2, \dots, g_n)(xg_1) = F(xg_1, g_2, \dots, g_n)(e)$이므로
$$
\begin{aligned}
&d^{n-1}(h^nF)(g_1, \dots, g_n)(x) \\
&\ = F(xg_1, g_2, \dots, g_n)(e) \\
&\quad + \sum_{i=1}^{n-1} (-1)^i \\
&\qquad\quad F(x, \dots, g_ig_{i+1}, \dots)(e) \\
&\quad + (-1)^n F(x, g_1, \dots, g_{n-1})(e)
\end{aligned}
$$
이다. 두 식을 더하면 $F(g_1, \dots, g_n)(x)$만 남는다. $n = 1$이면 두 식의 가운데 합은 빈 합이다.

$F \in Z^n(G, M_G(A))$이면 $d^nF = 0$이고 $h^{n+1}$은 합을 보존하므로 $h^{n+1}(d^nF) = 0$이다. 따라서 $F = d^{n-1}(h^nF)$이고, 군의 코호몰로지 군의 (1)의 (ii)에 의해 $[F] = 0$이다.

**(4)** 왼쪽 대표계의 정의에 의해 $x \in G$마다 $t \in xH$인 $t \in T$가 정확히 하나 있고, $t \in xH$인 것은 $x = th$인 $h \in H$가 있다는 것과 같으며 그 $h$는 $t^{-1}x$ 하나뿐이다. 곧 $x = th$인 $(t, h) \in T \times H$가 정확히 하나 있다. 따라서 $\Psi(f) = 0$이면 $f = 0$이고, $F \in M_H(P)$에 대하여 $f(th) = F(h)(t)$로 정한 $f \in M_G(A)$는 $\Psi(f) = F$를 만족한다. $\Psi$는 합을 보존하므로 군의 동형사상이다. $h, h' \in H$, $t \in T$에서
$$
\begin{aligned}
\Psi(h'f)(h)(t) &= (h'f)(th) = f(thh') \\
&= \Psi(f)(hh')(t) \\
&= (h'\Psi(f))(h)(t)
\end{aligned}
$$
이므로 $\Psi$는 $H$-동형사상이다. 군 코호몰로지의 유도 사상의 (4)를 맞는 쌍 $(i_H, \Psi)$에 쓰면 $H^n(H, M_G(A)) \cong H^n(H, M_H(P))$이고, 군 $H$와 아벨군 $P$에 대한 (3)에 의해 $n \ge 1$이면 이것은 $\{0\}$이다. 마지막 문장은 슈라이어 대표계의 (1)의 (vi)이다.

**(5)** $f \in M_G(A)^N$인 것은 모든 $x \in G$, $n \in N$에서 $f(xn) = f(x)$라는 것이고, 이것은 $f$가 왼쪽 잉여류 $xN$마다 값이 일정하다는 것이다. 그런 $f$에서 $\bar{f}$가 정해지고, $\bar{f}(xN) = f(x)$이다. $\varphi \in M_{G/N}(A)$에 대하여 $x$에서의 값이 $\varphi(xN)$인 함수는 $N$의 왼쪽 잉여류마다 값이 일정하므로 $f$를 $\bar{f}$로 보내는 함수는 전단사이고, 합을 보존한다. 불변원과 노름 사상의 (6)에 의해 $G/N$은 $M_G(A)^N$에 $(gN)f = gf$로 작용하고, $x, g \in G$에서
$$
\begin{aligned}
\overline{gf}(xN) &= f(xg) = \bar{f}(xgN) \\
&= \bar{f}((xN)(gN)) \\
&= ((gN)\bar{f})(xN)
\end{aligned}
$$
이므로 이 함수는 $G/N$-동형사상이다.

**(6)** (i) $x(a + b) = xa + xb$이므로 $\iota_A$는 준동형이다. $\iota_A(ga)(x) = xga = \iota_A(a)(xg) = (g\,\iota_A(a))(x)$이므로 $G$-준동형이다. $\iota_A(a)(e) = ea = a$이므로 $\operatorname{ev}_A \circ \iota_A = i_A$이고, 따라서 $\iota_A$는 단사이다.

(ii) $w(xa) = x\,w(a)$이므로 두 함수의 $a$에서의 값은 같다.

(iii) $M_\varphi(w)$는 합을 보존한다. $g', x' \in G'$에서
$$
\begin{aligned}
&M_\varphi(w)(\varphi(g')f)(x') \\
&\quad = w\bigl(f(\varphi(x')\varphi(g'))\bigr) \\
&\quad = w\bigl(f(\varphi(x'g'))\bigr) \\
&\quad = \bigl(g'\,M_\varphi(w)(f)\bigr)(x')
\end{aligned}
$$
이므로 $(\varphi, M_\varphi(w))$는 맞는 쌍이다. $(\varphi, w)$가 맞는 쌍이므로 $M_\varphi(w)(\iota_A(a))(x') = w(\varphi(x')a) = x'w(a) = \iota_E(w(a))(x')$이다.

**(7)** 아벨군 값의 유한집합 위의 합의 (4)의 (i)에 의해 $p_A$는 준동형이다. $g \in G$라 하자. $x$를 $xg$로 보내는 함수는 [[group-basic-properties|군의 기본 성질]]의 (10)에 의해 $G$에서 $G$로의 전단사이므로, $y = xg$로 바꾸면 $x^{-1} = gy^{-1}$이고
$$
\begin{aligned}
p_A(gf) &= \sum_{x \in G} x^{-1}f(xg) \\
&= \sum_{y \in G} gy^{-1}f(y) \\
&= g\,p_A(f)
\end{aligned}
$$
이다. 둘째 등호는 아벨군 값의 유한집합 위의 합의 (3), 셋째 등호는 G-가군의 (2)이다. $e$에서의 값이 $a$이고 다른 원소에서의 값이 $0$인 함수 $f$에 대하여, 아벨군 값의 유한집합 위의 합의 (4)의 (iv)에 의해 $p_A(f) = e^{-1}a = a$이다. 따라서 $p_A$는 전사이다.

$x^{-1}\iota_A(a)(x) = x^{-1}xa = a$이므로 아벨군 값의 유한집합 위의 합의 (4)의 (iii)에 의해 $p_A(\iota_A(a)) = |G| \cdot a$이다. $x$를 $x^{-1}$로 보내는 함수는 $G$에서 $G$로의 전단사이므로 값이 $a$뿐인 함수에서 $p_A$의 값은 $\sum_{x \in G} x^{-1}a = \operatorname{Nm}_G(a)$이다. $w$가 $G$-준동형이면 $w(x^{-1}f(x)) = x^{-1}w(f(x))$이므로 아벨군 값의 유한집합 위의 합의 (5)의 (i)에 의해 $w(p_A(f)) = p_{A'}(w \circ f)$이다.
:::

## 예시와 반례

:::example[원소가 둘인 군]
$G = \{e, \sigma\}$이면 $M_G(\mathbb{Z})$의 원소는 두 정수 $(f(e), f(\sigma)) = (a, b)$로 정해집니다. $(\sigma f)(e) = f(\sigma)$, $(\sigma f)(\sigma) = f(e)$이므로 $\sigma(a, b) = (b, a)$, 곧 $\sigma$는 두 값을 맞바꿉니다. 불변원은 $(a, a)$ 꼴이고, 이것은 (2)의 상수함수입니다.

$G$가 $\mathbb{Z}$에 $\sigma a = -a$로 작용하면 (6)의 $\iota$는 $a$를 $(a, -a)$로, (7)의 $p$는 $(a, b)$를 $a - b$로 보냅니다. $p(\iota(a)) = 2a$이고 $p(a, a) = 0 = \operatorname{Nm}_G(a)$입니다.
:::

:::example[1-코사이클을 되살리기]
같은 $G$에서 $F \in Z^1(G, M_G(\mathbb{Z}))$라 합시다. $F(\sigma) = (a, b)$이면 $F(e) = F(\sigma\sigma) = F(\sigma) + \sigma F(\sigma) = (a + b, a + b)$이고, $1$-코사이클은 $F(e) = 0$을 만족하므로 $b = -a$입니다. (3)의 $h^1F$는 $x$에서의 값이 $F(x)(e)$인 함수, 곧 $(0, a)$입니다. 실제로 $\sigma(0, a) - (0, a) = (a, -a) = F(\sigma)$입니다.
:::

:::counterexample[0차는 사라지지 않는다]
$n \ge 1$이라는 조건은 필요합니다. (2)에 의해 $H^0(G, M_G(A)) \cong A$이므로 $A \ne \{0\}$이면 $0$차 코호몰로지는 $\{0\}$이 아닙니다.
:::

:::counterexample[왼쪽에 곱하면 작용이 아니다]
$(gf)(x) = f(xg)$ 대신 $(gf)(x) = f(gx)$로 정하면 $(g(hf))(x) = (hf)(gx) = f(hgx)$이고 $((gh)f)(x) = f(ghx)$입니다. $gh \ne hg$인 $g$, $h$가 있고 $A \ne \{0\}$이면 $gh$에서만 $0$이 아닌 값을 갖는 $f$에 대하여 $x = e$에서의 두 값이 다릅니다. 따라서 이것은 작용이 아닙니다.
:::

## 확인 질문

:::check[$M_G(A)$의 $G$-부분가군도 $1$차 코호몰로지가 $\{0\}$인가?]
아닐 수 있습니다. 원소가 둘인 군이 $\mathbb{Z}$에 부호를 바꾸며 작용하면 $H^1(G, \mathbb{Z}) \cong \mathbb{Z}/2\mathbb{Z}$이지만, (6)의 (i)에 의해 이 $\mathbb{Z}$는 $M_G(\mathbb{Z})$의 $G$-부분가군 $\iota(\mathbb{Z})$와 $G$-동형입니다.
:::

:::check[$A$가 $G$-가군일 때 $M_G(A)$의 작용은 $A$의 작용에 따라 달라지는가?]
달라지지 않습니다. $(gf)(x) = f(xg)$에는 $A$의 작용이 나오지 않습니다. $A$의 작용은 $A$를 $M_G(A)$에 넣는 $\iota_A$와, $G$가 유한군일 때의 $p_A$에 나옵니다.
:::
