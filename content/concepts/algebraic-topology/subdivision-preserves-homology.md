---
title: 무게중심 세분은 호몰로지를 바꾸지 않는다
title_en: Barycentric Subdivision Preserves Homology
aliases: [세분의 호몰로지 불변성, 알렉산더의 보조정리, 거듭한 세분 사슬 사상, invariance of homology under subdivision, Alexander's lemma]
kind: theorem
field: algebraic-topology
msc: ["55U10", "55N05"]
level: undergrad
summary: 세분 사슬 사상 뒤에 마지막 꼭짓점 사상이 유도하는 사슬 사상을 합성하면 항등 사상이고, 차례를 바꾼 합성은 항등 사상과 사슬 호모토픽이다. 그래서 두 사슬 사상은 단체 복합체 K 와 무게중심 세분 Sd K 의 호몰로지 사이에 서로 역인 동형사상을 유도한다. 세분을 N 번 거듭한 복합체에서도 같고, 축약 호몰로지에서도 같다.
requires: [subset, power-set, cartesian-product, function, function-composition, injective-surjective-bijective, inverse-function, adding-or-removing-an-element, mathematical-induction, recursion-theorem, maximum-of-finite-set, module, module-homomorphism, free-module-on-a-finite-set, abstract-simplicial-complex, subcomplex-and-skeleton, chain-group, homology-of-small-complexes, ordered-simplex-symbol, sign-of-a-permutation, boundary-map, simplicial-homology, chain-map-and-induced-map, chain-homotopy, simplicial-map, chain-map-of-a-simplicial-map, functoriality-of-simplicial-homology, augmentation-and-reduced-homology, contiguous-simplicial-maps, code-of-a-finite-set-of-integers, barycentric-subdivision, subdivision-of-subcomplexes, iterated-barycentric-subdivision, cone-carrier-lemma, subdivision-chain-map, last-vertex-map]
sources:
  - ref: ivanov-alexander-sperner
    loc: "2. A lemma of Alexander 절, Alexander's lemma, p. 11 (ivanov.txt:472–499); 6. Homology groups and their topological invariance 절, p. 26 (ivanov.txt:1181–1202); Appendix A.2, p. 52 (ivanov.txt:2490–2495), p. 53 (ivanov.txt:2534–2540)"
    checked: original
    note: "출처의 사슬은 원소가 2개인 체를 계수로 하는 사슬이다. Alexander's lemma 는 세분 S′ 과 pseudo-identical 인 단체 사상 φ 에 대하여 ϕ_*(⟦α⟧) = α 라는 것이고, 무게중심 세분과 마지막 꼭짓점 사상의 경우가 이 항목의 (1)에 해당한다. 출처의 증명은 차원에 대한 귀납이고, 이 항목은 아무 가환환 계수에서 세분 사슬 사상의 식에서 항 하나만 남는 것을 본다. 출처의 부록 A.2 는 단체 하나를 별꼴로 세분하는 일을 거듭해 무게중심 세분을 얻고, 별꼴 세분마다 두 사상이 호몰로지에서 서로 역임을 보인다. 이 항목은 뿔 운반 보조정리로 무게중심 세분을 한 번에 다룬다. 6절은 α 를 ⟦α⟧ 로 보내는 사슬의 사상이 호몰로지에 유도하는 준동형을 'homology subdivision map' 이라 부르고, 그것이 한 번과 거듭한 무게중심 세분에서 동형사상이라고 적는다. (3)과 (4)의 (iv)에서 H_p(λ^K) 와 H_p(λ^{K,N}) 이 동형사상이라는 것에 해당한다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.6 Topological Invariance 소절, Definition 4.1.26, Theorem 4.1.22, p. 65"
    checked: original
    note: "출처는 세분을 나타내는 사슬 사상 λ 를 'the chain map representing subdivision' 이라고만 적고 식을 주지 않는다(Definition 4.1.26). 연속함수 h 가 유도하는 준동형을 h_* = f_* λ_* 로 정의하고, 항등함수가 항등 준동형을 유도한다는 것을 증명 없이 적는다(Theorem 4.1.22). f 가 마지막 꼭짓점 사상일 때 이것이 (4)의 (iv)가 말하는 합성이다."
proof: full
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
단체 복합체, $V(K)$, $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, $\cong$은 [[module-homomorphism|가군 준동형과 동형사상]]의 것이다. $e_\sigma$와 영으로 넓히기 $j_{Y,X}$는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 것이고, 사슬군 $C_p(K; R)$는 [[chain-group|사슬군]]의 것, 호몰로지 $H_p(K; R)$는 [[simplicial-homology|단체 호몰로지]]의 것이다. 첨가 사상 $\varepsilon^K$, 축약 호몰로지 $\tilde{H}_p(K; R)$, 비순환은 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 것이다. 사슬 사상, 그 합성, 항등 사슬 사상 $i_C$, 유도 사상 $H_p(f)$는 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 것, 사슬 호모토피는 [[chain-homotopy|사슬 호모토피]]의 것이고, 사슬 복합체 $C(K; R)$와 단체 사상이 유도하는 사슬 사상 $f_\#$는 [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 것이다. $H_p(C(K; R))$는 $H_p(K; R)$와 같은 가군이므로 $H_p(K; R)$로 쓴다. 번호 $c(\sigma)$는 [[code-of-a-finite-set-of-integers|정수의 유한집합의 번호]]의 것, $\operatorname{Sd} K$와 꼭대기 단체 $\operatorname{top}(s)$는 [[barycentric-subdivision|무게중심 세분]]의 것, $\Delta_\sigma$는 [[subdivision-of-subcomplexes|부분 복합체의 세분과 뿔 조건]]의 것, $\operatorname{Sd}^N K$는 [[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 것이다. 부분 복합체 안에 있는 사슬과 뿔 운반자는 [[cone-carrier-lemma|뿔 운반 보조정리]]의 것이고, $\lambda^K$는 [[subdivision-chain-map|세분 사슬 사상]], $\ell_K$와 $\ell_K^N$은 [[last-vertex-map|마지막 꼭짓점 사상]]이다. 아래에서 $K$는 단체 복합체이고 $N$은 $0$ 이상인 정수이다. $K = \emptyset$이어도 된다.

**거듭한 세분 사슬 사상.** 사슬 사상 $\lambda^{K,N} : C(K; R) \to C(\operatorname{Sd}^N K; R)$를 재귀적으로 정한다. $\lambda^{K,0} = i_{C(K; R)}$이고
$$
\lambda^{K,N+1} = \lambda^{\operatorname{Sd}^N K} \circ \lambda^{K,N}
$$
이다. $\lambda^{K,1} = \lambda^K$이다.

다음이 성립한다.

1. (왼쪽 역) 사슬 사상으로서 $(\ell_K)_\# \circ \lambda^K = i_{C(K; R)}$이다.
2. (거꾸로 합성한 것) $s \in \operatorname{Sd} K$마다
   $$
   \begin{aligned}
   \Phi(s) &= \operatorname{Sd} \Delta_{\operatorname{top}(s)}, \\
   a(s) &= c(\operatorname{top}(s))
   \end{aligned}
   $$
   로 두면 $(\Phi, a)$는 $\operatorname{Sd} K$에서 $\operatorname{Sd} K$로의 뿔 운반자이고, 두 사슬 사상 $i_{C(\operatorname{Sd} K; R)}$와 $\lambda^K \circ (\ell_K)_\#$를 운반한다. 뿔 운반 보조정리의 (3)이 $f = i_{C(\operatorname{Sd} K; R)}$, $g = \lambda^K \circ (\ell_K)_\#$에 대하여 주는 $h$는 $i_{C(\operatorname{Sd} K; R)}$에서 $\lambda^K \circ (\ell_K)_\#$로의 사슬 호모토피이다. 곧 모든 정수 $p$에서
   $$
   \begin{aligned}
   &\lambda^K_p \circ ((\ell_K)_\#)_p - i_{C_p(\operatorname{Sd} K; R)} \\
   &\quad = \partial^{\operatorname{Sd} K}_{p+1} \circ h_p + h_{p-1} \circ \partial^{\operatorname{Sd} K}_p
   \end{aligned}
   $$
   이다. 또 $p \ge 0$이고 $s \in (\operatorname{Sd} K)^{(p)}$이면 $h_p(e_s)$는 $\operatorname{Sd} \Delta_{\operatorname{top}(s)}$ 안에 있다.
3. (서로 역인 동형사상) 모든 정수 $p$에서
   $$
   \begin{aligned}
   H_p(\lambda^K) : {}&H_p(K; R) \\
   &\to H_p(\operatorname{Sd} K; R), \\
   H_p((\ell_K)_\#) : {}&H_p(\operatorname{Sd} K; R) \\
   &\to H_p(K; R)
   \end{aligned}
   $$
   는 동형사상이고 서로 역함수이다.
4. (거듭한 세분) $p$가 정수라 하자.
   - (i) $\varepsilon^{\operatorname{Sd}^N K} \circ \lambda^{K,N}_0 = \varepsilon^K$이다.
   - (ii) $L$이 $K$의 부분 복합체이면
     $$
     \begin{aligned}
     &j_{(\operatorname{Sd}^N L)^{(p)},\, (\operatorname{Sd}^N K)^{(p)}} \circ \lambda^{L,N}_p \\
     &\quad = \lambda^{K,N}_p \circ j_{L^{(p)},\, K^{(p)}}
     \end{aligned}
     $$
     이다. 따라서 $x \in C_p(K; R)$가 $L$ 안에 있으면 $\lambda^{K,N}_p(x)$는 $\operatorname{Sd}^N L$ 안에 있다. 특히 $p \ge 0$이고 $\sigma \in K^{(p)}$이면 $\lambda^{K,N}_p(e_\sigma)$는 $\operatorname{Sd}^N \Delta_\sigma$ 안에 있다.
   - (iii) $(\ell_K^N)_\# \circ \lambda^{K,N} = i_{C(K; R)}$이다.
   - (iv) $H_p((\ell_K^N)_\#) : H_p(\operatorname{Sd}^N K; R) \to H_p(K; R)$는 동형사상이고 그 역함수는 $H_p(\lambda^{K,N})$이다. $K \ne \emptyset$이면 이 둘을 제한한 것은 $\tilde{H}_p(\operatorname{Sd}^N K; R)$와 $\tilde{H}_p(K; R)$ 사이의 서로 역인 동형사상이다.
5. (호몰로지의 불변성) 모든 정수 $p$에서 $H_p(\operatorname{Sd}^N K; R) \cong H_p(K; R)$이고, $K \ne \emptyset$이면 $\tilde{H}_p(\operatorname{Sd}^N K; R) \cong \tilde{H}_p(K; R)$이다. 따라서 $\operatorname{Sd}^N K$가 $R$ 계수로 비순환인 것은 정확히 $K$가 $R$ 계수로 비순환일 때이다.
:::

:::english
Simplicial complexes, $V(K)$ and $K^{(p)}$ are as in the entry on simplicial complexes, and subcomplexes are as in the entry on subcomplexes and skeleta. $R$ is a commutative ring with identity in the sense of the entry on modules, and $\cong$ is as in the entry on module homomorphisms and isomorphisms. The elements $e_\sigma$ and the extension by zero $j_{Y,X}$ are as in the entry on free modules on finite sets, the chain group $C_p(K; R)$ is as in the entry on chain groups, and the homology $H_p(K; R)$ is as in the entry on simplicial homology. The augmentation map $\varepsilon^K$, reduced homology $\tilde{H}_p(K; R)$ and acyclicity are as in the entry on the augmentation map and reduced homology. Chain maps, their composition, the identity chain map $i_C$ and the induced map $H_p(f)$ are as in the entry on chain maps and induced maps, chain homotopies are as in the entry on chain homotopy, and the chain complex $C(K; R)$ and the chain map $f_\#$ induced by a simplicial map are as in the entry on the chain map induced by a simplicial map. Since $H_p(C(K; R))$ is the same module as $H_p(K; R)$, we write $H_p(K; R)$ for it. The code $c(\sigma)$ is as in the entry on codes of finite sets of integers, $\operatorname{Sd} K$ and the top simplex $\operatorname{top}(s)$ are as in the entry on barycentric subdivision, $\Delta_\sigma$ is as in the entry on subdivision of subcomplexes and the cone condition, and $\operatorname{Sd}^N K$ is as in the entry on iterated barycentric subdivision. Chains lying in a subcomplex and cone carriers are as in the entry on the cone carrier lemma, $\lambda^K$ is the subdivision chain map, and $\ell_K$ and $\ell_K^N$ are the last vertex maps. Below, $K$ is a simplicial complex and $N$ is an integer $\ge 0$. The case $K = \emptyset$ is allowed.

**Iterated subdivision chain map.** Define chain maps $\lambda^{K,N} : C(K; R) \to C(\operatorname{Sd}^N K; R)$ recursively: $\lambda^{K,0} = i_{C(K; R)}$ and
$$
\lambda^{K,N+1} = \lambda^{\operatorname{Sd}^N K} \circ \lambda^{K,N}.
$$
We have $\lambda^{K,1} = \lambda^K$.

The following hold.

1. (Left inverse) As chain maps, $(\ell_K)_\# \circ \lambda^K = i_{C(K; R)}$.
2. (The composition in the other order) For each $s \in \operatorname{Sd} K$ put
   $$
   \begin{aligned}
   \Phi(s) &= \operatorname{Sd} \Delta_{\operatorname{top}(s)}, \\
   a(s) &= c(\operatorname{top}(s)).
   \end{aligned}
   $$
   Then $(\Phi, a)$ is a cone carrier from $\operatorname{Sd} K$ to $\operatorname{Sd} K$, and it carries the two chain maps $i_{C(\operatorname{Sd} K; R)}$ and $\lambda^K \circ (\ell_K)_\#$. The $h$ given by (3) of the cone carrier lemma for $f = i_{C(\operatorname{Sd} K; R)}$ and $g = \lambda^K \circ (\ell_K)_\#$ is a chain homotopy from $i_{C(\operatorname{Sd} K; R)}$ to $\lambda^K \circ (\ell_K)_\#$. That is, for every integer $p$
   $$
   \begin{aligned}
   &\lambda^K_p \circ ((\ell_K)_\#)_p - i_{C_p(\operatorname{Sd} K; R)} \\
   &\quad = \partial^{\operatorname{Sd} K}_{p+1} \circ h_p + h_{p-1} \circ \partial^{\operatorname{Sd} K}_p.
   \end{aligned}
   $$
   Moreover, if $p \ge 0$ and $s \in (\operatorname{Sd} K)^{(p)}$, then $h_p(e_s)$ lies in $\operatorname{Sd} \Delta_{\operatorname{top}(s)}$.
3. (Mutually inverse isomorphisms) For every integer $p$
   $$
   \begin{aligned}
   H_p(\lambda^K) : {}&H_p(K; R) \\
   &\to H_p(\operatorname{Sd} K; R), \\
   H_p((\ell_K)_\#) : {}&H_p(\operatorname{Sd} K; R) \\
   &\to H_p(K; R)
   \end{aligned}
   $$
   are isomorphisms and are inverse to each other.
4. (Iterated subdivision) Let $p$ be an integer.
   - (i) $\varepsilon^{\operatorname{Sd}^N K} \circ \lambda^{K,N}_0 = \varepsilon^K$.
   - (ii) If $L$ is a subcomplex of $K$, then
     $$
     \begin{aligned}
     &j_{(\operatorname{Sd}^N L)^{(p)},\, (\operatorname{Sd}^N K)^{(p)}} \circ \lambda^{L,N}_p \\
     &\quad = \lambda^{K,N}_p \circ j_{L^{(p)},\, K^{(p)}}.
     \end{aligned}
     $$
     Hence if $x \in C_p(K; R)$ lies in $L$, then $\lambda^{K,N}_p(x)$ lies in $\operatorname{Sd}^N L$. In particular, if $p \ge 0$ and $\sigma \in K^{(p)}$, then $\lambda^{K,N}_p(e_\sigma)$ lies in $\operatorname{Sd}^N \Delta_\sigma$.
   - (iii) $(\ell_K^N)_\# \circ \lambda^{K,N} = i_{C(K; R)}$.
   - (iv) $H_p((\ell_K^N)_\#) : H_p(\operatorname{Sd}^N K; R) \to H_p(K; R)$ is an isomorphism with inverse $H_p(\lambda^{K,N})$. If $K \ne \emptyset$, the restrictions of these two are mutually inverse isomorphisms between $\tilde{H}_p(\operatorname{Sd}^N K; R)$ and $\tilde{H}_p(K; R)$.
5. (Invariance of homology) For every integer $p$ we have $H_p(\operatorname{Sd}^N K; R) \cong H_p(K; R)$, and if $K \ne \emptyset$, then $\tilde{H}_p(\operatorname{Sd}^N K; R) \cong \tilde{H}_p(K; R)$. Hence $\operatorname{Sd}^N K$ is acyclic with coefficients in $R$ if and only if $K$ is.
:::

## 직관

$\lambda^K$는 단체를 잘게 나눈 조각들의 합으로 바꾸고, $\ell_K$는 조각들을 다시 원래 단체로 보냅니다. 원래 단체 하나에서 출발해 나누었다가 되돌리면, 조각 하나만 원래 단체 전체로 늘어나고 나머지 조각은 모두 납작하게 눌립니다. 눌린 조각은 사슬에서 $0$이 되므로 정확히 처음의 단체가 남습니다. 이것이 (1)입니다. 남는 조각은 꼭짓점을 작은 것부터 차례로 붙여 간 깃발입니다.

반대로 $\operatorname{Sd} K$의 조각에서 출발하면 처음으로 돌아오지 않을 수 있습니다. 조각 하나가 큰 단체 전체로 늘어난 뒤 다시 잘게 나뉘거나, 납작하게 눌려 사라지기 때문입니다. 그래도 $s$에서 시작한 것은 모두 $s$를 품는 원래의 단체 $\operatorname{top}(s)$ 안에 머뭅니다. $\operatorname{top}(s)$의 세분은 가운데 점 $c(\operatorname{top}(s))$를 꼭대기로 하는 뿔이라 그 안에서는 두 사슬 사상의 차이를 뿔로 메울 수 있습니다. 뿔 운반 보조정리가 이 메우는 일을 차원마다 해 줍니다.

$\operatorname{top}(s)$가 $s$와 함께 단조롭게 커진다는 것이 뿔 운반자의 (단조) 조건이고, $\ell_K(s) \subseteq \operatorname{top}(s)$가 $\lambda^K \circ (\ell_K)_\#$가 운반된다는 조건입니다. 가장 큰 꼭짓점이라는 선택은 (1)에서 어느 조각이 남는지를 정하는 데에만 쓰이고, (2)에서는 $\ell_K(s) \subseteq \operatorname{top}(s)$만 쓰입니다.

## 증명

:::idea
(1)은 세분 사슬 사상의 식 $\sum_w \varepsilon_w e_{F_w}$에 $\ell_K$를 써서 퇴화하지 않는 항을 찾는다. (2)는 뿔 운반 보조정리의 가정을 확인한다. (3)은 (1)과 (2)에서 나오고, (4)는 $N$에 대한 귀납이다.
:::

:::hint
$\sigma$의 꼭짓점 열 $w$에 대하여 $F_w$의 꼭짓점 $c(\{w_0, \dots, w_i\})$의 $\ell_K$에 의한 상은 $\max\{w_0, \dots, w_i\}$이다. 이 값들이 모두 다를 때는 언제인가?
:::

:::hint
(2)에서 $(\ell_K)_\#$는 $e_s$를 $0$이나 $\pm e_{\ell_K(s)}$로 보낸다. $\lambda^K$를 쓰면 어느 부분 복합체 안에 있는가?
:::

:::proof
**거듭한 세분 사슬 사상이 정해진다는 것.** 정수 $p$를 고정하고 $\mathcal{A} = \mathscr{P}(\mathscr{P}(\mathbb{Z}) \times R)$라 하자. 단체 복합체 $J$에서 $C_p(J; R)$의 원소는 $J^{(p)}$에서 $R$로의 함수이므로 $\mathcal{A}$의 원소이고, $C_p(K; R)$에서 $C_p(J; R)$로의 함수는 $\mathcal{U} = \mathscr{P}(\mathcal{A} \times \mathcal{A})$의 원소이다. $n \in \mathbb{N}$, $u \in \mathcal{U}$에 대하여 $J = \operatorname{Sd}^{n-1} K$로 쓰고
$$
\begin{aligned}
g(n, u) = \{&(x, \lambda^J_p(y)) : \\
&(x, y) \in u, \\
&y \in C_p(J; R)\}
\end{aligned}
$$
로 두면 $g$는 $\mathbb{N} \times \mathcal{U}$에서 $\mathcal{U}$로의 함수이다. [[recursion-theorem|재귀 정리]]로 $C_p(K; R)$의 항등함수에서 시작하는 함수를 정하고 $N + 1$에서의 값을 $\lambda^{K,N}_p$로 둔다. [[mathematical-induction|귀납법]]에 의해 $\lambda^{K,N}_p$는 $C_p(K; R)$에서 $C_p(\operatorname{Sd}^N K; R)$로의 함수이고 $\lambda^{K,N+1}_p = \lambda^{\operatorname{Sd}^N K}_p \circ \lambda^{K,N}_p$이다. 세분 사슬 사상의 (4)와 사슬 사상과 유도 사상의 (3)에 의해 항등 사슬 사상과 사슬 사상의 합성은 사슬 사상이므로, 다시 귀납법에 의해 $\lambda^{K,N}$은 사슬 사상이다.

**(1)** $p < 0$이면 $C_p(K; R)$는 영가군이므로 두 준동형이 같다. $p \ge 0$이라 하자. [[chain-group|사슬군]]의 (4)에 의해 $e_\sigma$($\sigma \in K^{(p)}$)에서 값이 같음을 보이면 된다. $\sigma \in K^{(p)}$라 하고 $u$를 $\sigma$의 크기순 [[ordered-simplex-symbol|꼭짓점 열]], $w$를 $\sigma$의 꼭짓점 열이라 하자. $0 \le i \le p$에서 $\tau_i = \{w_0, \dots, w_i\}$로 두면 $F_w = \{c(\tau_0), \dots, c(\tau_p)\}$이다. $i < j$이면 $\tau_i$는 $\tau_j$의 진부분집합이므로 [[code-of-a-finite-set-of-integers|정수의 유한집합의 번호]]의 (2)의 (iii)에 의해 $c(\tau_i) < c(\tau_j)$이다. 따라서 $F_w$의 크기순 꼭짓점 열은 $(c(\tau_0), \dots, c(\tau_p))$이고, 그 $\ell_K$에 의한 상은 $M_i = \max \tau_i$로 둘 때 $(M_0, \dots, M_p)$이다.

$M_0, \dots, M_p$가 모두 다르다고 하자. $1 \le i \le p$이면 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (4)에 의해 $M_i = \max\{M_{i-1}, w_i\}$이고 $M_i \ne M_{i-1}$이므로 $M_i = w_i > M_{i-1}$이다. $M_0 = w_0$이므로 $w_0 < w_1 < \dots < w_p$이고, 따라서 $w = u$이다. 거꾸로 $w = u$이면 $M_i = u_i$이고 이들은 모두 다르다.

그러므로 $w \ne u$이면 $\ell_K$는 $F_w$에서 [[simplicial-map|퇴화하여]] $((\ell_K)_\#)_p(e_{F_w}) = 0$이고, $w = u$이면
$$
\begin{aligned}
((\ell_K)_\#)_p(e_{F_u}) &= [u_0, \dots, u_p]_K \\
&= e_\sigma
\end{aligned}
$$
이다. $\rho_u$는 항등치환이므로 [[sign-of-a-permutation|치환의 부호]]는 $\varepsilon_u = 1$이다. [[subdivision-chain-map|세분 사슬 사상]]의 (3)에 의해
$$
\begin{aligned}
&((\ell_K)_\#)_p\bigl(\lambda^K_p(e_\sigma)\bigr) \\
&\quad = \sum_{w \in W_\sigma} \varepsilon_w\, ((\ell_K)_\#)_p(e_{F_w}) \\
&\quad = e_\sigma
\end{aligned}
$$
이다.

**(2)** 먼저 $(\Phi, a)$가 뿔 운반자임을 보인다. $s \in \operatorname{Sd} K$이면 $\operatorname{top}(s) \in K$이므로 [[subdivision-of-subcomplexes|부분 복합체의 세분과 뿔 조건]]의 (1)과 (4)에 의해 $\Phi(s)$는 $\operatorname{Sd} K$의 부분 복합체이고, $a(s) \in V(\Phi(s))$이며, $\Phi(s)$는 $a(s)$에서 뿔 조건을 만족한다. $t \in \operatorname{Sd} K$이고 $t \subseteq s$이면 [[barycentric-subdivision|무게중심 세분]]의 (3)의 (iii)에 의해 $\operatorname{top}(t) \subseteq \operatorname{top}(s)$이고, 부분 복합체의 세분과 뿔 조건의 (3)에 의해 $\Phi(t) \subseteq \Phi(s)$이다.

$p \ge 0$이고 $s \in (\operatorname{Sd} K)^{(p)}$라 하자. 부분 복합체의 세분과 뿔 조건의 (3)에 의해 $s \in \Phi(s)$이므로, 뿔 운반 보조정리의 (1)의 (i)에 의해 $e_s$는 $\Phi(s)$ 안에 있다. 따라서 $(\Phi, a)$는 $i_{C(\operatorname{Sd} K; R)}$를 운반한다. 다음으로 $\tau = \ell_K(s)$라 하자. [[last-vertex-map|마지막 꼭짓점 사상]]의 (1)에 의해 $\tau \in K$이고 $\tau \subseteq \operatorname{top}(s)$이다. 단체 사상이 유도하는 사슬 사상의 (3)에 의해 $((\ell_K)_\#)_p(e_s)$는 $0$이거나, $\tau \in K^{(p)}$이고 $e_\tau$나 $-e_\tau$이다. 앞의 경우에 $\lambda^K_p$의 값은 $0$이고 이것은 $\Phi(s)$ 안에 있다. 뒤의 경우에 세분 사슬 사상의 (2)의 (i)에 의해 $\lambda^K_p(e_\tau)$는 $\operatorname{Sd} \Delta_\tau$ 안에 있고, $\tau \subseteq \operatorname{top}(s)$이므로 $\operatorname{Sd} \Delta_\tau \subseteq \Phi(s)$이다. 뿔 운반 보조정리의 (1)의 (i)과 (ii)에 의해 $\pm\lambda^K_p(e_\tau)$는 $\Phi(s)$ 안에 있다. 따라서 $(\Phi, a)$는 $\lambda^K \circ (\ell_K)_\#$를 운반한다.

첨가 사상의 조건은 세분 사슬 사상의 (4)와 [[contiguous-simplicial-maps|인접한 단체 사상]]의 (4)의 (i)에서 나온다.
$$
\begin{aligned}
&\varepsilon^{\operatorname{Sd} K} \circ \lambda^K_0 \circ ((\ell_K)_\#)_0 \\
&\quad = \varepsilon^K \circ ((\ell_K)_\#)_0 \\
&\quad = \varepsilon^{\operatorname{Sd} K}
\end{aligned}
$$
이제 뿔 운반 보조정리의 (3)이 $h$와 두 결론을 준다.

**(3)** (1)에 의해 $(\ell_K)_\# \circ \lambda^K$는 $i_{C(K; R)}$와 같으므로 [[chain-homotopy|사슬 호모토피]]의 (2)에 의해 그것과 사슬 호모토픽이다. (2)에 의해 $\lambda^K \circ (\ell_K)_\#$는 $i_{C(\operatorname{Sd} K; R)}$와 사슬 호모토픽이다. 사슬 호모토피의 (5)를 $f = \lambda^K$, $e = (\ell_K)_\#$에 쓴다.

**(4)** (i) $N$에 대한 귀납이다. $N = 0$이면 $\lambda^{K,0}_0$이 항등함수이다. $N$에서 성립하면 세분 사슬 사상의 (4)를 $J = \operatorname{Sd}^N K$에 써서
$$
\begin{aligned}
&\varepsilon^{\operatorname{Sd} J} \circ \lambda^J_0 \circ \lambda^{K,N}_0 \\
&\quad = \varepsilon^J \circ \lambda^{K,N}_0 = \varepsilon^K
\end{aligned}
$$
이다.

(ii) 거듭한 무게중심 세분의 (1)의 (iii)에 의해 $\operatorname{Sd}^N L$은 $\operatorname{Sd}^N K$의 부분 복합체이다. $j^N = j_{(\operatorname{Sd}^N L)^{(p)}, (\operatorname{Sd}^N K)^{(p)}}$로 줄여 쓰고 $j^N \circ \lambda^{L,N}_p = \lambda^{K,N}_p \circ j^0$을 귀납으로 보인다. $N = 0$이면 양변이 $j^0$이다. $N$에서 성립하면, 세분 사슬 사상의 (2)의 (ii)를 $\operatorname{Sd}^N K$와 그 부분 복합체 $\operatorname{Sd}^N L$에 써서
$$
\begin{aligned}
&j^{N+1} \circ \lambda^{\operatorname{Sd}^N L}_p \circ \lambda^{L,N}_p \\
&\quad = \lambda^{\operatorname{Sd}^N K}_p \circ j^N \circ \lambda^{L,N}_p \\
&\quad = \lambda^{\operatorname{Sd}^N K}_p \circ \lambda^{K,N}_p \circ j^0
\end{aligned}
$$
이고, 이것이 $N + 1$에서의 등식이다. $x$가 $L$ 안에 있으면 $x = j^0(x')$인 $x' \in C_p(L; R)$가 있으므로 $\lambda^{K,N}_p(x) = j^N(\lambda^{L,N}_p(x'))$은 $\operatorname{Sd}^N L$ 안에 있다. $\sigma \in \Delta_\sigma$이므로 $e_\sigma$는 $\Delta_\sigma$ 안에 있고, $L = \Delta_\sigma$로 두면 마지막 주장이 나온다.

(iii) $N$에 대한 귀납이다. $N = 0$이면 [[functoriality-of-simplicial-homology|함자성과 동형 불변성]]의 (1)에 의해 두 사상이 모두 항등 사슬 사상이다. $N$에서 성립한다고 하고 $J = \operatorname{Sd}^N K$라 하자. $\ell_K^{N+1} = \ell_K^N \circ \ell_J$이므로 함자성과 동형 불변성의 (2)와 $J$에 쓴 (1)에 의해
$$
\begin{aligned}
&(\ell_K^{N+1})_\# \circ \lambda^{K,N+1} \\
&\quad = (\ell_K^N)_\# \circ (\ell_J)_\# \circ \lambda^J \circ \lambda^{K,N} \\
&\quad = (\ell_K^N)_\# \circ \lambda^{K,N} \\
&\quad = i_{C(K; R)}
\end{aligned}
$$
이다.

(iv) $H_p((\ell_K^N)_\#)$가 동형사상이라는 것을 $N$에 대한 귀납으로 보인다. $N = 0$이면 항등함수이다. $N$에서 성립하면, $J = \operatorname{Sd}^N K$에 쓴 (3)에 의해 $H_p((\ell_J)_\#)$가 동형사상이므로 합성 $H_p((\ell_K^{N+1})_\#) = H_p((\ell_K^N)_\#) \circ H_p((\ell_J)_\#)$도 동형사상이다. (iii)과 사슬 사상과 유도 사상의 (3)에 의해 $H_p((\ell_K^N)_\#) \circ H_p(\lambda^{K,N})$은 $H_p(K; R)$의 항등함수이므로, $H_p(\lambda^{K,N})$은 [[inverse-function|역함수]]이다.

$K \ne \emptyset$이라 하자. 거듭한 무게중심 세분의 (1)의 (ii)에 의해 $\operatorname{Sd}^N K \ne \emptyset$이다. $p \ne 0$이면 축약 호몰로지는 호몰로지와 같다. $p = 0$이라 하자. 인접한 단체 사상의 (4)의 (ii)에 의해 $H_0((\ell_K^N)_\#)$는 $\tilde{H}_0(\operatorname{Sd}^N K; R)$의 원소를 $\tilde{H}_0(K; R)$의 원소로 보낸다. $x \in C_0(K; R)$이고 $\varepsilon^K(x) = 0$이면 (i)에 의해 $\varepsilon^{\operatorname{Sd}^N K}(\lambda^{K,N}_0(x)) = 0$이므로, 첨가 사상과 축약 호몰로지의 (1)의 (ii)에 의해 $H_0(\lambda^{K,N})$도 $\tilde{H}_0(K; R)$의 원소를 $\tilde{H}_0(\operatorname{Sd}^N K; R)$의 원소로 보낸다. 두 함수가 서로 역이므로 그 제한도 서로 역이다.

**(5)** 두 동형은 (4)의 (iv)이다. $\operatorname{Sd}^N K = \emptyset$인 것은 정확히 $K = \emptyset$일 때이고, 공집합이 아닌 경우에 모든 $\tilde{H}_p$가 영가군이라는 조건은 두 복합체에서 같다.
:::

## 예시와 반례

:::example[삼각형 하나를 나누었다가 되돌리기]
$\sigma = \{0, 1, 2\}$의 여섯 조각 $F_w$에서 $\ell_K$의 값을 작은 번호의 꼭짓점부터 적으면 다음과 같습니다.
$$
\begin{aligned}
w = (0, 1, 2) &: \quad 0,\ 1,\ 2 \\
w = (0, 2, 1) &: \quad 0,\ 2,\ 2 \\
w = (1, 0, 2) &: \quad 1,\ 1,\ 2 \\
w = (1, 2, 0) &: \quad 1,\ 2,\ 2 \\
w = (2, 0, 1) &: \quad 2,\ 2,\ 2 \\
w = (2, 1, 0) &: \quad 2,\ 2,\ 2
\end{aligned}
$$
세 값이 모두 다른 것은 첫째뿐입니다. 이 조각은 $e_\sigma$로 가고 나머지 다섯은 $0$으로 가므로 $((\ell_K)_\#)_2(\lambda^K_2(e_\sigma)) = e_\sigma$입니다.
:::

:::counterexample[변 하나에서 거꾸로 합성한 것은 항등이 아니다]
$K$가 $\{0, 1\}$ 위의 꽉 찬 단체이면 $\operatorname{Sd} K$의 변은 $\{1, 5\}$와 $\{4, 5\}$입니다. $\ell_K(4) = \ell_K(5) = 1$이므로 $\ell_K$는 $\{4, 5\}$에서 퇴화하고
$$
\lambda^K_1\bigl(((\ell_K)_\#)_1(e_{\{4,5\}})\bigr) = 0
$$
입니다. $R$에서 $1 \ne 0$이므로 $e_{\{4,5\}} \ne 0$이고, 이 $K$에서 (2)의 두 사슬 사상은 같지 않습니다. 사슬 호모토픽일 뿐입니다.
:::

:::example[삼각형의 둘레를 여러 번 세분한 것]
$P$가 $\{0, 1, 2\}$ 위의 단체의 둘레이면 [[homology-of-small-complexes|작은 복합체의 호몰로지]]의 (5)에 의해 $H_1(P; R) \cong R$입니다. (5)에 의해 모든 $N$에서 $H_1(\operatorname{Sd}^N P; R) \cong R$입니다. $\operatorname{Sd}^N P$의 변은 $N$이 커지면 얼마든지 많아지지만 구멍의 수를 세는 $H_1$은 그대로입니다.
:::

## 확인 질문

:::check[가장 작은 꼭짓점을 쓰면 (1)은 어떻게 되는가]
$\sigma \in K$에서 $g(c(\sigma)) = \min \sigma$인 단체 사상 $g : \operatorname{Sd} K \to K$에 대해서도 $g_\# \circ \lambda^K = i_{C(K; R)}$입니까? 차원이 $1$인 단체에서 확인해 보십시오.

---

성립합니다. $\sigma = \{a, b\}$, $a < b$이고 $\alpha = c(\{a\})$, $\beta = c(\{b\})$, $\gamma = c(\sigma)$이면 $\lambda^K_1(e_\sigma) = e_{\{\alpha,\gamma\}} - e_{\{\beta,\gamma\}}$입니다. $g(\alpha) = g(\gamma) = a$이므로 앞의 항은 $0$으로 가고, $g(\beta) = b$이므로 뒤의 항은 $-[b, a]_K = [a, b]_K = e_\sigma$로 갑니다. 일반적으로는 꼭짓점을 큰 것부터 붙여 간 $w$ 하나만 남습니다. 그 항은 $\varepsilon_w [w_0, \dots, w_p]_K$로 가고 $[w_0, \dots, w_p]_K = \varepsilon_w e_\sigma$이므로 값은 $\varepsilon_w^2 e_\sigma = e_\sigma$입니다.
:::

:::check[(3)에서 호모토피가 필요한 자리]
(1)만으로는 $H_p(\lambda^K)$에 관하여 무엇을 알 수 있습니까?

---

$H_p((\ell_K)_\#) \circ H_p(\lambda^K)$가 항등함수라는 것이므로, $H_p(\lambda^K)$가 단사이고 $H_p((\ell_K)_\#)$가 전사라는 것까지입니다. $\operatorname{Sd} K$에 $K$에서 오지 않은 호몰로지류가 없다는 것은 (2)가 말해 줍니다.
:::
