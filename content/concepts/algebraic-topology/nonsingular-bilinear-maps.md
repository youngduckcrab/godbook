---
title: 영인자 없는 쌍선형사상과 이항계수의 홀짝
title_en: Bilinear Maps without Zero Divisors and the Parity of Binomial Coefficients
aliases: [영인자 없는 쌍선형사상, 호프–슈티펠 조건, 실나눗셈대수의 차원, Hopf–Stiefel condition, nonsingular bilinear map, dimension of real division algebras]
kind: theorem
field: algebraic-topology
msc: ["55N45", "55M35", "17A35"]
level: grad
summary: "0이 아닌 두 벡터의 곱이 0이 되지 않는 쌍선형사상이 있으려면 정해진 범위의 이항계수가 모두 짝수여야 함을 실사영공간의 곱의 코호몰로지 환으로 증명한다. 그래서 영인자 없는 곱셈이 있는 유한 차원 실벡터공간의 차원은 2의 거듭제곱이다. 3차원 둘, 3차원과 5차원에서 받을 수 있는 가장 작은 차원도 구한다."
requires: [integers-modulo-n, bilinear-map-of-modules, polynomial-ring, binomial-coefficient, binomial-theorem, characteristic-of-a-ring, quaternion, complex-field, product-topology, number-of-sheets, unit-sphere-in-rn, cup-product, graded-commutativity-of-cup-product, cohomology-ring-of-a-product, homology-of-projective-spaces, double-cover-cohomology-sequence, cohomology-ring-of-real-projective-space]
proof: full
sources:
  - ref: lackmann-octonionic-projective-plane
    loc: "4.1절의 호프 불변량의 설명과 Theorem 4.3 뒤의 문단, pp. 7–8"
    checked: original
    note: "출처는 애덤스의 정리에서 교대(alternative) 실나눗셈대수의 차원이 1, 2, 4, 8 뿐이라는 것을 얻고, 교대라는 가정을 빼도 참이지만 증명이 다르다며 다른 책을 가리킨다. 이 항목이 증명하는 것은 차원이 2의 거듭제곱이라는 (2)까지이고, 직관의 마지막 문단이 가정을 뺀 쪽의 사실을 전한다."
  - ref: miller-devalapurkar-algebraic-topology
    loc: "38 Applications 의 Example 38.8 과 Theorem 38.9 의 증명, p. 114"
    checked: original
    note: "실사영공간의 법 2 환과, 구면의 대척점을 지키는 사상에서 실사영공간 사이의 사상을 얻어 1차 류를 비교하는 방법의 근거이다. (1)의 증명은 이 방법을 두 실사영공간의 곱에서 나가는 사상에 쓴다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "11.5 절, Theorem 11.5.5, Theorem 11.5.6, p.259"
    checked: original
    note: "Theorem 11.5.5 는 소수를 법으로 하는 이항계수를 진법의 자릿수마다의 이항계수의 곱으로 적는 합동식이고, p = 2 이면 (3)이 거기서 나온다. Theorem 11.5.6 은 호프 불변량이 1 인 사상이 있으면 구면의 차원이 2의 거듭제곱이라는 것으로 (2)와 결론이 같은 꼴이며, 스틴로드 제곱으로 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
코호몰로지의 계수는 [[integers-modulo-n|법 2의 정수]] $\mathbb{Z}_2$이다. $r, s, n \ge 1$과 $k$는 정수이고 $C(n, k)$는 [[binomial-coefficient|이항계수]]이다. $\mathbb{R}^r$에는 보통 위상을 준다. $\mathbb{S}^{r-1}$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것이고, $\mathbb{S}^{r-1} \times \mathbb{S}^{s-1}$에는 [[product-topology|곱위상]]을 준다.

**영인자 없는 쌍선형사상.** $\mathbb{R}$-[[bilinear-map-of-modules|쌍선형사상]] $\mu : \mathbb{R}^r \times \mathbb{R}^s \to \mathbb{R}^n$이 모든 $x \ne 0$, $y \ne 0$에서 $\mu(x, y) \ne 0$이면 $\mu$에 **영인자가 없다**(nonsingular)고 한다.

