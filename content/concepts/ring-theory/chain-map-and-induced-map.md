---
title: 사슬 사상과 유도 사상
title_en: Chain Maps and Induced Maps
aliases: [사슬 사상, 유도 사상, 사슬 동형사상, 항등 사슬 사상, 영 사슬 사상, 사슬 사상의 합성, 준동형의 합, chain map, induced map on homology, chain isomorphism]
kind: definition
field: ring-theory
msc: ["18G35"]
level: undergrad
summary: 두 사슬 복합체 사이에서 차원마다의 R-준동형 f_p 가 경계 사상과 바꿔 쓸 수 있을 때 사슬 사상이라 한다. 사슬 사상은 순환과 경계를 보존하므로 호몰로지 가군 사이의 R-준동형 H_p(f) 를 유도한다. 항등과 합성, 합과 스칼라배, 사슬 동형사상, 두 사슬 사상이 같은 사상을 유도할 조건, 직합으로 들어가고 나오는 사슬 사상을 정리한다.
requires: [function, function-composition, inverse-function, module, submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, quotient-module, first-isomorphism-theorem-for-modules, direct-sum-of-modules, chain-complex]
sources:
  - ref: stacks-project-homology
    loc: "Complexes 절(Section 010V): 사슬 복합체의 사상의 정의, homology.tex:2797–2807; 유도된 사상 H_i(f), 2924–2933"
    checked: original
    note: "출처는 사슬 복합체의 사상 f : A_• → B_• 를 사상 f_i : A_i → B_i 의 족으로서 모든 사각형이 가환인 것으로 정의한다(2797–2807). 이어서 f_i 가 Ker(d_i) 를 Ker(d_i) 안으로 보내고 Im(d_{i+1}) 도 같다는 것이 'clearly' 성립하므로 사상 H_i(f) 가 유도되고 H_i 가 함자가 된다고 적는다(2924–2933). 이 항목의 (1), (2), (3)이고, 기호 H_p(f) 는 출처의 것을 따랐다. 출처는 이것을 아벨 범주 안에서 말하며, 이 항목은 R-가군으로 옮겨 (1)–(3)을 원소로 증명한다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.5 절, Definition 4.1.20, Theorem 4.1.17, Theorem 4.1.18, p. 63"
    checked: original
    note: "출처는 단체 사상 f 가 정하는 준동형 f_# : C_p(K) → C_p(L) 을 'chain map induced by f' 라 부르고(Definition 4.1.20), f_# 가 ∂ 와 교환되므로 f_* : H_p(K) → H_p(L) 을 유도한다고 진술한다(Theorem 4.1.17, 증명은 없다). Theorem 4.1.18 은 항등 단체 사상의 i_* 가 항등이고 (gf)_* = g_* f_* 라고 진술한다. 이 항목은 단체 복합체 없이 사슬 사상 일반에 대해 같은 것을 (2), (3)으로 진술하고 증명한다."
  - ref: robins-algebraic-topology
    loc: "Homological algebra 소절, arxiv_version.tex:516–520, 527, 541–545"
    checked: original
    note: "출처는 사슬 복합체의 짧은 완전열을 설명하면서 f_k, g_k 가 경계 사상과 교환된다는 조건을 d_B f_k = f_{k−1} d_A 로 적고(516–520), 사슬 사상 f, g 가 유도한 사상을 f_*, g_* 로 쓴다(527). 마이어–비토리스 완전열의 사상을 j_k([u]) = ([u], −[u]), s_k([w], [w′]) = [w + w′] 로 정의한다(541–545). 앞의 것은 호몰로지류 하나를 두 류의 쌍으로 보내는 것으로 이 항목의 (7)의 (i)에 (4)의 (ii)의 −f 를 쓴 꼴이고, 뒤의 것은 두 호몰로지류의 쌍을 대표의 합의 류로 보내는 것으로 (7)의 (ii)의 꼴이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 연결 준동형의 정의와 완전성 증명 통독, 출처 쪽수 대조"
updated: 2026-12-17
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이라 하자. 사슬 복합체, $\partial^C_p$, $Z_p(C)$, $B_p(C)$, $H_p(C)$, 호몰로지류, 사슬 복합체의 직합 $C \oplus D$와 동형사상 $\theta_p = \theta^{C,D}_p$는 [[chain-complex|R-가군의 사슬 복합체와 그 호몰로지]]의 것이다. $R$-준동형, 동형사상, 영 준동형, 항등함수 $i_M$은 [[module-homomorphism|가군 준동형]]의 것, $\varphi(N)$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, 직합의 원소 $(x, y)$는 [[direct-sum-of-modules|가군의 유한 직합]]의 것이다. $C$, $D$, $E$, $C'$는 $R$-가군의 사슬 복합체이다.

