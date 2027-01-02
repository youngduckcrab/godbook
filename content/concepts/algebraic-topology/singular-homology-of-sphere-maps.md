---
title: 사상도와 특이 호몰로지
title_en: The Degree in Singular Homology
aliases: [구면의 표준 생성원, 구면의 기본류, 특이 호몰로지로 본 사상도, 사상도와 감는 수, degree in singular homology, degree and winding number, standard generator of the homology of a sphere]
kind: proposition
proof: full
field: algebraic-topology
msc: ["55M25"]
level: grad
summary: 십자다면체 모양 복합체의 순환을 옮겨 구면의 최고차 특이 호몰로지의 생성원을 정하고, 앞 강의의 사상도가 이 가군에 작용하는 정수와 같다는 것을 모든 계수에서 증명한다. 공과 경계 구면의 쌍의 생성원을 이에 맞추어 정하고, 원에서는 사상도가 감는 수와 같다는 것을 보인다.
requires: [module, singular-homology, relative-singular-homology, singular-homology-of-balls-and-spheres, singular-and-simplicial-homology-agree, cross-polytope-complex, degree-of-a-sphere-map, unit-sphere-in-rn, degree-of-circle-map, fundamental-group-of-circle, first-singular-homology-and-fundamental-group, homotopy-invariance-of-singular-homology, degree-of-reflections-and-antipodal-map, degree-examples]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "10 Excision and applications, Theorem 10.8 과 그 앞의 문단, p. 29; 17 Real projective space, p. 45"
    checked: original
    note: "출처는 사상도를 처음부터 정수 계수 특이 호몰로지의 자기 준동형이 곱하는 정수로 정한다. 이 사이트의 사상도는 단체 근사로 먼저 정해 두었으므로 (2)가 두 정의를 잇는다. 출처는 정리의 증명에서 원의 사상도를 감는 수라고 부르고, z 를 z^k 로 보내는 함수의 사상도가 k 라는 증명은 연습문제로 남긴다. (4)가 그 내용이다. 예시 '대척 사상'의 사상도는 45쪽에서 좌표마다의 반사를 이어 구한다."
  - ref: chen-napkin
    loc: "Bonus: Cellular homology 장, Degrees 절, tex/homology/cellular.tex:6–37"
    checked: original
    note: "출처도 사상도를 정수 계수 호몰로지의 자기 준동형이 곱하는 정수로 정한다. 예시 '대척 사상'과 '두 바퀴'의 사상도는 출처의 예 (c)와, 예 (a)에서 k = 2 인 경우이다. 반사의 사상도가 −1 이라는 예 (b)는 (3)의 (ii)와 이어진다."
  - ref: isabelle-hol-homology
    loc: "Brouwer_Degree.thy:1277 (Brouwer_degree2), 1390 (Brouwer_degree2_homotopic), 1411 (Brouwer_degree2_compose), 1474 (Brouwer_degree2_homeomorphic_map), 1556 (Brouwer_degree2_reflection)"
    checked: original
    note: "출처도 사상도를 축약 호몰로지의 자기 준동형이 곱하는 정수로 정하고, 0차원 구면까지 함께 다룬다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $n \ge 0$은 정수이다. 정수 $d$와 가군의 원소 $x$에 대한 $d \cdot x$도 그 항목의 것이다. $\mathbb{S}^n$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]], $\tilde{H}_p(X; R)$와 $f_*$는 [[singular-homology|특이 호몰로지]], 연결 준동형 $\delta_p$는 [[relative-singular-homology|상대 특이 호몰로지]], 공 $\mathbb{B}^n$과 $\mathbb{S}^{-1} = \emptyset$은 [[singular-homology-of-balls-and-spheres|공과 구면의 특이 호몰로지]]의 것이다. 복합체 $\operatorname{Oct}_n$, 위상동형사상 $\eta_n : X_{\operatorname{Oct}_n} \to \mathbb{S}^n$, 순환 $z_n$은 [[cross-polytope-complex|십자다면체 모양 복합체]]의 것이고, $\Lambda^K$는 [[singular-and-simplicial-homology-agree|단체 호몰로지와 특이 호몰로지의 일치]]의 비교 사상이다. 사상도는 [[degree-of-a-sphere-map|구면 사이 사상의 사상도]]의 것이다.

