---
title: 리만 사상과 영역 바깥까지의 거리
title_en: Riemann Maps and the Distance to the Complement
aliases: [리만 사상과 경계까지의 거리, 리만 사상의 미분계수의 한도, distance to the complement, distance to the boundary, conformal radius estimate]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "평면 전체가 아닌 단일연결 영역의 점 p 에서 영역 바깥까지의 거리는, p 에서의 리만 사상의 미분계수의 역수 이하이고 그 역수의 4분의 1 이상이다. 아래쪽 한도에 닿는 영역은 p 를 중심으로 하는 원판뿐이고, 위쪽 한도에 닿는 영역은 p 에서 멀어지는 반직선 하나를 뺀 평면뿐이다."
requires: [riemann-mapping-theorem, biholomorphic-function, cauchy-theorem-for-simply-connected-regions, distance-to-a-set, complex-plane-as-metric-space, complex-derivative, complex-number, complex-field, modulus-of-complex-number, compact-subsets-of-complex-plane, koebe-quarter-theorem, disk-automorphisms, schwarz-lemma, bieberbach-second-coefficient, elementary-biholomorphic-maps, cayley-transform, biholomorphic-maps-between-standard-regions]
proof: full
sources:
  - ref: fornaess-complex-dynamics
    loc: "Theorem 3.10 (p.31)과 그 앞뒤의 쓰임 (p.31)"
    checked: original
    note: "출처는 단위 원판의 단엽함수의 상이 품는 원판을 1/4 정리로 얻어 쓴다. 이 항목은 같은 정리를 리만 사상의 역함수에 써서 영역 바깥까지의 거리로 적는다."
  - ref: qu-univalent-functions
    loc: "Theorem 1.3.7 (p.18), Theorem 3.1.4 의 증명 (p.34–35)"
    checked: original
    note: "p.34 는 상이 품는 원판 위에서 역함수에 슈바르츠 보조정리를 써서 그 반지름이 f′(0) 이하임을, p.35 는 1/4 정리로 상이 반지름 |f′(0)|/4 의 원판을 품는다는 것을 쓴다. 차례로 (2)의 왼쪽, 오른쪽과 같은 쓰임이다. 등호의 경우 (4)와 (5)의 증명은 이 항목의 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
