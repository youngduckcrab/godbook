---
title: 피어슨의 정리
title_en: Pearson's Theorem
aliases: [피어슨의 카이제곱 통계량, 피어슨의 카이제곱 정리, 관측 도수와 기대 도수, Pearson's chi-squared statistic, Pearson's chi-squared theorem]
kind: theorem
field: statistics
msc: ["62E20", "60F05"]
level: undergrad
summary: "칸이 k 개인 시행을 서로 독립으로 n 번 했을 때, 칸마다 도수와 기대 도수의 차를 제곱해 기대 도수로 나누고 모두 더한 것이 피어슨의 카이제곱 통계량이다. 이 통계량의 기댓값은 모든 n 에서 정확히 k − 1 이고, n 이 커지면 자유도가 k − 1 인 카이제곱분포의 누적함수로 분포수렴한다는 것을 여러 변수의 중심극한정리와 정규직교 기저로 증명한다."
requires: [discrete-probability-space, random-variable-and-its-distribution, independent-random-variables, multinomial-distribution, cumulative-distribution-function, convergence-in-distribution, central-limit-theorem-in-several-variables, chi-squared-distribution, real-number-arithmetic, order-properties-of-reals, finite-sum-of-reals, standard-inner-product, linearity-of-expectation, orthonormal-basis-exists, variance, expectation, orthonormal-basis, expectation-from-distribution]
proof: full
sources:
  - ref: benhamou-melot-pearson-chi-squared
    loc: "2절 Null hypothesis asymptotic, 식 (2), (3) (p.2); 3.3절 Third Proof (p.5–6)"
    checked: original
    note: "2절이 통계량과 그 극한 분포를 진술하고, 3절이 같은 정리의 여러 증명을 모은다. 3.3절은 표준화한 도수의 벡터에 여러 변수의 중심극한정리를 쓰고, 그 공분산행렬의 고윳값이 1 이 k − 1 개, 0 이 한 개라는 것을 계산해 회전으로 좌표 하나를 없앤다. 이 항목은 고윳값을 계산하지 않고 성분이 √pᵢ 인 단위벡터를 정규직교 기저로 늘리며, 회전한 좌표를 처음부터 시행마다의 벡터의 합으로 써서 공분산이 단위행렬인 중심극한정리를 바로 쓴다. (1)의 기댓값은 도수의 분산에서 계산한다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "7.2절 Sums of Continuous Random Variables, Chi-Squared Density (p.296–297), Example 7.8 (p.297), Exercise 15 (p.303); 5.2절 Important Densities, Example 5.10 (p.217)"
    checked: original
    note: "출처는 V = Σ(oₓ − n·m(x))²/(n·m(x)) 가 n 이 크면 근사적으로 자유도가 결과의 개수보다 하나 작은 카이제곱분포를 따른다고 적고, 증명은 책의 범위를 넘는다고 한다. Example 7.8 은 주사위를 60 번 던진 자료로 계산하고, 직관의 도수는 그 자료(Table 7.1)이다. Example 5.10 은 기대가 10 인 칸의 18 이 기대가 50 인 칸의 58 보다 놀랍다는 것으로 기대 도수로 나누는 까닭을 설명한다. 직관의 설명과 같은 발상이다. Exercise 15 는 칸이 둘이고 기대 도수가 모두 n/2 인 동전 던지기에서 자유도 1 의 카이제곱분포를 모의실험으로 확인하게 한다. (4)와 예시 '동전 네 번' 과 같은 통계량이다."
  - ref: guney-theory-of-statistics
    loc: "15.3절 Worked Examples, Example 15.10 (p.125); 15.4.3 Multinomial Goodness of Fit (p.126–127)"
    checked: original
    note: "Example 15.10 은 다항분포를 따르는 도수에서 피어슨의 통계량이 자유도 k − 1 의 카이제곱분포로 분포수렴한다고 증명 없이 적는다. (3)의 꼴이다. 15.4.3 의 모의실험은 칸이 넷이고 n = 40 일 때 통계량의 평균을 이론값 3 과 견준다. (1)의 기댓값 k − 1 이 그 값이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