**구면의 표준 생성원.** $K = \operatorname{Oct}_n$일 때
$$
\zeta_n = (\eta_n)_* \Lambda^K_*[z_n] \in \tilde{H}_n(\mathbb{S}^n; R)
$$
를 $\mathbb{S}^n$의 ($R$ 계수) **표준 생성원**이라 한다. 곧 $\zeta_n$은 순환 $(\eta_n)_\sharp\Lambda^K(z_n)$의 류이다.

다음이 성립한다.

1. (생성원) $r$을 $r\zeta_n$으로 보내는 함수 $R \to \tilde{H}_n(\mathbb{S}^n; R)$는 동형사상이다. $\mathbb{S}^0$의 두 점을 $1$, $-1$로 쓰면 $\zeta_0 = [1] - [-1]$이다.
2. (사상도) $n \ge 1$이고 $f : \mathbb{S}^n \to \mathbb{S}^n$이 연속이며 사상도가 $d$이면, 모든 $R$와 모든 $x \in H_n(\mathbb{S}^n; R)$에서
   $$
   f_*x = d \cdot x
   $$
   이다. $R = \mathbb{Z}$이고 $f_*\zeta_n = m\zeta_n$인 정수 $m$은 $d$뿐이다.
3. (공의 표준 생성원) $n \ge 1$이면 $\delta_n\omega_n = \zeta_{n-1}$인 $\omega_n \in H_n(\mathbb{B}^n, \mathbb{S}^{n-1}; R)$가 정확히 하나 있고, $r$을 $r\omega_n$으로 보내는 함수 $R \to H_n(\mathbb{B}^n, \mathbb{S}^{n-1}; R)$는 동형사상이다. $\omega_1$은 $\lambda(t) = t_1 - t_0$인 $1$-단체 $\lambda$의 류이다. $n = 0$이면 한 점 $\mathbb{B}^0$의 류를 $\omega_0 \in H_0(\mathbb{B}^0, \emptyset; R)$로 쓴다. $\omega_n$을 $(\mathbb{B}^n, \mathbb{S}^{n-1})$의 **표준 생성원**이라 한다.
   - (i) $n \ge 2$이고 $f : \mathbb{B}^n \to \mathbb{B}^n$이 연속이며 $f(\mathbb{S}^{n-1}) \subseteq \mathbb{S}^{n-1}$이면, 그 제한 $\mathbb{S}^{n-1} \to \mathbb{S}^{n-1}$의 사상도 $d$에 대하여 $f_*\omega_n = d \cdot \omega_n$이다.
   - (ii) $n \ge 1$이고 $f : \mathbb{B}^n \to \mathbb{B}^n$이 한 좌표의 부호만 바꾸는 함수이면 $f_*\omega_n = -\omega_n$이다.
4. (원과 감는 수) $f : \mathbb{S}^1 \to \mathbb{S}^1$이 연속이고 $\varpi : \mathbb{S}^1 \to \mathbb{T}$가 단위구면의 (5)의 위상동형사상이면, $f$의 사상도는 $\varpi \circ f \circ \varpi^{-1} : \mathbb{T} \to \mathbb{T}$의 [[degree-of-circle-map|감는 수]]와 같다.
:::

:::english
Let $R$ be a commutative ring with identity and $n \ge 0$ an integer.

**The standard generator of the sphere.** With $K = \operatorname{Oct}_n$, the element $\zeta_n = (\eta_n)_* \Lambda^K_*[z_n]$ of $\tilde{H}_n(\mathbb{S}^n; R)$ is called the **standard generator** of $\mathbb{S}^n$ (with coefficients in $R$). Thus $\zeta_n$ is the class of the cycle $(\eta_n)_\sharp\Lambda^K(z_n)$.

The following hold.

