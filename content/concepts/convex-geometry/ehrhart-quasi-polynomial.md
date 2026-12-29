---
title: 유리 다포체의 에르하르트 준다항식
title_en: Ehrhart Quasi-Polynomials of Rational Polytopes
aliases: [준다항식, 유리 다포체, 꼭짓점이 유리점인 다포체, 에르하르트 준다항식, quasi-polynomial, rational polytope, Ehrhart quasi-polynomial]
kind: theorem
field: convex-geometry
msc: ["52B20", "05A15"]
level: undergrad
summary: "꼭짓점의 좌표가 모두 유리수인 다포체는 알맞은 자연수 c 배로 늘리면 격자 다포체가 된다. 이때 n 배로 늘린 다포체의 격자점의 수는 n 을 c 로 나눈 나머지마다 하나씩 정해지는 다항식의 값이다. 다포체의 차원이 공간의 차원과 같으면 이 다항식들의 차수와 최고차계수는 모두 같다."
requires: [rational-and-irrational-numbers, rational-numbers-field, sqrt2-is-irrational, floor-function, division-theorem, extreme-point, polytope, direction-space-of-a-convex-set, linear-independence, polynomial-function, product-of-polynomial-functions, coefficients-of-polynomial-function, binomial-coefficient, jordan-measurable-set, limit-of-sequence, limit-of-sum-and-product, limit-is-unique, archimedean-property, regular-triangulation-of-a-polytope, half-open-decomposition, lattice-points-of-a-half-open-cone, lattice-polytope-and-counting-function, ehrhart-theorem, counting-and-volume, ehrhart-examples]
proof: full
sources:
  - ref: beck-sottile-irrational-proofs
    loc: "1 절, Theorem 2 의 앞 문단과 Theorem 2, p.2; 3 절의 증명, p.5–6"
    checked: original
    note: "출처는 pP 가 격자 다포체인 자연수 p 에 대하여 다항식 p 개가 있어 L_P(n) 이 n 을 p 로 나눈 나머지에 해당하는 다항식의 값이라고 적고, 분모가 (1 − t^p)^{d+1} 인 생성함수의 분자의 계수 (d + 1)p 개가 0 이상이라는 것을 증명한다. 출처의 분자의 계수가 (2)의 수이고, 출처의 p 가 이 항목의 c 이다. 가장 작은 p 를 잡는 것이 효율적이지만 꼭 그래야 하는 것은 아니라는 말도 출처에 있다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.4 절 Theorem 5.4.1 뒤의 Note, p.89"
    checked: original
    note: "출처는 유리 다포체에서 격자점의 수가 나머지마다 다른 다항식으로 주어진다는 것을 증명 없이 적는다."
  - ref: beck-pixton-birkhoff-polytope
    loc: "2 절, Theorem 1 뒤의 문단, p.3"
    checked: original
    note: "출처는 꼭짓점이 격자점이 아닌 유리 다포체에서 격자점의 수가 일반으로 다항식이 아니라 계수가 주기함수인 준다항식이라고 다른 책을 가리켜 적는다. 이 항목은 계수 대신 나머지마다의 다항함수로 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$N$은 자연수이고 $P \subseteq \mathbb{R}^N$은 [[polytope|다포체]]이며 $d = \dim P$는 [[direction-space-of-a-convex-set|차원]]이다. $\operatorname{ext} P$는 [[extreme-point|극점]] 전체의 집합이고, $L_P$와 격자 다포체, $(x, t)$와 높이는 [[lattice-polytope-and-counting-function|격자 다포체와 세는 함수]]의 것이며, $C(n, k)$는 [[binomial-coefficient|이항계수]]이다.

**유리 다포체.** $P$의 모든 극점의 모든 좌표가 [[rational-and-irrational-numbers|유리수]]이면 $P$를 **유리 다포체**(rational polytope)라 한다.

**준다항식.** $0$ 이상인 정수 $n$마다 실수 $f(n)$이 정해져 있다고 하자. 자연수 $c$와 [[polynomial-function|다항함수]] $f_0, \dots, f_{c-1}$이 있어, $0 \le r < c$이고 $k \ge 0$인 모든 정수 $r$, $k$에서 $f(ck + r) = f_r(k)$이면 $f$를 **준다항식**(quasi-polynomial)이라 하고 $c$를 그 **주기**(period)라 한다. 주기는 하나로 정해지지 않으며, 가장 작은 것일 필요도 없다.

