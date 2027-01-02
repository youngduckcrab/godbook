---
title: 홀사상과 실사영공간의 류
title_en: Odd Maps and the Class of Real Projective Space
aliases: [홀사상의 사상도, 짝사상의 사상도, 실사영공간 사이의 사상, degree of an odd map, degree of an even map]
kind: theorem
field: algebraic-topology
msc: ["55M25", "55M20", "55N45"]
level: grad
summary: "구면 사이의 연속인 홀함수가 실사영공간 사이에 유도하는 사상은 1차 류를 1차 류로 보낸다. 이로부터 구면에서 자신으로 가는 연속인 홀함수의 사상도는 홀수이고 짝함수의 사상도는 짝수임을 증명한다. 또 높은 차원의 실사영공간에서 낮은 차원으로 가는 연속함수는 모두 구면으로 들어올려짐을 보인다."
requires: [integers-modulo-n, quotient-topology, covering-map, unit-sphere-in-rn, orbit-space-examples, degree-of-a-sphere-map, singular-homology-of-sphere-maps, singular-cohomology, universal-coefficient-theorem-for-cohomology, cohomology-rings-of-tori-and-sphere-products, double-cover-cohomology-sequence, cohomology-ring-of-real-projective-space, borsuk-ulam-theorem]
proof: full
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "38 Applications 의 Theorem 38.9, p. 114"
    checked: original
    note: "(1)과 비고 '낮은 차원의 구면으로 가는 홀함수'의 근거이다. 출처는 대척점을 잇는 경로가 1차 호몰로지를 생성한다는 것으로 1차 류가 1차 류로 감을 보이고, 이 항목은 이중 덮개의 류의 자연성으로 보인다."
  - ref: isabelle-hol-homology
    loc: "Borsuk_odd_mapping_degree_step, Invariance_of_Domain.thy:10–14"
    checked: original
    note: "출처의 정리는 적도를 적도로 보내는 연속인 홀함수의 사상도와 그것을 적도로 제한한 것의 사상도의 차가 짝수라는 것이다. (2)와 가까운 진술이지만 증명의 길이 다르다. 이 항목은 적도를 보존한다고 가정하지 않고 전이 준동형을 쓴다."
  - ref: benedetti-differential-topology
    loc: "12.7. Borsuk-Ulam theorem, Proposition 12.10, Corollary 12.11, pp.223–225"
    checked: original
    note: "Proposition 12.10 은 n 차원 구면에서 n − 1 차원 구면으로 가는 연속인 홀사상이 없다는 것이고, Corollary 12.11 은 그것에서 얻는 보르수크–울람 정리이다. 비고 '낮은 차원의 구면으로 가는 홀함수'와 겹친다. 출처도 사영공간 사이에 유도된 사상을 보지만, 코호몰로지 환 대신 기본군과 보르디즘 류를 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
계수는 [[integers-modulo-n|법 2의 정수]] $\mathbb{Z}_2$이고 $H^p(X) = H^p(X; \mathbb{Z}_2)$로 쓴다. $m, n \ge 0$은 정수이다. $\mathbb{S}^n$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것이다. $n \ge 1$일 때 $\mathbb{R}\mathrm{P}^n$은 [[orbit-space-examples|작용으로 얻는 피복의 예]]의 실사영공간이고, 한 점 공간 $\mathbb{R}\mathrm{P}^0$과 $q_n : \mathbb{S}^n \to \mathbb{R}\mathrm{P}^n$, 류 $w_n \in H^1(\mathbb{R}\mathrm{P}^n)$은 [[double-cover-cohomology-sequence|이중 덮개의 코호몰로지 완전열]]의 (7)의 것이다. 사상도는 [[degree-of-a-sphere-map|구면 사이 사상의 사상도]], 들어올림은 [[covering-map|피복 사상]]의 것이다.

연속함수 $f : \mathbb{S}^m \to \mathbb{S}^n$이 모든 $x$에서 $f(-x) = -f(x)$이면 **홀사상**(odd map), 모든 $x$에서 $f(-x) = f(x)$이면 **짝사상**(even map)이라 한다.

다음이 성립한다.

