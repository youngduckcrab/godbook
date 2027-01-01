---
title: SL₂(ℤ) 의 기본 영역
title_en: The Fundamental Domain of SL₂(ℤ)
aliases: [표준 기본 영역, 기본 영역, standard fundamental domain, fundamental domain of the modular group]
kind: theorem
field: number-theory
msc: ["11", "30"]
level: undergrad
summary: "실수부의 절댓값이 1/2 이하이고 절댓값이 1 이상인 상반평면의 점 전체를 𝐅 라 하면, 상반평면의 모든 점은 SL₂(ℤ) 의 어떤 원소로 𝐅 안에 옮겨진다. 𝐅 의 점은 자기 궤도에서 허수부가 가장 큰 점이고, 𝐅 를 어떤 높이에서 자른 집합은 콤팩트이다."
requires: [upper-half-plane, moebius-action-on-upper-half-plane, two-generators-of-sl2z, lattice-lower-bound, modular-group-is-a-free-product, orbit-of-an-action, modulus-of-complex-number, complex-triangle-inequality, complex-conjugate, square-root-exists, floor-function, open-set-in-metric-space, open-sets-of-a-metric-space, compact-subsets-of-complex-plane, zero-derivative-on-a-region, subset-of-finite-set, image-of-finite-set, maximum-of-finite-set]
proof: full
sources:
  - ref: stein-modular-forms
    loc: "2.2절, Theorem 2.11 의 앞 문단, p.17"
    checked: original
    note: "출처는 이 항목의 𝐅 와 같은 집합을 'The standard fundamental domain' 이라 부른다. 이 항목의 정리들은 그 자리에 진술되어 있지 않다."
  - ref: cohen-introduction-modular-forms
    loc: "3.2절 첫 문단, p.11; Fig. 2, p.12; Proposition 3.8 의 뒤 문단, p.13"
    checked: original
    note: "출처의 기본 영역은 {−1/2 ≤ Re τ < 1/2, |τ| ≥ 1} 로, 이 항목의 𝐅 에서 세로 변 하나를 뺀 것이다. 출처는 증명을 생략한다고 밝히고, 모든 점의 상이 이 집합 안에 하나뿐이라고 적는다. 이 유일성은 원호 |τ| = 1 위에서는 성립하지 않는다. 예컨대 (5 + 12i)/13 와 (−5 + 12i)/13 는 둘 다 출처의 집합에 들고, −1/τ 로 서로 옮겨진다. Proposition 3.8 의 뒤 문단은 S, T 가 군을 생성한다는 것이 이 집합이 기본 영역이라는 것과 본질적으로 동치라고 적는다. 이 항목은 (2)의 증명에서 생성한다는 정리를 쓰지 않는다."
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/Modular.lean:264 (exists_max_im), 343 (im_lt_im_S_smul), 352 (fd), 385 (three_le_four_mul_im_sq_of_mem_fd), 411 (exists_smul_mem_fd), 818 (isClosed_coe_fd), 924 (coe_truncatedFundamentalDomain), 940 (isCompact_truncatedFundamentalDomain)"
    checked: original
    note: "(1), (2)와 증명의 길, 곧 허수부가 최대인 원소를 잡고 T 의 거듭제곱과 S 로 𝐅 에 드는 것을 보이는 길이 같다. 출처는 최대인 원소를 고유사상과 필터로 얻고, 이 항목은 유한 개의 아랫줄 가운데 최솟값으로 얻는다. 실수부는 출처가 절댓값의 최솟값으로, 이 항목은 바닥 함수로 맞춘다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 군 $SL_2(\mathbb{Z})$는 [[modular-group-is-a-free-product|모듈러 군은 자유곱이다]], 그 작용 $\gamma \cdot z$는 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]], $S$, $T$와 아랫줄은 [[two-generators-of-sl2z|SL₂(ℤ) 의 두 행렬 S, T 와 아랫줄]]의 것이고, 궤도는 [[orbit-of-an-action|궤도]]의 것이다. 닫힌집합은 [[open-set-in-metric-space]], 콤팩트 부분집합은 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 것이고, $\sqrt{3}$은 [[square-root-exists]]의 것이다.

