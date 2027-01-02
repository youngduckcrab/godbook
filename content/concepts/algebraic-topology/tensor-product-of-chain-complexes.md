---
title: 사슬 복합체의 텐서곱
title_en: Tensor Product of Chain Complexes
aliases: [음이 아닌 사슬 복합체, 사슬 사상의 텐서곱, 호몰로지류의 텐서곱, 축소 자료, 사슬 복합체의 자리 바꿈, tensor product of chain complexes, nonnegative chain complex, tensor product of chain maps, Koszul sign]
kind: definition
field: algebraic-topology
msc: ["18G35", "55U15"]
level: grad
summary: "음수 차수가 영가군인 두 사슬 복합체의 텐서곱을 부호가 붙은 경계 사상으로 정의한다. 사슬 사상과 사슬 호모토피가 텐서곱으로 옮겨지는 것, 부호가 붙은 자리 바꿈과 결합의 사슬 동형, 호몰로지류의 텐서곱, 한 점으로 줄이는 사슬 호모토피의 텐서곱 식, 짧은 완전열과 연결 준동형의 관계를 정리한다."
requires: [module, module-homomorphism, direct-sum-of-modules, tensor-product-of-modules, tensor-product-of-module-homomorphisms, symmetry-and-associativity-of-tensor-product, tensor-product-with-a-quotient-ring, tensor-product-and-direct-sums, flat-module, flatness-in-exact-sequences, chain-complex, chain-map-and-induced-map, chain-homotopy, short-exact-sequence-of-chain-complexes, long-exact-homology-sequence, universal-coefficients-for-torsion-free-complexes]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "25절, Definition 25.1 과 Corollary 25.3, p. 68; 26절의 twist map, p. 74"
    checked: original
    note: "Definition 25.1 은 두 사슬 복합체의 텐서곱을 C_p ⊗ D_q (p + q = n)의 직합과 미분 dx ⊗ y + (−1)^p x ⊗ dy 로 정한다. 이 항목의 정의와 같고, 이 항목은 음수 차수가 영가군인 사슬 복합체만 다루어 직합이 유한하다. Corollary 25.3 은 주 아이디얼 정역 위에서 모든 C_n 이 자유 가군일 때 C 와 D 가 각각 R 로 가는 호몰로지 동형을 가지면 텐서곱도 그렇다는 것이고, (7)은 가정을 사슬 호모토피로 바꾸어 주 아이디얼 정역이 아닌 환에서도 식으로 답을 준다. 26절은 x ⊗ y 를 (−1)^{|x||y|} y ⊗ x 로 보내는 사상을 쓴다. (3)의 자리 바꿈과 같은 부호이다."
  - ref: rubio-sergeraert-constructive-homological-algebra
    loc: "5.4절, Definition 59, Proposition 61, pp. 56–57"
    checked: original
    note: "Definition 59 의 부호는 이 항목의 것과 같다. Proposition 61 은 큰 사슬 복합체를 작은 사슬 복합체로 줄이는 두 자료의 텐서곱에서 사슬 호모토피를 주는 식이고, 두 사슬 복합체를 어느 순서로 줄이느냐에 따라 식이 둘이라고 적는다. (7)의 호모토피는 작은 쪽이 차수 0 의 R 하나일 때의 그 첫째 식과 같은 모양이다. 이 항목은 (2)의 일반 식에서 이것을 얻는다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "8.5 절, Definition 8.5.1, p.179"
    checked: original
    note: "경계 사상의 부호가 이 항목의 정의와 같다. 두 순환의 텐서곱이 정하는 호몰로지류의 사상도 같은 쪽에 있으며 (6)의 준동형과 같은 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이라 하자. 준동형, 동형사상, 항등함수 $i_M$은 [[module-homomorphism|가군 준동형]]의 것, 사슬 복합체와 $\partial^C_p$, $Z_p(C)$, $B_p(C)$, $H_p(C)$는 [[chain-complex|R-가군의 사슬 복합체와 그 호몰로지]]의 것, 사슬 사상, 사슬 동형사상, $i_C$, 유도 사상 $H_p(f)$는 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 것, 사슬 호모토피는 [[chain-homotopy|사슬 호모토피]]의 것이다. 직합과 성분은 [[direct-sum-of-modules|가군의 유한 직합]]의 것, 텐서곱은 [[tensor-product-of-modules|가군의 텐서곱]]의 것, 준동형의 텐서곱은 [[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 것이다.

**음이 아닌 사슬 복합체.** $p < 0$인 모든 $p$에서 $C_p$가 영가군인 사슬 복합체 $C$를 **음이 아닌 사슬 복합체**(nonnegative chain complex)라 한다. 아래에서 $C$, $C'$, $C''$, $E$, $E'$, $G$는 음이 아닌 $R$-가군의 사슬 복합체이다.