1. (Generator) The map $R \to \tilde{H}_n(\mathbb{S}^n; R)$ sending $r$ to $r\zeta_n$ is an isomorphism. Writing $1$, $-1$ for the two points of $\mathbb{S}^0$, we have $\zeta_0 = [1] - [-1]$.
2. (Degree) If $n \ge 1$ and $f : \mathbb{S}^n \to \mathbb{S}^n$ is continuous of degree $d$, then $f_*x = d \cdot x$ for every $R$ and every $x \in H_n(\mathbb{S}^n; R)$. For $R = \mathbb{Z}$, the only integer $m$ with $f_*\zeta_n = m\zeta_n$ is $d$.
3. (Standard generator of the ball) For $n \ge 1$ there is exactly one $\omega_n \in H_n(\mathbb{B}^n, \mathbb{S}^{n-1}; R)$ with $\delta_n\omega_n = \zeta_{n-1}$, and the map $R \to H_n(\mathbb{B}^n, \mathbb{S}^{n-1}; R)$ sending $r$ to $r\omega_n$ is an isomorphism. $\omega_1$ is the class of the $1$-simplex $\lambda(t) = t_1 - t_0$. For $n = 0$ let $\omega_0 \in H_0(\mathbb{B}^0, \emptyset; R)$ be the class of the point $\mathbb{B}^0$. We call $\omega_n$ the **standard generator** of $(\mathbb{B}^n, \mathbb{S}^{n-1})$.
   - (i) If $n \ge 2$ and $f : \mathbb{B}^n \to \mathbb{B}^n$ is continuous with $f(\mathbb{S}^{n-1}) \subseteq \mathbb{S}^{n-1}$, then $f_*\omega_n = d \cdot \omega_n$, where $d$ is the degree of the restriction $\mathbb{S}^{n-1} \to \mathbb{S}^{n-1}$.
   - (ii) If $n \ge 1$ and $f : \mathbb{B}^n \to \mathbb{B}^n$ changes the sign of one coordinate only, then $f_*\omega_n = -\omega_n$.
4. (The circle and winding numbers) If $f : \mathbb{S}^1 \to \mathbb{S}^1$ is continuous and $\varpi : \mathbb{S}^1 \to \mathbb{T}$ is the homeomorphism of the article on the unit sphere, then the degree of $f$ equals the winding number of $\varpi \circ f \circ \varpi^{-1} : \mathbb{T} \to \mathbb{T}$.
:::

## 직관

앞 강의는 구면을 단체로 나누고 단체 근사를 써서 사상도를 정했습니다. 특이 호몰로지에서는 나누지 않고도 말할 수 있습니다. $H_n(\mathbb{S}^n; \mathbb{Z})$는 $\mathbb{Z}$와 동형이고, $\mathbb{Z}$의 자기 준동형은 정수 하나를 곱하는 것뿐입니다. (2)는 그 정수가 앞 강의의 사상도라는 말입니다. 그래서 앞 강의에서 구한 사상도를 그대로 쓸 수 있습니다.

생성원을 하나로 정해 두는 까닭은 부호 때문입니다. $H_n(\mathbb{S}^n; \mathbb{Z})$의 생성원은 둘이고, 구면의 자기 사상만 다룰 때는 어느 것을 골라도 같은 정수가 나옵니다. 그러나 공과 구면, 서로 다른 점의 둘레를 비교하려면 한 번 정한 것을 끝까지 써야 합니다. 이 항목은 십자다면체의 순환에서 시작해 $\delta_n\omega_n = \zeta_{n-1}$로 공의 생성원까지 맞춥니다.

앞 강의는 $n = 1$의 사상도와 원 위 사상의 감는 수를 잇는 진술을 두지 않았습니다. 하나는 단체 근사로, 하나는 들어올림으로 정했기 때문입니다. (4)가 둘을 잇습니다. 다리는 $\mathbb{Z}$와 $H_1(\mathbb{T})$의 동형입니다.

## 증명

:::idea
(2)는 비교 사상의 자연성이다. (4)는 감는 수가 $m$인 함수가 $z$를 $z^m$으로 보내는 함수와 호모토픽하다는 것을 쓰고, 그 함수가 원을 한 바퀴 도는 경로를 $m$바퀴 도는 경로로 보낸다는 것을 호몰로지에서 읽는다.
:::