**쌍홀사상.** 연속함수 $\mu : \mathbb{S}^{r-1} \times \mathbb{S}^{s-1} \to \mathbb{R}^n$이 모든 $x$, $y$에서
$$
\begin{gathered}
\mu(x, y) \ne 0, \\
\mu(-x, y) = -\mu(x, y) = \mu(x, -y)
\end{gathered}
$$
이면 $\mu$를 **영점 없는 쌍홀사상**이라 한다. 영인자 없는 쌍선형사상을 두 단위구면의 곱으로 제한한 것은 영점 없는 쌍홀사상이다.

다음이 성립한다.

1. (필요한 조건) 영점 없는 쌍홀사상 $\mathbb{S}^{r-1} \times \mathbb{S}^{s-1} \to \mathbb{R}^n$이 있으면, $0 \le k \le n$이고
   $$
   n - r < k < s
   $$
   인 모든 정수 $k$에서 $C(n, k)$는 짝수이다. 특히 $n \ge r$이고 $n \ge s$이다.
2. (나눗셈이 되는 차원) 영인자 없는 쌍선형사상 $\mathbb{R}^n \times \mathbb{R}^n \to \mathbb{R}^n$이 있으면 $n$은 $2$의 거듭제곱이다. 곧 $n = 2^a$인 정수 $a \ge 0$이 있다.
3. (이항계수의 홀짝) $0 < k < n$인 모든 $k$에서 $C(n, k)$가 짝수인 것은 정확히 $n$이 $2$의 거듭제곱일 때이다.
4. (다항식의 곱) 영인자 없는 쌍선형사상 $\mathbb{R}^r \times \mathbb{R}^s \to \mathbb{R}^{r+s-1}$이 있다. $x_1, \dots, x_r$과 $y_1, \dots, y_s$를 계수로 하는 두 다항식의 곱의 계수를 늘어놓은 것이 그렇다.
5. (작은 경우) 영인자 없는 쌍선형사상 $\mathbb{R}^3 \times \mathbb{R}^3 \to \mathbb{R}^n$이 있는 가장 작은 $n$은 $4$이고, $\mathbb{R}^3 \times \mathbb{R}^5 \to \mathbb{R}^n$이 있는 가장 작은 $n$은 $7$이다.
:::

:::english
Cohomology has coefficients in $\mathbb{Z}_2$. Let $r, s, n \ge 1$ and $k$ be integers, and let $C(n, k)$ be the binomial coefficient. $\mathbb{R}^r$ has the usual topology and $\mathbb{S}^{r-1} \times \mathbb{S}^{s-1}$ the product topology.

**Nonsingular bilinear maps.** A bilinear map $\mu : \mathbb{R}^r \times \mathbb{R}^s \to \mathbb{R}^n$ is called **nonsingular** if $\mu(x, y) \ne 0$ for all $x \ne 0$, $y \ne 0$.

**Biodd maps.** A continuous map $\mu : \mathbb{S}^{r-1} \times \mathbb{S}^{s-1} \to \mathbb{R}^n$ with
$$
\begin{gathered}
\mu(x, y) \ne 0, \\
\mu(-x, y) = -\mu(x, y) = \mu(x, -y)
\end{gathered}
$$
for all $x$, $y$ is called a **biodd map without zeros**. The restriction of a nonsingular bilinear map to the product of the two unit spheres is one.

The following hold.

1. (A necessary condition) If there is a biodd map without zeros $\mathbb{S}^{r-1} \times \mathbb{S}^{s-1} \to \mathbb{R}^n$, then $C(n, k)$ is even for every integer $k$ with $0 \le k \le n$ and
   $$
   n - r < k < s.
   $$
   In particular $n \ge r$ and $n \ge s$.
