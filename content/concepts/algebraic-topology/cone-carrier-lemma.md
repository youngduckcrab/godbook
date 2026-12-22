---
title: 뿔 운반 보조정리
title_en: Cone Carrier Lemma
aliases: [뿔 운반자, 비순환 운반자 정리, 부분 복합체 안에 있는 사슬, cone carrier, acyclic carrier theorem, chain carried by a subcomplex]
kind: lemma
proof: full
field: algebraic-topology
msc: ["55U15", "55N10"]
level: undergrad
summary: 단체 복합체 K 의 단체 s 마다 L 의 부분 복합체 Φ(s) 와 Φ(s) 가 뿔 조건을 만족하는 꼭짓점 a(s) 가 주어지고 Φ 가 포함 관계를 지킨다고 하자. 두 사슬 사상 f, g 가 K 의 단체 s 를 모두 Φ(s) 안의 사슬로 보내고 첨가 사상을 합성한 것이 같으면, 뿔 연산자의 식으로 하나로 정해지는 사슬 호모토피가 f 와 g 사이에 있고 그 값도 Φ(s) 안에 있다. 단체 사상이 유도하지 않은 사슬 사상에도 쓸 수 있고, 인접한 단체 사상의 사슬 호모토피는 이 보조정리의 한 경우이다.
requires: [function, set-operations, mathematical-induction, sum-over-a-finite-set-in-an-abelian-group, module, submodule, module-homomorphism, free-module-on-a-finite-set, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-complex-examples, ordered-simplex-symbol, simplicial-map, chain-group, boundary-map, boundary-of-boundary-is-zero, cycles-and-boundaries, simplicial-homology, augmentation-and-reduced-homology, cone-is-acyclic, chain-complex, chain-map-and-induced-map, chain-homotopy, chain-map-of-a-simplicial-map, contiguous-simplicial-maps]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "11.3.2 Acyclic Carriers 소절, Definition 11.3.2, Theorem 11.3.1, p. 250 (postol.txt:12424–12458); 4.1.2 Homology Groups 소절, 상대 사슬을 정의한 Definition 4.1.16 뒤 문단, p. 59 (postol.txt:2957–2959)"
    checked: original
    note: "Theorem 11.3.1 은 군이 작용하는 사슬 복합체에서 진술한 비순환 운반자 정리이다. 기저의 원소 σ 마다 비순환인 부분 복합체 𝒞(σ) 가 주어지고 경계에 나타나는 원소로 가면 𝒞 가 작아질 때, 𝒞 가 운반하는 사슬 사상은 𝒞 가 운반하는 사슬 호모토피를 빼면 하나뿐이라는 결론이 이 항목의 (3)에 해당한다. 출처의 정리는 부분 복합체에서 정해진 사슬 사상을 전체로 넓히는 것도 말하는데, 이 항목은 그것을 진술하지 않는다. 다른 점은 넷이다. 첫째, 군의 작용을 두지 않는다. 둘째, 출처는 비순환이라는 가정에서 경계가 주어진 사슬 x 를 얻고 'Choose any such x' 라고 적어 하나를 고르는데, 이 항목은 뿔 조건을 가정하고 뿔 연산자의 식으로 정하므로 고르는 곳이 없다. 셋째, 출처는 유일성을 K × I 에 넓히기를 써서 얻고, 이 항목은 사슬 호모토피를 직접 만든다. 넷째, 출처의 이 정리는 첨가 사상에 관한 조건을 적지 않지만 그 조건이 없으면 결론이 성립하지 않는 경우가 있다('점 복합체의 항등 사슬 사상과 영 사슬 사상'). 부분 복합체 안에 있는 사슬의 정의는 출처의 p. 59 의 문장 'We say that a chain is carried by a subcomplex if it is zero for every simplex not in the subcomplex.' 와 같고, 경계가 다시 그 부분 복합체 안에 있다는 (1)의 (iii)도 거기에 적혀 있다."
  - ref: mishra-simplicial-homology
    loc: "Computation of Homology Group of Simplicial Complex 절, Definition 'Chain carried by Subcomplex', 5HomologyGroups.tex:1767–1769; 그 뒤의 Example, 5HomologyGroups.tex:1771–1786"
    checked: original
    note: "출처는 L 에 들지 않는 모든 p-단체에서 값이 0 인 사슬을 부분 복합체 L 이 운반하는(carried by) 사슬이라 부른다. 이 항목에서 부분 복합체 안에 있다고 하는 것과 같은 말이다. 뒤의 Example 은 삼각형의 둘레에서 두 변이 이루는 부분 복합체가 1-사슬 2[a₀, a₁] + 3[a₁, a₂] 를 운반한다고 적는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
단체 복합체, $V(K)$, $K^{(p)}$, 복합체의 차원은 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, $R$-준동형과 영 준동형은 [[module-homomorphism|가군 준동형과 동형사상]]의 것이다. $e_x$와 영으로 넓히기 $j_{Y,X}$는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 것이고, 사슬군 $C_p(K; R)$는 [[chain-group|사슬군]]의 것, 방향 기호 $[w_0, \dots, w_p]$와 크기순 꼭짓점 열은 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 것, 경계 사상 $\partial^K_p$는 [[boundary-map|경계 사상]]의 것이다. 첨가 사상 $\varepsilon^K$와 축약 호몰로지 $\tilde{H}_p(K; R)$는 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 것이고, 뿔 조건과 뿔 연산자 $\kappa^w_p$는 [[cone-is-acyclic|뿔 연산자와 뿔의 비순환성]]의 것이다. 사슬 사상과 유도 사상 $H_p(f)$는 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 것, 사슬 호모토피는 [[chain-homotopy|사슬 호모토피]]의 것, 단체 복합체의 사슬 복합체 $C(K; R)$와 단체 사상이 유도하는 사슬 사상 $f_\#$는 [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 것이다. $H_p(C(K; R))$는 $H_p(K; R)$와 같은 가군이므로 $H_p(K; R)$로 쓴다.