**텐서곱.** $n \ge 0$이면
$$
(C \otimes_R E)_n = \bigoplus_{p=0}^{n} C_p \otimes_R E_{n-p}
$$
로 두고, $n < 0$이면 $(C \otimes_R E)_n$을 영가군으로 둔다. 직합의 성분은 $p = 0, \dots, n$으로 번호를 매긴다. $x \in C_p$, $y \in E_q$이면 $p$번째 성분이 $x \otimes y$이고 나머지 성분이 $0$인 $(C \otimes_R E)_{p+q}$의 원소도 $x \otimes y$로 쓴다($p$나 $q$가 음수이면 $x \otimes y = 0$이다). $\partial_n : (C \otimes_R E)_n \to (C \otimes_R E)_{n-1}$은 $p + q = n$인 모든 $x \in C_p$, $y \in E_q$에서
$$
\begin{aligned}
&\partial_n(x \otimes y) \\
&\quad = \partial^C_p(x) \otimes y + (-1)^p\,x \otimes \partial^E_q(y)
\end{aligned}
$$
인 준동형이다. (1)에 의해 이것은 정확히 하나 있고 사슬 복합체를 이룬다. 이 사슬 복합체 $C \otimes_R E$를 $C$와 $E$의 **텐서곱**(tensor product)이라 한다.

다음이 성립한다.

1. (잘 정해진다) 위의 식을 만족하는 준동형 $\partial_n$이 정확히 하나 있고, $C \otimes_R E$는 음이 아닌 사슬 복합체이다.
2. (사슬 사상과 사슬 호모토피) $f, f_1 : C \to C'$과 $g, g_1 : E \to E'$이 사슬 사상이라 하자.
   - (i) $x \otimes y$를 $f_p(x) \otimes g_q(y)$로 보내는 사슬 사상 $f \otimes g : C \otimes_R E \to C' \otimes_R E'$이 정확히 하나 있다. $i_C \otimes i_E$는 항등 사슬 사상이고, $f' : C' \to C''$과 $g' : E' \to G$가 사슬 사상이면 $(f' \otimes g') \circ (f \otimes g) = (f' \circ f) \otimes (g' \circ g)$이다.
   - (ii) $h$가 $f$에서 $f_1$로의, $l$이 $g$에서 $g_1$로의 사슬 호모토피이면, $x \in C_p$, $y \in E_q$에서 $x \otimes y$를
     $$
     \begin{aligned}
     &h_p(x) \otimes (g_1)_q(y) \\
     &\quad + (-1)^p f_p(x) \otimes l_q(y)
     \end{aligned}
     $$
     로 보내는 준동형들은 $f \otimes g$에서 $f_1 \otimes g_1$로의 사슬 호모토피이다.
3. (자리 바꿈) $x \in C_p$, $y \in E_q$에서 $x \otimes y$를 $(-1)^{pq}\,y \otimes x$로 보내는 사슬 사상 $c_{C,E} : C \otimes_R E \to E \otimes_R C$가 정확히 하나 있다. 이것은 사슬 동형사상이고 $c_{E,C} \circ c_{C,E}$는 항등 사슬 사상이며, (2)의 $f$, $g$에서 $c_{C',E'} \circ (f \otimes g) = (g \otimes f) \circ c_{C,E}$이다.
4. (결합) $(x \otimes y) \otimes z$를 $x \otimes (y \otimes z)$로 보내는 사슬 사상 $(C \otimes_R E) \otimes_R G \to C \otimes_R (E \otimes_R G)$가 정확히 하나 있고, 이것은 사슬 동형사상이다.
5. (차수 $0$에 놓은 가군) $R$-가군 $N$에 대하여, $N$ 하나가 정하는 $m = n = 0$인 사슬 복합체([[chain-complex|R-가군의 사슬 복합체와 그 호몰로지]]의 (4))를 $N_{(0)}$으로 쓴다.
   - (i) $(C \otimes_R N_{(0)})_n$의 원소를 그 $n$번째 성분으로 보내는 사상들은 $C \otimes_R N_{(0)}$에서 [[universal-coefficients-for-torsion-free-complexes|꼬임 없는 사슬 복합체의 보편 계수 정리]]의 (1)의 $C \otimes_R N$(거기서 $D$ 대신 $R$를 쓴 것)으로의 사슬 동형사상이다.
   - (ii) $x \otimes r$와 $r \otimes x$를 $rx$로 보내는 사상들은 사슬 동형사상 $C \otimes_R R_{(0)} \to C$와 $R_{(0)} \otimes_R C \to C$이다.
6. (호몰로지류의 텐서곱) 모든 $z \in Z_p(C)$, $w \in Z_q(E)$에서 $z$와 $w$의 호몰로지류의 텐서곱을 $z \otimes w \in Z_{p+q}(C \otimes_R E)$의 호몰로지류로 보내는 준동형
   $$
   \begin{aligned}
   \kappa_{p,q} :\ &H_p(C) \otimes_R H_q(E) \\
   &\to H_{p+q}(C \otimes_R E)
   \end{aligned}
   $$
   이 정확히 하나 있다. $\alpha \in H_p(C)$, $\beta \in H_q(E)$라 하자. 첨자를 줄여 $\kappa$로 쓰면 다음이 성립한다.
   - (i) (2)의 $f$, $g$에서 $H_{p+q}(f \otimes g) \circ \kappa = \kappa \circ (H_p(f) \otimes H_q(g))$이다.
   - (ii) $H_{p+q}(c_{C,E})(\kappa(\alpha \otimes \beta)) = (-1)^{pq}\kappa(\beta \otimes \alpha)$이다.
   - (iii) $\gamma \in H_r(G)$이면 (4)의 사슬 동형사상이 유도하는 사상은 $\kappa(\kappa(\alpha \otimes \beta) \otimes \gamma)$를 $\kappa(\alpha \otimes \kappa(\beta \otimes \gamma))$로 보낸다.
