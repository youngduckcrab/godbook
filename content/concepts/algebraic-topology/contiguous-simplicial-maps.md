---
title: 인접한 단체 사상
title_en: Contiguous Simplicial Maps
aliases: [인접 사상, 인접한 두 단체 사상, contiguous simplicial maps, contiguity, contiguous maps induce the same homomorphism]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55U10", "55N10"]
level: undergrad
summary: "두 단체 사상 f, g : K → L 이 K 의 모든 단체 σ 에서 f(σ) ∪ g(σ) 가 L 의 단체이면 인접한다고 한다. 인접한 두 사상이 유도하는 사슬 사상 사이에는 사슬 호모토피가 있고, 따라서 두 사상은 호몰로지와 축약 호몰로지에 같은 준동형을 유도한다. 사슬 호모토피는 차원이 낮은 단체부터 차례로, f(σ) ∪ g(σ) 위의 꽉 찬 단체 안에서 그 가장 작은 꼭짓점의 뿔 연산자로 만든다. 첨가 사상은 단체 사상이 유도하는 사슬 사상과 바꿔 쓸 수 있다는 것도 진술한다."
requires: [function, image-and-preimage, disjoint-union-count, mathematical-induction, module, module-homomorphism, free-module-on-a-finite-set, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-complex-examples, ordered-simplex-symbol, simplicial-map, chain-group, boundary-map, boundary-of-boundary-is-zero, cycles-and-boundaries, simplicial-homology, augmentation-and-reduced-homology, homology-of-small-complexes, cone-is-acyclic, chain-complex, chain-map-and-induced-map, chain-homotopy, chain-map-of-a-simplicial-map]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.5 Homomorphisms Induced by Simplicial Maps 소절, Definition 4.1.22, Theorem 4.1.20, p. 64 (postol.txt:3245–3250)"
    checked: original
    note: "출처는 단체 사상 f, g : K → L 이 K 의 모든 단체 [v0, …, vp] 에서 f(v0), …, f(vp), g(v0), …, g(vp) 가 L 의 단체를 이루면 contiguous 라 부르고, 그 단체의 차원이 0 과 2p + 1 사이라고 적는다(Definition 4.1.22, 3245–3247). 이 항목의 인접의 정의가 이것이고, (1)의 (ii)의 |τ_σ| ≤ 2p + 2 가 차원에 관한 문장이다. Theorem 4.1.20(3249–3250)은 인접한 두 사상의 f# 와 g# 사이에 사슬 호모토피가 있고 그래서 보통 호몰로지와 축약 호몰로지에서 f∗ = g∗ 라고 진술하며, 바로 앞 문장(3248)에서 'The proof of this result is lengthy but not too difficult. See [111].' 라고 적는다. [111] 은 Munkres 의 Elements of Algebraic Topology 이다(15064). 이 항목의 (2), (3), (4)의 (ii)가 그 정리이고, 증명은 이 사이트가 3단원의 뿔 연산자로 썼다. 출처의 사슬 호모토피의 정의(Definition 4.1.21, 3236–3239)는 ∂D + D∂ = g# − f# 로서 사슬 호모토피 항목의 부호와 같고, 사슬 호모토피가 같은 f∗ 를 준다는 Theorem 4.1.19(3240–3243)는 그 항목의 (1)의 (i)이다. 첨가 사상과의 교환은 출처의 Theorem 4.1.17(p. 63, 3222–3224)에 진술되어 있고, 이 항목의 (4)의 (i)이 그것이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 사슬 호모토피를 만드는 귀납을 통독하고 예의 h_0, h_1 을 다시 계산, Postol Thm 4.1.20 앞 줄을 원문으로"
---

