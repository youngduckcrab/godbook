---
title: n²α 의 등분포
title_en: Equidistribution of n²α
aliases: [제곱수의 배수의 등분포, 이차다항식의 등분포, equidistribution of n squared alpha, equidistribution of quadratic sequences]
kind: theorem
field: number-theory
msc: ["11K06", "11L07"]
level: undergrad
summary: α 가 무리수이면 α, 4α, 9α, … 는 법 1로 등분포이고, 더 일반적으로 n²α + nβ + γ 가 그렇다. 절댓값이 1 인 복소수의 합의 절댓값의 제곱을 간격 j 만큼 떨어진 항끼리의 곱의 합으로 펼쳐, 이차식의 지수합을 등비합으로 바꾼다. n²α 가 등분포인 것은 정확히 α 가 무리수일 때이다.
requires: [mathematical-induction, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, rational-and-irrational-numbers, sqrt2-is-irrational, floor-function, sequence, limit-of-sequence, finite-sum-of-reals, linearity-and-order-of-finite-sums, rearranging-a-finite-sum, continuity-agrees-with-analysis, extreme-value-theorem, complex-field, complex-conjugate, modulus-of-complex-number, complex-triangle-inequality, complex-finite-sum, convergence-of-complex-sequences, complex-exponential-function, addition-law-of-complex-exponential, continuity-of-complex-exponential, continuity-of-complex-operations, definition-of-pi, periodicity-of-trigonometric-functions, equidistributed-sequence, weyl-criterion, equidistribution-of-irrational-rotations]
proof: full
sources:
  - ref: planetmath-dynamical-systems
    loc: "Weyl's criterion, 11K06-WeylsCriterion.tex:37–57"
    checked: original
    note: "출처에서 쓰는 것은 바일 판정법의 진술(37–42행)과 등비합의 어림(52–56행)이다. (1)–(3)의 증명은 이 사이트가 썼다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
법 $1$로 등분포는 [[equidistributed-sequence|법 1로 등분포인 수열]], 유리수와 무리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이다. 켤레 $\overline{z}$는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]], 복소수의 유한 합과 빈 합은 [[complex-finite-sum]]의 것이다.

1. (합의 절댓값의 제곱) $N$이 자연수이고 $z_1, \dots, z_N$이 절댓값이 모두 $1$인 복소수라 하자. $1 \le j \le N - 1$인 정수 $j$마다
   $$
   D_j = \sum_{m=1}^{N-j} z_{m+j}\, \overline{z_m}
   $$
   으로 두면
   $$
   \begin{aligned}
   \Bigl| \sum_{n=1}^{N} z_n \Bigr|^2 &= N + 2 \operatorname{Re} \sum_{j=1}^{N-1} D_j \\
   &\le N + 2 \sum_{j=1}^{N-1} |D_j|
   \end{aligned}
   $$
   이다. $N = 1$이면 $j$에 대한 합은 빈 합이다.
2. (이차식의 등분포) $\alpha$가 무리수이고 $\beta$, $\gamma$가 실수이면 $n$번째 항이 $n^2\alpha + n\beta + \gamma$인 수열은 법 $1$로 등분포이다. 특히 $n$번째 항이 $n^2\alpha$인 수열이 그렇다.
3. (정확히 무리수일 때) 실수 $\alpha$에 대하여, $n$번째 항이 $n^2\alpha$인 수열이 법 $1$로 등분포인 것은 정확히 $\alpha$가 무리수일 때이다.
:::

:::english
Equidistribution modulo $1$ and rational and irrational numbers are as in the corresponding entries. The conjugate $\overline{z}$, the modulus, and finite and empty sums of complex numbers are as in the entries on those notions.

1. (Square of the modulus of a sum) Let $N$ be a natural number and let $z_1, \dots, z_N$ be complex numbers all of modulus $1$. For each integer $j$ with $1 \le j \le N - 1$ put
   $$
   D_j = \sum_{m=1}^{N-j} z_{m+j}\, \overline{z_m}.
   $$
   Then
   $$
   \begin{aligned}
   \Bigl| \sum_{n=1}^{N} z_n \Bigr|^2 &= N + 2 \operatorname{Re} \sum_{j=1}^{N-1} D_j \\
   &\le N + 2 \sum_{j=1}^{N-1} |D_j|.
   \end{aligned}
   $$
   If $N = 1$, the sum over $j$ is empty.
2. (Equidistribution of quadratic expressions) If $\alpha$ is irrational and $\beta$, $\gamma$ are real, the sequence whose $n$th term is $n^2\alpha + n\beta + \gamma$ is equidistributed modulo $1$. In particular, so is the sequence whose $n$th term is $n^2\alpha$.
3. (Exactly the irrational case) For a real number $\alpha$, the sequence whose $n$th term is $n^2\alpha$ is equidistributed modulo $1$ exactly when $\alpha$ is irrational.
:::

