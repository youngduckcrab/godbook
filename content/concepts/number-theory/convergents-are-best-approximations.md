---
title: 수렴분수와 최선 근사
title_en: Convergents Are the Best Approximations
aliases: [수렴분수는 최선 근사이다, 최선 근사는 수렴분수이다, 최선 근사 정리, best approximation theorem, convergents are best approximations]
kind: theorem
field: number-theory
msc: ["11A55", "11J70"]
level: undergrad
summary: 무리수 x 의 수렴분수 cₙ = pₙ/qₙ 에 대하여, 분모가 qₙ₊₁ 보다 작은 분수 p/q 는 |qx − p| ≥ |qₙx − pₙ| 이고 등호는 (p, q) = (pₙ, qₙ) 일 때뿐이다. 따라서 n ≥ 1 이면 cₙ 은 x 의 둘째 종류의 최선 유리 근사이고, c₀ 은 정확히 a₁ ≥ 2 일 때 최선 근사이다. 거꾸로 x 의 최선 근사는 모두 수렴분수이다.
requires: [prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, rational-and-irrational-numbers, rational-numbers-field, greatest-common-divisor, floor-function, finite-continued-fraction, continued-fraction-convergents, convergent-determinant-identity, infinite-continued-fraction, continued-fraction-tail, continued-fraction-algorithm, expansion-converges-to-number, rational-iff-terminating-expansion, uniqueness-of-continued-fraction-expansion, continued-fraction-examples, convergent-error-bounds, best-approximation-of-the-second-kind]
proof: full
sources:
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 第二类最佳逼近 소절, continued-fraction.md:866–915"
    checked: original
    note: "868–869행의 정리는 둘째 종류의 최선 근사가 모두 수렴분수이고 수렴분수가 모두 둘째 종류의 최선 근사라고 진술하며, 이 항목의 (2), (4)와 같은 내용이다. 증명의 앞부분(871–890행)은 둘째 종류의 최선 근사가 첫째 종류의 최선 근사이므로 중간 분수 가운데 수렴분수가 아닌 것만 배제하면 된다는 길로 가고, 이 항목의 (4)는 중간 분수를 쓰지 않고 (1)의 부등식과 가장 작은 m 으로 증명한다. 뒷부분(892–915행)은 p = λp_k + μp_{k−1}, q = λq_k + μq_{k−1} 인 정수 λ, μ 를 Cramer 법칙으로 잡고 λ, μ 의 부호와 q_kx − p_k, q_{k−1}x − p_{k−1} 의 부호로 |qx − p| > |q_kx − p_k| 를 얻으며, 이 항목의 (1)의 증명은 같은 발상을 p_n, p_{n+1} 로 적은 것이다. 892행은 반정수를 제외하면 k > 0 이라 가정해도 된다고 적는데, 무리수 x 에서도 a_1 = 1 이면 c_0 은 최선 근사가 아니다. 이 항목의 (3)이 그 경우를 따로 진술한다."
  - ref: stein-elementary-number-theory
    loc: 5.2절 Finite Continued Fractions, SAGE Example 5.2.6 뒤의 문단 (p.97); 5.3절, Example 5.3.2 (p.102); 5.5절 Quadratic Irrationals, Definition 5.5.1 뒤의 문단 (p.111)
    checked: original
    note: "p.97 은 '뒤에서 보겠지만' 연분수의 수렴분수가 그 값의 best rational approximations 라고 적는다. 책 전체를 'best', 'approximation', 'closer/closest' 로 찾은 범위에서 이 사실을 언급하는 곳은 p.97 의 이 문장들뿐이고(p.95 와 p.103 은 수렴분수를 'good rational approximations' 라 적는다), 증명은 없다. p.111 은 √2 의 연분수가 [1, 2, 2, 2, …] 라고 적으며, 예시 '$\\sqrt{2}$의 최선 근사' 와 같은 대상이다. Example 5.3.2(p.102)는 (1 + √5)/2 의 항이 모두 1 임을 계산하며, 반례 '황금비의 $0$번째 수렴분수' 와 같은 대상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 절댓값은 [[absolute-value|절댓값]]의 것이다. 무리수 $x$의 항 $a_k$, $p_k$, $q_k$와 $x$의 $k$번째 수렴분수 $c_k$는 [[convergent-error-bounds|수렴분수의 오차 어림]]의 것이고, 최선 근사는 [[best-approximation-of-the-second-kind|둘째 종류의 최선 유리 근사]]의 것이다.