7. (한 점으로 줄이는 사슬 호모토피) $\epsilon \circ \partial^C_1 = 0$인 준동형 $\epsilon : C_0 \to R$와 $\epsilon(a) = 1$인 $a \in C_0$, 그리고 준동형 $K_p : C_p \to C_{p+1}$($p \ge 0$)로서 $x \in C_0$에서
   $$
   \partial^C_1(K_0(x)) = x - \epsilon(x)a,
   $$
   $p \ge 1$이고 $x \in C_p$이면
   $$
   \partial^C_{p+1}(K_p(x)) + K_{p-1}(\partial^C_p(x)) = x
   $$
   인 것의 모임 $(\epsilon, a, K)$를 $C$의 **축소 자료**라 하자. $(\epsilon, a, K)$가 $C$의, $(\epsilon', a', L)$이 $E$의 축소 자료이면, $x \otimes y$를 $\epsilon(x)\epsilon'(y)$로 보내는 $\epsilon'' : C_0 \otimes_R E_0 \to R$와 $a \otimes a'$, 그리고 $x \in C_p$, $y \in E_q$에서
   $$
   \begin{aligned}
   &M(x \otimes y) = K_0(x) \otimes y \\
   &\quad + \epsilon(x)\,a \otimes L_q(y) \quad (p = 0), \\
   &M(x \otimes y) = K_p(x) \otimes y \\
   &\quad (p \ge 1)
   \end{aligned}
   $$
   인 $M$은 $C \otimes_R E$의 축소 자료이다. 또 사슬 복합체 $C$에 축소 자료 $(\epsilon, a, K)$가 있으면 다음이 성립한다.
   - (i) $v \in C_n$이 $n \ge 1$이고 $\partial^C_n(v) = 0$이거나, $n = 0$이고 $\epsilon(v) = 0$이면 $v = \partial^C_{n+1}(K_n(v))$이다.
   - (ii) $n \ge 1$이면 $H_n(C)$는 영가군이고, $v \in C_0$의 호몰로지류를 $\epsilon(v)$로 보내는 $H_0(C) \to R$는 동형사상이다.
8. (짧은 완전열) $0 \to C' \xrightarrow{f} C \xrightarrow{g} C'' \to 0$이 [[short-exact-sequence-of-chain-complexes|사슬 복합체의 짧은 완전열]]이고, 모든 $C''_p$가 [[flat-module|평탄]]하거나 모든 $E_q$가 평탄하다고 하자. 그러면
   $$
   \begin{aligned}
   0 &\to C' \otimes_R E \xrightarrow{f \otimes i_E} C \otimes_R E \\
   &\xrightarrow{g \otimes i_E} C'' \otimes_R E \to 0
   \end{aligned}
   $$
   은 사슬 복합체의 짧은 완전열이다. 두 짧은 완전열의 [[long-exact-homology-sequence|연결 준동형]]을 $\delta_p$와 $\delta^E_n$으로 쓰면, $\alpha \in H_p(C'')$, $\beta \in H_q(E)$에서
   $$
   \delta^E_{p+q}(\kappa(\alpha \otimes \beta)) = \kappa(\delta_p(\alpha) \otimes \beta)
   $$
   이다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of the module entry. Homomorphisms, isomorphisms and the identity functions $i_M$ are those of module homomorphisms; chain complexes and $\partial^C_p$, $Z_p(C)$, $B_p(C)$, $H_p(C)$ are those of chain complexes of $R$-modules; chain maps, chain isomorphisms, $i_C$ and induced maps $H_p(f)$ are those of chain maps and induced maps; chain homotopies are those of the corresponding entry. Direct sums and components are those of finite direct sums of modules, and tensor products of modules and of homomorphisms are those of the corresponding entries.

**Nonnegative chain complexes.** A chain complex $C$ in which $C_p$ is the zero module for every $p < 0$ is called a **nonnegative chain complex**. Below, $C$, $C'$, $C''$, $E$, $E'$, $G$ are nonnegative chain complexes of $R$-modules.

**Tensor product.** For $n \ge 0$ put
$$
(C \otimes_R E)_n = \bigoplus_{p=0}^{n} C_p \otimes_R E_{n-p},
$$
and let $(C \otimes_R E)_n$ be the zero module for $n < 0$. The components of the direct sum are numbered $p = 0, \dots, n$. For $x \in C_p$ and $y \in E_q$ we also write $x \otimes y$ for the element of $(C \otimes_R E)_{p+q}$ whose $p$-th component is $x \otimes y$ and whose other components are $0$ (if $p$ or $q$ is negative, $x \otimes y = 0$). The map $\partial_n : (C \otimes_R E)_n \to (C \otimes_R E)_{n-1}$ is the homomorphism with
$$
\begin{aligned}
&\partial_n(x \otimes y) \\
&\quad = \partial^C_p(x) \otimes y + (-1)^p\,x \otimes \partial^E_q(y)
\end{aligned}
$$
for all $x \in C_p$, $y \in E_q$ with $p + q = n$. By (1) there is exactly one such homomorphism, and these form a chain complex. This chain complex $C \otimes_R E$ is called the **tensor product** of $C$ and $E$.

The following hold.

