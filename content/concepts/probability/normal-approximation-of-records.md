---
title: 기록의 수의 정규 근사
title_en: Normal Approximation of the Number of Records
aliases: []
kind: theorem
field: probability
msc: ["60F05", "05A05"]
level: undergrad
summary: "1 부터 n 까지의 순열을 고르게 뽑을 때 기록의 수는 성공 확률이 1, 1/2, …, 1/n 인 서로 독립인 지시확률변수의 합이고, 여기서 ln n 을 빼고 √(ln n) 으로 나눈 것은 표준정규 누적함수로 분포수렴한다."
requires: [mathematical-induction, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, archimedean-property, limit-of-sum-and-product, finite-sum-of-reals, linearity-and-order-of-finite-sums, natural-logarithm, laws-of-logarithm, sequence-diverges-to-infinity, harmonic-sum-and-euler-constant, symmetric-group, discrete-probability-space, uniform-distribution, random-variable-and-its-distribution, independent-random-variables, binomial-distribution, expectation, expectations-of-standard-distributions, linearity-of-expectation, variance, variance-of-a-sum, variances-of-standard-distributions, standard-normal-cumulative-function, convergence-in-distribution, uniform-convergence-of-distribution-functions, perturbation-of-convergence-in-distribution, berry-esseen-theorem, inversion-code-of-permutation]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "3.1 Permutations 의 Records 소절, Definition 3.4 와 모의실험 p.83–84; 6.1 Expected Value of Discrete Random Variables, Example 6.11 (Records) p.234–235; 9.2 Central Limit Theorem for Discrete Independent Trials, Theorem 9.5 p.345 와 Exercise 15 p.356"
    checked: original
    note: "출처의 Definition 3.4 가 기록을 정하고, Example 6.11 은 기록의 수의 기댓값이 1 + 1/2 + ⋯ + 1/n 이며 'E(S_n) ∼ log n' 이라고 적는다. Theorem 9.5 는 고르게 유계인 서로 독립인 항의 합에서 분산이 ∞ 로 발산하면 표준화한 합의 구간 확률이 정규 넓이로 수렴한다는 정리이고, 증명 없이 진술한다. (3)은 그 가정이 성립하는 경우이고, (2)의 상수는 이 사이트의 베리–에센 정리에서 나온다. 9.2절 Exercise 15(p.356)는 고르게 유계이지만 합의 분산이 ∞ 로 가지 않고 합이 정규분포에 다가가지 않는 서로 독립인 열을 찾으라고 한다. 반례 '성공 확률이 제곱의 역수인 경우'가 이 물음의 보기에 해당한다. 출처는 3.1절에서 기록이 k 개일 확률과 기록의 수의 평균을 모의실험으로 어림할 수 있다고 하고, n = 10, 20, 30 에서 얻은 평균 2.968, 3.656, 3.960 을 log n 과 견준다(p.84). 예시 '네 수의 순열에서 기록의 수의 분포'는 n = 4 에서 그 분포를 정확히 센 것이다. Example 6.11 은 더 정확한 어림으로 log n + γ + 1/(2n) 을 적으며(γ 는 약 .5772), 예시 '기록의 수의 실제 차'가 말하는 H_n 과 ln n 의 차가 이 γ 에서 나온다."
  - ref: kahle-stump-inversions-descents
    loc: "6 Limit theorems, Example 6.7 p.20; 6.1절의 Proposition 6.14 와 Proposition 6.15 p.22"
    checked: original
    note: "Proposition 6.14 는 고르게 유계인 확률변수의 삼각배열에서 합의 분산이 ∞ 로 발산하면 중심극한정리가 성립한다는 것이고, Proposition 6.15 는 값에서 기댓값을 뺀 것이 번호와 상관없이 정해진 격자 δℤ 에 있고 중심극한정리가 성립하면 분산이 ∞ 로 발산한다는 것이다. 앞의 것이 이 항목의 (3)이 쓰는 까닭과 같고, 반례 '성공 확률이 제곱의 역수인 경우'도 정수값이고 분산이 유계인 합이 Φ 로 분포수렴하지 않는 경우이다. 이 반례에서는 기댓값이 n 마다 달라 하나의 δ 로 격자를 잡을 수 없으므로 Proposition 6.15 를 그대로 쓰는 것은 아니다. Example 6.7 의 (1)과 (2)는 하강의 수의 분산이 1/i 의 합처럼 커지면 중심극한정리가 성립하고 1/i² 의 합처럼 유계이면 성립하지 않는 군의 열을 든다. (3)과 이 반례가 이루는 짝과 같은 대비이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$을 자연수라 하자. 대칭군 $S_n$의 원소인 순열 $\sigma$와 그 기록은 [[inversion-code-of-permutation|순열의 역전표]]의 것이다. $\sigma$의 기록의 개수를 $R_n(\sigma)$로 쓴다. $S_n$ 위의 [[uniform-distribution|균등 확률공간]]의 확률, 기댓값, 분산을 $P_n$, $\mathbb{E}_n$, $\operatorname{Var}_n$으로 쓰고, $R_n$을 그 위의 확률변수로 본다. 자연로그 $\ln$은 [[natural-logarithm|자연로그]]의 것이고, $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이며, $\Phi$로 분포수렴한다는 것은 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 것이다. $H_n = \sum_{k=1}^{n}\frac1k$로 둔다.

