---
title: 미분 갈루아 대응
title_en: The Differential Galois Correspondence
aliases: [피카르–베시오 이론의 기본 정리, 미분 갈루아 이론의 기본 정리, differential Galois correspondence, fundamental theorem of differential Galois theory]
kind: theorem
field: field-theory
msc: ["12H05", "12F10"]
level: undergrad
summary: 피카르–베시오 확대의 중간 미분체와 미분 갈루아 군의 자리스키 닫힌 부분군은 포함을 뒤집으며 하나씩 대응한다. 닫혀 있지 않은 부분군에서 출발해 고정체를 거쳐 돌아오면 그 자리스키 폐포가 나온다. 중간 미분체가 유한 확대인 것은 대응하는 부분군의 지표가 유한한 것과 같다.
requires: [differential-galois-group, fixed-field-of-the-differential-galois-group, picard-vessiot-extension, coordinate-ring-of-invertible-matrices, fixed-field, derivation-of-a-ring, algebraically-closed-field, orbit-stabilizer-theorem, automorphism-group-of-extension, lagrange-theorem, extension-field, derivation-on-a-finite-extension, primitive-element-theorem]
proof: full
sources:
  - ref: singer-differential-galois
    loc: "1.3절, Theorem 1.3.9, pp.13–14; Corollary 1.3.10, Example 1.3.11, p.14"
    checked: original
    note: "(1)의 대응과 (2)의 폐포에 관한 진술이다. 출처는 증명을 다른 책의 1.3장에 맡긴다. 이 항목은 고정체의 원소를 계수로 갖는 항이 가장 적은 다항식을 잡는 논법으로 증명한다. 예시 '지수함수의 중간 미분체'와 같은 모양의 대응을 출처는 Example 1.3.11 에서 x^α 를 붙인 체로 적는다."
  - ref: dyckerhoff-inverse-differential-galois
    loc: "4절 The Galois Correspondence, Theorem 4.4, p.14–15; 5.2절, p.15"
    checked: original
    note: "(1)의 대응을 상수체가 대수적으로 닫히지 않은 경우까지 군 스킴의 닫힌 부분군으로 적은 정리이다. 출처는 군이 작용하는 스킴의 몫으로 증명한다. 5.2절은 y′ = y 의 해를 붙인 체에서 위수 3 인 군 스킴에 y³ 을 붙인 체가 대응하는 예이다."
status: reviewed
review_note: "2026-12-30 자기 검토(줄 단위 재독, 인용 번호 대조, 경계값 대입)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분 부분체는 [[derivation-of-a-ring|환의 미분]], $\operatorname{Aut}^{\delta}(E/K)$, $\Gamma_F$, $\sigma_g$는 [[differential-galois-group|미분 갈루아 군]], 고정체 $E^H$는 [[fixed-field|고정체]], 자리스키 닫힌 부분군과 자리스키 폐포는 [[coordinate-ring-of-invertible-matrices|가역행렬의 좌표환]]의 것이다. 지표는 [[lagrange-theorem|라그랑주 정리]], 차수 $[L : K]$는 [[extension-field|확대체]]의 것이다.

$n$은 자연수, $K$는 표수가 $0$이고 $C = \operatorname{Const}(K)$가 [[algebraically-closed-field|대수적으로 닫힌 체]]인 미분체, $A \in M_{n \times n}(K)$, $E$는 $K$ 위의 $Y' = AY$의 [[picard-vessiot-extension|피카르–베시오 확대]], $F$는 $E$를 생성하는 기본해 행렬이고 $G = \operatorname{Aut}^{\delta}(E/K)$이다. $K \subseteq L$인 $E$의 미분 부분체 $L$을 **중간 미분체**라 한다.

**닫힌 부분군.** $H$가 $G$의 부분군일 때 $\Gamma_F$ 안의 그 상을 $H_F = \{F^{-1}\sigma(F) : \sigma \in H\}$로 쓴다. $H_F$가 $GL_n(C)$의 자리스키 닫힌 부분군일 때 $H$를 $G$의 **자리스키 닫힌 부분군**이라 한다. $H_F$의 자리스키 폐포는 $\Gamma_F$의 부분군이고, 그것에 대응하는 $G$의 부분군을 $H$의 **자리스키 폐포**라 하고 $\overline{H}$로 쓴다. 두 말은 $F$를 고르는 데 상관없다.