**부분 복합체 안에 있는 사슬.** $M$이 단체 복합체 $L$의 부분 복합체이고 $q$가 정수라 하자. $c \in C_q(L; R)$가 $L^{(q)} - M^{(q)}$의 모든 단체에서 값이 $0$이면 $c$가 **$M$ 안에 있다**고 한다. 사슬군의 (5)에 의해 이것은 $c = j_{M^{(q)}, L^{(q)}}(x)$인 $x \in C_q(M; R)$가 있다는 것과 같고, $j_{M^{(q)}, L^{(q)}}$가 단사이므로 그런 $x$는 하나뿐이다. 이 $x$를 **$M$의 사슬로 본** $c$라 한다.

**부분 복합체 안에서 만드는 뿔.** $M$이 $L$의 부분 복합체이고 꼭짓점 $a \in V(M)$에서 뿔 조건을 만족한다고 하자. $M$의 뿔 연산자를 $\kappa^a_q : C_q(M; R) \to C_{q+1}(M; R)$로 쓴다. $M$ 안에 있는 $c \in C_q(L; R)$에 대하여, $x$가 $M$의 사슬로 본 $c$일 때
$$
\begin{aligned}
\kappa^{M,a}_q(c) &= j_{M^{(q+1)}, L^{(q+1)}}\bigl(\kappa^a_q(x)\bigr) \\
&\in C_{q+1}(L; R)
\end{aligned}
$$
로 둔다. 곧 $c$를 $M$의 사슬로 보고 $a$의 뿔 연산자를 쓴 뒤 다시 $L$의 사슬로 본 것이다. $\kappa^{M,a}_q$는 $M$ 안에 있는 사슬에서만 정한다.

**뿔 운반자.** $K$, $L$이 단체 복합체라 하자. $K$의 단체 $s$마다 $L$의 부분 복합체 $\Phi(s)$를 대응시키는 [[function|함수]] $\Phi$와 $K$의 단체 $s$마다 꼭짓점 $a(s) \in V(\Phi(s))$를 대응시키는 함수 $a$의 순서쌍 $(\Phi, a)$가 $K$에서 $L$로의 **뿔 운반자**(cone carrier)인 것은 정확히 다음 두 조건이 성립할 때이다.

- (뿔) 모든 $s \in K$에서 $\Phi(s)$는 꼭짓점 $a(s)$에서 뿔 조건을 만족한다.
- (단조) $s, t \in K$이고 $t \subseteq s$이면 $\Phi(t) \subseteq \Phi(s)$이다.

사슬 사상 $f : C(K; R) \to C(L; R)$에 대하여, $p \ge 0$인 모든 정수 $p$와 모든 $s \in K^{(p)}$에서 $f_p(e_s)$가 $\Phi(s)$ 안에 있으면 $(\Phi, a)$가 $f$를 **운반한다**고 한다. $a(s)$들 사이에는 아무 조건도 두지 않는다. 뿔 운반자는 실현의 점의 운반 단체와 다른 것이다.

다음이 성립한다. 아래에서 $K$, $L$은 단체 복합체이다.

1. (안에 있는 사슬) $M$, $M'$이 $L$의 부분 복합체이고 $q$가 정수라 하자.
   - (i) $M$ 안에 있는 $q$-사슬 전체는 $C_q(L; R)$의 [[submodule|부분가군]]이다. 곧 $0$은 $M$ 안에 있고, $M$ 안에 있는 두 사슬의 합과 $M$ 안에 있는 사슬의 스칼라배는 $M$ 안에 있다. $\rho \in L^{(q)}$이면 $e_\rho$가 $M$ 안에 있는 것은 정확히 $\rho \in M$일 때이다.
   - (ii) $M \subseteq M'$이면 $M$ 안에 있는 사슬은 $M'$ 안에 있다. 모든 $q$-사슬은 $L$ 안에 있고, 빈 복합체 안에 있는 $q$-사슬은 $0$뿐이다.
   - (iii) $c \in C_q(L; R)$가 $M$ 안에 있으면 $\partial^L_q(c)$도 $M$ 안에 있다.
