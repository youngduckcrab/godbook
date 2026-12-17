---
title: 사슬 호모토피
title_en: Chain Homotopy
aliases: [사슬 호모토피, 사슬 호모토픽, 사슬 호모토피의 합성, chain homotopy, chain homotopic]
kind: definition
field: ring-theory
msc: ["18G35"]
level: undergrad
summary: 두 사슬 사상 f, g 에 대하여 g_p − f_p = ∂_{p+1}∘h_p + h_{p−1}∘∂_p 인 준동형 h_p 의 열을 f 에서 g 로의 사슬 호모토피라 한다. 사슬 호모토픽인 두 사슬 사상은 모든 호몰로지에 같은 사상을 유도한다. 사슬 호모토피의 뒤집기·잇기·합성·합, 서로 거꾸로인 사슬 사상이 호몰로지의 동형을 준다는 것, 항등 사상이 영 사슬 사상과 사슬 호모토픽이면 호몰로지가 모두 영이라는 것을 정리한다.
requires: [function, module, module-homomorphism, quotient-module, chain-complex, chain-map-and-induced-map]
sources:
  - ref: stacks-project-homology
    loc: "Complexes 절(Section 010V): 호모토피의 정의, homology.tex:2832–2843; Lemma 010W, 2847–2865; Definition 010X, 2872–2883; Definition 010Z, 2936–2948; Lemma 0110, 2951–2965"
    checked: original
    note: "출처는 사슬 복합체의 두 사상 f, g 사이의 호모토피를 사상 h_i : A_i → B_{i+1} 의 족으로서 모든 i 에서 f_i − g_i = d_{i+1} ∘ h_i + h_{i−1} ∘ d_i 인 것으로 정의한다(2832–2843). 이 항목의 'f 에서 g 로의 사슬 호모토피' 는 등식의 왼쪽이 g_p − f_p 이므로, 출처의 'f 와 g 사이의 호모토피' 는 이 항목에서 g 에서 f 로의 사슬 호모토피이다. Lemma 010W 는 h 가 f 와 g 사이의 호모토피이면 c_{i+1} ∘ h_i ∘ a_i 가 c ∘ f ∘ a 와 c ∘ g ∘ a 사이의 호모토피라고 진술하고 증명을 생략한다(2847–2865). 이 항목의 (3)이다. Definition 010X 는 b ∘ a 가 id_A 와, a ∘ b 가 id_B 와 호모토픽인 b 가 있는 a 를 homotopy equivalence 라 부른다(2872–2883). Lemma 0110 은 (1) 호모토픽인 두 사상이 같은 H_i 를 유도하고 (2) homotopy equivalence 는 quasi-isomorphism(모든 H_i 가 동형)이라고 진술하고 증명을 생략한다(2951–2965). 이 항목의 (1)과 (5)이다. Definition 010Z 는 모든 H_i 가 영인 사슬 복합체를 acyclic 이라 부르며(2936–2948), 반례 '호몰로지가 모두 영가군이지만 항등 사상이 영 사슬 사상과 사슬 호모토픽이 아닌 사슬 복합체' 의 사슬 복합체가 그 뜻에서 acyclic 이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.5 절, Definition 4.1.21, Theorem 4.1.19, p. 64; 8.1 절, Example 8.1.2, p. 161"
    checked: original
    note: "출처는 단체 사상 f, g : K → L 에 대하여 준동형 D : C_p(K) → C_{p+1}(L) 이 ∂D + D∂ = g_# − f_# 를 만족하면 D 를 f_# 와 g_# 사이의 사슬 호모토피라 부른다(Definition 4.1.21). 등식의 부호는 이 항목의 'f 에서 g 로' 와 같다. Theorem 4.1.19 는 그러면 보통 호몰로지와 축소 호몰로지에서 f_* = g_* 라고 진술하고, z 가 p-순환이면 g_#(z) − f_#(z) = ∂D(z) + D∂(z) = ∂D(z) 이므로 두 값이 경계만큼 다르다는 것으로 증명한다. 이 항목의 (1)의 (ii)의 증명과 같은 길이다. 그 증명의 둘째 문장은 'g_# (x)' 라고 적는데, 앞 문장에 따르면 g_#(z) 이다. 반례 '호몰로지가 모두 영가군이지만 항등 사상이 영 사슬 사상과 사슬 호모토픽이 아닌 사슬 복합체' 의 열 ℤ → ℤ → ℤ/2ℤ 는 출처 Example 8.1.2(p. 161)의 짧은 완전열 0 → Z → Z → Z2 → 0(앞 사상은 2 를 곱하는 사상)과 같은 사상들로 이루어진다. 출처는 그 예에서 Hom(Z, Z) 의 원소가 짝수를 짝수로 보낸다는 것을 쓴다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 연결 준동형의 정의와 완전성 증명 통독, 출처 쪽수 대조"
