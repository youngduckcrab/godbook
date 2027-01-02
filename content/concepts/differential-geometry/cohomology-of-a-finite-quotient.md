---
title: 유한군으로 나눈 몫의 드람 코호몰로지
title_en: "De Rham Cohomology of a Quotient by a Finite Group"
aliases: ["실사영공간의 드람 코호몰로지", "클라인 병의 드람 코호몰로지", "불변 형식과 몫의 코호몰로지", "대척 사상이 코호몰로지에 유도하는 사상", "de Rham cohomology of real projective space", "invariant cohomology classes of a finite group action", "antipodal map on cohomology"]
kind: theorem
field: differential-geometry
msc: ["58A12", "57S17"]
level: grad
summary: "유한군이 다양체에 고정점 없이 작용할 때 몫다양체의 드람 코호몰로지가 원래 다양체의 불변 코호몰로지류 전체와 같다는 것을 형식의 평균으로 증명한다. 대척 사상이 구면의 최고차 코호몰로지에 어떤 부호로 작용하는지를 적분 없이 구하고, 실사영공간과 클라인 병을 계산한다."
requires: [abstract-smooth-manifold, smooth-map-between-abstract-manifolds, quotient-by-a-free-action, real-projective-space-and-grassmannian, differential-form-on-a-manifold, exterior-derivative-on-a-manifold, de-rham-cohomology, homotopy-invariance-of-de-rham-cohomology, mayer-vietoris-for-de-rham-cohomology, de-rham-cohomology-of-spheres, orbit-space-examples, sphere-is-simply-connected]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "5장 De Rham Cohomology, 6절 Using Mayer-Vietoris, Exercise 11, p.46"
    checked: original
    note: "클라인 병을 두 원기둥으로 나누어 코호몰로지를 구하라는 연습문제이다. 이 항목은 원환면을 두 겹으로 접은 몫으로 보고 불변인 류를 세어 (5)를 얻는다."
  - ref: seri-analysis-on-manifolds
    loc: "De Rham cohomology, 9-cohomology.tex:25–40"
    checked: original
    note: "코호몰로지와 당김이 유도하는 사상의 정의이다. 이 항목의 불변인 류는 작용의 당김이 유도하는 사상들로 정한다."
  - ref: benedetti-differential-topology
    loc: "12.5, p. 219; 14.5, p. 242"
    checked: original
    note: "대척 사상을 반사 n + 1개의 합성으로 보아 차수 (−1)ⁿ⁺¹을 얻는 p. 219의 계산은 (3)과 같은 내용이다. p. 242는 실사영공간의 오일러–푸앵카레 지표를 구하며, 그 값은 (4)에서 얻는 차원의 교대합과 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$H^k$와 코호몰로지류, 그 당김은 [[de-rham-cohomology|드람 코호몰로지]], 형식의 당김은 [[differential-form-on-a-manifold|다양체 위의 미분형식]], 미분동형으로 작용한다는 말과 몫다양체, 표준 몫사상 $q$는 [[quotient-by-a-free-action|작용으로 나눈 몫다양체]]의 것이다. $M$은 [[abstract-smooth-manifold|매끄러운 다양체]]이고 군 $\Gamma$가 $M$에 미분동형으로 작용하며, $\gamma \in \Gamma$가 주는 미분동형을 $\theta_\gamma(p) = \gamma \cdot p$로 쓴다.

**불변인 형식과 류.** 모든 $\gamma$에서 $\theta_\gamma^*\omega = \omega$인 $\omega \in \Omega^k(M)$을 **$\Gamma$-불변 형식**이라 하고 그 전체를 $\Omega^k(M)^\Gamma$로 쓴다. 모든 $\gamma$에서 $\theta_\gamma^*c = c$인 $c \in H^k(M)$ 전체를 $H^k(M)^\Gamma$로 쓴다.

**평균.** $\Gamma$가 유한군이면
$$
\operatorname{A}(\omega) = \frac{1}{|\Gamma|}\sum_{\gamma \in \Gamma}\theta_\gamma^*\omega
$$
를 $\omega$의 **평균**이라 한다.

