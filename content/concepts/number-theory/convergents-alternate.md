---
title: 수렴분수의 교대
title_en: Alternation of Convergents
aliases: [수렴분수의 교대, 수렴분수의 단조성, 짝수 번째 수렴분수, 홀수 번째 수렴분수, alternating convergents, how convergents converge, even and odd convergents]
kind: theorem
field: number-theory
msc: ["11A55"]
level: undergrad
summary: 유한 연분수 x = [a₀; a₁, …, aₘ] 의 수렴분수 cₖ = pₖ/qₖ 에 대하여 x − cₖ 의 부호는 (−1)ᵏ 이고, 짝수 번째 수렴분수는 순증가, 홀수 번째 수렴분수는 순감소하며 짝수 번째 것은 모두 홀수 번째 것보다 작다. |x − cₖ| ≤ 1/(qₖqₖ₊₁) 이고 등호는 k = m − 1 일 때뿐이며, 마지막 항을 키우면 값은 그 항의 번호가 짝수일 때 커지고 홀수일 때 작아진다. 무한 열의 수렴분수에서도 단조성이 성립한다.
requires: [prime-number, well-ordering-principle, even-and-odd, mathematical-induction, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, finite-continued-fraction, continued-fraction-convergents, convergent-determinant-identity]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 5.2절 Finite Continued Fractions, 5.2.2 소절 The Sequence of Partial Convergents, 첫머리와 SAGE Example 5.2.12, Figure 5.1 (pp.99–100), Proposition 5.2.13 (p.100); 5.3절 Infinite Continued Fractions, 5.3.2 소절, Example 5.3.7 (p.105), Theorem 5.3.10 의 증명 (pp.106–107); 5.8절 Exercises, 5.5 (p.121)
    checked: original
    note: "5.2.2 소절 첫머리(p.99)는 [2, 1, 2, 1, 1, 4, 1, 1, 6] 의 수렴분수 2, 3, 8/3, 11/4, … , 1264/465 를 소수로 적고 하나 건너 밑줄을 그어, 밑줄 친 것(짝수 번째)이 밑줄 없는 것보다 모두 작고 밑줄 친 것은 순증가, 밑줄 없는 것은 순감소한다고 적으며, SAGE Example 5.2.12 와 Figure 5.1 은 [1, 1, 1, 1, 1, 1, 1, 1] 의 수렴분수를 그려 같은 모습을 보인다. 예 '$[1; 2, 2, 3]$의 수렴분수가 오가는 모습' 은 이것들과 같은 발상이다. Proposition 5.2.13 은 짝수 번째 수렴분수 c_{2n} 이 순증가하고 홀수 번째 c_{2n+1} 이 순감소하며 홀수 번째 것이 모든 짝수 번째 것보다 크다는 것을 진술한다. 증명은 Proposition 5.2.7 의 c_n − c_{n−2} = (−1)^n a_n/(q_n q_{n−2}) 로 단조성을 보이고, c_{2m+1} < c_{2r} 라고 가정해 r = m, r < m, r > m 세 경우로 나눠 모순을 낸다. 이 항목의 (2)는 같은 내용이고, (2)의 (iii)은 세 경우 대신 (1)의 값 x 를 사이에 두어 보인다. Theorem 5.3.10 의 증명은 무한 단순 연분수에서 |x − c_n| = 1/(q_n(q_n/t_n + q_{n−1})) < 1/(q_n(a_{n+1}q_n + q_{n−1})) = 1/(q_n q_{n+1}) 을 적으며, 이 항목의 (1)의 식과 (3)의 어림을 유한 연분수에서 진술한 것과 같은 꼴이다. 연습문제 5.5 는 a_0 이 실수이고 a_1, …, a_n, b 가 양의 실수일 때 [a0, a1, …, an + b] < [a0, a1, …, an] 인 것이 정확히 n 이 홀수일 때임을 증명하라고 하며, 이 항목의 (4)가 그 내용을 담는다. 확인 질문 '$[a_0; s]$와 $[a_0; a_1, s]$는 양수 $s$가 커질 때 각각 커지는가, 작아지는가?' 는 (4)를 k = 1, 2 에 쓴 것으로 연습문제 5.5 와 같은 발상이다. Example 5.3.7(p.105)은 π 의 홀수 번째 수렴분수가 위에서, 짝수 번째가 아래에서 π 로 다가가는 것을 수치로 보이며, (1)의 마지막 문장을 무한 단순 연분수에서 본 것과 같은 모습이다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 递推关系 소절, continued-fraction.md:204–210; 误差估计 소절, 433–505; 丢番图逼近, Hurwitz 定理의 증명, 641"
    checked: original
    note: "渐近分数的差分(439–451행)의 x_{k+1} − x_k = (−1)^k/(q_{k+1}q_k) 에서 출처는 홀수 번째 수렴분수가 이웃한 두 수렴분수보다 크고 짝수 번째가 작다고 적고(490행), 492–498행에서 x_{k+2} − x_k = (−1)^k a_{k+2}/(q_{k+2}q_k) 로 짝수 번째가 단조증가, 홀수 번째가 단조감소한다고 적는다. 이 항목의 (2)에 해당한다. 출처는 이것을 무한 단순 연분수의 수렴과 함께 말한다. 502–505행은 x_k > x 인 수렴분수를 上渐近分数, x_k < x 인 것을 下渐近分数라 부르고 위의 것이 홀수 번째, 아래의 것이 짝수 번째라고 적으며, 이 항목의 (1)의 마지막 문장과 같은 내용이다. 500행의 그림(golden-ratio-convergents.svg)은 황금비의 수렴분수가 아래위를 오가며 다가가는 모습을 그리며, 예 '$[1; 2, 2, 3]$의 수렴분수가 오가는 모습' 과 같은 발상이다. 204–210행은 점화식에서 x_k = (a_k p_{k−1} + p_{k−2})/(a_k q_{k−1} + q_{k−2}) 가 x_{k−1} 과 x_{k−2} 사이에 있다고 적으며, (2)의 (i)(iii)에서 나오는 사실과 같다. Hurwitz 定理의 증명(641행)은 이웃한 수렴분수가 x 의 양쪽에 있다는 것을 쓴다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 절댓값 $|x|$는 [[absolute-value|절댓값]]의 것, 거듭제곱 $(-1)^k$($k \ge 0$)는 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다. 유한 연분수와 그 값, 유한 단순 연분수는 [[finite-continued-fraction|유한 연분수]]의 것이고, $p_k$, $q_k$와 수렴분수는 [[continued-fraction-convergents|수렴분수와 점화식]]의 것이다.