## 직관

$n\alpha$는 원 위를 일정한 걸음으로 도는 것입니다. $n^2\alpha$는 걸음의 길이가 $(n+1)^2\alpha - n^2\alpha = (2n + 1)\alpha$로 매번 바뀝니다. 그래서 지수합이 등비합이 아니고, $n\alpha$의 증명을 그대로 쓸 수 없습니다.

(1)이 이 문제를 풉니다. 합의 절댓값의 제곱을 펼치면 두 항의 곱 $z_{m+j}\,\overline{z_m}$이 나오는데, 이것은 $j$만큼 떨어진 두 항의 "각도 차"입니다. $n^2$에서 $(m + j)^2 - m^2 = 2mj + j^2$이므로, 간격 $j$를 고정하면 각도 차는 $m$에 대한 일차식입니다. 이차식의 합이 간격마다 하나씩의 등비합으로 바뀌는 것입니다. 계차를 한 번 잡으면 이차식이 일차식이 되는 것과 같은 일입니다.

등비합의 어림은 $2j\alpha$가 정수에 가까울 때 나빠집니다. 그런 나쁜 $j$에서는 "항의 개수만큼"이라는 가장 단순한 어림을 씁니다. 나쁜 $j$가 적다는 것은 $2j\alpha$ 자신이 $j$에 대하여 등분포라는 앞 항목의 결과가 알려 줍니다. 등분포를 써서 등분포를 증명하는 셈이지만, 한 차수 낮은 식의 등분포를 쓰므로 순환이 아닙니다.

## 증명

:::idea
바일의 등분포 판정법의 지수합 $S_N$에 (1)을 쓴다. 간격이 $j$인 합은 공비가 $\exp(4\pi i jk\alpha)$인 등비합이다. 공비가 $1$에서 떨어져 있는 $j$에서는 등비합의 어림을, 나머지 $j$에서는 항의 개수를 쓴다. 나머지 $j$의 비율은 원하는 만큼 작게 만들 수 있다.
:::

:::hint
(1)은 $N$에 대한 귀납법으로 보인다. $|S + z|^2 = |S|^2 + |z|^2 + 2\operatorname{Re}(z\overline{S})$를 쓴다.
:::

:::hint
(2)에서 $\theta = k\alpha$로 두면 $z_{m+j}\,\overline{z_m} = c_j \exp(2\pi i m(2j\theta))$이고 $|c_j| = 1$이다.
:::

:::hint
$0 < \delta < \frac{1}{2}$를 고정하고, $2j\theta$에서 그 바닥을 뺀 수가 $\delta$ 이상 $1 - \delta$ 미만인 $j$와 그렇지 않은 $j$로 나눈다.
:::

:::proof
**(1)** 등식을 $N$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $N = 1$이면 양쪽이 $1$이다. $N$에서 성립한다고 하고 절댓값이 $1$인 $z_1, \dots, z_{N+1}$이 주어졌다고 하자. $S = \sum_{n=1}^{N} z_n$이라 하고, 처음 $N$개로 만든 $D_j$를 $D_j$로, $N + 1$개로 만든 것을 $D_j'$으로 쓴다. [[complex-triangle-inequality|복소수의 삼각부등식]]의 (1)에 의해
$$
\begin{aligned}
|S + z_{N+1}|^2 &= |S|^2 + 1 \\
&\qquad + 2 \operatorname{Re}(z_{N+1} \overline{S})
\end{aligned}
$$
이다. [[complex-finite-sum]]의 (4), (5)와 [[rearranging-a-finite-sum|유한 합의 재배열]]의 (4)(실수부와 허수부에 각각 쓴다)에 의해
$$
\begin{aligned}
z_{N+1} \overline{S} &= \sum_{m=1}^{N} z_{N+1}\, \overline{z_m} \\
&= \sum_{j=1}^{N} z_{N+1}\, \overline{z_{N+1-j}}
\end{aligned}
$$
이다. $1 \le j \le N - 1$이면 $D_j'$은 $D_j$에 $m = N + 1 - j$인 항 $z_{N+1}\,\overline{z_{N+1-j}}$을 더한 것이고, $D_N'$은 $z_{N+1}\,\overline{z_1}$ 한 항이다. 그래서
$$
\sum_{j=1}^{N} D_j' = \sum_{j=1}^{N-1} D_j + z_{N+1} \overline{S}
$$
이고, 귀납 가정과 합치면 $|S + z_{N+1}|^2 = (N + 1) + 2\operatorname{Re} \sum_{j=1}^{N} D_j'$이다.