updated: 2026-12-17
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이라 하자. 사슬 복합체, $\partial^C_p$, $Z_p(C)$, $B_p(C)$, $H_p(C)$는 [[chain-complex|R-가군의 사슬 복합체와 그 호몰로지]]의 것이고, 사슬 사상, 항등 사슬 사상 $i_C$, 합성, 영 사슬 사상 $0$, 유도 사상 $H_p(f)$, $R$-준동형과 사슬 사상의 합 $+$, 스칼라배, $-$는 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 것이다. 영 준동형과 동형사상은 [[module-homomorphism|가군 준동형]]의 것이다. $C$, $D$, $C'$, $D'$는 $R$-가군의 사슬 복합체이다.

**사슬 호모토피.** $f, g : C \to D$가 사슬 사상이라 하자. $f$에서 $g$로의 **사슬 호모토피**(chain homotopy) $h$는 정의역이 $\mathbb{Z}$이고 각 정수 $p$에서의 값 $h_p$가 $R$-준동형 $C_p \to D_{p+1}$인 [[function|함수]] $(h_p)_{p \in \mathbb{Z}}$로서, 모든 정수 $p$에서
$$
g_p - f_p = \partial^D_{p+1} \circ h_p + h_{p-1} \circ \partial^C_p
$$
인 것이다. $f$에서 $g$로의 사슬 호모토피가 있을 때 $f$와 $g$가 **사슬 호모토픽**(chain homotopic)이라 한다. 사슬 호모토피 $h$, $h'$와 $r \in R$에 대하여 모든 $p$에서 $(h + h')_p = h_p + h'_p$, $(rh)_p = rh_p$, $(-h)_p = -h_p$로 정한다.

다음이 성립한다. $f, g : C \to D$는 사슬 사상이다.

1. (같은 사상을 유도한다)
   - (i) $f$에서 $g$로의 사슬 호모토피가 있으면 모든 정수 $p$에서 $H_p(f) = H_p(g)$이다.
   - (ii) 더 강하게, 정수 $p$ 하나와 $R$-준동형 $k : C_p \to D_{p+1}$, $k' : C_{p-1} \to D_p$가 $g_p - f_p = \partial^D_{p+1} \circ k + k' \circ \partial^C_p$를 만족하면 $H_p(f) = H_p(g)$이다.
2. (뒤집기와 잇기) 모든 $h_p$가 영 준동형인 $h$는 $f$에서 $f$로의 사슬 호모토피이다. $h$가 $f$에서 $g$로의 사슬 호모토피이면 $-h$는 $g$에서 $f$로의 사슬 호모토피이다. $g' : C \to D$도 사슬 사상이고 $h'$가 $g$에서 $g'$로의 사슬 호모토피이면 $h + h'$는 $f$에서 $g'$로의 사슬 호모토피이다. 따라서 "사슬 호모토픽이다"는 $C$에서 $D$로의 사슬 사상 전체 위의 동치관계이다.
3. (합성) $a : C' \to C$와 $c : D \to D'$가 사슬 사상이고 $h$가 $f$에서 $g$로의 사슬 호모토피이면, 모든 $p$에서 값이 $c_{p+1} \circ h_p \circ a_p$인 열은 $c \circ f \circ a$에서 $c \circ g \circ a$로의 사슬 호모토피이다. 특히 $a = i_C$나 $c = i_D$로 두면 $c \circ f$와 $c \circ g$, $f \circ a$와 $g \circ a$가 각각 사슬 호모토픽이다.
4. (합과 스칼라배) $f', g' : C \to D$도 사슬 사상이고, $h$가 $f$에서 $g$로, $h'$가 $f'$에서 $g'$로의 사슬 호모토피이며 $r \in R$이면, $h + h'$는 $f + f'$에서 $g + g'$로, $rh$는 $rf$에서 $rg$로의 사슬 호모토피이다.
5. (서로 거꾸로인 사슬 사상) $f : C \to D$와 $e : D \to C$가 사슬 사상이고, $e \circ f$와 $i_C$가 사슬 호모토픽이며 $f \circ e$와 $i_D$가 사슬 호모토픽이면, 모든 정수 $p$에서 $H_p(f)$는 동형사상이고 그 역함수는 $H_p(e)$이다.
6. (항등 사상이 영 사슬 사상과 사슬 호모토픽이면) $i_C$와 영 사슬 사상 $0 : C \to C$가 사슬 호모토픽이면 모든 $H_p(C)$는 영가군이다. 더 강하게, 정수 $p$ 하나와 $R$-준동형 $k : C_p \to C_{p+1}$, $k' : C_{p-1} \to C_p$가 $i_{C_p} = \partial^C_{p+1} \circ k + k' \circ \partial^C_p$를 만족하면 $H_p(C)$는 영가군이다.
:::

