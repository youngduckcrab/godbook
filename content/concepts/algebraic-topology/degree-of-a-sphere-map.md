---
title: 구면 사이 사상의 사상도
title_en: Degree of a Map of Spheres
aliases: [사상도, 구면의 자기 사상의 사상도, degree of a map, Brouwer degree, mapping degree]
kind: definition
field: algebraic-topology
msc: ["55M25", "55N10"]
level: undergrad
summary: n 이 1 이상일 때 단위구면에서 자신으로 가는 연속함수의 사상도를, 십자다면체 모양 복합체를 거쳐 n번째 정수 계수 호몰로지에 유도하는 준동형이 곱하는 정수로 정의한다. 호모토픽한 함수의 사상도는 같고, 합성의 사상도는 곱이며, 구면을 나눈 다른 복합체로 셈해도 같은 수가 나온다. 전사가 아니거나 공으로 연장되는 함수의 사상도는 0이다.
requires: [unit-sphere-in-rn, cross-polytope-complex, homology-of-spheres, sphere-is-not-a-retract-of-ball, induced-homomorphism-of-a-continuous-map, functoriality-for-continuous-maps, homotopy-invariance-of-homology, simplicial-approximation, simplicial-approximation-theorem, subdivision-chain-map, subdivision-preserves-homology, simplicial-map, chain-map-of-a-simplicial-map, geometric-realization, abstract-simplicial-complex, simplicial-complex-examples, ordered-simplex-symbol, simplicial-homology, augmentation-and-reduced-homology, free-module-on-a-finite-set, module, module-homomorphism, field, integral-domain, homotopy-of-maps, homotopy-equivalence, homeomorphism, continuous-map, composition-of-continuous-maps, open-ball, degree-of-a-polynomial, degree-and-handshake-lemma, degree-of-circle-map, integers-modulo-n]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.7 소절 Application: Maps of Spheres and Fixed Point Theorems, and Euler Number, Definition 4.1.31, p.68"
    checked: original
    note: "정의의 근거이다. 출처는 H_n(S^n) 의 두 생성원 가운데 하나를 α 라 하고 f_*(α) = dα 인 정수 d 를 'the degree of f' 라 하며, 다른 생성원 −α 로도 같은 d 가 나온다고 적는다. 이 항목은 구면의 호몰로지를 십자다면체 모양 복합체의 호몰로지로 읽고, 다른 복합체로 읽어도 같은 수라는 것을 (5)로 진술한다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.7 소절, Theorem 4.1.29 와 그 증명, p.68"
    checked: original
    note: "(2), (3), (4), (7)의 근거이다. 출처의 1–4 는 차례로 호모토픽한 함수, 공으로 연장되는 함수, 항등함수, 합성의 사상도이다. 2 의 증명은 포함함수와 합성하면 공의 호몰로지를 지난다는 것이고, 이 항목의 (7)은 공으로 연장되는 함수가 영호모토픽이라는 것을 쓴다. 상수함수의 사상도가 0 이라는 것은 정리 바로 앞 문단에 적혀 있다."
  - ref: blumberg-mandell-quantitative-homotopy
    loc: "4절 Review of Simplicial Approximation, Example 4.9, p.8"
    checked: original
    note: "예시 '삼각형의 둘레의 꼭짓점을 섞는 사상'과 같다. 출처는 단체의 둘레 ∂∆[2] 를 원의 모형으로 보고, 꼭짓점의 짝치환은 사상도가 1 인 원의 자기 사상을, 홀치환은 사상도가 −1 인 자기 사상을 준다고 적는다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.7 소절 첫 문단, p.67; 9.2절 The Fundamental Group, 원의 기본군의 예, p.192; 9.6.1 소절 Definition of Higher Homotopy Groups, π_n(S^n) 에 관한 문단, p.202; 11.1절 Steenrod's Original Motivation, 첫 문단, p.244"
    checked: original
    note: "출처는 네 곳에서 구면의 자기 사상의 호모토피류가 사상도로 분류된다고 적는다. 이 항목은 (2)의 방향, 곧 호모토픽하면 사상도가 같다는 것만 진술한다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