다음이 성립한다.

1. (늘려서 격자 다포체로) $P$가 유리 다포체인 것은 정확히 $cP$가 격자 다포체인 자연수 $c$가 있을 때이다.
2. (0 이상인 정수로 쓰기) $c$가 자연수이고 $cP$가 격자 다포체라 하자. 실수 $h_0, h_1, \dots, h_{c(d+1)-1}$이 정확히 한 벌 있어, $0 \le r < c$이고 $k \ge 0$인 모든 정수 $r$, $k$에서
   $$
   \begin{aligned}
   &L_P(ck + r) \\
   &\quad = \sum_{j=0}^{d} h_{r + cj}\,C(k + d - j,\ d)
   \end{aligned}
   $$
   이다. 이 수들은 모두 $0$ 이상인 정수이고 $h_0 = 1$이다.
3. (에르하르트 준다항식) $c$가 (2)와 같다고 하자. $0 \le r < c$인 정수 $r$마다, $0$ 이상인 모든 정수 $k$에서 $g_r(k) = L_P(ck + r)$인 다항함수 $g_r$이 정확히 하나 있다. 따라서 $L_P$는 $c$를 주기로 갖는 준다항식이다. $g_r$은 영함수이거나 [[coefficients-of-polynomial-function|차수]]가 $d$ 이하이다. $g_0$은 $cP$의 [[ehrhart-theorem|에르하르트 다항식]] $\operatorname{ehr}_{cP}$이고, 차수는 $d$, 상수항은 $1$이다.
4. (차원이 $N$인 경우) $c$가 (2)와 같고 $d = N$이면, $0 \le r < c$인 모든 $r$에서 $g_r$의 차수는 $N$이고 최고차계수는 $c^N \operatorname{vol}(P)$이다. $\operatorname{vol}$은 [[jordan-measurable-set|부피]]이다.
:::

:::english
$N$ is a natural number, $P \subseteq \mathbb{R}^N$ is a polytope and $d = \dim P$ is its dimension. $\operatorname{ext} P$ is the set of all extreme points, $L_P$, lattice polytopes, $(x, t)$ and heights are those of the entry on lattice polytopes and the counting function, and $C(n, k)$ is the binomial coefficient.

**Rational polytopes.** If all coordinates of all extreme points of $P$ are rational numbers, then $P$ is called a **rational polytope**.

**Quasi-polynomials.** Suppose a real number $f(n)$ is given for each integer $n$ at least $0$. If there are a natural number $c$ and polynomial functions $f_0, \dots, f_{c-1}$ such that $f(ck + r) = f_r(k)$ for all integers $r$, $k$ with $0 \le r < c$ and $k \ge 0$, then $f$ is called a **quasi-polynomial** and $c$ is called a **period** of it. A period is not unique, and it need not be the smallest one.

The following hold.

1. (Dilating to a lattice polytope) $P$ is a rational polytope exactly when there is a natural number $c$ such that $cP$ is a lattice polytope.
2. (Writing with integers at least 0) Let $c$ be a natural number such that $cP$ is a lattice polytope. There is exactly one choice of real numbers $h_0, h_1, \dots, h_{c(d+1)-1}$ such that for all integers $r$, $k$ with $0 \le r < c$ and $k \ge 0$
   $$
   \begin{aligned}
   &L_P(ck + r) \\
   &\quad = \sum_{j=0}^{d} h_{r + cj}\,C(k + d - j,\ d).
   \end{aligned}
   $$
   These numbers are all integers at least $0$, and $h_0 = 1$.
3. (Ehrhart quasi-polynomial) Let $c$ be as in (2). For each integer $r$ with $0 \le r < c$ there is exactly one polynomial function $g_r$ with $g_r(k) = L_P(ck + r)$ for all integers $k$ at least $0$. Hence $L_P$ is a quasi-polynomial with period $c$. $g_r$ is the zero function or has degree at most $d$. $g_0$ is the Ehrhart polynomial $\operatorname{ehr}_{cP}$ of $cP$, its degree is $d$ and its constant term is $1$.
4. (Full dimension) If $c$ is as in (2) and $d = N$, then for all $r$ with $0 \le r < c$ the degree of $g_r$ is $N$ and its leading coefficient is $c^N \operatorname{vol}(P)$. Here $\operatorname{vol}$ is the volume.
:::