**사슬 사상.** $C$에서 $D$로의 **사슬 사상**(chain map) $f : C \to D$는 정의역이 $\mathbb{Z}$이고 각 정수 $p$에서의 값 $f_p$가 $R$-준동형 $C_p \to D_p$인 [[function|함수]] $(f_p)_{p \in \mathbb{Z}}$로서, 모든 정수 $p$에서
$$
\partial^D_p \circ f_p = f_{p-1} \circ \partial^C_p
$$
인 것이다. 두 사슬 사상 $f, g : C \to D$가 같은 것은 정확히 모든 $p$에서 $f_p = g_p$일 때이다.

**항등과 합성.** 모든 $p$에서 $(i_C)_p = i_{C_p}$인 $i_C : C \to C$를 $C$의 **항등 사슬 사상**이라 한다. 사슬 사상 $f : C \to D$와 $g : D \to E$에 대하여, 모든 $p$에서 $(g \circ f)_p = g_p \circ f_p$인 $g \circ f : C \to E$를 $f$와 $g$의 **합성**이라 한다.

**유도 사상.** 사슬 사상 $f : C \to D$와 정수 $p$에 대하여, 아래 (2)의 $R$-준동형 $H_p(f) : H_p(C) \to H_p(D)$를 $f$가 $p$번째 호몰로지에 **유도하는 사상**(induced map), 줄여서 **유도 사상**이라 한다.

**준동형의 합과 스칼라배.** $R$-가군 $M$, $M'$ 사이의 두 $R$-준동형 $\varphi, \psi : M \to M'$과 $r \in R$에 대하여, 각 $x \in M$을 $\varphi(x) + \psi(x)$, $r\varphi(x)$, $-\varphi(x)$로 보내는 함수를 각각 $\varphi + \psi$, $r\varphi$, $-\varphi$로 쓰고, $\varphi - \psi = \varphi + (-\psi)$로 쓴다. 사슬 사상 $f, g : C \to D$에 대해서도 모든 $p$에서 $(f + g)_p = f_p + g_p$, $(rf)_p = rf_p$, $(-f)_p = -f_p$로 정하고 $f - g = f + (-g)$로 쓴다. 모든 $f_p$가 영 준동형인 $C \to D$를 **영 사슬 사상**이라 하고 $0$으로 쓴다.

다음이 성립한다. $f : C \to D$는 사슬 사상이고 $p$는 정수이다.

1. (순환과 경계를 보존한다) $f_p(Z_p(C)) \subseteq Z_p(D)$이고 $f_p(B_p(C)) \subseteq B_p(D)$이다.
2. (유도 사상) 함수 $H_p(f) : H_p(C) \to H_p(D)$로서 모든 $z \in Z_p(C)$에서
   $$
   \begin{aligned}
   &H_p(f)\bigl(z + B_p(C)\bigr) \\
   &\quad = f_p(z) + B_p(D)
   \end{aligned}
   $$
   인 것이 정확히 하나 있고, 그것은 $R$-준동형이다.
3. (항등과 합성) $i_C$는 사슬 사상이고 $H_p(i_C) = i_{H_p(C)}$이다. $g : D \to E$가 사슬 사상이면 $g \circ f$는 사슬 사상이고
   $$
   H_p(g \circ f) = H_p(g) \circ H_p(f)
   $$
   이다. $h : E \to C'$도 사슬 사상이면 $h \circ (g \circ f) = (h \circ g) \circ f$이고, $f \circ i_C = f = i_D \circ f$이다.
