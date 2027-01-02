---
title: 최고 차수의 코호몰로지와 사상의 차수
title_en: "Top Cohomology and the Degree of a Map"
aliases: ["최고차 드람 코호몰로지", "적분으로 정한 차수", "고유 사상의 차수", "top-degree cohomology", "degree of a proper map", "mapping degree by integration"]
kind: theorem
field: differential-geometry
msc: ["58A12", "55M25", "57R35"]
level: grad
summary: "연결된 다양체의 최고 차수 콤팩트 받침 코호몰로지가, 방향을 줄 수 있으면 적분으로 정해지는 1차원이고 줄 수 없으면 0임을 증명한다. 이것으로 고유 사상의 차수를 적분의 비로 정의하고, 정칙값의 역상을 부호를 붙여 센 수와 같다는 것과 브라우어 차수와의 일치를 보인다."
requires: [abstract-smooth-manifold, smooth-map-between-abstract-manifolds, differential-and-curves, abstract-oriented-manifold, abstract-manifold-with-boundary, smooth-orientation-double-cover, differential-form-on-a-manifold, exterior-derivative-on-a-manifold, integral-of-a-form-on-a-manifold, smooth-partition-of-unity-on-a-manifold, de-rham-cohomology, homotopy-invariance-of-de-rham-cohomology, compactly-supported-cohomology, de-rham-poincare-duality, submanifold-of-an-abstract-manifold, embedded-and-abstract-manifolds-agree, whitney-embedding-theorem, sard-theorem-for-manifolds, brouwer-degree, de-rham-cohomology-of-spheres, cohomology-of-a-finite-quotient, connected-space]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "6장 Top cohomology, Poincare duality, and degree, 2절 Computing the top cohomology of compact manifolds, Theorem 2.1, p.52–53; 4절 Degrees of mappings, Theorem 4.1, p.56"
    checked: original
    note: "(3)은 Theorem 2.1이다. 출처는 콤팩트한 경우에 범프 형식을 차트의 사슬을 따라 옮기고, 방향을 줄 수 없으면 사슬을 한 바퀴 돌려 부호를 뒤집는다. 이 항목의 (1)은 사슬 대신 연결성을, (2)는 방향 두 겹 피복을 쓴다. 적분으로 정한 차수와 역상을 센 차수의 일치는 Theorem 4.1이고, 호모토픽인 사상의 차수가 같다는 (5)의 (iv)도 p.56에 있다."
  - ref: rossetti-differentiable-manifolds
    loc: "Compactly Supported Cohomology, Differentiable Manifolds.tex:3444–3619; Poincaré Duality, Differentiable Manifolds.tex:3623–3652"
    checked: original
    note: "범프 형식과 그것을 사슬로 옮기는 논법은 3444–3469행, 최고 차수의 코호몰로지는 3480–3507행, 방향을 줄 수 없는 경우는 3528–3541행이다. 사상의 차수는 3580–3585행에서 정하고, 정칙값의 역상으로 세는 것은 3611–3619행이다. 콤팩트하지 않고 방향이 있는 경우의 (1)은 3548행에 사실로 적혀 있다. 예시 '원의 거듭제곱'은 3598–3605행의 예와 같은 대상이고, 예시 '구면에서 원환면으로'의 2차원인 경우는 3623–3652행의 예와 같은 대상이다."
  - ref: benedetti-differential-topology
    loc: "12.5, p. 218–219"
    checked: original
    note: "콤팩트한 다양체의 차수를 보르디즘으로 정하고 역상의 부호를 더한 것으로 푼다. 합성, 전사가 아닐 때, 호모토피에 관한 성질의 목록이 (5)와 겹치고, p. 219의 원의 거듭제곱은 예시 '원의 거듭제곱'과 같은 대상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
방향과 미분의 부호 $\operatorname{sgn} d_pf$는 [[abstract-oriented-manifold|추상 다양체의 방향과 부피형식]], 적분은 [[integral-of-a-form-on-a-manifold|다양체 위의 적분]], $H^k$는 [[de-rham-cohomology|드람 코호몰로지]], $H^k_c$와 류 $[\omega]_c$는 [[compactly-supported-cohomology|콤팩트 받침 코호몰로지]], 고유 사상은 [[smooth-partition-of-unity-on-a-manifold|다양체의 매끄러운 단위분할]], 정칙값은 [[submanifold-of-an-abstract-manifold|부분다양체와 잠긴 부분다양체]]의 것이다. 다양체에는 경계가 없다. $n \ge 0$은 정수이고 $N$은 공집합이 아닌 [[connected-space|연결]] $n$차원 [[abstract-smooth-manifold|매끄러운 다양체]]이다. 다음이 성립한다.