이산 확률공간은 [[discrete-probability-space|이산 확률공간]]의 것이고, 분포를 따른다는 것은 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이며, 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이다. 도수 $N_i$, 집합 $A_{n,k}$, 다항분포는 [[multinomial-distribution|다항분포]]의 것이다. "자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수가 정해져 있다"는 말과 그 $P_n$, $\mathbb{E}_n$은 [[cumulative-distribution-function|누적분포함수]]의 것이고, 분포수렴은 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 것이다. 카이제곱 누적함수 $G_{k-1}$은 [[central-limit-theorem-in-several-variables|여러 변수의 중심극한정리]]의 것이고, 자유도가 $k - 1$인 카이제곱분포 $\chi^2_{k-1}$은 [[chi-squared-distribution|카이제곱분포]]의 것이다.

$k \ge 2$는 정수이고 $p = (p_1, \dots, p_k)$는 **양의** 실수의 열로서 $p_1 + \cdots + p_k = 1$이라 하자. 자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 함수 $X_{n,1}, \dots, X_{n,n} : \Omega_n \to \{1, \dots, k\}$가 정해져 있고, 이들은 서로 독립이며 모두 $(\{1, \dots, k\}, p)$를 따른다고 하자. $N_{n,i}$를 $X_{n,1}, \dots, X_{n,n}$에서 칸 $i$의 도수라 하자.

**피어슨의 카이제곱 통계량.** $np_i$는 $N_{n,i}$의 기댓값이고 칸 $i$의 **기대 도수**(expected count)라 한다. $(\Omega_n, m_n)$ 위의 확률변수
$$
Q_n = \sum_{i=1}^{k} \frac{(N_{n,i} - np_i)^2}{np_i}
$$
을 **피어슨의 카이제곱 통계량**(Pearson's chi-squared statistic)이라 한다.

다음이 성립한다.

1. (계산식과 기댓값) $Q_n \ge 0$이고
   $$
   Q_n = \sum_{i=1}^{k} \frac{N_{n,i}^2}{np_i} - n
   $$
   이다. 모든 자연수 $n$에서 $\mathbb{E}_n(Q_n) = k - 1$이다.
2. (피어슨의 정리) $Q_n$은 $G_{k-1}$로 분포수렴한다. 곧 모든 실수 $x$에서
   $$
   \lim_{n \to \infty} P_n(Q_n \le x) = G_{k-1}(x)
   $$
   이다. 왼쪽은 이산 확률공간의 확률이고, 오른쪽은 $x > 0$이면 $\chi^2_{k-1}$의 밀도를 $(0, \infty)$의 $x$ 이하인 부분에서 적분한 값, $x \le 0$이면 $0$이다.
3. (다항분포만 있으면 된다) 자연수 $n$마다 이산 확률공간 $(\Omega'_n, m'_n)$과 시행 횟수가 $n$이고 칸의 확률이 $p$인 다항분포를 따르는 함수 $M_n = (M_{n,1}, \dots, M_{n,k}) : \Omega'_n \to A_{n,k}$가 정해져 있으면, (1)과 (2)가 $N_{n,i}$를 $M_{n,i}$로 바꾸어도 성립한다.
4. (칸이 둘인 경우) $k = 2$이면
   $$
   Q_n = \Bigl(\frac{N_{n,1} - np_1}{\sqrt{np_1p_2}}\Bigr)^2
   $$
   이다.
:::

:::english
Let $k \ge 2$, let $p_1, \dots, p_k > 0$ sum to $1$, and let $N_{n,i}$ be the number of the first $n$ independent trials, each with law $p$, that fall in cell $i$. Pearson's statistic is $Q_n = \sum_i (N_{n,i} - np_i)^2/(np_i)$. Its expectation equals $k - 1$ for every $n$, and as $n \to \infty$ it converges in distribution to the chi-squared distribution with $k - 1$ degrees of freedom.
:::

## 직관

주사위를 $60$번 던지면 눈마다 $10$번쯤 나오리라고 기대합니다. 실제 도수가 $15, 8, 7, 5, 7, 18$이라면 기대에서 얼마나 벗어난 것일까요? 차를 그대로 더하면 늘 $0$이므로 제곱해서 더합니다. 그런데 기대가 $10$인 칸에서 $8$ 벗어난 것은 기대가 $1000$인 칸에서 $8$ 벗어난 것보다 놀랍습니다. 도수의 흔들림의 제곱은 기대 도수에 견줄 만한 크기이므로, 칸마다 기대 도수로 나누어 더한 것이 $Q_n$입니다.

놀라운 것은 극한에 $p$가 남지 않는다는 사실입니다. 칸의 확률이 고르든 치우치든, $n$이 크면 $Q_n$의 분포는 칸의 개수에만 달려 있습니다.

자유도가 $k$가 아니라 $k - 1$인 까닭은 도수의 합이 늘 $n$이기 때문입니다. 벗어난 양 $k$개는 마음대로 움직이지 못하고 한 방향으로는 전혀 흔들리지 않습니다. $k$차원 공간에서 그 방향을 빼면 $k - 1$차원이 남고, 남은 방향마다 표준정규분포를 따르는 흔들림이 하나씩 있습니다. $Q_n$은 그 흔들림의 제곱의 합입니다.

## 증명

:::idea
$W_i = (N_{n,i} - np_i)/\sqrt{np_i}$로 두면 $Q_n = \lVert W \rVert^2$이고, $W$는 단위벡터 $s = (\sqrt{p_1}, \dots, \sqrt{p_k})$와 늘 직교한다. $s$를 정규직교 기저로 늘리면 $Q_n$은 나머지 $k - 1$개의 좌표의 제곱의 합이다. 이 좌표들은 시행마다 정해지는 $\mathbb{R}^{k-1}$의 벡터의 합을 $\sqrt{n}$으로 나눈 것이고, 그 벡터의 성분은 평균이 $0$, 분산이 $1$이며 서로 상관없다. 여러 변수의 중심극한정리를 쓴다.
:::

:::hint
$\sum_{i=1}^{k} \sqrt{p_i}\,W_i$를 계산해 보세요. 도수의 합은 얼마인가요?
:::

:::hint
$u$가 $s$와 직교하는 단위벡터이면 $\langle W, u \rangle$를 시행 $X_{n,1}, \dots, X_{n,n}$의 함수의 합으로 쓸 수 있습니다. 시행의 결과가 $i$일 때 더해지는 수는 무엇인가요?
:::

:::hint
시행의 결과가 $i$일 때 값이 $u_i/\sqrt{p_i}$인 확률변수의 평균은 $\langle s, u \rangle$이고 제곱의 평균은 $\lVert u \rVert^2$입니다.
:::

:::proof
실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]의 것이고, 유한 합의 계산은 [[finite-sum-of-reals]]의 것이다. $n$을 정하고 $X_{n,j}$, $N_{n,i}$를 $X_j$, $N_i$로 줄여 쓴다. $\mathbb{R}^k$에는 [[standard-inner-product|표준내적]]과 그 노름을 준다.

