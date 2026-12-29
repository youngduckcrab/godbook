---
title: 텐서곱과 준동형 가군의 수반
title_en: Tensor–Hom Adjunction
aliases: [텐서–Hom 수반, 텐서곱에서 나가는 준동형, 텐서곱의 쌍대 가군, tensor-hom adjunction, hom-tensor adjunction, currying for modules]
kind: theorem
field: ring-theory
msc: ["13C05", "18A40"]
level: undergrad
summary: "M ⊗ N 에서 P 로 가는 준동형은 M 에서 준동형의 가군 ModHom(N, P) 로 가는 준동형과 하나씩 짝지어지고, 이 짝짓기는 가군의 동형사상이며 세 가군 모두에 대해 자연스럽다. 두 변수의 함수를 한 변수씩 넣는 것의 가군판이다. 범주의 말로는 N 을 텐서곱하는 함자가 ModHom(N, −) 의 왼쪽 수반이다."
requires: [injective-surjective-bijective, inverse-function, category, functor, categories-of-structures, adjunction, module, module-homomorphism, module-of-homomorphisms, bilinear-map-of-modules, tensor-product-of-modules, tensor-product-of-module-homomorphisms, symmetry-and-associativity-of-tensor-product, currying-adjunction]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Tensor products 절(Section 00CV), Lemma 00DE, algebra.tex:1905–1931; Lemma 00DD 의 첫째 증명, algebra.tex:1945–1950"
    checked: original
    note: "출처는 세 가군에 대하여 두 준동형 가군이 동형이라고 진술하고, 쌍선형사상을 거쳐 서로 짝짓는다. (1)의 증명은 같은 짝짓기를 가군의 쌍선형사상과 텐서곱의 보편 성질에서 읽는다. 출처는 짝짓기가 자연스럽다고 말하고 확인을 적지 않는다. (2)가 그 확인이다. Lemma 00DD 의 첫째 증명은 이 동형에서 N 과의 텐서곱이 N 에서 나가는 준동형의 가군을 만드는 함자의 왼쪽 수반이라고 말한다. (4)는 이것을 집합 𝔘 안에 사본이 주어진 경우에 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $M$, $N$, $P$와 프라임을 붙인 것이 모두 $R$-가군이라 하자. $R$-준동형, 동형사상, 항등함수는 [[module-homomorphism|가군 준동형]]의 것이고, $\operatorname{ModHom}_R$과 $\varphi^*$, $\psi_*$, 쌍대 가군 $M^\vee$는 [[module-of-homomorphisms|준동형의 가군]]의 것이다. 텐서곱은 [[tensor-product-of-modules|가군의 텐서곱]]의 것, 준동형의 텐서곱은 [[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 것이다. 이 항목에서 $\operatorname{ModHom}_R$을 줄여 $\operatorname{ModHom}$으로 쓴다.

1. (짝짓기) $h \in \operatorname{ModHom}(M \otimes_R N, P)$와 $x \in M$에 대하여 $y$에서의 값이 $h(x \otimes y)$인 함수 $N \to P$는 $R$-준동형이고, $x$를 이 준동형으로 보내는 함수를 $\Phi(h) : M \to \operatorname{ModHom}(N, P)$로 쓰면 $\Phi(h)$도 $R$-준동형이다. 곧
   $$
   \Phi(h)(x)(y) = h(x \otimes y)
   $$
   이다. $h$를 $\Phi(h)$로 보내는 함수
   $$
   \begin{aligned}
   \Phi_{M,P} :\ &\operatorname{ModHom}(M \otimes_R N, P) \\
   &\to \operatorname{ModHom}\bigl(M, \\
   &\qquad\quad \operatorname{ModHom}(N, P)\bigr)
   \end{aligned}
   $$
   는 $R$-가군의 동형사상이다. 그 역함수는 $g$를, 모든 $x$, $y$에서 $x \otimes y$를 $g(x)(y)$로 보내는 $R$-준동형으로 보낸다.