1. (Well defined) There is exactly one homomorphism $\partial_n$ satisfying the formula above, and $C \otimes_R E$ is a nonnegative chain complex.
2. (Chain maps and chain homotopies) Let $f, f_1 : C \to C'$ and $g, g_1 : E \to E'$ be chain maps.
   - (i) There is exactly one chain map $f \otimes g : C \otimes_R E \to C' \otimes_R E'$ sending $x \otimes y$ to $f_p(x) \otimes g_q(y)$. The map $i_C \otimes i_E$ is the identity chain map, and if $f' : C' \to C''$ and $g' : E' \to G$ are chain maps, then $(f' \otimes g') \circ (f \otimes g) = (f' \circ f) \otimes (g' \circ g)$.
   - (ii) If $h$ is a chain homotopy from $f$ to $f_1$ and $l$ one from $g$ to $g_1$, the homomorphisms sending $x \otimes y$, for $x \in C_p$ and $y \in E_q$, to
     $$
     \begin{aligned}
     &h_p(x) \otimes (g_1)_q(y) \\
     &\quad + (-1)^p f_p(x) \otimes l_q(y)
     \end{aligned}
     $$
     form a chain homotopy from $f \otimes g$ to $f_1 \otimes g_1$.
3. (Interchange) There is exactly one chain map $c_{C,E} : C \otimes_R E \to E \otimes_R C$ sending $x \otimes y$ to $(-1)^{pq}\,y \otimes x$ for $x \in C_p$, $y \in E_q$. It is a chain isomorphism, $c_{E,C} \circ c_{C,E}$ is the identity chain map, and $c_{C',E'} \circ (f \otimes g) = (g \otimes f) \circ c_{C,E}$ for the $f$, $g$ of (2).
4. (Associativity) There is exactly one chain map $(C \otimes_R E) \otimes_R G \to C \otimes_R (E \otimes_R G)$ sending $(x \otimes y) \otimes z$ to $x \otimes (y \otimes z)$, and it is a chain isomorphism.
5. (A module placed in degree $0$) For an $R$-module $N$, write $N_{(0)}$ for the chain complex determined by the single module $N$ with $m = n = 0$ (item (4) of the entry on chain complexes of $R$-modules and their homology).
   - (i) The maps sending an element of $(C \otimes_R N_{(0)})_n$ to its $n$-th component form a chain isomorphism from $C \otimes_R N_{(0)}$ to the $C \otimes_R N$ of item (1) of universal coefficients for torsion-free chain complexes (with $R$ in place of $D$ there).
   - (ii) The maps sending $x \otimes r$ and $r \otimes x$ to $rx$ are chain isomorphisms $C \otimes_R R_{(0)} \to C$ and $R_{(0)} \otimes_R C \to C$.
6. (Tensor product of homology classes) There is exactly one homomorphism
   $$
   \begin{aligned}
   \kappa_{p,q} :\ &H_p(C) \otimes_R H_q(E) \\
   &\to H_{p+q}(C \otimes_R E)
   \end{aligned}
   $$
   sending, for all $z \in Z_p(C)$ and $w \in Z_q(E)$, the tensor product of the homology classes of $z$ and $w$ to the homology class of $z \otimes w \in Z_{p+q}(C \otimes_R E)$. Let $\alpha \in H_p(C)$ and $\beta \in H_q(E)$. Omitting the subscripts of $\kappa$, the following hold.
   - (i) For the $f$, $g$ of (2), $H_{p+q}(f \otimes g) \circ \kappa = \kappa \circ (H_p(f) \otimes H_q(g))$.
   - (ii) $H_{p+q}(c_{C,E})(\kappa(\alpha \otimes \beta)) = (-1)^{pq}\kappa(\beta \otimes \alpha)$.
   - (iii) If $\gamma \in H_r(G)$, the map induced by the chain isomorphism of (4) sends $\kappa(\kappa(\alpha \otimes \beta) \otimes \gamma)$ to $\kappa(\alpha \otimes \kappa(\beta \otimes \gamma))$.
7. (Chain homotopies contracting to a point) A homomorphism $\epsilon : C_0 \to R$ with $\epsilon \circ \partial^C_1 = 0$, an element $a \in C_0$ with $\epsilon(a) = 1$, and homomorphisms $K_p : C_p \to C_{p+1}$ ($p \ge 0$) such that
   $$
   \partial^C_1(K_0(x)) = x - \epsilon(x)a
   $$
   for $x \in C_0$ and
   $$
   \partial^C_{p+1}(K_p(x)) + K_{p-1}(\partial^C_p(x)) = x
   $$
   for $p \ge 1$ and $x \in C_p$, are together called **contraction data** $(\epsilon, a, K)$ for $C$. If $(\epsilon, a, K)$ are contraction data for $C$ and $(\epsilon', a', L)$ for $E$, then the map $\epsilon'' : C_0 \otimes_R E_0 \to R$ sending $x \otimes y$ to $\epsilon(x)\epsilon'(y)$, the element $a \otimes a'$, and the $M$ with
   $$
   \begin{aligned}
   &M(x \otimes y) = K_0(x) \otimes y \\
   &\quad + \epsilon(x)\,a \otimes L_q(y) \quad (p = 0), \\
   &M(x \otimes y) = K_p(x) \otimes y \\
   &\quad (p \ge 1)
   \end{aligned}
   $$
   for $x \in C_p$, $y \in E_q$ are contraction data for $C \otimes_R E$. Moreover, if a chain complex $C$ has contraction data $(\epsilon, a, K)$, the following hold.
   - (i) If $v \in C_n$ and either $n \ge 1$ and $\partial^C_n(v) = 0$, or $n = 0$ and $\epsilon(v) = 0$, then $v = \partial^C_{n+1}(K_n(v))$.
   - (ii) $H_n(C)$ is the zero module for $n \ge 1$, and the map $H_0(C) \to R$ sending the homology class of $v \in C_0$ to $\epsilon(v)$ is an isomorphism.