2. (안에서 만드는 뿔) $M$이 $L$의 부분 복합체이고 꼭짓점 $a$에서 뿔 조건을 만족하며, $q$가 정수이고 $c, c' \in C_q(L; R)$가 $M$ 안에 있다고 하자.
   - (i) $\kappa^{M,a}_q(c)$는 $M$ 안에 있고, 모든 $r \in R$에서 $\kappa^{M,a}_q(rc + c') = r\,\kappa^{M,a}_q(c) + \kappa^{M,a}_q(c')$이다. $q < 0$이면 $\kappa^{M,a}_q(c) = 0$이다. $\rho \in M^{(q)}$이고 $u$가 $\rho$의 크기순 꼭짓점 열이면 $\kappa^{M,a}_q(e_\rho)$는 $a \notin \rho$일 때 $[a, u_0, \dots, u_q]_L$이고 $a \in \rho$일 때 $0$이다.
   - (ii) $q \ge 1$이면
     $$
     \begin{aligned}
     &\partial^L_{q+1}\bigl(\kappa^{M,a}_q(c)\bigr) \\
     &\quad + \kappa^{M,a}_{q-1}\bigl(\partial^L_q(c)\bigr) = c
     \end{aligned}
     $$
     이다. 특히 $\partial^L_q(c) = 0$이면 $\partial^L_{q+1}(\kappa^{M,a}_q(c)) = c$이다.
   - (iii) $q = 0$이면 $\partial^L_1(\kappa^{M,a}_0(c)) = c - \varepsilon^L(c)\,e_{\{a\}}$이다. 특히 $\varepsilon^L(c) = 0$이면 $\partial^L_1(\kappa^{M,a}_0(c)) = c$이다.
   - (iv) $M \subseteq M'$이고 $L$의 부분 복합체 $M'$도 같은 꼭짓점 $a$에서 뿔 조건을 만족하면 $\kappa^{M',a}_q(c) = \kappa^{M,a}_q(c)$이다.
3. (**뿔 운반 보조정리**) $(\Phi, a)$가 $K$에서 $L$로의 뿔 운반자이고, 사슬 사상 $f, g : C(K; R) \to C(L; R)$를 둘 다 운반하며, $\varepsilon^L \circ f_0 = \varepsilon^L \circ g_0$이라 하자. 그러면 다음 조건을 모두 만족하는 $R$-준동형 $h_p : C_p(K; R) \to C_{p+1}(L; R)$들의 열 $h = (h_p)_{p \in \mathbb{Z}}$가 정확히 하나 있다.
   - (a) $p < 0$이면 $h_p$는 영 준동형이다.
   - (b) $p \ge 0$이고 $s \in K^{(p)}$이면
     $$
     \begin{aligned}
     y_s &= g_p(e_s) - f_p(e_s) \\
     &\qquad - h_{p-1}\bigl(\partial^K_p(e_s)\bigr)
     \end{aligned}
     $$
     는 $\Phi(s)$ 안에 있고
     $$
     h_p(e_s) = \kappa^{\Phi(s), a(s)}_p(y_s)
     $$
     이다. $p = 0$이면 $y_s = g_0(e_s) - f_0(e_s)$이다.

   이 $h$에 대하여 다음이 성립한다.
   - (i) $h$는 $f$에서 $g$로의 사슬 호모토피이다.
   - (ii) $p \ge 0$이고 $s \in K^{(p)}$이면 $h_p(e_s)$는 $\Phi(s)$ 안에 있다.
4. (유도 사상) (3)의 가정 아래 모든 정수 $p$에서 $H_p(f) = H_p(g)$이다. 또 $K \ne \emptyset$이고 $\varepsilon^L \circ f_0 = \varepsilon^K$이면, $L \ne \emptyset$이고 $\varepsilon^L \circ g_0 = \varepsilon^K$이며, 모든 정수 $p$에서 $H_p(f)$와 $H_p(g)$는 $\tilde{H}_p(K; R)$의 원소를 $\tilde{H}_p(L; R)$의 같은 원소로 보낸다.
5. (첨가 사상의 조건) 사슬 사상 $f, g : C(K; R) \to C(L; R)$가 사슬 호모토픽이면 $\varepsilon^L \circ f_0 = \varepsilon^L \circ g_0$이다. 따라서 같은 뿔 운반자가 운반하는 두 사슬 사상이 사슬 호모토픽인 것은 정확히 $\varepsilon^L \circ f_0 = \varepsilon^L \circ g_0$일 때이다.
6. (두 경우)
   - (i) (뿔 조건을 만족하는 공역) $L$이 꼭짓점 $w$에서 뿔 조건을 만족하면, 모든 $s \in K$에서 $\Phi(s) = L$, $a(s) = w$로 둔 것은 $K$에서 $L$로의 뿔 운반자이고 모든 사슬 사상 $C(K; R) \to C(L; R)$를 운반한다. 따라서 $\varepsilon^L \circ f_0 = \varepsilon^L \circ g_0$인 두 사슬 사상 $f, g : C(K; R) \to C(L; R)$는 언제나 사슬 호모토픽이다.
   - (ii) (인접한 단체 사상) $f, g : K \to L$이 [[contiguous-simplicial-maps|인접한 단체 사상]]이고 $\tau_\sigma = f(\sigma) \cup g(\sigma)$이면, $\Phi(\sigma)$를 $\tau_\sigma$ 위의 [[simplicial-complex-examples|꽉 찬 단체]]로, $a(\sigma)$를 $\tau_\sigma$의 가장 작은 원소로 둔 것은 $K$에서 $L$로의 뿔 운반자이고 $f_\#$와 $g_\#$를 운반하며, $\varepsilon^L \circ (f_\#)_0 = \varepsilon^K = \varepsilon^L \circ (g_\#)_0$이다.
:::

:::english
Let $L$ be a simplicial complex and $M$ a subcomplex. A chain $c \in C_q(L; R)$ *lies in* $M$ if it vanishes on every $q$-simplex of $L$ not in $M$. If $M$ satisfies the cone condition at $a$, then $\kappa^{M,a}_q(c)$ denotes the chain obtained by regarding $c$ as a chain of $M$, applying the cone operator of $a$ in $M$, and regarding the result as a chain of $L$. A *cone carrier* from $K$ to $L$ is a pair $(\Phi, a)$ of functions on the simplices of $K$ such that $\Phi(s)$ is a subcomplex of $L$ satisfying the cone condition at the vertex $a(s)$, and $\Phi(t) \subseteq \Phi(s)$ whenever $t \subseteq s$. It *carries* a chain map $f$ if $f_p(e_s)$ lies in $\Phi(s)$ for every $p$-simplex $s$.

Suppose that $(\Phi, a)$ carries chain maps $f, g : C(K; R) \to C(L; R)$ and that $\varepsilon^L \circ f_0 = \varepsilon^L \circ g_0$. Then there is exactly one sequence of homomorphisms $h_p : C_p(K; R) \to C_{p+1}(L; R)$ with $h_p = 0$ for $p < 0$ such that, for every $p \ge 0$ and every $p$-simplex $s$, the chain $y_s = g_p(e_s) - f_p(e_s) - h_{p-1}(\partial_p e_s)$ lies in $\Phi(s)$ and $h_p(e_s) = \kappa^{\Phi(s), a(s)}_p(y_s)$. This $h$ is a chain homotopy from $f$ to $g$, and $h_p(e_s)$ lies in $\Phi(s)$. Hence $H_p(f) = H_p(g)$ for all $p$, and, if $K$ is nonempty and $\varepsilon^L \circ f_0 = \varepsilon^K$, the two maps agree on reduced homology. Conversely, chain homotopic chain maps satisfy $\varepsilon^L \circ f_0 = \varepsilon^L \circ g_0$. If $L$ itself satisfies the cone condition, any two chain maps into $C(L; R)$ with $\varepsilon^L \circ f_0 = \varepsilon^L \circ g_0$ are chain homotopic, and contiguous simplicial maps are another special case.
:::

## 직관

두 사슬 사상 $f$, $g$가 단체 $s$를 서로 다른 사슬로 보내더라도, 두 사슬이 모두 구멍 없는 작은 부분 복합체 $\Phi(s)$ 안에 있다면 그 안에서 $f(e_s)$를 $g(e_s)$로 옮길 수 있을 것입니다. 이 보조정리는 단체마다의 옮기기를 서로 맞물리게 할 수 있다는 것을 말합니다. $f$와 $g$가 단체 사상에서 오지 않아도 됩니다. 변 하나를 여러 변의 합으로 보내는 사슬 사상도 다룰 수 있습니다.

옮기기는 차원이 낮은 단체부터 정합니다. $s$의 꼭짓점을 하나씩 뺀 단체들에서 옮기기가 이미 정해져 있으면, $g(e_s) - f(e_s)$에서 그 옮기기를 뺀 사슬 $y_s$는 경계가 $0$입니다. (단조) 조건 덕분에 $y_s$는 여전히 $\Phi(s)$ 안에 있고, (뿔) 조건 덕분에 $\Phi(s)$ 안에서 $y_s$를 경계로 갖는 사슬을 식으로 쓸 수 있습니다. 꼭짓점 $a(s)$를 $y_s$의 단체마다 하나씩 더하는 뿔 연산자가 그 식입니다. 경계가 $y_s$인 사슬 가운데 하나를 고르는 대신, 처음부터 주어진 $a(s)$로 만듭니다.

차원 $0$만 사정이 다릅니다. $0$-사슬은 모두 경계가 $0$이지만 모두가 경계인 것은 아닙니다. 구멍 없는 복합체에서 $0$-사슬이 경계가 되려면 계수의 합이 $0$이어야 합니다. 그래서 $g_0(e_s) - f_0(e_s)$의 계수의 합이 $0$이라는 것, 곧 $\varepsilon^L \circ f_0 = \varepsilon^L \circ g_0$을 따로 가정합니다. (5)가 말하듯 이 조건은 빼놓을 수 없습니다.

## 증명

:::idea
(1)은 부분 복합체의 사슬군이 영으로 넓히기의 상이라는 것이고, (2)는 $M$의 뿔 연산자의 항등식을 $L$로 옮긴 것이다. (3)은 차원에 대한 귀납이다. $h_{p-1}$까지 정해지면 $p$-단체 $s$마다 $y_s$가 $\Phi(s)$ 안에 있다는 것을 (단조) 조건으로, $p \ge 1$일 때 $\partial y_s = 0$을 앞 차원의 호모토피 등식으로, $p = 0$일 때 $\varepsilon^L(y_s) = 0$을 가정으로 보인다. 그러면 (2)에 의해 $h_p(e_s) = \kappa^{\Phi(s), a(s)}_p(y_s)$의 경계가 $y_s$이고, 이것이 다음 차원의 호모토피 등식이다. $h_p(e_s)$가 식으로 정해지므로 고르는 곳이 없고, 유일성도 같은 식에서 나온다.
:::

:::hint
$p \ge 1$일 때 $\partial^L_p(y_s)$를 계산하려면 $\partial^L_p(h_{p-1}(c))$, $c = \partial^K_p(e_s)$를 알아야 한다. 차원 $p - 1$에서 이미 얻은 등식을 $c$에 쓰고 $\partial^K_{p-1}(c) = 0$을 쓴다.
:::

:::hint
$p = 0$이면 경계가 $0$이라는 것만으로는 모자란다. (2)의 (iii)의 오른쪽에 남는 항은 무엇인가?
:::

:::proof
부분 복합체 $M \subseteq L$과 정수 $q$에 대하여 $j^M_q = j_{M^{(q)}, L^{(q)}} : C_q(M; R) \to C_q(L; R)$로 줄여 쓴다. $q < 0$이면 [[chain-group|사슬군]]의 (1)에 의해 두 사슬군은 영가군이고, 아래의 등식은 모두 $0 = 0$이다.

**(1)** (i) 사슬군의 (5)에 의해 $M$ 안에 있는 $q$-사슬 전체는 $R$-준동형 $j^M_q$의 상이다. $j^M_q(0) = 0$이고 $r\,j^M_q(x) + j^M_q(x') = j^M_q(rx + x')$이므로 이것은 부분가군이다. $e_\rho$는 $\rho$에서 $1$, 다른 $q$-단체에서 $0$이고, 가군의 정의에서 $R$의 $1$은 $0$이 아니다. 따라서 $e_\rho$가 $L^{(q)} - M^{(q)}$에서 $0$인 것은 정확히 $\rho \in M^{(q)}$일 때이고, [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (1)의 (ii)에 의해 $M^{(q)} = M \cap L^{(q)}$이므로 이것은 $\rho \in M$인 것과 같다.

(ii) $M \subseteq M'$이면 $L^{(q)} - M'^{(q)} \subseteq L^{(q)} - M^{(q)}$이므로 첫 문장이 나온다. $L^{(q)} - L^{(q)} = \emptyset$이고 $L^{(q)} - \emptyset^{(q)} = L^{(q)}$이므로 둘째 문장이 나온다.

(iii) [[boundary-map|경계 사상]]의 (6)의 둘째 문장이다.

**(2)** $x$, $x'$을 $M$의 사슬로 본 $c$, $c'$이라 하자. 곧 $j^M_q(x) = c$, $j^M_q(x') = c'$이다.

(i) $\kappa^{M,a}_q(c)$는 $j^M_{q+1}$의 상에 들므로 $M$ 안에 있다. $M$의 사슬로 본 $rc + c'$은 $rx + x'$이고 $\kappa^a_q$와 $j^M_{q+1}$은 $R$-준동형이므로 둘째 주장이 나온다. $q < 0$이면 $\kappa^a_q$는 정의에 의해 영 준동형이다. $\rho \in M^{(q)}$이면 사슬군의 (5)에 의해 $M$의 사슬로 본 $e_\rho$는 $C_q(M; R)$의 $e_\rho$이고, $\kappa^a_q$의 정의에 의해 $\kappa^a_q(e_\rho)$는 $a \notin \rho$이면 $[a, u_0, \dots, u_q]_M$, $a \in \rho$이면 $0$이다. 사슬군의 (5)에 의해 $j^M_{q+1}$은 $[a, u_0, \dots, u_q]_M$을 $[a, u_0, \dots, u_q]_L$로 보낸다.

(ii) 경계 사상의 (6)에 의해 $\partial^L_{q+1} \circ j^M_{q+1} = j^M_q \circ \partial^M_{q+1}$이고 $\partial^L_q(c) = j^M_{q-1}(\partial^M_q(x))$이다. 뒤의 등식에서 $\partial^L_q(c)$는 $M$ 안에 있고, 그것을 $M$의 사슬로 본 것은 $\partial^M_q(x)$이다. 따라서
$$
\begin{aligned}
&\partial^L_{q+1}\bigl(\kappa^{M,a}_q(c)\bigr) + \kappa^{M,a}_{q-1}\bigl(\partial^L_q(c)\bigr) \\
&\quad = j^M_q\bigl(\partial^M_{q+1}(\kappa^a_q(x)) \\
&\qquad\qquad + \kappa^a_{q-1}(\partial^M_q(x))\bigr)
\end{aligned}
$$
이고, [[cone-is-acyclic|뿔 연산자와 뿔의 비순환성]]의 (2)의 (i)을 $M$에 쓰면 오른쪽은 $j^M_q(x) = c$이다. $\partial^L_q(c) = 0$이면 (i)에 의해 $\kappa^{M,a}_{q-1}(0) = 0$이므로 마지막 문장이 나온다.

(iii) $R$-준동형 $\varepsilon^L \circ j^M_0$과 $\varepsilon^M$은 모든 $v \in V(M)$에서 $e_{\{v\}}$를 $1$로 보내므로 사슬군의 (4)에 의해 같다. 따라서 $\varepsilon^M(x) = \varepsilon^L(c)$이다. 뿔 연산자의 (2)의 (ii)를 $M$에 쓰고 경계 사상의 (6)을 쓰면
$$
\begin{aligned}
\partial^L_1\bigl(\kappa^{M,a}_0(c)\bigr) &= j^M_0\bigl(\partial^M_1(\kappa^a_0(x))\bigr) \\
&= j^M_0\bigl(x - \varepsilon^M(x)\,e_{\{a\}}\bigr) \\
&= c - \varepsilon^L(c)\,e_{\{a\}}
\end{aligned}
$$
이다.

(iv) (1)의 (ii)에 의해 $c$는 $M'$ 안에도 있다. $c$는 $L^{(q)} - M^{(q)}$에서 $0$이므로 사슬군의 (2)와 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (7)의 (iii)에 의해 $c = \sum_{\rho \in M^{(q)}} c(\rho)\,e_\rho$이고, 각 $e_\rho$는 $M$ 안에도 $M'$ 안에도 있다. (i)에 의해 $\kappa^{M,a}_q(c)$와 $\kappa^{M',a}_q(c)$는 각각 $\sum_{\rho \in M^{(q)}} c(\rho)\,\kappa^{M,a}_q(e_\rho)$와 $\sum_{\rho \in M^{(q)}} c(\rho)\,\kappa^{M',a}_q(e_\rho)$이고, $\kappa^{M,a}_q(e_\rho)$와 $\kappa^{M',a}_q(e_\rho)$는 (i)의 마지막 문장에서 같은 식으로 주어지므로 같다.

**(3)** $\partial = \partial^K$, $\partial' = \partial^L$, $C_p = C_p(K; R)$, $C'_p = C_p(L; R)$로 줄여 쓴다.

*하나뿐이다.* $h$와 $h'$이 둘 다 (a), (b)를 만족한다고 하자. $p < 0$이면 (a)에 의해 $h_p = h'_p$이다. $p \ge 0$이고 $h_{p-1} = h'_{p-1}$이면 모든 $s \in K^{(p)}$에서 두 열의 $y_s$가 같으므로 (b)에 의해 $h_p(e_s) = h'_p(e_s)$이고, 사슬군의 (4)에 의해 $h_p = h'_p$이다. $h_{-1} = h'_{-1}$에서 시작하는 [[mathematical-induction|수학적 귀납법]]에 의해 모든 $p$에서 $h_p = h'_p$이다.

*귀납으로 세울 명제.* $m \ge -1$인 정수 $m$마다 명제 $\Psi_m$을 다음으로 둔다. $-1 \le q \le m$인 정수 $q$마다 $R$-준동형 $h_q : C_q \to C'_{q+1}$을 주는 함수 $(h_q)_{-1 \le q \le m}$이 있어서, $h_{-1}$은 영 준동형이고, $0 \le q \le m$인 모든 $q$와 모든 $s \in K^{(q)}$에서

- (I) $y_s = g_q(e_s) - f_q(e_s) - h_{q-1}(\partial_q(e_s))$는 $\Phi(s)$ 안에 있고 $h_q(e_s) = \kappa^{\Phi(s), a(s)}_q(y_s)$이며,
- (II) $\partial'_{q+1}(h_q(e_s)) = y_s$이다.

(I)과 (2)의 (i)에 의해 이때 $h_q(e_s)$는 $\Phi(s)$ 안에 있다. $\Psi_{-1}$은 $h_{-1}$을 영 준동형으로 두면 성립한다. $q$에 대한 조건이 없기 때문이다.

*귀납 단계.* $m \ge -1$이고 $\Psi_m$이 성립한다고 하자. 그런 함수 $(h_q)_{-1 \le q \le m}$은 위의 유일성 논법에 의해 하나뿐이다. $p = m + 1 \ge 0$으로 두고 $s \in K^{(p)}$를 잡아
$$
\begin{aligned}
y_s &= g_p(e_s) - f_p(e_s) \\
&\qquad - h_{p-1}\bigl(\partial_p(e_s)\bigr) \in C'_p
\end{aligned}
$$
로 둔다. $p = 0$이면 마지막 항은 영 준동형 $h_{-1}$의 값이므로 $0$이다. 세 가지를 보인다.

- *$y_s$는 $\Phi(s)$ 안에 있다.* $(\Phi, a)$가 $f$와 $g$를 운반하므로 $f_p(e_s)$와 $g_p(e_s)$는 $\Phi(s)$ 안에 있다. $p = 0$이면 (1)의 (i)에 의해 끝이다. $p \ge 1$이면 경계 사상의 (2)의 (i)에 의해 $\partial_p(e_s)$는 $x \in s$에 걸친 $\pm e_{s - \{x\}}$의 합이고 $s - \{x\} \in K^{(p-1)}$이므로, $h_{p-1}(\partial_p(e_s))$는 $\pm h_{p-1}(e_{s - \{x\}})$의 합이다. $0 \le p - 1 \le m$이므로 $\Psi_m$에 의해 $h_{p-1}(e_{s - \{x\}})$는 $\Phi(s - \{x\})$ 안에 있고, $s - \{x\} \subseteq s$이므로 (단조)와 (1)의 (ii)에 의해 $\Phi(s)$ 안에 있다. (1)의 (i)에 의해 $y_s$는 $\Phi(s)$ 안에 있다.
- *$p \ge 1$이면 $\partial'_p(y_s) = 0$이다.* 먼저 $R$-준동형 $C_{p-1} \to C'_{p-1}$의 등식
  $$
  \begin{aligned}
  &\partial'_p \circ h_{p-1} \\
  &\quad = g_{p-1} - f_{p-1} - h_{p-2} \circ \partial_{p-1}
  \end{aligned}
  $$
  을 보인다. 양변은 $R$-준동형이고($p = 1$이면 $h_{p-2} = h_{-1}$은 영 준동형이다) $\Psi_m$의 (II)에 의해 모든 $e_t$($t \in K^{(p-1)}$)에서 값이 같으므로, 사슬군의 (4)에 의해 같다. 이 등식을 $c = \partial_p(e_s)$에 쓰면, [[boundary-of-boundary-is-zero|경계의 경계는 0]]에 의해 $\partial_{p-1}(c) = 0$이므로 $\partial'_p(h_{p-1}(c)) = g_{p-1}(c) - f_{p-1}(c)$이다. $f$와 $g$가 사슬 사상이므로 $\partial'_p(g_p(e_s)) = g_{p-1}(c)$이고 $\partial'_p(f_p(e_s)) = f_{p-1}(c)$이다. 따라서
  $$
  \begin{aligned}
  \partial'_p(y_s) &= g_{p-1}(c) - f_{p-1}(c) \\
  &\qquad - \partial'_p\bigl(h_{p-1}(c)\bigr) = 0
  \end{aligned}
  $$
  이다.
- *$p = 0$이면 $\varepsilon^L(y_s) = 0$이다.* $y_s = g_0(e_s) - f_0(e_s)$이고 가정에 의해 $\varepsilon^L(g_0(e_s)) = \varepsilon^L(f_0(e_s))$이기 때문이다.

이제 사슬군의 (4)로, 모든 $s \in K^{(p)}$에서 $h_p(e_s) = \kappa^{\Phi(s), a(s)}_p(y_s)$인 $R$-준동형 $h_p : C_p \to C'_{p+1}$을 정한다. $y_s$가 $\Phi(s)$ 안에 있고 $\Phi(s)$가 $a(s)$에서 뿔 조건을 만족하므로 오른쪽은 정해진다. $p \ge 1$이면 $\partial'_p(y_s) = 0$과 (2)의 (ii)에 의해, $p = 0$이면 $\varepsilon^L(y_s) = 0$과 (2)의 (iii)에 의해 $\partial'_{p+1}(h_p(e_s)) = y_s$이다. $(h_q)_{-1 \le q \le m}$에 $p$에서의 값 $h_p$를 더한 함수는 $q \le m$에서 (I), (II)를 그대로 만족하고 $q = p$에서도 만족하므로 $\Psi_{m+1}$이 성립한다. 시작점이 $-1$인 수학적 귀납법에 의해 $m \ge -1$인 모든 정수 $m$에서 $\Psi_m$이 성립한다.

*열 $h$.* $K = \emptyset$이면 $d = -1$로, $K \ne \emptyset$이면 $d$를 $K$의 차원으로 두고 $\Psi_d$의 함수 $(h_q)_{-1 \le q \le d}$를 잡는다. $p < -1$이거나 $p > d$인 정수 $p$에서는 $h_p : C_p \to C'_{p+1}$을 영 준동형으로 정한다. (a)는 정한 대로이다. $0 \le p \le d$이면 (b)는 (I)이고, $p > d$이고 $p \ge 0$이면 [[abstract-simplicial-complex|단체 복합체]]의 (4)와 빈 복합체의 정의에 의해 $K^{(p)} = \emptyset$이므로 (b)는 조건이 없다. 따라서 $h$는 (a), (b)를 만족하고, 위에서 보인 대로 그런 열은 하나뿐이다.

(i) 모든 정수 $p$에서 $g_p - f_p = \partial'_{p+1} \circ h_p + h_{p-1} \circ \partial_p$임을 보인다. 양변은 $R$-준동형 $C_p \to C'_p$이다. $p < 0$이거나 $p > d$이면 사슬군의 (1)에 의해 $C_p$가 영가군이므로 양변은 영 준동형이다. $0 \le p \le d$이면 (II)와 $y_s$의 정의에 의해 모든 $s \in K^{(p)}$에서 양변의 $e_s$에서의 값이 같으므로 사슬군의 (4)에 의해 같다. 이것이 $h$가 $f$에서 $g$로의 [[chain-homotopy|사슬 호모토피]]라는 것이다.

(ii) (b)와 (2)의 (i)에서 나온다.

**(4)** (3)과 사슬 호모토피의 (1)의 (i)에 의해 $H_p(f) = H_p(g)$이다. $K \ne \emptyset$이고 $\varepsilon^L \circ f_0 = \varepsilon^K$라 하자. $s \in K$이면 $a(s) \in V(\Phi(s)) \subseteq V(L)$이므로 $L \ne \emptyset$이고, (3)의 가정에 의해 $\varepsilon^L \circ g_0 = \varepsilon^L \circ f_0 = \varepsilon^K$이다. $p \ne 0$이면 $\tilde{H}_p = H_p$이므로 앞의 등식이 전부이다. $p = 0$이라 하고 $x \in \tilde{H}_0(K; R)$라 하자. [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 (1)의 (ii)에 의해 $x = c + B_0(K; R)$이고 $\varepsilon^K(c) = 0$인 $c \in C_0(K; R)$가 있다. $\partial_0$은 영 준동형이므로 $c$는 [[cycles-and-boundaries|0-순환]]이고, $H_0(f)(x) = f_0(c) + B_0(L; R)$이다. $\varepsilon^L(f_0(c)) = \varepsilon^K(c) = 0$이므로 같은 (1)의 (ii)에 의해 $H_0(f)(x) \in \tilde{H}_0(L; R)$이다. $H_0(g)(x)$는 이것과 같은 원소이다.

**(5)** $h$가 $f$에서 $g$로의 사슬 호모토피이면 $\partial_0$이 영 준동형이므로 $g_0 - f_0 = \partial'_1 \circ h_0$이다. 첨가 사상과 축약 호몰로지의 (1)에 의해 $\varepsilon^L \circ \partial'_1$은 영 준동형이므로 $\varepsilon^L \circ g_0 = \varepsilon^L \circ f_0$이다. 둘째 문장은 이것과 (3)의 (i)이다.

**(6)** (i) $L$은 $L$의 부분 복합체이고 $w$에서 뿔 조건을 만족하며, $\Phi$는 상수이므로 (단조)가 성립한다. (1)의 (ii)에 의해 모든 사슬은 $L$ 안에 있으므로 $(\Phi, a)$는 모든 사슬 사상을 운반한다. 마지막 문장은 (3)의 (i)이다.

(ii) 인접한 단체 사상의 (1)의 (ii)에 의해 $\Phi(\sigma)$는 $L$의 부분 복합체이고, $\rho$가 $\sigma$의 공집합이 아닌 부분집합이면 $\tau_\rho \subseteq \tau_\sigma$이다. 단체 복합체의 예의 (1)에 의해 $\tau$ 위의 꽉 찬 단체는 $\tau$의 공집합이 아닌 부분집합 전체이므로 (단조)가 성립한다. $a(\sigma) \in \tau_\sigma = V(\Phi(\sigma))$이므로 뿔 연산자의 (5)에 의해 (뿔)이 성립한다. $p \ge 0$이고 $\sigma \in K^{(p)}$이면 단체 사상이 유도하는 사슬 사상의 (3)에 의해 $(f_\#)_p(e_\sigma)$는 $\pm e_{f(\sigma)}$이거나 $0$이다. $f(\sigma) \subseteq \tau_\sigma$이므로 $f(\sigma) \in \Phi(\sigma)$이고, (1)의 (i)에 의해 $(f_\#)_p(e_\sigma)$는 $\Phi(\sigma)$ 안에 있다. $g$도 같다. 첨가 사상의 등식은 인접한 단체 사상의 (4)의 (i)이다.
:::

## 예시와 반례

:::example[변을 곧장 가는 사슬과 돌아가는 사슬]
$K$를 $\{0, 1\}$ 위의 꽉 찬 단체, $L$을 $\{0, 1, 2\}$ 위의 꽉 찬 단체라 합시다. 두 사슬 사상 $f, g : C(K; R) \to C(L; R)$를 $f_0(e_{\{v\}}) = g_0(e_{\{v\}}) = e_{\{v\}}$($v = 0, 1$)와
$$
\begin{aligned}
f_1(e_{\{0,1\}}) &= e_{\{0,1\}}, \\
g_1(e_{\{0,1\}}) &= [0, 2] + [2, 1] \\
&= e_{\{0,2\}} - e_{\{1,2\}}
\end{aligned}
$$
로 정하고 나머지 차원에서는 영 준동형으로 둡니다. $\partial_1([0, 2] + [2, 1]) = e_{\{1\}} - e_{\{0\}}$이므로 $g$도 사슬 사상입니다. $g_1(e_{\{0,1\}})$은 $\pm e_\rho$ 꼴도 $0$도 아니므로 $g$는 단체 사상이 유도하는 사슬 사상이 아닙니다.

$\Phi(\{0\}) = \{\{0\}\}$, $\Phi(\{1\}) = \{\{1\}\}$, $\Phi(\{0, 1\}) = L$, $a(\{0\}) = 0$, $a(\{1\}) = 1$, $a(\{0, 1\}) = 2$는 뿔 운반자이고 $f$와 $g$를 운반합니다. (3)의 $h$를 계산하면, 꼭짓점에서 $y_{\{v\}} = 0$이므로 $h_0 = 0$입니다. 변 $s = \{0, 1\}$에서
$$
\begin{aligned}
y_s &= g_1(e_s) - f_1(e_s) - h_0(\partial_1(e_s)) \\
&= e_{\{0,2\}} - e_{\{1,2\}} - e_{\{0,1\}}
\end{aligned}
$$
이고, 꼭짓점 $2$의 뿔 연산자는 $2$를 품는 두 변을 $0$으로, $e_{\{0,1\}}$을 $[2, 0, 1] = e_{\{0,1,2\}}$로 보내므로 $h_1(e_s) = -e_{\{0,1,2\}}$입니다. 실제로 $\partial_2(-e_{\{0,1,2\}}) = -e_{\{1,2\}} + e_{\{0,2\}} - e_{\{0,1\}} = y_s$입니다. 곧장 가는 사슬과 돌아가는 사슬의 차이를 삼각형 하나가 메웁니다.
:::

:::counterexample[점 복합체의 항등 사슬 사상과 영 사슬 사상]
첨가 사상의 조건을 빼면 (3)의 결론이 깨질 수 있습니다. $K = L = \{\{0\}\}$, $\Phi(\{0\}) = L$, $a(\{0\}) = 0$이라 하고, $f$를 영 사슬 사상, $g$를 항등 사슬 사상이라 합시다. $(\Phi, a)$는 뿔 운반자이고 $f$와 $g$를 운반하지만 $\varepsilon^L(f_0(e_{\{0\}})) = 0$이고 $\varepsilon^L(g_0(e_{\{0\}})) = 1$입니다. (5)에 의해 $f$와 $g$는 사슬 호모토픽이 아닙니다. $C_1(L; R)$가 영가군이어서 $h_0$은 영 준동형뿐이고, $g_0 - f_0$은 영 준동형이 아니라는 것으로도 알 수 있습니다.
:::

:::counterexample[뿔 조건을 만족하지 않는 삼각형의 둘레로 운반할 때]
(뿔) 조건을 빼면 결론이 깨질 수 있습니다. $P$를 $\{0, 1, 2\}$ 위의 단체의 둘레라 하고 $K = L = P$라 합시다. $f$를 항등 사슬 사상, $g$를 모든 꼭짓점을 $0$으로 보내는 상수 사상이 유도하는 사슬 사상으로 두고, 모든 $s \in P$에서 $\Phi(s) = P$로 둡니다. (단조)가 성립하고 모든 사슬이 $P$ 안에 있으며 $\varepsilon^P \circ f_0 = \varepsilon^P = \varepsilon^P \circ g_0$입니다. 하지만 $P$는 어느 꼭짓점에서도 뿔 조건을 만족하지 않습니다. 예를 들어 꼭짓점 $0$에서는 $\{1, 2\} \cup \{0\} \notin P$입니다. 1-순환 $z = e_{\{0,1\}} - e_{\{0,2\}} + e_{\{1,2\}}$에서 $f_1(z) = z$이고 $g_1(z) = 0$인데, $C_2(P; R)$가 영가군이므로 $B_1(P; R)$도 영가군입니다. $z \ne 0$이므로 $H_1(f) \ne H_1(g)$이고, 사슬 호모토피의 (1)의 (i)에 의해 $f$와 $g$는 사슬 호모토픽이 아닙니다.
:::

## 확인 질문

:::check[(단조) 조건을 빼면 (3)이 깨질 수 있는가?]
깨질 수 있습니다. 위 반례의 $P$와 $f$, $g$를 그대로 쓰되, 정수의 집합 $\tau \in P$ 위의 꽉 찬 단체를 $\langle \tau \rangle$로 써서
$$
\begin{aligned}
\Phi(\{0\}) &= \langle \{0\} \rangle, \\
\Phi(\{1\}) &= \Phi(\{0, 1\}) = \langle \{0, 1\} \rangle, \\
\Phi(\{2\}) &= \Phi(\{0, 2\}) = \langle \{0, 2\} \rangle, \\
\Phi(\{1, 2\}) &= \langle \{1, 2\} \rangle
\end{aligned}
$$
로 두고 $a(s)$를 $\Phi(s)$의 가장 작은 꼭짓점으로 둡니다. 꽉 찬 단체이므로 (뿔)이 성립합니다. $f_p(e_s) = e_s$는 $\Phi(s)$ 안에 있고, $g_0(e_{\{v\}}) = e_{\{0\}}$은 $\Phi(\{v\})$ 안에, $g_1(e_s) = 0$은 $\Phi(s)$ 안에 있습니다. 첨가 사상의 조건도 성립합니다. 그런데 $f$와 $g$는 사슬 호모토픽이 아닙니다.

깨진 것은 (단조)입니다. $\{2\} \subseteq \{1, 2\}$이지만 $\Phi(\{2\}) \not\subseteq \Phi(\{1, 2\})$입니다. (3)의 식을 따라가면 $h_0(e_{\{2\}}) = -e_{\{0,2\}}$가 $\Phi(\{1, 2\})$ 안에 있지 않아서, $s = \{1, 2\}$에서 $y_s$가 $\Phi(s)$ 안에 있지 않습니다.
:::

:::check[꼭짓점 $a(s)$를 다른 것으로 바꾸면 (3)의 $h$도 바뀌는가?]
바뀔 수 있습니다. $K = \{\{0\}\}$, $L$을 $\{0, 1, 2\}$ 위의 꽉 찬 단체, $\Phi(\{0\}) = L$이라 하고, $f_0(e_{\{0\}}) = e_{\{0\}}$, $g_0(e_{\{0\}}) = e_{\{1\}}$인 사슬 사상 $f$, $g$를 잡습니다. $y = e_{\{1\}} - e_{\{0\}}$입니다.

$a(\{0\}) = 0$이면 $h_0(e_{\{0\}}) = [0, 1] = e_{\{0,1\}}$이고, $a(\{0\}) = 2$이면 $h_0(e_{\{0\}}) = [2, 1] - [2, 0] = e_{\{0,2\}} - e_{\{1,2\}}$입니다. 하나는 $0$에서 $1$로 곧장 가고 다른 하나는 $2$를 거쳐 갑니다. 둘 다 경계가 $e_{\{1\}} - e_{\{0\}}$이므로 둘 다 $f$에서 $g$로의 사슬 호모토피입니다. (3)의 유일성은 뿔 운반자 $(\Phi, a)$를 정해 두었을 때 (a), (b)를 만족하는 열이 하나라는 뜻이고, 사슬 호모토피가 하나뿐이라는 뜻이 아닙니다.
:::