## 직관

꼭짓점이 격자점이 아니면 $n$을 하나 늘릴 때 꼭짓점이 격자에 대해 놓이는 자리가 달라집니다. 그래서 격자점의 수는 다항식처럼 고르게 늘지 않고 조금씩 흔들릴 수 있습니다. 그러나 $c$만큼 늘리면 꼭짓점은 격자점만큼 옮겨지므로 자리가 되돌아옵니다. 나머지 $r$을 고정하고 $n = r,\ r + c,\ r + 2c, \dots$만 보면 흔들림이 사라지고 다항식이 됩니다.

증명은 격자 다포체의 경우와 같습니다. 다른 것은 뿔의 생성원을 $(v, 1)$ 대신 격자점인 $c(v, 1)$로 잡는 것뿐입니다. 생성원 하나를 더할 때마다 높이가 $c$씩 올라가므로, 높이가 $n$인 점은 높이가 $n$과 $c$를 법으로 합동인 출발점에서만 나옵니다. $c = 1$이면 (2)와 (3)은 에르하르트의 정리입니다.

## 증명

:::idea
$P$ 위의 뿔은 $P$가 격자 다포체가 아니어도 반열린 단체 뿔로 나뉜다. 에르하르트의 정리의 (1)을 생성원의 높이가 $c$인 경우에 쓴다. (4)는 격자점의 수를 $n^N$으로 나눈 극한이 부피라는 것에서 나온다.
:::

:::hint
반열린 평행육면체의 점의 높이는 $c(d + 1)$보다 작습니다. 이런 높이를 $c$로 나눈 몫은 $0, 1, \dots, d$ 가운데 하나입니다.
:::

:::proof
**(1)의 증명.** 격자 다포체와 세는 함수의 (2)에 의해 자연수 $c$에 대하여 $cP$는 다포체이고 $\operatorname{ext}(cP) = c \operatorname{ext} P$이다. $\operatorname{ext} P$는 유한집합이므로 $P$가 유리 다포체이면 모든 극점의 모든 좌표를 늘어놓아 [[rational-numbers-field|유리수체]]의 (3)을 쓸 수 있고, $c \operatorname{ext} P \subseteq \mathbb{Z}^N$인 자연수 $c$가 있다. 거꾸로 $c \operatorname{ext} P \subseteq \mathbb{Z}^N$이면 극점의 좌표는 정수를 $c$로 나눈 것이므로 유리수이다.

**(2)의 증명.** $P$의 구별하는 무게 $\omega$와 [[half-open-decomposition|반열린 분해]]의 기준점 $q$를 하나씩 잡는다([[regular-triangulation-of-a-polytope|무게로 만드는 단체 분할]]의 (1)의 (ii), 반열린 분해의 (1)). $|A| = d + 1$인 $A \in \mathcal{K}_\omega$마다 $A = \{v_0, \dots, v_d\}$로 번호를 붙이고
$$
w_i = c(v_i, 1) = (cv_i,\ c)
$$
로 두자. $v_i$는 $P$의 극점이므로 $cv_i \in \mathbb{Z}^N$이고 $w_i \in \mathbb{Z}^{N+1}$이다. 반열린 분해의 (6)에 의해 $(v_0, 1), \dots, (v_d, 1)$은 일차독립이고, $0$이 아닌 $c$를 곱한 $w_0, \dots, w_d$도 [[linear-independence|일차독립]]이다. $I = \{i : v_i \in I_A\}$로 두면 $\sum_i \lambda_i (v_i, 1) = \sum_i \frac{\lambda_i}{c} w_i$이고 $\lambda_i$와 $\frac{\lambda_i}{c}$는 부호가 같으므로, 반열린 분해의 $C_A$는 $w_0, \dots, w_d$와 $I$가 정하는 [[lattice-points-of-a-half-open-cone|반열린 단체 뿔]] $K_I$이다. 이들이 정하는 반열린 평행육면체를 $\Pi_A$라 하자.