8. (Short exact sequences) Let $0 \to C' \xrightarrow{f} C \xrightarrow{g} C'' \to 0$ be a short exact sequence of chain complexes, and suppose that every $C''_p$ is flat or that every $E_q$ is flat. Then
   $$
   \begin{aligned}
   0 &\to C' \otimes_R E \xrightarrow{f \otimes i_E} C \otimes_R E \\
   &\xrightarrow{g \otimes i_E} C'' \otimes_R E \to 0
   \end{aligned}
   $$
   is a short exact sequence of chain complexes. Writing $\delta_p$ and $\delta^E_n$ for the connecting homomorphisms of the two short exact sequences, we have
   $$
   \delta^E_{p+q}(\kappa(\alpha \otimes \beta)) = \kappa(\delta_p(\alpha) \otimes \beta)
   $$
   for $\alpha \in H_p(C'')$ and $\beta \in H_q(E)$.
:::

## 직관

선분 두 개를 곱하면 정사각형이 됩니다. 정사각형의 둘레는 (첫째 선분의 끝점) × (둘째 선분)과 (첫째 선분) × (둘째 선분의 끝점)으로 이루어집니다. 사슬 복합체의 텐서곱은 이 곱의 미분법을 대수로 옮긴 것입니다. $p$차원 사슬과 $q$차원 사슬의 곱은 $p + q$차원이므로, 차수 $n$에는 $p + q = n$인 모든 짝이 들어갑니다.

부호 $(-1)^p$는 정사각형의 둘레를 한 방향으로 돌게 합니다. 경계를 두 번 취하면 $\partial x \otimes \partial y$가 두 번 나오는데, 한 번은 $x$를 먼저, 한 번은 $y$를 먼저 미분한 것입니다. $\partial x$의 차수가 $x$보다 하나 작아서 두 부호가 반대가 되고 서로 지워집니다. 기억하는 법은 "차수 $k$인 것이 차수 $p$인 것을 지나가면 $(-1)^{kp}$이 붙는다"는 것입니다. 경계 사상은 차수를 $1$만큼 바꾸는 것이어서 $x$를 지날 때 $(-1)^p$이 붙고, $x$와 $y$의 자리를 바꿀 때는 $(-1)^{pq}$이 붙습니다.

(6)은 순환과 순환의 곱이 순환이라는 말입니다. 이것이 텐서곱의 호몰로지를 전부 주지는 않습니다.

(7)의 축소 자료는 사슬 복합체를 점 $a$ 하나로 줄이는 식입니다. $C$를 먼저 $a$로 줄이고, 그다음 남은 $a \otimes E$에서 $E$를 $a'$으로 줄이면 텐서곱이 $a \otimes a'$으로 줄어듭니다. $M$의 두 항이 이 두 단계입니다. 이 식이 있으면 "순환은 경계이다"를 존재로만 아는 것이 아니라, $v$가 주어졌을 때 경계가 $v$인 사슬 $M(v)$를 곧바로 적을 수 있습니다.

## 증명

:::idea
준동형은 모두 순수 텐서 $x \otimes y$에서의 값으로 정해지므로 등식도 순수 텐서에서 확인한다. 부호는 $\partial$가 차수를 하나 낮추고 사슬 호모토피가 하나 올린다는 것만 따라가면 된다. (7)은 (2)의 (ii)의 특별한 경우이다.
:::

:::hint
(2)의 (ii)에서는 $f_1 \otimes g_1 - f \otimes g = (f_1 - f) \otimes g_1 + f \otimes (g_1 - g)$로 나눈다.
:::

:::hint
(7)에서는 $C_0$에서 $x$를 $\epsilon(x)a$로 보내고 다른 차수에서 $0$인 사슬 사상 $C \to C$를 생각한다. $K$는 이 사슬 사상에서 $i_C$로의 사슬 호모토피이다.
:::

:::proof
**준동형을 정하는 법.** $n \ge 0$이고 $P$가 $R$-가군이라 하자. $0 \le p \le n$마다 준동형 $\varphi_p : C_p \otimes_R E_{n-p} \to P$가 주어지면 가군의 유한 직합의 (5)의 (i)에 의해, $p$번째 성분을 $\varphi_p$로 보내어 더하는 준동형 $(C \otimes_R E)_n \to P$가 정확히 하나 있다. 또 가군의 텐서곱의 (4)에 의해 $C_p \otimes_R E_{n-p}$에서 나가는 두 준동형이 모든 순수 텐서에서 같으면 둘은 같다. 그러므로 $(C \otimes_R E)_n$에서 나가는 준동형은 $p + q = n$인 모든 $x \otimes y$($x \in C_p$, $y \in E_q$)에서의 값으로 정해진다. 아래의 유일성은 모두 이것이고, 등식은 모두 $x \otimes y$에서 확인한다. $x \in C_p$, $y \in E_q$로 쓰고 $\partial$의 첨자를 줄인다.