다음이 성립한다.

1. (몫 위의 형식) $\Gamma$의 작용이 몫다양체의 조건 (가)와 (나)를 만족하면 $q^*$는 $\Omega^k(\Gamma \backslash M)$에서 $\Omega^k(M)^\Gamma$로의 전단사 선형사상이다.
2. (몫의 코호몰로지) $\Gamma$가 유한군이고 항등원이 아닌 원소가 모두 고정점 없이 작용하면
   $$
   q^* : H^k(\Gamma \backslash M) \to H^k(M)^\Gamma
   $$
   는 모든 $k$에서 동형사상이다. 특히 $q^* : H^k(\Gamma \backslash M) \to H^k(M)$은 단사이고, $H^k(M)$이 유한차원이면 $\dim H^k(\Gamma \backslash M) \le \dim H^k(M)$이다.
3. (대척 사상) $n \ge 1$이고 $A : \mathbb{S}^n \to \mathbb{S}^n$이 $A(z) = -z$이면, $c \in H^n(\mathbb{S}^n)$에서 $A^*c = (-1)^{n+1}c$이다.
4. (실사영공간) $n \ge 1$이면 $H^k(\mathbb{R}\mathrm{P}^n)$은 $k = 0$일 때와, $n$이 홀수이고 $k = n$일 때 $1$차원이고, 나머지 $k$에서 $\{0\}$이다.
5. (클라인 병) $\{1, -1\}$이 $\mathbb{S}^1 \times \mathbb{S}^1$에, $-1$이 $(u, v)$를 $(-u, (v_1, -v_2))$로 보내도록 작용한다고 하자. 여기서 $v = (v_1, v_2)$이다. 이 작용은 고정점이 없고, 몫다양체 $K$의 $H^0$, $H^1$, $H^2$의 차원은 차례로 $1$, $1$, $0$이다.
:::

:::english
Let $\Gamma$ act on $M$ by diffeomorphisms $\theta_\gamma$, with quotient map $q$. Write $\Omega^k(M)^\Gamma$ and $H^k(M)^\Gamma$ for the **invariant** forms and classes, and $\operatorname{A}(\omega) = \frac{1}{|\Gamma|}\sum_\gamma \theta_\gamma^*\omega$ for the **average** when $\Gamma$ is finite.

1. (Forms on the quotient) If the quotient manifold exists, $q^* : \Omega^k(\Gamma \backslash M) \to \Omega^k(M)^\Gamma$ is a linear bijection.
2. (Cohomology of the quotient) If $\Gamma$ is finite and acts freely, $q^* : H^k(\Gamma \backslash M) \to H^k(M)^\Gamma$ is an isomorphism.
3. (Antipodal map) For $n \ge 1$ the map $A(z) = -z$ acts on $H^n(\mathbb{S}^n)$ as multiplication by $(-1)^{n+1}$.
4. (Real projective space) For $n \ge 1$, $H^k(\mathbb{R}\mathrm{P}^n)$ is one-dimensional for $k = 0$ and, if $n$ is odd, for $k = n$. It is zero otherwise.
5. (Klein bottle) The quotient of $\mathbb{S}^1 \times \mathbb{S}^1$ by $(u, v) \to (-u, (v_1, -v_2))$ has cohomology of dimensions $1$, $1$, $0$ in degrees $0$, $1$, $2$.
:::

## 직관

몫다양체 위의 형식은 위쪽 다양체 위의 형식 가운데 작용해도 변하지 않는 것입니다. 이것은 (1)이고, 몫사상이 국소적으로 미분동형이라는 것만 씁니다. 코호몰로지에서도 같은 말이 성립하는지는 따로 따져야 합니다. 류가 불변이어도 대표 형식은 불변이 아닐 수 있고, 불변인 형식이 완전 형식이어도 원시형식은 불변이 아닐 수 있습니다.