2. (자연성) $\varphi : M' \to M$, $\psi : N' \to N$, $\theta : P \to P'$이 $R$-준동형이고 $h \in \operatorname{ModHom}(M \otimes_R N, P)$이면
   $$
   \begin{aligned}
   &\Phi(\theta \circ h \circ (\varphi \otimes \psi)) \\
   &\quad = \theta_* \circ \psi^* \circ \Phi(h) \circ \varphi
   \end{aligned}
   $$
   이다. 왼쪽의 $\Phi$는 $M'$, $N'$, $P'$에 대한 것이고, $\psi^* : \operatorname{ModHom}(N, P) \to \operatorname{ModHom}(N', P)$, $\theta_* : \operatorname{ModHom}(N', P) \to \operatorname{ModHom}(N', P')$이다.
3. (단위와 쌍대단위) 모든 $\alpha$, $y$에서 $\alpha \otimes y$를 $\alpha(y)$로 보내는 $R$-준동형 $\operatorname{ev}_P : \operatorname{ModHom}(N, P) \otimes_R N \to P$가 정확히 하나 있다. $x \in M$을 $y$에서의 값이 $x \otimes y$인 준동형으로 보내는 함수 $\gamma_M : M \to \operatorname{ModHom}(N, M \otimes_R N)$은 $R$-준동형이다. $h \in \operatorname{ModHom}(M \otimes_R N, P)$, $g \in \operatorname{ModHom}(M, \operatorname{ModHom}(N, P))$에 대하여
   $$
   \begin{aligned}
   \Phi_{M,P}(h) &= h_* \circ \gamma_M, \\
   \Phi_{M,P}^{-1}(g) &= \operatorname{ev}_P \circ (g \otimes i_N)
   \end{aligned}
   $$
   이다.
4. ($\mathfrak{U}$ 안에 사본이 주어지면) $\mathfrak{U}$가 집합이고 $\mathscr{M} = \mathbf{Mod}_{R, \mathfrak{U}}$가 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이라 하자. 함수 $T_0, H_0 : \operatorname{Ob}\mathscr{M} \to \operatorname{Ob}\mathscr{M}$과, $M \in \operatorname{Ob}\mathscr{M}$에서의 값 $\alpha_M$이 동형사상 $M \otimes_R N \to T_0(M)$인 함수 $\alpha$, $P \in \operatorname{Ob}\mathscr{M}$에서의 값 $\beta_P$가 동형사상 $\operatorname{ModHom}(N, P) \to H_0(P)$인 함수 $\beta$가 주어졌다고 하자.
   - (i) 사상 $(M', M, \varphi)$를 $(T_0(M'), T_0(M), \alpha_M \circ (\varphi \otimes i_N) \circ \alpha_{M'}^{-1})$로, 사상 $(P, P', \theta)$를 $(H_0(P), H_0(P'), \beta_{P'} \circ \theta_* \circ \beta_P^{-1})$로 보내는 함수를 각각 $T_{\mathrm{Mor}}$, $H_{\mathrm{Mor}}$로 쓰면, $T = (T_0, T_{\mathrm{Mor}})$와 $H = (H_0, H_{\mathrm{Mor}})$는 [[functor|함자]] $\mathscr{M} \to \mathscr{M}$이다.
   - (ii) $(T_0(M), P, k)$에서의 값이 $(M, H_0(P), \beta_P \circ \Phi_{M,P}(k \circ \alpha_M))$인 함수를 $\omega_{M,P}$로 쓰면, $\omega$는 $T$와 $H$ 사이의 [[adjunction|수반]]이다. 따라서 $T \dashv H$이다.
5. (따름)
   - (i) $f \in (M \otimes_R N)^\vee$를 $x$에서의 값이 "$y$를 $f(x \otimes y)$로 보내는 준동형"인 준동형으로 보내는 함수는 동형사상 $(M \otimes_R N)^\vee \to \operatorname{ModHom}(M, N^\vee)$이다.
   - (ii) $H = \operatorname{ModHom}(N, P)$, $H' = \operatorname{ModHom}(M, P)$라 하면 $\operatorname{ModHom}(M, H) \cong \operatorname{ModHom}(N, H')$이다. 왼쪽의 $g$는 $y$에서의 값이 "$x$를 $g(x)(y)$로 보내는 준동형"인 준동형으로 간다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules, and let $M$, $N$, $P$ and the primed letters all be $R$-modules. $R$-homomorphisms, isomorphisms and identity functions are those of module homomorphisms, and $\operatorname{ModHom}_R$, $\varphi^*$, $\psi_*$ and the dual module $M^\vee$ are those of the module of homomorphisms. Tensor products are those of the tensor product of modules, and the tensor product of homomorphisms is that of the tensor product of module homomorphisms. In this entry $\operatorname{ModHom}_R$ is abbreviated to $\operatorname{ModHom}$.