**(1)** $\partial_n$은 $p$번째 성분에서 $\partial^C_p \otimes i$를 $p - 1$번째 성분으로, $(-1)^p\,i \otimes \partial^E_q$를 $p$번째 성분으로 보내는 준동형이다. $p = 0$이면 $\partial^C_0 = 0$, $q = 0$이면 $\partial^E_0 = 0$이므로 없는 성분은 나오지 않는다. 또
$$
\begin{aligned}
&\partial\bigl(\partial x \otimes y + (-1)^p x \otimes \partial y\bigr) \\
&\quad = \partial\partial x \otimes y + (-1)^{p-1}\partial x \otimes \partial y \\
&\qquad + (-1)^p\partial x \otimes \partial y + x \otimes \partial\partial y
\end{aligned}
$$
이고, 첫째 항과 넷째 항은 $0$이며 가운데 두 항은 지워진다.

**(2)** (i) $f_p \otimes g_q$들을 성분마다 쓴 준동형이 $f \otimes g$이다. $f$와 $g$가 사슬 사상이므로 $\partial(f(x) \otimes g(y)) = f(\partial x) \otimes g(y) + (-1)^p f(x) \otimes g(\partial y)$이고, 이것은 $(f \otimes g)(\partial(x \otimes y))$이다. 항등과 합성은 순수 텐서에서 바로 확인된다.

(ii) 주어진 준동형을 $s$라 하고 $x \otimes y$에서 $\partial s + s\partial$를 계산한다. $h(x)$의 차수는 $p + 1$이고 $\partial x$의 차수는 $p - 1$이다. $h$가 든 항은
$$
\begin{aligned}
&\partial h(x) \otimes g_1(y) + (-1)^{p+1}h(x) \otimes \partial g_1(y) \\
&\ + h(\partial x) \otimes g_1(y) + (-1)^p h(x) \otimes g_1(\partial y) \\
&= (f_1 - f)(x) \otimes g_1(y)
\end{aligned}
$$
이고, $l$이 든 항은
$$
\begin{aligned}
&(-1)^p\partial f(x) \otimes l(y) + f(x) \otimes \partial l(y) \\
&\ + (-1)^{p-1}f(\partial x) \otimes l(y) + f(x) \otimes l(\partial y) \\
&= f(x) \otimes (g_1 - g)(y)
\end{aligned}
$$
이다. 둘의 합은 $f_1(x) \otimes g_1(y) - f(x) \otimes g(y)$이다.

**(3)** $(-1)^{pq}c_{C_p,E_q}$([[symmetry-and-associativity-of-tensor-product|텐서곱의 교환과 결합]]의 (1))를 성분마다 쓴 준동형이 $c_{C,E}$이다.
$$
\begin{aligned}
&c_{C,E}(\partial(x \otimes y)) \\
&\quad = (-1)^{(p-1)q}y \otimes \partial x \\
&\qquad + (-1)^{p + p(q-1)}\partial y \otimes x, \\
&\partial\bigl((-1)^{pq}y \otimes x\bigr) \\
&\quad = (-1)^{pq}\partial y \otimes x \\
&\qquad + (-1)^{pq+q}y \otimes \partial x
\end{aligned}
$$
이고, $(p-1)q$와 $pq + q$, $p + p(q-1)$과 $pq$의 홀짝이 각각 같으므로 두 값은 같다. $(-1)^{pq}(-1)^{qp} = 1$이므로 $c_{E,C} \circ c_{C,E}$는 항등이고, $C$와 $E$를 바꾸어 쓰면 $c_{C,E}$의 모든 성분이 동형사상이다. $f$와 $g$는 차수를 바꾸지 않으므로 마지막 식은 순수 텐서에서 확인된다.

**(4)** $(C \otimes_R E) \otimes_R G$의 차수 $n$의 가군은 [[tensor-product-and-direct-sums|텐서곱과 직합]]의 (2)에 의해 $p + q + r = n$인 $(C_p \otimes_R E_q) \otimes_R G_r$들의 유한 직합과 동형이고, 이 동형에서 $(x \otimes y) \otimes z$는 그 성분의 순수 텐서에 대응한다. $C \otimes_R (E \otimes_R G)$도 같다. 따라서 텐서곱의 교환과 결합의 (3)의 동형사상을 성분마다 쓴 준동형이 진술의 사상이고 동형사상이며, $(x \otimes y) \otimes z$에서의 값으로 정해진다. $z \in G_r$라 하면 양쪽의 경계는
$$
\begin{aligned}
&\partial x \otimes y \otimes z + (-1)^p x \otimes \partial y \otimes z \\
&\quad + (-1)^{p+q}x \otimes y \otimes \partial z
\end{aligned}
$$
를 괄호만 다르게 묶은 것이다. 오른쪽에서 셋째 항의 부호는 $(-1)^p(-1)^q$이다. 따라서 사슬 사상이다.