:::english
Let $R$ be a commutative ring with unity in the sense of the entry on modules. Chain complexes, $\partial^C_p$, $Z_p(C)$, $B_p(C)$, $H_p(C)$ are those of the entry on chain complexes, and chain maps, identity chain maps $i_C$, composites, the zero chain map $0$, induced maps $H_p(f)$, and sums $+$, scalar multiples and $-$ of $R$-homomorphisms and of chain maps are those of the entry on chain maps and induced maps. Zero homomorphisms and isomorphisms are those of the entry on module homomorphisms. $C$, $D$, $C'$, $D'$ are chain complexes of $R$-modules.

**Chain homotopy.** Let $f, g : C \to D$ be chain maps. A **chain homotopy** $h$ from $f$ to $g$ is a function $(h_p)_{p \in \mathbb{Z}}$ with domain $\mathbb{Z}$ whose value at each integer $p$ is an $R$-homomorphism $h_p : C_p \to D_{p+1}$, such that for every integer $p$
$$
g_p - f_p = \partial^D_{p+1} \circ h_p + h_{p-1} \circ \partial^C_p.
$$
When there is a chain homotopy from $f$ to $g$, we say $f$ and $g$ are **chain homotopic**. For chain homotopies $h$, $h'$ and $r \in R$ we put $(h + h')_p = h_p + h'_p$, $(rh)_p = rh_p$, $(-h)_p = -h_p$ for all $p$.

The following hold, where $f, g : C \to D$ are chain maps.

1. (They induce the same maps)
   - (i) If there is a chain homotopy from $f$ to $g$, then $H_p(f) = H_p(g)$ for every integer $p$.
   - (ii) More strongly, if for one integer $p$ there are $R$-homomorphisms $k : C_p \to D_{p+1}$ and $k' : C_{p-1} \to D_p$ with $g_p - f_p = \partial^D_{p+1} \circ k + k' \circ \partial^C_p$, then $H_p(f) = H_p(g)$.
2. (Reversing and joining) The $h$ all of whose $h_p$ are zero homomorphisms is a chain homotopy from $f$ to $f$. If $h$ is a chain homotopy from $f$ to $g$, then $-h$ is a chain homotopy from $g$ to $f$. If $g' : C \to D$ is also a chain map and $h'$ is a chain homotopy from $g$ to $g'$, then $h + h'$ is a chain homotopy from $f$ to $g'$. Hence "chain homotopic" is an equivalence relation on the set of chain maps from $C$ to $D$.
3. (Composition) If $a : C' \to C$ and $c : D \to D'$ are chain maps and $h$ is a chain homotopy from $f$ to $g$, then the sequence with value $c_{p+1} \circ h_p \circ a_p$ at each $p$ is a chain homotopy from $c \circ f \circ a$ to $c \circ g \circ a$. In particular, taking $a = i_C$ or $c = i_D$, the maps $c \circ f$ and $c \circ g$, and $f \circ a$ and $g \circ a$, are chain homotopic.
4. (Sums and scalar multiples) If $f', g' : C \to D$ are also chain maps, $h$ is a chain homotopy from $f$ to $g$, $h'$ one from $f'$ to $g'$, and $r \in R$, then $h + h'$ is a chain homotopy from $f + f'$ to $g + g'$, and $rh$ one from $rf$ to $rg$.
5. (Chain maps inverse up to homotopy) If $f : C \to D$ and $e : D \to C$ are chain maps such that $e \circ f$ is chain homotopic to $i_C$ and $f \circ e$ is chain homotopic to $i_D$, then $H_p(f)$ is an isomorphism with inverse $H_p(e)$ for every integer $p$.
6. (Identity chain homotopic to zero) If $i_C$ and the zero chain map $0 : C \to C$ are chain homotopic, then every $H_p(C)$ is a zero module. More strongly, if for one integer $p$ there are $R$-homomorphisms $k : C_p \to C_{p+1}$ and $k' : C_{p-1} \to C_p$ with $i_{C_p} = \partial^C_{p+1} \circ k + k' \circ \partial^C_p$, then $H_p(C)$ is a zero module.
:::