1. (평균과 분산) $\mathbb{E}_n(R_n) = H_n$이고
   $$
   \operatorname{Var}_n(R_n) = \sum_{k=1}^{n}\Bigl(\frac1k - \frac{1}{k^2}\Bigr)
   $$
   이다. 이 분산을 $s_n^2$($s_n \ge 0$)으로 쓰면
   $$
   \ln n - 2 < s_n^2 < \ln n + 1
   $$
   이다. $s_1 = 0$이고, $n \ge 2$이면 $s_n > 0$이다.
2. (어림) $n \ge 2$이면 모든 실수 $x$에서
   $$
   \begin{aligned}
   &\Bigl|P_n\Bigl(\frac{R_n - H_n}{s_n} \le x\Bigr) - \Phi(x)\Bigr| \\
   &\quad \le \frac{8}{s_n}
   \end{aligned}
   $$
   이다.
3. (분포수렴) $n \ge 2$에서 정해진 확률변수 $(R_n - H_n)/s_n$은 $\Phi$로 분포수렴한다.
4. (로그로 쓴 꼴) $n \ge 2$에서 정해진 확률변수 $(R_n - \ln n)/\sqrt{\ln n}$은 $\Phi$로 분포수렴한다.
:::

:::english
Let $n$ be a natural number. Permutations $\sigma$, the elements of the symmetric group $S_n$, and their records are as in the entry on the inversion code of a permutation. We write $R_n(\sigma)$ for the number of records of $\sigma$. We write $P_n$, $\mathbb{E}_n$, $\operatorname{Var}_n$ for the probability, expectation and variance on the uniform probability space on $S_n$, and regard $R_n$ as a random variable on it. The natural logarithm $\ln$ is as in the entry on it, $\Phi$ is the standard normal cumulative distribution function, and convergence in distribution to $\Phi$ is as in the entry on convergence in distribution to a continuous distribution function. Put $H_n = \sum_{k=1}^{n}\frac1k$.

1. (Mean and variance) $\mathbb{E}_n(R_n) = H_n$ and
   $$
   \operatorname{Var}_n(R_n) = \sum_{k=1}^{n}\Bigl(\frac1k - \frac{1}{k^2}\Bigr).
   $$
   Writing this variance as $s_n^2$ with $s_n \ge 0$, we have
   $$
   \ln n - 2 < s_n^2 < \ln n + 1.
   $$
   Here $s_1 = 0$, and $s_n > 0$ if $n \ge 2$.