"점 $p$에서의 리만 사상"은 [[riemann-mapping-theorem|리만 사상 정리]]의 (1)의 것이고, 쌍정칙 함수와 단위 원판 $\mathbb{D}$는 [[biholomorphic-function|쌍정칙 함수]], 단일연결 영역은 [[cauchy-theorem-for-simply-connected-regions|단일연결 영역의 코시 정리]]의 것이다. 점과 집합 사이의 거리 $\operatorname{dist}$는 [[distance-to-a-set|점과 집합 사이의 거리]]의 것이고, 복소평면의 거리와 열린 공 $B(p, \rho)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이다. 정칙함수와 미분계수는 [[complex-derivative|복소 미분]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다.

$U$가 $\mathbb{C}$ 전체가 아닌 단일연결 영역이고 $p \in U$라 하자. $\mathbb{C} - U$는 공집합이 아니므로
$$
\delta = \operatorname{dist}(p, \mathbb{C} - U)
$$
가 정해진다. $f$를 $U$의 점 $p$에서의 리만 사상이라 하자. $f'(p)$는 양의 실수이다. 다음이 성립한다.

1. (**거리의 뜻**) $\delta > 0$이고, $|a - p| = \delta$인 $a \in \mathbb{C} - U$가 있다. 양의 실수 $\rho$에 대하여 $B(p, \rho) \subseteq U$인 것은 정확히 $\rho \le \delta$일 때이다.
2. (**양쪽 한도**)
   $$
   \delta \le \frac{1}{f'(p)} \le 4\delta
   $$
   이다.
3. (**아무 쌍정칙 함수에서**) $h : U \to \mathbb{D}$가 쌍정칙 함수이면 $U$의 모든 $z$에서
   $$
   \begin{aligned}
   &\operatorname{dist}(z, \mathbb{C} - U) \\
   &\quad \le \frac{1 - |h(z)|^2}{|h'(z)|} \\
   &\quad \le 4\operatorname{dist}(z, \mathbb{C} - U)
   \end{aligned}
   $$
   이다.
4. (**왼쪽의 등호**) $\delta = \dfrac{1}{f'(p)}$인 것은 정확히 $U = B(p, \delta)$일 때이다.
5. (**오른쪽의 등호**) $\dfrac{1}{f'(p)} = 4\delta$인 것은 정확히, $|u| = 1$인 복소수 $u$가 있어
   $$
   U = \mathbb{C} - \{p + tu : t \in \mathbb{R},\ \delta \le t\}
   $$
   일 때이다.
:::

:::english
Let $U \ne \mathbb{C}$ be a simply connected region, $p \in U$, and let $\delta = \operatorname{dist}(p, \mathbb{C} - U)$. Let $f : U \to \mathbb{D}$ be the Riemann map of $U$ at $p$, so $f(p) = 0$ and $f'(p) > 0$.

1. $\delta > 0$, and there is $a \in \mathbb{C} - U$ with $|a - p| = \delta$. For $\rho > 0$, $B(p, \rho) \subseteq U$ if and only if $\rho \le \delta$.
2. (**Two-sided bound**) $\delta \le \dfrac{1}{f'(p)} \le 4\delta$.
3. If $h : U \to \mathbb{D}$ is any biholomorphic map, then for every $z \in U$
   $$
   \begin{aligned}
   &\operatorname{dist}(z, \mathbb{C} - U) \\
   &\quad \le \frac{1 - |h(z)|^2}{|h'(z)|} \\
   &\quad \le 4\operatorname{dist}(z, \mathbb{C} - U).
   \end{aligned}
   $$
4. $\delta = 1/f'(p)$ if and only if $U = B(p, \delta)$.
5. $1/f'(p) = 4\delta$ if and only if $U = \mathbb{C} - \{p + tu : t \in \mathbb{R},\ \delta \le t\}$ for some complex number $u$ with $|u| = 1$.
:::

## 직관

리만 사상 정리는 쌍정칙 함수가 있다고 말하지만, 영역의 모양이 복잡하면 그 함수를 식으로 적을 길은 거의 없습니다. 그래도 한 점에서의 미분계수만큼은 자 하나로 어림할 수 있습니다. $p$에서 영역 바깥까지의 거리 $\delta$를 재면, 미분계수의 역수는 $\delta$와 $4\delta$ 사이에 있습니다. 영역이 얼마나 구불구불한지는 상관이 없습니다.

역수 $1/f'(p)$은 원판을 영역으로 옮기는 역함수가 중심에서 늘이는 배율입니다. 배율이 $\delta$보다 작을 수 없는 것은 영역이 이미 반지름 $\delta$의 원판을 품고 있기 때문입니다. $4\delta$보다 클 수 없는 것은 쾨베의 1/4 정리 때문입니다. 배율이 그보다 크면 상이 $p$를 중심으로 반지름이 $\delta$보다 큰 원판을 품게 되는데, 거리 $\delta$인 곳에 이미 바깥의 점이 있습니다.

양 끝의 모양도 정해져 있습니다. 바깥이 사방에서 똑같이 가까우면 원판이고, 이때 배율이 가장 작습니다. 바깥이 $p$에서 곧게 멀어지는 반직선 하나뿐이면 배율이 가장 큽니다.

## 증명

:::idea
$f$의 역함수는 $\mathbb{D}$ 위의 단사인 정칙함수이고 $0$에서의 미분계수가 $1/f'(p)$이다. 여기에 쾨베의 1/4 정리의 (2)와 (5)를 쓰면 (2)의 양쪽이 나온다. 등호의 경우는 슈바르츠 보조정리와 1/4 정리의 등호의 경우에서 나온다.
:::

:::hint
(3)은 새 부등식이 아니다. $z$에서의 리만 사상을 $h$로 적고 그 미분계수를 셈한다.
:::

:::hint
(5)에서는 (1)의 $a$가 역함수를 정규화한 것이 빠뜨리는 값을 준다. 등호이면 그 절댓값이 $1/4$이다.
:::

:::proof
$F = f^{-1} : \mathbb{D} \to U$로 두자. [[biholomorphic-function|쌍정칙 함수]]의 (1)에 의해 $F$는 쌍정칙 함수이고 $F(0) = p$, $F'(0) = 1/f'(p)$이다.

**(1).** $A = \mathbb{C} - U$로 두자. $U$는 열린집합이므로 $A$는 닫힌집합이고, $p \notin A$이므로 점과 집합 사이의 거리의 (5)에 의해 $\delta > 0$이다. $w_0 \in A$를 하나 잡고 $R_0 = |w_0 - p|$로 두면, $A \cap C(p, R_0)$는 $w_0$을 원소로 갖는 유계인 닫힌집합이므로 콤팩트이다([[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (1)). 같은 항목의 (4)의 (ii)에 의해 $w$에서의 값이 $|w - p|$인 함수는 이 집합의 어떤 점 $a$에서 가장 작은 값을 갖는다. $w \in A$가 $C(p, R_0)$에 들지 않으면 $|w - p| > R_0 \ge |a - p|$이므로, $A$의 모든 $w$에서 $|w - p| \ge |a - p|$이다. 곧 $|a - p| = \delta$이다.

$\rho \le \delta$이고 $|z - p| < \rho$이면, $|z - p| < \delta$이므로 $z \notin A$, 곧 $z \in U$이다. $\rho > \delta$이면 $a \in B(p, \rho)$이고 $a \notin U$이다.

**(2).** (1)에 의해 $B(p, \delta) \subseteq U = F(\mathbb{D})$이므로, [[koebe-quarter-theorem|쾨베의 1/4 정리]]의 (5)를 $F$와 원판 $B(0, 1) = \mathbb{D}$에 쓰면 $\delta \le |F'(0)| = 1/f'(p)$이다. 같은 정리의 (2)에 의해 $B(p, |F'(0)|/4) \subseteq U$이므로 (1)에 의해 $|F'(0)|/4 \le \delta$이다.

**(3).** $z \in U$라 하고 $a = h(z)$, $\lambda = |h'(z)|/h'(z)$로 두자. $h'(z) \ne 0$이고 $|\lambda| = 1$이다. [[disk-automorphisms|단위 원판의 쌍정칙 자기동형]]의 (1)에 의해 $\varphi_a \in \operatorname{Bih}(\mathbb{D})$이므로 $g = \lambda(\varphi_a \circ h) : U \to \mathbb{D}$는 쌍정칙 함수이고 $g(z) = 0$이다. $\varphi_a'(a) = 1/(1 - |a|^2)$이므로
$$
g'(z) = \lambda\,\frac{h'(z)}{1 - |a|^2} = \frac{|h'(z)|}{1 - |h(z)|^2}
$$
이고 이것은 양의 실수이다. 따라서 $g$는 $U$의 점 $z$에서의 리만 사상이다. $p$ 대신 $z$, $f$ 대신 $g$로 (2)를 쓴다.

**(4).** $U = B(p, \delta)$이면 $w \in U$에서의 값이 $(w - p)/\delta$인 함수는 $U$에서 $\mathbb{D}$로의 쌍정칙 함수이고 $p$에서의 값이 $0$, 미분계수가 $1/\delta > 0$이다. 리만 사상은 하나뿐이므로 이것이 $f$이고 $1/f'(p) = \delta$이다.

거꾸로 $\delta f'(p) = 1$이라 하자. $B(p, \delta) \subseteq U$이므로 $z \in \mathbb{D}$에서의 값이 $g(z) = f(p + \delta z)$인 정칙함수 $g : \mathbb{D} \to \mathbb{D}$가 정해지고 $g(0) = 0$, $g'(0) = \delta f'(p) = 1$이다. [[schwarz-lemma|슈바르츠 보조정리]]의 (2)에 의해 $\mathbb{D}$의 모든 $z$에서 $g(z) = z$이다. 따라서 $f$는 $B(p, \delta)$만으로 $\mathbb{D}$의 모든 값을 갖는다. $f$는 단사이므로 $U$에는 $B(p, \delta)$ 밖의 점이 없다.

**(5).** 먼저 $1/f'(p) = 4\delta$라 하자. $F'(0) = 4\delta$이므로 $z \in \mathbb{D}$에서의 값이
$$
F_1(z) = \frac{F(z) - p}{4\delta}
$$
인 함수는 [[bieberbach-second-coefficient|정규화한 단엽함수]]이다. (1)의 $a$에 대하여 $a \notin U = F(\mathbb{D})$이므로 $c = (a - p)/(4\delta)$는 $F_1(\mathbb{D})$에 속하지 않고 $|c| = 1/4$이다. 쾨베의 1/4 정리의 (4)에 의해 $F_1 = \mathsf{k}_\lambda$이고 $\lambda = -1/(4c)$이다. $u = (a - p)/\delta = 4c$로 두면 $|u| = 1$이고 $\lambda^{-1} = -u$이다. $\mathsf{k}_\lambda(z) = \lambda^{-1}\mathsf{k}(\lambda z)$이므로 [[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 (5)의 (iii)에 의해
$$
\begin{aligned}
&F_1(\mathbb{D}) \\
&= \mathbb{C} - \{-ut : t \in \mathbb{R},\ t \le -1/4\} \\
&= \mathbb{C} - \{us : s \in \mathbb{R},\ 1/4 \le s\}
\end{aligned}
$$
이다. 이것을 $(\ast)$라 하자. $F(z) = p + 4\delta F_1(z)$이므로 $t = 4\delta s$로 두면 $U = F(\mathbb{D})$는 진술의 집합이다.

거꾸로 $|u| = 1$이고 $U$가 진술의 집합이라 하자. $\lambda = -1/u$로 두면 $|\lambda| = 1$이고 $\lambda^{-1} = -u$이므로, $(\ast)$의 셈에 의해 $\mathsf{k}_\lambda(\mathbb{D})$는 $(\ast)$의 오른쪽이다. 따라서 $z \in \mathbb{D}$에서의 값이 $F_2(z) = p + 4\delta\,\mathsf{k}_\lambda(z)$인 함수는 $\mathbb{D}$에서 $U$로의 쌍정칙 함수이고, $F_2(0) = p$, $F_2'(0) = 4\delta$이다. 역함수 $F_2^{-1}$은 $p$를 $0$으로 보내고 $p$에서의 미분계수가 $1/(4\delta) > 0$이므로, 리만 사상은 하나뿐이라는 것에 의해 $f$이다. 곧 $1/f'(p) = 4\delta$이다.
:::

## 예시와 반례

:::example[단위 원판의 점]
$U = \mathbb{D}$이고 $h$가 항등함수이면 (3)의 가운데 수는 $1 - |z|^2$이고 $\operatorname{dist}(z, \mathbb{C} - \mathbb{D}) = 1 - |z|$입니다. 비는 $1 + |z|$입니다. $z = 0$에서 $1$이고, 점이 원에 가까워지면 $2$에 가까워지지만 $2$가 되지는 않습니다.
:::

:::example[상반평면의 점]
[[cayley-transform|케일리 변환]]의 (1)에 의해 $\operatorname{Cay}_p$는 $\mathfrak{H}$에서 $\mathbb{D}$로의 쌍정칙 함수이고 $p$를 $0$으로, 미분계수의 절댓값은 $1/(2\operatorname{Im} p)$입니다. (3)을 $h = \operatorname{Cay}_p$, $z = p$로 쓰면 가운데 수는 $2\operatorname{Im} p$이고 거리는 $\operatorname{Im} p$입니다. 비는 어느 점에서나 $2$입니다.
:::

:::example[음의 실수와 0 을 뺀 평면]
[[biholomorphic-maps-between-standard-regions|기본 영역 사이의 쌍정칙 함수]]의 (4)에 의해 $\Omega$의 점 $1$에서의 리만 사상의 미분계수는 $1/4$입니다. $1$에서 $\Omega$의 바깥까지의 거리는 $1$이므로 $1/f'(1) = 4 = 4\delta$입니다. $\Omega = \mathbb{C} - \{1 + tu : 1 \le t\}$, $u = -1$이므로 (5)의 경우입니다.

$\Omega$의 다른 점에서는 비가 달라집니다. $z \in \Omega$에 대하여 $s^2 = z$이고 실수부가 양수인 $s$를 쓰면, 같은 항목의 함수는 $h(z) = (s - 1)/(s + 1)$입니다. 이것을 (3)에 넣으면 가운데 수는 $4|s|\operatorname{Re} s$입니다. $z = i$이면 $s = (1 + i)/\sqrt{2}$이므로 $2\sqrt{2}$이고, 거리는 $1$입니다.
:::

:::example[위쪽 반원판]
$D^+$가 위쪽 반원판이고 $p = (\sqrt{2} - 1)i$이면 기본 영역 사이의 쌍정칙 함수의 (3)에 의해 $1/f'(p) = 1/(1 + \sqrt{2}/2) = 2 - \sqrt{2}$입니다. $p$에서 지름까지의 거리는 $\sqrt{2} - 1$이고 원까지의 거리는 $1 - (\sqrt{2} - 1) = 2 - \sqrt{2}$이므로 $\delta = \sqrt{2} - 1$입니다. 비는 $(2 - \sqrt{2})/(\sqrt{2} - 1) = \sqrt{2}$입니다.
:::

:::counterexample[단사가 아닌 함수로 덮은 $\mathbb{D} - \{0\}$]
$s \ge 1$인 실수 $s$에 대하여 $z \in \mathbb{D}$에서의 값이
$$
E_s(z) = \exp\Bigl(-s\,\frac{1 + z}{1 - z}\Bigr)
$$
인 정칙함수는 $\mathbb{D}$에서 $\mathbb{D} - \{0\}$으로의 전사이지만 단사가 아닙니다. $q = E_s(0) = \exp(-s)$에서 $\mathbb{D} - \{0\}$의 바깥까지의 거리는 $\exp(-s)$이고 $|E_s'(0)| = 2s\exp(-s)$입니다. 비가 $2s$여서 $s$를 키우면 $4$를 넘고 한없이 커집니다. $\mathbb{D} - \{0\}$은 단일연결 영역이 아니어서 리만 사상이 없고, (2)의 오른쪽을 전사인 정칙함수로 넓힐 수도 없습니다.
:::

:::counterexample[평면 전체]
$U = \mathbb{C}$이면 바깥이 공집합이어서 $\delta$가 정해지지 않습니다. 리만 사상 정리의 (5)에 의해 $\mathbb{C}$에서 $\mathbb{D}$로의 쌍정칙 함수도 없으므로 양쪽이 모두 뜻을 잃습니다.
:::

## 확인 질문

:::check[$U$가 단일연결 영역이고 $B(p, 1) \subseteq U \subseteq B(p, 3)$이면 $f'(p)$는 어떤 범위에 있습니까?]
$1/3$ 이상 $1$ 이하입니다. $\delta \ge 1$이므로 (2)의 왼쪽에서 $f'(p) \le 1$입니다. (2)의 오른쪽은 $\delta \le 3$에서 $f'(p) \ge 1/12$만 줍니다. 더 좋은 $1/3$은 $f$의 역함수 $F$가 $|F(z) - p| < 3$을 만족하므로 [[schwarz-lemma|슈바르츠 보조정리]]의 (4)의 (i)에서 $|F'(0)| \le 3$을 얻는 것입니다.
:::

:::check[$p$에서 영역 바깥까지의 거리가 $\delta$이고 $1/f'(p) = 4\delta$이면 바깥에서 $p$에 가장 가까운 점은 몇 개입니까?]
하나입니다. (5)에 의해 바깥은 $p + tu$($\delta \le t$) 꼴의 반직선이고 그 점에서 $p$까지의 거리는 $t$이므로, $t = \delta$인 점만 가장 가깝습니다.
:::

:::check[(2)의 왼쪽을 증명하는 데 쾨베의 1/4 정리의 어려운 부분이 필요합니까?]
필요하지 않습니다. 쓰인 것은 1/4 정리의 (5)이고, 그 증명은 역함수에 슈바르츠 보조정리를 쓴 것입니다. 둘째 계수의 어림이 필요한 것은 오른쪽입니다.
:::