유한군에서는 두 문제를 모두 평균이 풀어 줍니다. 불변인 류의 대표를 평균 내면 류는 그대로이고 형식이 불변이 되며, 원시형식을 평균 내면 여전히 원시형식입니다. 군의 원소의 개수로 나누어야 하므로 실수 계수라는 점이 쓰입니다.

대척 사상은 구면의 두 조각을 맞바꾸고 적도에서는 한 차원 낮은 대척 사상이 됩니다. 조각의 순서를 바꾸면 연결 준동형의 부호가 바뀌므로 차원이 하나 오를 때마다 부호가 뒤집힙니다. 원에서는 대척 사상이 반 바퀴 회전이어서 항등사상으로 매끄럽게 되돌릴 수 있고 부호가 $1$입니다.

## 증명

:::idea
(1)은 국소 미분동형의 역으로 형식을 옮겨 붙인다. (2)는 평균을 쓴다. (3)은 마이어–비토리스 완전열의 자연성과 순서를 바꿀 때의 부호로 귀납한다.
:::

:::hint
$\theta_\gamma^*(\operatorname{A}(\omega))$를 계산하려면 $\theta_\gamma^* \circ \theta_\mu^*$가 어느 원소의 당김인지 보면 된다.
:::

:::hint
(3)에서 $A^{-1}(U) = V$이고 $A^{-1}(V) = U$이다. 자연성의 오른쪽에 나오는 연결 준동형은 어느 순서쌍의 것인가?
:::