1. (The correspondence) For $h \in \operatorname{ModHom}(M \otimes_R N, P)$ and $x \in M$, the function $N \to P$ with value $h(x \otimes y)$ at $y$ is an $R$-homomorphism, and if $\Phi(h) : M \to \operatorname{ModHom}(N, P)$ denotes the function sending $x$ to this homomorphism, $\Phi(h)$ is also an $R$-homomorphism. That is,
   $$
   \Phi(h)(x)(y) = h(x \otimes y).
   $$
   The function
   $$
   \begin{aligned}
   \Phi_{M,P} :\ &\operatorname{ModHom}(M \otimes_R N, P) \\
   &\to \operatorname{ModHom}\bigl(M, \\
   &\qquad\quad \operatorname{ModHom}(N, P)\bigr)
   \end{aligned}
   $$
   sending $h$ to $\Phi(h)$ is an isomorphism of $R$-modules. Its inverse sends $g$ to the $R$-homomorphism sending $x \otimes y$ to $g(x)(y)$ for all $x$, $y$.
2. (Naturality) If $\varphi : M' \to M$, $\psi : N' \to N$, $\theta : P \to P'$ are $R$-homomorphisms and $h \in \operatorname{ModHom}(M \otimes_R N, P)$, then
   $$
   \begin{aligned}
   &\Phi(\theta \circ h \circ (\varphi \otimes \psi)) \\
   &\quad = \theta_* \circ \psi^* \circ \Phi(h) \circ \varphi.
   \end{aligned}
   $$
   The $\Phi$ on the left is that for $M'$, $N'$, $P'$, and $\psi^* : \operatorname{ModHom}(N, P) \to \operatorname{ModHom}(N', P)$, $\theta_* : \operatorname{ModHom}(N', P) \to \operatorname{ModHom}(N', P')$.
3. (Unit and counit) There is exactly one $R$-homomorphism $\operatorname{ev}_P : \operatorname{ModHom}(N, P) \otimes_R N \to P$ sending $\alpha \otimes y$ to $\alpha(y)$ for all $\alpha$, $y$. The function $\gamma_M : M \to \operatorname{ModHom}(N, M \otimes_R N)$ sending $x \in M$ to the homomorphism with value $x \otimes y$ at $y$ is an $R$-homomorphism. For $h \in \operatorname{ModHom}(M \otimes_R N, P)$ and $g \in \operatorname{ModHom}(M, \operatorname{ModHom}(N, P))$,
   $$
   \begin{aligned}
   \Phi_{M,P}(h) &= h_* \circ \gamma_M, \\
   \Phi_{M,P}^{-1}(g) &= \operatorname{ev}_P \circ (g \otimes i_N).
   \end{aligned}
   $$
4. (When copies inside $\mathfrak{U}$ are given) Let $\mathfrak{U}$ be a set and let $\mathscr{M} = \mathbf{Mod}_{R, \mathfrak{U}}$ be that of the categories of sets, groups and topological spaces. Suppose we are given functions $T_0, H_0 : \operatorname{Ob}\mathscr{M} \to \operatorname{Ob}\mathscr{M}$, a function $\alpha$ whose value $\alpha_M$ at $M \in \operatorname{Ob}\mathscr{M}$ is an isomorphism $M \otimes_R N \to T_0(M)$, and a function $\beta$ whose value $\beta_P$ at $P \in \operatorname{Ob}\mathscr{M}$ is an isomorphism $\operatorname{ModHom}(N, P) \to H_0(P)$.
   - (i) Write $T_{\mathrm{Mor}}$ for the function sending a morphism $(M', M, \varphi)$ to $(T_0(M'), T_0(M), \alpha_M \circ (\varphi \otimes i_N) \circ \alpha_{M'}^{-1})$ and $H_{\mathrm{Mor}}$ for the function sending a morphism $(P, P', \theta)$ to $(H_0(P), H_0(P'), \beta_{P'} \circ \theta_* \circ \beta_P^{-1})$. Then $T = (T_0, T_{\mathrm{Mor}})$ and $H = (H_0, H_{\mathrm{Mor}})$ are functors $\mathscr{M} \to \mathscr{M}$.
   - (ii) Write $\omega_{M,P}$ for the function whose value at $(T_0(M), P, k)$ is $(M, H_0(P), \beta_P \circ \Phi_{M,P}(k \circ \alpha_M))$. Then $\omega$ is an adjunction between $T$ and $H$. Hence $T \dashv H$.
5. (Consequences)
   - (i) The function sending $f \in (M \otimes_R N)^\vee$ to the homomorphism whose value at $x$ is "the homomorphism sending $y$ to $f(x \otimes y)$" is an isomorphism $(M \otimes_R N)^\vee \to \operatorname{ModHom}(M, N^\vee)$.
   - (ii) If $H = \operatorname{ModHom}(N, P)$ and $H' = \operatorname{ModHom}(M, P)$, then $\operatorname{ModHom}(M, H) \cong \operatorname{ModHom}(N, H')$. An element $g$ of the left side goes to the homomorphism whose value at $y$ is "the homomorphism sending $x$ to $g(x)(y)$".
