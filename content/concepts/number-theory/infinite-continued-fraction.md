---
title: 무한 단순 연분수
title_en: Infinite Simple Continued Fraction
aliases: [무한 단순 연분수, 무한 연분수, 무한 연분수의 값, 연분수의 수렴, infinite continued fraction, infinite simple continued fraction, value of an infinite continued fraction, continued fraction limit]
kind: theorem
field: number-theory
msc: ["11A55"]
level: undergrad
summary: 첫 항이 정수이고 나머지 항이 자연수인 무한한 열을 무한 단순 연분수라 하고, 그 수렴분수의 열이 수렴한다는 것을 짝수 번째와 홀수 번째 수렴분수의 단조성과 분모의 증가로 보여 그 극한을 값으로 정한다. 값은 짝수 번째 수렴분수보다 크고 홀수 번째 수렴분수보다 작으며, 첫 항과 그것에 1 을 더한 수 사이에 있어 정수가 아니다. k번째 수렴분수와 값의 거리는 1/(qₖqₖ₊₁) 보다 작고, 첫 항에 정수를 더하면 값에 그 정수가 더해진다.
requires: [prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, power-of-a-real-number, floor-function, finite-continued-fraction, continued-fraction-convergents, convergent-determinant-identity, convergents-alternate, sequence, limit-of-sequence, limit-is-unique, basic-limits, limit-of-sum-and-product, monotone-convergence-theorem, squeeze-lemma, alternating-series-test]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 5.1절 The Definition (p.94); 5.2절 Finite Continued Fractions, Definition 5.2.2 (p.95); 5.3절 Infinite Continued Fractions 첫머리 (p.101); 5.3.2 소절 Convergence of Infinite Continued Fractions, Theorem 5.3.6 과 그 뒤의 정의 (p.104), Example 5.3.7, Theorem 5.3.8 (p.105), Corollary 5.3.11 (p.107)
    checked: original
    note: "5.1절(p.94)은 연분수를 a_0 + 1/(a_1 + 1/(a_2 + …)) 꼴의 식으로 소개하고 a_i 는 실수이며 i ≥ 1 에서 a_i > 0 이고 식은 끝없이 이어질 수도 있다고 적으며, Definition 5.2.2 는 a_i 가 모두 정수인 유한 또는 무한 연분수를 simple continued fraction 이라 한다. 이 항목의 정의는 그 가운데 무한한 것을 ℤ_{≥0} 위의 함수로 적은 것이다. 5.3절 첫머리(p.101)는 짝수 번째와 홀수 번째 수렴분수가 서로 가까워진다는 것으로 극한을 증명한다고 적는다. Theorem 5.3.6 은 a_n 이 정수이고 n ≥ 1 에서 a_n > 0 일 때 c_n = [a0, a1, …, an] 의 극한이 있다고 진술하고, 증명은 Proposition 5.2.13 으로 짝수 번째 수렴분수가 c_1 이하에서 순증가하고 홀수 번째가 c_0 이상에서 순감소한다고 하여 두 극한 α_0, α_1 을 얻은 뒤 |c_{2n} − c_{2n−1}| = 1/(q_{2n}q_{2n−1}) ≤ 1/(2n(2n−1)) → 0 으로 α_0 = α_1 을 보인다. 바로 뒤(p.104)에서 [a0, a1, …] = lim c_n 으로 정의한다. 이 항목의 (1)은 같은 길이다. 위의 부등식은 q_k ≥ k 를 쓰며 이 사이트에서 그것은 수렴분수의 행렬식 항등식과 기약성 항목의 (5)의 (iii)이고, 이 항목은 더 약한 1/(q_{2j}q_{2j−1}) ≤ 1/j 를 쓴다. 두 부분수열의 극한이 같은 데서 수열 전체가 수렴한다는 단계는 이 항목에서 교대급수 판정법 항목의 (3)으로 한다. Example 5.3.7(p.105)은 π 의 홀수 번째 수렴분수가 위에서, 짝수 번째가 아래에서 π 로 다가가는 것을 수치로 보이며 (2)와 같은 내용이다. Theorem 5.3.8(p.105)은 n ≥ 1 에서 a_n > 0 인 실수의 열에 대해 lim c_n 이 있는 것이 정확히 Σa_n 이 발산할 때라고 진술하고 한 방향(발산하면 극한이 있다)만 증명하며, 반례 '항이 $\\dfrac{3}{2^{k+1} - 2}$인 열의 수렴분수' 는 Σa_k 가 수렴하는 열에서 극한이 없는 한 예이다. Corollary 5.3.11(p.107)은 단순 연분수의 값 x 에 대해 |x − p_m/q_m| < 1/(q_m q_{m+1}) 을 진술하며 이 항목의 (3)의 첫 부등식이다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 无限连分数 정의, continued-fraction.md:28–35; 简单连分数 소절, 37–44; 性质, 48–52; 误差估计 소절, 486–505, 517–528"
    checked: original
    note: "28–35행은 무한 수열 {a_k} 의 연분수 [a_0, a_1, …] 를 극한 lim [a_0, a_1, …, a_k] 로 정의하고 극한이 있을 때만 뜻이 있다고 하며, x_k = [a_0, …, a_k] 를 k번째 渐近分数(convergent)라 부른다. 37–44행은 a_0 이 정수이고 a_1, a_2, … 가 양의 정수인 것을 简单连分数라 하고 무한한 것을 无限(简单)连分数라 부르며, 44행은 무한 단순 연분수가 반드시 수렴한다는 것을 증명할 수 있다고 적는다. 490–498행은 홀수 번째 수렴분수가 이웃한 두 수렴분수보다 크고 짝수 번째가 작으며, 짝수 번째는 단조증가, 홀수 번째는 단조감소하고, q_k 가 피보나치 수열보다 느리지 않게 커지므로 이웃한 차가 0 으로 가서 두 쪽이 같은 극한으로 다가간다고 하여 무한 단순 연분수의 수렴을 보이며, 이 항목의 (1)과 같은 길이다. 502–505행의 上渐近分数·下渐近分数는 (2)의 두 경우이다. 51행은 정수 k 에 대해 x + k = [a_0 + k, a_1, a_2, …] 이라 적으며 (4)이다. 527행은 |x − p_k/q_k| ≤ 1/(q_k q_{k+1}) ≤ 1/q_k² 을 적으며, (3)은 무한 단순 연분수에서 첫 부등호가 엄격한 꼴이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 절댓값은 [[absolute-value|절댓값]]의 것, 거듭제곱 $(-1)^k$는 [[power-of-a-real-number|실수의 거듭제곱]]의 것, $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다. 유한 연분수와 그 값, 유한 단순 연분수는 [[finite-continued-fraction|유한 연분수]]의 것이고, $p_k$, $q_k$와 수렴분수는 [[continued-fraction-convergents|수렴분수와 점화식]]의 것이다. 수열과 그 항, 값으로 정한 수열은 [[sequence|수열]]의 것이고, 수렴과 기호 $\lim_{n \to \infty}$는 [[limit-of-sequence|수열의 극한]]과 [[limit-is-unique|극한의 유일성]]의 것이다. $\mathbb{N}$은 양의 정수의 집합이고 $\mathbb{Z}_{\ge 0}$은 $0$ 이상인 정수 전체의 집합이다.