**1의 증명.** 제곱에 양수를 곱한 것의 합이므로 $Q_n \ge 0$이다. [[multinomial-distribution|다항분포]]의 (1)에 의해 $N_1 + \cdots + N_k = n$이고 $p_1 + \cdots + p_k = 1$이므로
$$
\begin{aligned}
Q_n &= \sum_{i=1}^{k} \Bigl(\frac{N_i^2}{np_i} - 2N_i + np_i\Bigr) \\
&= \sum_{i=1}^{k} \frac{N_i^2}{np_i} - 2n + n
\end{aligned}
$$
이다. 같은 항목의 (3)에 의해 $\mathbb{E}_n(N_i) = np_i$이고 $\mathbb{E}_n\bigl((N_i - np_i)^2\bigr) = np_i(1 - p_i)$이므로, [[linearity-of-expectation|기댓값의 선형성]]의 (2)와 (5)에 의해
$$
\mathbb{E}_n(Q_n) = \sum_{i=1}^{k} (1 - p_i) = k - 1
$$
이다.

**2의 증명.** *기저.* $s = (\sqrt{p_1}, \dots, \sqrt{p_k}) \in \mathbb{R}^k$로 두면 $\lVert s \rVert^2 = p_1 + \cdots + p_k = 1$이다. [[orthonormal-basis-exists|정규직교 기저의 존재]]의 (2)에 의해 $s, u_1, \dots, u_{k-1}$이 $\mathbb{R}^k$의 정규직교 기저인 벡터 $u_1, \dots, u_{k-1}$이 있다. 이것들은 $n$과 관계없이 $p$만 보고 한 번 정한다. $u_a$의 $i$번째 성분을 $u_{a,i}$로 쓴다.

