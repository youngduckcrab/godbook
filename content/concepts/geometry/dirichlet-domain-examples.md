---
title: 디리클레 영역의 예
title_en: Examples of Dirichlet Domains
aliases: [모듈러 군의 디리클레 영역, 밀기의 디리클레 영역, 부채꼴 디리클레 영역, Dirichlet domain of the modular group, examples of Dirichlet domains]
kind: theorem
field: geometry
msc: ["20H10", "11F06", "51M10"]
level: undergrad
summary: "성분이 정수인 행렬이 주는 군, 가로로 미는 군, 양수를 곱하는 군, 한 점 둘레의 유한한 회전의 군에서 디리클레 영역을 끝까지 계산한다. 첫째 군에서 중심을 허수축의 높은 곳에 잡으면 모듈러 형식 입문의 기본 영역이 나온다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, natural-logarithm, complex-number, complex-conjugate, modulus-of-complex-number, complex-exponential-function, cosine-and-sine, periodicity-of-trigonometric-functions, definition-of-pi, inverse-cosine, unit-circle-parametrization, roots-of-unity, closed-set, compact-space, interior-and-closure, group, power-in-a-group, cyclic-subgroup, order-of-an-element, special-linear-group, cayley-transform, half-plane-automorphisms, moebius-action-on-upper-half-plane, fundamental-domain-of-sl2z, equivalent-points-in-fundamental-domain, hyperbolic-distance, hyperbolic-isometry, hyperbolic-circles-and-topology, hyperbolic-line, disc-model-of-hyperbolic-distance, isometries-of-the-half-plane, hyperbolic-reflection, elliptic-and-parabolic-isometries, hyperbolic-area, discrete-group-of-hyperbolic-isometries, discrete-subgroups-of-sl2r, dirichlet-domain]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "3.4.1 Fundamental and Dirichlet domains, Figure 3.15 과 Exercise 3.4.3, p.90; 4.1.2 Tubes, Exercise 4.1.4, p.110; 3.4.8 Flat tori, Exercise 3.4.10, p.95"
    checked: original
    note: "출처는 이상 꼭짓점이 하나 있는 삼각형 하나를 그림에 칠하고, 그것이 모듈러 군의 fundamental domain 임을 보이라는 연습문제로 둔다. (1)은 그 영역이 허수축 위의 it(t > 1) 에서의 디리클레 영역이라는 진술이고, 모든 점을 𝐅 로 옮길 수 있다는 것과 𝐅 안의 동치인 점의 분류를 써서 증명한다. 출처는 중심 p 를 바꾸면 디리클레 영역이 바뀐다고 적는다. 반례 '중심을 허수축 밖에 잡으면 다른 영역이 나온다'가 그 예이다. Exercise 4.1.4 는 축이 l 이고 거리 d 만큼 미는 쌍곡형 등거리사상 하나가 생성하는 군에서, 축 위의 점 q 의 디리클레 영역이 q 에서 양쪽으로 d/2 떨어진 점을 지나며 l 에 수직인 두 초평면 사이라는 연습문제이다. (3)에서 p 가 허수축 위에 있는 경우이고, 예시 '허수축 위의 점에서 곱하는 군'이 μ = 4 인 경우이다. (3)은 축 밖의 점에서도 말한다. Exercise 3.4.10 은 정수 벡터만큼 미는 군에서 모든 점의 디리클레 영역이 그 점을 중심으로 한 단위 정육면체라는 것이고, (2)와 같은 발상이다."
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/Modular.lean:352 (fd), 411 (exists_smul_mem_fd), 762 (eq_one_or_neg_one_of_mem_fdo_mem_fd), 897 (fdo_eq_interior_fd)"
    checked: original
    note: "(1)의 집합 𝐅 를 'fundamental domain' 으로 정의하고, 모든 점을 𝐅 로 옮길 수 있다는 것과 𝐅 의 내부의 점을 𝐅 로 옮기는 행렬이 ±1 뿐이라는 것을 보인다. (1)은 같은 집합을 한 점에서 거리가 가장 가깝다는 조건으로 얻는다."
  - ref: cohen-introduction-modular-forms
    loc: "3.2 Basic Results, 첫 문단, p.11; 6.1 Types of Subgroups, p.42"
    checked: original
    note: "p.42 는 정수만큼 가로로 미는 행렬의 군에서 너비가 1 인 세로 띠가 기본 영역이고 그 부피가 무한하다고 적는다. (2)에서 u = 1 인 경우이다. p.11 의 기본 영역은 𝐅 에서 세로 변 하나를 뺀 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