:::hint
$g = \eta_n^{-1} \circ f \circ \eta_n$에 일치 정리의 (4)를 쓰십시오.
:::

:::hint
$\mathbb{T}$에서 $m$을 $m$바퀴 도는 경로의 류로 보내는 함수는 $\mathbb{Z}$에서 $H_1(\mathbb{T})$로의 동형사상입니다.
:::

:::proof
$K = \operatorname{Oct}_n$으로 쓴다.

**(1).** 십자다면체 모양 복합체의 (5)에 의해 $r$을 $r[z_n]$으로 보내는 함수는 $R$에서 $\tilde{H}_n(K; R)$로의 동형사상이고, 일치 정리의 (2)에 의해 $\Lambda^K_*$는, 특이 호몰로지의 (2)에 의해 $(\eta_n)_*$는 축약 호몰로지의 동형사상이다. $n = 0$이면 $z_0 = e_{\{1\}} - e_{\{-1\}}$이고 $\Lambda^K(z_0)$은 점 $e_{K,1}$에서 점 $e_{K,-1}$을 뺀 것이며, $\eta_0$은 이 두 점을 $e_1$과 $-e_1$로 보낸다(십자다면체 모양 복합체의 (3)의 (ii)).

**(2).** $g = \eta_n^{-1} \circ f \circ \eta_n : X_K \to X_K$라 하자. (1)에 의해 $x = (\eta_n)_*\Lambda^K_*(y)$인 $y \in H_n(K; R)$가 있다($n \ge 1$이므로 $\tilde{H}_n = H_n$이다). $f \circ \eta_n = \eta_n \circ g$이므로 일치 정리의 (4)에 의해
$$
\begin{aligned}
f_*x &= (\eta_n)_* g_* \Lambda^K_*(y) \\
&= (\eta_n)_* \Lambda^K_*\bigl(H_n^{K,K}(g)(y)\bigr)
\end{aligned}
$$
이고, 구면 사이 사상의 사상도의 (6)의 (ii)에 의해 $H_n^{K,K}(g)(y) = d \cdot y$이다. 준동형은 정수배를 지키므로 $f_*x = d \cdot x$이다. $R = \mathbb{Z}$이고 $f_*\zeta_n = m\zeta_n$이면 $(m - d)\zeta_n = 0$이고 (1)에 의해 $m = d$이다.

**(3).** $n \ge 1$이면 공과 구면의 특이 호몰로지의 (2)에 의해 $\delta_n : H_n(\mathbb{B}^n, \mathbb{S}^{n-1}; R) \to \tilde{H}_{n-1}(\mathbb{S}^{n-1}; R)$는 동형사상이므로 (1)에서 앞의 두 주장이 나온다. 같은 항목의 (4)의 (iii)에 의해 $\delta_1[\lambda] = [1] - [-1] = \zeta_0$이므로 $\omega_1 = [\lambda]$이다.

(i)과 (ii)에서 $f_0$을 $f$의 제한이라 하자. 상대 특이 호몰로지의 (3)의 (ii)에 의해 $\delta_n f_*\omega_n = (f_0)_*\zeta_{n-1}$이다. (i)에서는 $n - 1 \ge 1$이므로 (2)에 의해 이것은 $d \cdot \zeta_{n-1} = \delta_n(d \cdot \omega_n)$이고 $\delta_n$은 단사이다. (ii)에서 $n \ge 2$이면 [[degree-of-reflections-and-antipodal-map|좌표의 부호와 자리를 바꾸는 사상의 사상도]]의 (2)에 의해 $f_0$의 사상도가 $-1$이므로 (i)을 쓴다. $n = 1$이면 $f_0$은 $1$과 $-1$을 맞바꾸므로 $(f_0)_*\zeta_0 = [-1] - [1] = -\zeta_0$이다.