:::

## 직관

두 변수의 함수 $k(a, b)$는 $a$를 먼저 넣으면 $b$의 함수가 됩니다. 집합에서는 이것이 $A \times B$에서 $C$로 가는 함수와, $A$에서 "$B$에서 $C$로 가는 함수의 집합"으로 가는 함수를 하나씩 짝짓습니다([[currying-adjunction|곱집합과 함수 집합의 수반]]). 가군에서는 두 변수의 함수가 쌍선형사상이고, 쌍선형사상을 준동형으로 바꾸어 주는 것이 텐서곱입니다. 그래서 곱집합의 자리에 텐서곱이, 함수 집합의 자리에 준동형의 가군이 들어갑니다.

이 짝짓기의 쓸모는 텐서곱에 관한 물음을 준동형에 관한 물음으로 바꾸는 데 있습니다. $M \otimes_R N$의 원소는 다루기 어렵지만 거기서 나가는 준동형은 $M$에서 나가는 준동형으로 읽을 수 있습니다. 자연성은 이 바꾸기가 $M$, $N$, $P$ 사이의 준동형과 맞물린다는 뜻이고, 그래서 완전열과 같은 그림을 통째로 옮길 수 있습니다.

## 증명

:::idea
쌍선형사상을 가운데 두고 앞서 증명한 두 동형사상을 잇는다. 자연성과 (3)은 $(x, y)$에서의 값을 비교하면 된다.
:::

:::hint
$M \otimes_R N$에서 $P$로 가는 준동형과 $M$에서 $\operatorname{ModHom}(N, P)$로 가는 준동형은 각각 어떤 쌍선형사상 $M \times N \to P$와 짝지어지는가?
:::

:::hint
(4)에서는 $\alpha_M$과 $\beta_P$가 이웃한 역함수와 지워진다. 남는 등식은 (2)에서 $\psi = i_N$인 경우이다.
:::

:::proof
**(1)** 가군의 텐서곱의 (4)에 의해 $h$를 $(x, y)$에서의 값이 $h(x \otimes y)$인 쌍선형사상으로 보내는 함수는 $\operatorname{ModHom}(M \otimes_R N, P)$에서 쌍선형사상의 가군 $\operatorname{Bil}_R(M \times N, P)$로의 동형사상이다. [[bilinear-map-of-modules|가군의 쌍선형사상]]의 (2)의 (ii)에 의해 $\beta$를, $x$에서의 값이 "$y$를 $\beta(x, y)$로 보내는 준동형"인 준동형으로 보내는 함수는 $\operatorname{Bil}_R(M \times N, P)$에서 $\operatorname{ModHom}(M, \operatorname{ModHom}(N, P))$로의 동형사상이다. $\Phi_{M,P}$는 이 둘의 합성이다. 역함수는 두 역함수의 합성이므로 $g$를 먼저 $(x, y)$에서의 값이 $g(x)(y)$인 쌍선형사상으로, 다음에 그것이 정하는 준동형으로 보낸다.