부등식은 [[modulus-of-complex-number|복소수의 절댓값]]의 (6)과 [[complex-finite-sum]]의 (7)에서 나온다.

**(2)** [[equidistributed-sequence|법 1로 등분포인 수열]]의 (5)의 (ii)에 의해 $\gamma = 0$이라 해도 된다. $k$를 $0$이 아닌 정수라 하고 $\theta = k\alpha$, $\varphi = k\beta$로 두자. [[weyl-criterion|바일의 등분포 판정법]]의 (1)에 의해
$$
\begin{gathered}
S_N = \sum_{n=1}^{N} z_n, \\
z_n = \exp(2\pi i (n^2\theta + n\varphi))
\end{gathered}
$$
일 때 $S_N/N$이 $0$으로 간다는 것을 보이면 된다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (5)에 의해 $|z_n| = 1$이다.

*간격이 $j$인 합.* $1 \le j \le N - 1$이라 하자. 덧셈 법칙의 (1), (5)와 $(m + j)^2 - m^2 = 2mj + j^2$에 의해
$$
\begin{aligned}
z_{m+j}\, \overline{z_m} &= c_j \exp(2\pi i m (2j\theta)), \\
c_j &= \exp(2\pi i (j^2\theta + j\varphi))
\end{aligned}
$$
이고 $|c_j| = 1$이다. 따라서 (1)의 $D_j$에 대하여
$$
|D_j| = \Bigl| \sum_{m=1}^{N-j} \exp(2\pi i m (2j\theta)) \Bigr|
$$
이다. 항이 $N - j$개이고 절댓값이 $1$이므로 $|D_j| \le N - j \le N$이다. 또 $2jk$는 $0$이 아닌 정수이고 $\alpha$는 무리수이므로 $2j\theta = 2jk\alpha$는 정수가 아니다(정수 $r$이면 $\alpha = r/(2jk)$가 유리수이다). [[equidistribution-of-irrational-rotations|nα 의 등분포]]의 (1)에 의해
$$
|D_j| \le \frac{2}{|\exp(2\pi i (2j\theta)) - 1|}
$$
이다.

*$j$를 둘로 나누기.* $0 < \delta < \frac{1}{2}$인 실수 $\delta$를 잡는다. $[\delta, 1 - \delta]$의 $x$에서의 값이 $|\exp(2\pi i x) - 1|$인 함수는 연속이고([[continuity-of-complex-exponential|복소 지수함수의 연속]]의 (4), [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)), [[extreme-value-theorem|최대·최소 정리]]의 (2)에 의해 최솟값 $c$를 갖는다. 이 구간에는 정수가 없으므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 $c > 0$이다.

자연수 $j$에 대하여 $s_j = 2j\theta - \lfloor 2j\theta \rfloor$으로 두자. $\delta \le s_j < 1 - \delta$이면 삼각함수의 주기성의 (2)에 의해 $|\exp(2\pi i(2j\theta)) - 1| = |\exp(2\pi i s_j) - 1| \ge c$이므로 $|D_j| \le 2/c$이다. 그렇지 않은 $j$를 나쁜 $j$라 하고, $N$ 이하인 나쁜 $j$의 개수를 $R_N$이라 하자. 나쁜 $j$에서는 $|D_j| \le N$을 쓴다. 그러면 모든 $j$에서, $j$가 나쁘면 $f_j = 1$, 아니면 $f_j = 0$으로 둘 때 $|D_j| \le N f_j + 2/c$이고, (1)과 [[linearity-and-order-of-finite-sums]]의 (3)에 의해
$$
\begin{aligned}
|S_N|^2 &\le N + 2\Bigl(N R_N + N \cdot \frac{2}{c}\Bigr) \\
&= N + 2N R_N + \frac{4N}{c}
\end{aligned}
$$
이다. $j$는 $N - 1$까지이므로 $f_j$의 합은 $R_N$ 이하이고 $2/c$의 합은 $2N/c$ 이하라는 것을 썼다.

*나쁜 $j$의 개수.* $2\theta = 2k\alpha$도 무리수이므로(유리수이면 $2k$로 나눈 $\alpha$도 유리수이다) [[equidistribution-of-irrational-rotations|nα 의 등분포]]의 (2)에 의해 $j$번째 항이 $2j\theta$인 수열은 법 $1$로 등분포이다. $\delta \le s_j < 1 - \delta$이고 $j \le N$인 $j$의 개수는 $N - R_N$이고 이것을 $N$으로 나눈 수는 $1 - 2\delta$로 가므로, $R_N/N$은 $2\delta$로 간다. 따라서 $N$이 크면 $R_N \le 3\delta N$이고
$$
\Bigl| \frac{S_N}{N} \Bigr|^2 \le 6\delta + \Bigl(1 + \frac{4}{c}\Bigr) \frac{1}{N}
$$
이다. $c$는 $\delta$로 정해지고 $N$에 기대지 않으므로, $N$을 더 크게 잡으면 오른쪽은 $7\delta$보다 작다.