4. (합과 스칼라배)
   - (i) $\varphi, \psi : M \to M'$이 $R$-준동형이고 $r \in R$이면 $\varphi + \psi$, $r\varphi$, $-\varphi$, $\varphi - \psi$는 $R$-준동형이고 $-\varphi = (-1)\varphi$이다. $\chi : M'' \to M$과 $\kappa : M' \to M'''$이 $R$-준동형이면
     $$
     \begin{aligned}
     &(\varphi + \psi) \circ \chi \\
     &\quad = \varphi \circ \chi + \psi \circ \chi, \\
     &\kappa \circ (\varphi + \psi) \\
     &\quad = \kappa \circ \varphi + \kappa \circ \psi
     \end{aligned}
     $$
     이고 $(r\varphi) \circ \chi = r(\varphi \circ \chi)$, $\kappa \circ (r\varphi) = r(\kappa \circ \varphi)$이다.
   - (ii) $g : C \to D$도 사슬 사상이고 $r \in R$이면 $f + g$, $rf$, $-f$, $f - g$와 영 사슬 사상은 사슬 사상이고
     $$
     \begin{aligned}
     &H_p(f + g) \\
     &\quad = H_p(f) + H_p(g), \\
     &H_p(rf) = r\,H_p(f)
     \end{aligned}
     $$
     이며, $H_p(-f) = -H_p(f)$, $H_p(f - g) = H_p(f) - H_p(g)$이고, 영 사슬 사상의 유도 사상은 영 준동형이다.
5. (사슬 동형사상) 모든 $f_p$가 동형사상인 사슬 사상 $f$를 **사슬 동형사상**(chain isomorphism)이라 한다. 그러면 모든 $p$에서 $(f^{-1})_p = f_p^{-1}$인 $f^{-1} : D \to C$는 사슬 사상이고, $f^{-1} \circ f = i_C$, $f \circ f^{-1} = i_D$이며, $H_p(f)$는 동형사상이고 그 역함수는 $H_p(f^{-1})$이다.
6. (같은 사상을 유도할 조건) $g : C \to D$가 사슬 사상이면, $H_p(f) = H_p(g)$인 것은 정확히 모든 $z \in Z_p(C)$에서 $f_p(z) - g_p(z) \in B_p(D)$일 때이다.
7. (직합으로 가는 사상과 직합에서 나가는 사상) $\theta_p = \theta^{C,D}_p$라 하자.
   - (i) $f : E \to C$와 $g : E \to D$가 사슬 사상이면, 각 $e \in E_p$를 $(f_p(e), g_p(e))$로 보내는 $u_p : E_p \to C_p \oplus D_p$들의 열 $u : E \to C \oplus D$는 사슬 사상이고, 모든 $\xi \in H_p(E)$에서
     $$
     \begin{aligned}
     &\theta_p\bigl(H_p(u)(\xi)\bigr) \\
     &\quad = \bigl(H_p(f)(\xi),\ H_p(g)(\xi)\bigr)
     \end{aligned}
     $$
     이다.
   - (ii) $f : C \to E$와 $g : D \to E$가 사슬 사상이면, 각 $(c, d) \in C_p \oplus D_p$를 $f_p(c) + g_p(d)$로 보내는 $v_p : C_p \oplus D_p \to E_p$들의 열 $v : C \oplus D \to E$는 사슬 사상이고, 모든 $\xi \in H_p(C)$, $\eta \in H_p(D)$에서
     $$
     \begin{aligned}
     &H_p(v)\bigl(\theta_p^{-1}(\xi, \eta)\bigr) \\
     &\quad = H_p(f)(\xi) + H_p(g)(\eta)
     \end{aligned}
     $$
     이다.
:::

:::english
Let $R$ be a commutative ring with unity in the sense of the entry on modules. Chain complexes, $\partial^C_p$, $Z_p(C)$, $B_p(C)$, $H_p(C)$, homology classes, the direct sum $C \oplus D$ of chain complexes and the isomorphism $\theta_p = \theta^{C,D}_p$ are those of the entry on chain complexes. $R$-homomorphisms, isomorphisms, zero homomorphisms and identity maps $i_M$ are those of the entry on module homomorphisms, $\varphi(N)$ is that of the entry on kernels and images, and elements $(x, y)$ of direct sums are those of the entry on finite direct sums. $C$, $D$, $E$, $C'$ are chain complexes of $R$-modules.

**Chain maps.** A **chain map** $f : C \to D$ is a function $(f_p)_{p \in \mathbb{Z}}$ with domain $\mathbb{Z}$ whose value at each integer $p$ is an $R$-homomorphism $f_p : C_p \to D_p$, such that for every integer $p$
$$
\partial^D_p \circ f_p = f_{p-1} \circ \partial^C_p.
$$
Two chain maps $f, g : C \to D$ are equal exactly when $f_p = g_p$ for all $p$.

**Identity and composition.** The **identity chain map** $i_C : C \to C$ has $(i_C)_p = i_{C_p}$ for all $p$. For chain maps $f : C \to D$ and $g : D \to E$, the **composite** $g \circ f : C \to E$ has $(g \circ f)_p = g_p \circ f_p$ for all $p$.

**Induced maps.** For a chain map $f : C \to D$ and an integer $p$, the $R$-homomorphism $H_p(f) : H_p(C) \to H_p(D)$ of (2) below is the **map induced** by $f$ on the $p$th homology, or the **induced map** for short.

**Sums and scalar multiples of homomorphisms.** For $R$-homomorphisms $\varphi, \psi : M \to M'$ and $r \in R$, the functions sending each $x \in M$ to $\varphi(x) + \psi(x)$, $r\varphi(x)$ and $-\varphi(x)$ are written $\varphi + \psi$, $r\varphi$ and $-\varphi$, and $\varphi - \psi = \varphi + (-\psi)$. For chain maps $f, g : C \to D$ we likewise put $(f + g)_p = f_p + g_p$, $(rf)_p = rf_p$, $(-f)_p = -f_p$ for all $p$, and $f - g = f + (-g)$. The map $C \to D$ all of whose $f_p$ are zero homomorphisms is the **zero chain map**, written $0$.

The following hold, where $f : C \to D$ is a chain map and $p$ is an integer.

1. (Cycles and boundaries are preserved) $f_p(Z_p(C)) \subseteq Z_p(D)$ and $f_p(B_p(C)) \subseteq B_p(D)$.
2. (Induced map) There is exactly one function $H_p(f) : H_p(C) \to H_p(D)$ with
   $$
   \begin{aligned}
   &H_p(f)\bigl(z + B_p(C)\bigr) \\
   &\quad = f_p(z) + B_p(D)
   \end{aligned}
   $$
   for all $z \in Z_p(C)$, and it is an $R$-homomorphism.
3. (Identity and composition) $i_C$ is a chain map and $H_p(i_C) = i_{H_p(C)}$. If $g : D \to E$ is a chain map, then $g \circ f$ is a chain map and
   $$
   H_p(g \circ f) = H_p(g) \circ H_p(f).
   $$
   If $h : E \to C'$ is also a chain map, then $h \circ (g \circ f) = (h \circ g) \circ f$, and $f \circ i_C = f = i_D \circ f$.
4. (Sums and scalar multiples)
   - (i) If $\varphi, \psi : M \to M'$ are $R$-homomorphisms and $r \in R$, then $\varphi + \psi$, $r\varphi$, $-\varphi$ and $\varphi - \psi$ are $R$-homomorphisms, and $-\varphi = (-1)\varphi$. If $\chi : M'' \to M$ and $\kappa : M' \to M'''$ are $R$-homomorphisms, then
     $$
     \begin{aligned}
     &(\varphi + \psi) \circ \chi \\
     &\quad = \varphi \circ \chi + \psi \circ \chi, \\
     &\kappa \circ (\varphi + \psi) \\
     &\quad = \kappa \circ \varphi + \kappa \circ \psi,
     \end{aligned}
     $$
     and $(r\varphi) \circ \chi = r(\varphi \circ \chi)$, $\kappa \circ (r\varphi) = r(\kappa \circ \varphi)$.
   - (ii) If $g : C \to D$ is also a chain map and $r \in R$, then $f + g$, $rf$, $-f$, $f - g$ and the zero chain map are chain maps, and
     $$
     \begin{aligned}
     &H_p(f + g) \\
     &\quad = H_p(f) + H_p(g), \\
     &H_p(rf) = r\,H_p(f),
     \end{aligned}
     $$
     $H_p(-f) = -H_p(f)$, $H_p(f - g) = H_p(f) - H_p(g)$, and the zero chain map induces the zero homomorphism.