**기본 영역.**
$$
\mathbf{F} = \Bigl\{z \in \mathfrak{H} : |\operatorname{Re} z| \le \frac{1}{2},\ |z| \ge 1\Bigr\}
$$
을 $SL_2(\mathbb{Z})$의 **기본 영역**(fundamental domain)이라 한다. "기본 영역"은 한 덩어리의 이름이다. $\mathbf{F}$는 열린집합이 아니므로 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 뜻의 영역은 아니다.

다음이 성립한다.

1. ($\mathbf{F}$의 모양) $z \in \mathbf{F}$이면 $\operatorname{Im} z \ge \sqrt{3}/2$이고, 등호가 성립하는 $\mathbf{F}$의 점은 $\dfrac{-1 + \sqrt{3}\,i}{2}$와 $\dfrac{1 + \sqrt{3}\,i}{2}$ 둘뿐이다. $\mathbf{F}$는 $\mathbb{C}$의 닫힌집합이고, 모든 실수 $Y$에서 $\{z \in \mathbf{F} : \operatorname{Im} z \le Y\}$는 $\mathbb{C}$의 콤팩트 부분집합이다.
2. (모든 점을 $\mathbf{F}$로 옮기기) 모든 $z \in \mathfrak{H}$에 대하여 $\gamma \cdot z \in \mathbf{F}$인 $\gamma \in SL_2(\mathbb{Z})$가 있다. 곧 $SL_2(\mathbb{Z})$의 작용의 모든 궤도는 $\mathbf{F}$의 점을 갖는다.
3. (분모의 크기) $z \in \mathbf{F}$이고 $c$, $d$가 둘 다 $0$은 아닌 정수이면 $|cz + d| \ge 1$이다. 등호가 성립하는 것은 정확히 다음 셋 가운데 하나일 때이다.
   - (i) $c = 0$이고 $|d| = 1$이다.
   - (ii) $|c| = 1$, $d = 0$이고 $|z| = 1$이다.
   - (iii) $|c| = |d| = 1$이고 $|z| = 1$이며 $\operatorname{Re} z = -\dfrac{cd}{2}$이다.
4. (허수부의 최댓값) $z \in \mathbf{F}$이면 모든 $\gamma \in SL_2(\mathbb{Z})$에서 $\operatorname{Im}(\gamma \cdot z) \le \operatorname{Im} z$이다. 따라서 모든 궤도에서 허수부는 최댓값을 갖고, 궤도에 드는 $\mathbf{F}$의 점은 모두 그 최댓값을 허수부로 갖는다.
:::

:::english
The upper half-plane $\mathfrak{H}$, the group $SL_2(\mathbb{Z})$, its action $\gamma \cdot z$, and $S$, $T$ and bottom rows are those of the entries on the upper half-plane, on the modular group as a free product, on the action of $SL_2(\mathbb{Z})$ on the upper half-plane, and on the matrices $S$ and $T$ of $SL_2(\mathbb{Z})$; orbits are those of the entry on orbits. Closed sets and compact subsets are those of the entries on open sets in a metric space and on compact subsets of the complex plane, and $\sqrt{3}$ is that of the entry on the existence of square roots.

**Fundamental domain.** The set
$$
\mathbf{F} = \Bigl\{z \in \mathfrak{H} : |\operatorname{Re} z| \le \frac{1}{2},\ |z| \ge 1\Bigr\}
$$
is called the **fundamental domain** of $SL_2(\mathbb{Z})$. "Fundamental domain" is a single name: $\mathbf{F}$ is not an open set, so it is not a region in the sense of the entry on regions and functions with zero derivative.

The following hold.