**정의.** $\mathbb{Z}_{\ge 0}$에서 $\mathbb{R}$로의 함수 $a$(값 $a_k$)가, $a_0$이 정수이고 $k \ge 1$인 모든 $k$에서 $a_k$가 자연수라는 조건을 만족할 때, $a$를 **무한 단순 연분수**(infinite simple continued fraction)라 하고 $a_0, a_1, a_2, \dots$로 쓰며, $a_k$를 그 $k$번째 **항**이라 한다. 두 무한 단순 연분수가 같은 것은 정확히 $0$ 이상인 모든 $k$에서 $k$번째 항이 같을 때이다. $k \ge 1$에서 $a_k > 0$이므로 [[continued-fraction-convergents|수렴분수와 점화식]]의 (6)의 $p_k$, $q_k$($k \ge -1$)가 정해지고, 이것을 $a$의 $p_k$, $q_k$라 한다. $k \ge 0$에서
$$
c_k = \frac{p_k}{q_k}
$$
를 $a$의 **$k$번째 수렴분수**라 한다. 이것은 유한 단순 연분수 $a_0, \dots, a_k$의 값 $[a_0; a_1, \dots, a_k]$와 같다(아래 증명).

다음이 성립한다.

1. (값) $n$번째 항이 $c_n$인 수열 $(c_n)_{n \ge 1}$은 수렴한다. 그 극한을 무한 단순 연분수 $a$의 **값**(value)이라 하고
   $$
   [a_0; a_1, a_2, \dots] = \lim_{n \to \infty} c_n
   $$
   으로 쓴다. 열 $a$를 "무한 단순 연분수 $[a_0; a_1, a_2, \dots]$"라고도 부른다.