$h : \mathbb{R}^{N+1} \to \mathbb{R}$를 마지막 좌표를 주는 선형사상이라 하면 $h(w_i) = c$이다. $z \in \Pi_A \cap \mathbb{Z}^{N+1}$이면 $h(z)$는 정수이다. 반열린 분해의 (4)에 의해 $I_A \ne A$이므로 반열린 단체 뿔의 격자점의 (5)에 의해 $0 \le h(z) < c(d + 1)$이다. $0 \le i < c(d + 1)$인 정수 $i$에 대하여, $h(z) = i$인 $z \in \Pi_A \cap \mathbb{Z}^{N+1}$의 개수를 이런 $A$ 전체에 걸쳐 더한 수를 $h_i$라 하자. $\Pi_A \cap \mathbb{Z}^{N+1}$은 유한집합이므로 $h_i$는 $0$ 이상인 정수이다. 같은 (5)에 의해 높이가 $0$인 점은 $I_A = \emptyset$일 때만 있고 원점 하나이며, 반열린 분해의 (4)에 의해 이런 $A$는 하나이므로 $h_0 = 1$이다.

$n = ck + r$, $0 \le r < c$, $k \ge 0$이라 하자. 격자 다포체와 세는 함수의 (4)의 (i)에 의해 $L_P(n)$은 $t \ge 0$, $x \in P$인 $(tx, t)$ 전체의 집합에서 높이가 $n$인 격자점의 수이다. $n = 0$이면 이 수는 $1 = L_P(0)$이다. 이 집합은 $C_A$들의 서로소인 합집합이므로(반열린 분해의 (6)의 (iii)), 에르하르트의 정리의 (1)에 의해 $L_P(n)$은 $\frac{n - h(z)}{c}$가 $0$ 이상인 정수인 모든 $A$와 $z \in \Pi_A \cap \mathbb{Z}^{N+1}$에 걸친 $C\bigl(\frac{n - h(z)}{c} + d,\ d\bigr)$의 합이다.

[[division-theorem|나눗셈 정리]]에 의해 $h(z) = cj + s$인 정수 $j$, $s$($0 \le s < c$)가 하나씩 있고, $0 \le h(z) < c(d + 1)$이므로 $0 \le j \le d$이다. $n - h(z) = c(k - j) + (r - s)$이고 $|r - s| < c$이므로 이것이 $c$의 배수인 것은 정확히 $s = r$일 때이고, 그때 $\frac{n - h(z)}{c} = k - j$이다. 따라서 $L_P(n)$은 $j \le k$인 $0 \le j \le d$에 걸친 $h_{r + cj}\,C(k - j + d, d)$의 합이다. $k < j \le d$이면 $0 \le k + d - j < d$이고 $C(k + d - j, d) = 0$이므로(이항계수의 2) 이런 $j$의 항을 더해도 합이 같다. 이것이 (2)의 등식이다.

유일성을 보인다. $r$을 고정하자. $0 \le k \le d$에서 $j > k$인 항은 $0$이고 $j = k$인 항은 $h_{r + ck}\,C(d, d) = h_{r + ck}$이다. 따라서 $k = 0, 1, \dots, d$를 차례로 넣으면 $h_r, h_{r+c}, \dots, h_{r+cd}$가 차례로 하나로 정해진다.

**(3)의 증명.** $0 \le j \le d$인 정수 $j$마다, $0$ 이상인 모든 정수 $k$에서 $b_j(k) = C(k + d - j, d)$이고 영함수이거나 차수가 $d$ 이하인 다항함수 $b_j$가 있다는 것을 보인다. $d = 0$이면 값이 $1$인 상수함수이다. $d \ge 1$이면 [[ehrhart-examples|에르하르트 다항식의 예]]의 표준 단체 $\Delta_d$의 에르하르트 다항식을 $e$라 하고 $b_j(x) = e(x - j)$로 두자. $e$는 차수가 $d$인 다항함수이므로 $b_j$는 $(t - j)^0, \dots, (t - j)^d$의 스칼라배의 합이고, 영함수이거나 차수가 $d$ 이하인 다항함수이다([[product-of-polynomial-functions|다항함수의 곱]]의 (6)). $k \ge j$이면 $e(k - j) = L_{\Delta_d}(k - j) = C(k - j + d, d)$이다. $0 \le k < j$이면 $m = j - k$는 $d$ 이하인 자연수이고, $h^*(\Delta_d) = (1, 0, \dots, 0)$과 에르하르트의 정리의 (5)에 의해 $e(-m) = (-1)^d\,C(m - 1, d) = 0$이며 $C(k + d - j, d)$도 $0$이다.