:::statement
단체 복합체, $V(K)$, $K^{(p)}$, 복합체의 차원은 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이며, 꽉 찬 단체는 [[simplicial-complex-examples|단체 복합체의 예]]의 것이다. 단체 사상, 상수 사상, 합성은 [[simplicial-map|단체 사상]]의 것이고, 함수에 의한 집합의 상 $f(\sigma)$는 [[image-and-preimage|상과 역상]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, $R$-준동형과 영 준동형은 [[module-homomorphism|가군 준동형과 동형사상]]의 것이다. $e_x$와 영으로 넓히기 $j_{Y,X}$는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 것이고, 사슬군 $C_p(K; R)$는 [[chain-group|사슬군]]의 것, 경계 사상 $\partial^K_p$는 [[boundary-map|경계 사상]]의 것이다. $B_p(K; R)$와 $p$-순환은 [[cycles-and-boundaries|순환과 경계]]의 것, $H_p(K; R)$는 [[simplicial-homology|단체 호몰로지]]의 것이다. 첨가 사상 $\varepsilon^K$와 축약 호몰로지 $\tilde{H}_p(K; R)$는 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 것이고, 뿔 조건은 [[cone-is-acyclic|뿔 연산자와 뿔의 비순환성]]의 것이다. 사슬 호모토피와 사슬 호모토픽은 [[chain-homotopy|사슬 호모토피]]의 것이고, 유도하는 사슬 사상 $f_\#$, 단체 복합체의 사슬 복합체 $C(K; R)$, 유도 사상 $H_p(f_\#)$는 [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 것이다.

**인접한 단체 사상.** $K$, $L$이 단체 복합체이고 $f, g : K \to L$이 단체 사상이라 하자. $K$의 모든 단체 $\sigma$에서
$$
f(\sigma) \cup g(\sigma) \in L
$$
이면 $f$와 $g$가 **인접한다**(contiguous)고 한다. 이때 $\sigma \in K$마다 $\tau_\sigma = f(\sigma) \cup g(\sigma)$로 쓴다. 이 말은 그래프의 두 꼭짓점이 인접한다는 말과 다른 뜻이다.

다음이 성립한다. 아래에서 $J$, $K$, $L$, $M$은 단체 복합체이고 $f, g : K \to L$은 단체 사상이다.

1. (기본 성질)
   - (i) $f$는 $f$와 인접한다. $f$와 $g$가 인접하면 $g$와 $f$가 인접한다.
   - (ii) $f$와 $g$가 인접하고 $p \ge 0$, $\sigma \in K^{(p)}$라 하자. 그러면 $f(\sigma) \subseteq \tau_\sigma$, $g(\sigma) \subseteq \tau_\sigma$이고 $\tau_\sigma$의 원소의 개수는 $2p + 2$ 이하이다. $\rho$가 $\sigma$의 공집합이 아닌 부분집합이면 $\tau_\rho \subseteq \tau_\sigma$이다. $\tau_\sigma$ 위의 꽉 찬 단체는 $L$의 부분 복합체이고, 모든 정수 $q$에서 그 $q$-단체 전체는 $\{\rho \in L^{(q)} : \rho \subseteq \tau_\sigma\}$이다.
   - (iii) (판정) $f$와 $g$가 인접하는 것은 정확히 $K$의 모든 극대 단체 $\sigma$에서 $f(\sigma) \cup g(\sigma) \in L$일 때이다.
   - (iv) (합성) $f$와 $g$가 인접하고 $k : L \to M$, $a : J \to K$가 단체 사상이면 $k \circ f$와 $k \circ g$가 인접하고, $f \circ a$와 $g \circ a$가 인접한다.
2. (사슬 호모토피) $f$와 $g$가 인접하면 $f_\#$에서 $g_\#$로의 사슬 호모토피 $h$로서, $p \ge 0$인 모든 정수 $p$와 모든 $\sigma \in K^{(p)}$에서 $h_p(e_\sigma) \in C_{p+1}(L; R)$가 $\tau_\sigma$의 부분집합이 아닌 $L$의 모든 $(p+1)$-단체에서 값이 $0$인 것이 있다. 곧 $f_\#$와 $g_\#$는 $C(K; R)$에서 $C(L; R)$로의 사슬 사상으로서 사슬 호모토픽이다.
3. (같은 유도 사상) $f$와 $g$가 인접하면 모든 정수 $p$에서 $H_p(f_\#) = H_p(g_\#)$이다.
4. (첨가 사상과 축약 호몰로지)
   - (i) 모든 단체 사상 $f : K \to L$에서 $\varepsilon^L \circ (f_\#)_0 = \varepsilon^K$이다. 곧 모든 $c \in C_0(K; R)$에서 단체 사상이 유도하는 사슬 사상의 (5)의 둘째 문장의 양변 $\sum_{\tau \in L^{(0)}} \bigl((f_\#)_0(c)\bigr)(\tau)$와 $\sum_{\sigma \in K^{(0)}} c(\sigma)$는 각각 $\varepsilon^L\bigl((f_\#)_0(c)\bigr)$와 $\varepsilon^K(c)$이다.
   - (ii) $K$가 빈 복합체가 아니라 하자. 그러면 $L$도 빈 복합체가 아니고, 모든 $x \in \tilde{H}_0(K; R)$에서 $H_0(f_\#)(x) \in \tilde{H}_0(L; R)$이다. 따라서 모든 정수 $p$에서 $H_p(f_\#)$를 $\tilde{H}_p(K; R)$로 제한하고 공역을 $\tilde{H}_p(L; R)$로 둔 $R$-준동형이 정해진다. $f$와 $g$가 인접하면 모든 $p$에서 $f$와 $g$의 이 준동형은 같다.
5. (인접하는 경우)
   - (i) $V(L) \in L$이면, 예컨대 $L$이 꽉 찬 단체이면, $K$에서 $L$로의 어느 두 단체 사상도 서로 인접한다.
   - (ii) $L$이 꼭짓점 $y$에서 뿔 조건을 만족하면, $K$에서 $L$로의 모든 단체 사상은 모든 꼭짓점을 $y$로 보내는 상수 사상과 인접한다.
:::

:::english
Let $K, L$ be simplicial complexes. Two simplicial maps $f, g : K \to L$ are *contiguous* if $f(\sigma) \cup g(\sigma)$ is a simplex of $L$ for every simplex $\sigma$ of $K$. Contiguity is reflexive and symmetric, it can be checked on maximal simplices, and it is preserved by composing with simplicial maps on either side. If $f$ and $g$ are contiguous, there is a chain homotopy $h$ from $f_\#$ to $g_\#$ such that $h_p(e_\sigma)$ is supported on simplices contained in $f(\sigma) \cup g(\sigma)$; hence $f$ and $g$ induce the same homomorphisms $H_p(K; R) \to H_p(L; R)$ for every $p$, and, when $K$ is nonempty, the same homomorphisms on reduced homology. For every simplicial map, $\varepsilon^L \circ (f_\#)_0 = \varepsilon^K$. Any two simplicial maps into a full simplex are contiguous, and if $L$ satisfies the cone condition at $y$, every simplicial map into $L$ is contiguous to the constant map at $y$.
:::

## 직관

호몰로지는 단체 사상을 조금 움직여도 바뀌지 않기를 바랍니다. "조금"을 조합적으로 말한 것이 인접입니다. 단체 $\sigma$의 두 상 $f(\sigma)$와 $g(\sigma)$가 $L$의 한 단체 $\tau_\sigma$ 안에 함께 들어 있다면, 그 단체 안에서 $f(\sigma)$를 $g(\sigma)$로 밀어 옮길 수 있을 것입니다. 꽉 찬 단체는 비순환이어서 그 안에는 구멍이 없기 때문입니다.

사슬 호모토피 $h$는 이 "밀어 옮기기"를 한 차원 위의 사슬로 기록한 것입니다. 등식 $\partial h_p(e_\sigma) = g_\#(e_\sigma) - f_\#(e_\sigma) - h_{p-1}(\partial e_\sigma)$을 만족하는 $h_p(e_\sigma)$를 차원이 낮은 단체부터 차례로 찾습니다. $p \ge 1$이면 오른쪽은 $\tau_\sigma$ 안의 순환이고, $\tau_\sigma$ 위의 꽉 찬 단체에서는 차원이 $1$ 이상인 순환이 모두 경계이므로 그런 $h_p(e_\sigma)$가 있습니다. 이 경계의 "원래 사슬"을 구체적으로 주는 것이 3단원의 뿔 연산자입니다. 차원 $0$에서는 오른쪽이 $e_{\{g(v)\}} - e_{\{f(v)\}}$이고, 꽉 찬 단체에서는 계수의 합이 $0$인 $0$-사슬이 모두 경계이고 이 사슬은 계수의 합이 $0$이므로 역시 경계입니다.

인접하지 않는 두 사상은 같은 준동형을 줄 수도 있고 주지 않을 수도 있습니다. 아래 반례와 확인 질문이 두 경우를 하나씩 보여 줍니다.

## 증명

:::idea
(1), (4), (5)는 정의를 대조하는 것이다. (2)는 $m = -1, 0, 1, \dots$에 대한 귀납으로, 차원 $m$까지의 $h_0, \dots, h_m$이 두 조건(값이 $\tau_\sigma$ 안에 있다, 기저에서 호모토피 등식이 성립한다)을 만족하도록 차례로 정한다. 다음 차원의 $p$-단체 $\sigma$에서 $y_\sigma = g_\#(e_\sigma) - f_\#(e_\sigma) - h_{p-1}(\partial e_\sigma)$가 $\tau_\sigma$ 안에 있고 $p \ge 1$이면 순환, $p = 0$이면 계수의 합이 $0$임을 귀납 가정과 $\partial \partial = 0$으로 보이고, $\tau_\sigma$ 위의 꽉 찬 단체에서 가장 작은 꼭짓점 $w$의 뿔 연산자로 $h_p(e_\sigma) = \kappa^w_p(y_\sigma)$로 둔다. 뿔 연산자의 항등식이 $\partial h_p(e_\sigma) = y_\sigma$를 준다. 고르는 곳은 없다: $w$는 가장 작은 원소이고 나머지는 모두 식으로 정해진다. (3)은 사슬 호모토피의 (1)의 (i)이다.
:::

:::proof
**(1)** (i) 단체 사상의 정의에 의해 $f(\sigma) \cup f(\sigma) = f(\sigma) \in L$이다. 합집합은 순서에 따르지 않으므로 $g(\sigma) \cup f(\sigma) = f(\sigma) \cup g(\sigma)$이다.

(ii) 앞 두 포함은 합집합의 정의이다. 단체 사상의 (1)에 의해 $f(\sigma)$와 $g(\sigma)$는 원소의 개수가 $p + 1$ 이하인 $L$의 단체이므로, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)에 의해 $|\tau_\sigma| \le |f(\sigma)| + |g(\sigma)| \le 2p + 2$이다. $\rho \subseteq \sigma$이면 상의 정의에 의해 $f(\rho) \subseteq f(\sigma)$, $g(\rho) \subseteq g(\sigma)$이므로 $\tau_\rho \subseteq \tau_\sigma$이다. 인접의 정의에 의해 $\tau_\sigma \in L$이므로 [[simplicial-complex-examples|단체 복합체의 예]]의 (1)의 마지막 문장에 의해 $\tau_\sigma$ 위의 꽉 찬 단체 $\mathscr{P}(\tau_\sigma) - \{\emptyset\}$는 $L$의 부분 복합체이고, 같은 (1)에 의해 그 $q$-단체 전체는 원소가 $q + 1$개인 $\tau_\sigma$의 부분집합 전체이다. 이것은 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (1)의 (ii)에 의해 $\{\rho \in L^{(q)} : \rho \subseteq \tau_\sigma\}$이다.

(iii) 극대 단체는 $K$의 단체이므로 앞 방향은 정의이다. 거꾸로 $\sigma \in K$이면 [[abstract-simplicial-complex|단체 복합체]]의 (5)의 (iii)에 의해 $\sigma \subseteq \sigma'$인 극대 단체 $\sigma'$이 있다. 가정에 의해 $f(\sigma') \cup g(\sigma') \in L$이고, $f(\sigma) \cup g(\sigma)$는 그 공집합이 아닌 부분집합이므로 단체 복합체의 정의에 의해 $L$의 단체이다.

(iv) $\sigma \in K$이면 상의 정의에 의해 $(k \circ f)(\sigma) \cup (k \circ g)(\sigma) = k(f(\sigma) \cup g(\sigma))$이고, $f(\sigma) \cup g(\sigma) \in L$이며 $k$가 단체 사상이므로 이것은 $M$의 단체이다. $\rho \in J$이면 $a(\rho) \in K$이고 $(f \circ a)(\rho) \cup (g \circ a)(\rho) = f(a(\rho)) \cup g(a(\rho)) \in L$이다. 합성이 단체 사상이라는 것은 단체 사상의 (3)이다.

**(2)** $f$와 $g$가 인접한다고 하자. $C_p = C_p(K; R)$, $C'_p = C_p(L; R)$로 줄여 쓰고, $\partial$, $\partial'$을 각각 $K$와 $L$의 경계 사상으로 쓴다. $\rho \in L$일 때, $q$-사슬 $c \in C'_q$가 $\rho$의 부분집합이 아닌 $L$의 모든 $q$-단체에서 값이 $0$이면 $c$가 **$\rho$ 안에 있다**고 하자. $\rho$ 위의 꽉 찬 단체를 $\Delta$라 하면 (1)의 (ii)와 같은 논법으로 $\Delta$는 $L$의 부분 복합체이고 $\Delta^{(q)} = \{\rho' \in L^{(q)} : \rho' \subseteq \rho\}$이므로, [[chain-group|사슬군]]의 (5)에 의해 $\rho$ 안에 있는 $q$-사슬 전체는 단사인 $R$-준동형 $j_{\Delta^{(q)}, L^{(q)}}$의 상이고, 따라서 합과 스칼라배에 닫혀 있다. $\rho \subseteq \rho''$이면 $\rho$ 안에 있는 사슬은 $\rho''$ 안에 있다.

*귀납으로 세울 명제.* $m \ge -1$인 정수 $m$마다 명제 $\Psi_m$을 다음으로 둔다. 정의역이 $\{q \in \mathbb{Z} : 0 \le q \le m\}$이고 $q$에서의 값 $h_q$가 $R$-준동형 $C_q \to C'_{q+1}$인 [[function|함수]] $(h_q)_{0 \le q \le m}$가 있어서, $0 \le q \le m$인 모든 $q$와 모든 $\sigma \in K^{(q)}$에서

- (I) $h_q(e_\sigma)$는 $\tau_\sigma$ 안에 있고,
- (II) $h_{-1}$을 영 준동형 $C_{-1} \to C'_0$으로 둘 때
  $$
  \begin{aligned}
  &\partial'_{q+1}\bigl(h_q(e_\sigma)\bigr) + h_{q-1}\bigl(\partial_q(e_\sigma)\bigr) \\
  &\quad = (g_\#)_q(e_\sigma) - (f_\#)_q(e_\sigma)
  \end{aligned}
  $$
  이다.

$m = -1$이면 정의역이 공집합이므로 빈 함수가 $\Psi_{-1}$의 조건을 만족한다. [[mathematical-induction|수학적 귀납법]]의 시작점이 $-1$인 꼴로, $m \ge -1$이고 $\Psi_m$이 성립하면 $\Psi_{m+1}$이 성립한다는 것을 보인다.

*귀납 단계.* $\Psi_m$의 함수 $(h_q)_{0 \le q \le m}$를 하나 잡고 $p = m + 1$로 둔다. 먼저 (II)를 $C_{p-1}$ 전체로 넓힌다. $p \ge 1$이면 $\partial'_p \circ h_{p-1} + h_{p-2} \circ \partial_{p-1}$과 $(g_\#)_{p-1} - (f_\#)_{p-1}$은 둘 다 $R$-준동형 $C_{p-1} \to C'_{p-1}$이고([[module-homomorphism|가군 준동형과 동형사상]]의 (3)) (II)에 의해 모든 $e_\rho$($\rho \in K^{(p-1)}$)에서 값이 같으므로, 사슬군의 (4)에 의해 같은 준동형이다. 여기서 $p = 1$이면 $h_{p-2} = h_{-1}$은 영 준동형이다.

$\sigma \in K^{(p)}$를 잡고
$$
\begin{aligned}
y_\sigma &= (g_\#)_p(e_\sigma) - (f_\#)_p(e_\sigma) \\
&\qquad - h_{p-1}\bigl(\partial_p(e_\sigma)\bigr) \in C'_p
\end{aligned}
$$
로 둔다($p = 0$이면 마지막 항은 $h_{-1}(\cdot) = 0$이다).

- *$y_\sigma$는 $\tau_\sigma$ 안에 있다.* [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 (3)에 의해 $(f_\#)_p(e_\sigma)$는 $\pm e_{f(\sigma)}$이거나 $0$이고 $f(\sigma) \subseteq \tau_\sigma$이므로 $\tau_\sigma$ 안에 있다. $g$도 같다. $p \ge 1$이면 [[boundary-map|경계 사상]]의 (2)의 (i)에 의해 $\partial_p(e_\sigma)$는 $x \in \sigma$를 지나는 $\pm e_{\sigma - \{x\}}$의 합이므로 $h_{p-1}(\partial_p(e_\sigma))$는 $\pm h_{p-1}(e_{\sigma - \{x\}})$의 합이다. (I)에 의해 각 항은 $\tau_{\sigma - \{x\}}$ 안에 있고, (1)의 (ii)에 의해 $\tau_{\sigma - \{x\}} \subseteq \tau_\sigma$이므로 $\tau_\sigma$ 안에 있다.
- *$p \ge 1$이면 $\partial'_p(y_\sigma) = 0$이다.* 단체 사상이 유도하는 사슬 사상의 (4)에 의해 $\partial'_p((g_\#)_p(e_\sigma)) = (g_\#)_{p-1}(\partial_p(e_\sigma))$이고 $f$도 같다. 넓힌 (II)를 $c = \partial_p(e_\sigma)$에 쓰고 [[boundary-of-boundary-is-zero|경계의 경계는 0]]에 의해 $\partial_{p-1}(c) = 0$이므로
  $$
  \begin{aligned}
  &\partial'_p\bigl(h_{p-1}(c)\bigr) \\
  &\quad = (g_\#)_{p-1}(c) - (f_\#)_{p-1}(c)
  \end{aligned}
  $$
  이다. 세 식을 빼면 $\partial'_p(y_\sigma) = 0$이다.
- *$p = 0$이면 계수의 합이 $0$이다.* $\sigma = \{v\}$이면 단체 사상이 유도하는 사슬 사상의 (5)에 의해 $y_\sigma = e_{\{g(v)\}} - e_{\{f(v)\}}$이다.

이제 $\tau = \tau_\sigma$ 위의 꽉 찬 단체를 $\Delta_\sigma$로, $j_q = j_{\Delta_\sigma^{(q)}, L^{(q)}}$로 쓴다. $y_\sigma$가 $\tau$ 안에 있으므로 $j_p(x_\sigma) = y_\sigma$인 $x_\sigma \in C_p(\Delta_\sigma; R)$가 있고, $j_p$가 단사이므로 하나뿐이다. $w_\sigma$를 $\tau$의 가장 작은 원소, 곧 $\tau$의 크기순 꼭짓점 열의 첫 항으로 둔다([[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 (1)). $w_\sigma \in \tau = V(\Delta_\sigma)$이므로 [[cone-is-acyclic|뿔 연산자와 뿔의 비순환성]]의 (5)에 의해 $\Delta_\sigma$는 꼭짓점 $w_\sigma$에서 뿔 조건을 만족하고, $\Delta_\sigma$의 뿔 연산자 $\kappa^{w_\sigma}$가 정해진다. 이제
$$
\begin{aligned}
&\partial^{\Delta_\sigma}_{p+1}\bigl(\kappa^{w_\sigma}_p(x_\sigma)\bigr) = x_\sigma
\end{aligned}
$$
임을 보인다.

- $p \ge 1$이면 경계 사상의 (6)에 의해 $j_{p-1}(\partial^{\Delta_\sigma}_p(x_\sigma)) = \partial'_p(j_p(x_\sigma)) = \partial'_p(y_\sigma) = 0$이고 $j_{p-1}$이 단사이므로 $\partial^{\Delta_\sigma}_p(x_\sigma) = 0$이다. 뿔 연산자의 (2)의 (i)에 의해 $\partial^{\Delta_\sigma}_{p+1}(\kappa^{w_\sigma}_p(x_\sigma)) = x_\sigma - \kappa^{w_\sigma}_{p-1}(0) = x_\sigma$이다.
- $p = 0$이면 사슬군의 (5)에 의해 $j_0$은 $\Delta_\sigma$의 $e_{\{u\}}$를 $L$의 $e_{\{u\}}$로 보내므로, $x_\sigma$는 $\Delta_\sigma$의 사슬 $e_{\{g(v)\}} - e_{\{f(v)\}}$이다. 첨가 사상의 정의에 의해 $\varepsilon^{\Delta_\sigma}(x_\sigma) = 1 - 1 = 0$이고, 뿔 연산자의 (2)의 (ii)에 의해 $\partial^{\Delta_\sigma}_1(\kappa^{w_\sigma}_0(x_\sigma)) = x_\sigma - 0 \cdot e_{\{w_\sigma\}} = x_\sigma$이다.

사슬군의 (4)로, 모든 $\sigma \in K^{(p)}$에서
$$
h_p(e_\sigma) = j_{p+1}\bigl(\kappa^{w_\sigma}_p(x_\sigma)\bigr)
$$
인 $R$-준동형 $h_p : C_p \to C'_{p+1}$을 정하고, $(h_q)_{0 \le q \le m}$에 $p$에서의 값 $h_p$를 더한 함수를 생각한다. $q \le m$에서는 (I), (II)가 그대로이다. $q = p$에서 $h_p(e_\sigma)$는 $j_{p+1}$의 상에 있으므로 $\tau_\sigma$ 안에 있고(I), 경계 사상의 (6)과 위의 식에 의해
$$
\begin{aligned}
\partial'_{p+1}\bigl(h_p(e_\sigma)\bigr) &= j_p\bigl(\partial^{\Delta_\sigma}_{p+1}(\kappa^{w_\sigma}_p(x_\sigma))\bigr) \\
&= j_p(x_\sigma) = y_\sigma
\end{aligned}
$$
이다. $y_\sigma$의 정의를 옮기면 이것이 (II)이다. 따라서 $\Psi_{m+1}$이 성립한다. 귀납법에 의해 $m \ge -1$인 모든 정수 $m$에서 $\Psi_m$이 성립한다.

*사슬 호모토피.* $K$가 빈 복합체가 아니면 $d$를 $K$의 차원으로, 빈 복합체이면 $d = -1$로 두고, $\Psi_d$의 함수 $(h_q)_{0 \le q \le d}$를 하나 잡는다. $p < 0$이거나 $p > d$인 정수 $p$에서는 $h_p : C_p \to C'_{p+1}$을 영 준동형으로 정한다. 사슬군의 (1)에 의해 $p < 0$이거나 $p > d$이면 $C_p$는 영가군이다. 모든 정수 $p$에서
$$
\begin{aligned}
&(g_\#)_p - (f_\#)_p \\
&\quad = \partial'_{p+1} \circ h_p + h_{p-1} \circ \partial_p
\end{aligned}
$$
임을 보이면 된다. 양변은 $R$-준동형 $C_p \to C'_p$이다. $p < 0$이거나 $p > d$이면 정의역이 영가군이므로 양변은 모두 영 준동형이다. $0 \le p \le d$이면 $h_{p-1}$은 $p = 0$일 때 영 준동형이므로 (II)의 $h_{-1}$과 같고, (II)에 의해 양변이 모든 $e_\sigma$($\sigma \in K^{(p)}$)에서 같으므로 사슬군의 (4)에 의해 같다. 따라서 $h$는 [[chain-homotopy|사슬 호모토피]]의 정의의 뜻에서 $f_\#$에서 $g_\#$로의 사슬 호모토피이고, (I)이 진술의 값에 관한 조건이다. $f_\#$와 $g_\#$가 $C(K; R)$에서 $C(L; R)$로의 사슬 사상이라는 것은 단체 사상이 유도하는 사슬 사상의 (4)이다.

**(3)** (2)와 사슬 호모토피의 (1)의 (i)에 의해 $H_p(f_\#) = H_p(g_\#)$이다.

**(4)** (i) 두 변은 $R$-준동형 $C_0(K; R) \to R$이다. 단체 사상이 유도하는 사슬 사상의 (5)에 의해 모든 $v \in V(K)$에서 $(f_\#)_0(e_{\{v\}}) = e_{\{f(v)\}}$이므로 첨가 사상의 정의에 의해 $\varepsilon^L((f_\#)_0(e_{\{v\}})) = 1 = \varepsilon^K(e_{\{v\}})$이다. 사슬군의 (4)에 의해 두 준동형은 같다. 또 첨가 사상을 정한 사슬군의 (4)에 의해 모든 $c \in C_0(K; R)$에서 $\varepsilon^K(c) = \sum_{\sigma \in K^{(0)}} c(\sigma) \cdot 1 = \sum_{\sigma \in K^{(0)}} c(\sigma)$이고 $L$도 같다.

(ii) $K \ne \emptyset$이면 [[simplicial-map|단체 사상]]의 (7)에 의해 $L \ne \emptyset$이다. $x \in \tilde{H}_0(K; R)$이면 첨가 사상과 축약 호몰로지의 (1)의 (ii)에 의해 $x = c + B_0(K; R)$이고 $\varepsilon^K(c) = 0$인 $c \in C_0(K; R)$가 있다. $\partial_0$은 영 준동형이므로 $c$는 $0$-순환이고, 단체 사상이 유도하는 사슬 사상의 (4)에 의해 $H_0(f_\#)(x) = (f_\#)_0(c) + B_0(L; R)$이다. (i)에 의해 $\varepsilon^L((f_\#)_0(c)) = \varepsilon^K(c) = 0$이므로 같은 (1)의 (ii)에 의해 이것은 $\tilde{H}_0(L; R)$의 원소이다. $p \ne 0$이면 $\tilde{H}_p = H_p$이다. 따라서 모든 $p$에서 제한한 함수가 정해지고, $R$-준동형의 제한이므로 $R$-준동형이다. $f$와 $g$가 인접하면 (3)에 의해 $H_p(f_\#) = H_p(g_\#)$이므로 그 제한도 같다.

**(5)** (i) $K$가 빈 복합체이면 단체가 없으므로 조건이 성립한다. $\sigma \in K$이면 $f(\sigma) \cup g(\sigma)$는 $V(L)$의 공집합이 아닌 부분집합이고 $V(L) \in L$이므로 단체 복합체의 정의에 의해 $L$의 단체이다. $V$가 $\mathbb{Z}$의 공집합이 아닌 유한 부분집합이면 $V$ 위의 꽉 찬 단체의 꼭짓점 집합은 $V$이고 $V$는 그 단체이다([[simplicial-complex-examples|단체 복합체의 예]]의 (1)).

(ii) 상수 사상을 $c_y$라 하면 단체 사상의 (7)에 의해 단체 사상이다. $\sigma \in K$이면 $c_y(\sigma) = \{y\}$이고 $f(\sigma) \in L$이므로 뿔 조건에 의해 $f(\sigma) \cup c_y(\sigma) = f(\sigma) \cup \{y\} \in L$이다.
:::

## 예시와 반례

:::example[삼각형의 둘레를 넣는 사상과 한 꼭짓점으로 보내는 사상]
$T$를 $\{0, 1, 2\}$ 위의 꽉 찬 단체, $P$를 그 둘레라 하고, $\iota : P \to T$를 $\{0, 1, 2\}$ 위의 항등함수, $c_0 : P \to T$를 모든 꼭짓점을 $0$으로 보내는 상수 사상이라 합시다. $V(T) = \{0, 1, 2\} \in T$이므로 (5)의 (i)에 의해 $\iota$와 $c_0$은 인접합니다. (2)의 증명의 만들기를 따라가 봅시다. 모든 $\sigma$에서 $\tau_\sigma = \sigma \cup \{0\}$이고 $w_\sigma = 0$입니다.

- $\sigma = \{0\}$이면 $y_\sigma = e_{\{0\}} - e_{\{0\}} = 0$이므로 $h_0(e_{\{0\}}) = 0$입니다.
- $\sigma = \{1\}$이면 $y_\sigma = e_{\{0\}} - e_{\{1\}}$이고, 뿔 연산자는 $e_{\{0\}}$을 $0$으로, $e_{\{1\}}$을 $[0, 1] = e_{\{0,1\}}$로 보내므로 $h_0(e_{\{1\}}) = -e_{\{0,1\}}$입니다. 같은 계산으로 $h_0(e_{\{2\}}) = -e_{\{0,2\}}$입니다.
- $\sigma = \{0, 1\}$이면 $(c_0)_\#$는 이 변에서 퇴화하므로
  $$
  \begin{aligned}
  y_\sigma &= 0 - e_{\{0,1\}} \\
  &\qquad - h_0(e_{\{1\}} - e_{\{0\}}) \\
  &= -e_{\{0,1\}} + e_{\{0,1\}} = 0
  \end{aligned}
  $$
  이고 $h_1(e_{\{0,1\}}) = 0$입니다. 같은 계산으로 $h_1(e_{\{0,2\}}) = 0$입니다.
- $\sigma = \{1, 2\}$이면
  $$
  \begin{aligned}
  y_\sigma &= 0 - e_{\{1,2\}} \\
  &\qquad - h_0(e_{\{2\}} - e_{\{1\}}) \\
  &= -e_{\{1,2\}} + e_{\{0,2\}} - e_{\{0,1\}}
  \end{aligned}
  $$
  입니다. 뿔 연산자는 $0$을 품는 두 변을 $0$으로, $e_{\{1,2\}}$를 $[0, 1, 2] = e_{\{0,1,2\}}$로 보내므로 $h_1(e_{\{1,2\}}) = -e_{\{0,1,2\}}$입니다. 실제로 $\partial_2(-e_{\{0,1,2\}}) = -e_{\{1,2\}} + e_{\{0,2\}} - e_{\{0,1\}} = y_\sigma$입니다.

$1$-순환 $z = e_{\{0,1\}} - e_{\{0,2\}} + e_{\{1,2\}}$에서는 $h_0(\partial_1 z) = h_0(0) = 0$이므로 호모토피 등식이 $((c_0)_\#)_1(z) - (\iota_\#)_1(z) = \partial_2(h_1(z))$, 곧 $0 - z = \partial_2(-e_{\{0,1,2\}})$가 됩니다. 그래서 $H_1(\iota_\#)$는 $H_1((c_0)_\#)$와 같이 영 준동형이고, $z$는 $T$에서 경계입니다.
:::

:::counterexample[삼각형의 둘레에서 항등 사상과 뒤집는 사상은 인접하지 않는다]
$P$를 $\{0, 1, 2\}$ 위의 단체의 둘레, $s$를 $s(0) = 1$, $s(1) = 0$, $s(2) = 2$인 $P$에서 $P$로의 단체 사상이라 합시다. 변 $\sigma = \{1, 2\}$에서 항등 사상의 상은 $\{1, 2\}$, $s$의 상은 $\{0, 2\}$이고 그 합집합 $\{0, 1, 2\}$는 $P$의 단체가 아니므로 둘은 인접하지 않습니다. 실제로 $R = \mathbb{Z}$이면 두 사상이 주는 $H_1$의 준동형도 다릅니다. 위의 $z$에서 단체 사상이 유도하는 사슬 사상의 정의에 의해
$$
\begin{aligned}
(s_\#)_1(z) &= [1, 0] - [1, 2] + [0, 2] \\
&= -e_{\{0,1\}} - e_{\{1,2\}} + e_{\{0,2\}} \\
&= -z
\end{aligned}
$$
이고, [[homology-of-small-complexes|작은 복합체의 호몰로지]]의 (5)에 의해 $B_1(P)$는 영가군입니다. 여기의 $z$는 그 항목의 $z$입니다. $z - (-z) = 2z$는 $\{0, 1\}$에서 값이 $2$이므로 $0$이 아니고, 따라서 $H_1(s_\#)(z + B_1(P)) = -z + B_1(P)$는 $z + B_1(P)$와 다릅니다.
:::

## 확인 질문

:::check[인접하지 않아도 같은 준동형을 줄 수 있는가]
$P$에서 $r(0) = 1$, $r(1) = 2$, $r(2) = 0$인 단체 사상 $r$와 항등 사상은 인접하지 않지만, $R = \mathbb{Z}$에서 $H_1(r_\#)$는 항등함수입니다. 두 사실을 확인해 보세요. 이로부터 (3)의 역에 대하여 무엇을 알 수 있나요?

:::answer
변 $\{0, 1\}$에서 두 상은 $\{0, 1\}$과 $\{1, 2\}$이고 합집합 $\{0, 1, 2\}$는 $P$의 단체가 아니므로 인접하지 않습니다. 단체 사상이 유도하는 사슬 사상의 정의에 의해 $(r_\#)_1(z) = [1, 2] - [1, 0] + [2, 0] = e_{\{1,2\}} + e_{\{0,1\}} - e_{\{0,2\}} = z$입니다. 작은 복합체의 호몰로지의 (5)에 의해 $H_1(P)$의 원소는 모두 $nz + B_1(P)$($n \in \mathbb{Z}$) 꼴이고, $H_1(r_\#)$는 이것을 $(r_\#)_1(nz) + B_1(P) = nz + B_1(P)$로 보내므로 항등함수입니다. 따라서 (3)의 역, 곧 "같은 준동형을 주는 두 단체 사상은 인접한다"는 성립하지 않습니다.
:::
:::

:::check[같은 사상끼리의 사슬 호모토피]
$f = g$일 때 (2)의 증명의 만들기를 따라가면 어떤 $h$가 나오나요?

:::answer
차원 $0$에서 $y_{\{v\}} = e_{\{f(v)\}} - e_{\{f(v)\}} = 0$이므로 $x_{\{v\}} = 0$이고 $h_0 = 0$입니다. 귀납적으로 $h_{p-1} = 0$이면 $y_\sigma = f_\#(e_\sigma) - f_\#(e_\sigma) - 0 = 0$이므로 $h_p = 0$입니다. 따라서 모든 $h_p$가 영 준동형이고, 이것은 [[chain-homotopy|사슬 호모토피]]의 (2)의 첫 문장의 사슬 호모토피입니다.
:::
:::

:::check[인접은 추이적인가]
$K = \{\{0\}\}$을 점 복합체, $L$을 두 변 $\{0, 1\}$, $\{1, 2\}$와 세 꼭짓점으로 이루어진 단체 복합체라 하고, $a, b, c : K \to L$을 $0$을 각각 $0$, $1$, $2$로 보내는 단체 사상이라 합시다. 어느 두 사상이 인접하나요?

:::answer
$K$의 단체는 $\{0\}$ 하나이므로 두 사상이 인접하는 것은 두 상의 합집합이 $L$의 단체일 때입니다. $\{0\} \cup \{1\} = \{0, 1\}$과 $\{1\} \cup \{2\} = \{1, 2\}$는 $L$의 단체이고 $\{0\} \cup \{2\} = \{0, 2\}$는 아닙니다. 따라서 $a$와 $b$, $b$와 $c$는 인접하지만 $a$와 $c$는 인접하지 않으므로, 인접은 추이적이지 않습니다. 그래도 (3)과 등식의 추이성에 의해 $H_p(a_\#) = H_p(b_\#) = H_p(c_\#)$입니다.
:::
:::