디리클레 영역 $\operatorname{Vor}_\Gamma(p)$는 [[dirichlet-domain|디리클레 영역]], "이산적으로 작용한다"는 [[discrete-group-of-hyperbolic-isometries|이산적으로 작용하는 등거리사상의 군]]의 것이다. $h_A$는 [[half-plane-automorphisms|상반평면의 쌍정칙 자기동형]], 쌍곡 등거리사상은 [[hyperbolic-isometry|쌍곡 등거리사상]], $\operatorname{Cay}_q$는 [[cayley-transform|케일리 변환]]의 것이고,
$$
\mathbf{F} = \Bigl\{z \in \mathfrak{H} : |\operatorname{Re} z| \le \frac{1}{2},\ |z| \ge 1\Bigr\}
$$
은 [[fundamental-domain-of-sl2z|SL₂(ℤ) 의 기본 영역]]의 기본 영역이다.

다음이 성립한다. 군은 모두 $\mathfrak{H}$에 이산적으로 작용하고, 적힌 점 $p$의 안정자는 모두 자명하다.

1. (**성분이 정수인 행렬의 군**) $\Gamma = \{h_A : A \in SL_2(\mathbb{Z})\}$이고 $t > 1$인 실수 $t$에 대하여 $p = it$이면
   $$
   \operatorname{Vor}_\Gamma(it) = \mathbf{F}
   $$
   이다.
2. (**가로로 미는 군**) $u$가 양의 실수이고 $\Gamma$가 $z$에서의 값이 $z + nu$인 함수 전체($n$은 정수)이면, $\mathfrak{H}$의 모든 점 $p$에서
   $$
   \begin{aligned}
   &\operatorname{Vor}_\Gamma(p) = \Bigl\{z \in \mathfrak{H} : \\
   &\quad |\operatorname{Re} z - \operatorname{Re} p| \le \frac{u}{2}\Bigr\}
   \end{aligned}
   $$
   이다. 이 집합은 쌍곡 넓이를 갖지 않는다.
3. (**양수를 곱하는 군**) $\mu > 1$인 실수 $\mu$에 대하여 $\Gamma$가 $z$에서의 값이 $\mu^nz$인 함수 전체($n$은 정수)이면, $\mathfrak{H}$의 모든 점 $p$에서
   $$
   \begin{aligned}
   &\operatorname{Vor}_\Gamma(p) = \Bigl\{z \in \mathfrak{H} : \\
   &\quad \frac{|p|}{\sqrt{\mu}} \le |z| \le \sqrt{\mu}\,|p|\Bigr\}
   \end{aligned}
   $$
   이다. 이 집합은 콤팩트가 아니다.
4. (**유한한 회전의 군**) $n$이 자연수이고 $q \in \mathfrak{H}$이며, $f$가 $f(q) = q$이고 $f'(q) = \exp(2\pi i/n)$인 $h_A$ 꼴의 등거리사상이라 하자. $\Gamma = \{f^k : k \in \mathbb{Z}\}$는 원소가 $n$개인 군이다. $p \in \mathfrak{H}$, $p \ne q$이면 $\operatorname{Vor}_\Gamma(p)$는 $q$와, $q$가 아니면서
   $$
   \begin{aligned}
   &\operatorname{Cay}_q(z)\,\overline{\operatorname{Cay}_q(p)} = s\exp(i\theta), \\
   &s > 0, \quad |\theta| \le \frac{\pi}{n}
   \end{aligned}
   $$
   인 실수 $s$, $\theta$가 있는 $\mathfrak{H}$의 점 $z$로 이루어진다. $n = 1$이면 $\Gamma = \{1\}$이고 이 집합은 $\mathfrak{H}$이다.