아래 (2)–(4)에서 $x = [a_0; a_1, a_2, \dots]$이다.

2. (값의 위치) $0$ 이상인 모든 $k$에서, $k$가 짝수이면 $c_k < x$이고 $k$가 홀수이면 $x < c_k$이다. 따라서 $i \ge 0$이 짝수이고 $j \ge 0$이 홀수이면 $c_i < x < c_j$이다. 또 $a_0 < x < a_0 + 1$이므로 $\lfloor x \rfloor = a_0$이고, $x$는 정수가 아니다.
3. (수렴분수와 값의 거리) $0$ 이상인 모든 $k$에서
   $$
   |x - c_k| < \frac{1}{q_k q_{k+1}} \le \frac{1}{q_k^2}
   $$
   이다.
4. (첫 항에 정수를 더하기) $m$이 정수이면 $a_0 + m, a_1, a_2, \dots$(첫 항만 $a_0 + m$으로 바꾼 열)도 무한 단순 연분수이고, 그 $p_k$, $q_k$는 $p_k + m q_k$, $q_k$이며, 그 값은 $x + m$이다.
:::

:::english
Arithmetic and order of real numbers are as in the entries on the arithmetic of real numbers, the order axioms and the order properties of real numbers; absolute value, powers $(-1)^k$ and $\lfloor x \rfloor$ are as in the corresponding entries. Finite continued fractions, their values and finite simple continued fractions are as in the entry on finite continued fractions, and $p_k$, $q_k$ and convergents are as in the entry on convergents. Sequences, convergence and $\lim_{n \to \infty}$ are as in the entries on sequences, limits and uniqueness of limits. $\mathbb{N}$ is the set of positive integers and $\mathbb{Z}_{\ge 0}$ is the set of integers $\ge 0$.

**Definition.** A function $a$ from $\mathbb{Z}_{\ge 0}$ to $\mathbb{R}$ (values $a_k$) such that $a_0$ is an integer and $a_k$ is a natural number for every $k \ge 1$ is called an **infinite simple continued fraction**, written $a_0, a_1, a_2, \dots$; $a_k$ is its $k$th term. Two of them are equal exactly when their $k$th terms agree for every $k \ge 0$. Since $a_k > 0$ for $k \ge 1$, the $p_k$, $q_k$ ($k \ge -1$) of (6) of the entry on convergents are defined; we call them the $p_k$, $q_k$ of $a$. For $k \ge 0$, $c_k = p_k/q_k$ is called the **$k$th convergent** of $a$; it equals the value $[a_0; a_1, \dots, a_k]$ of the finite simple continued fraction $a_0, \dots, a_k$.