5. (Chain isomorphisms) A chain map $f$ all of whose $f_p$ are isomorphisms is a **chain isomorphism**. Then $f^{-1} : D \to C$ with $(f^{-1})_p = f_p^{-1}$ for all $p$ is a chain map, $f^{-1} \circ f = i_C$ and $f \circ f^{-1} = i_D$, and $H_p(f)$ is an isomorphism with inverse $H_p(f^{-1})$.
6. (When two maps induce the same map) If $g : C \to D$ is a chain map, then $H_p(f) = H_p(g)$ exactly when $f_p(z) - g_p(z) \in B_p(D)$ for all $z \in Z_p(C)$.
7. (Maps into and out of direct sums) Let $\theta_p = \theta^{C,D}_p$.
   - (i) If $f : E \to C$ and $g : E \to D$ are chain maps, then the sequence $u : E \to C \oplus D$ of the maps $u_p : E_p \to C_p \oplus D_p$ sending $e$ to $(f_p(e), g_p(e))$ is a chain map, and for all $\xi \in H_p(E)$
     $$
     \begin{aligned}
     &\theta_p\bigl(H_p(u)(\xi)\bigr) \\
     &\quad = \bigl(H_p(f)(\xi),\ H_p(g)(\xi)\bigr)
     \end{aligned}.
     $$
   - (ii) If $f : C \to E$ and $g : D \to E$ are chain maps, then the sequence $v : C \oplus D \to E$ of the maps $v_p : C_p \oplus D_p \to E_p$ sending $(c, d)$ to $f_p(c) + g_p(d)$ is a chain map, and for all $\xi \in H_p(C)$ and $\eta \in H_p(D)$
     $$
     \begin{aligned}
     &H_p(v)\bigl(\theta_p^{-1}(\xi, \eta)\bigr) \\
     &\quad = H_p(f)(\xi) + H_p(g)(\eta)
     \end{aligned}.
     $$
:::

## 직관