1. (Shape of $\mathbf{F}$) If $z \in \mathbf{F}$, then $\operatorname{Im} z \ge \sqrt{3}/2$, and the only points of $\mathbf{F}$ with equality are $\dfrac{-1 + \sqrt{3}\,i}{2}$ and $\dfrac{1 + \sqrt{3}\,i}{2}$. $\mathbf{F}$ is a closed set of $\mathbb{C}$, and for every real number $Y$ the set $\{z \in \mathbf{F} : \operatorname{Im} z \le Y\}$ is a compact subset of $\mathbb{C}$.
2. (Moving every point into $\mathbf{F}$) For every $z \in \mathfrak{H}$ there is a $\gamma \in SL_2(\mathbb{Z})$ with $\gamma \cdot z \in \mathbf{F}$. That is, every orbit of the action of $SL_2(\mathbb{Z})$ contains a point of $\mathbf{F}$.
3. (Size of denominators) If $z \in \mathbf{F}$ and $c$, $d$ are integers, not both $0$, then $|cz + d| \ge 1$. Equality holds exactly in one of the following three cases.
   - (i) $c = 0$ and $|d| = 1$.
   - (ii) $|c| = 1$, $d = 0$ and $|z| = 1$.
   - (iii) $|c| = |d| = 1$, $|z| = 1$ and $\operatorname{Re} z = -\dfrac{cd}{2}$.
4. (Largest imaginary part) If $z \in \mathbf{F}$, then $\operatorname{Im}(\gamma \cdot z) \le \operatorname{Im} z$ for every $\gamma \in SL_2(\mathbb{Z})$. Hence the imaginary part attains a maximum on every orbit, and all points of $\mathbf{F}$ in the orbit have this maximum as their imaginary part.
:::

## 직관

$\mathbf{F}$는 두 세로선 $\operatorname{Re} z = -1/2$, $\operatorname{Re} z = 1/2$ 사이에서 원 $|z| = 1$의 위쪽을 모은, 위로 끝없이 뻗은 띠입니다. 아래쪽 경계는 원호이고, 두 모서리가 (1)의 두 점입니다.

점 $z$를 $\mathbf{F}$로 옮기는 방법은 두 가지 일을 되풀이하는 것입니다. 실수부가 벗어나 있으면 정수만큼 옆으로 옮기고, 원 안쪽에 있으면 $-1/z$로 뒤집어 위로 올립니다. 옆으로 옮길 때는 허수부가 그대로이고 뒤집을 때는 커집니다. 허수부가 끝없이 커질 수 없다는 것이 이 일이 끝나는 까닭입니다. 궤도에 있는 점의 허수부는 $\operatorname{Im} z/|cz + d|^2$이고, $|cz + d|$가 작은 순서쌍 $(c, d)$는 유한 개뿐이기 때문입니다. 증명은 되풀이를 말하지 않고, 처음부터 허수부가 가장 큰 점을 잡습니다.

(3)은 $\mathbf{F}$의 두 조건을 한 번에 씁니다. $|z| \ge 1$은 $|cz + d|^2$의 $c^2|z|^2$을, $|\operatorname{Re} z| \le 1/2$은 가운데 항 $2cd \operatorname{Re} z$를 누릅니다.

:::figure{name="fundamental-domain-of-sl2z" alt="상반평면을 나눈 조각들 가운데 주황으로 칠한 기본 영역 F가 있다. 점 0에서 출발한 점선이 S와 T의 거듭제곱으로 네 번 옮겨져 F 안의 점 4에 이른다."}
$z$를 고르면 직관에서 말한 대로 옆으로 옮기고($T$의 거듭제곱) 뒤집어($S$) $\mathbf{F}$의 점에 이르는 길을 보여 줍니다. 처음 그림은 아래 예시의 $z = \frac{4 + i}{10}$입니다. $(a, b; c, d)$는 윗줄이 $a$, $b$이고 아랫줄이 $c$, $d$인 행렬입니다. 파랑 선은 $\mathbf{F}$를 옮긴 조각들의 경계이고, 실수축 가까이의 작은 조각은 생략했습니다. 적은 값은 소수 둘째 자리까지 반올림했습니다.
:::

## 증명