2. (Bound) If $n \ge 2$, then for every real $x$,
   $$
   \begin{aligned}
   &\Bigl|P_n\Bigl(\frac{R_n - H_n}{s_n} \le x\Bigr) - \Phi(x)\Bigr| \\
   &\quad \le \frac{8}{s_n}.
   \end{aligned}
   $$
3. (Convergence in distribution) The random variables $(R_n - H_n)/s_n$, defined for $n \ge 2$, converge in distribution to $\Phi$.
4. (In terms of the logarithm) The random variables $(R_n - \ln n)/\sqrt{\ln n}$, defined for $n \ge 2$, converge in distribution to $\Phi$.
:::

## 직관

해마다 강수량을 재면서 지금까지의 최고 기록이 깨질 때마다 표시를 합니다. 해마다의 값이 모두 다르고 어떤 순서로 나올 확률도 같다면, $k$번째 해가 기록일 확률은 $k$개의 값 가운데 마지막 것이 가장 클 확률 $\frac1k$입니다. 역전표는 이 사건들이 해마다 서로 독립이라는 것까지 알려 줍니다. $k$번째 해가 기록이라는 것은 역전표의 $k$번째 수가 $0$이라는 것과 같기 때문입니다.

그래서 기록의 수는 서로 독립인 지시확률변수의 합이지만, 성공 확률이 $1, \frac12, \frac13, \dots$로 줄어듭니다. 평균은 조화수이고 $\ln n$과 비슷하게 아주 천천히 커집니다. 분산도 $\ln n$과 비슷하게 커집니다. 중요한 것은 분산이 끝없이 커진다는 점입니다. 항 하나하나는 평균에서 $1$보다 멀리 가지 않으므로, 합의 표준편차가 커지기만 하면 베리–에센 정리가 정규 근사를 줍니다.

다만 느립니다. (2)의 어림은 $1/\sqrt{n}$이 아니라 $1/\sqrt{\ln n}$ 크기입니다. $n$이 제곱이 되어야 $\ln n$이 두 배가 됩니다.

## 증명

:::idea
기록의 수를 서로 독립인 지시확률변수의 합으로 적고 베리–에센 정리의 (3)을 $A = 1$로 쓴다. 분산과 $\ln n$의 차가 유계이므로, $s_n$과 $H_n$을 $\sqrt{\ln n}$과 $\ln n$으로 바꾸는 것은 작은 교란이다.
:::

:::hint
$\frac{1}{(k + 1)^2} \le \frac{1}{k} - \frac{1}{k + 1}$을 써서 $\sum_{k=1}^{n}\frac{1}{k^2} \le 2 - \frac1n$을 귀납으로 보여라.
:::

:::hint
$\dfrac{R_n - \ln n}{\sqrt{\ln n}}$을 $\dfrac{R_n - H_n}{s_n}$의 일차식으로 적으면 계수는 무엇이고 어디로 가는가?
:::

:::proof
$1 \le k \le n$마다 $E_k$를 순열의 역전표의 (4)의 (ii)의 사건, 곧 $k$가 기록인 사건이라 하자. 그 (4)에 의해 $R_n = \chi_{E_1} + \cdots + \chi_{E_n}$이고, $\chi_{E_1}, \dots, \chi_{E_n}$은 [[independent-random-variables|서로 독립]]이며 $P_n(E_k) = \frac1k$이다.

