---
title: 에일렌베르크–질버 정리
title_en: Eilenberg–Zilber Theorem
aliases: [에일렌베르크–질버 정리, 곱공간의 특이 사슬 복합체, 에일렌베르크–질버 사슬 호모토피, Eilenberg–Zilber theorem, Eilenberg-Zilber equivalence]
kind: theorem
field: algebraic-topology
msc: ["55U15", "55N10"]
level: grad
summary: "곱공간의 특이 사슬 복합체와 두 특이 사슬 복합체의 텐서곱이 사슬 호모토피 동치임을 증명한다. 섞기 사상과 알렉산더–휘트니 사상의 두 합성에서 항등으로 가는 자연스러운 사슬 호모토피를 뿔 작용소를 되풀이한 식으로 준다. 0차에서 정해진 자연스러운 사슬 사상이 사슬 호모토피를 빼고 하나라는 것, 자리 바꿈과의 관계, 공간의 쌍에서의 꼴도 얻는다."
requires: [module, flat-module, maps-into-a-product, recursion-theorem, chain-map-and-induced-map, chain-homotopy, short-exact-sequence-of-chain-complexes, long-exact-homology-sequence, singular-simplex-and-chain-complex, singular-homology, cone-operator-on-convex-sets, natural-chain-operators, relative-singular-homology, tensor-product-of-chain-complexes, shuffle-and-alexander-whitney-maps]
proof: full
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "25절, Theorem 25.11–Corollary 25.14, pp. 70–71"
    checked: original
    note: "Theorem 25.13 은 0차 호몰로지의 동형을 덮는 자연스러운 사슬 사상이 양쪽 방향으로 사슬 호모토피를 빼고 하나이며 서로 사슬 호모토피 역이라는 것이고, Corollary 25.14 가 (3)의 동형이다. 출처는 범주에서 적은 비순환 모형 정리(Theorem 25.11)를 적용한다. 이 항목은 그 정리를 쓰지 않고, 표준 단체와 그 짝마다 뿔 작용소로 사슬을 정하는 귀납식으로 호모토피를 적는다. 유일성의 가정은 0차 호몰로지가 아니라 0차 사슬에서의 값이다."
  - ref: rubio-sergeraert-constructive-homological-algebra
    loc: "8.2절, Theorem 124 와 그 뒤의 설명, pp. 115–116"
    checked: original
    note: "출처는 단체집합의 정규화한 사슬 복합체에서 곱의 사슬 복합체가 텐서곱으로 줄어든다는 것을 계산하는 알고리즘이 있다고 적고, 비순환 모형으로도 식을 얻을 수 있다고 말한다. 정규화한 복합체에서는 한쪽 합성이 항등이다. 이 항목은 정규화하지 않은 특이 사슬 복합체를 쓰므로 두 합성에 모두 사슬 호모토피가 필요하다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "8.5 절, Theorem 8.5.4, Theorem 8.5.5, p.181"
    checked: original
    note: "Theorem 8.5.5 는 두 방향의 자연스러운 사슬 사상이 서로 사슬 호모토피 역이라는 것이고, 비순환 모형 정리(Theorem 8.5.4)에서 얻는다. 이 항목은 그 정리를 쓰지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $X$, $X'$, $Y$, $Y'$은 위상공간이다. $\Delta^p$, 꼭짓점 $v_0$, $\iota_p$, 특이 사슬 복합체와 $f_\sharp$은 [[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]의 것, $H_n(X; R)$와 첨가 사상 $\varepsilon$은 [[singular-homology|특이 호몰로지]]의 것, 뿔 작용소 $\operatorname{cone}_F$와 $\operatorname{cone}_b$는 [[cone-operator-on-convex-sets|볼록집합의 뿔 작용소]]의 것이다. 사슬 복합체의 텐서곱, $f \otimes g$, 자리 바꿈 $c_{C,E}$, 축소 자료, $\kappa$는 [[tensor-product-of-chain-complexes|사슬 복합체의 텐서곱]]의 것이고, $\operatorname{EZ}$, $\operatorname{AW}$, $f \times g$, $\operatorname{sw}$는 [[shuffle-and-alexander-whitney-maps|섞기 사상과 알렉산더–휘트니 사상]]의 것이다. 사슬 호모토피는 [[chain-homotopy|사슬 호모토피]]의 것이고, 유도 사상은 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 것이다. $C(X; R)$를 $C(X)$로 줄여 쓰고 $\otimes$는 $\otimes_R$이다.

**두 모형.** $\mu_n(s) = (s, s)$인 $\mu_n \in \operatorname{Sing}_n(\Delta^n \times \Delta^n)$을 둔다. $\Delta^n \times \Delta^n$을 $(v_0, v_0)$으로 줄이는 호모토피 $F_n$을, 두 성분이 모두 $(1 - r)s + rv_0$의 꼴인 것으로 둔다. 또 $\Delta^p$에 대한 $(\varepsilon, v_0, \operatorname{cone}_{v_0})$은 $C(\Delta^p)$의 축소 자료이고, $C(\Delta^p)$와 $C(\Delta^q)$의 이 축소 자료로 사슬 복합체의 텐서곱의 (7)이 주는 $C(\Delta^p) \otimes C(\Delta^q)$의 축소 자료의 사슬 호모토피를 $M_{p,q}$라 하자.