**(5)** (i) $p \ne n$이면 $C_p \otimes_R (N_{(0)})_{n-p}$는 둘째 인자가 영가군이므로 영가군이다. 따라서 $n$번째 성분으로 보내는 사상은 동형사상이다. $y \in N$이면 $\partial y = 0$이므로 $\partial(x \otimes y) = \partial x \otimes y$이고, 이것은 $\partial^C_n \otimes i_N$의 값이다. (ii) 같은 까닭으로 성분이 하나만 남고, [[tensor-product-with-a-quotient-ring|R/I와의 텐서곱]]의 (1)에 의해 동형사상이다. $\partial(x \otimes r) = \partial x \otimes r$이고 $r$의 차수가 $0$이므로 $\partial(r \otimes x) = r \otimes \partial x$이며, 둘은 각각 $r\,\partial x = \partial(rx)$로 간다.

**(6)** $\partial z = 0$, $\partial w = 0$이면 $\partial(z \otimes w) = 0$이다. $c \in C_{p+1}$, $e \in E_{q+1}$이면
$$
\begin{aligned}
&(z + \partial c) \otimes (w + \partial e) - z \otimes w \\
&\quad = \partial\bigl(c \otimes (w + \partial e)\bigr) \\
&\qquad + \partial\bigl((-1)^p z \otimes e\bigr)
\end{aligned}
$$
이므로 $z \otimes w$의 호몰로지류는 $z$와 $w$의 호몰로지류로 정해진다. 이것은 두 호몰로지류에 대해 쌍선형이므로 가군의 텐서곱의 (4)에 의해 $\kappa_{p,q}$가 정확히 하나 있다. (i), (ii), (iii)은 대표 $z \otimes w$와 $(z \otimes w) \otimes v$에 각 사슬 사상의 식을 쓴 것이다.