다음이 성립한다.

1. (대응) $L$이 중간 미분체이면 $\operatorname{Aut}^{\delta}(E/L)$은 $G$의 자리스키 닫힌 부분군이고 $E^{\operatorname{Aut}^{\delta}(E/L)} = L$이다. $H$가 $G$의 자리스키 닫힌 부분군이면 $E^H$는 중간 미분체이고 $\operatorname{Aut}^{\delta}(E/E^H) = H$이다. 따라서 $L$을 $\operatorname{Aut}^{\delta}(E/L)$로 보내는 함수는 중간 미분체 전체의 집합에서 $G$의 자리스키 닫힌 부분군 전체의 집합으로의 전단사이고, 그 역함수는 $H$를 $E^H$로 보낸다. 두 함수는 포함을 뒤집는다.
2. (닫혀 있지 않은 부분군) $H$가 $G$의 부분군이면 $E^H$는 중간 미분체이고 $\operatorname{Aut}^{\delta}(E/E^H) = \overline{H}$이다.
3. (유한 확대) $L$이 중간 미분체라 하자. $L$이 $K$의 유한 확대인 것은 정확히 $G$에서 $\operatorname{Aut}^{\delta}(E/L)$의 지표가 유한할 때이고, 그때 그 지표는 $[L : K]$이다. 특히 $E$가 $K$의 유한 확대인 것은 정확히 $\Gamma_F$가 유한집합일 때이고, 그때 $|\Gamma_F| = [E : K]$이다.
:::

:::english
Let $n$ be a natural number, $K$ a differential field of characteristic $0$ whose field of constants $C = \operatorname{Const}(K)$ is algebraically closed, $A \in M_{n \times n}(K)$, $E$ a Picard–Vessiot extension of $K$ for $Y' = AY$, $F$ a fundamental solution matrix generating $E$, and $G = \operatorname{Aut}^{\delta}(E/K)$. A differential subfield $L$ of $E$ with $K \subseteq L$ is an **intermediate differential field**.

**Closed subgroups.** For a subgroup $H$ of $G$ write $H_F = \{F^{-1}\sigma(F) : \sigma \in H\}$ for its image in $\Gamma_F$. If $H_F$ is a Zariski closed subgroup of $GL_n(C)$, then $H$ is a **Zariski closed subgroup** of $G$. The Zariski closure of $H_F$ is a subgroup of $\Gamma_F$; the corresponding subgroup $\overline{H}$ of $G$ is the **Zariski closure** of $H$. Neither notion depends on the choice of $F$.

The following hold.

1. (The correspondence) If $L$ is an intermediate differential field, $\operatorname{Aut}^{\delta}(E/L)$ is a Zariski closed subgroup of $G$ and $E^{\operatorname{Aut}^{\delta}(E/L)} = L$. If $H$ is a Zariski closed subgroup of $G$, then $E^H$ is an intermediate differential field and $\operatorname{Aut}^{\delta}(E/E^H) = H$. Hence sending $L$ to $\operatorname{Aut}^{\delta}(E/L)$ is a bijection from the set of intermediate differential fields to the set of Zariski closed subgroups of $G$, with inverse sending $H$ to $E^H$. Both functions reverse inclusions.
2. (Subgroups that are not closed) If $H$ is a subgroup of $G$, then $E^H$ is an intermediate differential field and $\operatorname{Aut}^{\delta}(E/E^H) = \overline{H}$.
3. (Finite extensions) Let $L$ be an intermediate differential field. Then $L$ is a finite extension of $K$ if and only if $\operatorname{Aut}^{\delta}(E/L)$ has finite index in $G$, and then the index is $[L : K]$. In particular $E$ is a finite extension of $K$ if and only if $\Gamma_F$ is a finite set, and then $|\Gamma_F| = [E : K]$.
:::

## 직관

