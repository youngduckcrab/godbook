---
title: 샤피로 보조정리
title_en: Shapiro's Lemma
aliases: [부분군에서 쌍대유도한 가군, 쌍대유도, 샤피로 정리, Shapiro's lemma, coinduction, coinduced module from a subgroup]
kind: theorem
field: group-theory
msc: ["20J06"]
level: undergrad
summary: 부분군 H 의 가군 B 에서, G 위의 함수 가운데 H 의 작용과 어울리는 것을 모아 G-가군을 만든다. H 의 왼쪽 대표계가 있으면, 포함 함수와 항등원에서의 값이 주는 사상은 이 G-가군의 코호몰로지에서 B 의 H 코호몰로지로의 동형이다. 지표가 유한한 부분군에서는 언제나 성립한다.
requires: [group, subgroup, g-module, coinduced-module-of-functions, induced-maps-in-group-cohomology, cohomology-groups-of-a-group, long-exact-sequence-in-group-cohomology, schreier-transversal, five-lemma, dimension-shifting]
proof: full
sources:
  - ref: lim-cohomology-of-p-adic-fields
    loc: "1.1절, Definition 1.1 p.6; 2.4절, Proposition 2.10 p.19–20"
    checked: original
    note: "출처는 쌍대유도 가군을 ℤ[G] 에서 M 으로의 ℤ[H]-준동형의 가군으로 정의하고, 이것은 이 항목의 조건 f(hx) = h f(x) 를 만족하는 함수의 가군과 같은 것이다. 출처의 증명은 ℤ[G] 의 사영 분해를 ℤ[H] 의 사영 분해로도 보고 수반 관계를 쓰므로 부분군에 조건이 없다. 이 항목은 사영 분해를 쓰지 않고 차원 이동으로 증명하며, 그 대신 왼쪽 대표계가 있다고 가정한다. 또 동형을 주는 사상이 부분군으로의 제한과 e 에서의 값이라는 것을 진술에 적는다. 차원 이동에 의한 증명은 이 사이트가 적은 것이다."
  - ref: mathlib4-group-cohomology
    loc: "RepresentationTheory/Coinduced.lean:59–63 (coindV), 81–91 (coind, coe_coind_apply), 144–157 (PreservesEpimorphisms); RepresentationTheory/Homological/GroupCohomology/Shapiro.lean:14–22 (머리말), 47–63 (linearYonedaObjResProjectiveResolutionIso, coindIso)"
    checked: original
    note: "coindV 의 조건과 작용은 이 항목의 것과 같다. coindIso 는 사영 분해로 만든 동형이다. 출처는 쌍대유도가 전사를 전사로 보낸다는 것을 잉여류의 대표와 원상을 골라 증명하고, 이 항목의 (4)의 (ii)는 왼쪽 대표계와 단면이 주어졌다고 가정하여 쌍대유도한 단면을 식으로 적는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이며 $H$가 $G$의 [[subgroup|부분군]], $\kappa : H \to G$가 포함 함수, $B$가 $H$-가군이라 하자. $H$-가군과 $G$-부분가군은 [[g-module|G-가군]]의 것이고, $M_G(B)$, $M_H(B)$, $M_G(w)$, $\operatorname{ev}_B$, $\iota_A$는 [[coinduced-module-of-functions|함수로 만든 쌍대유도 가군]]의 것이다. 맞는 쌍과 $H^n(\varphi, w)$, $w_*$, $\varphi^*$는 [[induced-maps-in-group-cohomology|군 코호몰로지의 유도 사상]]의 것, $H^n$은 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이고, $H$-가군의 짧은 완전열, 들어올림 조건의 (다), 연결 준동형은 [[long-exact-sequence-in-group-cohomology|군 코호몰로지의 긴 완전열]]의 것이다. 왼쪽 대표계는 [[schreier-transversal|슈라이어 대표계]]의 것이다.

**부분군에서 쌍대유도한 가군.** $B$를 아벨군으로 보고 만든 $M_G(B)$의 원소 $f$ 가운데 모든 $h \in H$, $x \in G$에서
$$
f(hx) = h\,f(x)
$$
인 것 전체의 집합을 $\operatorname{Coind}_H^G(B)$로 쓴다. 아래 (1)에 의해 이것은 $M_G(B)$의 $G$-부분가군이고, 작용은 $(gf)(x) = f(xg)$이다. 이 $G$-가군을 $B$를 $H$에서 $G$로 **쌍대유도한 가군**(coinduced module)이라 한다. $f$를 $f(e)$로 보내는 함수 $\operatorname{Coind}_H^G(B) \to B$를 $\operatorname{ev}_B^H$로 쓴다.

다음이 성립한다. $n$은 정수이다.

1. (가군과 준동형)
   - (i) $\operatorname{Coind}_H^G(B)$는 $M_G(B)$의 $G$-부분가군이고, $(\kappa, \operatorname{ev}_B^H)$는 $(G, \operatorname{Coind}_H^G(B))$에서 $(H, B)$로의 맞는 쌍이다.
   - (ii) $B'$이 $H$-가군이고 $w : B \to B'$이 $H$-준동형이면, $f$를 $w \circ f$로 보내는 함수 $\operatorname{Coind}_H^G(w) : \operatorname{Coind}_H^G(B) \to \operatorname{Coind}_H^G(B')$은 $G$-준동형이고 $\operatorname{ev}_{B'}^H \circ \operatorname{Coind}_H^G(w) = w \circ \operatorname{ev}_B^H$이다.
2. (양 끝의 부분군) $H = \{e\}$이면 $\operatorname{Coind}_H^G(B) = M_G(B)$이다. $H = G$이면 $\operatorname{ev}_B^H : \operatorname{Coind}_G^G(B) \to B$는 $G$-동형사상이다.
3. (함수의 가군을 쌍대유도하기) $D$가 아벨군이면, $f$를 $x \in G$에서의 값이 $f(x)(e)$인 함수로 보내는 함수
   $$
   \operatorname{Coind}_H^G(M_H(D)) \to M_G(D)
   $$
   는 $G$-동형사상이다. 따라서 $n \ge 1$이면 $H^n(G, \operatorname{Coind}_H^G(M_H(D))) = \{0\}$이다.

(4)와 (5)에서는 $H$의 왼쪽 대표계 $T$가 있다고 하자. $H$의 지표가 유한하면 그런 $T$가 있다.

4. (대표계로 적기)
   - (i) $f$를 $t \in T$에서의 값이 $f(t^{-1})$인 함수로 보내는 것은 $\operatorname{Coind}_H^G(B)$에서 $T$에서 $B$로의 함수 전체에 값마다의 덧셈을 준 군으로의 군의 동형사상이다.
   - (ii) $0 \to B' \xrightarrow{u} B \xrightarrow{v} B'' \to 0$이 (다)를 만족하는 $H$-가군의 짧은 완전열이면
     $$
     \begin{aligned}
     0 &\to \operatorname{Coind}_H^G(B') \\
     &\to \operatorname{Coind}_H^G(B) \\
     &\to \operatorname{Coind}_H^G(B'') \to 0
     \end{aligned}
     $$
     은 (다)를 만족하는 $G$-가군의 짧은 완전열이다. 가운데 두 화살표는 $\operatorname{Coind}_H^G(u)$와 $\operatorname{Coind}_H^G(v)$이다.
5. (샤피로 보조정리) $\operatorname{sh}_B^n = H^n(\kappa, \operatorname{ev}_B^H)$로 쓰자.
   - (i) 모든 정수 $n$에서
     $$
     \begin{aligned}
     &\operatorname{sh}_B^n : \\
     &\quad H^n(G, \operatorname{Coind}_H^G(B)) \\
     &\qquad \to H^n(H, B)
     \end{aligned}
     $$
     는 동형사상이다.
   - (ii) (4)의 (ii)의 두 짧은 완전열의 연결 준동형을 $H$ 쪽에서 $\delta^n$, $G$ 쪽에서 $\hat{\delta}^n$이라 하면 $\operatorname{sh}_{B'}^{n+1} \circ \hat{\delta}^n = \delta^n \circ \operatorname{sh}_{B''}^n$이다.
6. ($G$-가군에서 온 경우) $A$가 $G$-가군이라 하고 $H$-가군으로도 보자. 모든 $a \in A$에서 $\iota_A(a) \in \operatorname{Coind}_H^G(A)$이다. $\iota_A$의 공역을 $\operatorname{Coind}_H^G(A)$로 바꾼 것을 $j_A^H$라 하면, $j_A^H : A \to \operatorname{Coind}_H^G(A)$는 단사인 $G$-준동형이고
   $$
   \begin{aligned}
   &H^n(\kappa, \operatorname{ev}_A^H) \circ (j_A^H)_* \\
   &\quad = \kappa^* : \\
   &\qquad H^n(G, A) \to H^n(H, A)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $G$ be a group with identity element $e$, let $H$ be a subgroup of $G$ with inclusion $\kappa : H \to G$, and let $B$ be an $H$-module. $H$-modules and $G$-submodules are those of the entry on $G$-modules, and $M_G(B)$, $M_H(B)$, $M_G(w)$, $\operatorname{ev}_B$, $\iota_A$ are those of the entry on the coinduced module of functions. Compatible pairs, $H^n(\varphi, w)$, $w_*$ and $\varphi^*$ are those of the entry on induced maps, $H^n$ is that of the entry on cohomology groups, and short exact sequences of $H$-modules, part (c) of the lifting condition and connecting homomorphisms are those of the entry on the long exact sequence. Left transversals are those of their own entry.

**The module coinduced from a subgroup.** Regard $B$ as an abelian group and form $M_G(B)$. Write $\operatorname{Coind}_H^G(B)$ for the set of all $f \in M_G(B)$ such that
$$
f(hx) = h\,f(x)
$$
for all $h \in H$, $x \in G$. By (1) below it is a $G$-submodule of $M_G(B)$, with action $(gf)(x) = f(xg)$. This $G$-module is called the module **coinduced** from $H$ to $G$ by $B$. Write $\operatorname{ev}_B^H$ for the function $\operatorname{Coind}_H^G(B) \to B$ sending $f$ to $f(e)$.

The following hold. Here $n$ is an integer.

1. (Module and homomorphisms)
   - (i) $\operatorname{Coind}_H^G(B)$ is a $G$-submodule of $M_G(B)$, and $(\kappa, \operatorname{ev}_B^H)$ is a compatible pair from $(G, \operatorname{Coind}_H^G(B))$ to $(H, B)$.
   - (ii) If $B'$ is an $H$-module and $w : B \to B'$ is an $H$-homomorphism, then the function $\operatorname{Coind}_H^G(w) : \operatorname{Coind}_H^G(B) \to \operatorname{Coind}_H^G(B')$ sending $f$ to $w \circ f$ is a $G$-homomorphism and $\operatorname{ev}_{B'}^H \circ \operatorname{Coind}_H^G(w) = w \circ \operatorname{ev}_B^H$.
2. (The two extreme subgroups) If $H = \{e\}$, then $\operatorname{Coind}_H^G(B) = M_G(B)$. If $H = G$, then $\operatorname{ev}_B^H : \operatorname{Coind}_G^G(B) \to B$ is a $G$-isomorphism.
3. (Coinducing a module of functions) If $D$ is an abelian group, then the function
   $$
   \operatorname{Coind}_H^G(M_H(D)) \to M_G(D)
   $$
   sending $f$ to the function whose value at $x \in G$ is $f(x)(e)$ is a $G$-isomorphism. Hence $H^n(G, \operatorname{Coind}_H^G(M_H(D))) = \{0\}$ for $n \ge 1$.

In (4) and (5) assume that $H$ has a left transversal $T$. If the index of $H$ is finite, then such a $T$ exists.

4. (Description by a transversal)
   - (i) Sending $f$ to the function whose value at $t \in T$ is $f(t^{-1})$ is an isomorphism of groups from $\operatorname{Coind}_H^G(B)$ to the group of all functions from $T$ to $B$ with addition value by value.
   - (ii) If $0 \to B' \xrightarrow{u} B \xrightarrow{v} B'' \to 0$ is a short exact sequence of $H$-modules satisfying (c), then
     $$
     \begin{aligned}
     0 &\to \operatorname{Coind}_H^G(B') \\
     &\to \operatorname{Coind}_H^G(B) \\
     &\to \operatorname{Coind}_H^G(B'') \to 0
     \end{aligned}
     $$
     is a short exact sequence of $G$-modules satisfying (c). The two middle arrows are $\operatorname{Coind}_H^G(u)$ and $\operatorname{Coind}_H^G(v)$.
5. (Shapiro's lemma) Write $\operatorname{sh}_B^n = H^n(\kappa, \operatorname{ev}_B^H)$.
   - (i) For all integers $n$,
     $$
     \begin{aligned}
     &\operatorname{sh}_B^n : \\
     &\quad H^n(G, \operatorname{Coind}_H^G(B)) \\
     &\qquad \to H^n(H, B)
     \end{aligned}
     $$
     is an isomorphism.
   - (ii) If $\delta^n$ and $\hat{\delta}^n$ are the connecting homomorphisms of the two short exact sequences in (4)(ii), for $H$ and for $G$ respectively, then $\operatorname{sh}_{B'}^{n+1} \circ \hat{\delta}^n = \delta^n \circ \operatorname{sh}_{B''}^n$.
6. (The case of a $G$-module) Let $A$ be a $G$-module, regarded also as an $H$-module. Then $\iota_A(a) \in \operatorname{Coind}_H^G(A)$ for all $a \in A$. If $j_A^H$ is $\iota_A$ with codomain $\operatorname{Coind}_H^G(A)$, then $j_A^H : A \to \operatorname{Coind}_H^G(A)$ is an injective $G$-homomorphism and
   $$
   \begin{aligned}
   &H^n(\kappa, \operatorname{ev}_A^H) \circ (j_A^H)_* \\
   &\quad = \kappa^* : \\
   &\qquad H^n(G, A) \to H^n(H, A).
   \end{aligned}
   $$
:::

## 직관

$H$의 가군 $B$를 $G$의 가군으로 키우는 방법이 하나 있습니다. $G$ 위의 $B$ 값 함수 가운데, 왼쪽에 $h \in H$를 곱하면 값에 $h$가 작용하는 것만 모으는 것입니다. 이런 함수는 오른쪽 잉여류 $Hx$마다 한 곳의 값만 정하면 나머지가 따라 정해집니다. 그래서 $\operatorname{Coind}_H^G(B)$는 $B$를 $H$의 오른쪽 잉여류의 개수만큼 늘어놓은 것이고, $G$는 그 자리들을 옮깁니다.

샤피로 보조정리는 이렇게 키운 $G$-가군의 코호몰로지를 $H$에서 계산할 수 있다는 말입니다. 코사이클의 변수를 $H$의 원소로 제한하고 값을 $e$에서 읽는 것만으로 잃는 것이 없습니다. 잉여류의 자리를 옮기는 부분은 $G$의 원소가 맡으므로, 새로운 정보는 한 자리에 머무는 $H$의 원소들에만 있습니다.

증명은 차원 이동입니다. $0$차에서는 양쪽의 불변원을 직접 견주고, 차수를 하나 올릴 때마다 $B$를 $M_H(B)$에 넣은 몫으로 바꿉니다. 이 과정에서 $\operatorname{Coind}_H^G$가 짧은 완전열을 짧은 완전열로 보낸다는 것과, $M_H$를 쌍대유도하면 $M_G$가 된다는 것이 필요합니다.

## 증명

:::idea
$n = 0$에서 직접 보인 뒤, $0 \to B \to M_H(B) \to B^{\uparrow} \to 0$과 이것을 쌍대유도한 열의 긴 완전열을 견준다. 두 가운데 가군은 $1$차부터 코호몰로지가 $\{0\}$이므로 $n$차의 진술이 $n - 1$차의 진술로 옮겨진다.
:::

:::hint
$f \in \operatorname{Coind}_H^G(B)$가 $G$의 불변원이면 $f$는 상수함수이다. 그 값 $b$와 $h \in H$에 대하여 $f(h)$를 두 가지로 읽어 본다.
:::

:::hint
$T$가 $H$의 왼쪽 대표계이면 $G$의 원소마다 $x = ht^{-1}$인 $h \in H$, $t \in T$가 정확히 하나씩 있다. (4)의 (ii)에서 단면을 $t^{-1}$에서 먼저 정하고 $H$의 작용으로 넓힌다.
:::

:::hint
$n = 1$에서는 두 긴 완전열의 $H^0$, $H^0$, $H^1$, $\{0\}$ 부분을 [[five-lemma|다섯 보조정리]]로 견준다.
:::

:::proof
**(1)** (i) $f, f' \in \operatorname{Coind}_H^G(B)$이면 $(f - f')(hx) = h\,f(x) - h\,f'(x) = h\,(f - f')(x)$이고 값이 $0$뿐인 함수도 조건을 만족하므로 $\operatorname{Coind}_H^G(B)$는 $M_G(B)$의 부분군이다. $g \in G$이면 $(gf)(hx) = f(hxg) = h\,f(xg) = h\,(gf)(x)$이므로 $G$-부분가군이다. $h \in H$에서 $\operatorname{ev}_B^H(hf) = (hf)(e) = f(h) = f(he) = h\,f(e)$이므로 $(\kappa, \operatorname{ev}_B^H)$는 맞는 쌍이다.

(ii) $w(f(hx)) = w(h\,f(x)) = h\,w(f(x))$이므로 $w \circ f \in \operatorname{Coind}_H^G(B')$이다. 함수로 만든 쌍대유도 가군의 (1)에 의해 $M_G(w)$는 $G$-준동형이므로 그 제한 $\operatorname{Coind}_H^G(w)$도 그렇다. 두 합성의 $f$에서의 값은 모두 $w(f(e))$이다.

**(2)** $H = \{e\}$이면 조건은 $f(ex) = e\,f(x)$이고 이것은 모든 $f$에서 성립한다. $H = G$라 하자. $\kappa = i_G$이므로 (1)의 (i)에 의해 $\operatorname{ev}_B^H$는 $G$-준동형이다. $f \in \operatorname{Coind}_G^G(B)$이면 $f(x) = f(xe) = x\,f(e)$이므로 $f = \iota_B(f(e))$이고, 거꾸로 $b \in B$이면 $\iota_B(b)(hx) = hxb = h\,\iota_B(b)(x)$이므로 $\iota_B(b) \in \operatorname{Coind}_G^G(B)$이며 그 $e$에서의 값은 $b$이다. 따라서 $\operatorname{ev}_B^H$는 전단사이다.

**(3)** 주어진 함수를 $\theta$라 하자. $f \in \operatorname{Coind}_H^G(M_H(D))$이면 $x \in G$, $h \in H$에서
$$
\begin{aligned}
\theta(f)(hx) &= f(hx)(e) = (h\,f(x))(e) \\
&= f(x)(h)
\end{aligned}
$$
이다. 따라서 $f$는 $\theta(f)$로 정해지고 $\theta$는 단사이다. $F \in M_G(D)$에 대하여 $f(x)(h) = F(hx)$로 $f : G \to M_H(D)$를 정하면, $h, h' \in H$에서 $f(h'x)(h) = F(hh'x) = f(x)(hh') = (h'f(x))(h)$이므로 $f \in \operatorname{Coind}_H^G(M_H(D))$이고 $\theta(f)(x) = F(x)$이다. 따라서 $\theta$는 전사이다. $\theta$는 합을 보존하고 $\theta(gf)(x) = f(xg)(e) = (g\,\theta(f))(x)$이므로 $G$-동형사상이다.

군 코호몰로지의 유도 사상의 (4)에 의해 두 $G$-가군의 코호몰로지 군은 동형이고, 함수로 만든 쌍대유도 가군의 (3)에 의해 $n \ge 1$이면 $H^n(G, M_G(D)) = \{0\}$이다.

**(4)** $H$의 지표가 유한하면 왼쪽 대표계가 있다는 것은 슈라이어 대표계의 (1)의 (vi)이다. $x \in G$라 하자. $t \in x^{-1}H$인 $t \in T$가 정확히 하나 있고, 이것은 $x = ht^{-1}$인 $h \in H$가 있다는 것과 같으며 그 $h$는 $xt$ 하나뿐이다. 곧 $x = ht^{-1}$인 $(h, t) \in H \times T$가 정확히 하나 있다.

(i) $f \in \operatorname{Coind}_H^G(B)$이면 $f(ht^{-1}) = h\,f(t^{-1})$이므로 $f$는 $t^{-1}$에서의 값으로 정해진다. 거꾸로 함수 $b : T \to B$가 주어지면 $f(ht^{-1}) = h\,b(t)$로 $f : G \to B$를 정할 수 있고, $h' \in H$에서 $f(h'ht^{-1}) = h'h\,b(t) = h'f(ht^{-1})$이므로 $f \in \operatorname{Coind}_H^G(B)$이다. 합은 값마다의 것이므로 이 대응은 군의 동형사상이다.

(ii) $s : B'' \to B$가 모든 $c \in B''$에서 $v(s(c)) = c$인 함수라 하자. (1)의 (ii)에 의해 두 화살표는 $G$-준동형이다. $u$가 단사이므로 $\operatorname{Coind}_H^G(u)$는 단사이다. $v \circ u = 0$이므로 그 상은 $\operatorname{Coind}_H^G(v)$의 핵에 포함된다. 거꾸로 $f \in \operatorname{Coind}_H^G(B)$이고 $v \circ f = 0$이면 $f = u \circ k$인 함수 $k : G \to B'$이 정확히 하나 있고, $u(k(hx)) = f(hx) = h\,u(k(x)) = u(h\,k(x))$이며 $u$가 단사이므로 $k(hx) = h\,k(x)$이다. 곧 $k \in \operatorname{Coind}_H^G(B')$이다.

$f \in \operatorname{Coind}_H^G(B'')$에 대하여 $S(f)(ht^{-1}) = h\,s(f(t^{-1}))$로 정하면 (i)의 증명에서처럼 $S(f) \in \operatorname{Coind}_H^G(B)$이고
$$
\begin{aligned}
v(S(f)(ht^{-1})) &= h\,v(s(f(t^{-1}))) \\
&= h\,f(t^{-1}) = f(ht^{-1})
\end{aligned}
$$
이다. 따라서 $\operatorname{Coind}_H^G(v)$는 전사이고 $S$는 (다)의 함수이다.

**(5)** (ii) $(\kappa, \operatorname{ev}_{B'}^H)$, $(\kappa, \operatorname{ev}_B^H)$, $(\kappa, \operatorname{ev}_{B''}^H)$는 (1)의 (i)에 의해 맞는 쌍이고, (1)의 (ii)에 의해 두 짧은 완전열의 화살표와 어울린다. (4)의 (ii)의 두 짧은 완전열은 모두 (다)를 만족하므로 군 코호몰로지의 긴 완전열의 (5)를 쓰면 된다.

(i) $n < 0$이면 양쪽의 원소가 하나이다. $n \ge 0$에서는 다음을 $n$에 대한 귀납법으로 보인다. "모든 $H$-가군 $B$에서 $\operatorname{sh}_B^n$은 동형사상이다."

$n = 0$이라 하자. $f$가 $\operatorname{Coind}_H^G(B)$의 불변원이면 함수로 만든 쌍대유도 가군의 (2)에 의해 $f$는 어떤 $b \in B$에 대하여 값이 $b$뿐인 함수이고, $h \in H$에서 $b = f(he) = h\,f(e) = hb$이므로 $b \in B^H$이다. 거꾸로 $b \in B^H$이면 값이 $b$뿐인 함수는 $\operatorname{Coind}_H^G(B)$의 불변원이다. 따라서 $\operatorname{ev}_B^H$는 $\operatorname{Coind}_H^G(B)$의 불변원의 군에서 $B^H$로의 동형사상이다. 군 코호몰로지의 유도 사상의 (1)에 의해 $\operatorname{sh}_B^0$은 $[f]$를 $[f(e)]$로 보내므로, [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 (2)에 의해 동형사상이다.

$n \ge 1$이고 $n - 1$에서 성립한다고 하자. $B$가 $H$-가군이라 하고 [[dimension-shifting|차원 이동]]의 (1)을 군 $H$에 쓰면, (다)를 만족하는 $H$-가군의 짧은 완전열
$$
0 \to B \to M_H(B) \xrightarrow{\pi_B} B^{\uparrow} \to 0
$$
이 있다. 이것과, (4)의 (ii)가 주는 $\operatorname{Coind}_H^G$의 짧은 완전열의 연결 준동형을 각각 $\delta^{n-1}$, $\hat{\delta}^{n-1}$이라 하자. (ii)에 의해 $\operatorname{sh}_B^n \circ \hat{\delta}^{n-1} = \delta^{n-1} \circ \operatorname{sh}_{B^{\uparrow}}^{n-1}$이다. $k \ge 1$이면 함수로 만든 쌍대유도 가군의 (3)에 의해 $H^k(H, M_H(B)) = \{0\}$이고, (3)을 $D = B$에 쓰면 $H^k(G, \operatorname{Coind}_H^G(M_H(B))) = \{0\}$이다.

$n \ge 2$이면 $n - 1 \ge 1$이므로 군 코호몰로지의 긴 완전열의 (6)의 (ii)에 의해 $\delta^{n-1}$과 $\hat{\delta}^{n-1}$은 동형사상이다. 귀납 가정에 의해 $\operatorname{sh}_{B^{\uparrow}}^{n-1}$도 동형사상이므로 $\operatorname{sh}_B^n$은 동형사상이다.

$n = 1$이면 군 코호몰로지의 긴 완전열의 (3)에 의해 두 열
$$
\begin{gathered}
H^0(G, \operatorname{Coind}_H^G(M_H(B))) \\
\to H^0(G, \operatorname{Coind}_H^G(B^{\uparrow})) \\
\xrightarrow{\hat{\delta}^0} H^1(G, \operatorname{Coind}_H^G(B)) \to 0 \to 0
\end{gathered}
$$
과
$$
\begin{gathered}
H^0(H, M_H(B)) \to H^0(H, B^{\uparrow}) \\
\xrightarrow{\delta^0} H^1(H, B) \to 0 \to 0
\end{gathered}
$$
은 완전하다. 앞의 것에서 뒤의 것으로의 세로 준동형을 차례로 $\operatorname{sh}_{M_H(B)}^0$, $\operatorname{sh}_{B^{\uparrow}}^0$, $\operatorname{sh}_B^1$과 영가군 사이의 두 함수로 두자. 첫 네모는 (1)의 (ii)의 등식에 군 코호몰로지의 유도 사상의 (2)를 쓰면 가환이고, 둘째 네모는 (ii)에 의해 가환이며, 나머지는 영가군으로 가므로 가환이다. $n = 0$의 경우에 의해 처음 두 세로 준동형은 동형사상이므로, 다섯 보조정리의 (3)에 의해 $\operatorname{sh}_B^1$은 동형사상이다.

**(6)** $h \in H$, $x \in G$에서 $\iota_A(a)(hx) = hxa = h\,\iota_A(a)(x)$이므로 $\iota_A(a) \in \operatorname{Coind}_H^G(A)$이다. 함수로 만든 쌍대유도 가군의 (6)의 (i)에 의해 $j_A^H$는 단사인 $G$-준동형이고 $\operatorname{ev}_A^H \circ j_A^H = i_A$이다. 따라서 군 코호몰로지의 유도 사상의 (2)에 의해 $H^n(\kappa, \operatorname{ev}_A^H) \circ H^n(i_G, j_A^H) = H^n(\kappa, i_A)$이고, 그 (5)와 (6)에 의해 이것은 주어진 등식이다.
:::

## 예시와 반례

:::example[세 원소의 대칭군과 순환 부분군]
$G = S_3$이고 $H$가 길이 $3$인 순환치환이 생성하는 부분군이라 합시다. $H$의 지표는 $2$이므로 (5)를 쓸 수 있습니다. $B = \mathbb{Z}_3$에 $H$가 자명하게 작용하면 $H^1(H, \mathbb{Z}_3)$은 $H$에서 $\mathbb{Z}_3$으로의 준동형의 군이므로 원소가 $3$개입니다. 따라서 $H^1(S_3, \operatorname{Coind}_H^{S_3}(\mathbb{Z}_3))$도 원소가 $3$개입니다.

(4)의 (i)에 의해 $\operatorname{Coind}_H^{S_3}(\mathbb{Z}_3)$의 원소는 $T$의 두 원소에 대응하는 값 두 개로 정해지므로 모두 $9$개입니다.
:::

:::example[원소가 하나인 부분군]
$H = \{e\}$이면 $G$ 자신이 $H$의 왼쪽 대표계입니다. (2)에 의해 $\operatorname{Coind}_{\{e\}}^G(B) = M_G(B)$이므로 (5)는 $H^n(G, M_G(B)) \cong H^n(\{e\}, B)$라는 것입니다. $n \ge 1$이면 오른쪽이 $\{0\}$이고, 이것은 함수로 만든 쌍대유도 가군의 (3)과 맞습니다.
:::

:::counterexample[쌍대유도하지 않은 가군]
$B$가 $G$-가군이기도 할 때 $H^n(G, B)$와 $H^n(H, B)$는 다를 수 있습니다. 앞의 $G = S_3$이 $\mathbb{Z}_3$에 자명하게 작용한다고 합시다. $S_3$은 호환으로 생성되고, 호환 $\tau$와 준동형 $f : S_3 \to \mathbb{Z}_3$에서 $2f(\tau) = f(\tau\tau) = 0$이므로 $f(\tau) = 0$입니다. 따라서 $H^1(S_3, \mathbb{Z}_3) = \{0\}$이지만 $H^1(H, \mathbb{Z}_3)$은 원소가 $3$개입니다.
:::

:::counterexample[값을 읽는 함수는 G-준동형이 아니다]
$A$가 $G$-가군이고 $H \ne G$일 때 $\operatorname{ev}_A^H : \operatorname{Coind}_H^G(A) \to A$는 $G$-준동형이 아닐 수 있습니다. 앞의 $S_3$과 $H$에서 $f \in \operatorname{Coind}_H^{S_3}(\mathbb{Z}_3)$을 $H$에서 값이 $[1]$, $H$ 밖에서 값이 $[0]$인 함수라 하면, $g \notin H$에서 $(gf)(e) = f(g) = [0]$이지만 $g\,f(e) = [1]$입니다. 그래서 (1)의 (i)은 $H$의 원소에 대해서만 말합니다.
:::

## 확인 질문

:::check[$H$의 지표가 유한하고 $H^2(H, B) \ne \{0\}$이면, $H^2(G, A) \ne \{0\}$인 $G$-가군 $A$가 있는가?]
있습니다. $A = \operatorname{Coind}_H^G(B)$로 두면 (5)에 의해 $H^2(G, A) \cong H^2(H, B)$입니다.
:::

:::check[$f \in \operatorname{Coind}_H^G(B)$의 값이 $H$의 원소에서 모두 $0$이면 $f = 0$인가?]
$H \ne G$이면 아닐 수 있습니다. $H$에서의 값은 $f(h) = h\,f(e)$이므로 $f(e) = 0$이라는 것과 같고, 다른 오른쪽 잉여류에서의 값은 이것으로 정해지지 않습니다. (5)는 함수 하나하나가 아니라 코호몰로지류에 대한 말입니다.
:::