1. (유도하는 사상) $f : \mathbb{S}^m \to \mathbb{S}^n$이 홀사상이면 $g \circ q_m = q_n \circ f$인 함수 $g : \mathbb{R}\mathrm{P}^m \to \mathbb{R}\mathrm{P}^n$이 정확히 하나 있고, $g$는 연속이며 $g^*w_n = w_m$이다.
2. (홀사상의 사상도) $n \ge 1$이고 $f : \mathbb{S}^n \to \mathbb{S}^n$이 홀사상이면 $f$의 사상도는 홀수이다.
3. (짝사상의 사상도) $n \ge 1$이고 $f : \mathbb{S}^n \to \mathbb{S}^n$이 짝사상이면 $f$의 사상도는 짝수이다.
4. (실사영공간 사이의 사상)
   - (i) $Z$가 공집합이 아니고 경로연결이며 국소 경로연결이라 하자. 연속함수 $g : Z \to \mathbb{R}\mathrm{P}^n$에 대하여 $q_n \circ h = g$인 연속함수 $h : Z \to \mathbb{S}^n$이 있는 것은 정확히 $g^*w_n = 0$일 때이다.
   - (ii) $m > n$이고 $g : \mathbb{R}\mathrm{P}^m \to \mathbb{R}\mathrm{P}^n$이 연속이면 $g^*w_n = 0$이고, $q_n \circ h = g$인 연속함수 $h : \mathbb{R}\mathrm{P}^m \to \mathbb{S}^n$이 있다. 따라서 모든 $p \ge 1$에서 $g^* : H^p(\mathbb{R}\mathrm{P}^n) \to H^p(\mathbb{R}\mathrm{P}^m)$은 $0$이다.
:::

:::english
Coefficients are $\mathbb{Z}_2$ and $H^p(X) = H^p(X; \mathbb{Z}_2)$. Let $m, n \ge 0$ be integers. $q_n : \mathbb{S}^n \to \mathbb{R}\mathrm{P}^n$ is the standard double cover, where $\mathbb{R}\mathrm{P}^0$ is a one-point space, and $w_n \in H^1(\mathbb{R}\mathrm{P}^n)$ is its class. Degrees of maps between spheres and lifts are as in their entries.

A continuous map $f : \mathbb{S}^m \to \mathbb{S}^n$ is called an **odd map** if $f(-x) = -f(x)$ for all $x$, and an **even map** if $f(-x) = f(x)$ for all $x$.

The following hold.

1. (The induced map) If $f : \mathbb{S}^m \to \mathbb{S}^n$ is an odd map, there is exactly one function $g : \mathbb{R}\mathrm{P}^m \to \mathbb{R}\mathrm{P}^n$ with $g \circ q_m = q_n \circ f$. It is continuous, and $g^*w_n = w_m$.
2. (Degree of an odd map) If $n \ge 1$ and $f : \mathbb{S}^n \to \mathbb{S}^n$ is an odd map, then the degree of $f$ is odd.
3. (Degree of an even map) If $n \ge 1$ and $f : \mathbb{S}^n \to \mathbb{S}^n$ is an even map, then the degree of $f$ is even.
4. (Maps between projective spaces)
   - (i) Let $Z$ be nonempty, path connected and locally path connected. For a continuous $g : Z \to \mathbb{R}\mathrm{P}^n$ there is a continuous $h : Z \to \mathbb{S}^n$ with $q_n \circ h = g$ if and only if $g^*w_n = 0$.
   - (ii) If $m > n$ and $g : \mathbb{R}\mathrm{P}^m \to \mathbb{R}\mathrm{P}^n$ is continuous, then $g^*w_n = 0$, and there is a continuous $h : \mathbb{R}\mathrm{P}^m \to \mathbb{S}^n$ with $q_n \circ h = g$. Hence $g^* : H^p(\mathbb{R}\mathrm{P}^n) \to H^p(\mathbb{R}\mathrm{P}^m)$ is $0$ for all $p \ge 1$.
:::

## 직관

홀사상은 대척점의 쌍을 대척점의 쌍으로 보내므로 실사영공간 사이의 사상이 됩니다. $x$에서 $-x$로 가는 길은 $f(x)$에서 $-f(x)$로 가는 길이 되고, 아래에서 보면 한 바퀴 돌 때 짝점으로 바뀌는 길이 다시 그런 길이 됩니다. 이것이 $g^*w_n = w_m$의 뜻입니다.

같은 차원에서는 이 한 줄이 모든 차수를 정합니다. $w_n$이 그대로이면 $w_n^n$도 그대로이고, 전이 준동형은 가장 높은 차수에서 구면의 류와 실사영공간의 류를 일대일로 이어 줍니다. 그래서 $f$는 구면의 법 2 류도 그대로 둡니다. 사상도를 법 2로 보면 $1$이라는 말입니다. 짝사상은 반대입니다. 구면을 실사영공간으로 접었다가 펴지 않고 그대로 보내므로, 접는 동안 같은 곳을 두 번 덮어 사상도가 짝수가 됩니다.

매끄러운 홀함수의 법 2 감음수가 $1$이라는 것은 [[odd-maps-have-odd-winding-number|구면 위의 홀함수의 법 2 감음수]]에서 미분가능성을 써서 보였습니다. 여기서는 연속만 가정하고, 정수인 사상도의 홀짝을 정합니다.