**(7)** $e_0(x) = \epsilon(x)a$이고 $p \ne 0$이면 $e_p = 0$인 열을 $e$라 하자. $e_0 \circ \partial^C_1 = 0$이므로 $e$는 사슬 사상 $C \to C$이다. $p < 0$에서 $K_p = 0$으로 두면 축소 자료의 두 식은 $K$가 $e$에서 $i_C$로의 사슬 호모토피라는 것이다. $E$에서 같은 방법으로 만든 사슬 사상을 $e'$이라 하자. (2)의 (ii)를 $f = e$, $f_1 = i_C$, $h = K$, $g = e'$, $g_1 = i_E$, $l = L$에 쓰면, $x \otimes y$를 $K_p(x) \otimes y + (-1)^pe_p(x) \otimes L_q(y)$로 보내는 준동형들은 $e \otimes e'$에서 항등 사슬 사상으로의 사슬 호모토피이다. $p \ge 1$이면 $e_p = 0$이므로 이것은 $M$이다. $e \otimes e'$은 차수 $0$에서 $x \otimes y$를 $\epsilon''(x \otimes y)\,a \otimes a'$으로 보내고 다른 차수에서 $0$이다. 차수 $1$의 원소의 경계에서 $\epsilon''$의 값은, $p = 1$이면 $\epsilon(\partial x)\epsilon'(y) = 0$, $p = 0$이면 $\epsilon(x)\epsilon'(\partial y) = 0$이다. $\epsilon''(a \otimes a') = 1$이므로 $(\epsilon'', a \otimes a', M)$은 축소 자료이다.

(i) 축소 자료의 식에 $v$를 넣은 것이다. (ii) $n \ge 1$이면 (i)에 의해 모든 순환이 경계이다. $\epsilon$은 경계에서 $0$이므로 $H_0(C) \to R$가 정해지고, $\epsilon(ra) = r$이므로 전사이며, $\epsilon(v) = 0$이면 (i)에 의해 $v$가 경계이므로 단사이다.

**(8)** 각 $p$, $q$에서 $0 \to C'_p \to C_p \to C''_p \to 0$에 $E_q$를 텐서곱한 열은, $C''_p$가 평탄하면 [[flatness-in-exact-sequences|완전열과 평탄성]]의 (1)의 (i)에 의해, $E_q$가 평탄하면 평탄 가군의 (1)의 (iii)에 의해 짧은 완전열이다. 유한 직합의 단사, 전사, 핵, 상은 가군의 유한 직합의 (6)에 의해 성분마다 정해지므로 차수 $n$마다 짧은 완전열이다.

$\alpha$의 대표 $z \in Z_p(C'')$에 대하여 $g(d) = z$, $f(c) = \partial d$인 $d \in C_p$, $c \in C'_{p-1}$을 잡자. 그러면 $\delta_p(\alpha)$는 $c$의 호몰로지류이다. $w \in Z_q(E)$가 $\beta$의 대표이면 $(g \otimes i_E)(d \otimes w) = z \otimes w$이고
$$
\begin{aligned}
\partial(d \otimes w) &= \partial d \otimes w \\
&= (f \otimes i_E)(c \otimes w)
\end{aligned}
$$
이다. 곧 $(d \otimes w, c \otimes w)$는 $z \otimes w$의 연결 쌍이므로 호몰로지의 긴 완전열의 (1)의 (iii)에 의해 $\delta^E_{p+q}(\kappa(\alpha \otimes \beta))$는 $c \otimes w$의 호몰로지류, 곧 $\kappa(\delta_p(\alpha) \otimes \beta)$이다.
:::

## 예시와 반례

:::example[선분의 사슬 복합체 두 개의 텐서곱은 정사각형]
$I$를 $I_0 = \mathbb{Z}^2$, $I_1 = \mathbb{Z}$이고 나머지가 영가군인 $\mathbb{Z}$-가군의 사슬 복합체라 하고, $I_0$의 기저를 $v_0, v_1$, $I_1$의 기저를 $u$, $\partial u = v_1 - v_0$이라 합시다. $I \otimes_{\mathbb{Z}} I$는 차수 $0$, $1$, $2$에서 기저의 길이가 $4$, $4$, $1$입니다. 정사각형의 꼭짓점 넷, 변 넷, 안쪽 하나와 맞습니다. $u$의 차수가 $1$이므로
$$
\begin{aligned}
\partial(u \otimes u) &= v_1 \otimes u - v_0 \otimes u \\
&\quad - u \otimes v_1 + u \otimes v_0
\end{aligned}
$$
입니다. 아래 변 $u \otimes v_0$, 오른쪽 변 $v_1 \otimes u$는 그대로, 위의 변과 왼쪽 변은 거꾸로 지나가므로 둘레를 한 바퀴 도는 것입니다.

$\epsilon(v_0) = \epsilon(v_1) = 1$, $a = v_0$, $K_0(v_0) = 0$, $K_0(v_1) = u$이고 나머지 $K_p$가 $0$인 것은 $I$의 축소 자료입니다. $\partial K_0(v_1) = v_1 - v_0$이고 $K_0(\partial u) = u$이기 때문입니다. (7)의 $M$을 위의 둘레 $\partial(u \otimes u)$에 쓰면 $v_1 \otimes u$는 $u \otimes u + v_0 \otimes L_1(u) = u \otimes u$로, 나머지 세 항은 $0$으로 갑니다. (7)의 (i)이 말하는 대로, 둘레를 경계로 갖는 사슬 $u \otimes u$가 나옵니다.
:::

:::example[차수가 1인 두 호몰로지류의 자리를 바꾸면 부호가 바뀐다]
$S$를 $S_0 = S_1 = \mathbb{Z}$이고 경계 사상이 모두 $0$인 사슬 복합체라 하고 기저를 각각 $b$, $t$라 합시다. $H_1(S)$의 원소를 $t$의 호몰로지류 $[t]$로 쓰면, $S \otimes_{\mathbb{Z}} S$의 경계 사상도 모두 $0$이므로 $H_2(S \otimes_{\mathbb{Z}} S)$는 $\kappa([t] \otimes [t])$를 기저로 갖습니다. (6)의 (ii)에 의해 $c_{S,S}$가 유도하는 사상은 $\kappa([t] \otimes [t])$를 $-\kappa([t] \otimes [t])$로 보냅니다. $H_1(S \otimes_{\mathbb{Z}} S)$에서는 $\kappa([b] \otimes [t])$와 $\kappa([t] \otimes [b])$를 부호 없이 맞바꿉니다.
:::

:::counterexample[부호를 빼면 사슬 복합체가 아닐 수 있다]
첫째 예의 $I$에서 $(-1)^p$를 뺀 $d(x \otimes y) = \partial x \otimes y + x \otimes \partial y$를 써 봅시다. $d(d(u \otimes u)) = 2\,\partial u \otimes \partial u = 2(v_1 - v_0) \otimes (v_1 - v_0)$이고 이것은 $0$이 아닙니다. $2$가 $0$인 환, 예컨대 $\mathbb{Z}_2$ 위에서는 부호가 있으나 없으나 같습니다.
:::

:::counterexample[부호 없이 자리를 바꾸면 사슬 사상이 아닐 수 있다]
$I \otimes_{\mathbb{Z}} I$에서 $x \otimes y$를 $y \otimes x$로 보내는 준동형들을 $c'$이라 합시다. $c'(u \otimes u) = u \otimes u$인데
$$
\begin{aligned}
c'(\partial(u \otimes u)) &= u \otimes v_1 - u \otimes v_0 \\
&\quad - v_1 \otimes u + v_0 \otimes u \\
&= -\partial(u \otimes u)
\end{aligned}
$$
이고 $\partial(u \otimes u) \ne 0$입니다. 정사각형을 대각선에 대해 뒤집으면 둘레를 도는 방향이 바뀌는 것과 같습니다.
:::

## 확인 질문

:::check[$C$와 $E$의 경계 사상이 모두 영 준동형이면 $\kappa_{p,q}$들은 $H_n(C \otimes_R E)$를 다 주는가?]
그렇습니다. $C \otimes_R E$의 경계 사상도 모두 $0$이므로 $H_n(C \otimes_R E)$는 $(C \otimes_R E)_n$과 동형이고, 그것은 $C_p \otimes_R E_{n-p}$들의 직합입니다. $H_p(C) \cong C_p$, $H_q(E) \cong E_q$이므로 $\kappa_{p,n-p}$들을 더한 준동형은 동형사상입니다.
:::

:::check[(8)에서 $E$를 왼쪽에 두어 $E \otimes_R C'$, $E \otimes_R C$, $E \otimes_R C''$의 짧은 완전열을 만들면 $\beta \in H_q(E)$, $\alpha \in H_p(C'')$에서 연결 준동형의 값은?]
$(-1)^q\,\kappa(\beta \otimes \delta_p(\alpha))$입니다. $w$와 $d$를 증명에서처럼 잡으면 $\partial(w \otimes d) = (-1)^q w \otimes \partial d$이기 때문입니다. 경계 사상이 차수 $q$인 $w$를 지나갈 때 붙는 부호입니다.
:::