아래에서 $x$는 무리수이다.

1. (분모가 $q_{n+1}$보다 작은 분수) $n$을 $0$ 이상인 정수라 하자. $1 \le q < q_{n+1}$인 모든 정수 $q$와 모든 정수 $p$에 대하여
   $$
   |qx - p| \ge |q_n x - p_n|
   $$
   이고, 등호는 $p = p_n$이고 $q = q_n$일 때만 성립한다.
2. (수렴분수는 최선 근사) $n \ge 1$이면 $c_n = \dfrac{p_n}{q_n}$은 $x$의 최선 근사이다.
3. ($0$번째 수렴분수) $c_0 = \dfrac{a_0}{1}$이 $x$의 최선 근사인 것은 정확히 $a_1 \ge 2$일 때이다. $a_1 = 1$이면 $c_1 = \dfrac{a_0 + 1}{1}$이고 $|x - (a_0 + 1)| < |x - a_0|$이다.
4. (최선 근사는 수렴분수) $\dfrac{p}{q}$가 $x$의 최선 근사이면 $p = p_m$이고 $q = q_m$인 $0$ 이상인 정수 $m$이 있다. 곧 $\dfrac{p}{q} = c_m$이다.

따라서 $x$의 최선 근사는 정확히 $n \ge 1$인 $c_n$ 전체와, $a_1 \ge 2$일 때의 $c_0$이다.
:::

:::english
Let $x$ be an irrational number, with terms $a_k$, $p_k$, $q_k$ and convergents $c_k$ as in the entry on error bounds for convergents; best approximations are those of the second kind.

1. (Fractions with denominator below $q_{n+1}$) Let $n \ge 0$. For all integers $q$ with $1 \le q < q_{n+1}$ and all integers $p$,
   $$
   |qx - p| \ge |q_n x - p_n|,
   $$
   with equality only when $p = p_n$ and $q = q_n$.
2. (Convergents are best approximations) For $n \ge 1$, $c_n = p_n/q_n$ is a best approximation of $x$.
3. (The $0$th convergent) $c_0 = a_0/1$ is a best approximation of $x$ exactly when $a_1 \ge 2$. If $a_1 = 1$, then $c_1 = (a_0 + 1)/1$ and $|x - (a_0 + 1)| < |x - a_0|$.
4. (Best approximations are convergents) If $p/q$ is a best approximation of $x$, then $p = p_m$ and $q = q_m$ for some integer $m \ge 0$; that is, $p/q = c_m$.

Hence the best approximations of $x$ are exactly the $c_n$ with $n \ge 1$, together with $c_0$ when $a_1 \ge 2$.
:::

## 직관

$q_n x - p_n$과 $q_{n+1} x - p_{n+1}$은 부호가 반대인 작은 수입니다. 행렬식 항등식 $p_{n+1} q_n - p_n q_{n+1} = \pm 1$ 때문에, 아무 정수 쌍 $(p, q)$는 $(p_n, q_n)$과 $(p_{n+1}, q_{n+1})$의 정수 계수 결합 $\mu(p_n, q_n) + \nu(p_{n+1}, q_{n+1})$로 꼭 한 가지로 쓰입니다. 그러면 $qx - p = \mu(q_n x - p_n) + \nu(q_{n+1} x - p_{n+1})$입니다.