사슬 사상은 차원마다 하나씩 놓인 준동형이 경계 사상과 어긋나지 않는 것입니다. "먼저 옮긴 뒤 경계를 취하나, 먼저 경계를 취한 뒤 옮기나 같다"는 조건 하나가, 순환을 순환으로 경계를 경계로 보낸다는 것을 줍니다(1). 그래서 대표를 옮겨 류를 취하는 규칙이 대표의 선택에 기대지 않고, 호몰로지 사이의 준동형 $H_p(f)$가 생깁니다(2). 아래 반례처럼 조건이 깨지면 같은 류의 두 대표가 다른 류로 가서 이 규칙이 함수가 되지 못할 수 있습니다.

(3)은 이 대응이 합성과 항등을 지킨다는 것, (4)는 더하기와 스칼라배도 지킨다는 것입니다. 이 둘 덕분에 사슬 사상 사이의 등식이 그대로 호몰로지 사이의 등식이 됩니다. (6)은 "두 사슬 사상의 차가 순환을 늘 경계로 보내면 호몰로지에서는 구별되지 않는다"는 말입니다. (7)은 직합으로 들어가고 나오는 사상의 유도 사상을 성분별로 계산하게 해 줍니다.

## 증명

:::idea
(1)은 사슬 사상의 조건을 $p$와 $p + 1$에서 한 번씩 쓴다. (2)는 $f_p$를 순환 가군으로 제한한 준동형에 가군의 제1 동형 정리의 "두 몫가군 사이의 준동형"을 쓴다. 나머지는 모두 "$H_p(C)$의 모든 원소가 $z + B_p(C)$ 꼴"이라는 것과 (2)의 값의 식을 써서, 두 함수가 모든 원소에서 같은 값을 갖는다고 확인한다.
:::

:::hint
(4)의 (i)에서 $r\varphi$가 스칼라배를 보존한다는 것에는 $R$가 가환이라는 것, 곧 [[module|가군]]의 (1)의 (v) $r(sx) = s(rx)$가 쓰인다.
:::

:::proof
**1의 증명.** $z \in Z_p(C)$이면 $\partial^D_p(f_p(z)) = f_{p-1}(\partial^C_p(z)) = f_{p-1}(0) = 0$이므로([[module-homomorphism|가군 준동형]]의 (1)) $f_p(z) \in Z_p(D)$이다. $y \in B_p(C)$이면 $y = \partial^C_{p+1}(c)$인 $c \in C_{p+1}$가 있고, 사슬 사상의 조건을 $p + 1$에서 쓰면 $f_p(y) = f_p(\partial^C_{p+1}(c)) = \partial^D_{p+1}(f_{p+1}(c))$이므로 $f_p(y) \in B_p(D)$이다.