1. (방향이 있을 때) $N$에 방향이 있으면 $\int_N : H^n_c(N) \to \mathbb{R}$는 동형사상이다. 곧 $\omega \in \Omega^n_c(N)$이 $\omega = d\eta$, $\eta \in \Omega^{n-1}_c(N)$의 꼴인 것은 정확히 $\int_N \omega = 0$일 때이다.
2. (방향을 줄 수 없을 때) $N$에 방향을 줄 수 없으면 $H^n_c(N) = \{0\}$이다.
3. (콤팩트할 때) $N$이 콤팩트하면 $H^n(N)$은 $N$에 방향을 줄 수 있을 때 $1$차원이고, 줄 수 없을 때 $\{0\}$이다.

**차수.** 이제 $N$에 방향이 있고, $M$은 방향이 있는 $n$차원 다양체이며 $f : M \to N$은 매끄러운 고유 사상이라 하자. $M$은 연결이 아니어도 되고 공집합이어도 된다. $M$이 콤팩트하면 모든 매끄러운 $f$가 고유 사상이다.

4. (차수의 정의) 다음이 성립한다.
   - (i) 모든 $\omega \in \Omega^n_c(N)$에서
     $$
     \int_M f^*\omega = \deg f \cdot \int_N \omega
     $$
     인 실수 $\deg f$가 꼭 하나 있다. 이것을 $f$의 **차수**(degree)라 한다.
   - (ii) $f$의 정칙값이 있다. $y \in N$이 $f$의 정칙값이면 $f^{-1}(\{y\})$는 유한집합이고
     $$
     \deg f = \sum_{x \in f^{-1}(\{y\})} \operatorname{sgn} d_xf
     $$
     이다. 공집합 위의 합은 $0$이다. 따라서 $\deg f$는 정수이다.
   - (iii) $M$이 콤팩트하고, $M'$과 $N'$이 [[embedded-and-abstract-manifolds-agree|ℝᴺ 안의 다양체]]의 뜻의 방향이 있는 다양체이며 $h : M \to M'$과 $g : N \to N'$이 방향을 지키는 미분동형이면, $\deg f$는 $g \circ f \circ h^{-1} : M' \to N'$의 [[brouwer-degree|브라우어 차수]]와 같다. 그런 $M'$, $N'$, $h$, $g$는 늘 있다.
5. (성질)
   - (i) $M$이 공집합이 아니고 연결이며 $L$이 방향이 있는 $n$차원 다양체이고 $g : L \to M$이 매끄러운 고유 사상이면 $\deg(f \circ g) = \deg f \cdot \deg g$이다.
   - (ii) $f$가 전사가 아니면 $\deg f = 0$이다.
   - (iii) $f$가 방향을 지키는 국소 미분동형이고 모든 섬유의 원소가 $r$개이면 $\deg f = r$이다. 방향을 뒤집으면 $-r$이다.
   - (iv) $M$이 콤팩트하고 $f_0, f_1 : M \to N$이 [[homotopy-invariance-of-de-rham-cohomology|매끄럽게 호모토픽]]이면 $\deg f_0 = \deg f_1$이다.
6. (차수가 $0$이 아니면) $M$과 $N$이 콤팩트하고 $\deg f \ne 0$이면 모든 $k$에서 $f^* : H^k(N) \to H^k(M)$은 단사이다. 따라서 $\dim H^k(N) \le \dim H^k(M)$이다.
:::

:::english
Let $N$ be a nonempty connected $n$-manifold without boundary.

1. If $N$ is oriented, $\int_N : H^n_c(N) \to \mathbb{R}$ is an isomorphism.
2. If $N$ is not orientable, $H^n_c(N) = \{0\}$.
3. If $N$ is compact, $\dim H^n(N)$ is $1$ or $0$ according as $N$ is orientable or not.

Let $N$ be oriented, $M$ an oriented $n$-manifold and $f : M \to N$ smooth and proper.