**자연스럽다.** 위상공간 $X$, $Y$마다 차수 $d$의 준동형 $\Phi_{X,Y} : (C(X) \otimes C(Y))_n \to (C(X) \otimes C(Y))_{n+d}$들이 정해져 있고, 모든 연속함수 $f : X \to X'$, $g : Y \to Y'$에서 $(f_\sharp \otimes g_\sharp) \circ \Phi_{X,Y} = \Phi_{X',Y'} \circ (f_\sharp \otimes g_\sharp)$이면 $\Phi$가 **자연스럽다**고 한다. $C(X \times Y)$가 나오는 자리에서는 $f_\sharp \otimes g_\sharp$ 대신 $(f \times g)_\sharp$을 써서 같은 말을 정한다.

다음이 성립한다.

1. ($\operatorname{EZ} \circ \operatorname{AW}$) $k_0 = 0$과 $n \ge 1$에서
   $$
   \begin{aligned}
   k_n &= \operatorname{cone}_{F_n}\bigl(\mu_n - \operatorname{EZ}(\operatorname{AW}(\mu_n)) \\
   &\qquad\quad - K(\partial\mu_n)\bigr)
   \end{aligned}
   $$
   으로 사슬 $k_n \in C_{n+1}(\Delta^n \times \Delta^n)$을 귀납으로 정한다. 여기서 $K : C_n(X \times Y) \to C_{n+1}(X \times Y)$는 $\sigma(s) = (\sigma'(s), \sigma''(s))$인 특이 $n$-단체를 $(\sigma' \times \sigma'')_\sharp(k_n)$으로 보내는 준동형이다. $K$는 자연스럽고 모든 $X$, $Y$에서 $\operatorname{EZ} \circ \operatorname{AW}$에서 항등 사슬 사상으로의 사슬 호모토피이다. 곧
   $$
   \partial \circ K + K \circ \partial = i - \operatorname{EZ} \circ \operatorname{AW}
   $$
   이고 $i$는 $C(X \times Y)$의 항등 사슬 사상이다.
2. (텐서곱의 자연스러운 사슬 사상) $\Phi_{X,Y} : C(X) \otimes C(Y) \to C(X) \otimes C(Y)$가 자연스러운 사슬 사상이고 모든 $x \in X$, $y \in Y$에서 $\Phi_{X,Y}(x \otimes y) = x \otimes y$라 하자. $l_{0,0} = 0$과 $p + q \ge 1$에서
   $$
   \begin{aligned}
   l_{p,q} &= M_{p,q}\bigl(\iota_p \otimes \iota_q - \Phi(\iota_p \otimes \iota_q) \\
   &\qquad\quad - L(\partial(\iota_p \otimes \iota_q))\bigr)
   \end{aligned}
   $$
   로 $l_{p,q} \in (C(\Delta^p) \otimes C(\Delta^q))_{p+q+1}$을 $p + q$에 대한 귀납으로 정한다. 여기서 $L$은 $\sigma \in \operatorname{Sing}_p(X)$, $\tau \in \operatorname{Sing}_q(Y)$에서 $\sigma \otimes \tau$를 $(\sigma_\sharp \otimes \tau_\sharp)(l_{p,q})$로 보내는 준동형이다. $L$은 자연스럽고 모든 $X$, $Y$에서
   $$
   \partial \circ L + L \circ \partial = i - \Phi
   $$
   이다. $i$는 $C(X) \otimes C(Y)$의 항등 사슬 사상이다. 특히 $\Phi = \operatorname{AW} \circ \operatorname{EZ}$로 두면 $L$은 $\operatorname{AW} \circ \operatorname{EZ}$에서 항등 사슬 사상으로의 자연스러운 사슬 호모토피이다.
3. (곱공간의 호몰로지) 모든 정수 $n$에서 $\operatorname{EZ}$가 유도하는
   $$
   \begin{aligned}
   \operatorname{EZ}_* :\ &H_n(C(X) \otimes C(Y)) \\
   &\to H_n(X \times Y; R)
   \end{aligned}
   $$
   는 동형사상이고 역함수는 $\operatorname{AW}_*$이다. $f : X \to X'$, $g : Y \to Y'$이 연속이면 $(f \times g)_* \circ \operatorname{EZ}_* = \operatorname{EZ}_* \circ H_n(f_\sharp \otimes g_\sharp)$이다.
4. (유일성)
   - (i) $\Psi_{X,Y} : C(X) \otimes C(Y) \to C(X \times Y)$가 자연스러운 사슬 사상이고 모든 $x$, $y$에서 $\Psi(x \otimes y) = (x, y)$이면, $\Psi$와 $\operatorname{EZ}$ 사이에 자연스러운 사슬 호모토피가 있다.
   - (ii) $\Psi_{X,Y} : C(X \times Y) \to C(X) \otimes C(Y)$가 자연스러운 사슬 사상이고 모든 $x$, $y$에서 $\Psi((x, y)) = x \otimes y$이면, $\Psi$와 $\operatorname{AW}$ 사이에 자연스러운 사슬 호모토피가 있다.