분모 $q$가 $q_{n+1}$보다 작으려면 $\mu$와 $\nu$가 같은 부호일 수 없습니다(둘 다 양수이면 $q$가 너무 크고 둘 다 음수이면 $q$가 음수입니다). $\nu = 0$이면 $(p, q)$는 $(p_n, q_n)$의 배수이고, $\mu$와 $\nu$의 부호가 반대이면 두 작은 수의 부호도 반대여서 두 항은 같은 쪽을 향합니다. 어느 쪽이든 $|qx - p|$는 $|q_n x - p_n|$보다 작아질 수 없습니다. 그래서 분모가 $q_{n+1}$에 이르기 전까지는 $c_n$을 이기는 분수가 없습니다.

거꾸로 최선 근사 $\dfrac{p}{q}$는 $q_m \le q < q_{m+1}$인 $m$에서 $c_m$을 이겨야 하는데, 방금 본 대로 이기는 분수가 없으니 $c_m$ 자신일 수밖에 없습니다. 예외는 $q_0 = q_1 = 1$인 경우, 곧 $a_1 = 1$일 때의 $c_0$입니다. 이때는 분모가 같은 $c_1$이 $c_0$보다 가깝습니다.

## 증명

:::idea
$(p, q)$를 $\mu(p_n, q_n) + \nu(p_{n+1}, q_{n+1})$로 쓰고, $q < q_{n+1}$이 $\mu$, $\nu$의 부호를 어떻게 제한하는지와 $q_n x - p_n$, $q_{n+1} x - p_{n+1}$의 부호가 반대라는 것으로 (1)을 얻는다. (2), (3)은 (1)과 $q_n < q_{n+1}$에서, (4)는 $q < q_{m+1}$인 가장 작은 $m$에 (1)을 써서 얻는다.
:::

:::hint
$\mu = (-1)^{n+1}(p q_{n+1} - q p_{n+1})$, $\nu = (-1)^{n+1}(q p_n - p q_n)$으로 두고 $\mu p_n + \nu p_{n+1}$을 전개해 보세요. 행렬식 항등식을 $k = n + 1$에 씁니다.
:::