:::

:::english
The Dirichlet domain $\operatorname{Vor}_\Gamma(p)$ and the phrase "acts discretely" are as in the cited entries, as are $h_A$, hyperbolic isometries and $\operatorname{Cay}_q$. The set
$$
\mathbf{F} = \Bigl\{z \in \mathfrak{H} : |\operatorname{Re} z| \le \frac{1}{2},\ |z| \ge 1\Bigr\}
$$
is the fundamental domain of the entry on the fundamental domain of $SL_2(\mathbb{Z})$.

The following hold. All the groups act discretely on $\mathfrak{H}$, and all the points $p$ mentioned have trivial stabilizer.

1. (**The group of matrices with integer entries**) If $\Gamma = \{h_A : A \in SL_2(\mathbb{Z})\}$ and $p = it$ with $t$ real and $t > 1$, then
   $$
   \operatorname{Vor}_\Gamma(it) = \mathbf{F}.
   $$
2. (**Horizontal translations**) If $u$ is a positive real and $\Gamma$ consists of the maps with value $z + nu$ at $z$, for all integers $n$, then for every point $p$ of $\mathfrak{H}$
   $$
   \begin{aligned}
   &\operatorname{Vor}_\Gamma(p) = \Bigl\{z \in \mathfrak{H} : \\
   &\quad |\operatorname{Re} z - \operatorname{Re} p| \le \frac{u}{2}\Bigr\}.
   \end{aligned}
   $$
   This set does not have hyperbolic area.
3. (**Multiplication by positive numbers**) If $\mu > 1$ is real and $\Gamma$ consists of the maps with value $\mu^nz$ at $z$, for all integers $n$, then for every point $p$ of $\mathfrak{H}$
   $$
   \begin{aligned}
   &\operatorname{Vor}_\Gamma(p) = \Bigl\{z \in \mathfrak{H} : \\
   &\quad \frac{|p|}{\sqrt{\mu}} \le |z| \le \sqrt{\mu}\,|p|\Bigr\}.
   \end{aligned}
   $$
   This set is not compact.
4. (**Finite groups of rotations**) Let $n$ be a natural number, $q \in \mathfrak{H}$, and let $f$ be the isometry of the form $h_A$ with $f(q) = q$ and $f'(q) = \exp(2\pi i/n)$. Then $\Gamma = \{f^k : k \in \mathbb{Z}\}$ is a group with $n$ elements. If $p \in \mathfrak{H}$ and $p \ne q$, then $\operatorname{Vor}_\Gamma(p)$ consists of $q$ and of the points $z \ne q$ of $\mathfrak{H}$ for which there are real numbers $s$, $\theta$ with
   $$
   \begin{aligned}
   &\operatorname{Cay}_q(z)\,\overline{\operatorname{Cay}_q(p)} = s\exp(i\theta), \\
   &s > 0, \quad |\theta| \le \frac{\pi}{n}.
   \end{aligned}
   $$
   If $n = 1$, then $\Gamma = \{1\}$ and this set is $\mathfrak{H}$.
:::

## 직관

디리클레 영역은 부등식이 무한히 많은 교집합이지만, 실제로 경계를 만드는 것은 몇 개뿐입니다. (2)와 (3)에서는 바로 양옆의 두 점이 경계를 모두 정합니다. 가로로 미는 군에서는 세로 직선 둘, 양수를 곱하는 군에서는 원점을 중심으로 하는 반원 둘 사이가 됩니다.