1. (Value) The sequence $(c_n)_{n \ge 1}$ whose $n$th term is $c_n$ converges. Its limit is called the **value** of $a$ and written $[a_0; a_1, a_2, \dots] = \lim_{n \to \infty} c_n$. The sequence $a$ is also called "the infinite simple continued fraction $[a_0; a_1, a_2, \dots]$".

In (2)–(4) below, $x = [a_0; a_1, a_2, \dots]$.

2. (Position of the value) For every $k \ge 0$, $c_k < x$ if $k$ is even and $x < c_k$ if $k$ is odd. Hence $c_i < x < c_j$ whenever $i \ge 0$ is even and $j \ge 0$ is odd. Moreover $a_0 < x < a_0 + 1$, so $\lfloor x \rfloor = a_0$ and $x$ is not an integer.
3. (Distance from the convergents) For every $k \ge 0$, $|x - c_k| < 1/(q_k q_{k+1}) \le 1/q_k^2$.
4. (Adding an integer to the first term) If $m$ is an integer, then $a_0 + m, a_1, a_2, \dots$ is also an infinite simple continued fraction, its $p_k$, $q_k$ are $p_k + m q_k$, $q_k$, and its value is $x + m$.
:::

## 직관

유한 연분수 $[a_0; a_1, \dots, a_k]$는 항을 $k$번째에서 끊은 것입니다. 항이 끝없이 이어지는 열에서는 끊는 자리 $k$를 하나씩 뒤로 미룬 값들, 곧 수렴분수 $c_0, c_1, c_2, \dots$의 열을 생각하고 그 극한을 값으로 삼습니다. 할 일은 이 극한이 정말 있다는 것을 보이는 것입니다.

[[convergents-alternate|수렴분수의 교대]]의 (5)가 모양을 알려 줍니다. 짝수 번째 수렴분수 $c_0 < c_2 < c_4 < \cdots$는 오르고, 홀수 번째 수렴분수 $c_1 > c_3 > c_5 > \cdots$는 내려가며, 짝수 번째 것은 모두 홀수 번째 것보다 작습니다. 그러니 두 쪽은 각각 극한을 갖고, 두 극한 사이의 틈은 이웃한 두 수렴분수의 차 $\dfrac{1}{q_{2j} q_{2j-1}}$보다 작습니다. 단순 연분수에서는 분모 $q_k$가 적어도 $k$만큼 커지므로 이 차가 $0$으로 가고, 두 극한이 같아집니다.

값이 짝수 번째 수렴분수보다 크고 홀수 번째보다 작다는 것(2)은 이 그림에서 바로 읽힙니다. 특히 $c_0 = a_0$과 $c_1 = a_0 + \dfrac{1}{a_1} \le a_0 + 1$ 사이에 값이 엄격하게 끼므로 값의 바닥은 $a_0$이고, 유한 연분수 $[a_0; 1] = a_0 + 1$처럼 값이 정수가 되는 일은 무한 단순 연분수에서는 일어나지 않습니다. 항이 정수가 아닌 양의 실수이면 $q_k$가 커지지 않을 수 있고, 그때는 수렴분수의 열이 수렴하지 않을 수 있습니다(아래 반례).

## 증명

:::idea
짝수 번째 수렴분수의 열은 단조증가하고 위로 유계, 홀수 번째 것은 단조감소하고 아래로 유계이므로 [[monotone-convergence-theorem|단조 수렴 정리]]로 두 극한이 있다. 두 열의 차는 [[convergent-determinant-identity|행렬식 항등식]]에 의해 $\dfrac{1}{q_{2j} q_{2j-1}} \le \dfrac{1}{j}$이므로 [[squeeze-lemma|조임 정리]]로 $0$으로 가고, 두 극한이 같다. 짝수 번째와 홀수 번째가 같은 극한으로 가면 수열 전체가 그 극한으로 간다([[alternating-series-test|교대급수 판정법]]의 (3)). 나머지는 단조성에서 얻는 엄격한 부등식과 이웃한 수렴분수의 차의 식이다.
:::