5. (자리 바꿈) $c = c_{C(X),C(Y)}$라 하고, (1)의 $K$와 $\Phi = \operatorname{AW} \circ \operatorname{EZ}$일 때의 (2)의 $L$로
   $$
   \begin{aligned}
   J &= \operatorname{AW}_{Y,X} \circ (\operatorname{sw}_{X,Y})_\sharp \circ K_{X,Y} \\
   &\quad - L_{Y,X} \circ c \circ \operatorname{AW}_{X,Y}
   \end{aligned}
   $$
   로 두면, $J$는 자연스럽고 $C(X \times Y)$에서 $C(Y) \otimes C(X)$로의 준동형으로서
   $$
   \begin{aligned}
   &\partial \circ J + J \circ \partial \\
   &\quad = \operatorname{AW}_{Y,X} \circ (\operatorname{sw}_{X,Y})_\sharp \\
   &\qquad - c \circ \operatorname{AW}_{X,Y}
   \end{aligned}
   $$
   이다.
6. (공간의 쌍) $A \subseteq X$, $B \subseteq Y$라 하고, $C(X, A) = C(X)/C(A)$와 $H_n(X, A; R)$, 연결 준동형 $\delta_p$는 [[relative-singular-homology|상대 특이 호몰로지]]의 것이라 하자.
   - (i) $\sigma$의 잉여류와 $\tau$의 텐서곱을 $\operatorname{EZ}(\sigma \otimes \tau)$의 잉여류로 보내는 사슬 사상 $C(X, A) \otimes C(Y) \to C(X \times Y, A \times Y)$가 정확히 하나 있고, 이것이 유도하는 준동형
     $$
     \begin{aligned}
     &\operatorname{EZ}_* : \\
     &H_n(C(X, A) \otimes C(Y)) \\
     &\to H_n(X \times Y, A \times Y; R)
     \end{aligned}
     $$
     는 모든 $n$에서 동형사상이다. $\alpha \in H_p(X, A; R)$, $\beta \in H_q(Y; R)$이면
     $$
     \begin{aligned}
     &\delta_{p+q}\bigl(\operatorname{EZ}_*\kappa(\alpha \otimes \beta)\bigr) \\
     &\quad = \operatorname{EZ}_*\kappa(\delta_p(\alpha) \otimes \beta)
     \end{aligned}
     $$
     이다.
   - (ii) 같은 방법으로 정한 $C(X) \otimes C(Y, B) \to C(X \times Y, X \times B)$도 모든 차수의 호몰로지에서 동형사상을 유도하고, $\alpha \in H_p(X; R)$, $\beta \in H_q(Y, B; R)$이면
     $$
     \begin{aligned}
     &\delta_{p+q}\bigl(\operatorname{EZ}_*\kappa(\alpha \otimes \beta)\bigr) \\
     &\quad = (-1)^p\operatorname{EZ}_*\kappa(\alpha \otimes \delta_q(\beta))
     \end{aligned}
     $$
     이다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules, and let $X$, $X'$, $Y$, $Y'$ be topological spaces. $\Delta^p$, the vertex $v_0$, $\iota_p$, the singular chain complex and $f_\sharp$ are those of singular simplices and the singular chain complex, $H_n(X; R)$ and the augmentation $\varepsilon$ are those of singular homology, and the cone operators $\operatorname{cone}_F$ and $\operatorname{cone}_b$ are those of the cone operator on convex sets. The tensor product of chain complexes, $f \otimes g$, the swap $c_{C,E}$, contraction data and $\kappa$ are those of the tensor product of chain complexes, and $\operatorname{EZ}$, $\operatorname{AW}$, $f \times g$, $\operatorname{sw}$ are those of the shuffle map and the Alexander–Whitney map. Chain homotopies are those of the entry on chain homotopy, and induced maps are those of chain maps and induced maps. We abbreviate $C(X; R)$ to $C(X)$, and $\otimes$ is $\otimes_R$.

**Two models.** Let $\mu_n \in \operatorname{Sing}_n(\Delta^n \times \Delta^n)$ be given by $\mu_n(s) = (s, s)$. Let $F_n$ be the homotopy contracting $\Delta^n \times \Delta^n$ to $(v_0, v_0)$ both of whose components have the form $(1 - r)s + rv_0$. Also, $(\varepsilon, v_0, \operatorname{cone}_{v_0})$ for $\Delta^p$ is contraction data for $C(\Delta^p)$, and we write $M_{p,q}$ for the chain homotopy of the contraction data for $C(\Delta^p) \otimes C(\Delta^q)$ which item (7) of the tensor product of chain complexes gives from these contraction data for $C(\Delta^p)$ and $C(\Delta^q)$.

**Natural.** Suppose that for all topological spaces $X$, $Y$ homomorphisms $\Phi_{X,Y} : (C(X) \otimes C(Y))_n \to (C(X) \otimes C(Y))_{n+d}$ of degree $d$ are given, and that $(f_\sharp \otimes g_\sharp) \circ \Phi_{X,Y} = \Phi_{X',Y'} \circ (f_\sharp \otimes g_\sharp)$ for all continuous functions $f : X \to X'$, $g : Y \to Y'$. Then $\Phi$ is called **natural**. Where $C(X \times Y)$ occurs, the same notion is defined with $(f \times g)_\sharp$ in place of $f_\sharp \otimes g_\sharp$.

The following hold.