**(2)** $x' \in M'$, $y' \in N'$에서 두 쪽의 값은 모두
$$
\theta\bigl(h(\varphi(x') \otimes \psi(y'))\bigr)
$$
이다. 왼쪽은 준동형의 텐서곱의 정의에서, 오른쪽은 $(\theta_* \circ \psi^*)(\Phi(h)(\varphi(x'))) = \theta \circ \Phi(h)(\varphi(x')) \circ \psi$에서 나온다.

**(3)** $\operatorname{ev}_P = \Phi_{\operatorname{ModHom}(N, P), P}^{-1}(i_{\operatorname{ModHom}(N, P)})$이고 $\gamma_M = \Phi_{M, M \otimes_R N}(i_{M \otimes_R N})$이다. 따라서 (1)에 의해 진술의 준동형이고, $\operatorname{ev}_P$는 순수 텐서에서의 값으로 하나로 정해진다. (2)에서 $h$를 $i_{M \otimes_R N}$으로, $\theta$를 $h$로, $\varphi$와 $\psi$를 항등함수로 두면 첫 식을 얻는다. 둘째 식의 오른쪽은 $x \otimes y$를 $\operatorname{ev}_P(g(x) \otimes y) = g(x)(y)$로 보내므로 (1)에 의해 $\Phi_{M,P}^{-1}(g)$이다.

**(4)** 집합·군·위상공간의 범주의 (1)에 의해 $\mathscr{M}$은 [[category|범주]]이다. 그 사상 $M \to P$는 $\varphi : M \to P$가 $R$-준동형인 세쌍 $(M, P, \varphi)$이고, 합성은 함수의 합성이다.

(i) 준동형의 텐서곱의 (2)에 의해 $i_M \otimes i_N$은 항등함수이고 $(\varphi \circ \varphi') \otimes i_N = (\varphi \otimes i_N) \circ (\varphi' \otimes i_N)$이다. 합성에서 이웃한 $\alpha_M^{-1} \circ \alpha_M$이 지워지므로 $T$는 항등사상과 합성을 지킨다. 준동형의 가군의 (2)의 (ii)에 의해 $(i_P)_*$는 항등함수이고 $(\theta' \circ \theta)_* = \theta'_* \circ \theta_*$이므로 $H$도 그렇다.

(ii) $\alpha_M$이 동형사상이므로 $k$를 $k \circ \alpha_M$으로 보내는 함수는 $\operatorname{ModHom}(T_0(M), P)$에서 $\operatorname{ModHom}(M \otimes_R N, P)$로의 [[injective-surjective-bijective|전단사]]이고, $\beta_P$가 동형사상이므로 $g$를 $\beta_P \circ g$로 보내는 함수도 전단사이다. (1)과 합하면 $\omega_{M,P}$는 전단사이다. $\varphi : M' \to M$, $k : T_0(M) \to P$, $\theta : P \to P'$이 $R$-준동형이라 하자. (2)에서 $\psi = i_N$으로 두면
$$
\begin{aligned}
&\beta_{P'} \circ \Phi\bigl(\theta \circ k \circ \alpha_M \circ (\varphi \otimes i_N)\bigr) \\
&\quad = \beta_{P'} \circ \theta_* \circ \Phi(k \circ \alpha_M) \circ \varphi \\
&\quad = (\beta_{P'} \circ \theta_* \circ \beta_P^{-1}) \\
&\qquad \circ \bigl(\beta_P \circ \Phi(k \circ \alpha_M)\bigr) \circ \varphi
\end{aligned}
$$
이다. $\alpha_M \circ (\varphi \otimes i_N) = \bigl(\alpha_M \circ (\varphi \otimes i_N) \circ \alpha_{M'}^{-1}\bigr) \circ \alpha_{M'}$이므로 첫 줄은 $k$와 $T$, $\theta$의 합성에서 얻은 $\omega_{M',P'}$의 값의 셋째 성분이고, 마지막 줄은 $H$가 $\theta$에서 갖는 값, $\omega_{M,P}$의 값, $\varphi$의 합성의 셋째 성분이다. 수반 함자의 (3)에 의해 $\omega$는 $T$와 $H$ 사이의 수반이다.

**(5)** (i)은 (1)에서 $P = R$인 경우이다. (ii) [[symmetry-and-associativity-of-tensor-product|텐서곱의 교환과 결합]]의 (1)의 동형사상 $c_{N,M} : N \otimes_R M \to M \otimes_R N$에 대하여 $h$를 $h \circ c_{N,M}$으로 보내는 함수는 준동형의 가군의 (2)의 (ii)에 의해 동형사상 $\operatorname{ModHom}(M \otimes_R N, P) \to \operatorname{ModHom}(N \otimes_R M, P)$이다. 이것의 앞뒤에 (1)의 동형사상과 그 [[inverse-function|역함수]]를 합성한다. $g$에 대응하는 $h$는 $x \otimes y$를 $g(x)(y)$로 보내므로, $h \circ c_{N,M}$은 $y \otimes x$를 $g(x)(y)$로 보낸다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_m \otimes_{\mathbb{Z}} \mathbb{Z}_n$에서 나가는 준동형]
$P$가 $\mathbb{Z}$-가군이면 (1)에 의해 $\operatorname{ModHom}(\mathbb{Z}_m \otimes_{\mathbb{Z}} \mathbb{Z}_n, P)$는 $\mathbb{Z}_m$에서 $\operatorname{ModHom}(\mathbb{Z}_n, P)$로 가는 준동형의 가군입니다. $\mathbb{Z}_n$에서 $P$로 가는 준동형은 $[1]$의 값으로 정해지고, 그 값은 $ny = 0$인 $y \in P$입니다. 다시 $\mathbb{Z}_m$에서 나가는 준동형은 그 가운데 $my = 0$인 것 하나로 정해집니다. 결국 $my = ny = 0$인 $y \in P$와 하나씩 짝지어집니다. $m$과 $n$이 서로소이면 이런 $y$는 $0$뿐이고, 텐서곱이 영가군이라는 것과 맞습니다.
:::

:::example[쌍선형 범함수와 행렬]
$M = R^m$, $N = R^n$이고 $m$, $n$이 자연수이면 (5)의 (i)은 $(R^m \otimes_R R^n)^\vee \cong \operatorname{ModHom}(R^m, (R^n)^\vee)$입니다. 왼쪽의 원소는 $e_i \otimes e_j$에서의 값 $f_{ij}$로 정해지고, 오른쪽의 원소는 $e_i$를 $e_j$에서의 값이 $f_{ij}$인 준동형으로 보냅니다. 한 장의 표 $(f_{ij})$를 왼쪽에서는 한꺼번에, 오른쪽에서는 한 행씩 읽는 셈입니다.
:::

:::counterexample[텐서곱을 준동형 가군의 안으로 옮길 수는 없다]
$\alpha \otimes z$를, $x$를 $\alpha(x) \otimes z$로 보내는 준동형으로 보내는 $R$-준동형 $\operatorname{ModHom}(M, N) \otimes_R P \to \operatorname{ModHom}(M, N \otimes_R P)$가 있습니다. (1)과 모양이 비슷하지만 이것은 동형사상이 아닐 수 있습니다. $R = \mathbb{Z}$, $M = P = \mathbb{Z}_2$, $N = \mathbb{Z}$이면 $\operatorname{ModHom}(\mathbb{Z}_2, \mathbb{Z})$가 영가군이므로 왼쪽은 영가군이고, 오른쪽은 $\operatorname{ModHom}(\mathbb{Z}_2, \mathbb{Z}_2)$와 동형이어서 영가군이 아닙니다.
:::

## 확인 질문

:::check[$g : M \to \operatorname{ModHom}(N, P)$가 준동형일 때, $\Phi^{-1}(g)$를 만들면서 확인할 것은 무엇인가?]
$(x, y)$에서의 값이 $g(x)(y)$인 함수가 쌍선형이라는 것입니다. $y$에 대한 선형성은 $g(x)$가 준동형이라는 데서, $x$에 대한 선형성은 $g$가 준동형이고 $\operatorname{ModHom}(N, P)$의 연산이 점마다 정해진다는 데서 나옵니다. 그다음은 텐서곱의 보편 성질이 맡습니다.
:::

:::check[$N = R$이면 (1)은 무엇을 말하는가?]
$M \otimes_R R \cong M$이고 $\operatorname{ModHom}(R, P) \cong P$이므로 양쪽이 모두 $\operatorname{ModHom}(M, P)$와 동형입니다. $h$에 대응하는 $M \to P$는 $x$를 $h(x \otimes 1)$로 보내는 준동형입니다.
:::