차원이 내려갈 때는 환의 구조가 길을 막습니다. $\mathbb{R}\mathrm{P}^n$에서는 $w_n$의 $n + 1$제곱이 $0$인데 $\mathbb{R}\mathrm{P}^m$에서 $w_m$의 같은 거듭제곱은 $0$이 아닙니다. 그래서 $w_n$은 $w_m$으로 갈 수 없고 $0$으로 가야 합니다.

## 증명

:::idea
이중 덮개의 류와 전이 준동형의 자연성을 $f$와 $g$에 쓴다. 가장 높은 차수에서 전이 준동형 $H^n(\mathbb{S}^n) \to H^n(\mathbb{R}\mathrm{P}^n)$은 동형사상이다.
:::

:::hint
$H^{n+1}(\mathbb{R}\mathrm{P}^n)$이 영가군이라는 것에서 $H^n(\mathbb{S}^n)$에서 나가는 전이 준동형에 대해 무엇을 알 수 있는가?
:::

:::hint
(4)의 (ii)에서 $g^*w_n = c\,w_m$이라 두고 $n + 1$제곱을 비교한다.
:::

:::proof
$q_n$의 이중 덮개의 $\tau$는 $\tau(x) = -x$이다.

**(1).** $q_m(x) = q_m(x')$이면 $x' = \pm x$이고 $f(x') = \pm f(x)$이므로 $q_n(f(x)) = q_n(f(x'))$이다. $q_m$은 전사이므로 $g$가 정확히 하나 있다. $m \ge 1$이면 $q_m$은 몫사상이고 $g \circ q_m$이 연속이므로 $g$는 연속이다([[quotient-topology|몫위상]]). $m = 0$이면 정의역이 한 점 공간이다. $q_n \circ f = g \circ q_m$이고 $f$는 두 $\tau$와 맞바뀌므로 [[double-cover-cohomology-sequence|이중 덮개의 코호몰로지 완전열]]의 (5)에 의해 $g^*w_n = w_m$이다.

**(2).** $H^n(\mathbb{S}^n)$과 $H^n(\mathbb{R}\mathrm{P}^n)$은 모두 차원이 $1$이고 $H^{n+1}(\mathbb{R}\mathrm{P}^n)$은 영가군이다([[cohomology-rings-of-tori-and-sphere-products|원환면과 구면의 곱의 코호몰로지 환]]의 구면의 류, [[cohomology-ring-of-real-projective-space|실사영공간의 법 2 코호몰로지 환]]의 (1)). 이중 덮개의 코호몰로지 완전열의 (4)에서
$$
\begin{aligned}
&H^n(\mathbb{S}^n) \xrightarrow{\ (q_n)_!\ } H^n(\mathbb{R}\mathrm{P}^n) \\
&\quad \to H^{n+1}(\mathbb{R}\mathrm{P}^n)
\end{aligned}
$$
이 완전하므로 $(q_n)_!$는 전사이고, 차원이 같으므로 동형사상이다. $g$를 (1)의 것이라 하면 $g^*(w_n^n) = (g^*w_n)^n = w_n^n$이고 $w_n^n$은 $H^n(\mathbb{R}\mathrm{P}^n)$의 기저이므로 $H^n(\mathbb{R}\mathrm{P}^n)$에서 $g^*$는 항등함수이다. 같은 항목의 (5)에 의해
$$
(q_n)_! \circ f^* = g^* \circ (q_n)_! = (q_n)_!
$$
이므로 $H^n(\mathbb{S}^n)$에서 $f^*$는 항등함수이다.

$f$의 사상도를 $d$라 하고 $u$를 $H^n(\mathbb{S}^n)$의 기저, $\zeta_n$을 $H_n(\mathbb{S}^n; \mathbb{Z}_2)$의 표준 생성원이라 하자. 체 계수에서 평가 준동형은 동형사상이므로([[universal-coefficient-theorem-for-cohomology|코호몰로지의 보편 계수 정리]]의 (4)의 (ii)) $\langle u, \zeta_n \rangle = 1$이다. [[singular-homology-of-sphere-maps|사상도와 특이 호몰로지]]의 (2)에 의해 $f_*\zeta_n = d \cdot \zeta_n$이고
$$
\begin{aligned}
1 &= \langle f^*u, \zeta_n \rangle = \langle u, f_*\zeta_n \rangle \\
&= d \cdot \langle u, \zeta_n \rangle = d \cdot 1 \in \mathbb{Z}_2
\end{aligned}
$$
이다. 따라서 $d$는 홀수이다.