1. ($\operatorname{EZ} \circ \operatorname{AW}$) Define chains $k_n \in C_{n+1}(\Delta^n \times \Delta^n)$ inductively by $k_0 = 0$ and, for $n \ge 1$,
   $$
   \begin{aligned}
   k_n &= \operatorname{cone}_{F_n}\bigl(\mu_n - \operatorname{EZ}(\operatorname{AW}(\mu_n)) \\
   &\qquad\quad - K(\partial\mu_n)\bigr).
   \end{aligned}
   $$
   Here $K : C_n(X \times Y) \to C_{n+1}(X \times Y)$ is the homomorphism sending a singular $n$-simplex $\sigma(s) = (\sigma'(s), \sigma''(s))$ to $(\sigma' \times \sigma'')_\sharp(k_n)$. Then $K$ is natural and, for all $X$, $Y$, is a chain homotopy from $\operatorname{EZ} \circ \operatorname{AW}$ to the identity chain map. That is,
   $$
   \partial \circ K + K \circ \partial = i - \operatorname{EZ} \circ \operatorname{AW},
   $$
   where $i$ is the identity chain map of $C(X \times Y)$.
2. (Natural chain maps of the tensor product) Let $\Phi_{X,Y} : C(X) \otimes C(Y) \to C(X) \otimes C(Y)$ be a natural chain map with $\Phi_{X,Y}(x \otimes y) = x \otimes y$ for all $x \in X$, $y \in Y$. Define $l_{p,q} \in (C(\Delta^p) \otimes C(\Delta^q))_{p+q+1}$ by induction on $p + q$ by $l_{0,0} = 0$ and, for $p + q \ge 1$,
   $$
   \begin{aligned}
   l_{p,q} &= M_{p,q}\bigl(\iota_p \otimes \iota_q - \Phi(\iota_p \otimes \iota_q) \\
   &\qquad\quad - L(\partial(\iota_p \otimes \iota_q))\bigr).
   \end{aligned}
   $$
   Here $L$ is the homomorphism sending $\sigma \otimes \tau$ to $(\sigma_\sharp \otimes \tau_\sharp)(l_{p,q})$ for $\sigma \in \operatorname{Sing}_p(X)$, $\tau \in \operatorname{Sing}_q(Y)$. Then $L$ is natural and for all $X$, $Y$
   $$
   \partial \circ L + L \circ \partial = i - \Phi,
   $$
   where $i$ is the identity chain map of $C(X) \otimes C(Y)$. In particular, for $\Phi = \operatorname{AW} \circ \operatorname{EZ}$, $L$ is a natural chain homotopy from $\operatorname{AW} \circ \operatorname{EZ}$ to the identity chain map.
3. (Homology of a product space) For every integer $n$ the homomorphism induced by $\operatorname{EZ}$,
   $$
   \begin{aligned}
   \operatorname{EZ}_* :\ &H_n(C(X) \otimes C(Y)) \\
   &\to H_n(X \times Y; R),
   \end{aligned}
   $$
   is an isomorphism with inverse $\operatorname{AW}_*$. If $f : X \to X'$, $g : Y \to Y'$ are continuous, then $(f \times g)_* \circ \operatorname{EZ}_* = \operatorname{EZ}_* \circ H_n(f_\sharp \otimes g_\sharp)$.
4. (Uniqueness)
   - (i) If $\Psi_{X,Y} : C(X) \otimes C(Y) \to C(X \times Y)$ is a natural chain map with $\Psi(x \otimes y) = (x, y)$ for all $x$, $y$, then there is a natural chain homotopy between $\Psi$ and $\operatorname{EZ}$.
   - (ii) If $\Psi_{X,Y} : C(X \times Y) \to C(X) \otimes C(Y)$ is a natural chain map with $\Psi((x, y)) = x \otimes y$ for all $x$, $y$, then there is a natural chain homotopy between $\Psi$ and $\operatorname{AW}$.
5. (Swap) Let $c = c_{C(X),C(Y)}$. With $K$ of (1) and $L$ of (2) for $\Phi = \operatorname{AW} \circ \operatorname{EZ}$, put
   $$
   \begin{aligned}
   J &= \operatorname{AW}_{Y,X} \circ (\operatorname{sw}_{X,Y})_\sharp \circ K_{X,Y} \\
   &\quad - L_{Y,X} \circ c \circ \operatorname{AW}_{X,Y}.
   \end{aligned}
   $$
   Then $J$ is natural and, as homomorphisms from $C(X \times Y)$ to $C(Y) \otimes C(X)$,
   $$
   \begin{aligned}
   &\partial \circ J + J \circ \partial \\
   &\quad = \operatorname{AW}_{Y,X} \circ (\operatorname{sw}_{X,Y})_\sharp \\
   &\qquad - c \circ \operatorname{AW}_{X,Y}.
   \end{aligned}
   $$