아래에서 $m$은 $0$ 이상인 정수이고 $a_0, a_1, \dots, a_m$은 유한 연분수이며, $p_k$, $q_k$는 그 수렴분수의 분자와 분모이고 $x = [a_0; a_1, \dots, a_m]$이다. $0 \le k \le m$에서 $k$번째 수렴분수를 $c_k = \dfrac{p_k}{q_k}$로 쓴다.

1. (값과 수렴분수의 위치) $c_m = x$이다. $0 \le k \le m - 1$이면 $y = [a_{k+1}; a_{k+2}, \dots, a_m]$은 양수이고 $y q_k + q_{k-1} > 0$이며
   $$
   x - c_k = \frac{(-1)^k}{q_k (y q_k + q_{k-1})}
   $$
   이다. 따라서 $0 \le k \le m - 1$일 때 $k$가 짝수이면 $c_k < x$이고, $k$가 홀수이면 $x < c_k$이다.
2. (짝수 번째와 홀수 번째)
   - (i) $2 \le k \le m$일 때 $k$가 짝수이면 $c_{k-2} < c_k$이고, $k$가 홀수이면 $c_k < c_{k-2}$이다.
   - (ii) $0 \le i < j \le m$이라 하자. $i$와 $j$가 둘 다 짝수이면 $c_i < c_j$이고, 둘 다 홀수이면 $c_j < c_i$이다.
   - (iii) $0 \le i \le m$, $0 \le j \le m$이고 $i$가 짝수, $j$가 홀수이면 $c_i \le x \le c_j$이고 $c_i < c_j$이다.