따라서 $g_r = \sum_{j=0}^{d} h_{r + cj}\,b_j$는 영함수이거나 차수가 $d$ 이하인 다항함수이고, (2)에 의해 $g_r(k) = L_P(ck + r)$이다. $0$ 이상인 모든 정수에서 값이 같은 두 다항함수는 같으므로(다항함수의 계수와 차수의 (7)의 (ii)) $g_r$은 하나뿐이다. $0$ 이상인 모든 정수 $k$에서 $g_0(k) = L_P(ck) = L_{cP}(k)$이고(격자 다포체와 세는 함수의 (2)) $\dim(cP) = d$이므로, 에르하르트의 정리의 (4)에 의해 $g_0 = \operatorname{ehr}_{cP}$이고 차수는 $d$, 상수항은 $1$이다.

**(4)의 증명.** $d = N$이라 하고 $0 \le r < c$인 $r$을 고정하자. [[counting-and-volume|격자점의 개수와 부피]]의 (2)의 (iii)에 의해 $\frac{L_P(n)}{n^N}$은 $\operatorname{vol}(P)$로 수렴한다. $k \ge M$이면 $ck + r \ge M$이므로 [[limit-of-sequence|수열의 극한]]의 정의에 의해 $k$번째 항이 $\frac{L_P(ck + r)}{(ck + r)^N}$인 수열도 $\operatorname{vol}(P)$로 수렴한다. $\frac{ck + r}{k} = c + \frac{r}{k}$는 $c$로 수렴하므로([[archimedean-property|아르키메데스 성질]]의 3) [[limit-of-sum-and-product|극한의 사칙연산]]에 의해
$$
\frac{g_r(k)}{k^N} = \frac{L_P(ck + r)}{(ck + r)^N} \Bigl(\frac{ck + r}{k}\Bigr)^N
$$
은 $c^N \operatorname{vol}(P)$로 수렴한다. 한편 (3)에 의해 $g_r = \sum_{i=0}^{N} a_i t^i$인 실수 $a_0, \dots, a_N$이 있고 $\frac{g_r(k)}{k^N} = \sum_{i=0}^{N} a_i \bigl(\frac{1}{k}\bigr)^{N-i}$은 $a_N$으로 수렴한다. [[limit-is-unique|극한의 유일성]]에 의해 $a_N = c^N \operatorname{vol}(P)$이고, 격자점의 개수와 부피의 (2)의 (i)에 의해 이 수는 양수이다. 따라서 $g_r$의 차수는 $N$이고 최고차계수는 $a_N$이다.
:::

## 예시와 반례

:::example[길이가 2분의 1 인 선분]
$P = \bigl[0, \tfrac{1}{2}\bigr] \subseteq \mathbb{R}^1$이면 $c = 2$로 잡을 수 있습니다. $L_P$의 값은 $n = 0, 1, 2, \dots$에서 $1, 1, 2, 2, 3, 3, \dots$이고 $g_0(k) = g_1(k) = k + 1$입니다. (2)의 수는 $h_0 = h_1 = 1$이고 $h_2 = h_3 = 0$입니다. 차수는 $1$이고 최고차계수 $1$은 $2 \cdot \tfrac{1}{2}$입니다. $L_P(0) = L_P(1) = 1$이고 $L_P(2) = 2$이므로 $L_P$ 자체는 $n$의 일차식이 아닙니다.
:::

:::example[부등식 2x + 3y ≤ n 의 해]
$P = \operatorname{conv}\bigl\{(0, 0), (\tfrac{1}{2}, 0), (0, \tfrac{1}{3})\bigr\}$이면 $L_P(n)$은 $2x + 3y \le n$인 $0$ 이상의 정수의 쌍 $(x, y)$의 개수입니다. $c = 6$으로 잡으면 다음과 같습니다.
$$
\begin{aligned}
g_0(k) &= 3k^2 + 3k + 1, \\
g_1(k) &= 3k^2 + 4k + 1, \\
g_2(k) &= 3k^2 + 5k + 2, \\
g_3(k) &= 3k^2 + 6k + 3, \\
g_4(k) &= 3k^2 + 7k + 4, \\
g_5(k) &= 3k^2 + 8k + 5
\end{aligned}
$$
최고차계수는 모두 $36 \cdot \tfrac{1}{12} = 3$입니다. 예컨대 $n = 7$이면 $k = 1$, $r = 1$이고 해는 $8$개입니다. $y = 0, 1, 2$일 때 $x$가 차례로 $4$, $3$, $1$가지이기 때문입니다.
:::