2. (Dimensions allowing division) If there is a nonsingular bilinear map $\mathbb{R}^n \times \mathbb{R}^n \to \mathbb{R}^n$, then $n$ is a power of $2$, that is, $n = 2^a$ for some integer $a \ge 0$.
3. (Parity of binomial coefficients) $C(n, k)$ is even for all $k$ with $0 < k < n$ if and only if $n$ is a power of $2$.
4. (Products of polynomials) There is a nonsingular bilinear map $\mathbb{R}^r \times \mathbb{R}^s \to \mathbb{R}^{r+s-1}$: list the coefficients of the product of the two polynomials with coefficients $x_1, \dots, x_r$ and $y_1, \dots, y_s$.
5. (Small cases) The smallest $n$ for which there is a nonsingular bilinear map $\mathbb{R}^3 \times \mathbb{R}^3 \to \mathbb{R}^n$ is $4$, and the smallest $n$ for $\mathbb{R}^3 \times \mathbb{R}^5 \to \mathbb{R}^n$ is $7$.
:::

## 직관

복소수의 곱셈은 평면의 두 벡터를 곱해 평면의 벡터를 주고, $0$이 아닌 둘을 곱하면 $0$이 아닙니다. 사원수는 $4$차원에서 같은 일을 합니다. $3$차원에서는 왜 안 될까요? 대수의 계산만으로는 가능한 곱셈을 모두 살펴야 하지만, 위상으로 보면 이항계수 하나의 홀짝으로 답이 나옵니다.

영인자가 없으면 단위벡터 둘의 곱을 길이로 나누어 구면의 점을 얻습니다. 어느 한쪽의 부호를 바꾸면 곱의 부호도 바뀌므로, 이것은 두 실사영공간의 곱에서 실사영공간으로 가는 사상이 됩니다. 첫째 자리에서 한 바퀴 돌아도, 둘째 자리에서 한 바퀴 돌아도 곱은 대척점으로 바뀝니다. 그래서 받는 쪽의 $1$차 류는 두 쪽의 $1$차 류의 합으로 갑니다.

받는 쪽 $\mathbb{R}\mathrm{P}^{n-1}$에서는 $1$차 류의 $n$제곱이 $0$입니다. 그러므로 합의 $n$제곱도 $0$이어야 하고, 이항정리로 펼치면 살아 있는 항의 이항계수가 모두 짝수여야 합니다. 이것이 (1)입니다. $n$이 $2$의 거듭제곱일 때만 가운데의 이항계수가 모두 짝수이므로 (2)가 나옵니다.

(1)은 필요한 조건일 뿐입니다. $r = s = n$인 경우 실제로 있는 차원은 더 적습니다. 영인자 없는 곱셈이 있는 차원은 $1$, $2$, $4$, $8$뿐이라는 것이 애덤스의 정리에서 나오지만, 이 항목은 그것을 증명하지 않습니다. 곱셈의 결합법칙까지 가정하면 [[frobenius-theorem-on-real-division-algebras|실수 위의 나눗셈대수에 관한 프로베니우스 정리]]가 말하는 것처럼 대수만으로 $1$, $2$, $4$라는 결론이 나옵니다.

## 증명

:::idea
$\mu$를 노름으로 나누어 $\nu : \mathbb{R}\mathrm{P}^{r-1} \times \mathbb{R}\mathrm{P}^{s-1} \to \mathbb{R}\mathrm{P}^{n-1}$을 만들고 $\nu^*w_{n-1} = w_{r-1} \times 1 + 1 \times w_{s-1}$을 보인 다음 $n$제곱을 펼친다.
:::

:::hint
$\nu^*w_{n-1}$을 계산할 때, 점 $(x, y)$에서 $\mu(x, y)$의 판과 $x$의 판, $y$의 판을 더한 값은 $x$나 $y$의 부호를 바꾸어도 그대로이다.
:::

:::hint
(3)에서는 법 2의 다항식 $(1 + T)^n$을 $n = 2^ab$, $b$는 홀수로 나누어 본다.
:::