:::proof
정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 것이고, 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. 실수의 순서의 성질의 번호는 "순서 (4)의 (i)"처럼, 절댓값의 번호는 "절댓값 (1)"처럼 짚는다. [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 번호는 "꼬리 (5)"처럼, [[convergent-determinant-identity|행렬식 항등식]]의 번호는 "행렬식 (5)의 (ii)"처럼 짚고, 행렬식 (6)에 의해 행렬식 (1), (4), (5)를 $x$의 연분수에 쓴다. 순서 (10)에 의해 정수 사이의 부등식은 실수의 부등식으로 써도 된다. $0$ 이상인 $k$에서 $\delta_k = q_k x - p_k$로 둔다.

**준비.** 꼬리 (5)에 의해 $0$ 이상인 모든 $k$에서 $\delta_k = \dfrac{(-1)^k}{D_k}$이고 $D_k > q_{k+1} \ge 1$이다. [[power-of-a-real-number|실수의 거듭제곱]]에 의해 $(-1)^k$는 $1$이거나 $-1$이고 $(-1)^{k+1} = -(-1)^k$이므로, 순서 (6)의 (i)에 의해 $\delta_k \ne 0$이며 $\delta_n$과 $\delta_{n+1}$은 하나는 양수이고 하나는 음수이다. 또 행렬식 (4)의 (i)에 의해 $q_k \ge 1$이다.

**(1)** $n \ge 0$이고 $1 \le q < q_{n+1}$이라 하자. $s = (-1)^{n+1}$로 두면 $ss = 1$이고, 행렬식 (1)을 $k = n + 1$에 쓰면 $p_{n+1} q_n - p_n q_{n+1} = (-1)^{n+2} = -s$이다. 정수
$$
\begin{gathered}
\mu = s(p q_{n+1} - q p_{n+1}), \\
\nu = s(q p_n - p q_n)
\end{gathered}
$$
를 잡는다. 전개하면
$$
\begin{aligned}
\mu p_n + \nu p_{n+1} &= s\,p\,(p_n q_{n+1} - p_{n+1} q_n) \\
&= s \cdot p \cdot s = p, \\
\mu q_n + \nu q_{n+1} &= s\,q\,(p_n q_{n+1} - p_{n+1} q_n) \\
&= s \cdot q \cdot s = q
\end{aligned}
$$
이다. 따라서 $qx - p = \mu \delta_n + \nu \delta_{n+1}$이다.

*$\mu$와 $\nu$가 둘 다 양수일 수는 없다.* 그러면 (Z1)에 의해 $\mu, \nu \ge 1$이고 (Z3)과 (Z7)에 의해 $q = \mu q_n + \nu q_{n+1} \ge q_n + q_{n+1} > q_{n+1}$이어서 $q < q_{n+1}$에 어긋난다.

*$\mu$와 $\nu$가 둘 다 $0$ 이하일 수도 없다.* 그러면 $q_n, q_{n+1} > 0$이므로 (Z2)에 의해 $\mu q_n \le 0$, $\nu q_{n+1} \le 0$이고 (Z7)에 의해 $q \le 0$이어서 $q \ge 1$에 어긋난다.

*$\mu = 0$일 수 없다.* 그러면 $\mu$와 $\nu$가 둘 다 $0$ 이하는 아니므로 $\nu > 0$, 곧 $\nu \ge 1$이고 $q = \nu q_{n+1} \ge q_{n+1}$이어서((Z3)) $q < q_{n+1}$에 어긋난다.

(Z5)에 의해 남는 경우는 둘이다.

*경우 1: $\nu = 0$.* 그러면 $\mu \ge 1$이고, $p = \mu p_n$, $q = \mu q_n$, $qx - p = \mu \delta_n$이다. 절댓값 (4), (1)에 의해 $|qx - p| = \mu |\delta_n|$이고, 절댓값 (2)에 의해 $|\delta_n| > 0$이므로 순서 (4)의 (iii)에 의해 $|qx - p| \ge |\delta_n|$이다. 등호이면 $(\mu - 1)|\delta_n| = 0$이고 $|\delta_n| \ne 0$이므로 $\mu = 1$, 곧 $p = p_n$, $q = q_n$이다.

*경우 2: $\mu$와 $\nu$가 $0$이 아니고 부호가 반대이다.* 준비에 의해 $\delta_n$과 $\delta_{n+1}$도 부호가 반대이므로, 순서 (4)의 (iv)에 의해 $\mu \delta_n$과 $\nu \delta_{n+1}$은 둘 다 양수이거나 둘 다 음수이다. 둘 다 양수이면 절댓값 (1)에 의해 $|qx - p| = \mu \delta_n + \nu \delta_{n+1} = |\mu \delta_n| + |\nu \delta_{n+1}|$이고, 둘 다 음수이면 $|qx - p| = -(\mu \delta_n + \nu \delta_{n+1}) = |\mu \delta_n| + |\nu \delta_{n+1}|$이다. $|\nu \delta_{n+1}| > 0$(절댓값 (2), (4))이고, $|\mu| \ge 1$이므로 경우 1과 같이 $|\mu \delta_n| = |\mu|\,|\delta_n| \ge |\delta_n|$이다. 따라서 순서 (2)의 (iv)에 의해 $|qx - p| > |\delta_n|$이고, 등호는 성립하지 않는다.

두 경우 모두 $|qx - p| \ge |q_n x - p_n|$이고, 등호는 $p = p_n$, $q = q_n$일 때만 성립한다.

**(2)** $n \ge 1$이라 하자. 행렬식 (4)의 (i)에 의해 $\gcd(p_n, q_n) = 1$이고 $q_n$은 자연수이다. $1 \le q' \le q_n$이고 $\dfrac{p'}{q'} \ne \dfrac{p_n}{q_n}$인 정수 $p'$, $q'$를 잡는다. $n + 1 \ge 2$이므로 행렬식 (5)의 (ii)에 의해 $q_n < q_{n+1}$이고, 따라서 $q' < q_{n+1}$이다((Z6)). (1)에 의해 $|q'x - p'| \ge |q_n x - p_n|$이고, 등호이면 $p' = p_n$, $q' = q_n$이 되어 $\dfrac{p'}{q'} = \dfrac{p_n}{q_n}$에 어긋나므로 $|q_n x - p_n| < |q'x - p'|$이다(순서 (1)의 (ii), (iii)). 따라서 $c_n$은 $x$의 최선 근사이다.

**(3)** [[continued-fraction-convergents|수렴분수와 점화식]]의 (6)에 의해 $p_{-1} = 1$, $q_{-1} = 0$, $p_0 = a_0$, $q_0 = 1$이고 $p_1 = a_1 a_0 + 1$, $q_1 = a_1$이다. $\gcd(a_0, 1) = 1$이다(행렬식 (4)의 (i)). $a_1$은 자연수이므로 (Z1)과 (Z5)에 의해 $a_1 = 1$이거나 $a_1 \ge 2$이다.

$a_1 \ge 2$이면 $q_0 = 1 < 2 \le q_1$이므로, (2)의 증명에서 $n = 0$으로 둔 논법이 그대로 통해 $c_0$은 $x$의 최선 근사이다.

$a_1 = 1$이면 $q_1 = 1$이고 $p_1 = a_0 + 1$이므로 $c_1 = \dfrac{a_0 + 1}{1}$이다. [[convergent-error-bounds|수렴분수의 오차 어림]]의 (2)를 $n = 0$에 쓰면 $|x - (a_0 + 1)| = |q_1 x - p_1| < |q_0 x - p_0| = |x - a_0|$이다. $q' = 1 \le 1$이고 $\dfrac{a_0 + 1}{1} \ne \dfrac{a_0}{1}$이므로 경쟁자 $\dfrac{a_0 + 1}{1}$이 $c_0$을 이긴다. 따라서 $c_0$은 최선 근사가 아니다.

**(4)** $\dfrac{p}{q}$가 $x$의 최선 근사라 하자. 정수의 집합
$$
S = \{ m \in \mathbb{Z} : m \ge 0 \text{이고 } q < q_{m+1} \}
$$
은 $0$을 하계로 갖는다. 행렬식 (5)의 (iii)에 의해 $q_{q+1} \ge q + 1 > q$이므로 $q \in S$이고 $S$는 공집합이 아니다. 정렬 원리의 (3)에 의해 $S$의 최소 원소 $m$이 있다. $q_m \le q$이다. 실제로 $m = 0$이면 $q_0 = 1 \le q$이고, $m \ge 1$이면 $m - 1 \ge 0$은 $S$의 원소가 아니므로(최소성과 (L1)) $q_m \le q$이다.

$\dfrac{p_m}{q_m} \ne \dfrac{p}{q}$라 해 보자. $1 \le q_m \le q$이므로 최선 근사의 정의에서 $|qx - p| < |q_m x - p_m|$이다. 한편 $1 \le q < q_{m+1}$이므로 (1)에 의해 $|qx - p| \ge |q_m x - p_m|$이다. 두 부등식은 순서 (1)의 (i)에 의해 함께 성립하지 않는다. 따라서 $\dfrac{p}{q} = \dfrac{p_m}{q_m}$이다. 최선 근사의 정의에서 $\gcd(p, q) = 1$, $q \ge 1$이고 행렬식 (4)의 (i)에서 $\gcd(p_m, q_m) = 1$, $q_m \ge 1$이므로, [[rational-numbers-field|유리수체]]의 (2)의 (iii)에 의해 $p = p_m$, $q = q_m$이다.

마지막 문장은 (2), (3), (4)를 모은 것이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\sqrt{2}$의 최선 근사]
[[continued-fraction-examples|연분수의 예]]의 (3)에 의해 $\sqrt{2}$의 연분수 전개는 $1, 2, 2, 2, \dots$이고 수렴분수는 $1, \tfrac{3}{2}, \tfrac{7}{5}, \tfrac{17}{12}, \tfrac{41}{29}, \dots$입니다. $\sqrt{2}$는 무리수이고([[square-root-exists|제곱근의 존재]]의 (3)) $a_1 = 2$이므로 (2), (3)에 의해 이 수렴분수가 모두 최선 근사이고, (4)에 의해 다른 최선 근사는 없습니다. 예를 들어 분모가 $12$ 이하인 $\sqrt{2}$의 최선 근사는 정확히 $\tfrac{1}{1}$, $\tfrac{3}{2}$, $\tfrac{7}{5}$, $\tfrac{17}{12}$ 넷입니다.