6. (Pairs of spaces) Let $A \subseteq X$, $B \subseteq Y$, and let $C(X, A) = C(X)/C(A)$, $H_n(X, A; R)$ and the connecting homomorphism $\delta_p$ be those of relative singular homology.
   - (i) There is exactly one chain map $C(X, A) \otimes C(Y) \to C(X \times Y, A \times Y)$ sending the tensor product of the coset of $\sigma$ and $\tau$ to the coset of $\operatorname{EZ}(\sigma \otimes \tau)$, and the homomorphism it induces,
     $$
     \begin{aligned}
     &\operatorname{EZ}_* : \\
     &H_n(C(X, A) \otimes C(Y)) \\
     &\to H_n(X \times Y, A \times Y; R),
     \end{aligned}
     $$
     is an isomorphism for every $n$. If $\alpha \in H_p(X, A; R)$ and $\beta \in H_q(Y; R)$, then
     $$
     \begin{aligned}
     &\delta_{p+q}\bigl(\operatorname{EZ}_*\kappa(\alpha \otimes \beta)\bigr) \\
     &\quad = \operatorname{EZ}_*\kappa(\delta_p(\alpha) \otimes \beta).
     \end{aligned}
     $$
   - (ii) The chain map $C(X) \otimes C(Y, B) \to C(X \times Y, X \times B)$ defined in the same way also induces isomorphisms on homology in all degrees, and if $\alpha \in H_p(X; R)$ and $\beta \in H_q(Y, B; R)$, then
     $$
     \begin{aligned}
     &\delta_{p+q}\bigl(\operatorname{EZ}_*\kappa(\alpha \otimes \beta)\bigr) \\
     &\quad = (-1)^p\operatorname{EZ}_*\kappa(\alpha \otimes \delta_q(\beta)).
     \end{aligned}
     $$
:::

## 직관

곱공간 $X \times Y$의 특이 단체는 두 성분이 마음대로 함께 움직이는 것이어서, $X$의 단체와 $Y$의 단체를 곱한 꼴이 아닌 것이 많이 나올 수 있습니다. 그런데도 호몰로지를 구할 때는 곱 꼴의 사슬 $\sigma \otimes \tau$만 보아도 됩니다. 이 정리가 그것을 보장합니다. 그래서 곱공간의 호몰로지를 구하는 일이 사슬 복합체 둘을 텐서곱하는 대수로 바뀝니다.

왜 그럴까요? 정사각형의 대각선을 생각해 봅시다. 이것은 곱 꼴이 아니지만 위로 갔다가 오른쪽으로 가는 길과 양 끝이 같고, 정사각형은 한 점으로 줄어드므로 두 길의 차는 경계입니다. 어느 공간의 어느 단체든 표준 단체에서 벌어지는 일을 옮긴 것이므로, 표준 단체의 곱에서 경계를 한 번 적어 두면 모든 공간에서 쓸 수 있습니다. $k_n$과 $l_{p,q}$가 그렇게 적어 둔 사슬입니다.

새 차수의 사슬을 정할 때는 아래 차수에서 이미 메운 것을 먼저 뺍니다. 그러면 남은 것이 순환이 되고, 모형이 한 점으로 줄어드는 공간이므로 뿔을 씌우면 그것을 경계로 갖는 사슬이 나옵니다. 텐서곱 쪽의 모형 $C(\Delta^p) \otimes C(\Delta^q)$는 공간의 사슬 복합체가 아니지만 축소 자료가 뿔의 구실을 합니다. 어디에서도 "사슬을 하나 고른다"고 하지 않습니다.

(2)를 $\operatorname{AW} \circ \operatorname{EZ}$만이 아니라 $0$차에서 항등인 모든 자연스러운 사슬 사상에 대해 적은 까닭은, 같은 계산으로 (4)의 유일성까지 나오기 때문입니다. 점을 점으로 보내는 법만 정하면 높은 차수에서 어떻게 정하든 호몰로지에서는 같습니다.

## 증명

:::idea
모든 등식은 자연스러우므로 모형 $\mu_n$과 $\iota_p \otimes \iota_q$에서만 확인한다. 차수에 대한 귀납으로, $i - \Phi - L\partial$을 모형에 쓴 값이 순환임을 보이고 축소 자료로 그것을 경계로 만든다. (3)–(6)은 (1)과 (2)에서 대수로 나온다.
:::

:::hint
$w = \partial(\iota_p \otimes \iota_q)$에 귀납 가정 $\partial L(w) + L(\partial w) = w - \Phi(w)$를 써서 $\partial\bigl(\iota_p \otimes \iota_q - \Phi(\iota_p \otimes \iota_q) - L(w)\bigr)$를 계산한다.
:::

:::hint
(5)에서는 $\operatorname{AW} \circ \operatorname{sw}_\sharp \circ \operatorname{EZ} \circ \operatorname{AW}$를 두 방법으로 읽는다. 섞기 사상은 자리 바꿈과 등식으로 맞는다.
:::

:::proof
섞기 사상과 알렉산더–휘트니 사상의 (3)에 의해 $\operatorname{EZ}$와 $\operatorname{AW}$는 자연스럽고, 자연스러운 것의 합과 합성은 자연스럽다.

**두 모형의 확인.** $F_n$이 줄이는 호모토피라는 것은 볼록집합의 뿔 작용소의 (1)과 (6)이다. $\Delta^p$는 $v_0$에 대하여 별 모양이므로 그 항목의 (2)에 의해, $x \in C_0(\Delta^p)$이면 $\partial\operatorname{cone}_{v_0}(x) = x - \varepsilon(x)v_0$이고 $m \ge 1$, $x \in C_m(\Delta^p)$이면 $\partial\operatorname{cone}_{v_0}(x) + \operatorname{cone}_{v_0}(\partial x) = x$이다. $\varepsilon \circ \partial_1$은 영 준동형이고(특이 호몰로지의 (1)) $\varepsilon(v_0) = 1$이므로 $(\varepsilon, v_0, \operatorname{cone}_{v_0})$은 축소 자료이다.