**2의 증명.** [[module-homomorphism|가군 준동형]]의 (5)의 (i)에 의해 $f_p$를 [[chain-complex|사슬 복합체]]의 (1)의 부분가군 $Z_p(C)$로 제한한 것은 $R$-준동형이고, (1)에 의해 그 값은 모두 $Z_p(D)$에 들므로 같은 (5)의 (ii)에 의해 그것을 함수 $\varphi : Z_p(C) \to Z_p(D)$로 선언한 것도 $R$-준동형이다. 사슬 복합체의 (1)에 의해 $B_p(C)$는 $Z_p(C)$의, $B_p(D)$는 $Z_p(D)$의 부분가군이고, (1)에 의해 $\varphi(B_p(C)) \subseteq B_p(D)$이다. [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (4)의 (i)에 의해 함수 $Z_p(C)/B_p(C) \to Z_p(D)/B_p(D)$로서 모든 $z \in Z_p(C)$에서 $z + B_p(C)$를 $\varphi(z) + B_p(D) = f_p(z) + B_p(D)$로 보내는 것이 정확히 하나 있고, 그것은 $R$-준동형이다.

**3의 증명.** $\partial^C_p \circ i_{C_p} = \partial^C_p = i_{C_{p-1}} \circ \partial^C_p$이므로 $i_C$는 사슬 사상이다. $z \in Z_p(C)$이면 (2)에 의해 $H_p(i_C)(z + B_p(C)) = z + B_p(C)$이고, 사슬 복합체의 (1)에 의해 $H_p(C)$의 모든 원소가 이 꼴이므로 $H_p(i_C) = i_{H_p(C)}$이다.

[[module-homomorphism|가군 준동형]]의 (3)에 의해 $g_p \circ f_p$는 $R$-준동형이고, 사슬 사상의 조건을 두 번 쓰면
$$
\begin{aligned}
\partial^E_p \circ g_p \circ f_p &= g_{p-1} \circ \partial^D_p \circ f_p \\
&= g_{p-1} \circ f_{p-1} \circ \partial^C_p
\end{aligned}
$$
이므로 $g \circ f$는 사슬 사상이다. $z \in Z_p(C)$이면 (1)에 의해 $f_p(z) \in Z_p(D)$이므로 (2)를 $f$, $g$, $g \circ f$에 쓰면
$$
\begin{aligned}
&H_p(g)\bigl(H_p(f)(z + B_p(C))\bigr) \\
&\quad = H_p(g)\bigl(f_p(z) + B_p(D)\bigr) \\
&\quad = g_p(f_p(z)) + B_p(E) \\
&\quad = H_p(g \circ f)\bigl(z + B_p(C)\bigr)
\end{aligned}
$$
이다. $H_p(C)$의 모든 원소가 $z + B_p(C)$ 꼴이므로 두 함수는 같다. 마지막 두 등식은 $p$마다 [[function-composition|함수의 합성]]의 결합법칙과 항등함수의 성질이다.

**4의 증명.** (i) $x, y \in M$, $s \in R$이면 $\varphi$, $\psi$가 준동형이고 $M'$의 덧셈이 결합법칙과 교환법칙을 만족하며 [[module|가군]]의 정의의 조건 (iii)이 성립하므로
$$
\begin{aligned}
&(\varphi + \psi)(sx + y) \\
&\quad = s\varphi(x) + \varphi(y) + s\psi(x) + \psi(y) \\
&\quad = s\bigl(\varphi(x) + \psi(x)\bigr) \\
&\qquad + \bigl(\varphi(y) + \psi(y)\bigr)
\end{aligned}
$$
이다. 가군의 정의의 조건 (iii), (i)과 가군의 (1)의 (v)에 의해
$$
\begin{aligned}
(r\varphi)(sx + y) &= r\bigl(s\varphi(x) + \varphi(y)\bigr) \\
&= s\bigl(r\varphi(x)\bigr) + r\varphi(y)
\end{aligned}
$$
이다. [[module-homomorphism|가군 준동형]]의 (2)에 의해 $\varphi + \psi$와 $r\varphi$는 $R$-준동형이다. 가군의 (1)의 (ii)에 의해 $-\varphi(x) = (-1)\varphi(x)$이므로 $-\varphi = (-1)\varphi$이고, 따라서 $-\varphi$와 $\varphi - \psi$도 $R$-준동형이다. 네 등식은 각 원소에서 값을 비교하면 된다. 예를 들어 $\kappa$가 준동형이므로 $\kappa(\varphi(x) + \psi(x)) = \kappa(\varphi(x)) + \kappa(\psi(x))$이고 $\kappa(r\varphi(x)) = r\kappa(\varphi(x))$이다. 나머지 둘은 정의 그대로이다.

(ii) (i)에 의해 $f_p + g_p$와 $rf_p$는 $R$-준동형이고, (i)의 등식으로
$$
\begin{aligned}
&\partial^D_p \circ (f_p + g_p) \\
&\quad = \partial^D_p \circ f_p + \partial^D_p \circ g_p \\
&\quad = f_{p-1} \circ \partial^C_p + g_{p-1} \circ \partial^C_p \\
&\quad = (f_{p-1} + g_{p-1}) \circ \partial^C_p
\end{aligned}
$$
이고, 같은 방법으로 $\partial^D_p \circ (rf_p) = (rf_{p-1}) \circ \partial^C_p$이다. 따라서 $f + g$와 $rf$는 사슬 사상이고, $-f = (-1)f$와 $f - g = f + (-g)$도 사슬 사상이다. 영 사슬 사상에서는 두 쪽이 모두 영 준동형이다. $z \in Z_p(C)$이면 (2)와 [[chain-complex|사슬 복합체]]의 (2)의 두 등식에 의해
$$
\begin{aligned}
&H_p(f + g)\bigl(z + B_p(C)\bigr) \\
&\quad = \bigl(f_p(z) + g_p(z)\bigr) + B_p(D) \\
&\quad = \bigl(f_p(z) + B_p(D)\bigr) \\
&\qquad + \bigl(g_p(z) + B_p(D)\bigr)
\end{aligned}
$$
이고 이것은 $H_p(f)(z + B_p(C)) + H_p(g)(z + B_p(C))$이다. 같은 방법으로 $H_p(rf)(z + B_p(C)) = rf_p(z) + B_p(D) = r\,H_p(f)(z + B_p(C))$이다. $H_p(C)$의 모든 원소가 이 꼴이므로 두 등식이 성립한다. $r = -1$로 두면 (i)에 의해 $H_p(-f) = -H_p(f)$이고, 합의 등식과 합치면 $H_p(f - g) = H_p(f) - H_p(g)$이다. 영 사슬 사상에서는 값이 $0 + B_p(D) = B_p(D)$, 곧 $H_p(D)$의 영원이다.

**5의 증명.** [[module-homomorphism|가군 준동형]]의 (4)의 (i)에 의해 $f_p^{-1}$은 $R$-준동형이다. $y \in D_p$라 하고 $x = f_p^{-1}(y)$로 두면 $f_{p-1}(\partial^C_p(x)) = \partial^D_p(f_p(x)) = \partial^D_p(y)$이다. 양쪽에 $f_{p-1}^{-1}$을 씌우면 $\partial^C_p(f_p^{-1}(y)) = f_{p-1}^{-1}(\partial^D_p(y))$이므로 $f^{-1}$은 사슬 사상이다. [[inverse-function|역함수]]의 성질에 의해 모든 $p$에서 $f_p^{-1} \circ f_p = i_{C_p}$, $f_p \circ f_p^{-1} = i_{D_p}$이므로 $f^{-1} \circ f = i_C$, $f \circ f^{-1} = i_D$이다. (3)에 의해 $H_p(f^{-1}) \circ H_p(f) = H_p(i_C) = i_{H_p(C)}$이고 $H_p(f) \circ H_p(f^{-1}) = i_{H_p(D)}$이므로, 가군 준동형의 (4)의 (ii)에 의해 $H_p(f)$는 동형사상이고 그 역함수는 $H_p(f^{-1})$이다.

**6의 증명.** $H_p(C)$의 모든 원소가 $z + B_p(C)$($z \in Z_p(C)$) 꼴이므로, $H_p(f) = H_p(g)$인 것은 정확히 모든 $z \in Z_p(C)$에서 $f_p(z) + B_p(D) = g_p(z) + B_p(D)$일 때이다. (1)에 의해 $f_p(z), g_p(z) \in Z_p(D)$이고, [[chain-complex|사슬 복합체]]의 (2)에 의해 이 등식은 정확히 $f_p(z) - g_p(z) \in B_p(D)$일 때 성립한다.

**7의 증명.** (i) [[direct-sum-of-modules|가군의 유한 직합]]의 (5)의 (ii)를 $g_1 = f_p$, $g_2 = g_p$에 쓰면 $u_p$는 $R$-준동형이다. $e \in E_p$이면 [[chain-complex|사슬 복합체]]의 (5)의 경계 사상의 정의와 $f$, $g$의 조건에 의해
$$
\begin{aligned}
&\partial^{C \oplus D}_p(u_p(e)) \\
&\quad = \bigl(\partial^C_p(f_p(e)), \partial^D_p(g_p(e))\bigr) \\
&\quad = \bigl(f_{p-1}(\partial^E_p(e)), g_{p-1}(\partial^E_p(e))\bigr)
\end{aligned}
$$
이고, 이것은 $u_{p-1}(\partial^E_p(e))$이다. 따라서 $u$는 사슬 사상이다. $\xi = z + B_p(E)$($z \in Z_p(E)$)라 하자. (2)에 의해 $H_p(u)(\xi) = (f_p(z), g_p(z)) + B_p(C \oplus D)$이고, (1)에 의해 $f_p(z) \in Z_p(C)$, $g_p(z) \in Z_p(D)$이므로 사슬 복합체의 (5)의 (ii)에 의해
$$
\begin{aligned}
&\theta_p\bigl(H_p(u)(\xi)\bigr) \\
&\quad = \bigl(f_p(z) + B_p(C), \\
&\qquad\quad g_p(z) + B_p(D)\bigr)
\end{aligned}
$$
이다. (2)에 의해 오른쪽은 $(H_p(f)(\xi), H_p(g)(\xi))$이다.

(ii) 가군의 유한 직합의 (5)의 (i)을 $f_1 = f_p$, $f_2 = g_p$에 쓰면 $v_p$는 $R$-준동형이다. $(c, d) \in C_p \oplus D_p$이면
$$
\begin{aligned}
&\partial^E_p(v_p(c, d)) \\
&\quad = \partial^E_p(f_p(c)) + \partial^E_p(g_p(d)) \\
&\quad = f_{p-1}(\partial^C_p(c)) + g_{p-1}(\partial^D_p(d))
\end{aligned}
$$
이고, 이것은 $v_{p-1}(\partial^C_p(c), \partial^D_p(d)) = v_{p-1}(\partial^{C \oplus D}_p(c, d))$이다. 따라서 $v$는 사슬 사상이다. $\xi = z + B_p(C)$, $\eta = w + B_p(D)$($z \in Z_p(C)$, $w \in Z_p(D)$)라 하자. 사슬 복합체의 (5)의 (i)에 의해 $(z, w) \in Z_p(C \oplus D)$이고, 같은 (5)의 (ii)에 의해 $\theta_p((z, w) + B_p(C \oplus D)) = (\xi, \eta)$이므로 $\theta_p^{-1}(\xi, \eta) = (z, w) + B_p(C \oplus D)$이다. (2)와 사슬 복합체의 (2)의 등식에 의해
$$
\begin{aligned}
&H_p(v)\bigl((z, w) + B_p(C \oplus D)\bigr) \\
&\quad = \bigl(f_p(z) + g_p(w)\bigr) + B_p(E) \\
&\quad = \bigl(f_p(z) + B_p(E)\bigr) \\
&\qquad + \bigl(g_p(w) + B_p(E)\bigr)
\end{aligned}
$$
이고, 이것은 $H_p(f)(\xi) + H_p(g)(\eta)$이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}/2\mathbb{Z}$를 $\mathbb{Z}/4\mathbb{Z}$로 보내는 유도 사상]
$R = \mathbb{Z}$라 하자. [[chain-complex|사슬 복합체]]의 (4)로 $C_1 = C_0 = \mathbb{Z}$, $\partial^C_1(a) = 2a$인 사슬 복합체 $C$와 $D_1 = D_0 = \mathbb{Z}$, $\partial^D_1(a) = 4a$인 사슬 복합체 $D$를 만들자. $f_1 = i_{\mathbb{Z}}$, $f_0(a) = 2a$로 두고, 다른 $p$에서 $f_p$는 영가군 $R^0$ 사이의 하나뿐인 함수로 두자. $\partial^D_1(f_1(a)) = 4a = f_0(\partial^C_1(a))$이고, 다른 $p$에서는 정의역이나 공역이 영가군이므로 사슬 사상의 조건이 성립한다. 따라서 $f$는 사슬 사상이다.