:::hint
(2)의 엄격한 부등식은 극한의 부등식만으로는 $\le$밖에 나오지 않는다. $c_k$보다 큰 짝수 번째 수렴분수 $c_{k+2}$를 사이에 두어 $c_k < c_{k+2} \le x$로 얻는다.
:::

:::proof
정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이고, 정수가 짝수이거나 홀수이며 둘 다는 아니라는 것과 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. 실수의 순서의 성질의 번호는 "순서 (6)의 (ii)"처럼, 유한 연분수의 번호는 "연분수 (1)"처럼, 수렴분수와 점화식의 번호는 "점화식 (6)"처럼, 행렬식 항등식 항목의 번호는 "행렬식 (3)의 (i)"처럼, [[convergents-alternate|수렴분수의 교대]]의 번호는 "교대 (5)"처럼, 바닥 함수의 번호는 "바닥 (1)"처럼, [[limit-of-sum-and-product|합과 곱의 극한]]의 번호는 "극한 법칙 (2)"처럼, 절댓값과 거듭제곱의 번호는 "절댓값 (1)", "거듭제곱 (5)"처럼 짚고, 앞에 아무것도 없는 번호는 이 항목의 번호이다.

$m \ge 0$이라 하자. 점화식 (6)에 의해 $-1 \le k \le m$인 $p_k$, $q_k$는 유한 연분수 $a_0, \dots, a_m$의 것과 같고, $a_0, \dots, a_m$은 유한 단순 연분수이다. 따라서 점화식 (3)에 의해 $c_k = [a_0; a_1, \dots, a_k]$이고(정의의 마지막 문장), 점화식 (2), (5)와 행렬식 (6)에 의해 $k \ge 0$에서 $q_k$는 $1$ 이상인 정수이며, 행렬식 (3), (5)와 교대 (5)는 모든 $k$에서 쓸 수 있다. 거듭제곱 (5)에 의해 $(-1)^k$는 $k$가 짝수이면 $1$, 홀수이면 $-1$이다.

**(1)** 자연수 $j$에 대하여 $e_j = c_{2j}$, $o_j = c_{2j-1}$로 두면 [[sequence|수열]]의 (1)에 의해 $(e_j)$와 $(o_j)$는 수열이다. $2j$와 $2j + 2$는 짝수이고 $2j < 2j + 2$이므로 교대 (5)에 의해 $e_j < e_{j+1}$이고, $2j - 1$과 $2j + 1$은 홀수이므로 $o_{j+1} < o_j$이다. 또 교대 (5)의 마지막 문장을 짝수 $2j$와 홀수 $1$에 쓰면 $e_j < c_1$이고, 짝수 $0$과 홀수 $2j - 1$에 쓰면 $c_0 < o_j$이다. 따라서 $(e_j)$는 단조증가하고 위로 유계, $(o_j)$는 단조감소하고 아래로 유계이므로, [[monotone-convergence-theorem|단조 수렴 정리]]의 (1), (2)에 의해 두 수열은 수렴한다. $E = \lim_{j \to \infty} e_j$, $O = \lim_{j \to \infty} o_j$로 두면 모든 자연수 $j$에서 $e_j \le E$이고 $O \le o_j$이다.

행렬식 (3)의 (i)을 $k = 2j \ge 1$에 쓰면 $2j + 1$은 홀수이므로
$$
c_{2j} - c_{2j-1} = \frac{-1}{q_{2j} q_{2j-1}}
$$
이고, $o_j - e_j = (q_{2j} q_{2j-1})^{-1}$이다. 행렬식 (5)의 (iii)에 의해 $q_{2j} \ge 2j \ge j$이고 $q_{2j-1} \ge 1$이므로 순서 (11)의 (i)에 의해 $j \le q_{2j} q_{2j-1}$이다. $0 < j$이므로 순서 (6)의 (ii)(등호이면 그대로)에 의해
$$
0 < o_j - e_j \le j^{-1}
$$
이다. [[basic-limits|기본 극한]]의 (1), (2)에 의해 모든 항이 $0$인 수열과 $n$번째 항이 $n^{-1}$인 수열은 $0$으로 수렴하므로, [[squeeze-lemma|조임 정리]]의 (1)에 의해 $j$번째 항이 $o_j - e_j$인 수열은 $0$으로 수렴한다. 한편 극한 법칙 (2)에 의해 이 수열은 $O - E$로 수렴하므로 [[limit-is-unique|극한의 유일성]]에 의해 $O - E = 0$, 곧 $O = E$이다.

