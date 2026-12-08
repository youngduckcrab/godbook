---
title: 펠 방정식에 자명하지 않은 해가 있다
title_en: Existence of Nontrivial Solutions of Pell's Equation
aliases: [펠 방정식의 해의 존재, 주기 끝의 해, existence of solutions of Pell's equation, Pell equation has a nontrivial solution, solutions at the end of the period]
kind: theorem
field: number-theory
msc: ["11D09", "11A55"]
level: undergrad
summary: 제곱수가 아닌 자연수 d 에 대하여 √d 의 연분수의 가장 작은 주기를 L, 수렴분수의 분자와 분모를 p_k, q_k 라 하면, 모든 자연수 n 에서 (p_{nL−1}, q_{nL−1}) 은 x² − dy² = (−1)^{nL} 의 양의 해이다. 특히 (p_{2L−1}, q_{2L−1}) 은 펠 방정식의 양의 해이므로 펠 방정식에는 자명하지 않은 해가 있고, n 이 커지면 이 해들의 두 좌표는 함께 커진다.
requires: [prime-number, floor-function, well-ordering-principle, even-and-odd, mathematical-induction, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, divisibility, continued-fraction-convergents, convergent-determinant-identity, infinite-continued-fraction, irrationality-of-square-root-of-nonsquare, real-quadratic-integers, pell-equation, lagrange-continued-fraction-theorem, continued-fraction-of-square-root, square-root-convergent-norm-identity]
proof: full
sources:
  - ref: oi-wiki-continued-fraction-pell
    loc: "Pell 方程, 求解方法 절의 Pell 方程 소절, pell-equation.md:232–244와 示例 268–282; 负 Pell 方程 소절, pell-equation.md:326–338; 解的结构 절의 Pell 方程 소절, 존재 定理와 증명, pell-equation.md:74–109"
    checked: original
    note: "출처 232–242행은 (P₀, Q₀, D) = (0, 1, D) 에서 시작한 PQa 알고리즘이 √D 의 연분수 전개와 같고 √D = [⌊√D⌋; a₁, …, a_{ℓ−1}, 2⌊√D⌋ 의 순환] 이며 ℓ번째 완전몫이 ⌊√D⌋ + √D 이므로 Q_ℓ = 1 이라 적은 뒤, ℓ 이 짝수이면 (A_{ℓ−1}, B_{ℓ−1}), 홀수이면 (A_{2ℓ−1}, B_{2ℓ−1}) 이 펠 방정식의 자명하지 않은 해라고 적는다. 이것이 이 항목의 (2)와 (3)의 n = 1 인 경우이고, 출처의 ℓ, A_k, B_k 는 이 항목의 L, p_k, q_k 이다. 244행은 A_k 와 B_k 의 점화식이 번호가 커지면 그 크기도 커지게 한다고 적는다. 이 항목의 (1)은 그것을 q_k 에 대하여 진술하되, a₁ = 1 이면 q₀ = q₁ 이어서 등호가 있는 꼴로 진술한다(출처 268–282행의 D = 14 의 표에서도 B₀ = B₁ = 1 이다). 74–107행의 존재 정리는 펠 방정식에 (±1, 0) 이 아닌 해가 있다는 것을 디리클레 근사 정리와 법 m 의 나머지류로 증명하고, 109행은 뒤의 연분수 풀이가 존재의 다른 증명이 된다고 적는다. 이 항목의 증명은 그 연분수의 길이다. 예시 'd = 23: 주기 끝의 해 (24, 5)'의 표는 268–282행의 D = 14 의 표와 같은 발상이다(두 수 모두 주기 ℓ = 4 가 짝수이고 주기 끝 (A_{ℓ−1}, B_{ℓ−1}) 이 펠 방정식의 해이다). 반례 'd = 23 에서 q_0 = q_1'은 그 표의 B₀ = B₁ = 1 과 같은 현상이다. 예시 'd = 26: 번갈아 나오는 부호'는 326–338행이 ℓ 이 홀수일 때 (A_{kℓ−1}, B_{kℓ−1}) 이 음의 펠 방정식과 펠 방정식의 해로 번갈아 나온다고 적는 것과 같은 발상이다."
  - ref: greicius-elementary-number-theory
    loc: "Pell's equations, Pell's equations 소절, th_pells_equation, source/s_pells_eqn.ptx:87–198"
    checked: original
    note: "출처 th_pells_equation 은 제곱수가 아닌 양의 정수 d 에 대하여 x² − dy² = 1 에 양의 정수해가 있다고 진술하고, 증명은 디리클레 근사 정리(th_dirichlet_approx, 28–86행)로 얻은 무한집합에서 같은 값 M 과 같은 나머지류를 갖는 두 쌍 (m, n), (m′, n′) 을 골라 (m + n√d)(m′ − n′√d) 를 M 으로 나눈다(Step 1–3). 이 항목의 (3)이 같은 진술이고, 증명은 √d 의 연분수의 주기로 한다. 출처 146행의 'm^2-n^d' 는 m² − n²d 의 오식이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, $(-1)^k$는 [[power-of-a-real-number|실수의 거듭제곱]]의 것, 짝수와 홀수는 [[even-and-odd|짝수와 홀수]]의 것이다. 펠 방정식, 음의 펠 방정식, 그 해와 양의 해, 자명한 해는 [[pell-equation|펠 방정식]]의 것이다.

**설정.** $d$를 제곱수가 아닌 자연수라 하고, $a_0$, $\sqrt{d}$의 연분수 전개의 항 $a_k$, $(0, 1, d)$에서 시작한 $\sqrt{d}$의 $P_k$, $Q_k$, 가장 작은 주기 $L$, 그리고 $\sqrt{d}$의 연분수 전개의 $p_k$, $q_k$($k \ge -1$)는 [[square-root-convergent-norm-identity|√d 의 수렴분수와 p² − dq²]]의 설정의 것이라 하자. 따라서 $a_0$과 $L$은 자연수이고 $p_{-1} = 1$, $q_{-1} = 0$, $p_0 = a_0$, $q_0 = 1$이다.

다음이 성립한다.

1. (분모의 크기) $-1 \le i \le j$인 정수 $i$, $j$에 대하여 $q_i \le q_j$이다. $i < j$이고 $j \ge 2$이면 $q_i < q_j$이다. 또 $L = 1$이면 $q_1 = 2a_0$이고 $q_0 < q_1$이다.
2. (주기 끝의 해) 모든 자연수 $n$에 대하여 $p_{nL-1}$과 $q_{nL-1}$은 자연수이고
   $$
   p_{nL-1}^2 - d q_{nL-1}^2 = (-1)^{nL}
   $$
   이다. 따라서 $nL$이 짝수이면 $(p_{nL-1}, q_{nL-1})$은 펠 방정식의 양의 해이고, $nL$이 홀수이면 음의 펠 방정식의 양의 해이다.
3. (해의 존재) 모든 자연수 $n$에 대하여 $(p_{2nL-1}, q_{2nL-1})$은 펠 방정식의 양의 해이다. $L$이 짝수이면 모든 자연수 $n$에 대하여 $(p_{nL-1}, q_{nL-1})$도 펠 방정식의 양의 해이다. 특히 펠 방정식에는 자명하지 않은 해가 있다.
4. (커지는 해) 자연수 $m$, $n$이 $m < n$이면 $q_{mL-1} < q_{nL-1}$이고 $p_{mL-1} < p_{nL-1}$이다. 따라서 (3)의 해 $(p_{2nL-1}, q_{2nL-1})$($n = 1, 2, 3, \dots$)은 서로 다르다.
:::

:::english
Arithmetic and order of real numbers are as in the entries on the arithmetic and order of real numbers, $(-1)^k$ is a power of a real number, and even and odd are as in the entry on even and odd numbers. Pell's equation, the negative Pell equation, their solutions and positive solutions, and the trivial solutions are as in the entry on Pell's equation.

**Setting.** Let $d$ be a natural number that is not a perfect square, and let $a_0$, the terms $a_k$ of the continued fraction expansion of $\sqrt{d}$, the numbers $P_k$, $Q_k$ of $\sqrt{d}$ starting from $(0, 1, d)$, the least period $L$, and the numbers $p_k$, $q_k$ ($k \ge -1$) of the continued fraction expansion of $\sqrt{d}$ be as in the setting of the entry on convergents of $\sqrt{d}$ and $p^2 - dq^2$. Thus $a_0$ and $L$ are natural numbers, and $p_{-1} = 1$, $q_{-1} = 0$, $p_0 = a_0$, $q_0 = 1$.

The following hold.

1. (Size of denominators) For integers $i$, $j$ with $-1 \le i \le j$ we have $q_i \le q_j$. If $i < j$ and $j \ge 2$, then $q_i < q_j$. Moreover, if $L = 1$, then $q_1 = 2a_0$ and $q_0 < q_1$.
2. (Solutions at the ends of periods) For every natural number $n$, $p_{nL-1}$ and $q_{nL-1}$ are natural numbers and
   $$
   p_{nL-1}^2 - d q_{nL-1}^2 = (-1)^{nL}.
   $$
   Hence if $nL$ is even, $(p_{nL-1}, q_{nL-1})$ is a positive solution of Pell's equation, and if $nL$ is odd, it is a positive solution of the negative Pell equation.
3. (Existence) For every natural number $n$, $(p_{2nL-1}, q_{2nL-1})$ is a positive solution of Pell's equation. If $L$ is even, then $(p_{nL-1}, q_{nL-1})$ is also a positive solution of Pell's equation for every natural number $n$. In particular, Pell's equation has a nontrivial solution.
4. (Growing solutions) If natural numbers $m$, $n$ satisfy $m < n$, then $q_{mL-1} < q_{nL-1}$ and $p_{mL-1} < p_{nL-1}$. Hence the solutions $(p_{2nL-1}, q_{2nL-1})$ ($n = 1, 2, 3, \dots$) of (3) are pairwise distinct.
:::

## 직관

양의 해 $(x, y)$에서 $x^2 - dy^2 = 1$이면 $x - y\sqrt{d} = 1/(x + y\sqrt{d})$이므로 $x/y$와 $\sqrt{d}$의 차는 $1/(y(x + y\sqrt{d}))$로 작습니다. 그러니 해를 찾을 곳은 $\sqrt{d}$의 가장 좋은 근사, 곧 수렴분수 $p_k/q_k$입니다. [[square-root-convergent-norm-identity|√d 의 수렴분수와 p² − dq²]]는 이 수렴분수에서 $p_{k-1}^2 - dq_{k-1}^2$이 정확히 $(-1)^k Q_k$이고, $Q_k = 1$인 것은 $k$가 주기 $L$의 배수일 때뿐임을 보였습니다. 그러므로 주기가 한 번 끝날 때마다, 곧 $k = L, 2L, 3L, \dots$에서 값이 $\pm 1$인 쌍이 나옵니다((2)).

부호는 $(-1)^{nL}$이 정합니다. $L$이 짝수이면 주기가 끝날 때마다 펠 방정식의 해가 나오고, $L$이 홀수이면 $+1$과 $-1$이 번갈아 나옵니다. 어느 경우든 주기를 두 번 돌면 $2L$이 짝수이므로 펠 방정식의 해가 나옵니다((3)). 이 해는 $q_{2L-1} \ge 1$이므로 자명한 해 $(\pm 1, 0)$이 아닙니다.

분모 $q_k$는 점화식 $q_k = a_k q_{k-1} + q_{k-2}$에서 대체로 커지지만 늘 엄격하게 커지지는 않습니다. $a_1 = 1$이면 $q_0 = q_1 = 1$입니다((1)의 등호, 아래 반례). 주기 끝의 번호 $L - 1, 2L - 1, \dots$는 서로 적어도 $L$씩 떨어져 있어서, $L = 1$일 때의 $q_0$과 $q_1$만 따로 보면 이 등호가 끼어들지 않습니다((4)).

## 증명

:::idea
√d 의 수렴분수의 노름 등식에서 $k = nL$로 두면 값이 $(-1)^{nL}$인 자연수 쌍이 나온다. 크기 비교는 분모 $q_k$의 단조성과, 1보다 큰 가역원의 크기가 좌표의 크기와 같은 순서라는 ℤ[√d] 의 사실로 한다.
:::

:::hint
$k = nL$은 $L$의 배수이므로 [[square-root-convergent-norm-identity|√d 의 수렴분수와 p² − dq²]]의 (4)를 바로 쓸 수 있다. (4)에서 $j = nL - 1$이 $2$보다 작을 수 있는 경우가 무엇인지 따져 본다.
:::

:::proof
**쓰는 사실.** 정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이고, 정수의 합·차·곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 정수 사이의 부등식은 정수로 읽으나 실수로 읽으나 같다. 번호는 [[square-root-convergent-norm-identity|√d 의 수렴분수와 p² − dq²]]의 것을 "노름 등식 (4)"처럼, [[convergent-determinant-identity|수렴분수의 행렬식 항등식]]의 것을 "행렬식 (5)(ii)"처럼, [[continued-fraction-of-square-root|√d 의 연분수]]의 것을 "√d (3)"처럼, [[real-quadratic-integers|√d 를 붙인 정수환과 노름]]의 것을 "ℤ[√d] (5)"처럼, [[pell-equation|펠 방정식]]의 것을 "펠 (1)"처럼 짚는다. 귀납은 [[mathematical-induction|수학적 귀납법]]의 시작점이 $m$인 꼴이다.

$\sqrt{d}$의 연분수 전개는 [[infinite-continued-fraction|무한 단순 연분수]]이므로 $a_0$은 정수이고 $k \ge 1$에서 $a_k$는 자연수이다. 따라서 행렬식 (6)에 의해 행렬식 (5)가 모든 $k \ge 0$에서 성립한다. 특히 $0$ 이상인 모든 $k$에서 $q_{k-1} \le q_k$이고, $2$ 이상인 모든 $k$에서 $q_{k-1} < q_k$이며, $q_0 = 1$, $q_1 = a_1$이다.

**(1)** $-1 \le i$인 정수 $i$를 하나 고정하고, $j \ge i$인 정수 $j$에 대한 명제 "$q_i \le q_j$"를 귀납으로 보인다. $j = i$이면 성립한다. $j \ge i$에서 $q_i \le q_j$라 하자. $j + 1 \ge 0$이므로 $q_j \le q_{j+1}$이고, (Z6)에 의해 $q_i \le q_{j+1}$이다. 따라서 $-1 \le i \le j$이면 $q_i \le q_j$이다.

$i < j$이고 $j \ge 2$라 하자. (Z1)에 의해 $i \le j - 1$이고 $j - 1 \ge 1 \ge -1$이므로 앞 문단에 의해 $q_i \le q_{j-1}$이다. $j \ge 2$이므로 $q_{j-1} < q_j$이고, (Z6)에 의해 $q_i < q_j$이다.

$L = 1$이라 하자. √d (3)에 의해 $a_L = 2a_0$이므로 $q_1 = a_1 = 2a_0$이다. $a_0 \ge 1$이므로 $2a_0 = a_0 + a_0 \ge 1 + 1 = 2 > 1 = q_0$이다((Z7)).

**(2)** $n$이 자연수이면 $nL$은 자연수이고 $nL = L \cdot n$이므로 $L \mid nL$이다. 노름 등식 (4)를 $k = nL \ge 1$에 쓰면 $p_{nL-1}$, $q_{nL-1}$은 자연수이고 $p_{nL-1}^2 - dq_{nL-1}^2 = (-1)^{nL}$이다. 실수의 거듭제곱의 (5)에 의해 $(-1)^{nL}$은 $nL$이 짝수이면 $1$, 홀수이면 $-1$이다. 두 좌표가 자연수, 곧 $1$ 이상인 정수이므로 $nL$이 짝수이면 $(p_{nL-1}, q_{nL-1})$은 펠 방정식의 양의 해이고, 홀수이면 음의 펠 방정식의 양의 해이다.

**(3)** $n$이 자연수이면 $2n$도 자연수이고 $(2n)L = 2(nL)$은 짝수이다. (2)를 자연수 $2n$에 쓰면 $(p_{2nL-1}, q_{2nL-1})$은 펠 방정식의 양의 해이다. $L$이 짝수이면 $L = 2c$인 정수 $c$가 있고 $nL = 2(nc)$이므로 $nL$은 짝수이며, (2)에 의해 $(p_{nL-1}, q_{nL-1})$은 펠 방정식의 양의 해이다. $n = 1$로 둔 해 $(p_{2L-1}, q_{2L-1})$은 $q_{2L-1} \ge 1$이므로 $q_{2L-1} \ne 0$이고, 따라서 자명한 해 $(\pm 1, 0)$이 아니다.

**(4)** $i = mL - 1$, $j = nL - 1$로 두자. $m < n$이므로 (Z1)에 의해 $n - m \ge 1$이고, $L > 0$이므로 (Z3)에 의해 $(n - m)L \ge L \ge 1 > 0$이다. 따라서 $mL < nL$, 곧 $i < j$이다. 또 $mL \ge 1$이므로 $i \ge 0$이고, (Z1)에 의해 $j \ge 1$이다.

- $j \ge 2$이면 (1)에 의해 $q_i < q_j$이다.
- $j = 1$이면 $i < 1$이므로 (Z1)에 의해 $i + 1 \le 1$이고 (Z7)에 의해 $i \le 0$이며, $i \ge 0$과 (L2)에 의해 $i = 0$이다. 그러면 $mL = 1$이다. $m \ge 1$이고 $L > 0$이므로 (Z3)에 의해 $1 = mL \ge 1 \cdot L = L$이고, $L \ge 1$과 (L2)에 의해 $L = 1$이다. 따라서 (1)의 마지막 문장에 의해 $q_i = q_0 < q_1 = q_j$이다.

어느 경우든 $q_i < q_j$이다.

(2)에 의해 $p_i$, $q_i$, $p_j$, $q_j$는 자연수이고 $p_i^2 - dq_i^2$, $p_j^2 - dq_j^2$은 각각 $1$이거나 $-1$이다. 펠 (1)에 의해 $u_i = p_i + q_i\sqrt{d}$와 $u_j = p_j + q_j\sqrt{d}$는 $\mathbb{Z}[\sqrt{d}]$의 가역원이고, ℤ[√d] (4)(i)에 의해 $u_i > 1$, $u_j > 1$이다. ℤ[√d] (5)는 두 노름이 달라도 되므로, $q_i < q_j$에서 $u_i < u_j$이고 다시 $p_i < p_j$이다.

마지막 문장: 자연수 $m < n$이면 $2m < 2n$이므로 방금 보인 것을 $2m$, $2n$에 쓰면 $q_{2mL-1} < q_{2nL-1}$이고, (L1)에 의해 $q_{2mL-1} \ne q_{2nL-1}$이다. 따라서 두 해는 다르다. $\blacksquare$
:::

## 예시와 반례

:::example[d = 23: 주기 끝의 해 (24, 5)]
$16 < 23 < 25$이므로 $a_0 = 4$입니다. [[lagrange-continued-fraction-theorem|라그랑주의 연분수 정리]]의 (2)의 점화식 $a_k = \lfloor (P_k + \sqrt{23})/Q_k \rfloor$, $P_{k+1} = a_kQ_k - P_k$, $Q_{k+1} = (23 - P_{k+1}^2)/Q_k$로 계산하면 다음과 같습니다.

| $k$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $P_k$ | $0$ | $4$ | $3$ | $3$ | $4$ |
| $Q_k$ | $1$ | $7$ | $2$ | $7$ | $1$ |
| $a_k$ | $4$ | $1$ | $3$ | $1$ | $8$ |
| $p_k$ | $4$ | $5$ | $19$ | $24$ | $211$ |
| $q_k$ | $1$ | $1$ | $4$ | $5$ | $44$ |

예를 들어 $k = 1$에서 $4 < \sqrt{23} < 5$이므로 $8/7 < (4 + \sqrt{23})/7 < 9/7$이고 $a_1 = 1$입니다. $a_1$, $a_2$, $a_3$은 $2a_0 = 8$이 아니고 $a_4 = 8$이므로 [[continued-fraction-of-square-root|√d 의 연분수]]의 (3)에 의해 $L = 4$입니다.

$L = 4$는 짝수이므로 (3)에 의해 $(p_3, q_3) = (24, 5)$가 펠 방정식의 양의 해입니다. 실제로 $24^2 - 23 \cdot 5^2 = 576 - 575 = 1$입니다. 주기를 한 번 더 돌면 $(p_7, q_7) = (1151, 240)$이고 $1151^2 - 23 \cdot 240^2 = 1324801 - 1324800 = 1$이며, (4)대로 두 좌표가 모두 커졌습니다. 주기 중간의 $k = 1, 2, 3$에서는 $p_{k-1}^2 - 23q_{k-1}^2$이 차례로 $-7$, $2$, $-7$로 $(-1)^kQ_k$와 같고 $\pm 1$이 아닙니다.
:::

:::example[d = 26: 번갈아 나오는 부호]
$25 < 26 < 36$이므로 $a_0 = 5$입니다. $P_1 = 5 \cdot 1 - 0 = 5$, $Q_1 = (26 - 25)/1 = 1$이고 $a_1 = \lfloor 5 + \sqrt{26} \rfloor = 10 = 2a_0$이므로 $L = 1$입니다. (2)에 의해 $n = 1, 2, 3, \dots$마다 $(p_{n-1}, q_{n-1})$이 값 $(-1)^n$인 양의 해입니다.

- $n = 1$: $(p_0, q_0) = (5, 1)$이고 $25 - 26 = -1$이므로 음의 펠 방정식의 양의 해입니다.
- $n = 2$: $q_1 = a_1 = 10$, $p_1 = a_1p_0 + p_{-1} = 51$이고 $51^2 - 26 \cdot 10^2 = 2601 - 2600 = 1$이므로 펠 방정식의 양의 해입니다.

$L = 1$이어서 (1)의 마지막 문장대로 $q_1 = 10 = 2a_0 > q_0$입니다.
:::

:::counterexample[d = 23 에서 q_0 = q_1]
(1)은 $j \ge 2$일 때만 엄격한 부등식을 말합니다. 위의 $d = 23$에서 $a_1 = 1$이므로 $q_1 = a_1 = 1 = q_0$이고, $0 < 1$이지만 $q_0 < q_1$은 아닙니다. 번호가 커지면 분모가 늘 엄격하게 커진다고 할 수는 없습니다. (4)가 성립하는 것은 주기 끝의 번호 $mL - 1 < nL - 1$에서 뒤의 번호가 $1$인 경우가 $L = 1$뿐이고, 그때는 $a_1 = 2a_0 \ge 2$이기 때문입니다.
:::

## 확인 질문

:::check[d = 35 의 가장 작은 주기와 주기 끝의 해는?]
$25 < 35 < 36$이므로 $a_0 = 5$입니다. $P_1 = 5$, $Q_1 = (35 - 25)/1 = 10$, $a_1 = \lfloor (5 + \sqrt{35})/10 \rfloor = 1$이고, $P_2 = 1 \cdot 10 - 5 = 5$, $Q_2 = (35 - 25)/10 = 1$, $a_2 = \lfloor 5 + \sqrt{35} \rfloor = 10 = 2a_0$이므로 $L = 2$입니다. $L$이 짝수이므로 $(p_1, q_1)$이 펠 방정식의 양의 해이고, $p_1 = a_1p_0 + p_{-1} = 6$, $q_1 = a_1 = 1$이므로 $(6, 1)$입니다. $36 - 35 = 1$입니다.
:::

:::check[d = 26 에서 (3)의 n = 2 인 해는?]
$L = 1$이므로 $(p_{2 \cdot 2 \cdot 1 - 1}, q_{2 \cdot 2 \cdot 1 - 1}) = (p_3, q_3)$입니다. $a_k = 10$($k \ge 1$)으로 점화식을 계속하면 $p_2 = 10 \cdot 51 + 5 = 515$, $q_2 = 10 \cdot 10 + 1 = 101$, $p_3 = 10 \cdot 515 + 51 = 5201$, $q_3 = 10 \cdot 101 + 10 = 1020$입니다. $5201^2 = 27050401$이고 $26 \cdot 1020^2 = 27050400$이므로 펠 방정식의 양의 해입니다.
:::