$|q\sqrt{2} - p|$로 재면

| $\tfrac{p}{q}$ | $\tfrac{1}{1}$ | $\tfrac{3}{2}$ | $\tfrac{7}{5}$ | $\tfrac{17}{12}$ |
|---|---|---|---|---|
| $\lvert q\sqrt{2} - p \rvert$ | $0.4142\cdots$ | $0.1715\cdots$ | $0.0710\cdots$ | $0.0294\cdots$ |

이고, (1)에 의해 예를 들어 분모가 $3$이나 $4$인 분수는 $\tfrac{3}{2}$의 $0.1715\cdots$보다 작아질 수 없습니다. 실제로 분모가 $3$인 분수 가운데 가장 가까운 $\tfrac{4}{3}$은 $|3\sqrt{2} - 4| = 0.2426\cdots$이고, 분모가 $4$인 분수 가운데 가장 가까운 $\tfrac{6}{4}$는 $\tfrac{3}{2}$와 같은 수로 $|4\sqrt{2} - 6| = 0.3431\cdots$입니다.
:::

:::counterexample[황금비의 $0$번째 수렴분수]
황금비 $\alpha = \tfrac{1 + \sqrt{5}}{2}$의 연분수 전개는 모든 항이 $1$인 열입니다([[continued-fraction-examples|연분수의 예]]의 (2)와 [[uniqueness-of-continued-fraction-expansion|연분수 전개의 유일성]]의 (2)). $a_1 = 1$이므로 (3)에 의해 $c_0 = \tfrac{1}{1}$은 $\alpha$의 최선 근사가 아닙니다. 실제로 $\alpha = 1.618\cdots$에서 $|\alpha - 2| = 0.381\cdots < 0.618\cdots = |\alpha - 1|$이어서 분모가 같은 $c_1 = \tfrac{2}{1}$이 이깁니다. "모든 수렴분수가 최선 근사"라는 말은 $c_0$에서는 $a_1 \ge 2$일 때만 맞습니다.
:::