4. (Degree) There is a unique real number $\deg f$ with $\int_M f^*\omega = \deg f \int_N \omega$ for all $\omega \in \Omega^n_c(N)$. Regular values exist, and $\deg f = \sum_{x \in f^{-1}(y)} \operatorname{sgn} d_xf$ for every regular value $y$, so $\deg f$ is an integer. For compact $M$ it agrees with the Brouwer degree after embedding $M$ and $N$ in Euclidean spaces.
5. (Properties) $\deg(f \circ g) = \deg f \deg g$ for connected $M$. If $f$ is not onto, $\deg f = 0$. An orientation-preserving local diffeomorphism with fibers of $r$ points has degree $r$. For compact $M$ the degree is invariant under smooth homotopy.
6. If $M$ and $N$ are compact and $\deg f \ne 0$, then $f^* : H^k(N) \to H^k(M)$ is injective for all $k$.
:::

## 직관

최고 차수의 형식은 다양체 위에 부호를 붙여 뿌린 질량으로 볼 수 있습니다. 그것이 콤팩트 받침의 형식의 외미분이라는 것은, 밖으로 흘려 보내지 않고 질량을 옮겨 모두 지울 수 있다는 뜻입니다. 작은 공 안에서는 총량만 같으면 질량을 마음대로 옮길 수 있습니다. 공이 겹치며 이어지므로 연결된 다양체에서는 한 공에서 다른 공으로 질량을 모두 실어 나를 수 있고, 남는 정보는 총량뿐입니다. 이것이 (1)입니다.

방향을 줄 수 없는 다양체에서는 질량을 싣고 방향이 뒤집히는 길을 한 바퀴 돌면 부호가 바뀌어 돌아옵니다. 자기 자신의 음수와 같은 류는 $0$입니다. 증명은 길을 고르는 대신 방향 두 겹 피복 위로 올라가서 합니다. 거기에서는 위층과 아래층의 질량이 부호가 반대여서 총량이 $0$입니다.

(4)의 차수는 $f$가 $N$을 몇 번 덮는지를 부호를 붙여 센 수입니다. 한 점 둘레에 몰린 형식으로 재면 역상의 개수가 되고, 넓게 퍼진 형식으로 재면 적분의 비가 됩니다. 어떻게 재도 답이 같다는 것이 (1)입니다.

## 증명

:::idea
(1)은 "작은 공에 든 모든 형식이 정해 둔 범프 형식의 배수와 같은 류이다"라는 성질이 열려 있고 닫혀 있다는 것으로 보인다. (2)는 두 겹 피복에서 (1)로 얻은 원시형식을 두 층에 걸쳐 평균 내어 내려보낸다. (4)는 정칙값 둘레에 몰린 형식을 쓴다.
:::

:::hint
(1)에서 공 $B$와 $B'$이 만나면 둘의 교집합 안에 받침이 있고 적분이 $1$인 형식 하나가 두 공의 형식을 이어 준다.
:::

:::hint
(2)에서 $\pi \circ \tau = \pi$이고 $\tau$가 방향을 뒤집으면 $\int \pi^*\omega$는 얼마인가?
:::