$y_n = c_n$($n \ge 1$)으로 두면 $k$번째 항이 $y_{2k}$인 수열은 $(e_k)$이고 $k$번째 항이 $y_{2k-1}$인 수열은 $(o_k)$이며, 둘 다 $E$로 수렴한다. [[alternating-series-test|교대급수 판정법]]의 (3)에 의해 $(c_n)_{n \ge 1}$은 $E$로 수렴한다.

**(2)** (1)에 의해 $x = E = O$이다. $k$가 짝수이면 $k = 2i$인 $0$ 이상인 정수 $i$가 있고, $k$와 $k + 2$는 짝수이며 $k < k + 2$이므로 교대 (5)에 의해 $c_k < c_{k+2} = e_{i+1}$이다. $e_{i+1} \le E = x$이므로 순서 (1)의 (v)에 의해 $c_k < x$이다. $k$가 홀수이면 $k = 2i - 1$인 자연수 $i$가 있고, 같은 까닭으로 $x = O \le o_{i+1} = c_{k+2} < c_k$이다. 둘째 문장은 첫 문장과 순서 (1)의 (v)에서 나온다.

$c_0 = \dfrac{p_0}{q_0} = \dfrac{a_0}{1} = a_0$이고, 연분수 (1)에 의해 $c_1 = [a_0; a_1] = a_0 + \dfrac{1}{a_1}$이다. $a_1$은 자연수이므로 $1 \le a_1$이고, 순서 (6)의 (ii)(등호이면 그대로)에 의해 $\dfrac{1}{a_1} \le 1$이므로 $c_1 \le a_0 + 1$이다. 첫 문장을 $k = 0$, $k = 1$에 쓰면 $a_0 = c_0 < x < c_1 \le a_0 + 1$이다. $a_0$은 정수이고 $a_0 \le x < a_0 + 1$이므로 바닥 (1)에 의해 $\lfloor x \rfloor = a_0$이다. $x$가 정수이면 바닥 (3)에 의해 $x = \lfloor x \rfloor = a_0$이 되어 $a_0 < x$와 어긋나므로(순서 (1)의 (i)) $x$는 정수가 아니다.

**(3)** $k \ge 0$이라 하자. 행렬식 (3)의 (i)을 $k + 1 \ge 1$에 쓰면
$$
c_{k+1} - c_k = \frac{(-1)^{k+2}}{q_{k+1} q_k}
$$
이다. $D = q_k q_{k+1}$로 두면 $D > 0$이다.

$k$가 짝수이면 $k + 1$은 홀수이므로 (2)에 의해 $c_k < x < c_{k+1}$이고, $k + 2$는 짝수이므로 $c_{k+1} - c_k = D^{-1}$이다. 순서 (3)의 (i), (2)의 (ii)에 의해 $0 < x - c_k < c_{k+1} - c_k = D^{-1}$이고, 절댓값 (1)에 의해 $|x - c_k| = x - c_k < D^{-1}$이다.

$k$가 홀수이면 $k + 1$은 짝수이므로 (2)에 의해 $c_{k+1} < x < c_k$이고, $k + 2$는 홀수이므로 $c_k - c_{k+1} = D^{-1}$이다. 같은 까닭으로 $0 < c_k - x < D^{-1}$이고, 절댓값 (3), (1)에 의해 $|x - c_k| = c_k - x < D^{-1}$이다.