---

:::statement
$n \ge 1$은 정수이다. $\mathbb{S}^n$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것이고, $\operatorname{Oct}_n$, 위상동형사상 $\eta_n : X_{\operatorname{Oct}_n} \to \mathbb{S}^n$, $n$-순환 $z_n$은 [[cross-polytope-complex|십자다면체 모양 복합체]]의 것이다. 단체 복합체는 [[abstract-simplicial-complex|단체 복합체]]의 것, 실현 $X_K$는 [[geometric-realization|기하적 실현]]의 것, $H_n(K; R)$는 [[simplicial-homology|단체 호몰로지]]의 것이고, $H_n^{K,K}(\varphi)$는 [[induced-homomorphism-of-a-continuous-map|연속함수가 유도하는 준동형]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, 정수 $q$와 가군의 원소 $x$에 대한 $q \cdot x$도 그 항목의 것이다. $\mathbb{Z}$-가군에서는 $q \cdot x$를 $qx$로 쓴다. 호모토픽과 영호모토픽은 [[homotopy-of-maps|연속사상의 호모토피]]의 것이고, 위상동형사상은 [[homeomorphism|위상동형사상]]의 것, 호모토피 동치사상과 호모토피 역사상은 [[homotopy-equivalence|호모토피 동치]]의 것이다. 아래에서 $K = \operatorname{Oct}_n$이다.

**사상도.** $f : \mathbb{S}^n \to \mathbb{S}^n$이 [[continuous-map|연속함수]]이면 $\eta_n^{-1} \circ f \circ \eta_n : X_K \to X_K$는 연속이고, 아래 (1)에 의해 모든 $\alpha \in H_n(K; \mathbb{Z})$에서
$$
\begin{aligned}
&H_n^{K,K}(\eta_n^{-1} \circ f \circ \eta_n)(\alpha) \\
&\quad = d\alpha
\end{aligned}
$$
인 정수 $d$가 정확히 하나 있다. 이 $d$를 $f$의 **사상도**(degree)라 한다.

사상도에는 기호를 두지 않는다. $n = 0$일 때는 사상도를 정의하지 않는다. 영어로는 모두 degree 이지만, 사상도는 [[degree-of-a-polynomial|다항식의 차수]], 그래프의 꼭짓점의 차수([[degree-and-handshake-lemma|차수와 악수 보조정리]])와 다른 말이다. 또 [[degree-of-circle-map|원 위 사상의 감는 수와 호모토피 분류]]의 감는 수는 $\mathbb{C}$ 안의 원 $\mathbb{T}$에서 자신으로 가는 연속함수에 대하여 들어올림으로 정의한 수이다. $n = 1$인 사상도와 정의가 다르고, 이 항목은 둘을 잇는 진술을 두지 않는다.

다음이 성립한다. 아래에서 $f, g : \mathbb{S}^n \to \mathbb{S}^n$은 연속함수이고, $f$의 사상도는 $d$, $g$의 사상도는 $d'$이다.

1. (하나로 정해진다) 위의 조건을 만족하는 정수 $d$는 정확히 하나 있다. 그것은 $\alpha = z_n + B_n(K; \mathbb{Z})$ 하나에서 등식을 만족하는 하나뿐인 정수이기도 하다.
2. (호모토피) $f$가 $g$와 호모토픽하면 $d = d'$이다.
3. (항등함수와 전사가 아닌 함수) $\mathbb{S}^n$의 항등함수의 사상도는 $1$이다. $f$가 영호모토픽이거나 전사가 아니면 $d = 0$이다. 특히 상수함수의 사상도는 $0$이다.
4. (합성) $f \circ g$의 사상도는 $dd'$이다. $f$가 호모토피 동치사상이면 $d = 1$이거나 $d = -1$이고, $g$가 $f$의 호모토피 역사상이면 $d' = d$이다. 특히 $f$가 위상동형사상이면 $f^{-1}$의 사상도는 $d$이고 $d = \pm 1$이다.
5. (다른 모형) $L$이 단체 복합체이고 $\theta : X_L \to \mathbb{S}^n$이 위상동형사상이면, 모든 $\alpha \in H_n(L; \mathbb{Z})$에서
   $$
   \begin{aligned}
   &H_n^{L,L}(\theta^{-1} \circ f \circ \theta)(\alpha) \\
   &\quad = d\alpha
   \end{aligned}
   $$
   이다. 거꾸로 $0$이 아닌 어떤 $\alpha \in H_n(L; \mathbb{Z})$와 정수 $m$에서 왼쪽이 $m\alpha$이면 $m = d$이다. 곧 사상도는 어느 $L$과 어느 $\theta$로 셈해도 같다.
6. (단체 근사와 계수) $N \ge 0$이 정수이고 $h$가 $\eta_n^{-1} \circ f \circ \eta_n$의 $N$번 세분한 [[simplicial-approximation|단체 근사]]라 하자. $h_\#$는 [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 것, $\lambda^{K,N}$은 [[subdivision-preserves-homology|무게중심 세분은 호몰로지를 바꾸지 않는다]]의 것이다.
   - (i) 모든 $R$에서, $C_n(K; R)$의 원소로서
     $$
     (h_\#)_n\bigl(\lambda^{K,N}_n(z_n)\bigr) = d \cdot z_n
     $$
     이다. $R = \mathbb{Z}$일 때 왼쪽이 $mz_n$인 정수 $m$은 $d$뿐이다.
   - (ii) 모든 $R$에서, $H_n^{K,K}(\eta_n^{-1} \circ f \circ \eta_n)$은 모든 $x \in H_n(K; R)$를 $d \cdot x$로 보낸다. (5)의 $L$과 $\theta$에 대하여 $H_n^{L,L}(\theta^{-1} \circ f \circ \theta)$도 모든 $x \in H_n(L; R)$를 $d \cdot x$로 보낸다.
7. (공으로 연장되는 함수) $C(0, 1)$이 [[open-ball|열린 공]]에서 정한 $\mathbb{R}^{n+1}$의 닫힌 공이고, 모든 $x \in \mathbb{S}^n$에서 $F(x) = f(x)$인 연속함수 $F : C(0, 1) \to \mathbb{S}^n$이 있으면 $d = 0$이다.
:::

:::english
Let $n \ge 1$, let $K = \operatorname{Oct}_n$ be the cross-polytope complex with its homeomorphism $\eta_n : X_K \to \mathbb{S}^n$ and its $n$-cycle $z_n$. For a continuous map $f : \mathbb{S}^n \to \mathbb{S}^n$ there is exactly one integer $d$ with $H_n^{K,K}(\eta_n^{-1} \circ f \circ \eta_n)(\alpha) = d\alpha$ for all $\alpha \in H_n(K; \mathbb{Z})$. It is called the **degree** of $f$. No symbol is introduced for it, and it is not defined for $n = 0$. It is a different notion from the degree of a polynomial and the degree of a vertex. The winding number of a continuous map of the circle $\mathbb{T} \subseteq \mathbb{C}$ is defined differently, and no statement relating the two is made here.

Let $f, g : \mathbb{S}^n \to \mathbb{S}^n$ be continuous with degrees $d$ and $d'$, and let $R$ be a commutative ring with $1 \ne 0$.

1. (Well defined) There is exactly one such integer $d$. It is also the only integer satisfying the equation for the single class $\alpha = z_n + B_n(K; \mathbb{Z})$.
2. (Homotopy) If $f$ is homotopic to $g$, then $d = d'$.
3. (Identity, non-surjective maps) The identity map of $\mathbb{S}^n$ has degree $1$. If $f$ is null-homotopic or not surjective, then $d = 0$; in particular constant maps have degree $0$.
4. (Composition) $f \circ g$ has degree $dd'$. If $f$ is a homotopy equivalence, then $d = 1$ or $d = -1$, and a homotopy inverse $g$ of $f$ has degree $d' = d$. In particular, if $f$ is a homeomorphism, then $d = \pm 1$ and $f^{-1}$ has degree $d$.
5. (Other models) If $L$ is a simplicial complex and $\theta : X_L \to \mathbb{S}^n$ is a homeomorphism, then $H_n^{L,L}(\theta^{-1} \circ f \circ \theta)(\alpha) = d\alpha$ for all $\alpha \in H_n(L; \mathbb{Z})$. Conversely, if for some nonzero $\alpha \in H_n(L; \mathbb{Z})$ and some integer $m$ the left side is $m\alpha$, then $m = d$.
6. (Simplicial approximations and coefficients) Let $h$ be a simplicial approximation of $\eta_n^{-1} \circ f \circ \eta_n$ after $N \ge 0$ subdivisions.
   - (i) For every $R$, $(h_\#)_n(\lambda^{K,N}_n(z_n)) = d \cdot z_n$ in $C_n(K; R)$. For $R = \mathbb{Z}$, $d$ is the only integer $m$ for which the left side is $m z_n$.
   - (ii) For every $R$, $H_n^{K,K}(\eta_n^{-1} \circ f \circ \eta_n)$ sends every $x \in H_n(K; R)$ to $d \cdot x$, and for $L$, $\theta$ as in (5), $H_n^{L,L}(\theta^{-1} \circ f \circ \theta)$ sends every $x \in H_n(L; R)$ to $d \cdot x$.
7. (Maps extending to the ball) Let $C(0, 1)$ be the closed unit ball of $\mathbb{R}^{n+1}$. If there is a continuous $F : C(0, 1) \to \mathbb{S}^n$ with $F(x) = f(x)$ for all $x \in \mathbb{S}^n$, then $d = 0$.
:::

## 직관

구면 $\mathbb{S}^n$의 $n$번째 호몰로지는 정수 전체의 덧셈군과 같은 꼴이고, 그 군에서 자신으로 가는 준동형은 어떤 정수를 곱하는 것뿐입니다. 그래서 구면에서 자신으로 가는 연속함수마다 정수 하나가 정해집니다. 구면을 자신 위에 덮는 방법을, 방향이 뒤집힌 곳은 음수로 쳐서 센 수라고 생각할 수 있습니다. 항등함수는 한 번 덮으므로 $1$이고, 구면의 한 점이라도 빠뜨리는 함수는 그 자리에서 물러나 한 점으로 모을 수 있으므로 $0$입니다.

정의에는 고른 것이 하나 있습니다. 구면을 십자다면체 모양 복합체로 나눈 것입니다. 다른 복합체로 나누면 호몰로지 군도 달라지고, 두 군 사이의 동형사상은 생성원을 생성원으로 보내거나 그 $-1$배로 보냅니다. 그래도 사상도는 같습니다. 정의역과 공역의 구면을 같은 방법으로 나누므로, 동형사상을 한 번 지나갔다가 거꾸로 돌아오면서 부호가 두 번 나타나 지워지기 때문입니다. (5)가 이것을 말합니다.

(6)은 사상도를 실제로 셈하는 방법입니다. 함수를 단체 사상으로 근사하고, 구면 전체를 한 번 덮는 순환 $z_n$을 잘게 나눈 다음 그 단체 사상으로 옮기면 $z_n$의 정수배가 나옵니다. 그 배수가 사상도입니다.

$n = 1$일 때 사상도와 감는 수가 같다는 것은 뒤의 강의의 [[singular-homology-of-sphere-maps|사상도와 특이 호몰로지]]의 (4)에 있습니다. 거기서는 평면의 단위원 $\mathbb{S}^1$을 $\mathbb{C}$ 안의 원 $\mathbb{T}$로 옮겨 두 수를 견줍니다.

## 증명

:::idea
$H_n(K; \mathbb{Z})$의 원소는 모두 $z_n$의 호몰로지류의 정수배이고 그 정수는 하나뿐이다. (1)은 여기서 나온다. (2)–(5)와 (7)은 유도하는 준동형의 성질을 정수의 등식으로 옮긴 것이다. (6)은 $n$-경계가 $0$뿐이어서 호몰로지류의 등식이 사슬의 등식이 된다는 것과, 두 사슬 사상이 단체 하나를 보내는 식이 모든 계수에서 같다는 것을 쓴다.
:::

:::hint
(5)에서는 $\omega = \theta^{-1} \circ \eta_n$으로 두고 $\theta^{-1} \circ f \circ \theta$를 $\omega$와 $\eta_n^{-1} \circ f \circ \eta_n$으로 적어 보라.
:::

:::hint
(6)에서는 정수 계수의 사슬의 값마다 $R$의 단위원의 그 정수배를 대응시키는 함수를 생각하라. 이 함수와 $(h_\#)_n$, $\lambda^{K,N}_n$을 합성하는 순서를 바꾸어도 되는지 $e_\sigma$에서 확인한다.
:::

:::proof
$K = \operatorname{Oct}_n$이고, 연속함수 $f : \mathbb{S}^n \to \mathbb{S}^n$에 대하여 $f^\eta = \eta_n^{-1} \circ f \circ \eta_n$으로 쓴다(이 증명 안에서만 쓰는 기호이다). $\eta_n$은 [[cross-polytope-complex|십자다면체 모양 복합체]]의 (3)에 의해 위상동형사상이므로 $f^\eta : X_K \to X_K$는 연속이다([[composition-of-continuous-maps|연속함수의 합성 (위상공간)]]의 (1)). $R$ 계수에서 $[z_n] = z_n + B_n(K; R)$로 쓴다. $n \ge 1$이므로 $H_n(K; R) = \tilde{H}_n(K; R)$이고([[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]), 십자다면체 모양 복합체의 (5)에 의해 $B_n(K; R) = \{0\}$이며 $r$을 $r[z_n]$으로 보내는 함수 $R \to H_n(K; R)$는 동형사상이다.

**(1)** $R = \mathbb{Z}$로 둔다. $T = H_n^{K,K}(f^\eta)$라 하면 $T([z_n]) = d[z_n]$인 정수 $d$가 정확히 하나 있다. $\alpha \in H_n(K; \mathbb{Z})$이면 $\alpha = r[z_n]$인 정수 $r$이 있고, $T$는 $\mathbb{Z}$-준동형이므로
$$
\begin{aligned}
T(\alpha) &= rT([z_n]) = rd[z_n] \\
&= d\alpha
\end{aligned}
$$
이다. 따라서 이 $d$는 모든 $\alpha$에서 등식을 만족한다. 모든 $\alpha$에서 등식을 만족하는 정수는 $[z_n]$에서도 만족하므로 $d$뿐이다.

**(2)** [[homotopy-of-maps|연속사상의 호모토피]]의 (3)과 (4)에 의해 $f^\eta$는 $g^\eta$와 호모토픽하다. [[homotopy-invariance-of-homology|유도하는 준동형의 호모토피 불변성]]의 (2)에 의해 두 함수가 유도하는 준동형은 같고, (1)에 의해 $d = d'$이다.

**(3)** $f$가 항등함수이면 $f^\eta$는 $X_K$의 항등함수이고, [[functoriality-for-continuous-maps|연속함수의 합성과 유도하는 준동형]]의 (2)에 의해 항등함수를 유도한다. 따라서 $d = 1$이다. $f$가 영호모토픽이면 연속사상의 호모토피의 (3)과 (4)에 의해 $f^\eta$도 영호모토픽이고, $n \ne 0$이므로 유도하는 준동형의 호모토피 불변성의 (3)의 (i)에 의해 $H_n^{K,K}(f^\eta)$는 영 준동형이다. $0[z_n] = 0$이므로 $d = 0$이다. $f$가 전사가 아니면 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (4)에 의해 영호모토픽이다. 상수함수는 자기 자신과 호모토픽하므로 영호모토픽이다.

**(4)** $(f \circ g)^\eta = f^\eta \circ g^\eta$이므로 연속함수의 합성과 유도하는 준동형의 (1)에 의해, $\alpha \in H_n(K; \mathbb{Z})$에서
$$
\begin{aligned}
&H_n^{K,K}((f \circ g)^\eta)(\alpha) \\
&\quad = H_n^{K,K}(f^\eta)(d'\alpha) \\
&\quad = dd'\alpha
\end{aligned}
$$
이다. 곧 $f \circ g$의 사상도는 $dd'$이다. $f$가 호모토피 동치사상이고 $g$가 그 호모토피 역사상이면 $f \circ g$는 항등함수와 호모토픽하므로 (2)와 (3)에 의해 $dd' = 1$이다. $d$와 $d'$은 $\mathbb{Z}$의 가역원이므로 [[field|가역원과 체]]의 (2)의 (i)에 의해 $1$이거나 $-1$이고, 곱이 $1$이므로 $d' = d$이다. 위상동형사상은 [[homotopy-equivalence|호모토피 동치]]의 (1)에 의해 호모토피 동치사상이고 역함수가 호모토피 역사상이다.

**(5)** $\omega = \theta^{-1} \circ \eta_n : X_K \to X_L$은 위상동형사상이고([[homeomorphism|위상동형사상]]의 (3)) $\theta^{-1} \circ f \circ \theta = \omega \circ f^\eta \circ \omega^{-1}$이다. $S = H_n^{K,L}(\omega)$로 쓰면 연속함수의 합성과 유도하는 준동형의 (3)의 (i)에 의해 $S$는 동형사상이고, 그 (4)에 의해
$$
\begin{aligned}
&H_n^{L,L}(\theta^{-1} \circ f \circ \theta) \\
&\quad = S \circ H_n^{K,K}(f^\eta) \circ S^{-1}
\end{aligned}
$$
이다. $\alpha \in H_n(L; \mathbb{Z})$이면 오른쪽의 $\alpha$에서의 값은 $S(d\,S^{-1}(\alpha)) = d\alpha$이다.

이제 $\alpha \ne 0$이고 왼쪽의 $\alpha$에서의 값이 $m\alpha$라 하자. $(m - d)\alpha = 0$이다. $S^{-1}(\alpha) = r[z_n]$인 정수 $r$이 있고 $\alpha \ne 0$이므로 $r \ne 0$이다. $(m - d)r[z_n] = 0$이므로 $(m - d)r = 0$이고, $\mathbb{Z}$는 정역이므로([[integral-domain|영인자와 정역]]) $m = d$이다.

**(6)** 먼저 계수를 옮기는 함수를 정한다. 단체 복합체 $J$와 정수 $p \ge 0$, $c \in C_p(J; \mathbb{Z})$에 대하여 $s \in J^{(p)}$에서의 값이 $c(s) \cdot 1_R$인 $C_p(J; R)$의 원소를 $\bar{c}$로 쓴다. $1_R$는 $R$의 단위원이다. $(q + q') \cdot 1_R = q \cdot 1_R + q' \cdot 1_R$이므로 $c$를 $\bar{c}$로 보내는 함수는 덧셈군의 준동형이고, $e_s$를 $e_s$로, $-e_s$를 $-e_s$로 보낸다. 정수 $q$에서 $\overline{qc} = q \cdot \bar{c}$이다([[module-homomorphism|가군 준동형과 동형사상]]의 (1)).

$P$와 $Q$가 단체 복합체이고, 계수가 $\mathbb{Z}$인 준동형 $A : C_p(P; \mathbb{Z}) \to C_p(Q; \mathbb{Z})$와 계수가 $R$인 준동형 $A' : C_p(P; R) \to C_p(Q; R)$가 모든 $\sigma \in P^{(p)}$에서 $\overline{A(e_\sigma)} = A'(e_\sigma)$를 만족한다고 하자. $c$를 $\overline{A(c)}$로 보내는 함수와 $A'(\bar{c})$로 보내는 함수는 모두 덧셈군의 준동형이고 $e_\sigma$에서 값이 같다. $C_p(Q; R)$를 덧셈군으로 보아 $\mathbb{Z}$-가군으로 보면 둘은 $\mathbb{Z}$-준동형이므로(가군 준동형과 동형사상의 (7)의 (i)) [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (5)에 의해 같다. 곧 모든 $c \in C_p(P; \mathbb{Z})$에서 $\overline{A(c)} = A'(\bar{c})$이다.

이것을 두 사슬 사상에 쓴다. 단체 복합체 $J$의 세분 사슬 사상은 [[subdivision-chain-map|세분 사슬 사상]]의 (3)에 의해 $e_\sigma$를 $e_{F_w}$에 $1$이나 $-1$을 곱한 것들의 합으로 보내고, 그 부호와 $F_w$는 $R$에 따르지 않는다. 단체 사상이 유도하는 사슬 사상의 정의에 의해 $(h_\#)_n(e_\sigma)$는 $0$이거나 방향 기호이고, 방향 기호가 $e_{h(\sigma)}$와 $-e_{h(\sigma)}$ 가운데 어느 것인지도 $R$에 따르지 않는다([[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]). 따라서 두 사슬 사상은 위의 가정을 만족한다. $\lambda^{K,N}$은 세분 사슬 사상 $N$개의 합성이므로($N = 0$이면 항등 사슬 사상) 차례로 써서, 모든 $c \in C_n(K; \mathbb{Z})$에서
$$
\begin{aligned}
&\overline{(h_\#)_n(\lambda^{K,N}_n(c))} \\
&\quad = (h_\#)_n(\lambda^{K,N}_n(\bar{c}))
\end{aligned}
$$
를 얻는다. 오른쪽은 $R$ 계수에서 셈한 것이다.

(i) $R = \mathbb{Z}$라 하자. [[induced-homomorphism-of-a-continuous-map|연속함수가 유도하는 준동형]]의 (2)에 의해
$$
\begin{aligned}
&H_n^{K,K}(f^\eta)([z_n]) \\
&\quad = (h_\#)_n(\lambda^{K,N}_n(z_n)) \\
&\qquad + B_n(K; \mathbb{Z})
\end{aligned}
$$
이고 왼쪽은 $dz_n + B_n(K; \mathbb{Z})$이다. $B_n(K; \mathbb{Z}) = \{0\}$이므로 $(h_\#)_n(\lambda^{K,N}_n(z_n)) = dz_n$이다. $dz_n = mz_n$이면 $\{1, \dots, n + 1\}$에서의 값을 비교해 $d = m$이다(십자다면체 모양 복합체의 (4)). 일반의 $R$에서는, $z_n$이 방향 기호에 $1$이나 $-1$을 곱한 것들의 합이므로 정수 계수의 $z_n$에 대한 $\overline{z_n}$이 $R$ 계수의 $z_n$이다. 정수 계수의 등식의 양변에 윗줄을 그으면
$$
\begin{aligned}
&(h_\#)_n(\lambda^{K,N}_n(z_n)) \\
&\quad = \overline{dz_n} = d \cdot z_n
\end{aligned}
$$
이다.

(ii) [[simplicial-approximation-theorem|단체 근사 정리]]의 (2)에 의해 $f^\eta$의 단체 근사가 있다. 그 하나에 (i)과 연속함수가 유도하는 준동형의 (2)를 쓰면 $H_n^{K,K}(f^\eta)([z_n]) = d \cdot [z_n]$이다. $x \in H_n(K; R)$이면 $x = r[z_n]$인 $r \in R$가 있고, $r(d \cdot [z_n]) = d \cdot (r[z_n])$이므로([[module|가군]]의 (1)의 (iv)) $x$는 $d \cdot x$로 간다. $L$과 $\theta$에 대해서는 (5)의 $S$를 $R$ 계수로 잡아 $S(d \cdot S^{-1}(x)) = d \cdot x$를 쓴다.

**(7)** [[sphere-is-not-a-retract-of-ball|구면은 공의 수축이 아니다]]의 (2)에서 $n$ 자리에 $n + 1$, $Y$ 자리에 $\mathbb{S}^n$을 두면 $f = F|_{\mathbb{S}^n}$은 영호모토픽이다. (3)에 의해 $d = 0$이다.
:::

## 예시와 반례

:::example[삼각형의 둘레의 꼭짓점을 섞는 사상]
$L$을 $\{1, 2, 3\}$ 위의 단체의 둘레라 하고([[simplicial-complex-examples|단체 복합체의 예]]), $\theta : X_L \to \mathbb{S}^1$을 [[homology-of-spheres|구면의 호몰로지]]의 (4)의 위상동형사상이라 합시다. $\{1, 2, 3\}$의 치환 $\tau$는 $L$에서 $L$로의 단체 사상이고, $f = \theta \circ X_\tau \circ \theta^{-1}$은 $\mathbb{S}^1$에서 자신으로 가는 위상동형사상입니다. 이 $f$의 사상도를 (5)로 구해 봅시다.

$z = [1, 2] + [2, 3] + [3, 1]$은 $L$의 $1$-순환이고, 차원이 $1$이라 $1$-경계는 $0$뿐이므로 $z$의 호몰로지류는 $0$이 아닙니다. $\tau(1) = 2$, $\tau(2) = 3$, $\tau(3) = 1$이면 $(\tau_\#)_1(z) = [2, 3] + [3, 1] + [1, 2] = z$이므로 $f$의 사상도는 $1$입니다. $\tau$가 $1$과 $2$를 맞바꾸고 $3$을 그대로 두면
$$
\begin{aligned}
(\tau_\#)_1(z) &= [2, 1] + [1, 3] + [3, 2] \\
&= -z
\end{aligned}
$$
이므로 사상도는 $-1$입니다. 나머지 치환도 이 둘을 합성해 얻으므로 (4)에 의해, 여섯 치환 가운데 짝치환 셋은 사상도 $1$, 홀치환 셋은 사상도 $-1$인 함수를 줍니다.
:::

:::counterexample[정의역과 공역의 구면을 서로 다른 위상동형사상으로 옮긴 경우]
$r : \mathbb{S}^n \to \mathbb{S}^n$이 첫째 좌표의 부호만 바꾸는 함수이고 $\theta = r \circ \eta_n$이라 합시다. 정의역은 $\eta_n$으로, 공역은 $\theta$로 옮겨 항등함수를 $X_K$에서 $X_K$로의 함수로 적으면 $\theta^{-1} \circ \eta_n = \eta_n^{-1} \circ r^{-1} \circ \eta_n = \eta_n^{-1} \circ r \circ \eta_n$입니다. [[cross-polytope-complex|십자다면체 모양 복합체]]의 (6)의 (ii)와 (iv)에 의해 이것은 $1$과 $-1$만 맞바꾸는 단체 사상의 실현이고, $[z_n]$을 $-[z_n]$으로 보냅니다. 그런데 항등함수의 사상도는 $1$입니다. (5)에서 앞뒤에 같은 $\theta$를 쓰는 것이 필요합니다.
:::

## 확인 질문

:::check[$f \circ f$의 사상도가 $2$인 연속함수 $f : \mathbb{S}^n \to \mathbb{S}^n$이 있습니까?]
없습니다. $f$의 사상도를 $d$라 하면 (4)에 의해 $f \circ f$의 사상도는 $d^2$인데, 제곱해서 $2$가 되는 정수는 없습니다. 같은 까닭으로 $f \circ f$의 사상도는 음수일 수도 없습니다.
:::

:::check[$\mathbb{Z}_2$ 계수의 $n$번째 호몰로지에 유도하는 준동형만 알 때 사상도에 대해 무엇을 알 수 있습니까?]
사상도가 짝수인지 홀수인지만 알 수 있습니다. $R$를 [[integers-modulo-n|법 n의 정수]]의 $\mathbb{Z}_2$로 두면 (6)의 (ii)에 의해 그 준동형은 모든 원소에 $d$를 곱하고, $H_n(K; \mathbb{Z}_2)$에는 $0$과 $[z_n]$ 두 원소가 있습니다. $d$가 짝수이면 영 준동형, 홀수이면 항등함수입니다. 예컨대 사상도가 $1$인 함수와 $-1$인 함수는 구별되지 않습니다.
:::