**(3).** $f(-x) = f(x)$이므로 $f = h \circ q_n$인 연속함수 $h : \mathbb{R}\mathrm{P}^n \to \mathbb{S}^n$이 있고 $f^* = q_n^* \circ h^*$이다. 긴 완전열에서 $q_n^* : H^n(\mathbb{R}\mathrm{P}^n) \to H^n(\mathbb{S}^n)$의 상은 $(q_n)_!$의 핵이고, (2)에서 $(q_n)_!$는 동형사상이므로 $q_n^* = 0$이다. 그러므로 $H^n(\mathbb{S}^n)$에서 $f^* = 0$이고, 앞의 계산에서 $d \cdot 1 = \langle f^*u, \zeta_n \rangle = 0$이다.

**(4).** (i) 이중 덮개의 코호몰로지 완전열의 (6)이다. (ii) $m > n \ge 0$이므로 $m \ge 1$이고 $g^*w_n = c\,w_m$인 $c \in \mathbb{Z}_2$가 있다. $w_n^{n+1} = 0$이므로 $c^{n+1}w_m^{n+1} = 0$이고, $n + 1 \le m$이므로 $w_m^{n+1} \ne 0$이다. 따라서 $c = 0$이다. $\mathbb{R}\mathrm{P}^m$은 공집합이 아니고 경로연결이며 국소 경로연결이므로(작용으로 얻는 피복의 예의 (3)의 (ii)) (i)에 의해 $h$가 있다. $1 \le p \le n$이면 $H^p(\mathbb{R}\mathrm{P}^n)$의 기저 $w_n^p$가 $0$으로 가고, $p > n$이면 정의역이 영가군이다.
:::

:::remark[낮은 차원의 구면으로 가는 홀함수]
$f : \mathbb{S}^m \to \mathbb{S}^n$이 홀사상이면 (1)에서 $w_m^{n+1} = g^*(w_n^{n+1}) = 0$이므로 $n + 1 > m$, 곧 $m \le n$이다. 이것은 [[borsuk-ulam-theorem|보르수크–울람 정리]]의 (3)의 다른 증명이다. 그 항목은 매끄러운 사상과 영점의 개수를 쓰고, 여기서는 코호몰로지 환을 쓴다.
:::

## 예시와 반례

:::example[원에서의 거듭제곱]
$n = 1$이고 $\mathbb{S}^1$을 원 $\mathbb{T}$로 보면 $z^k$는 사상도가 $k$입니다. $(-z)^k = (-1)^kz^k$이므로 $k$가 홀수이면 홀사상, 짝수이면 짝사상이고 (2)와 (3)에 맞습니다.
:::

:::example[항등함수와 대척 사상]
$\mathbb{S}^n$의 항등함수와 대척 사상은 홀사상이고, 사상도는 $1$과 $(-1)^{n+1}$로 모두 홀수입니다. 상수함수는 짝사상이고 사상도가 $0$입니다.
:::

:::counterexample[홀수라고 홀사상은 아니다]
(2)의 역은 성립하지 않습니다. 항등함수를 한 점의 작은 근방에서만 조금 움직인 $\mathbb{S}^n \to \mathbb{S}^n$은 항등함수와 호모토픽이어서 사상도가 $1$이지만, 대척점의 쌍을 대척점의 쌍으로 보내지 않습니다.
:::

:::counterexample[차원이 같을 때의 들어올림]
(4)의 (ii)에서 $m = n \ge 1$이면 거짓입니다. $\mathbb{R}\mathrm{P}^n$의 항등함수는 $w_n$을 $w_n \ne 0$으로 보내므로 $\mathbb{S}^n$으로 들어올려지지 않습니다.
:::

## 확인 질문

:::check[짝수 차원의 짝사상]
$n$이 짝수이고 $f : \mathbb{S}^n \to \mathbb{S}^n$이 짝사상이면 사상도는 무엇입니까?

---

$0$입니다. 대척 사상을 $\alpha$라 하면 $f \circ \alpha = f$이고, 사상도는 합성에서 곱해지며 $\alpha$의 사상도는 $(-1)^{n+1} = -1$입니다. $f$의 사상도를 $d$라 하면 $-d = d$이므로 $d = 0$입니다. $n$이 홀수이면 $z^2$처럼 $0$이 아닐 수 있습니다.
:::

:::check[실사영평면에서 원으로]
연속함수 $\mathbb{R}\mathrm{P}^2 \to \mathbb{R}\mathrm{P}^1$은 어떤 것들입니까?

---

(4)의 (ii)에 의해 모두 $q_1 \circ h$의 꼴이고 $h : \mathbb{R}\mathrm{P}^2 \to \mathbb{S}^1$은 연속입니다. $\mathbb{R}\mathrm{P}^2$의 기본군은 원소가 둘이고 원의 기본군 $\mathbb{Z}$에는 위수가 $2$인 원소가 없으므로 $h$는 실직선으로 들어올려지고, 따라서 영호모토픽입니다. 처음의 함수도 영호모토픽입니다.
:::