:::idea
$|cz + d| \le 1$인 순서쌍은 유한 개이므로, 궤도에서 허수부가 가장 큰 점이 있다. 그 점을 옆으로 옮겨 실수부를 맞추면, 원 안쪽에 있을 수 없다.
:::

:::hint
아랫줄이 $(c, d)$인 원소로 옮긴 점의 허수부가 가장 크려면 $|cz + d|$는 어떠해야 하는가?
:::

:::hint
$|w| < 1$이면 $w$와 $-1/w$ 가운데 어느 쪽의 허수부가 큰가?
:::

:::hint
$|cz + d|^2$을 $|z|^2$과 $\operatorname{Re} z$로 전개하고 $\mathbf{F}$의 두 조건을 넣어 보라.
:::

:::proof
**3의 증명.** $x = \operatorname{Re} z$로 두면 $|cz + d|^2 = (cz + d)(c\overline{z} + d) = c^2|z|^2 + 2cdx + d^2$이다. $|z| \ge 1$이고 $|2x| \le 1$이므로
$$
\begin{aligned}
|cz + d|^2 &\ge c^2 - |cd| + d^2 \\
&= (|c| - |d|)^2 + |cd|
\end{aligned}
$$
이다. 오른쪽을 $q$라 하자. $q$는 정수이다. $cd \ne 0$이면 $q \ge |cd| \ge 1$이고, $cd = 0$이면 $c$, $d$ 가운데 하나는 $0$이고 다른 하나는 $0$이 아니므로 $q = (|c| - |d|)^2 \ge 1$이다. 따라서 $|cz + d| \ge 1$이다.

$|cz + d| = 1$이면 $q = 1$이고, 위에서 쓴 두 부등식 $c^2|z|^2 \ge c^2$, $2cdx \ge -|cd|$는 모두 등식이다. $cd \ne 0$이면 $|cd| = 1$이므로 $|c| = |d| = 1$이다. 이때 $|z| = 1$이고 $2cdx = -1$이며, $(cd)^2 = 1$이므로 $x = -cd/2$이다. 이것이 (iii)이다. $cd = 0$이면 $c$, $d$ 가운데 $0$이 아닌 것의 절댓값이 $1$이다. $c = 0$이면 (i)이고, $d = 0$이면 $|c| = 1$이고 $|z|^2 = 1$이므로 (ii)이다.

거꾸로 (i)에서는 $|cz + d| = |d| = 1$, (ii)에서는 $|cz + d| = |c||z| = 1$이고, (iii)에서는 $|cz + d|^2 = 1 + 2cd \cdot (-cd/2) + 1 = 1$이다.

**4의 증명.** $\gamma$의 아랫줄이 $(c, d)$이면 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 (2)에 의해 $\operatorname{Im}(\gamma \cdot z) = \operatorname{Im} z/|cz + d|^2$이고, $c$, $d$는 둘 다 $0$은 아니므로 (3)에 의해 이 값은 $\operatorname{Im} z$ 이하이다. 나머지는 (2)에서 나온다. 궤도는 $\mathbf{F}$의 점 $w$를 갖고, 그 궤도의 모든 점은 $\gamma \cdot w$ 꼴이므로 $\operatorname{Im} w$가 최댓값이다.