## 직관

두 사슬 사상의 차 $g_p - f_p$가 "경계 사상을 끼고 한 차원 올라갔다 내려오는 것"으로 쓰일 때 사슬 호모토피라 합니다. 순환 $z$에 대해서는 $\partial^C_p(z) = 0$이므로 둘째 항이 사라지고 $g_p(z) - f_p(z) = \partial^D_{p+1}(h_p(z))$, 곧 두 값의 차가 경계가 됩니다. [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (6)에 의해 그러면 두 사상은 호몰로지에서 구별되지 않습니다(1). 이 논법은 차원 $p$ 하나에서만 일어나므로, 등식이 한 $p$에서만 성립해도 그 $p$의 호몰로지에 대해서는 결론이 같습니다((1)의 (ii)).

사슬 호모토픽인 사슬 사상은 서로 뒤집고 이을 수 있고(2), 앞뒤에 사슬 사상을 붙여도 성질이 남습니다(3). 특히 항등 사상이 영 사슬 사상과 사슬 호모토픽이면 항등 사상이 호몰로지에서 영 준동형과 같아지므로 호몰로지가 모두 사라집니다(6). 다만 거꾸로 호몰로지가 모두 영가군이라고 항등 사상이 영 사슬 사상과 사슬 호모토픽인 것은 아닙니다(아래 반례).

## 증명

:::idea
(1)은 순환에서 등식의 둘째 항이 사라지는 것을 쓰고 사슬 사상과 유도 사상의 (6)으로 마친다. (2)–(4)는 등식의 양쪽을 원소마다 더하거나 빼거나 앞뒤에 준동형을 합성한 것이다. (5), (6)은 (1)과 유도 사상의 함자성(합성은 합성으로, 항등은 항등으로)에서 나온다.
:::

:::hint
(3)에서는 $c$의 사슬 사상 조건을 $p + 1$에서, $a$의 조건을 $p$에서 써서 $c_p \circ \partial^D_{p+1} = \partial^{D'}_{p+1} \circ c_{p+1}$, $\partial^C_p \circ a_p = a_{p-1} \circ \partial^{C'}_p$로 바꾼다.
:::

:::proof
**1의 증명.** (ii) $z \in Z_p(C)$이면 $\partial^C_p(z) = 0$이고 [[module-homomorphism|가군 준동형]]의 (1)에 의해 $k'(0) = 0$이므로
$$
\begin{aligned}
&g_p(z) - f_p(z) \\
&\quad = \partial^D_{p+1}(k(z)) + k'(0) \\
&\quad = \partial^D_{p+1}(k(z))
\end{aligned}
$$
이다. 따라서 $f_p(z) - g_p(z) = \partial^D_{p+1}(-k(z)) \in B_p(D)$이고, [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (6)에 의해 $H_p(f) = H_p(g)$이다. (i) 사슬 호모토피 $h$가 있으면 모든 $p$에서 $k = h_p$, $k' = h_{p-1}$로 두어 (ii)를 쓴다.

**2의 증명.** 각 등식은 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (4)의 (i)에 의해 원소마다 값을 비교하면 된다. 모든 $h_p$가 영 준동형이면 오른쪽은 영 준동형이고 왼쪽 $f_p - f_p$도 영 준동형이다. $h$가 $f$에서 $g$로의 사슬 호모토피이면, $x \in C_p$에서
$$
\begin{aligned}
&f_p(x) - g_p(x) \\
&\quad = -\bigl(\partial^D_{p+1}(h_p(x)) + h_{p-1}(\partial^C_p(x))\bigr) \\
&\quad = \partial^D_{p+1}(-h_p(x)) \\
&\qquad + (-h_{p-1})(\partial^C_p(x))
\end{aligned}
$$
이므로 $-h$는 $g$에서 $f$로의 사슬 호모토피이다. $h'$가 $g$에서 $g'$로의 사슬 호모토피이면
$$
\begin{aligned}
&g'_p(x) - f_p(x) \\
&\quad = \bigl(g'_p(x) - g_p(x)\bigr) \\
&\qquad + \bigl(g_p(x) - f_p(x)\bigr) \\
&\quad = \partial^D_{p+1}\bigl(h'_p(x) + h_p(x)\bigr) \\
&\qquad + (h'_{p-1} + h_{p-1})\bigl(\partial^C_p(x)\bigr)
\end{aligned}
$$
이므로 $h + h'$는 $f$에서 $g'$로의 사슬 호모토피이다. 이 셋이 반사성, 대칭성, 추이성이다.

**3의 증명.** 사슬 사상과 유도 사상의 (3)에 의해 $c \circ f \circ a$와 $c \circ g \circ a$는 사슬 사상이고, 그 $p$번째 준동형은 $c_p \circ f_p \circ a_p$, $c_p \circ g_p \circ a_p$이다. 같은 항목의 (4)의 (i)과 $c$, $a$의 사슬 사상 조건에 의해
$$
\begin{aligned}
&c_p \circ (g_p - f_p) \circ a_p \\
&\quad = c_p \circ \partial^D_{p+1} \circ h_p \circ a_p \\
&\qquad + c_p \circ h_{p-1} \circ \partial^C_p \circ a_p \\
&\quad = \partial^{D'}_{p+1} \circ (c_{p+1} \circ h_p \circ a_p) \\
&\qquad + (c_p \circ h_{p-1} \circ a_{p-1}) \circ \partial^{C'}_p
\end{aligned}
$$
이고, 왼쪽은 같은 (4)의 (i)에 의해 $c_p \circ g_p \circ a_p - c_p \circ f_p \circ a_p$이다. 사슬 사상과 유도 사상의 (3)에 의해 $f \circ i_C = f$, $i_D \circ f = f$이므로 특별한 경우가 따른다.

**4의 증명.** $x \in C_p$에서
$$
\begin{aligned}
&(g_p + g'_p)(x) - (f_p + f'_p)(x) \\
&\quad = \bigl(g_p(x) - f_p(x)\bigr) \\
&\qquad + \bigl(g'_p(x) - f'_p(x)\bigr)
\end{aligned}
$$
이고, 두 괄호에 정의의 등식을 넣고 $\partial^D_{p+1}$이 준동형이라는 것을 쓰면 $\partial^D_{p+1}((h_p + h'_p)(x)) + (h_{p-1} + h'_{p-1})(\partial^C_p(x))$가 된다. 스칼라배는 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (4)의 (i)의 $\kappa \circ (r\varphi) = r(\kappa \circ \varphi)$, $(r\varphi) \circ \chi = r(\varphi \circ \chi)$와 [[module|가군]]의 정의의 조건 (iii), (1)의 (iii)으로 같은 계산을 한다.

**5의 증명.** (1)과 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (3)에 의해 $H_p(e) \circ H_p(f) = H_p(e \circ f) = H_p(i_C) = i_{H_p(C)}$이고, 같은 방법으로 $H_p(f) \circ H_p(e) = i_{H_p(D)}$이다. [[module-homomorphism|가군 준동형]]의 (4)의 (ii)에 의해 $H_p(f)$는 동형사상이고 그 역함수는 $H_p(e)$이다.

**6의 증명.** (2)에 의해 어느 방향의 사슬 호모토피가 있든 $0$에서 $i_C$로의 사슬 호모토피 $h$가 있다. 그러면 모든 $p$에서 $k = h_p$, $k' = h_{p-1}$이 둘째 문장의 등식을 만족하므로($i_{C_p} - 0 = i_{C_p}$), 둘째 문장을 보이면 된다. (1)의 (ii)를 $f = 0$, $g = i_C$에 쓰면 $H_p(0) = H_p(i_C)$이다. [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (3), (4)의 (ii)에 의해 $i_{H_p(C)}$는 영 준동형이므로, 모든 $\xi \in H_p(C)$에서 $\xi = i_{H_p(C)}(\xi)$는 영원이다. 따라서 $H_p(C)$는 영가군이다.
:::

## 예시와 반례

:::example[항등 사상이 영 사슬 사상과 사슬 호모토픽인 사슬 복합체]
$R = \mathbb{Z}$이고 $C$를 [[chain-complex|사슬 복합체]]의 (4)로 만든 $\mathbb{Z} \xrightarrow{\ i_{\mathbb{Z}}\ } \mathbb{Z}$($C_1 = C_0 = \mathbb{Z}$, $\partial_1 = i_{\mathbb{Z}}$)라 하자. $h_0 = i_{\mathbb{Z}} : C_0 \to C_1$로 두고, 다른 $p$에서 $h_p : C_p \to C_{p+1}$은 영 준동형으로 두자. $0$에서 $i_C$로의 사슬 호모토피인지 확인하면, $p = 0$에서는 $C_{-1}$이 영가군이므로 $h_{-1} \circ \partial_0$이 영 준동형이고
$$
\partial_1 \circ h_0 + h_{-1} \circ \partial_0 = i_{\mathbb{Z}} \circ i_{\mathbb{Z}} = i_{C_0}
$$
이다. $p = 1$에서는 $C_2$가 영가군이므로 $\partial_2 \circ h_1$이 영 준동형이고 $h_0 \circ \partial_1 = i_{C_1}$이다. 다른 $p$에서는 $C_p$가 영가군이라 양쪽이 모두 영 준동형이다. 따라서 (6)에 의해 모든 $H_p(C)$는 영가군이다. 직접 계산해도 $\partial_1$이 전단사이므로 $H_1(C)$와 $H_0(C)$가 영가군이다.
:::

:::counterexample[호몰로지가 모두 영가군이지만 항등 사상이 영 사슬 사상과 사슬 호모토픽이 아닌 사슬 복합체]
$R = \mathbb{Z}$라 하자. [[chain-complex|사슬 복합체]]의 (4)로 $C_2 = \mathbb{Z}$, $C_1 = \mathbb{Z}$, $C_0 = \mathbb{Z}/2\mathbb{Z}$, $\partial_2(a) = 2a$, $\partial_1 = \pi_{2\mathbb{Z}}$인 사슬 복합체 $C$를 만들자($\pi_{2\mathbb{Z}}(2a) = 2\mathbb{Z}$이므로 $\partial_1 \circ \partial_2$는 영 준동형이다). $\operatorname{Ker} \partial_2 = \{0\}$, $\operatorname{Ker} \partial_1 = 2\mathbb{Z} = \operatorname{Ran} \partial_2$이고 $\partial_1$은 전사이므로 모든 $H_p(C)$는 영가군이다.

그러나 $0$에서 $i_C$로의 사슬 호모토피는 없다. 있다면 $p = 0$의 등식은 $C_{-1}$이 영가군이므로 $i_{C_0} = \partial_1 \circ h_0$이다. 그런데 $\mathbb{Z}$-준동형 $h_0 : \mathbb{Z}/2\mathbb{Z} \to \mathbb{Z}$에서 $n = h_0(1 + 2\mathbb{Z})$라 하면 $2n = h_0(2 + 2\mathbb{Z}) = h_0(2\mathbb{Z}) = 0$이므로 $n = 0$이고, $h_0$은 영 준동형이다. 그러면 $\partial_1 \circ h_0$은 영 준동형인데 $i_{C_0}$은 $1 + 2\mathbb{Z}$를 영원이 아닌 $1 + 2\mathbb{Z}$로 보내므로 모순이다. (2)에 의해 $i_C$에서 $0$으로의 사슬 호모토피도 없다. 따라서 (6)의 역은 성립하지 않는다.
:::

## 확인 질문

:::check[$C$와 $D$의 모든 경계 사상이 영 준동형이면, 사슬 호모토픽인 두 사슬 사상 $f, g : C \to D$는 같은가?]
같다. $f$에서 $g$로의 사슬 호모토피 $h$가 있으면 $g_p - f_p = \partial^D_{p+1} \circ h_p + h_{p-1} \circ \partial^C_p$이고, 두 경계 사상이 영 준동형이므로 오른쪽은 영 준동형이다. 따라서 모든 $p$에서 $f_p = g_p$이다.
:::

:::check[$h$가 $f$에서 $g$로의 사슬 호모토피일 때, $2f$에서 $2g$로의 사슬 호모토피는?]
$2h$이다. (4)의 둘째 경우를 $r = 2 \cdot 1$에 쓴다. (4)의 첫째 경우를 $f' = f$, $g' = g$, $h' = h$에 써도 $h + h$가 $f + f$에서 $g + g$로의 사슬 호모토피이다.
:::