**(1)** $a_n = \mu_n$, $b_n = \operatorname{EZ}(\operatorname{AW}(\mu_n))$으로 두면 둘은 [[natural-chain-operators|모형 사슬로 정하는 자연스러운 작용소]]의 경우 (나)의 차수 $0$인 모형 사슬의 열이다. 특이 $n$-단체 $\sigma$에서 $(\sigma' \times \sigma'')_\sharp(\mu_n) = \sigma$이므로 $a$가 정하는 작용소는 항등이고, 자연성에 의해 $(\sigma' \times \sigma'')_\sharp(b_n) = \operatorname{EZ}(\operatorname{AW}(\sigma))$이므로 $b$가 정하는 작용소는 $\operatorname{EZ} \circ \operatorname{AW}$이다. 둘 다 사슬 사상이다. 섞기 사상과 알렉산더–휘트니 사상의 (4)에 의해 $a_0 = b_0$이므로 $\varepsilon(a_0) = \varepsilon(b_0)$이고 $\operatorname{cone}_{F_0}(a_0 - b_0) = 0$이다. 그러므로 그 항목의 (3)이 주는 모형 사슬의 열이 $k$이고, 그 항목의 (1)과 (3)이 이 번호의 말이다.

**(2)** $l_{p',q'}$이 $p' + q' < n$에서 정해지면 $L$이 $n$보다 낮은 차수에서 정해지고, $\partial(\iota_p \otimes \iota_q)$는 차수 $n - 1$의 원소이므로 $p + q = n$인 유한 개의 $l_{p,q}$가 정해진다. 따라서 [[recursion-theorem|재귀 정리]]에 의해 모든 $l_{p,q}$가 정해진다. $L$은 섞기 사상과 마찬가지로 $\sigma \otimes \tau$에서의 값으로 정해지고, $f_\sharp(\sigma) = f \circ \sigma$이므로
$$
\begin{aligned}
&(f_\sharp \otimes g_\sharp)\bigl(L(\sigma \otimes \tau)\bigr) \\
&\quad = \bigl((f \circ \sigma)_\sharp \otimes (g \circ \tau)_\sharp\bigr)(l_{p,q}) \\
&\quad = L\bigl((f_\sharp \otimes g_\sharp)(\sigma \otimes \tau)\bigr)
\end{aligned}
$$
이다. 곧 $L$은 자연스럽다.

$n$에 대한 귀납으로, 모든 $X$, $Y$의 차수 $n$의 원소에서 등식을 보인다. $n < 0$이면 두 쪽이 모두 $0$이다. $n = 0$이면 $C_0(X) \otimes C_0(Y)$는 $x \otimes y$들이 생성하고 거기서 $\Phi$가 항등이므로 오른쪽은 $0$이고, $l_{0,0} = 0$이므로 왼쪽도 $0$이다. $n \ge 1$이고 $n - 1$에서 성립한다고 하자. $p + q = n$일 때 $w = \partial(\iota_p \otimes \iota_q)$, $y = \iota_p \otimes \iota_q - \Phi(\iota_p \otimes \iota_q) - L(w)$로 두자. 귀납 가정을 $w$에 쓰면 $\partial w = 0$이므로 $\partial L(w) = w - \Phi(w)$이고, $\Phi$가 사슬 사상이므로
$$
\partial y = w - \Phi(w) - \partial L(w) = 0
$$
이다. $n \ge 1$이므로 사슬 복합체의 텐서곱의 (7)의 (i)에 의해 $\partial l_{p,q} = \partial M_{p,q}(y) = y$이다. 곧 $\iota_p \otimes \iota_q$에서
$$
\begin{aligned}
&\partial L(\iota_p \otimes \iota_q) + L(\partial(\iota_p \otimes \iota_q)) \\
&\quad = \iota_p \otimes \iota_q - \Phi(\iota_p \otimes \iota_q)
\end{aligned}
$$
이다. 네 준동형 $\partial$, $L$, $\Phi$, $i$가 모두 자연스럽고 $(\sigma_\sharp \otimes \tau_\sharp)(\iota_p \otimes \iota_q) = \sigma \otimes \tau$이므로, 양쪽에 $\sigma_\sharp \otimes \tau_\sharp$을 쓰면 $\sigma \otimes \tau$에서의 등식이다.

$\operatorname{AW} \circ \operatorname{EZ}$는 자연스러운 사슬 사상이고 섞기 사상과 알렉산더–휘트니 사상의 (4)에 의해 $x \otimes y$를 $x \otimes y$로 보낸다.

**(3)** (1), (2)와 사슬 호모토피의 (5)이다. 둘째 식은 $\operatorname{EZ}$의 자연성이다.

**(4)** 사슬 호모토피의 (2)와 (3)을 쓴다. (i) $\operatorname{AW} \circ \Psi$는 자연스러운 사슬 사상이고 $x \otimes y$를 $x \otimes y$로 보낸다. 이것에 대한 (2)의 $L$을 $L'$이라 하면 $\operatorname{EZ} \circ L'$은 $\operatorname{EZ} \circ \operatorname{AW} \circ \Psi$에서 $\operatorname{EZ}$로의, $K \circ \Psi$는 $\operatorname{EZ} \circ \operatorname{AW} \circ \Psi$에서 $\Psi$로의 사슬 호모토피이다. 따라서 $K \circ \Psi - \operatorname{EZ} \circ L'$은 $\operatorname{EZ}$에서 $\Psi$로의 자연스러운 사슬 호모토피이다.