*끝맺음.* $\varepsilon > 0$이 주어지면 $7\delta \le \varepsilon^2$이고 $0 < \delta < \frac{1}{2}$인 $\delta$를 잡는다. 위에 의해 $N$이 크면 $|S_N/N|^2 < \varepsilon^2$, 곧 $|S_N/N| < \varepsilon$이다([[order-properties-of-reals|실수의 순서의 성질]]의 (7)의 (iii)). 따라서 $S_N/N$은 $0$으로 간다.

**(3)** $\alpha$가 무리수이면 (2)에서 $\beta = \gamma = 0$으로 둔다. $\alpha = p/q$($p$는 정수, $q$는 자연수)라 하자. $(n + q)^2\alpha - n^2\alpha = (2n + q)p$는 정수이므로, $n^2\alpha$에서 그 바닥을 뺀 수는 $n$을 $n + q$로 바꾸어도 같다([[floor-function|바닥 함수]]의 (2)). 그래서 이 수는 $n = 1, \dots, q$에서의 값 가운데 하나이고, 법 1로 등분포인 수열의 (6)에 의해 등분포가 아니다.
:::

## 예시와 반례

:::example[(1)을 항 셋에서 확인하기]
$z_1 = 1$, $z_2 = i$, $z_3 = -1$이면 합은 $i$이고 절댓값의 제곱은 $1$입니다. $D_1 = z_2\overline{z_1} + z_3\overline{z_2} = i + (-1)(-i) = 2i$이고 $D_2 = z_3\overline{z_1} = -1$입니다. (1)의 오른쪽은 $3 + 2\operatorname{Re}(2i - 1) = 3 - 2 = 1$로 맞습니다. 부등식의 오른쪽은 $3 + 2(2 + 1) = 9$입니다.
:::

:::example[n²√2]
$t_n = n^2\sqrt{2} - \lfloor n^2\sqrt{2} \rfloor$으로 두면 $n = 1, \dots, 5$에서 약 $0.414$, $0.657$, $0.728$, $0.627$, $0.355$입니다. $0 \le t_n < \frac{1}{2}$인 $n$은 $n \le 10$에서 $4$개, $n \le 100$에서 $52$개, $n \le 1000$에서 $503$개, $n \le 10000$에서 $4990$개입니다. (2)에 의해 비율은 $\frac{1}{2}$로 갑니다. $\sqrt{2}$가 무리수라는 것은 [[sqrt2-is-irrational|√2 에 관한 정리]]입니다.
:::

:::counterexample[항을 제곱한 수열]
(2)는 $n^2\alpha$에 대한 것이지 $(n\alpha)^2$에 대한 것이 아닙니다. $\alpha = \sqrt{2}$이면 $n\sqrt{2}$는 등분포이지만 그 제곱 $(n\sqrt{2})^2 = 2n^2$은 모두 정수이므로 등분포가 아닙니다.
:::

:::counterexample[일차항이 있을 때의 (3)]
$\alpha = 0$, $\beta = \sqrt{2}$이면 $n^2\alpha + n\beta = n\sqrt{2}$는 등분포입니다. $\alpha$가 유리수인데도 등분포이므로, (3)의 "정확히"를 $n^2\alpha + n\beta$에 그대로 옮길 수는 없습니다.
:::

## 확인 질문

:::check[(2)의 증명은 바일의 등분포 판정법 말고 등분포를 어디에 한 번 더 쓸까?]
나쁜 $j$의 개수를 셀 때 씁니다. $2j\theta$가 정수에 $\delta$보다 가까운 $j$에서는 등비합의 어림이 쓸모없을 만큼 클 수 있습니다. $j$번째 항이 $2j\theta$인 수열이 등분포이므로 그런 $j$의 비율은 $2\delta$로 가고, $\delta$를 작게 잡아 이 몫을 줄입니다.
:::

:::check[나쁜 $j$에서도 $|D_j| \le 2/|\exp(2\pi i(2j\theta)) - 1|$은 참인데, 왜 $|D_j| \le N$을 쓸까?]
그 부등식은 참이지만 오른쪽이 $j$마다 다르고, $N$이 커지면서 $2j\theta$가 정수에 점점 더 가까운 $j$가 나타나 한 수로 누를 수 없습니다. $|D_j| \le N$은 거칠지만 모든 $j$에서 같은 꼴이고, 나쁜 $j$가 적으므로 합쳐도 $N^2$에 비해 작습니다.
:::