유한 갈루아 확대에서는 부분군 하나하나가 중간체 하나하나에 대응합니다. 미분 갈루아 군은 무한할 수 있고, 그러면 부분군이 너무 많습니다. 예컨대 $\mathbb{C}^{\times}$에는 $2$의 거듭제곱으로 된 부분군, 크기가 $1$인 수의 부분군처럼 다항식으로 정해지지 않는 부분군이 많습니다. 중간 미분체는 이런 부분군을 알아보지 못합니다.

$E$의 원소가 고정된다는 조건은 결국 다항식의 조건입니다. 어떤 부분군이 원소를 고정하면, 그 부분군이 만족하는 다항식을 모두 만족하는 더 큰 군도 같은 원소를 고정합니다. 성긴 체로 거르면 작은 차이가 사라지는 것과 같습니다. 그래서 (2)처럼 고정체를 거쳐 돌아오면 자리스키 폐포가 나오고, 닫힌 부분군만 세면 대응이 정확해집니다.

## 증명

:::idea
(2)가 핵심이다. 폐포가 $\operatorname{Aut}^{\delta}(E/E^H)$보다 작다면, $H$에서는 사라지고 어떤 점에서는 사라지지 않는 $E$ 계수의 다항식이 있다. 그 가운데 항이 가장 적은 것의 계수는 $H$가 모두 고정하므로 $E^H$의 원소이고, 이것이 모순을 준다.
:::

:::hint
$Q \in E[X]$의 계수에 $\sigma_h$를 쓴 것을 $Q^{h}$라 합시다. $Q$가 모든 $Fh_1$($h_1 \in H_F$)에서 $0$이면 $Q^{h}$도 그런가요?
:::

:::proof
*정의가 $F$에 상관없다는 것.* $F_1$도 $E$를 생성하는 기본해 행렬이면 $F_1 = Fb$인 $b \in GL_n(C)$가 있고, 미분 갈루아 군의 (3)의 계산에 의해 $H_{F_1} = b^{-1}H_Fb$이다. $V$를 $b^{-1}Vb$로 보내는 함수는 자리스키 닫힌 부분집합을 자리스키 닫힌 부분집합으로 보내므로(가역행렬의 좌표환의 (5)의 (iii)) 닫힌 것과 폐포는 상관없다. $H_F$의 폐포는 부분군이고(가역행렬의 좌표환의 (5)의 (iv)), $\Gamma_F$가 닫혀 있으므로 $\Gamma_F$에 포함된다.