행렬식 (5)의 (ii)의 마지막 문장을 $k + 1$에 쓰면 $q_k \le q_{k+1}$이다. $q_k > 0$이므로 순서 (4)의 (iii)에 의해 $q_k^2 \le q_k q_{k+1}$이고, $q_k^2 > 0$이므로 순서 (6)의 (ii)(등호이면 그대로)에 의해 $\dfrac{1}{q_k q_{k+1}} \le \dfrac{1}{q_k^2}$이다.

**(4)** $a_0 + m$은 정수이고 $k \ge 1$에서 항은 그대로 자연수이므로 첫 항만 바꾼 열은 무한 단순 연분수이다. $k \ge -1$에서 $P_k = p_k + m q_k$, $Q_k = q_k$로 두면 $P_{-1} = 1 + m \cdot 0 = 1$, $P_0 = a_0 + m \cdot 1 = a_0 + m$, $Q_{-1} = 0$, $Q_0 = 1$이고, $k \ge 1$에서 (K1)–(K3)에 의해
$$
\begin{aligned}
P_k &= (a_k p_{k-1} + p_{k-2}) \\
&\qquad + m(a_k q_{k-1} + q_{k-2}) \\
&= a_k P_{k-1} + P_{k-2}
\end{aligned}
$$
이며 $Q_k = a_k Q_{k-1} + Q_{k-2}$이다. 점화식 (6)의 "정확히 한 쌍"에 의해 $P_k$, $Q_k$는 새 열의 $p_k$, $q_k$이다. 따라서 새 열의 $k$번째 수렴분수는 $\dfrac{p_k + m q_k}{q_k} = c_k + m$이고, 극한 법칙 (5)에 의해 $n$번째 항이 $c_n + m$인 수열은 $x + m$으로 수렴한다. 극한의 유일성에 의해 새 열의 값은 $x + m$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$[1; 3, 5, 7, \dots]$의 수렴분수]
$a_k = 2k + 1$($k \ge 0$)이면 $a_0 = 1$은 정수이고 $k \ge 1$에서 $a_k$는 자연수이므로 무한 단순 연분수입니다. 점화식으로
$$
\begin{gathered}
p_{-1}, \dots, p_4 = 1, 1, 4, 21, 151, 1380, \\
q_{-1}, \dots, q_4 = 0, 1, 3, 16, 115, 1051
\end{gathered}
$$
이고 수렴분수는
$$
\begin{gathered}
c_0 = 1, \quad c_1 = \tfrac{4}{3}, \quad c_2 = \tfrac{21}{16}, \\
c_3 = \tfrac{151}{115}, \quad c_4 = \tfrac{1380}{1051}
\end{gathered}
$$
입니다. (2)에 의해 값 $x$는
$$
\tfrac{21}{16} < \tfrac{1380}{1051} < x < \tfrac{151}{115} < \tfrac{4}{3}
$$
를 만족하고 $\lfloor x \rfloor = 1$입니다. (3)을 $k = 3$에 쓰면 $|x - \tfrac{151}{115}| < \dfrac{1}{115 \cdot 1051} = \dfrac{1}{120865}$이어서, $x$는 소수 다섯째 자리까지 $1.31303$입니다($\tfrac{1380}{1051} = 1.313035\cdots$, $\tfrac{151}{115} = 1.313043\cdots$).
:::