:::proof
**(1).** $P = \mathbb{R}\mathrm{P}^{r-1}$, $Q = \mathbb{R}\mathrm{P}^{s-1}$이라 하자. 표준 이중 덮개 $q_m : \mathbb{S}^m \to \mathbb{R}\mathrm{P}^m$과 판 고르기 $\lambda_m$, 류 $w_m$, 한 점 공간 $\mathbb{R}\mathrm{P}^0$은 [[double-cover-cohomology-sequence|이중 덮개의 코호몰로지 완전열]]의 것이다. $r$, $s$, $n$이 $1$일 수도 있다. $\rho(z) = \lVert z \rVert^{-1}z$일 때 $M = \rho \circ \mu : \mathbb{S}^{r-1} \times \mathbb{S}^{s-1} \to \mathbb{S}^{n-1}$은 연속이고 $M(-x, y) = -M(x, y) = M(x, -y)$이다. 따라서
$$
\nu(q_{r-1}(x), q_{s-1}(y)) = q_{n-1}(M(x, y))
$$
인 함수 $\nu : P \times Q \to \mathbb{R}\mathrm{P}^{n-1}$이 정해진다. 피복 사상은 열린 사상이므로([[number-of-sheets|피복 사상의 장수]]의 (3)의 (i)) $q_{r-1} \times q_{s-1}$은 연속인 전사이고 열린집합의 곱을 열린집합의 곱으로 보내는 열린 사상이다. $O \subseteq \mathbb{R}\mathrm{P}^{n-1}$이 열린집합이면 $\nu^{-1}(O)$는 열린집합 $(q_{n-1} \circ M)^{-1}(O)$의 $q_{r-1} \times q_{s-1}$에 의한 상이므로 열린집합이다. 곧 $\nu$는 연속이다.