(ii) $\Psi \circ \operatorname{EZ}$는 자연스러운 사슬 사상이고 $x \otimes y$를 $x \otimes y$로 보낸다. 이것에 대한 (2)의 $L$을 $L'$이라 하면 $L' \circ \operatorname{AW}$는 $\Psi \circ \operatorname{EZ} \circ \operatorname{AW}$에서 $\operatorname{AW}$로의, $\Psi \circ K$는 $\Psi \circ \operatorname{EZ} \circ \operatorname{AW}$에서 $\Psi$로의 사슬 호모토피이다. 따라서 $\Psi \circ K - L' \circ \operatorname{AW}$는 $\operatorname{AW}$에서 $\Psi$로의 자연스러운 사슬 호모토피이다.

**(5)** $s = (\operatorname{sw}_{X,Y})_\sharp$로 쓰자. $s$는 사슬 사상이고, 섞기 사상과 알렉산더–휘트니 사상의 (5)의 (i)에 의해 $s \circ \operatorname{EZ}_{X,Y} = \operatorname{EZ}_{Y,X} \circ c$이다. 따라서
$$
\begin{aligned}
&\partial J + J\partial \\
&= \operatorname{AW} s\,(\partial K + K\partial) \\
&\quad - (\partial L + L\partial)\,c \operatorname{AW} \\
&= \operatorname{AW} s\,(i - \operatorname{EZ}\operatorname{AW}) \\
&\quad - (i - \operatorname{AW}\operatorname{EZ})\,c \operatorname{AW} \\
&= \operatorname{AW} s - c \operatorname{AW} \\
&\quad - \operatorname{AW} (s \operatorname{EZ} - \operatorname{EZ} c) \operatorname{AW} \\
&= \operatorname{AW} s - c \operatorname{AW}
\end{aligned}
$$
이다. $(\operatorname{sw})_\sharp$과 $c$도 두 공간에 대하여 자연스러우므로 $J$는 자연스럽다.

**(6)** $j : A \to X$를 포함함수라 하자. 함수 $\Delta^n \to A \times Y$의 연속은, $A \times Y$의 위상을 곱위상으로 보든 $X \times Y$의 부분공간 위상으로 보든 두 성분의 연속과 같다([[maps-into-a-product|곱으로 가는 함수]]의 (2)). 그러므로 $C(A \times Y)$는 어느 쪽으로 보아도 $C(X \times Y)$의 같은 부분 사슬 복합체이고, 그 포함은 $(j \times i_Y)_\sharp$이다.

(i) 모든 $C_q(Y)$는 [[flat-module|평탄]]하므로(특이 단체와 특이 사슬 복합체의 (5)), [[short-exact-sequence-of-chain-complexes|사슬 복합체의 짧은 완전열]] $0 \to C(A) \to C(X) \to C(X, A) \to 0$에 사슬 복합체의 텐서곱의 (8)을 쓰면
$$
\begin{aligned}
0 &\to C(A) \otimes C(Y) \to C(X) \otimes C(Y) \\
&\to C(X, A) \otimes C(Y) \to 0
\end{aligned}
$$
은 짧은 완전열이다. 곧 $C(X, A) \otimes C(Y)$는 $C(X) \otimes C(Y)$를 $j_\sharp \otimes i$의 상 $D$로 나눈 몫 사슬 복합체로 볼 수 있다. $\operatorname{EZ}$, $\operatorname{AW}$, $K$, $L$의 자연성을 $j$와 $i_Y$에 쓰면 $\operatorname{EZ}(D) \subseteq C(A \times Y)$, $\operatorname{AW}(C(A \times Y)) \subseteq D$이고, $K$는 $C(A \times Y)$를, $L$은 $D$를 자기 자신 안으로 보낸다. 따라서 네 준동형은 모두 몫에 준동형을 유도하고, (1)과 (2)의 등식은 몫에서도 성립한다. 유도된 $\operatorname{EZ}$가 진술의 사슬 사상이고, 그런 사상은 $\sigma$의 잉여류와 $\tau$의 텐서곱들이 정의역을 생성하므로 하나뿐이다. 사슬 호모토피의 (5)에 의해 $\operatorname{EZ}_*$는 동형사상이다.

$\operatorname{EZ}$는 위의 짧은 완전열에서 $0 \to C(A \times Y) \to C(X \times Y) \to C(X \times Y, A \times Y) \to 0$으로 가는 사슬 사상 셋을 주므로, 그 연결 준동형을 $\delta^E$라 하면 [[long-exact-homology-sequence|긴 완전열과 연결 준동형]]의 (5)에 의해 $\delta \circ \operatorname{EZ}_* = \operatorname{EZ}_* \circ \delta^E$이다. 사슬 복합체의 텐서곱의 (8)에 의해 $\delta^E(\kappa(\alpha \otimes \beta)) = \kappa(\delta_p(\alpha) \otimes \beta)$이다.