(1)에서는 $it$에서 좌우로 한 칸 간 점과 $-1/z$로 보낸 점, 이렇게 셋이 세로 직선 둘과 반원 하나를 줍니다. 그런데 나머지 무한히 많은 원소가 이 영역을 더 깎지 않는다는 것은 따로 보여야 합니다. 원소마다 부등식을 확인하는 대신, 디리클레 영역이 상반평면을 덮는다는 것과 기본 영역 안쪽의 서로 다른 두 점이 군으로 옮겨지지 않는다는 것을 맞대어 봅니다.

(4)는 $q$를 원판의 가운데로 옮긴 그림입니다. 회전으로 고르게 놓인 $n$개의 점 가운데 하나에 가장 가까운 곳은 그 점을 가운데에 둔 부채꼴이고, 벌어진 크기는 한 바퀴의 $n$분의 $1$입니다.

## 증명

:::idea
두 거리를 비교하는 부등식은 쌍곡코사인의 식으로 바꾸면 다항식의 부등식이 된다. (1)에서 한쪽 포함은 원소 셋의 부등식이고, 다른 쪽 포함은 덮는다는 성질과 $\mathbf{F}$ 안의 동치인 점의 분류에서 나온다.
:::

:::hint
(1)에서 $|\operatorname{Re} z| < \tfrac{1}{2}$, $|z| > 1$인 $z$를 잡으면 $z = \gamma(w)$이고 $w \in \operatorname{Vor}_\Gamma(it) \subseteq \mathbf{F}$인 $\gamma$, $w$가 있다. $w$는 어떤 점인가?
:::