**1의 증명.** $\chi_{E_k}$는 [[random-variable-and-its-distribution|지시확률변수]]이므로 성공 확률이 $\frac1k$인 [[binomial-distribution|베르누이 분포]]를 따른다. [[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (1)의 (i)과 [[variances-of-standard-distributions|여러 분포의 분산]]의 (1)의 (i)에 의해 그 기댓값은 $\frac1k$, 분산은 $\frac1k\bigl(1 - \frac1k\bigr) = \frac1k - \frac{1}{k^2}$이다. [[linearity-of-expectation|기댓값의 선형성]]의 (5)의 (ii)와 [[variance-of-a-sum|합의 분산]]의 (3)으로 더하면 첫 두 식이다.

$D_n = \sum_{k=1}^{n}\frac{1}{k^2}$이라 하자. $D_n \le 2 - \frac1n$임을 [[mathematical-induction|귀납법]]으로 보인다. $n = 1$이면 양쪽이 $1$이다. $n$에서 성립하면 $\frac{1}{(n + 1)^2} \le \frac{1}{n(n + 1)} = \frac1n - \frac{1}{n + 1}$이므로
$$
\begin{aligned}
D_{n+1} &\le 2 - \frac1n + \frac1n - \frac{1}{n + 1} \\
&= 2 - \frac{1}{n + 1}
\end{aligned}
$$
이다. 따라서 $1 \le D_n < 2$이다. [[harmonic-sum-and-euler-constant|조화수와 오일러–마스케로니 상수]]의 (1)과 (2)에 의해
$$
\begin{aligned}
\ln n < H_n &< \ln n + \gamma_E + \frac1n \\
&< \ln n + 2
\end{aligned}
$$
이다. $s_n^2 = H_n - D_n$이므로 $\ln n - 2 < s_n^2 < \ln n + 1$이다. $s_n^2$의 항 $\frac1k - \frac{1}{k^2}$은 모두 $0$ 이상이고 $k = 1$인 항은 $0$, $k = 2$인 항은 $\frac14$이므로 $s_1 = 0$이고 $n \ge 2$이면 $s_n^2 \ge \frac14$이다.

**2의 증명.** $\chi_{E_k}$의 값은 $0$이나 $1$이고 $0 \le \frac1k \le 1$이므로 $\bigl|\chi_{E_k} - \frac1k\bigr| \le 1$이다. $s_n > 0$이므로 [[berry-esseen-theorem|베리–에센 정리]]의 (3)을 $A = 1$로 쓰면 된다.

**3의 증명.** $\varepsilon > 0$이라 하자. [[laws-of-logarithm|로그의 성질]]의 (5)에 의해 양의 실수 $K$가 있어 $K < n$인 모든 자연수 $n$에서 $\ln n > 2 + (8/\varepsilon)^2$이고, 이때 (1)에 의해 $s_n > 8/\varepsilon$이어서 (2)의 오른쪽은 $\varepsilon$보다 작다. $K$보다 큰 자연수가 있으므로([[archimedean-property|아르키메데스 성질]]) 모든 $x$에서 확률이 $\Phi(x)$로 수렴한다.

**4의 증명.** $n \ge 2$이면 $\ln n > 0$이다. $W_n = (R_n - H_n)/s_n$이라 하고
$$
a_n = \frac{s_n}{\sqrt{\ln n}}, \qquad b_n = \frac{H_n - \ln n}{\sqrt{\ln n}}
$$
으로 두면 $(R_n - \ln n)/\sqrt{\ln n} = a_nW_n + b_n$이다. (1)에 의해 $|a_n^2 - 1| = |s_n^2 - \ln n|/\ln n < 2/\ln n$이고, $a_n > 0$이므로 $|a_n - 1| = |a_n^2 - 1|/(a_n + 1) \le |a_n^2 - 1|$이다. 또 (1)의 증명에서 $0 < H_n - \ln n < 2$이므로 $0 < b_n < 2/\sqrt{\ln n}$이다. 로그의 성질의 (5)에 의해 $\ln n$은 [[sequence-diverges-to-infinity|∞로 발산]]하므로 $a_n$은 $1$로, $b_n$은 $0$으로 수렴한다. (3)과 [[perturbation-of-convergence-in-distribution|작은 교란과 분포수렴]]의 (3)에 의해 $a_nW_n + b_n$은 $\Phi$로 분포수렴한다.
:::

## 예시와 반례

:::example[기록의 수의 실제 차]
$(R_n - H_n)/s_n$과 $(R_n - \ln n)/\sqrt{\ln n}$의 누적분포함수와 $\Phi$의 차의 상한을 직접 계산하면 약 다음과 같습니다. 끝의 두 열이 차례로 (3)과 (4)의 확률변수에 대한 상한입니다.

| $n$ | $s_n^2$ | (3) | (4) |
| --- | --- | --- | --- |
| $10$ | $1.38$ | $0.182$ | $0.321$ |
| $100$ | $3.55$ | $0.131$ | $0.201$ |
| $1000$ | $5.84$ | $0.106$ | $0.154$ |
| $10000$ | $8.14$ | $0.089$ | $0.131$ |

$n$이 $1000$배가 되어도 차는 절반 안팎으로 줄 뿐입니다. 이 표에서는 $H_n$과 $s_n$을 쓴 쪽이 $\ln n$을 쓴 쪽보다 $\Phi$에 가깝습니다. $\ln n$은 $H_n$보다 $0.6$쯤 작고, 이 차를 $\sqrt{\ln n}$으로 나눈 것이 아직 작지 않기 때문입니다.
:::

:::example[네 수의 순열에서 기록의 수의 분포]
$n = 4$이면 순열 $24$개 가운데 기록이 $1$개인 것이 $6$개, $2$개인 것이 $11$개, $3$개인 것이 $6$개, $4$개인 것이 $1$개입니다. 평균은 $\frac{6 + 22 + 18 + 4}{24} = \frac{25}{12}$이고 $H_4 = 1 + \frac12 + \frac13 + \frac14$과 같습니다. 분산은 $\frac{25}{12} - \frac{205}{144} = \frac{95}{144}$입니다.
:::

:::counterexample[성공 확률이 제곱의 역수인 경우]
$n \ge 2$마다 이산 확률공간 위에 확률이 $\frac{1}{2^2}, \dots, \frac{1}{n^2}$이고 지시확률변수가 서로 독립인 사건 $F_2, \dots, F_n$이 있고, 일어난 사건의 개수를 $T_n$이라 합시다. 항은 여전히 평균에서 $1$보다 멀리 가지 않지만 분산은 $\sum_{k=2}^{n}\bigl(\frac{1}{k^2} - \frac{1}{k^4}\bigr) < 1$입니다. $1 - \frac{1}{k^2} = \frac{(k - 1)(k + 1)}{k^2}$이므로, 한 사건도 일어나지 않을 확률은
$$
\begin{aligned}
&\frac{1\cdot 3}{2^2}\cdot\frac{2\cdot 4}{3^2}\cdots\frac{(n - 1)(n + 1)}{n^2} \\
&\quad = \frac{n + 1}{2n} > \frac12
\end{aligned}
$$
입니다. $T_n$을 표준화한 것이 $\Phi$로 분포수렴한다면 [[uniform-convergence-of-distribution-functions|분포수렴과 고른 수렴]]의 (1)에 의해 값 하나의 확률은 $n$이 클 때 얼마든지 작아야 하므로 이것은 일어날 수 없습니다. 베리–에센 정리의 어림은 여기서도 참이지만, 분산이 $1$보다 작아 $8$보다 큰 수를 줄 뿐입니다.
:::

## 확인 질문

:::check[(2)의 어림이 1 보다 작아지려면 n 은 얼마나 커야 하는가?]
$s_n > 8$, 곧 $s_n^2 > 64$여야 합니다. (1)의 $s_n^2 < \ln n + 1$에 의해 적어도 $\ln n > 63$이어야 하고, 이런 $n$은 스물여덟 자리 이상인 수입니다. 그래도 (3)은 참입니다. 극한에 관한 진술은 $n$이 얼마나 커야 하는지를 말하지 않습니다.
:::

:::check[1 이 언제나 기록이라는 것은 정규 근사에 영향을 주는가?]
주지 않습니다. $\chi_{E_1}$은 상수 $1$이어서 평균에 $1$을 보태고 분산에는 $0$을 보탭니다. $R_n - H_n$에서 이 항은 지워집니다.
:::