(ii) $C_p(X)$들이 평탄하므로 $0 \to C(X) \otimes C(B) \to C(X) \otimes C(Y) \to C(X) \otimes C(Y, B) \to 0$은 차수의 성분마다 짧은 완전열이고, 따라서 사슬 복합체의 짧은 완전열이다. 앞의 논의를 $i_X$와 포함함수 $B \to Y$에 그대로 쓰면 동형사상을 얻는다. 연결 준동형을 보자. $z \in Z_p(C(X))$가 $\alpha$의, 상대 순환 $d \in C_q(Y)$가 $\beta$의 대표이면 $\partial(z \otimes d) = (-1)^p z \otimes \partial d$이다. 그러므로 $\operatorname{EZ}(z \otimes d)$는 $(X \times Y, X \times B)$의 상대 순환이고 그 경계는 $(-1)^p \operatorname{EZ}(z \otimes \partial d)$이다. 상대 특이 호몰로지의 (2)에 의해 $\delta_q(\beta) = [\partial d]$이고 $\delta_{p+q}$의 값은 이 경계의 호몰로지류이므로 진술의 식이다.
:::

## 예시와 반례

:::example[대각선을 두 변으로 바꾸는 사슬]
꼭짓점 $(v_i, v_j)$를 $ij$로 줄여 씁시다. $\mu_1 = [00, 11]$이고 $\operatorname{EZ}(\operatorname{AW}(\mu_1)) = [00, 01] + [01, 11]$입니다. $k_0 = 0$이므로
$$
\begin{aligned}
k_1 &= [00, 00, 11] - [00, 00, 01] \\
&\quad - [00, 01, 11]
\end{aligned}
$$
입니다. 꼭짓점이 겹친 앞의 두 항의 경계를 계산하면
$$
\begin{aligned}
\partial[00, 00, 11] &= [00, 11] - [00, 11] \\
&\quad + [00, 00], \\
\partial[00, 00, 01] &= [00, 01] - [00, 01] \\
&\quad + [00, 00]
\end{aligned}
$$
이므로 둘의 차에서는 아무것도 남지 않습니다. 셋째 항의 경계는 $-[01, 11] + [00, 11] - [00, 01]$입니다. 따라서 $\partial k_1 = \mu_1 - \operatorname{EZ}(\operatorname{AW}(\mu_1))$입니다. $K(\partial\mu_1) = 0$이므로 (1)의 등식과 맞습니다. 정사각형의 위쪽 삼각형이 대각선과 두 변 사이를 메우고 있습니다.
:::

:::example[한 점과의 곱]
$X \ne \emptyset$이고 $Y$가 한 점 공간 $\{y\}$이면 $X \times Y$는 $X$와 위상동형입니다. 그런데 $C(Y)$는 모든 차수 $q \ge 0$에서 영가군이 아니므로 $C(X) \otimes C(Y)$는 $C(X)$보다 큽니다. 예컨대 차수 $1$의 가군은 $C_1(X) \otimes C_0(Y)$와 $C_0(X) \otimes C_1(Y)$의 직합입니다. (3)에 의하면 그래도 호몰로지는 같고, $\sigma$를 $\sigma \otimes y$로 보내는 사상에 $\operatorname{EZ}$를 합성한 것은 $X$의 단체 $\sigma$를 $s$에서의 값이 $(\sigma(s), y)$인 단체로 보냅니다. 이것은 위상동형사상 $X \to X \times \{y\}$가 유도하는 사슬 사상입니다. 그러므로 $\sigma$를 $\sigma \otimes y$로 보내는 사슬 사상도 호몰로지에서 동형사상을 유도합니다.
:::

:::counterexample[0차에서의 조건을 뺄 때]
(2)에서 $\Phi(x \otimes y) = x \otimes y$를 빼면 결론이 성립하지 않습니다. 모든 $\Phi_{X,Y}$를 영 사슬 사상으로 두면 자연스러운 사슬 사상이지만, $X$와 $Y$가 한 점 공간이면 (3)에 의해 $H_0(C(X) \otimes C(Y)) \cong H_0(X \times Y; R) \cong R$이고 이것은 영가군이 아닙니다. 사슬 호모토픽한 두 사슬 사상은 호몰로지에 같은 사상을 유도하므로 항등 사슬 사상과 영 사슬 사상은 사슬 호모토픽하지 않습니다.
:::

## 확인 질문

:::check[(2)의 귀납에서 $n = 0$일 때를 따로 다룬 까닭은?]
$n \ge 1$에서는 $\partial y = 0$이면 $y = \partial M_{p,q}(y)$입니다. $n = 0$에서는 모든 원소의 경계가 $0$이므로 그것만으로는 모자라고, 첨가 사상의 값도 $0$이어야 합니다. 여기서는 $\Phi$가 $0$차에서 항등이므로 $y = 0$이고 $l_{0,0} = 0$으로 두면 됩니다. 정리의 가정에서 $0$차의 조건을 쓰는 곳이 바로 이 자리입니다.
:::

:::check[(6)의 (i)에서 $A = X$이거나 $A = \emptyset$이면 무엇을 말하는가?]
$A = X$이면 $C(X, A)$의 모든 가군이 영가군이고 $H_n(X \times Y, X \times Y; R)$도 영가군이므로 영가군 사이의 동형입니다. $A = \emptyset$이면 $C(X, \emptyset)$는 $C(X)$와 같은 것으로 볼 수 있고 $\emptyset \times Y = \emptyset$이므로 (3)입니다. 연결 준동형은 $H_{p-1}(\emptyset; R)$로 가므로 둘째 식의 두 쪽은 모두 $0$입니다.
:::