:::counterexample[항이 $\dfrac{3}{2^{k+1} - 2}$인 열의 수렴분수]
(1)은 항이 자연수라는 가정을 씁니다. $a_0 = 0$이고 $k \ge 1$에서 $a_k = \dfrac{3}{2^{k+1} - 2}$(곧 $\tfrac{3}{2}, \tfrac{1}{2}, \tfrac{3}{14}, \tfrac{1}{10}, \dots$)인 열은 $k \ge 1$에서 $a_k > 0$이므로 [[continued-fraction-convergents|수렴분수와 점화식]]의 (6)의 $p_k$, $q_k$가 정해지지만 단순 연분수는 아닙니다. 이때
$$
q_k = 2 - \frac{1}{2^k} \quad (k \ge 0)
$$
입니다. $k = 0$에서 $q_0 = 1$이고, $q_{-1} = 0$이며, $k \ge 1$에서 $a_k \Bigl(2 - \dfrac{1}{2^{k-1}}\Bigr) = \dfrac{3}{2(2^k - 1)} \cdot \dfrac{2^k - 1}{2^{k-1}} = \dfrac{3}{2^k}$이므로 귀납으로
$$
\begin{aligned}
q_k &= a_k q_{k-1} + q_{k-2} \\
&= \frac{3}{2^k} + 2 - \frac{4}{2^k} = 2 - \frac{1}{2^k}
\end{aligned}
$$
가 나옵니다($k = 1$에서는 $q_{-1} = 0$이라 $q_1 = a_1 = \tfrac{3}{2}$). 그래서 $1 \le q_k < 2$이고, [[convergent-determinant-identity|행렬식 항등식]]의 (3)의 (i)에 의해 이웃한 수렴분수의 차는
$$
|c_k - c_{k-1}| = \frac{1}{q_k q_{k-1}} > \frac{1}{4}
$$
입니다. 수렴분수의 열이 어떤 $L$로 수렴한다면 $\varepsilon = \tfrac{1}{8}$에 대한 $M$에서 $|c_{M+1} - c_M| \le |c_{M+1} - L| + |L - c_M| < \tfrac{1}{4}$이 되어 어긋나므로, 수렴분수의 열은 발산합니다. 실제로 $c_0, c_1, c_2, c_3 = 0, \tfrac{2}{3}, \tfrac{2}{7}, \tfrac{62}{105}$이고, $c_{38} = 0.3233\cdots$, $c_{39} = 0.5733\cdots$입니다. 짝수 번째는 오르고 홀수 번째는 내려가지만 둘 사이의 틈이 $\tfrac{1}{4}$보다 작아지지 않습니다.
:::

## 확인 질문

:::check[$a_2$가 자연수일 때 $[2; 5, a_2, a_3, \dots]$의 값이 반드시 들어가는 구간은?]
$c_1 = [2; 5] = 2 + \tfrac{1}{5} = \tfrac{11}{5}$이고 $c_2 = 2 + \dfrac{1}{5 + 1/a_2} = 2 + \dfrac{a_2}{5a_2 + 1}$입니다. $c_2 - \tfrac{13}{6} = \dfrac{a_2 - 1}{6(5a_2 + 1)} \ge 0$이므로 $c_2 \ge \tfrac{13}{6}$이고, (2)에 의해 $c_2 < x < c_1$이므로
$$
\tfrac{13}{6} < x < \tfrac{11}{5}
$$
입니다. 뒤의 항이 무엇이든 값은 이 구간에 있고, 길이 $\tfrac{11}{5} - \tfrac{13}{6} = \tfrac{1}{30}$은 (3)의 위 끝 $\dfrac{1}{q_1 q_2}$($q_1 = 5$, $q_2 = 5a_2 + 1 \ge 6$)이 $a_2 = 1$일 때의 값입니다.
:::

:::check[무한 단순 연분수의 값이 정수일 수 있는가?]
없습니다. (2)에 의해 값 $x$는 $a_0 < x < a_0 + 1$을 만족하는데, 정수 $a_0$과 $a_0 + 1$ 사이에는 정수가 없습니다. 유한 단순 연분수에서는 $[a_0; 1] = a_0 + 1$처럼 둘째 항이 마지막 항이고 $1$이면 값이 정수가 됩니다. 무한 단순 연분수에서는 $a_1 = 1$이어도 그 뒤에 항이 있어 $c_1 = a_0 + 1$보다 값이 엄격하게 작습니다.
:::