:::proof
$d_{\mathfrak{H}}$를 $d$로 줄여 쓴다. $\cosh$는 $0$ 이상의 실수에서 순증가하므로 두 거리의 대소는 쌍곡코사인의 대소와 같다. "거리 (1)"은 [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 번호이다.

**1의 증명.** $SL_2(\mathbb{Z})$는 $SL_2(\mathbb{R})$의 이산 부분군이므로 $\Gamma$는 이산적으로 작용한다([[discrete-subgroups-of-sl2r|SL₂(ℝ) 의 이산 부분군]]의 (3), (4)의 (i)). $A \in SL_2(\mathbb{Z})$이면 $h_A(z)$는 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 $A \cdot z$이다(상반평면의 쌍정칙 자기동형의 (3)). $it \in \mathbf{F}$이고 $it$는 $i$도, 실수부가 $0$이 아닌 $\rho$, $\rho + 1$도 아니므로 $A \cdot it = it$인 $A \in SL_2(\mathbb{Z})$는 $I_2$와 $-I_2$뿐이다([[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 (4)의 (iv)). 따라서 $\Gamma_{it} = \{1\}$이다. $V = \operatorname{Vor}_\Gamma(it)$로 쓰자.

$V \subseteq \mathbf{F}$를 보이자. $z \in V$라 하자. $\Gamma$에는 $z$에서의 값이 $z + 1$, $z - 1$, $-1/z$인 함수가 있고 $it$를 각각 $it + 1$, $it - 1$, $i/t$로 보낸다. $it$와 $it \pm 1$은 허수부가 같으므로 거리 (1)에 의해 $|z - it| \le |z - it \mp 1|$이고, 제곱하여 정리하면 $\pm 2\operatorname{Re} z \le 1$, 곧 $|\operatorname{Re} z| \le \tfrac{1}{2}$이다. 또 $d(z, it) \le d(z, i/t)$이므로 거리 (1)에 의해
$$
\frac{|z|^2 + t^2}{2t\operatorname{Im} z} \le \frac{t\,(|z|^2 + t^{-2})}{2\operatorname{Im} z}
$$
이고, $2t\operatorname{Im} z$를 곱하여 정리하면 $0 \le (t^2 - 1)(|z|^2 - 1)$이다. $t > 1$이므로 $|z| \ge 1$이다.

$\mathbf{F} \subseteq V$를 보이자. 먼저 $|\operatorname{Re} z| < \tfrac{1}{2}$이고 $|z| > 1$이라 하자. [[dirichlet-domain|디리클레 영역]]의 (5)에 의해 $z = \gamma(w)$인 $\gamma \in \Gamma$와 $w \in V$가 있다. $w \in \mathbf{F}$이고 $w$는 $z$와 $SL_2(\mathbb{Z})$-동치이므로, 기본 영역 안의 동치인 점과 안정자의 (3)에 의해 $w = z$이다. 따라서 $z \in V$이다. 이제 $z = x + iy$를 $\mathbf{F}$의 아무 점이라 하고($x$, $y$는 실수), $0 < s < 1$인 실수 $s$마다 $z_s = (1 - s)x + i(y + s)$로 두자. $|\operatorname{Re} z_s| < \tfrac{1}{2}$이다. $x^2 \le \tfrac{1}{4}$이고 $y \ge \sqrt{3}/2$이므로([[fundamental-domain-of-sl2z|SL₂(ℤ) 의 기본 영역]]의 (1)) $y > x^2$이고
$$
\begin{aligned}
|z_s|^2 &= (1 - s)^2x^2 + (y + s)^2 \\
&= |z|^2 + 2s(y - x^2) \\
&\quad + s^2(1 + x^2) > 1
\end{aligned}
$$
이다. 앞에서 보인 것에 의해 $z_s \in V$이다. $s$를 $0$에 가깝게 잡으면 $z_s$는 $z$에 얼마든지 가까우므로 $z$는 $V$의 폐포에 들고, $V$는 닫힌집합이므로 $z \in V$이다.

**2의 증명.** $n$이 정수이면 거리 (6)에 의해 $d(p, p + nu) = 2\operatorname{arsinh}\dfrac{|n|u}{2\operatorname{Im} p}$이다. 이 값이 $r$ 이하인 $n$은 유한 개이므로 $\Gamma$는 이산적으로 작용하고, $n \ne 0$이면 $p + nu \ne p$이다. $a = \operatorname{Re} z - \operatorname{Re} p$로 두자. $p$와 $p + nu$의 허수부가 같으므로 $d(z, p) \le d(z, p + nu)$는 $a^2 \le (a - nu)^2$, 곧 $2anu \le n^2u^2$과 같다. $n > 0$이면 $a \le nu/2$, $n < 0$이면 $a \ge nu/2$이므로, 모든 $n$에서 성립하는 것은 $n = 1$과 $n = -1$에서 성립하는 것, 곧 $|a| \le u/2$인 것과 같다. 넓이에 관한 문장은 [[hyperbolic-area|쌍곡 넓이]]의 (6)이다.

**3의 증명.** 거리 (5)에 의해 $d(p, \mu^np) \ge |\ln\mu^n| = |n|\ln\mu$이고 $\ln\mu > 0$이므로 $\Gamma$는 이산적으로 작용하며 $n \ne 0$이면 $\mu^np \ne p$이다. 거리 (1)의 둘째 식에서
$$
\begin{aligned}
&\cosh d(z, \mu^np) \\
&\quad = \frac{|z|^2 + \mu^{2n}|p|^2}{2\mu^n\operatorname{Im} z\operatorname{Im} p} \\
&\qquad - \frac{\operatorname{Re} z\operatorname{Re} p}{\operatorname{Im} z\operatorname{Im} p}
\end{aligned}
$$
이다. 따라서 $d(z, p) \le d(z, \mu^np)$는 $\mu^n(|z|^2 + |p|^2) \le |z|^2 + \mu^{2n}|p|^2$, 곧
$$
(\mu^n - 1)|z|^2 \le (\mu^n - 1)\mu^n|p|^2
$$
과 같다. $n > 0$이면 이것은 $|z|^2 \le \mu^n|p|^2$이고 $n < 0$이면 $|z|^2 \ge \mu^n|p|^2$이다. 모든 $n$에서 성립하는 것은 $n = 1$과 $n = -1$에서 성립하는 것과 같다. 이 집합은 $|z| = |p|$인 $z \in \mathfrak{H}$를 모두 원소로 갖는다. 그 점들은 쌍곡 직선을 이루고, 쌍곡 직선은 콤팩트가 아닌 닫힌집합이므로 유계가 아니다([[hyperbolic-line|쌍곡 직선]]의 (1), [[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]]의 (4)). 따라서 이 집합은 콤팩트가 아니다.

**4의 증명.** 이런 $f$는 정확히 하나 있고 $n = 1$이면 항등함수이다([[elliptic-and-parabolic-isometries|타원형과 포물형 등거리사상]]의 (2)). $\lambda = \exp(2\pi i/n)$의 위수는 $n$이므로([[roots-of-unity|1 의 n제곱근]]의 (2)) 같은 항목의 (2)에 의해 $\Gamma$의 원소는 $f^0, \dots, f^{n-1}$이고 서로 다르다. 유한군이므로 이산적으로 작용한다. [[disc-model-of-hyperbolic-distance|원판 모형]]의 (4)에 의해 $\operatorname{Cay}_q(f^k(z)) = \lambda^k\operatorname{Cay}_q(z)$이다. $u = \operatorname{Cay}_q(z)$, $v = \operatorname{Cay}_q(p)$로 두면 $p \ne q$이므로 $v \ne 0$이고, $f^k(p) = p$이면 $\lambda^k = 1$이므로 $\Gamma_p = \{1\}$이다.

$|\lambda^kv| = |v|$이므로 원판 모형의 (1)과 (2)에 의해 $d(z, p) \le d(z, f^k(p))$는 $|u - v| \le |u - \lambda^kv|$와 같고, 제곱하면
$$
\operatorname{Re}(u\overline{v}) \ge \operatorname{Re}(\lambda^{-k}u\overline{v})
$$
와 같다. $u = 0$, 곧 $z = q$이면 언제나 성립한다. $u \ne 0$이면 $u\overline{v} = s\exp(i\theta)$, $s > 0$, $-\pi \le \theta < \pi$인 실수 $s$, $\theta$가 정확히 한 쌍 있고([[unit-circle-parametrization|원 𝕋 의 매개화]]의 (4)), 조건은 모든 정수 $k$에서
$$
\cos\theta \ge \cos\Bigl(\theta - \frac{2\pi k}{n}\Bigr)
$$
인 것이다. $k$를 $n$만큼 바꾸어도 오른쪽은 같으므로 $0 \le k \le n - 1$만 보면 된다.

$|\theta| \le \pi/n$이라 하자. $1 \le k \le n - 1$이면
$$
\frac{\pi}{n} \le \frac{2\pi k}{n} - \theta \le 2\pi - \frac{\pi}{n}
$$
이다. $\cos$는 $[0, \pi]$에서 순감소이고 $\cos(2\pi - x) = \cos x$이므로([[inverse-cosine|아크코사인]]의 (1), [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]) 이 범위의 수의 코사인은 $\cos(\pi/n)$ 이하이고, $\cos\theta = \cos|\theta| \ge \cos(\pi/n)$이다. 따라서 조건이 성립한다.

거꾸로 $|\theta| > \pi/n$이라 하자. 이때 $n \ge 2$이다. $\theta > 0$이면 $\theta' = \theta - 2\pi/n$은 $-\theta < \theta' < \theta$를 만족하므로 $|\theta'| < \theta \le \pi$이고 $\cos\theta' > \cos\theta$이다. $k = 1$에서 조건이 깨진다. $\theta < 0$이면 $k = -1$로 두고 $\theta + 2\pi/n$에서 같은 계산을 한다. 따라서 조건은 $|\theta| \le \pi/n$과 같다. $n \ge 2$이면 $|\theta| \le \pi/n$인 $\theta$로 $u\overline{v} = s\exp(i\theta)$라 적을 수 있을 때 그 $\theta$는 $-\pi \le \theta < \pi$에 드는 하나뿐인 것이다. $n = 1$이면 모든 $z$를 그렇게 적을 수 있다. 이것이 진술이다.
:::

## 예시와 반례

:::counterexample[중심을 허수축 밖에 잡으면 다른 영역이 나온다]
$\Gamma = \{h_A : A \in SL_2(\mathbb{Z})\}$이고 $p = \tfrac{1}{4} + 2i$라 합시다. $p$는 $\mathbf{F}$의 점이고 $i$, $\rho$, $\rho + 1$이 아니므로 안정자가 자명합니다. $p$와 $p \pm 1$을 견주면 $\operatorname{Vor}_\Gamma(p)$의 점은 $-\tfrac{1}{4} \le \operatorname{Re} z \le \tfrac{3}{4}$를 만족합니다. $-\tfrac{1}{2} + 2i$는 $\mathbf{F}$의 점이지만 이 조건을 만족하지 않습니다. 따라서 $\operatorname{Vor}_\Gamma(p) \ne \mathbf{F}$입니다. 한편 $p$와 $-1/p$의 쌍곡 수직이등분선은 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]]의 (5)의 계수로 계산하면
$$
|z|^2 + \frac{16}{49}\operatorname{Re} z = 1
$$
이어서, 아래쪽 경계도 $|z| = 1$에서 벗어납니다.
:::

:::example[안정자가 자명하지 않은 $i$]
(1)에서 $t = 1$이면 $-1/z$가 $i$를 고정하므로 $i$에서는 디리클레 영역을 말하지 않습니다. 정의의 식을 그대로 써 보면 $-1/z$가 주는 부등식이 언제나 참이 됩니다. $\mathbf{F}$의 점은 $t > 1$일 때의 부등식을 모두 만족하므로 $t$를 $1$로 보내면 그 식이 정하는 집합은 $\mathbf{F}$를 포함합니다. 그런데 이 집합은 $-1/z$로 옮겨도 변하지 않고, $-1/z$는 $2i$를 $\mathbf{F}$ 밖의 $\tfrac{i}{2}$로 보내므로 $\mathbf{F}$보다 큽니다.
:::

:::example[허수축 위의 점에서 곱하는 군]
(3)에서 $\mu = 4$, $p = i$이면 $\operatorname{Vor}_\Gamma(i) = \{z \in \mathfrak{H} : \tfrac{1}{2} \le |z| \le 2\}$입니다. 허수축에서 이 집합이 자르는 부분은 $\tfrac{i}{2}$와 $2i$를 끝으로 하는 쌍곡 선분이고 길이는 $\ln 4$입니다. 이것은 곱하기 $4$가 허수축 위의 점을 움직이는 거리와 같습니다.
:::

## 확인 질문

:::check[(4)에서 $n = 2$이면 디리클레 영역의 경계는 어떤 집합인가?]
$q$를 지나는 쌍곡 직선입니다. 조건은 $\operatorname{Re}\bigl(\operatorname{Cay}_q(z)\overline{\operatorname{Cay}_q(p)}\bigr) \ge 0$이 되고, 등호가 성립하는 점은 $p$와 $f(p)$에서 거리가 같은 점, 곧 두 점의 쌍곡 수직이등분선의 점입니다.
:::

:::check[(2)에서 $p$의 허수부를 바꾸면 영역이 바뀌는가?]
바뀌지 않습니다. 식에는 $\operatorname{Re} p$만 나옵니다. (3)에서는 $|p|$만 나오므로, 원점을 중심으로 하는 같은 반원 위에서 $p$를 움직여도 영역이 그대로입니다.
:::