사슬 복합체의 (4)의 (ii)에 의해 $H_0(C) = \mathbb{Z}/2\mathbb{Z}$, $H_0(D) = \mathbb{Z}/4\mathbb{Z}$이고, (2)에 의해 $H_0(f)(a + 2\mathbb{Z}) = 2a + 4\mathbb{Z}$이다. $2a \in 4\mathbb{Z}$인 것은 정확히 $a \in 2\mathbb{Z}$일 때이므로 $H_0(f)$는 단사이고, 그 상은 $\{4\mathbb{Z}, 2 + 4\mathbb{Z}\}$이다. 두 사슬 복합체에서 $\partial_1$은 단사이므로 $H_1(C)$와 $H_1(D)$는 영가군이다.
:::

:::counterexample[경계 사상과 바꿔 쓸 수 없는 항등함수의 열]
위의 예에서 $f_0$ 대신 $f'_0 = i_{\mathbb{Z}}$를 쓰고 $f'_1 = i_{\mathbb{Z}}$로 두자. $\partial^D_1(f'_1(1)) = 4$이지만 $f'_0(\partial^C_1(1)) = 2$이므로 이것은 사슬 사상이 아니다. 이때 (2)의 규칙을 흉내 내어 $a + 2\mathbb{Z}$를 $a + 4\mathbb{Z}$로 보내려 하면, $0 + 2\mathbb{Z} = 2 + 2\mathbb{Z}$인데 $0 + 4\mathbb{Z} \ne 2 + 4\mathbb{Z}$이므로 이 규칙은 $H_0(C)$에서 $H_0(D)$로의 함수가 아니다. 경계 $2 \in B_0(C)$가 경계가 아닌 $2 \notin B_0(D)$로 가기 때문이다.
:::

## 확인 질문

:::check[모든 $p$에서 $H_p(f)$가 동형사상이면 $f$는 사슬 동형사상인가?]
꼭 그렇지는 않다. $C$를 [[chain-complex|사슬 복합체]]의 (4)로 만든 $\mathbb{Z} \xrightarrow{\ i_{\mathbb{Z}}\ } \mathbb{Z}$($C_1 = C_0 = \mathbb{Z}$)라 하고, $D$를 모든 $D_p$가 $R^0$이고 모든 경계 사상이 영 준동형인 사슬 복합체라 하자. 영 사슬 사상 $0 : C \to D$에서 $f_0 : \mathbb{Z} \to R^0$은 동형사상이 아니다. 그러나 $i_{\mathbb{Z}}$가 전단사이므로 $H_1(C)$와 $H_0(C)$는 영가군이고, 사슬 복합체의 (4)의 (i)에 의해 모든 $H_p(C)$, $H_p(D)$가 영가군이라 모든 $H_p(0)$은 동형사상이다.
:::

:::check[$-i_C$가 유도하는 사상은?]
$-i_{H_p(C)}$, 곧 각 호몰로지류를 그 덧셈의 역원으로 보내는 사상이다. (4)의 (ii)와 (3)에 의해 $H_p(-i_C) = -H_p(i_C) = -i_{H_p(C)}$이다.
:::