## 확인 질문

:::check[무리수 $x$의 연분수 전개가 $3, 1, 5, \dots$로 시작하면 분모가 $1$인 최선 근사는 무엇인가?]
$a_1 = 1$이므로 (3)에 의해 $c_0 = \tfrac{3}{1}$은 최선 근사가 아니고, $c_1 = \tfrac{3 \cdot 1 + 1}{1} = \tfrac{4}{1}$은 (2)에 의해 최선 근사입니다. 분모가 $1$인 최선 근사는 많아야 하나이므로([[best-approximation-of-the-second-kind|둘째 종류의 최선 유리 근사]]의 확인 질문) $\tfrac{4}{1}$ 하나입니다. 이 $x$는 $3$과 $4$ 사이에서 $4$에 더 가깝습니다.
:::

:::check[$q_n < q < q_{n+1}$인 기약분수 $\tfrac{p}{q}$는 최선 근사일 수 있는가?]
없습니다. (4)에 의해 최선 근사의 분모는 어떤 $q_m$인데, 행렬식 항등식의 (5)의 (ii)에 의해 $m \le n$이면 $q_m \le q_n < q$이고 $m \ge n + 1$이면 $q_m \ge q_{n+1} > q$입니다. 분모가 두 수렴분수의 분모 사이에 엄격하게 놓인 분수는, $c_n$보다 $|qx - p|$를 줄이지 못합니다((1)).
:::