*시행마다의 벡터.* $d = k - 1$로 두고 함수 $\xi : \{1, \dots, k\} \to \mathbb{R}^d$를
$$
\xi_a(i) = \frac{u_{a,i}}{\sqrt{p_i}} \quad (1 \le a \le d)
$$
로 정한다. $p_i > 0$이므로 정해진다. $(\{1, \dots, k\}, p)$ 위의 기댓값을 $\mathbb{E}_p$로 쓰면, 표본공간이 유한하므로 모든 $\xi_a$의 분산이 있고([[variance|분산]]의 (1)의 (ii)), [[expectation|기댓값]]의 (3)의 (iii)에 의해
$$
\begin{aligned}
\mathbb{E}_p(\xi_a) &= \sum_{i=1}^{k} \sqrt{p_i}\,u_{a,i} \\
&= \langle s, u_a \rangle = 0, \\
\mathbb{E}_p(\xi_a\xi_b) &= \sum_{i=1}^{k} u_{a,i}u_{b,i} = \langle u_a, u_b \rangle
\end{aligned}
$$
이다. 둘째 값은 $a = b$이면 $1$이고 $a \ne b$이면 $0$이다. 따라서 $(T, \nu) = (\{1, \dots, k\}, p)$와 이 $\xi$, $X_{n,1}, \dots, X_{n,n}$은 [[central-limit-theorem-in-several-variables|여러 변수의 중심극한정리]]의 가정을 만족한다. $Y_n = \tfrac{1}{\sqrt{n}}\sum_{j=1}^{n} \xi(X_j)$로 두자.

*$Q_n = \lVert Y_n \rVert^2$이다.* 결과 $\omega \in \Omega_n$을 정하고 줄여 쓴다. $W \in \mathbb{R}^k$를
$$
W_i = \frac{N_i - np_i}{\sqrt{np_i}} \quad (1 \le i \le k)
$$
로 두면 $\lVert W \rVert^2 = Q_n$이다. 또
$$
\begin{aligned}
\langle W, s \rangle &= \frac{1}{\sqrt{n}}\sum_{i=1}^{k} (N_i - np_i) \\
&= \frac{1}{\sqrt{n}}(n - n) = 0
\end{aligned}
$$
이다. $1 \le a \le d$이면 $\sum_{i=1}^{k} \sqrt{p_i}\,u_{a,i} = 0$이므로
$$
\begin{aligned}
\langle W, u_a \rangle &= \frac{1}{\sqrt{n}}\sum_{i=1}^{k} N_i\frac{u_{a,i}}{\sqrt{p_i}} \\
&\quad - \sqrt{n}\sum_{i=1}^{k} \sqrt{p_i}\,u_{a,i} \\
&= \frac{1}{\sqrt{n}}\sum_{i=1}^{k} N_i\,\xi_a(i) \\
&= \frac{1}{\sqrt{n}}\sum_{j=1}^{n} \xi_a(X_j)
\end{aligned}
$$
이다. 마지막 등식은 $\xi_a(X_j) = \xi_a(i)$인 $j$를 $X_j = i$인 것끼리 모은 것이고, 그런 $j$는 $N_i$개이다. 곧 $\langle W, u_a \rangle$는 $Y_n$의 $a$번째 성분이다. 파스발 항등식([[orthonormal-basis|정규직교 기저]]의 (3))에 의해
$$
\begin{aligned}
Q_n &= \lVert W \rVert^2 \\
&= \langle W, s \rangle^2 + \sum_{a=1}^{d} \langle W, u_a \rangle^2 \\
&= \lVert Y_n \rVert^2
\end{aligned}
$$
이다.

이 등식은 모든 $n$과 모든 $\omega \in \Omega_n$에서 성립한다. [[central-limit-theorem-in-several-variables|여러 변수의 중심극한정리]]의 (5)에 의해 $\lVert Y_n \rVert^2$은 $G_d = G_{k-1}$로 분포수렴하므로 $Q_n$도 그렇다.