:::example[꼭짓점이 격자점이 아닌데도 다항식인 경우]
$P = \operatorname{conv}\bigl\{(0, 0), (1, \tfrac{1}{2}), (2, 0)\bigr\}$에서 $cP$가 격자 다포체인 가장 작은 자연수는 $c = 2$입니다. $nP$는 $0 \le y$, $2y \le x$, $2y \le 2n - x$로 정해집니다. $x$를 정하면 $y$는 $0 \le x \le n$일 때 $\bigl\lfloor \tfrac{x}{2} \bigr\rfloor + 1$가지이고([[floor-function|바닥 함수]]), $x$를 $2n - x$로 바꾸면 $n < x \le 2n$인 경우는 $0 \le x \le n - 1$인 경우와 같습니다. $\bigl\lfloor \tfrac{x}{2} \bigr\rfloor + \bigl\lfloor \tfrac{x + 1}{2} \bigr\rfloor = x$이므로
$$
\begin{aligned}
L_P(n) &= 2n + 1 + \sum_{x=0}^{n-1} x \\
&= \frac{(n + 1)(n + 2)}{2}
\end{aligned}
$$
입니다. $L_P$는 $n$의 다항식 하나로 주어지므로 $1$도 주기입니다. $c$를 가장 작게 잡아도 그것이 가장 작은 주기라고 말할 수는 없습니다.
:::

:::counterexample[한 점에서는 차수가 같지 않다]
$P = \bigl\{\tfrac{1}{2}\bigr\} \subseteq \mathbb{R}^1$은 $0$차원 유리 다포체이고 $c = 2$로 잡을 수 있습니다. $nP$의 점 $\tfrac{n}{2}$은 $n$이 짝수일 때만 격자점이므로 $g_0$은 값이 $1$인 상수함수이고 $g_1$은 영함수입니다. (4)에서 차원이 $N$이라는 가정은 뺄 수 없습니다.
:::

:::counterexample[꼭짓점이 무리수인 선분]
$P = [0, \sqrt{2}] \subseteq \mathbb{R}^1$에서 $L_P(n) = \lfloor \sqrt{2}\,n \rfloor + 1$은 준다항식이 아닙니다. 주기가 $c$라면 다항함수 $f_0$이 있어 $f_0(k) = \lfloor \sqrt{2}\,ck \rfloor + 1$입니다. $\tfrac{f_0(k)}{k}$는 $\sqrt{2}\,c$로 수렴하므로 $f_0$은 차수가 $1$이고 최고차계수가 $\sqrt{2}\,c$인데, $f_0(0) = 1$이므로 $f_0(1) = \sqrt{2}\,c + 1$입니다. 이것은 정수여야 하지만 [[sqrt2-is-irrational|√2는 무리수]]입니다.
:::

## 확인 질문

:::check[3분의 1 과 3분의 2 사이]
$P = \bigl[\tfrac{1}{3}, \tfrac{2}{3}\bigr]$에서 $c = 3$으로 잡고 $g_0$, $g_1$, $g_2$를 구해 보세요.

---

$nP = \bigl[\tfrac{n}{3}, \tfrac{2n}{3}\bigr]$입니다. $n = 3k$이면 $k$부터 $2k$까지 $k + 1$개, $n = 3k + 1$이면 $k + 1$부터 $2k$까지 $k$개, $n = 3k + 2$이면 $k + 1$부터 $2k + 1$까지 $k + 1$개입니다. 따라서 $g_0(k) = k + 1$, $g_1(k) = k$, $g_2(k) = k + 1$이고, 최고차계수는 모두 $3 \cdot \tfrac{1}{3} = 1$입니다.
:::

:::check[c 를 두 배로 잡으면]
$cP$가 격자 다포체일 때 $2c$를 써도 됩니까? 그때 다항함수는 어떻게 달라집니까?

---

$2cP$도 격자 다포체이므로 써도 됩니다. $0 \le r < c$일 때 $2ck + r = c(2k) + r$이고 $2ck + c + r = c(2k + 1) + r$이므로, 새 다항함수의 $k$에서의 값은 앞의 $g_r$의 $2k$와 $2k + 1$에서의 값입니다. $L_P$는 같고 적는 방법만 달라집니다.
:::