**2의 증명.** $z \in \mathfrak{H}$라 하고, 서로소인 정수의 순서쌍 $(c, d)$로서 $|cz + d| \le 1$인 것 전체의 집합을 $P$라 하자. $(0, 1) \in P$이고, $P$는 [[lattice-lower-bound|격자점 mz + n 의 아래 어림]]의 (2)의 유한집합의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이다. 유한집합의 상은 유한집합이므로([[image-of-finite-set|유한집합의 상]]의 1) [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 $P$의 원소 가운데 $|cz + d|$가 가장 작은 $(c_0, d_0)$이 있다. [[two-generators-of-sl2z|SL₂(ℤ) 의 두 행렬 S, T 와 아랫줄]]의 (3)에 의해 아랫줄이 $(c_0, d_0)$인 $\gamma_0 \in SL_2(\mathbb{Z})$가 있다.

모든 $\gamma \in SL_2(\mathbb{Z})$에서 $\operatorname{Im}(\gamma \cdot z) \le \operatorname{Im}(\gamma_0 \cdot z)$이다. $\gamma$의 아랫줄을 $(c, d)$라 하면 $c$, $d$는 서로소이므로, $(c, d) \in P$이거나 $|cz + d| > 1$이다. 어느 경우에나 $|cz + d| \ge |c_0z + d_0|$이므로 작용의 (2)에서 부등식을 얻는다.

$x = \operatorname{Re}(\gamma_0 \cdot z)$, $n = -\lfloor x + \frac{1}{2} \rfloor$로 두고 $w = T^n\gamma_0 \cdot z$라 하자. [[floor-function|바닥 함수]]의 (1)에 의해 $-n \le x + \frac{1}{2} < -n + 1$이므로 $-\frac{1}{2} \le x + n < \frac{1}{2}$이다. $w = \gamma_0 \cdot z + n$이므로 $|\operatorname{Re} w| \le 1/2$이고 $\operatorname{Im} w = \operatorname{Im}(\gamma_0 \cdot z)$이다. $|w| < 1$이라 하면 [[upper-half-plane|상반평면]]의 (3)에 의해
$$
\begin{aligned}
\operatorname{Im}(ST^n\gamma_0 \cdot z) &= \frac{\operatorname{Im} w}{|w|^2} > \operatorname{Im} w \\
&= \operatorname{Im}(\gamma_0 \cdot z)
\end{aligned}
$$
이어서 바로 앞 문단에 어긋난다. 따라서 $|w| \ge 1$이고 $w \in \mathbf{F}$이다. $\gamma = T^n\gamma_0$이 구하는 원소이다.

**1의 증명.** $z \in \mathbf{F}$이면 $(\operatorname{Im} z)^2 = |z|^2 - (\operatorname{Re} z)^2 \ge 1 - \frac{1}{4} = \frac{3}{4}$이고 $\operatorname{Im} z > 0$이므로 $\operatorname{Im} z \ge \sqrt{3}/2$이다. 등호는 $|z| = 1$이고 $|\operatorname{Re} z| = 1/2$일 때만 성립하고, 그런 점은 진술의 둘이다. 이 둘은 실제로 $\mathbf{F}$의 점이다. $i \in \mathbf{F}$이지만 $0 < t < 1$이면 $|ti| < 1$이어서 $ti \notin \mathbf{F}$이므로, $\mathbf{F}$는 $i$를 중심으로 하는 어떤 열린 공도 품지 않는다. 곧 $\mathbf{F}$는 열린집합이 아니다.

따라서 $\mathbf{F}$는 $|\operatorname{Re} z| \le 1/2$, $|z| \ge 1$, $\operatorname{Im} z \ge \sqrt{3}/2$인 복소수 전체의 집합이다. $p \notin \mathbf{F}$이면 세 실수 $|\operatorname{Re} p| - \frac{1}{2}$, $1 - |p|$, $\frac{\sqrt{3}}{2} - \operatorname{Im} p$ 가운데 양수인 것이 있다. 그것을 $s$라 하고 $|z - p| < s$라 하자. [[modulus-of-complex-number]]의 (6)과 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (4)에 의해 $\operatorname{Re} z$, $|z|$, $\operatorname{Im} z$는 각각 $\operatorname{Re} p$, $|p|$, $\operatorname{Im} p$와의 차의 절댓값이 $s$보다 작으므로, 차례로 $|\operatorname{Re} z| > 1/2$이거나 $|z| < 1$이거나 $\operatorname{Im} z < \sqrt{3}/2$이다. 곧 $B(p, s) \cap \mathbf{F} = \emptyset$이다. 따라서 $\mathbf{F}$는 닫힌집합이다.

$\{z \in \mathbf{F} : \operatorname{Im} z \le Y\}$는 $\mathbf{F}$와 $\{z : |\operatorname{Re} z| \le 1/2,\ \sqrt{3}/2 \le \operatorname{Im} z \le Y\}$의 교집합이다. 뒤의 것은 상반평면의 (5)에 의해 콤팩트 부분집합이고, 따라서 닫힌집합이고 유계이다. 두 닫힌집합의 교집합은 닫힌집합이고([[open-sets-of-a-metric-space|거리공간의 열린집합의 성질]]의 (5)의 (ii)) 유계인 집합의 부분집합은 유계이므로, [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (1)에 의해 결론을 얻는다.
:::

## 예시와 반례

:::example[$z = \dfrac{4 + i}{10}$를 $\mathbf{F}$로 옮기기]
$|z|^2 = 17/100 < 1$이므로 뒤집습니다. $S \cdot z = -\overline{z}/|z|^2 = \dfrac{-40 + 10i}{17}$이고, 실수부가 $-2.35\cdots$이므로 $2$를 더해 $\dfrac{-6 + 10i}{17}$를 얻습니다. 절댓값의 제곱이 $136/289 = 8/17 < 1$이므로 다시 뒤집으면 $\dfrac{3 + 5i}{4}$이고, $1$을 빼면 $w = \dfrac{-1 + 5i}{4}$입니다. $|w|^2 = 26/16 > 1$이므로 $w \in \mathbf{F}$입니다. 쓴 원소는 $\gamma = T^{-1}ST^2S = \begin{pmatrix} -3 & 1 \\ 2 & -1 \end{pmatrix}$입니다. 허수부는 $1/10$에서 $10/17$, $5/4$로 커졌고, $|2z - 1|^2 = 2/25$이므로 작용의 (2)로 구한 $\dfrac{1/10}{2/25} = \dfrac{5}{4}$도 마지막 허수부와 맞습니다.
:::

:::example[$i$의 궤도에서 가장 높은 점]
$i \in \mathbf{F}$이므로 (4)에 의해 $i$와 같은 궤도에 있는 점의 허수부는 모두 $1$ 이하입니다. 아랫줄이 $(c, d)$인 원소로 옮긴 점의 허수부는 $1/(c^2 + d^2)$입니다. 이 값이 $1$인 아랫줄은 $(0, \pm 1)$과 $(\pm 1, 0)$뿐이고, 이때 $i$는 $i + n$ 꼴의 점으로 옮겨집니다. 그 가운데 $\mathbf{F}$의 점은 $i$ 하나입니다.
:::

:::counterexample[허수부가 최대이지만 $\mathbf{F}$의 점이 아닌 $2i + 1$]
$2i \in \mathbf{F}$이므로 $2i$의 궤도에서 허수부의 최댓값은 $2$입니다. $T \cdot 2i = 2i + 1$의 허수부도 $2$이지만 실수부가 $1$이므로 $\mathbf{F}$의 점이 아닙니다. (4)의 마지막 문장의 역은 성립하지 않습니다.
:::

:::counterexample[$|z| \ge 1$만으로는 모자란 $z = \dfrac{-9 + 5i}{10}$]
$|z|^2 = 106/100 \ge 1$이지만 $|z + 1|^2 = \dfrac{1 + 25}{100} = \dfrac{26}{100} < 1$입니다. (3)에서 $|\operatorname{Re} z| \le 1/2$이라는 조건을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$\{z \in \mathbf{F} : \operatorname{Im} z \le 4/5\}$는 어떤 집합인가?]
공집합입니다. (1)에 의해 $\mathbf{F}$의 점의 허수부는 $\sqrt{3}/2$ 이상이고, $\sqrt{3}/2 > 4/5$이기 때문입니다($3/4 > 16/25$). 공집합도 콤팩트이므로 (1)과 맞습니다.
:::

:::check[$\mathbf{F}$ 자신은 콤팩트인가?]
아닙니다. $\mathbf{F}$는 닫힌집합이지만 $1$ 이상인 모든 실수 $y$에서 $yi \in \mathbf{F}$이므로 유계가 아닙니다. 그래서 $\mathbf{F}$ 전체에서 함수의 최댓값을 말하려면 허수부가 큰 곳에서의 움직임을 따로 알아야 합니다.
:::