:::proof
**(1).** $n = 0$이면 $N$은 한 점이고 적분은 그 점에서의 값에 $1$이나 $-1$을 곱한 것이므로 분명하다. $n \ge 1$이라 하자. 공집합이 아닌 열린집합 $P \subseteq N$마다 받침이 $P$에 포함되는 콤팩트 집합이고 적분이 $1$인 $n$-형식이 있다. 양의 부피형식에 [[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 (6)의 함수를 곱하면 적분이 양수이기 때문이다. 그런 $\omega_0$을 하나 정하고 $c_0 = [\omega_0]_c$라 한다.

$p \in N$에 대하여 다음을 만족하는 열린집합 $B$가 있을 때 $p \in G$라 하자. $p \in B$이고, $B$는 $\mathbb{R}^n$의 볼록 열린집합과 미분동형이며, 받침이 $B$에 포함되는 모든 $\omega \in \Omega^n_c(N)$에서 $[\omega]_c = \bigl(\int_N \omega\bigr)c_0$이다. $G$는 열린집합이다.

받침이 모두 같은 좌표 공 $B$에 포함되는 $\omega$, $\omega_1 \in \Omega^n_c(N)$에서 $\int \omega_1 = 1$이면
$$
[\omega]_c = \Bigl(\int_N \omega\Bigr)[\omega_1]_c \qquad (\ast)
$$
이다. $\omega - \bigl(\int \omega\bigr)\omega_1$의 적분이 $0$이므로 콤팩트 받침 코호몰로지의 (4)에 의해 $B$에서 콤팩트 받침의 형식의 외미분이고, 그것을 $N$으로 늘리면 되기 때문이다. $\omega_0$의 받침을 처음부터 한 좌표 공 $B_0$ 안에 잡으면 $(\ast)$에 의해 $B_0 \subseteq G$이므로 $G \ne \emptyset$이다.

$G$가 닫혀 있음을 보이자. $p \in \overline{G}$이고 $B$가 $p$를 품는 좌표 공이라 하자. $q \in B \cap G$를 잡고 $q$에 대한 정의의 열린집합을 $B'$이라 하자. 받침이 $B \cap B'$에 포함되고 적분이 $1$인 $\omega_1$을 잡으면 $B'$의 성질에 의해 $[\omega_1]_c = c_0$이고, $(\ast)$에 의해 받침이 $B$에 포함되는 모든 $\omega$에서 $[\omega]_c = \bigl(\int \omega\bigr)c_0$이다. 그러므로 $p \in G$이다. $N$이 연결이므로 $G = N$이다.

$\omega \in \Omega^n_c(N)$이 아무 형식이라 하자. $\operatorname{supp} \omega$를 $G$의 정의에 나오는 열린집합 $B_1, \dots, B_r$로 덮고, $N - \operatorname{supp} \omega$와 함께 이들에 딸린 매끄러운 단위분할 $\sigma_0, \sigma_1, \dots, \sigma_r$를 단위분할의 (2)의 (ii)로 잡는다. $\sigma_0\omega = 0$이고 $i \ge 1$이면 $\sigma_i\omega$의 받침은 $B_i$에 포함되는 콤팩트 집합이므로
$$
\begin{aligned}
[\omega]_c &= \sum_{i=1}^{r} [\sigma_i\omega]_c \\
&= \sum_{i=1}^{r} \Bigl(\int_N \sigma_i\omega\Bigr)c_0 \\
&= \Bigl(\int_N \omega\Bigr)c_0
\end{aligned}
$$
이다. 그래서 적분이 $0$인 류는 $0$이고, $\int c_0 = 1$이므로 적분은 전사이다.

**(2).** $0$차원 다양체에는 방향이 있으므로 $n \ge 1$이다. $\pi : \widetilde N \to N$을 [[smooth-orientation-double-cover|방향 두 겹 피복]], $\tau$를 두 층을 바꾸는 미분동형이라 하고 $\widetilde N$에 표준 방향을 준다. 그 항목의 (3)에 의해 $\widetilde N$은 공집합이 아닌 연결 다양체이고, (1)의 (iii)에 의해 $\tau$는 방향을 뒤집는다.

$\pi$는 고유 사상이다. 차트 $(U, x)$와 $C(c, r) \subseteq x(U)$에 대하여 $x^{-1}(C(c, r))$의 역상은 두 판 $U^{x,1}$, $U^{x,-1}$에 든 그 복사 둘이므로 콤팩트하다. 콤팩트 집합 $C \subseteq N$은 이런 집합 유한 개로 덮이고, $\pi^{-1}(C)$는 그 역상들의 합집합의 닫힌 부분집합이므로 콤팩트하다.

$\omega \in \Omega^n_c(N)$이라 하자. $\pi^*\omega \in \Omega^n_c(\widetilde N)$이고 $\pi \circ \tau = \pi$이므로 $\tau^*\pi^*\omega = \pi^*\omega$이다. 다양체 위의 적분의 (2)의 (ii)에 의해
$$
\int_{\widetilde N} \pi^*\omega = -\int_{\widetilde N} \tau^*\pi^*\omega = -\int_{\widetilde N} \pi^*\omega
$$
이므로 이 적분은 $0$이다. (1)에 의해 $\pi^*\omega = d\eta$인 $\eta \in \Omega^{n-1}_c(\widetilde N)$이 있다. $\bar\eta = \frac{1}{2}(\eta + \tau^*\eta)$라 하면 $\tau^*\bar\eta = \bar\eta$이고 $d\bar\eta = \frac{1}{2}(\pi^*\omega + \tau^*\pi^*\omega) = \pi^*\omega$이다.

$\pi$는 국소 미분동형이므로 $p = \pi(u)$에서 $\xi_p = ((d_u\pi)^{-1})^*\bar\eta_u$로 정하자. $p$ 위의 다른 점은 $\tau(u)$이고 $d_{\tau(u)}\pi \circ d_u\tau = d_u\pi$이며 $(d_u\tau)^*\bar\eta_{\tau(u)} = \bar\eta_u$이므로 $\xi_p$는 $u$를 고르는 데 따르지 않는다. 차트의 정의역 $U$에서 $\xi$는 미분동형 $U^{x,1} \to U$의 역으로 $\bar\eta$를 당긴 것이므로 매끄럽다. $\pi^*\xi = \bar\eta$이고 $\pi^*(d\xi) = d\bar\eta = \pi^*\omega$이다. $\pi$가 전사인 국소 미분동형이므로 $d\xi = \omega$이다. $\xi$의 받침은 콤팩트 집합 $\pi(\operatorname{supp} \bar\eta)$에 포함된다. 그러므로 $[\omega]_c = 0$이다.

**(3).** 콤팩트하면 $H^n(N) = H^n_c(N)$이므로 (1), (2)이다.

**(4).** (i) $f$가 고유 사상이므로 [[abstract-manifold-with-boundary|받침의 규칙]] (5)의 (i)에 의해 $f^*\omega \in \Omega^n_c(M)$이고, 콤팩트 받침 코호몰로지의 (1)에 의해 $[\omega]_c$를 $\int_M f^*\omega$로 보내는 선형 범함수 $H^n_c(N) \to \mathbb{R}$가 있다. (1)에 의해 $H^n_c(N)$은 $1$차원이고 $\int_N$이 $0$이 아닌 범함수이므로 앞의 것은 그 상수배이고 상수는 하나이다.

(ii) (정칙값) [[whitney-embedding-theorem|휘트니의 매장 정리]]의 (4)에 의해 $M$과 $N$은 ℝᴺ 안의 다양체와 미분동형이다. ℝᴺ 안의 다양체와의 일치의 (4)에 의해 정칙값이라는 말은 그대로 옮겨지므로 [[sard-theorem-for-manifolds|정칙값은 조밀하다]]의 (3)에 의해 정칙값이 있다.

$y$가 정칙값이라 하자. $F = f^{-1}(\{y\})$는 콤팩트하고, $x \in F$에서 $d_xf$는 차원이 같은 공간 사이의 전사이므로 동형사상이며, [[differential-and-curves|사상의 미분과 곡선의 속도]]의 (4)에 의해 $f$는 $x$의 어떤 열린 근방을 열린집합으로 미분동형으로 보낸다. 그 근방에는 $F$의 점이 $x$뿐이므로 $F$는 유한집합 $\{x_1, \dots, x_q\}$이다. 서로 만나지 않는 열린집합 $O_i \ni x_i$를 $f|_{O_i}$가 열린집합 $f(O_i)$로 가는 미분동형이게 잡는다. $y$를 품는 좌표 공의 폐포 $C$를 하나 잡으면 이것은 콤팩트하고
$$
f\Bigl(f^{-1}(C) - \bigcup_{i=1}^{q} O_i\Bigr)
$$
는 $y$를 품지 않는 콤팩트 집합이다. $y$를 품는 좌표 공 $B$를 $C$와 모든 $f(O_i)$에 포함되고 이 집합과 만나지 않게 잡으면, $f^{-1}(B)$는 $U_i = O_i \cap f^{-1}(B)$의 서로소 합집합이고 $f : U_i \to B$는 미분동형이다. $B$가 연결이므로 부호 $\operatorname{sgn} d_xf$는 $U_i$에서 $\varepsilon_i = \operatorname{sgn} d_{x_i}f$로 일정하다. 받침이 $B$에 포함되고 적분이 $1$인 $\omega$를 잡으면 $f^*\omega$의 받침은 $f^{-1}(B)$에 포함되므로 다양체 위의 적분의 (2)에 의해
$$
\begin{aligned}
\deg f &= \int_M f^*\omega \\
&= \sum_{i=1}^{q} \int_{U_i} (f|_{U_i})^*\omega \\
&= \sum_{i=1}^{q} \varepsilon_i
\end{aligned}
$$
이다. $q = 0$이면 $f^{-1}(B) = \emptyset$이고 양쪽이 $0$이다.

(iii) 휘트니의 매장 정리의 (4)의 매장을 $h$, $g$로 하고 상에 방향을 옮겨 주면 된다. $y$가 $f$의 정칙값이면 $g(y)$는 $g \circ f \circ h^{-1}$의 정칙값이고, $h$와 $g$가 방향을 지키므로 대응하는 점의 부호가 같다. 브라우어 차수의 정의는 (ii)의 합이다.

**(5).** (i) $\omega \in \Omega^n_c(N)$이면 $f^*\omega \in \Omega^n_c(M)$이므로 $\int_L g^*f^*\omega = \deg g \int_M f^*\omega = \deg g \deg f \int_N \omega$이다. 고유 사상의 합성은 고유 사상이다. (ii) $y \notin f(M)$이면 $y$는 정칙값이고 (4)의 (ii)의 합이 비어 있다. (iii) 모든 점이 정칙값이고 부호가 모두 $1$이거나 모두 $-1$이다. (iv) $\omega \in \Omega^n_c(N)$은 닫힌 형식이므로 드람 코호몰로지의 호모토피 불변성의 (2)에 의해 $H^n(M)$에서 $[f_0^*\omega] = [f_1^*\omega]$이고, $M$이 콤팩트하므로 두 적분이 같다.

**(6).** $u \in H^k(N)$, $u \ne 0$이라 하자. [[de-rham-poincare-duality|드람 코호몰로지의 푸앵카레 쌍대]]의 (3)의 (i)에 의해 $\int_N \omega \wedge \eta = 1$인 닫힌 $\eta \in \Omega^{n-k}(N)$이 있다. 여기서 $\omega$는 $u$의 대표이다. 그러면
$$
\int_M f^*\omega \wedge f^*\eta = \deg f \ne 0
$$
이므로 $f^*\omega$는 완전 형식이 아니다.
:::

## 예시와 반례

:::example[원의 거듭제곱]
$k$가 정수이고 $f : \mathbb{S}^1 \to \mathbb{S}^1$이 복소수로 본 $z$를 $z^k$로 보낸다고 합시다. 각이 $k$배가 되므로 [[de-rham-cohomology-of-spheres|각 형식]]에서 $f^*\lambda = k\lambda$이고 $\deg f = k$입니다. $k \ne 0$이면 모든 점의 역상은 $|k|$개이고 부호는 모두 $k$의 부호입니다.
:::

:::example[구면에서 원환면으로]
$n \ge 2$이면 매끄러운 사상 $f : \mathbb{S}^n \to (\mathbb{S}^1)^n$의 차수는 모두 $0$입니다. 차수가 $0$이 아니면 (6)에 의해 $n$차원인 $H^1((\mathbb{S}^1)^n)$이 $H^1(\mathbb{S}^n) = \{0\}$에 단사로 들어가야 합니다. $n = 1$이면 항등사상의 차수가 $1$입니다.
:::

:::example[실사영평면]
$\mathbb{R}\mathrm{P}^2$에는 방향을 줄 수 없으므로 (3)에 의해 $H^2(\mathbb{R}\mathrm{P}^2) = \{0\}$입니다. [[cohomology-of-a-finite-quotient|유한군으로 나눈 몫]]으로 계산한 값과 같습니다. 클라인 병의 $H^2$가 $\{0\}$인 것도 같은 까닭입니다.
:::

:::counterexample[고유 사상이 아닐 때]
포함사상 $f : (0, 1) \to \mathbb{R}$에서 $\int_{(0,1)} f^*\omega$는 $\omega$의 질량 가운데 $(0, 1)$에 든 것만 잽니다. 받침이 $(0, 1)$ 안에 있으면 $\int \omega$이고 밖에 있으면 $0$이므로 (4)의 (i)의 수가 없습니다. 정칙값의 역상을 세어도 점에 따라 $1$이나 $0$입니다.
:::

## 확인 질문

:::check[(1)에서 $N$이 연결이라는 가정을 빼면 $H^n_c(N)$은 어떻게 되는가? 성분이 $r$개라 하자.]
성분마다 $1$차원이므로 $r$차원입니다. 적분 하나로는 성분마다의 총량을 알 수 없습니다. 두 성분에 총량 $1$과 $-1$을 뿌린 형식은 적분이 $0$이지만 콤팩트 받침의 형식의 외미분이 아닙니다.
:::

:::check[$M$이 콤팩트하고 $N$이 콤팩트가 아니면 $\deg f$는 얼마인가?]
$0$입니다. $f(M)$은 콤팩트하므로 $N$ 전체가 아니고, (5)의 (ii)를 쓰면 됩니다.
:::