**2.** $L = E^H$는 $K$를 포함하는 $E$의 부분체이고, $x \in L$, $\sigma \in H$이면 $\sigma(x') = \sigma(x)' = x'$이므로 미분 부분체이다. 피카르–베시오 확대의 (3)에 의해 $E$는 $L$ 위의 $Y' = AY$의 피카르–베시오 확대이고 $F$가 이것을 생성하며 $\operatorname{Const}(L) = C$이다. $L$ 위에서 $F$로 만든 행렬군을 $\Gamma$로 쓰면 $\Gamma$는 $\operatorname{Aut}^{\delta}(E/L)$의 상이고, 미분 갈루아 군의 (2)의 (i)에 의해 자리스키 닫힌 부분군이다. $H \subseteq \operatorname{Aut}^{\delta}(E/L)$이므로 $H_F \subseteq \overline{H_F} \subseteq \Gamma$이다.

$\overline{H_F} \ne \Gamma$라 하고 모순을 얻는다. 그러면 $H_F$의 모든 점에서 $0$이고 어떤 $g_0 \in \Gamma$에서 $P(g_0) \ne 0$인 $P \in C[X, D^{-1}]$이 있다. $D$의 거듭제곱을 곱해 $P \in C[X]$라 해도 된다. $P(F^{-1}X) \in E[X]$는 $Fh$($h \in H_F$)에서 $0$이고 $Fg_0$에서 $P(g_0) \ne 0$이다. 따라서 다음 두 조건을 만족하는 $Q \in E[X]$가 있다.

- (가) 모든 $h \in H_F$에서 $Q(Fh) = 0$이다.
- (나) $Q(Fg) \ne 0$인 $g \in \Gamma$가 있다.

이런 $Q$ 가운데 $0$이 아닌 계수의 개수가 가장 적은 것을 잡고, $0$이 아닌 계수 하나로 나누어 한 계수가 $1$이라 하자. $h \in H_F$이고 $\sigma_h \in H$가 $\sigma_h(F) = Fh$인 것이라 하자. $Q$의 계수에 $\sigma_h$를 쓴 다항식을 $Q^h$라 하면, $h_1 \in H_F$에서 $\sigma_h(Fh^{-1}h_1) = Fh_1$이므로
$$
Q^h(Fh_1) = \sigma_h\bigl(Q(Fh^{-1}h_1)\bigr) = 0
$$
이다. 따라서 $R = Q - Q^h$는 (가)를 만족한다. $\sigma_h(1) = 1$이므로 $R$은 $0$이 아닌 계수가 $Q$보다 적고, $Q$를 고른 방법에 의해 (나)를 만족하지 않는다. 곧 모든 $g \in \Gamma$에서 $R(Fg) = 0$이다.

$Q$의 계수 $e$ 가운데 $\sigma_h(e) \ne e$인 것이 있다고 하자.
$$
Q_1 = Q - e\,(e - \sigma_h(e))^{-1}R
$$
은 그 자리의 계수가 $e - e = 0$이고, $Q$의 계수가 $0$인 자리에서는 $R$의 계수도 $0$이므로 $0$이 아닌 계수가 $Q$보다 적다. $Q_1$은 (가)를 만족하고, $g \in \Gamma$에서 $Q_1(Fg) = Q(Fg)$이므로 (나)도 만족한다. 이것은 $Q$를 고른 방법과 어긋난다. 따라서 $Q$의 모든 계수는 모든 $\sigma \in H$가 고정하고, $Q \in L[X]$이다.

$I_n \in H_F$이므로 $Q(F) = 0$이다. $g \in \Gamma$이면 $\sigma_g \in \operatorname{Aut}^{\delta}(E/L)$이 $Q$의 계수를 고정하므로 $Q(Fg) = \sigma_g(Q(F)) = 0$이다. 이것은 (나)와 어긋난다. 따라서 $\Gamma = \overline{H_F}$이다.

**1.** $L$이 중간 미분체이면 피카르–베시오 확대의 (3)에 의해 $E$는 $L$ 위의 피카르–베시오 확대이고 $F$가 이것을 생성한다. 미분 갈루아 군의 (2)의 (i)에 의해 $\operatorname{Aut}^{\delta}(E/L)$은 자리스키 닫힌 부분군이고, [[fixed-field-of-the-differential-galois-group|미분 갈루아 군의 고정체]]의 (3)을 $L$ 위에서 쓰면 $E^{\operatorname{Aut}^{\delta}(E/L)} = L$이다. $H$가 닫혀 있으면 $\overline{H} = H$이므로 (2)에 의해 $\operatorname{Aut}^{\delta}(E/E^H) = H$이다. 따라서 두 함수는 서로 역이다. $L \subseteq L_1$이면 $\operatorname{Aut}^{\delta}(E/L_1) \subseteq \operatorname{Aut}^{\delta}(E/L)$이고, $H \subseteq H_1$이면 $E^{H_1} \subseteq E^H$이다.

**3.** $H = \operatorname{Aut}^{\delta}(E/L)$이라 하자. $y \in L$이 $K$ 위에서 대수적이면, 미분 갈루아 군의 고정체의 (4)에 의해 궤도 $G \cdot y$는 유한집합이고 그 원소의 개수는 $y$의 최소다항식의 차수 $[K(y) : K]$이다. [[orbit-stabilizer-theorem|궤도–안정자 정리]]의 (2)에 의해 이것은 $G$에서 $y$의 안정자의 지표이다.

$L$이 $K$의 유한 확대라 하자. [[derivation-on-a-finite-extension|유한 확대로 늘인 미분]]의 (4)의 (i)에 의해 $L$은 $K$ 위의 어떤 다항식의 분해체에 포함되고, $L$은 $K$에 대수적인 원소 유한 개를 붙인 체이므로 [[primitive-element-theorem|원시원 정리]]의 (2)에 의해 $L = K(y)$인 $y \in L$이 있다. $K$와 $y$를 고정하는 자기동형은 $K(y)$의 원소를 모두 고정하므로([[automorphism-group-of-extension|확대의 자기동형군]]의 (5)의 (ii)) $y$의 안정자는 $H$이다. 따라서 $H$의 지표는 유한하고 $[L : K]$이다.

거꾸로 $H$의 지표 $r$이 유한하다고 하자. $y \in L$이면 $y$의 안정자는 $H$를 포함하므로 궤도 $G \cdot y$의 원소는 $r$개 이하이다($\sigma(y)$는 잉여류 $\sigma H$로 정해진다). 따라서 $y$는 $K$ 위에서 대수적이고 차수가 $r$ 이하이다. 차수가 가장 큰 $y \in L$을 잡자. $z \in L$이면 $K(y, z)$는 $K$의 유한 확대이므로 위에서와 같이 $K(y, z) = K(w)$인 $w \in L$이 있다. $K(y) \subseteq K(w)$이고 $[K(w) : K] \le [K(y) : K]$이므로 $K(w) = K(y)$이고 $z \in K(y)$이다. 따라서 $L = K(y)$는 $K$의 유한 확대이다.

$L = E$이면 $\operatorname{Aut}^{\delta}(E/E)$는 항등함수뿐이고 그 지표가 유한한 것은 정확히 $G$가 유한군일 때이며, 지표는 $|G| = |\Gamma_F|$이다.
:::

## 예시와 반례

:::example[지수함수의 중간 미분체]
$K = \mathbb{C}(z)$, $z' = 1$이고 $E = K(y)$, $y' = y$이며 $\Gamma_F = \mathbb{C}^{\times}$라 합시다. $\{1, -1\}$에 대응하는 중간 미분체는 $K(y^2)$입니다. $K(y^2)$의 원소를 고정하는 $c$는 $c^2 = 1$인 것뿐이기 때문입니다. $\{1, -1\} \subseteq \mathbb{C}^{\times}$는 $K \subseteq K(y^2)$로 뒤집힙니다.
:::

:::counterexample[닫혀 있지 않은 부분군]
위의 $E$에서 $H = \{2^k : k \in \mathbb{Z}\}$는 $\mathbb{C}^{\times}$의 부분군이지만 자리스키 닫힌 부분군이 아닙니다. $\mathbb{C}^{\times}$ 전체가 아니면서 무한집합이기 때문입니다. 자리스키 폐포는 $\mathbb{C}^{\times}$이고, (2)에 의해 $E^H = K$입니다. $H$와 $\mathbb{C}^{\times}$는 고정체가 같습니다.
:::

:::counterexample[미분 부분체가 아닌 중간체]
$K = \mathbb{C}(z)$ 위에서 $y' = y$인 $E = K(y)$의 부분체 $L = K(y + y^2)$를 봅시다. $K$ 위에서 초월적인 $y$에 대하여 $u = y + y^2$의 미분 $u' = y + 2y^2 = 2u - y$가 $L$에 속하면 $y \in L$이고 $L = E$입니다. 그러나 $y$는 $L$ 위에서 $T^2 + T - u$의 근이고, $y$를 $-1 - y$로 보내는 $E$의 자기동형이 $L$의 원소를 고정하므로 $L \ne E$입니다. $L$은 미분 부분체가 아니고 대응에 나타나지 않습니다.
:::

## 확인 질문

:::check[K 와 E 에 대응하는 부분군은 무엇인가?]
$K$에는 $G$ 전체, $E$에는 항등함수 하나로 된 군이 대응합니다. 둘 다 자리스키 닫힌 부분군입니다.
:::

:::check[(2)의 증명에서 항이 가장 적은 Q 를 고르는 데 선택이 필요한가?]
필요하지 않습니다. 계수의 개수의 최솟값은 자연수의 성질로 있고, 그 값을 갖는 $Q$를 하나만 잡으면 됩니다.
:::