**3의 증명.** [[multinomial-distribution|다항분포]]의 (2)에 의해, 위의 가정을 만족하는 $X_{n,1}, \dots, X_{n,n}$은 $n$마다 있고 그 도수 벡터 $(N_{n,1}, \dots, N_{n,k})$는 같은 다항분포를 따른다. 따라서 $M_n$과 이 도수 벡터는 같은 분포를 갖고([[random-variable-and-its-distribution|확률변수와 그 분포]]의 (5)의 (ii)), 같은 함수를 합성한 두 통계량도 같은 분포를 갖는다(그 (6)). 기댓값은 분포로 정해지고([[expectation-from-distribution|분포로 구하는 기댓값]]의 (5)), 분포수렴도 분포만으로 정해진다([[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 (2)). (1)의 두 식은 $M_{n,1} + \cdots + M_{n,k} = n$에서 같은 계산으로 나온다.

**4의 증명.** $N_2 - np_2 = (n - N_1) - n(1 - p_1) = -(N_1 - np_1)$이므로
$$
\begin{aligned}
Q_n &= \frac{(N_1 - np_1)^2}{n}\Bigl(\frac{1}{p_1} + \frac{1}{p_2}\Bigr) \\
&= \frac{(N_1 - np_1)^2}{np_1p_2}
\end{aligned}
$$
이다. $p_1 + p_2 = 1$을 썼다.
:::

## 예시와 반례

:::example[동전 네 번]
$k = 2$, $p = (\tfrac12, \tfrac12)$, $n = 4$이면 $Q_4 = (N_1 - 2)^2$입니다. $N_1$은 $0, 1, 2, 3, 4$를 확률 $\tfrac{1}{16}, \tfrac{4}{16}, \tfrac{6}{16}, \tfrac{4}{16}, \tfrac{1}{16}$로 가지므로 $Q_4$는 $0$, $1$, $4$를 확률 $\tfrac38$, $\tfrac12$, $\tfrac18$로 갖습니다. 기댓값은 $\tfrac12 + 4 \cdot \tfrac18 = 1$로 $k - 1$과 같습니다. $n$이 작을 때 $Q_n$은 몇 개의 값만 갖는 확률변수이고, 카이제곱분포는 $n$이 커질 때의 극한입니다.
:::

:::example[칸이 셋이면 지수함수]
$k = 3$이면 $G_2(x) = 1 - e^{-x/2}$이므로 $x \ge 0$일 때 $P_n(Q_n > x)$는 $e^{-x/2}$로 수렴합니다. $p = (\tfrac12, \tfrac13, \tfrac16)$이고 $x = 4$이면 극한은 $e^{-2}$으로 약 $0.135$입니다. $Q_n \ge 4$일 확률을 다항분포로 직접 더하면 $n = 10$에서 약 $0.162$, $n = 100$에서 약 $0.141$, $n = 1000$에서 약 $0.136$입니다. $p = (\tfrac13, \tfrac13, \tfrac13)$이면 차례로 약 $0.093$, $0.131$, $0.134$입니다. $n$이 작을 때는 $p$에 따라 다르지만 극한은 같습니다.
:::

:::counterexample[기대 도수로 나누지 않으면]
기대 도수 대신 $n$으로 나눈 $R_n = \sum_{i=1}^{k} (N_{n,i} - np_i)^2/n$의 기댓값은 $\sum_{i=1}^{k} p_i(1 - p_i)$입니다. $k = 2$일 때 $p = (\tfrac12, \tfrac12)$이면 $\tfrac12$이고 $p = (\tfrac{1}{10}, \tfrac{9}{10})$이면 $\tfrac{9}{50}$입니다. $k = 2$이면 $R_n = 2p_1p_2Q_n$이므로, $R_n$의 극한은 $p$에 따라 달라집니다. 칸마다 기대 도수로 나누는 것이 $p$를 지웁니다.
:::

## 확인 질문

:::check[$p_i = 0$인 칸이 있으면 어떻게 하는가?]
그 칸의 기대 도수가 $0$이라 $Q_n$의 식을 쓸 수 없습니다. $p_i = 0$이면 칸 $i$의 도수는 확률 $1$로 $0$이므로 그 칸을 빼고 남은 칸만으로 $Q_n$을 만듭니다. 확률이 양수인 칸이 $k'$개이고 $k' \ge 2$이면 자유도는 $k' - 1$입니다. $k$에서 빼는 것이 아니라 남은 칸의 개수에서 $1$을 뺍니다.
:::

:::check[$Q_n$이 칸 $k$개의 제곱의 합인데 극한의 자유도가 $k - 1$인 것을 (1)로 확인할 수 있는가?]
자유도가 $m$인 카이제곱분포의 평균은 $m$입니다. $Q_n$의 기댓값은 모든 $n$에서 $k - 1$이므로 자유도 $k - 1$과 어울립니다. 다만 분포수렴만으로 기댓값이 극한의 평균으로 수렴한다고 할 수는 없으므로, 이것은 증명이 아니라 기억을 돕는 확인입니다.
:::