:::proof
**(1).** $q \circ \theta_\gamma = q$이므로 $\theta_\gamma^*(q^*\zeta) = q^*\zeta$이다. $q$는 전사인 [[smooth-map-between-abstract-manifolds|국소 미분동형]]이므로 $q^*\zeta = 0$이면 $\zeta = 0$이다. $\omega \in \Omega^k(M)^\Gamma$라 하자. $O \subseteq M$이 열린집합이고 $q|_O : O \to q(O)$가 미분동형이면 $\zeta_O = ((q|_O)^{-1})^*(\omega|_O) \in \Omega^k(q(O))$로 둔다. 이런 $q(O)$들은 $\Gamma \backslash M$을 덮는다. $O$, $O'$이 이런 집합이고 $p \in O$, $p' \in O'$, $q(p) = q(p')$이면 $p' = \gamma \cdot p$인 $\gamma$가 있고, $p$의 근방에서 $(q|_{O'})^{-1} \circ q = \theta_\gamma$이다. $\theta_\gamma^*\omega = \omega$이므로 $q(p)$의 근방에서 $\zeta_O = \zeta_{O'}$이다. 다양체 위의 미분형식의 (6)의 (i)에 의해 이들은 $\Gamma \backslash M$ 위의 형식 $\zeta$로 붙고 $q^*\zeta = \omega$이다.

**(2).** 몫다양체의 (4)에 의해 조건 (가)와 (나)가 성립한다. $\theta_{\mu\gamma} = \theta_\mu \circ \theta_\gamma$이므로 $\theta_\gamma^*(\theta_\mu^*\omega) = \theta_{\mu\gamma}^*\omega$이고, $\mu$가 $\Gamma$를 한 번씩 지나면 $\mu\gamma$도 그러하므로 $\operatorname{A}(\omega)$는 불변 형식이다. [[exterior-derivative-on-a-manifold|당김이 외미분과 바뀌므로]] $d(\operatorname{A}(\omega)) = \operatorname{A}(d\omega)$이고, $\omega$가 불변이면 $\operatorname{A}(\omega) = \omega$이다.

$q^*$의 상이 $H^k(M)^\Gamma$에 드는 것은 $q \circ \theta_\gamma = q$에서 나온다. (단사) $\zeta$가 닫힌 형식이고 $q^*\zeta = d\eta$라 하자. $q^*\zeta = \operatorname{A}(q^*\zeta) = d(\operatorname{A}(\eta))$이고, (1)에 의해 $\operatorname{A}(\eta) = q^*\xi$인 $\xi$가 있다. $q^*(\zeta - d\xi) = 0$이므로 $\zeta = d\xi$이다. (전사) $[\omega] \in H^k(M)^\Gamma$라 하자. $\operatorname{A}(\omega)$는 닫힌 형식이고 그 류는 $\frac{1}{|\Gamma|}\sum_\gamma \theta_\gamma^*[\omega] = [\omega]$이다. $\operatorname{A}(\omega) = q^*\zeta$라 하면 $q^*(d\zeta) = 0$이므로 $\zeta$는 닫힌 형식이고 $q^*[\zeta] = [\omega]$이다.

**(3).** [[de-rham-cohomology-of-spheres|구면과 원환면의 드람 코호몰로지]]의 $U$, $V$, $W$, $j$를 쓰고, $\mathbb{S}^{n-1}$의 대척 사상을 $A_0$, $A$를 $W$로 줄인 것을 $A_W$로 쓴다. $\delta$는 순서쌍 $(U, V)$의 연결 준동형이다. $A^{-1}(U) = V$이고 $A^{-1}(V) = U$이므로 [[mayer-vietoris-for-de-rham-cohomology|드람 코호몰로지의 마이어–비토리스 완전열]]의 (4)와 (5)에 의해 모든 $c \in H^{n-1}(W)$에서
$$
A^*(\delta c) = -\delta(A_W^*c)
$$
이다.

$n = 1$이면 $H^1(\mathbb{S}^1)$은 $\delta c_+$가 생성한다. $A_W$는 $W_+$와 $W_-$를 맞바꾸므로 $A_W^*c_+ = [1] - c_+$이다. 상수함수 $1$은 $U$의 상수함수 $1$과 $V$의 $0$의 차이이므로 $\delta[1] = 0$이다. 그래서 $A^*(\delta c_+) = \delta c_+$이고 부호는 $1 = (-1)^2$이다.

$n \ge 2$이고 $n - 1$에서 성립한다고 하자. $A_W \circ j = j \circ A_0$이므로 $j^*(A_W^*c) = A_0^*(j^*c) = (-1)^n j^*c$이다. $j^*$는 단사이므로 $A_W^*c = (-1)^nc$이고 $A^*(\delta c) = (-1)^{n+1}\delta c$이다. $\delta : H^{n-1}(W) \to H^n(\mathbb{S}^n)$이 전사이므로 증명되었다.

**(4).** 몫다양체의 (6)에 의해 $\mathbb{R}\mathrm{P}^n$은 $\mathbb{S}^n$을 $\{1, -1\}$로 나눈 몫다양체이고([[real-projective-space-and-grassmannian|실사영공간과 그라스만 다양체]]), $-1$은 $A$로 작용한다. 상수함수는 불변이므로 $H^0(\mathbb{S}^n)^\Gamma$는 $1$차원이고, $H^n(\mathbb{S}^n)^\Gamma$는 (3)에 의해 $n$이 홀수이면 $1$차원, 짝수이면 $\{0\}$이다. 나머지 차수에서는 $H^k(\mathbb{S}^n) = \{0\}$이다. (2)를 쓴다.

**(5).** $-u \ne u$이므로 고정점이 없다. $-1$이 주는 미분동형을 $\theta$라 하고 $\kappa(v) = (v_1, -v_2)$라 하자. $\mathbb{R}^2 - \{0\}$에서 $(x_1, x_2)$를 $(x_1, -x_2)$로 보내는 사상으로 각 형식 $\vartheta$를 당기면 분자가 $x_2\,dx_1 - x_1\,dx_2$가 되어 $-\vartheta$이고, $-x$로 보내는 사상으로 당기면 $\vartheta$이다. 그래서 $\kappa^*\lambda = -\lambda$이고 $\mathbb{S}^1$의 대척 사상은 $\lambda$를 보존한다. 따라서 $\theta^*\lambda_1 = \lambda_1$, $\theta^*\lambda_2 = -\lambda_2$이고 $\theta^*(\lambda_1 \wedge \lambda_2) = -\lambda_1 \wedge \lambda_2$이다. 구면과 원환면의 드람 코호몰로지의 (4)에 의해 $[\lambda_1]$, $[\lambda_2]$가 $H^1$의, $[\lambda_1 \wedge \lambda_2]$가 $H^2$의 기저이므로 불변인 류의 공간은 $0$차에서 $[1]$, $1$차에서 $[\lambda_1]$이 생성하고 $2$차에서 $\{0\}$이다.
:::

## 예시와 반례

:::example[렌즈공간은 구면과 구별되지 않는다]
$a \ge 2$이고 $b$가 $a$와 서로소인 정수라 합시다. $\mathbb{S}^3$을 $|z|^2 + |w|^2 = 1$인 복소수의 쌍 $(z, w)$ 전체로 보고, $\zeta = e^{2\pi i/a}$에 대하여 $(z, w)$를 $(\zeta z, \zeta^bw)$로 보내는 사상이 생성하는 원소 $a$개의 군으로 나눈 것이 렌즈공간 $L(a; b)$입니다. 이 사상은 $(e^{2\pi it/a}z, e^{2\pi itb/a}w)$를 통해 항등사상과 매끄럽게 호모토픽이고, [[homotopy-invariance-of-de-rham-cohomology|호모토피 불변성]]에 의해 코호몰로지에 항등사상을 유도합니다. (2)에 의해 $H^k(L(a; b)) \cong H^k(\mathbb{S}^3)$입니다. $a = 2$이면 $L(2; 1)$은 $\mathbb{R}\mathrm{P}^3$이고 그 기본군은 [[orbit-space-examples|원소가 둘]]인데, $\mathbb{S}^3$은 [[sphere-is-simply-connected|단일연결]]입니다. 둘은 위상동형이 아니지만 드람 코호몰로지의 차원은 그것을 보지 못합니다.
:::

:::example[클라인 병의 다른 그림]
(5)의 $K$는 $\mathbb{R}^2$를 $\alpha(s, t) = (s + 1, -t)$와 $\beta(s, t) = (s, t + 1)$이 생성하는 군으로 나눈 것과 미분동형입니다. $(s, t)$를 $u = (\cos \pi s, \sin \pi s)$, $v = (\cos 2\pi t, \sin 2\pi t)$의 쌍으로 보내면 $\alpha$는 $(-u, (v_1, -v_2))$가 되고 $\beta$는 아무것도 바꾸지 않습니다. 두 점의 상이 $K$에서 같은 것은 정확히 이 군의 원소로 옮겨질 때입니다.
:::

:::counterexample[유한군이 아닐 때]
$\mathbb{Z}$가 $\mathbb{R}$에 평행이동으로 작용하면 몫다양체는 원과 미분동형이고 $H^1(\mathbb{Z} \backslash \mathbb{R})$은 $1$차원입니다. 그런데 $H^1(\mathbb{R}) = \{0\}$이므로 $q^*$는 단사가 아닙니다. $dt$는 불변 형식이고 $\mathbb{R}$에서 $dt = d(t)$로 완전하지만, 불변인 원시형식, 곧 주기가 $1$인 원시함수가 없습니다. 원소가 무한히 많아 평균을 낼 수 없는 것이 차이입니다. (1)은 이때도 성립합니다.
:::

## 확인 질문

:::check[$n$이 짝수일 때 $\mathbb{R}\mathrm{P}^n$의 드람 코호몰로지는 어느 다양체의 것과 같은가?]
$0$차만 $1$차원이므로 한 점이나 $\mathbb{R}^n$의 것과 같습니다. $n \ge 1$이면 $\mathbb{R}\mathrm{P}^n$은 콤팩트하고 한 점이 아니므로, 코호몰로지가 같다고 다양체가 같은 것은 아닙니다.
:::

:::check[$n$이 짝수이면 $\mathbb{S}^n$의 대척 사상은 항등사상과 매끄럽게 호모토픽일 수 있는가? $n \ge 2$라 하자.]
없습니다. 호모토픽이면 $H^n(\mathbb{S}^n)$에 항등사상을 유도해야 하는데 (3)에 의해 $-1$배이고, $H^n(\mathbb{S}^n) \ne \{0\}$입니다.
:::