**(4).** 계수는 $\mathbb{Z}$이다. $g = \varpi \circ f \circ \varpi^{-1}$이라 하고 $m$을 $g$의 감는 수라 하자. 원 위 사상의 감는 수의 (3)의 (ii)에 의해 $g$는 $q_m$과 호모토픽이므로 [[homotopy-invariance-of-singular-homology|특이 호몰로지의 호모토피 불변성]]의 (2)에 의해 $g_* = (q_m)_*$이다. [[fundamental-group-of-circle|원의 기본군]]의 경로 $\eta_k : [0, 1] \to \mathbb{T}$를 이 단락에서는 $\gamma_k$로 쓴다($\eta_n : X_K \to \mathbb{S}^n$과 다른 것이다). 감는 수의 (2)에 의해 $q_m \circ \gamma_1 = \gamma_m$이므로 $(q_m)_\sharp(\hat\gamma_1) = \hat\gamma_m$이다. [[first-singular-homology-and-fundamental-group|1차 특이 호몰로지와 기본군]]의 (5)에 의해 $k$를 $\hat\gamma_k + B_1(\mathbb{T})$로 보내는 함수는 $\mathbb{Z}$에서 $H_1(\mathbb{T})$로의 동형사상이므로, $H_1(\mathbb{T})$의 모든 원소는 $a = \hat\gamma_1 + B_1(\mathbb{T})$의 정수배이고
$$
g_*(a) = \hat\gamma_m + B_1(\mathbb{T}) = ma
$$
이다. 따라서 $g_*$는 $H_1(\mathbb{T})$의 모든 원소를 $m$배하고, $f_* = (\varpi_*)^{-1} \circ g_* \circ \varpi_*$도 $H_1(\mathbb{S}^1)$의 모든 원소를 $m$배한다. (2)의 마지막 문장에 의해 $m$은 $f$의 사상도이다.
:::

## 예시와 반례

:::example[대척 사상]
$\mathbb{S}^n$의 대척 사상 $a$의 사상도는 $(-1)^{n+1}$이므로 모든 $R$에서 $a_*\zeta_n = (-1)^{n+1} \cdot \zeta_n$입니다. $R = \mathbb{Z}/2\mathbb{Z}$이면 $n$에 관계없이 $a_*$가 항등함수입니다.
:::

:::example[두 바퀴]
$q(x) = (x_1^2 - x_2^2,\ 2x_1x_2)$로 정한 $q : \mathbb{S}^1 \to \mathbb{S}^1$은 $\varpi$로 옮기면 $z$를 $z^2$으로 보내는 함수이고 감는 수가 $2$입니다. (4)에 의해 사상도도 $2$입니다. [[degree-examples|사상도의 계산]]에서는 같은 값을 단체 근사로 구했습니다.
:::

:::counterexample[계수환이 사상도를 정하지 못할 수 있다]
(2)의 마지막 문장은 $R = \mathbb{Z}$에서만 말합니다. $R = \mathbb{Z}/2\mathbb{Z}$이면 위의 $q$와 상수함수는 모두 $H_1(\mathbb{S}^1; R)$의 모든 원소를 $0$으로 보내지만 사상도는 $2$와 $0$입니다. $f_*$는 $d$를 $R$의 원소로 본 것만 알려 줍니다.
:::

## 확인 질문

:::check[생성원을 바꾸면 사상도가 바뀌는가?]
$\zeta_n$ 대신 $-\zeta_n$을 표준 생성원으로 정했다면 (2)와 (3)에서 무엇이 달라집니까?

---

(2)는 그대로입니다. $f_*(-\zeta_n) = -d\zeta_n = d(-\zeta_n)$이기 때문입니다. (3)의 (i)과 (ii)도 같은 까닭으로 그대로입니다. 달라지는 것은 $\omega_{n+1}$입니다. $\delta_{n+1}\omega_{n+1} = \zeta_n$으로 정했으므로 $\omega_{n+1}$도 부호가 바뀝니다.
:::

:::check[$n = 0$은 왜 빼는가?]
$\mathbb{S}^0$에서 자신으로 가는 함수 넷이 $\tilde{H}_0(\mathbb{S}^0; \mathbb{Z})$에 어떤 정수로 작용합니까?

---

항등함수는 $1$, 두 점을 맞바꾸는 함수는 $-1$, 두 상수함수는 $0$입니다. 작용하는 정수는 이렇게 정해지지만 이 사이트는 $n = 0$에서 사상도를 정의하지 않았고, (2)도 $n \ge 1$에서만 말합니다.
:::