3. (수렴분수와 값의 거리) $0 \le k \le m - 1$이면
   $$
   |x - c_k| \le \frac{1}{q_k q_{k+1}}
   $$
   이고, 등호가 성립하는 것은 정확히 $k = m - 1$일 때이다. $a_0, \dots, a_m$이 유한 단순 연분수이면 $0 \le k \le m - 1$에서 $\dfrac{1}{q_k q_{k+1}} \le \dfrac{1}{q_k^2}$이므로 $|x - c_k| \le \dfrac{1}{q_k^2}$이고, $0 \le k \le m - 2$이면 $|x - c_k| < \dfrac{1}{q_k^2}$이다.
4. (마지막 항을 키우기) $1 \le k \le m$이고 $s$, $s'$이 $s < s'$인 양의 실수라 하자. $E = s q_{k-1} + q_{k-2}$, $E' = s' q_{k-1} + q_{k-2}$로 두면 $E > 0$, $E' > 0$이고
   $$
   \begin{aligned}
   &[a_0; \dots, a_{k-1}, s'] \\
   &\quad - [a_0; \dots, a_{k-1}, s] \\
   &= \frac{(-1)^k (s' - s)}{E E'}
   \end{aligned}
   $$
   이다. 따라서 $k$가 짝수이면 $[a_0; \dots, a_{k-1}, s] < [a_0; \dots, a_{k-1}, s']$이고, $k$가 홀수이면 $[a_0; \dots, a_{k-1}, s'] < [a_0; \dots, a_{k-1}, s]$이다.
5. (무한 열) [[continued-fraction-convergents|수렴분수와 점화식]]의 (6)의 무한 열 $a_0, a_1, \dots$($k \ge 1$에서 $a_k > 0$)과 그 $p_k$, $q_k$에 대하여 $k \ge 0$에서 $c_k = \dfrac{p_k}{q_k}$로 두면, $0 \le i < j$이고 $i$, $j$가 둘 다 짝수이면 $c_i < c_j$, 둘 다 홀수이면 $c_j < c_i$이며, $i \ge 0$이 짝수이고 $j \ge 0$이 홀수이면 $c_i < c_j$이다.
:::

:::english
Arithmetic and order of real numbers are as in the entries on the arithmetic of real numbers, the order axioms and the order properties of real numbers, the absolute value $|x|$ is as in the entry on absolute value, and the power $(-1)^k$ ($k \ge 0$) is as in the entry on powers of real numbers. Finite continued fractions, their values and finite simple continued fractions are as in the entry on finite continued fractions, and $p_k$, $q_k$ and convergents are as in the entry on convergents.

Below, $m$ is an integer $\ge 0$, $a_0, a_1, \dots, a_m$ is a finite continued fraction, $p_k$, $q_k$ are the numerators and denominators of its convergents, and $x = [a_0; a_1, \dots, a_m]$. For $0 \le k \le m$ we write $c_k = p_k/q_k$ for the $k$th convergent.

1. (Position of the value and the convergents) $c_m = x$. If $0 \le k \le m - 1$, then $y = [a_{k+1}; a_{k+2}, \dots, a_m]$ is positive, $y q_k + q_{k-1} > 0$, and $x - c_k = (-1)^k/(q_k(y q_k + q_{k-1}))$. Hence for $0 \le k \le m - 1$, $c_k < x$ if $k$ is even and $x < c_k$ if $k$ is odd.
2. (Even and odd convergents)
   - (i) For $2 \le k \le m$, $c_{k-2} < c_k$ if $k$ is even and $c_k < c_{k-2}$ if $k$ is odd.
   - (ii) Let $0 \le i < j \le m$. If $i$ and $j$ are both even, then $c_i < c_j$; if both are odd, then $c_j < c_i$.
   - (iii) If $0 \le i \le m$, $0 \le j \le m$, $i$ is even and $j$ is odd, then $c_i \le x \le c_j$ and $c_i < c_j$.
3. (Distance between a convergent and the value) If $0 \le k \le m - 1$, then $|x - c_k| \le 1/(q_k q_{k+1})$, with equality exactly when $k = m - 1$. If $a_0, \dots, a_m$ is a finite simple continued fraction, then $1/(q_k q_{k+1}) \le 1/q_k^2$ for $0 \le k \le m - 1$, so $|x - c_k| \le 1/q_k^2$, and $|x - c_k| < 1/q_k^2$ if $0 \le k \le m - 2$.
4. (Increasing the last term) If $1 \le k \le m$ and $s < s'$ are positive real numbers, then, with $E = s q_{k-1} + q_{k-2}$ and $E' = s' q_{k-1} + q_{k-2}$, we have $E > 0$, $E' > 0$ and $[a_0; \dots, a_{k-1}, s'] - [a_0; \dots, a_{k-1}, s] = (-1)^k(s' - s)/(E E')$. Hence $[a_0; \dots, a_{k-1}, s] < [a_0; \dots, a_{k-1}, s']$ if $k$ is even and $[a_0; \dots, a_{k-1}, s'] < [a_0; \dots, a_{k-1}, s]$ if $k$ is odd.
5. (Infinite sequences) For an infinite sequence $a_0, a_1, \dots$ ($a_k > 0$ for $k \ge 1$) as in (6) of the entry on convergents, with its $p_k$, $q_k$, put $c_k = p_k/q_k$ for $k \ge 0$. If $0 \le i < j$ and $i$, $j$ are both even, then $c_i < c_j$; if both are odd, then $c_j < c_i$; and if $i \ge 0$ is even and $j \ge 0$ is odd, then $c_i < c_j$.
:::

## 직관

수렴분수 $c_0, c_1, c_2, \dots$는 값 $x$의 아래와 위를 번갈아 오갑니다. $c_0 = a_0$은 뒤의 항을 모두 버린 것이므로, 뒤에 항이 하나라도 있으면($m \ge 1$) $x$보다 작습니다($x$는 $a_0$에 양수 $\dfrac{1}{[a_1; \dots, a_m]}$을 더한 것이니까요). $c_1 = a_0 + \dfrac{1}{a_1}$은 분모 $[a_1; \dots, a_m]$에서 뒤의 항을 버린 것이라, 그 뒤에 항이 더 있으면($m \ge 2$) 분모가 작아져서 $x$보다 큽니다. 버리는 자리가 한 층 깊어질 때마다 "더하는 자리"와 "역수의 분모 자리"가 번갈아 오므로 부호가 바뀝니다. (1)의 식은 이것을 한 줄로 적은 것이고, 부호를 정하는 것은 [[convergent-determinant-identity|행렬식 항등식]]의 $(-1)^k$입니다.

같은 까닭으로 마지막 항을 키울 때 값이 커지는지 작아지는지는 그 항이 몇 층 아래에 있는지, 곧 번호 $k$의 홀짝에 달려 있습니다(4). 번호가 홀수인 항은 홀수 번 역수를 거쳐 값에 닿으므로 키우면 값이 작아집니다.

(3)은 마지막이 아닌 $k$($k \le m - 1$)에서 이웃한 두 수렴분수의 차 $\dfrac{1}{q_k q_{k+1}}$이 그대로 거리의 위 끝이 된다는 것입니다. $x$는 $c_k$와 $c_{k+1}$ 사이(또는 $c_{k+1}$ 자체)에 있으므로 $c_k$에서 $x$까지의 거리는 $c_k$에서 $c_{k+1}$까지의 거리를 넘지 못합니다. 등호는 $x = c_{k+1}$, 곧 $k + 1 = m$일 때뿐입니다.

## 증명

:::idea
[[convergent-determinant-identity|행렬식 항등식]]의 (3)의 (iii)에 마지막 꼬리 $y = [a_{k+1}; \dots, a_m]$을 넣으면 $x - c_k$의 식이 나오고 부호가 $(-1)^k$로 정해진다. 짝수 번째끼리, 홀수 번째끼리의 순서는 한 칸 건넌 차 (3)의 (ii)의 부호로, 짝수 번째와 홀수 번째의 순서는 둘 사이에 $x$를 두어 얻는다. (3)은 $y \ge a_{k+1}$에서, (4)는 [[continued-fraction-convergents|수렴분수와 점화식]]의 (4)의 (i)의 식 두 개를 빼서 얻는다.
:::

:::hint
(2)의 (iii)에서 $i$나 $j$가 $m$이면 (1)의 부등식을 쓸 수 없다. 그때는 $c_m = x$를 쓴다.
:::

:::proof
정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이고, 정수가 짝수이거나 홀수이며 둘 다는 아니라는 것과 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. 실수의 순서의 성질의 번호는 "순서 (6)의 (ii)"처럼, 유한 연분수의 번호는 "연분수 (3)의 (i)"처럼, 수렴분수와 점화식의 번호는 "점화식 (4)의 (i)"처럼, 행렬식 항등식 항목의 번호는 "행렬식 (3)의 (iii)"처럼, 절댓값과 거듭제곱의 번호는 "절댓값 (1)", "거듭제곱 (5)"처럼 짚고, 앞에 아무것도 없는 번호는 이 항목의 번호이다. 점화식 (2)에 의해 $0 \le k \le m$에서 $q_k > 0$이다. 거듭제곱 (5)에 의해 $(-1)^k$는 $k$가 짝수이면 $1$, 홀수이면 $-1$이다.

**(1)** 점화식 (3)에 의해 $c_m = [a_0; \dots, a_m] = x$이다. $0 \le k \le m - 1$이라 하자. $1 \le k + 1 \le m$이므로 연분수 (2)에 의해 $a_{k+1}, \dots, a_m$은 유한 연분수이고 $y = [a_{k+1}; \dots, a_m] > 0$이며, 연분수 (3)의 (i)에 의해 $x = [a_0; \dots, a_k, y]$이다. 점화식 (4)의 (i)을 $k$와 $t = y$에 쓰면 $y q_k + q_{k-1} > 0$이고, 행렬식 (3)의 (iii)을 $t = y$에 쓰면
$$
x - c_k = \frac{(-1)^k}{D}
$$
이다. 여기서 $D = q_k (y q_k + q_{k-1})$이다. 순서 (4)의 (i)에 의해 $D > 0$이고, 순서 (6)의 (i)에 의해 $D^{-1} > 0$이다. $k$가 짝수이면 $x - c_k = D^{-1} > 0$이므로 순서 (3)의 (i)에 의해 $c_k < x$이다. $k$가 홀수이면 $x - c_k = -D^{-1} < 0$(순서 (3)의 (ii))이므로 $c_k - x = D^{-1} > 0$이고 $x < c_k$이다.

**(2)** (i) $2 \le k \le m$이면 행렬식 (3)의 (ii)에 의해 $c_k - c_{k-2} = (-1)^k a_k (q_k q_{k-2})^{-1}$이다. $k \ge 1$이므로 $a_k > 0$이고, $q_k q_{k-2} > 0$이므로 순서 (4)의 (i), (6)의 (i)에 의해 $a_k (q_k q_{k-2})^{-1} > 0$이다. (1)의 끝과 같은 논법으로 $k$가 짝수이면 $c_{k-2} < c_k$, 홀수이면 $c_k < c_{k-2}$이다.

(ii) $i$와 $j$가 둘 다 짝수이면 $i = 2i'$, $j = 2j'$인 정수 $i'$, $j'$이 있고, $i < j$이므로 $j - i = 2(j' - i')$에서 $l = j' - i'$은 자연수이다. "$i + 2l \le m$이면 $c_i < c_{i + 2l}$"을 자연수 $l$에 대한 귀납으로 보인다. $l = 1$이면 $k = i + 2$는 짝수이고 $2 \le k \le m$이므로 (i)에 의해 $c_i < c_{i+2}$이다. $l$에서 성립하고 $i + 2(l + 1) \le m$이면 $i + 2l \le m$이므로 $c_i < c_{i + 2l}$이고, $k = i + 2l + 2$는 짝수이고 $2 \le k \le m$이므로 (i)에 의해 $c_{i + 2l} < c_{i + 2l + 2}$이다. 추이성(순서 (1)의 (v))으로 $c_i < c_{i + 2(l+1)}$이다. 둘 다 홀수일 때도 같은 귀납으로 $c_j < c_i$이다.

(iii) $i$는 짝수, $j$는 홀수이므로 $i \ne j$이다. $i \le m - 1$이면 (1)에 의해 $c_i < x$이고, $i = m$이면 $c_i = x$이다. 어느 쪽이든 $c_i \le x$이다. 마찬가지로 $j \le m - 1$이면 $x < c_j$, $j = m$이면 $x = c_j$이므로 $x \le c_j$이다. $i$와 $j$가 둘 다 $m$일 수는 없으므로 두 부등식 가운데 적어도 하나는 $<$이고, 순서 (1)의 (v)에 의해 $c_i < c_j$이다.

**(3)** $0 \le k \le m - 1$이라 하고 (1)의 $y$, $D$를 쓴다. (1)에 의해 $x - c_k$는 $D^{-1}$이거나 $-D^{-1}$이므로 절댓값 (3), (1)에 의해 $|x - c_k| = D^{-1}$이다. 점화식의 정의에 의해 $q_{k+1} = a_{k+1} q_k + q_{k-1}$이다.

$k = m - 1$이면 $y = [a_m;] = a_m$(연분수 (1))이므로 $y q_k + q_{k-1} = q_{k+1}$이고 $D = q_k q_{k+1}$이다. 따라서 $|x - c_k| = \dfrac{1}{q_k q_{k+1}}$이다.

$k \le m - 2$이면 유한 연분수 $a_{k+1}, \dots, a_m$은 항이 $m - k \ge 2$개이므로 연분수 (5)의 (i)에 의해 $a_{k+1} < y$이다. $q_k > 0$이므로 순서 (4)의 (i)과 (2)의 (ii)에 의해 $q_{k+1} = a_{k+1} q_k + q_{k-1} < y q_k + q_{k-1}$이고, 다시 순서 (4)의 (i)에 의해 $q_k q_{k+1} < D$이다. 점화식 (2)에 의해 $q_k q_{k+1} > 0$이므로 순서 (6)의 (ii)에 의해 $D^{-1} < (q_k q_{k+1})^{-1}$이다. 따라서 이때는 $|x - c_k| < \dfrac{1}{q_k q_{k+1}}$이고 등호가 성립하지 않는다.

$a_0, \dots, a_m$이 유한 단순 연분수이면 행렬식 (5)의 (ii)의 마지막 문장을 $k + 1$($1 \le k + 1 \le m$)에 쓰면 $q_k \le q_{k+1}$이다. $q_k > 0$이므로 순서 (4)의 (iii)에 의해 $q_k^2 = q_k q_k \le q_k q_{k+1}$이고, $q_k^2 > 0$이므로 $q_k^2 = q_k q_{k+1}$이면 두 역수가 같고, $q_k^2 < q_k q_{k+1}$이면 순서 (6)의 (ii)에 의해 $(q_k q_{k+1})^{-1} < (q_k^2)^{-1}$이다. 어느 쪽이든 $(q_k q_{k+1})^{-1} \le (q_k^2)^{-1}$이다. 앞 문단과 순서 (1)의 (v)를 합치면 나머지 두 부등식이 나온다.

**(4)** $1 \le k \le m$이므로 $0 \le k - 1 \le m$이다. 점화식 (1)에 의해 유한 연분수 $a_0, \dots, a_{k-1}$의 $p$, $q$는 $p_j$, $q_j$($-1 \le j \le k - 1$)와 같으므로, 점화식 (4)의 (i)을 $k - 1$과 $t = s$, $t = s'$에 쓰면 $E = s q_{k-1} + q_{k-2} > 0$, $E' = s' q_{k-1} + q_{k-2} > 0$이고
$$
\begin{aligned}
&[a_0; \dots, a_{k-1}, s'] \\
&\quad - [a_0; \dots, a_{k-1}, s] \\
&= \frac{s' p_{k-1} + p_{k-2}}{E'} - \frac{s p_{k-1} + p_{k-2}}{E}
\end{aligned}
$$
이다. 통분하면 분자는 (K1)–(K3)에 의해
$$
\begin{aligned}
&(s' p_{k-1} + p_{k-2})(s q_{k-1} + q_{k-2}) \\
&\quad - (s p_{k-1} + p_{k-2})(s' q_{k-1} + q_{k-2}) \\
&= (s' - s)(p_{k-1} q_{k-2} - p_{k-2} q_{k-1})
\end{aligned}
$$
이고(전개하면 $s s' p_{k-1} q_{k-1}$과 $p_{k-2} q_{k-2}$가 지워진다), 행렬식 (1)을 $k - 1$에 쓰면 $p_{k-1} q_{k-2} - p_{k-2} q_{k-1} = (-1)^k$이다. 이것으로 식이 나온다. $s' - s > 0$(순서 (3)의 (i))이고 $E E' > 0$이므로 (1)의 끝과 같은 논법으로 나머지가 나온다.

**(5)** $0 \le i < j$라 하고 $m = j$로 둔다. 점화식 (6)에 의해 $-1 \le k \le m$인 $p_k$, $q_k$는 유한 연분수 $a_0, \dots, a_m$의 것과 같으므로, (2)의 (ii)를 이 유한 연분수에 쓰면 첫 두 문장이 나온다. $i$가 짝수, $j$가 홀수이면 $m$을 $i$와 $j$ 가운데 큰 쪽으로 두면 $0 \le i \le m$, $0 \le j \le m$이므로, 같은 까닭으로 (2)의 (iii)을 쓰면 $c_i < c_j$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$[1; 2, 2, 3]$의 수렴분수가 오가는 모습]
$a_0, a_1, a_2, a_3 = 1, 2, 2, 3$이면 $p_{-1}, p_0, \dots, p_3 = 1, 1, 3, 7, 24$이고 $q_{-1}, q_0, \dots, q_3 = 0, 1, 2, 5, 17$입니다. 수렴분수는
$$
\begin{gathered}
c_0 = 1, \quad c_1 = \tfrac{3}{2}, \\
c_2 = \tfrac{7}{5}, \quad c_3 = \tfrac{24}{17}
\end{gathered}
$$
이고 $x = \tfrac{24}{17} = 1.4117\cdots$입니다. 크기 순서로 늘어놓으면
$$
1 < \tfrac{7}{5} < \tfrac{24}{17} < \tfrac{3}{2}
$$
이어서 짝수 번째 $c_0 < c_2$가 아래에서, 홀수 번째 $c_1$이 위에서 $x$를 둘러쌉니다. (1)의 식을 $k = 1$에 쓰면 $y = [2; 3] = \tfrac{7}{3}$이고
$$
x - c_1 = \frac{-1}{2 \cdot (\tfrac{7}{3} \cdot 2 + 1)} = -\frac{3}{34}
$$
이며, 실제로 $\tfrac{24}{17} - \tfrac{3}{2} = \tfrac{48 - 51}{34} = -\tfrac{3}{34}$입니다. (3)의 위 끝은 $\dfrac{1}{q_1 q_2} = \dfrac{1}{10}$이고 $\tfrac{3}{34} < \tfrac{1}{10}$입니다. $k = 2 = m - 1$에서는 $|x - c_2| = \tfrac{24}{17} - \tfrac{7}{5} = \tfrac{1}{85} = \dfrac{1}{q_2 q_3}$으로 등호가 성립합니다.
:::

:::counterexample[항이 정수가 아닌 $[0; 2, \tfrac{1}{10}]$에서의 어림 $1/q_1^2$]
(3)의 둘째 문장은 단순 연분수에서의 것입니다. $a_0, a_1, a_2 = 0, 2, \tfrac{1}{10}$이면 $p_{-1}, p_0, p_1, p_2 = 1, 0, 1, \tfrac{1}{10}$이고 $q_{-1}, q_0, q_1, q_2 = 0, 1, 2, \tfrac{6}{5}$이므로 $c_0 = 0$, $c_1 = \tfrac{1}{2}$, $c_2 = \tfrac{1}{12} = x$입니다(뒤에서부터 계산해도 $[2; \tfrac{1}{10}] = 12$, $x = \tfrac{1}{12}$). (1), (2)대로 $0 < \tfrac{1}{12} < \tfrac{1}{2}$이고, (3)의 첫 어림은 $k = 1 = m - 1$에서 등호
$$
|x - c_1| = \frac{5}{12} = \frac{1}{q_1 q_2}
$$
로 성립합니다. 그러나 $q_2 = \tfrac{6}{5} < 2 = q_1$이어서 $\dfrac{1}{q_1 q_2} \le \dfrac{1}{q_1^2}$이 성립하지 않고, 실제로 $|x - c_1| = \tfrac{5}{12}$은 $\dfrac{1}{q_1^2} = \tfrac{1}{4}$보다 큽니다.
:::

## 확인 질문

:::check[$[2; 1, 1, 5]$에서 $c_0$, $c_1$, $c_2$, $c_3$을 크기 순서로 늘어놓으면?]
$p_{-1}, \dots, p_3 = 1, 2, 3, 5, 28$, $q_{-1}, \dots, q_3 = 0, 1, 1, 2, 11$이므로 $c_0 = 2$, $c_1 = 3$, $c_2 = \tfrac{5}{2}$, $c_3 = \tfrac{28}{11}$입니다. (2)에 의해 $c_0 < c_2 < c_3 < c_1$, 곧 $2 < \tfrac{5}{2} < \tfrac{28}{11} < 3$입니다($\tfrac{28}{11} = 2.545\cdots$). $c_3 = x$는 짝수 번째와 홀수 번째 사이에 있습니다.
:::

:::check[$[a_0; s]$와 $[a_0; a_1, s]$는 양수 $s$가 커질 때 각각 커지는가, 작아지는가?]
(4)에서 $s$는 각각 번호 $k = 1$, $k = 2$인 항입니다. $[a_0; s] = a_0 + \tfrac{1}{s}$은 $k = 1$이 홀수이므로 작아지고, $[a_0; a_1, s] = a_0 + \dfrac{1}{a_1 + 1/s}$은 $k = 2$가 짝수이므로 커집니다. 예를 들어 $[0; 1, 1] = \tfrac{1}{2}$, $[0; 1, 2] = \tfrac{2}{3}$입니다.
:::