*$1$차 류의 계산.* 점 $(x, y) \in \mathbb{S}^{r-1} \times \mathbb{S}^{s-1}$에서
$$
\begin{aligned}
&\lambda_{n-1}(M(x, y)) \\
&\quad + \lambda_{r-1}(x) + \lambda_{s-1}(y) \in \mathbb{Z}_2
\end{aligned}
$$
의 값은 $x$의 부호를 바꾸면 첫 항과 둘째 항에 $1$씩 더해지고 $y$의 부호를 바꾸면 첫 항과 셋째 항에 $1$씩 더해지므로 바뀌지 않는다. 따라서 이 값은 $(q_{r-1}(x), q_{s-1}(y))$의 함수 $u \in C^0(P \times Q; \mathbb{Z}_2)$이다. $\sigma(t) = (\sigma'(t), \sigma''(t))$를 $P \times Q$의 $1$-단체라 하고 $\tilde\sigma'$, $\tilde\sigma''$을 $\sigma'$과 $\sigma''$의 들어올림이라 하자. $t$를 $M(\tilde\sigma'(t), \tilde\sigma''(t))$로 보내는 단체는 $\nu \circ \sigma$의 들어올림이다. $c_m$을 $\lambda_m$으로 만든 $\mathbb{R}\mathrm{P}^m$의 코사이클(같은 항목의 (3)의 $c_\lambda$)이라 하고 두 끝점에서 위의 값을 더하면
$$
\begin{aligned}
(d^0u)(\sigma) &= c_{n-1}(\nu \circ \sigma) \\
&\quad + c_{r-1}(\sigma') + c_{s-1}(\sigma'')
\end{aligned}
$$
이다. 곧 $\nu^\sharp c_{n-1} + \operatorname{pr}_1^\sharp c_{r-1} + \operatorname{pr}_2^\sharp c_{s-1} = d^0u$이고, $\alpha = w_{r-1} \times 1$, $\beta = 1 \times w_{s-1}$이라 하면 [[cup-product|컵곱과 코호몰로지 환]]의 (6)의 (ii)에 의해
$$
\nu^*w_{n-1} = \alpha + \beta
$$
이다.

*$n$제곱.* $H^n(\mathbb{R}\mathrm{P}^{n-1})$은 영가군이므로([[cohomology-ring-of-real-projective-space|실사영공간의 법 2 코호몰로지 환]]의 (1)) $w_{n-1}^n = 0$이고 $(\alpha + \beta)^n = 0$이다. 법 2 계수에서 컵곱은 교환법칙을 만족하므로([[graded-commutativity-of-cup-product|컵곱의 등급 교환성]]의 (5)의 (iii)) [[binomial-theorem|이항정리]]의 (1)에 의해
$$
\begin{aligned}
0 &= \sum_{k=0}^{n} C(n, k) \cdot \alpha^{n-k} \smile \beta^k \\
&= \sum_{k=0}^{n} C(n, k) \cdot w_{r-1}^{n-k} \times w_{s-1}^k
\end{aligned}
$$
이다. $\alpha^{n-k} = \operatorname{pr}_1^*w_{r-1}^{n-k}$이고 $\beta^k = \operatorname{pr}_2^*w_{s-1}^k$이기 때문이다. $P$와 $Q$는 유한 CW 복합체이고([[homology-of-projective-spaces|사영공간의 호몰로지]]의 (2). 한 점 공간도 그렇다) $0 \le i \le r - 1$인 $w_{r-1}^i$와 $0 \le k \le s - 1$인 $w_{s-1}^k$가 각각 $H^*(P)$와 $H^*(Q)$의 차수마다의 기저이므로, [[cohomology-ring-of-a-product|곱공간의 코호몰로지 환]]의 (4)의 (ii)에 의해 이 $w_{r-1}^i \times w_{s-1}^k$들은 일차독립이다. $n - k \le r - 1$이고 $k \le s - 1$인 항, 곧 $n - r < k < s$인 항은 이 기저의 서로 다른 원소이고 나머지 항은 $0$이다. 따라서 그런 $k$에서 $C(n, k)$는 $\mathbb{Z}_2$에서 $0$, 곧 짝수이다.

$n < r$이면 $k = 0$이 $n - r < 0 < s$를 만족하는데 $C(n, 0) = 1$은 홀수이다. $n < s$이면 $k = n$이 $n - r < n < s$를 만족하는데 $C(n, n) = 1$은 홀수이다. 따라서 $n \ge r$이고 $n \ge s$이다.

**(3).** $\mathbb{Z}_2[T]$에서 $(1 + T)^n = \sum_k C(n, k) \cdot T^k$이다. 이 환의 [[characteristic-of-a-ring|표수]]는 $2$이다. $n = 2^a$이면 이항정리의 (3)에 의해 $(1 + T)^n = 1 + T^n$이므로 $0 < k < n$에서 $C(n, k)$는 짝수이다. $n$이 $2$의 거듭제곱이 아니면 $n = 2^ab$, $a \ge 0$, $b \ge 3$은 홀수로 쓰인다. 그러면
$$
\begin{aligned}
(1 + T)^n &= (1 + T^{2^a})^b \\
&= \sum_{l=0}^{b} C(b, l) \cdot T^{2^al}
\end{aligned}
$$
이고 $T^{2^a}$의 계수는 $C(b, 1) = b$로 홀수이다. $0 < 2^a < n$이므로 조건이 깨진다.

**(2).** 영인자 없는 쌍선형사상의 제한은 영점 없는 쌍홀사상이다. 쌍선형사상은 좌표의 다항식이므로 연속이다. $r = s = n$인 (1)에 의해 $0 < k < n$인 모든 $k$에서 $C(n, k)$가 짝수이므로 (3)에 의해 $n$은 $2$의 거듭제곱이다.

**(4).** $f = \sum_{i=1}^{r} x_iT^{i-1}$과 $g = \sum_{j=1}^{s} y_jT^{j-1}$의 곱은 차수가 $r + s - 2$ 이하이고, 그 계수는 $x$와 $y$에 대하여 쌍선형이다. $x \ne 0$, $y \ne 0$이면 $f$와 $g$는 $0$이 아닌 실계수 다항식이므로 $fg \ne 0$이다([[polynomial-ring|다항식환]]).

**(5).** $r = s = 3$이면 (1)에 의해 $n \ge 3$이다. $n = 3$이면 $k = 1$이 $0 < 1 < 3$을 만족하지만 $C(3, 1) = 3$은 홀수이다. $n = 4$일 때는 [[quaternion|사원수]] 전체를 $\mathbb{R}^4$로 보고 그 곱셈을 $3$차원 부분공간 둘의 곱으로 제한한다. 사원수의 곱은 $\mathbb{R}$-쌍선형이고 $|pq| = |p||q|$이므로 영인자가 없다.

$r = 3$, $s = 5$이면 (1)에 의해 $n \ge 5$이다. $n = 5$이면 $k = 4$가 $2 < 4 < 5$를 만족하지만 $C(5, 4) = 5$는 홀수이다. $n = 6$이면 $k = 4$가 $3 < 4 < 5$를 만족하지만 $C(6, 4) = 15$는 홀수이다. $n = 7 = 3 + 5 - 1$일 때는 (4)가 있다.
:::

## 예시와 반례

:::example[일차원, 이차원, 사차원의 곱셈]
실수의 곱, $\mathbb{R}^2$로 본 [[complex-field|복소수]]의 곱, $\mathbb{R}^4$로 본 사원수의 곱은 $n = 1, 2, 4$에서 (2)의 가정을 만족합니다. $n = 1$이면 $0 < k < 1$인 정수가 없어서 (1)은 아무것도 막지 않습니다. $n = 2$이면 $C(2, 1) = 2$, $n = 4$이면 $C(4, 1) = 4$, $C(4, 2) = 6$, $C(4, 3) = 4$로 모두 짝수입니다.
:::

:::example[한쪽이 일차원인 경우]
$r = 1$이면 조건은 $n - 1 < k < s$이고 $k \le n$이므로 $k = n < s$일 때만 걸립니다. 곧 (1)은 $n \ge s$만을 말합니다. $n = s$에서 스칼라배 $\mathbb{R} \times \mathbb{R}^s \to \mathbb{R}^s$가 영인자 없는 쌍선형사상입니다.
:::

:::counterexample[결합법칙이 없는 곱셈]
(2)는 곱셈의 결합법칙이나 단위원을 가정하지 않습니다. 평면에서 $(z, w)$를 $\overline{z}\,w$로 보내는 쌍선형사상은 영인자가 없지만 결합법칙을 만족하지 않습니다. $(z \cdot w) \cdot v = z\,\overline{w}\,v$이고 $z \cdot (w \cdot v) = \overline{z}\,\overline{w}\,v$입니다.
:::

:::counterexample[삼차원의 벡터곱]
$\mathbb{R}^3$의 벡터곱 $x \times y$는 쌍선형이지만 $x \times x = 0$이므로 영인자가 있습니다. (2)에 의해 $\mathbb{R}^3$의 어떤 쌍선형 곱셈도 이 흠을 없앨 수 없습니다.
:::

## 확인 질문

:::check[육차원]
$\mathbb{R}^6 \times \mathbb{R}^6 \to \mathbb{R}^6$인 영인자 없는 쌍선형사상은 있습니까?

---

없습니다. $6 = 2 \cdot 3$은 $2$의 거듭제곱이 아닙니다. 직접 보면 $C(6, 2) = 15$가 홀수이고 $k = 2$는 $0 < 2 < 6$을 만족합니다.
:::

:::check[다항식의 곱에서 조건]
$n = r + s - 1$이면 (1)의 조건은 어떤 $k$에 걸립니까?

---

$n - r = s - 1$이므로 $s - 1 < k < s$인 정수 $k$는 없습니다. (1)은 이 차원을 막지 않고, (4)가 실제로 사상을 줍니다.
:::
