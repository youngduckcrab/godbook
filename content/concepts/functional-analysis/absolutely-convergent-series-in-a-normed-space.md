---
title: 노름공간의 절대수렴하는 급수
title_en: Absolutely Convergent Series in a Normed Space
aliases: [노름공간의 절대수렴 판정, 노름공간의 절대수렴, absolute convergence in a Banach space]
kind: theorem
field: functional-analysis
msc: ["46B15", "40A05"]
level: undergrad
summary: 노름의 급수가 수렴하는 벡터의 급수를 절대수렴한다고 한다. 완비인 노름공간에서는 절대수렴하는 급수가 수렴하고 합의 노름이 노름의 합을 넘지 않는다. 거꾸로 절대수렴하는 급수가 모두 수렴하는 노름공간은 완비이다.
requires: [normed-space, banach-space, metric-space, complete-metric-space, cauchy-sequence-in-metric-space, cauchy-subsequence-and-limit, sequence-in-a-space, convergence-in-metric-spaces, recursion-theorem, well-ordering-principle, power-of-a-real-number, order-properties-of-reals, series-and-partial-sums, sum-of-a-series, series-indexed-from-zero, comparison-test, geometric-series, absolute-convergence, finite-sums-in-a-ring]
proof: full
sources:
  - ref: mathlib4-functional-analysis
    loc: "Mathlib/Analysis/Normed/Group/Completeness.lean, NormedAddCommGroup.completeSpace_of_summable_imp_tendsto :60, summable_imp_tendsto_of_complete :82, summable_imp_tendsto_iff_completeSpace :89"
    checked: original
    note: "노름을 갖는 아벨군에서 절대수렴하는 급수가 모두 수렴하는 것과 완비인 것이 같다는 형식 증명이고, (1)과 (4)에 해당한다. (4)의 증명의 틀(이웃한 차의 노름이 등비급수로 눌리는 부분수열과 망원 합)이 같다. 이 항목은 부분수열의 첨자를 조건을 만족하는 가장 작은 번호로 정한다."
  - ref: sandoval-romero-measure-and-integration
    loc: "7.3 The spaces Lᵖ, Lemma 7.17, Lemma 7.18 과 증명 (p.209), Theorem 7.20 의 증명 (p.210–211); 7.4 Exercises, Exercise 7.3 (b) (p.216)"
    checked: original
    note: "Lemma 7.18 은 이웃한 두 항의 차의 노름이 등비수열로 눌리는 부분수열을, Lemma 7.17 과 연습문제 7.3 (b)는 부분수열이 수렴하는 코시 수열이 수렴한다는 것을 말하고, 리스–피셔 정리의 증명이 둘을 망원 합과 함께 쓴다. (4)의 증명의 세 단계와 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{K}$, 노름공간과 그 급수, 급수의 합의 기호 $\sum_{n=m}^{\infty}$는 [[normed-space|노름공간]]의 것이다. "완비"는 모든 코시 수열이 수렴한다는 [[complete-metric-space|완비 거리공간]]의 뜻이다. [[banach-space|바나흐 공간]]은 완비이므로 아래에서 완비인 노름공간에 대한 말은 바나흐 공간에서 성립한다. $X$는 $\mathbb{K}$ 위의 노름공간이고, $m$은 $0$ 이상인 정수이며, $n \ge m$인 정수 $n$마다 $x_n \in X$가 정해져 있다.

**절대수렴.** 항 $x_n$의 급수가 **절대수렴한다**(converges absolutely)는 것은 정확히 $n \ge m$에서 정해진 실수 $\lVert x_n \rVert_X$의 급수가 수렴할 때이다. $X = \mathbb{R}$이고 $m = 1$이면 이것은 [[absolute-convergence|실수 항의 급수의 절대수렴]]과 같은 뜻이다.

다음이 성립한다.

1. (완비인 공간에서 수렴) $X$가 완비이고 $x_n$의 급수가 절대수렴하면 $x_n$의 급수는 수렴한다.
2. (합의 어림) $x_n$의 급수가 절대수렴하고 수렴하면($X$가 완비일 필요는 없다)
   $$
   \Bigl\lVert \sum_{n=m}^{\infty} x_n \Bigr\rVert_X \le \sum_{n=m}^{\infty} \lVert x_n \rVert_X
   $$
   이고, $l \ge m$인 모든 정수 $l$에서
   $$
   \begin{aligned}
   &\Bigl\lVert \sum_{n=m}^{\infty} x_n - \sum_{n=m}^{l} x_n \Bigr\rVert_X \\
   &\quad \le \sum_{n=l+1}^{\infty} \lVert x_n \rVert_X
   \end{aligned}
   $$
   이다.
3. (비교) $n \ge m$인 정수 $n$마다 실수 $M_n$이 정해져 있고 $\lVert x_n \rVert_X \le M_n$이며 $M_n$의 급수가 수렴하면, $x_n$의 급수는 절대수렴하고 $\sum_{n=m}^{\infty} \lVert x_n \rVert_X \le \sum_{n=m}^{\infty} M_n$이다. 특히 실수 $M \ge 0$과 $0 \le q < 1$인 실수 $q$가 있어 $n \ge m$인 모든 정수 $n$에서 $\lVert x_n \rVert_X \le M q^{n-m}$이면 $x_n$의 급수는 절대수렴하고 $\sum_{n=m}^{\infty} \lVert x_n \rVert_X \le M (1 - q)^{-1}$이다.
4. (거꾸로) $X$의 모든 수열 $(y_k)$에 대하여 "$y_k$의 급수가 절대수렴하면 $y_k$의 급수가 수렴한다"가 성립하면 $X$는 완비이다. 따라서 $X$가 완비인 것은 정확히 $X$의 절대수렴하는 급수가 모두 수렴할 때이다.
:::

:::english
$\mathbb{K}$, normed spaces and their series, and the notation $\sum_{n=m}^{\infty}$ for the sum of a series are as in the entry on normed spaces. "Complete" is meant in the sense of the entry on complete metric spaces: every Cauchy sequence converges. A Banach space is complete, so what is said below of complete normed spaces holds in Banach spaces. $X$ is a normed space over $\mathbb{K}$, $m$ is an integer with $m \ge 0$, and an element $x_n \in X$ is given for each integer $n \ge m$.

**Absolute convergence.** The series with terms $x_n$ **converges absolutely** exactly when the series of the real numbers $\lVert x_n \rVert_X$, $n \ge m$, converges. If $X = \mathbb{R}$ and $m = 1$, this has the same meaning as absolute convergence of series of real terms.

The following hold.

1. (Convergence in complete spaces) If $X$ is complete and the series of $x_n$ converges absolutely, then the series of $x_n$ converges.
2. (Bound for the sum) If the series of $x_n$ converges absolutely and converges ($X$ need not be complete), then
   $$
   \Bigl\lVert \sum_{n=m}^{\infty} x_n \Bigr\rVert_X \le \sum_{n=m}^{\infty} \lVert x_n \rVert_X,
   $$
   and for every integer $l \ge m$
   $$
   \begin{aligned}
   &\Bigl\lVert \sum_{n=m}^{\infty} x_n - \sum_{n=m}^{l} x_n \Bigr\rVert_X \\
   &\quad \le \sum_{n=l+1}^{\infty} \lVert x_n \rVert_X.
   \end{aligned}
   $$
3. (Comparison) If a real number $M_n$ is given for each integer $n \ge m$, $\lVert x_n \rVert_X \le M_n$, and the series of $M_n$ converges, then the series of $x_n$ converges absolutely and $\sum_{n=m}^{\infty} \lVert x_n \rVert_X \le \sum_{n=m}^{\infty} M_n$. In particular, if there are a real number $M \ge 0$ and a real number $q$ with $0 \le q < 1$ such that $\lVert x_n \rVert_X \le M q^{n-m}$ for all integers $n \ge m$, then the series of $x_n$ converges absolutely and $\sum_{n=m}^{\infty} \lVert x_n \rVert_X \le M (1 - q)^{-1}$.
4. (Converse) If for every sequence $(y_k)$ in $X$ it holds that "if the series of $y_k$ converges absolutely, then the series of $y_k$ converges", then $X$ is complete. Hence $X$ is complete exactly when all absolutely convergent series in $X$ converge.
:::

## 직관

벡터를 하나씩 이어 붙이며 걸어간다고 생각하면 $\lVert x_n \rVert_X$는 $n$번째 걸음의 길이입니다. 걸은 길이를 모두 더해도 유한하면, 어느 때부터는 남은 길이 전체가 아주 짧습니다. 그러면 그 뒤의 자리들은 서로 가까이 모여 있을 수밖에 없습니다. 어느 방향으로 걷는지는 상관없습니다. 모여드는 곳에 정말로 점이 있다는 것을 완비가 보장합니다.

이 판정이 편한 까닭은 벡터의 급수를 $0$ 이상인 실수의 급수로 바꾸어 주기 때문입니다. 노름을 등비급수로 누르기만 하면 되고, 합이 무엇인지 미리 알 필요가 없습니다.

(4)는 이 판정이 완비와 같은 힘을 갖는다고 말합니다. 코시 수열이 주어지면 항을 띄엄띄엄 골라 이웃한 차가 $1/2$, $1/4$, $1/8$, … 이하가 되게 할 수 있습니다. 그 차들을 걸음으로 삼으면 걸은 길이의 합이 유한하므로 급수가 수렴하고, 띄엄띄엄 고른 부분수열이 수렴합니다. 코시 수열은 부분수열 하나가 수렴하면 전체가 수렴합니다. 여기서 "고른다"고 했지만 조건을 만족하는 가장 작은 번호를 쓰면 부분수열이 정해집니다. (4)의 결론은 코시 수열로 정한 완비입니다. 바나흐 공간이라는 결론까지 가려면 [[banach-space|바나흐 공간]]의 (2)의 조건과 같은 것이 더 있어야 이 강의의 방법을 쓸 수 있습니다.

## 증명

:::idea
(1)은 부분합의 차를 노름의 부분합의 차로 누른다. (4)는 코시 수열에서 이웃한 차가 등비급수로 눌리는 부분수열을 가장 작은 번호로 정하고, 차의 급수에 가정을 쓴다.
:::

:::hint
$N < N'$일 때 두 부분합의 차 $S_{N'} - S_N$은 어떤 유한 합인가? 그 노름을 유한 합의 삼각부등식으로 눌러 보라.
:::

:::hint
(4)에서 $n, n' \ge p$이면 $\lVert x_n - x_{n'} \rVert_X \le 2^{-k}$인 $p$를 $k$마다 하나씩, 순증가하게 정하는 방법을 찾아보라.
:::

:::proof
항 $x_n$의 부분합 수열을 $(S_N)$, 실수 $\lVert x_n \rVert_X$의 부분합 수열을 $(U_N)$이라 하자. 곧 $S_N = \sum_{n=m}^{m+N-1} x_n$이고 $U_N = \sum_{n=m}^{m+N-1} \lVert x_n \rVert_X$이다. 노름공간 $\mathbb{R}$에서 급수의 수렴과 합은 [[normed-space|노름공간]]의 (8)의 (iv)에 의해 실수 항의 급수의 것과 같다. $N \le N'$이면 [[finite-sums-in-a-ring|환의 유한 합]]의 (4)와 노름공간의 (1)의 (iii)에 의해
$$
\begin{aligned}
\lVert S_{N'} - S_N \rVert_X
&= \Bigl\lVert \sum_{n=m+N}^{m+N'-1} x_n \Bigr\rVert_X \\
&\le U_{N'} - U_N
\end{aligned}
$$
이다. 이것을 부분합의 차의 부등식이라 부르자.

**(1).** $(U_N)$은 수렴하므로 코시 수열이다([[cauchy-sequence-in-metric-space|거리공간의 코시 수열]]의 (3)). 양의 실수 $\varepsilon$에 대하여 $N, N' \ge M$이면 $|U_{N'} - U_N| < \varepsilon$인 자연수 $M$이 있고, 부분합의 차의 부등식에 의해 $\lVert S_{N'} - S_N \rVert_X < \varepsilon$이다. 따라서 $(S_N)$은 코시 수열이고 $X$가 완비이므로 수렴한다.

**(2).** $(S_N)$의 극한을 $s$, $(U_N)$의 극한을 $U$라 하자. $U_N$은 항이 $0$ 이상인 급수의 부분합이므로 [[comparison-test|비교 판정법]]의 (1)에 의해 $U_N \le U$이고, 노름공간의 (1)의 (iii)에 의해 $\lVert S_N \rVert_X \le U_N \le U$이다. 모든 $N$에서 $\lVert s \rVert_X \le \lVert s - S_N \rVert_X + \lVert S_N \rVert_X \le \lVert s - S_N \rVert_X + U$이고 $\lVert s - S_N \rVert_X$는 $0$으로 수렴하므로, 모든 양의 실수 $\varepsilon$에서 $\lVert s \rVert_X \le U + \varepsilon$이다. 따라서 $\lVert s \rVert_X \le U$이다([[order-properties-of-reals|실수의 순서의 성질]]의 (9)). $l \ge m$이면 노름공간의 (8)의 (iii)을 $x_n$과 $\lVert x_n \rVert_X$에 써서, $n \ge l + 1$에서 정해진 두 급수가 수렴하고 $s - \sum_{n=m}^{l} x_n = \sum_{n=l+1}^{\infty} x_n$이라는 것을 얻는다. 여기에 첫 부등식을 쓴다.

**(3).** 모든 자연수 $j$에서 $0 \le \lVert x_{m+j-1} \rVert_X \le M_{m+j-1}$이므로 비교 판정법의 (2)에서 나온다. $M_n = M q^{n-m}$이면 $j$번째 항은 $M q^{j-1}$이고, 이 급수는 [[geometric-series|등비급수]]의 (2)에 의해 $M(1 - q)^{-1}$로 수렴한다.

**(4).** $(x_n)$을 $X$의 코시 수열이라 하자. 자연수 $k$에 대하여, $n, n' \ge p$인 모든 자연수 $n$, $n'$에서 $\lVert x_n - x_{n'} \rVert_X \le 2^{-k}$인 자연수 $p$ 전체의 집합을 $P_k$라 하자. $P_k$는 공집합이 아니고, $p \in P_k$이고 $p \le p'$이면 $p' \in P_k$이다. 따라서 모든 자연수 $p$에 대하여 $p < p'$이고 $p' \in P_{k+1}$인 자연수 $p'$이 있다. [[well-ordering-principle|정렬 원리]]로 $p_1$을 $P_1$의 최소 원소로, $p_{k+1}$을 $p_k < p'$이고 $p' \in P_{k+1}$인 $p'$ 가운데 가장 작은 것으로 정하면, [[recursion-theorem|재귀 정리]]에 의해 순증가하는 자연수의 열 $(p_k)$가 정해지고 모든 $k$에서 $p_k \in P_k$이다.

$y_k = x_{p_{k+1}} - x_{p_k}$로 두자. $p_k, p_{k+1} \ge p_k$이고 $p_k \in P_k$이므로 $\lVert y_k \rVert_X \le 2^{-k} = 2^{-1} (2^{-1})^{k-1}$이고, (3)에 의해 $y_k$의 급수는 절대수렴한다. 가정에 의해 $y_k$의 급수는 수렴한다. 그 합을 $s$라 하자. 환의 유한 합의 (6)의 (vi)에 의해 $N$번째 부분합은 $x_{p_{N+1}} - x_{p_1}$이므로, 노름공간의 (3)의 (ii)에 의해 $N$번째 항이 $x_{p_{N+1}}$인 수열은 $s + x_{p_1}$로 수렴한다. 이것은 $(x_n)$의 부분수열이고, [[cauchy-subsequence-and-limit|코시 수열의 부분수열과 극한]]의 (2)에 의해 $(x_n)$은 $s + x_{p_1}$로 수렴한다. 따라서 $X$는 완비이다. 마지막 문장은 이것과 (1)이다.
:::

## 예시와 반례

:::example[평면에서 꺾어 걷기]
$\mathbb{R}^2$에 표준내적의 노름을 주고, 정수 $k \ge 0$에서 $x_{2k} = (4^{-k}, 0)$, $x_{2k+1} = (0, 2^{-1} 4^{-k})$라 합시다. $\lVert x_n \rVert = 2^{-n}$이므로 급수는 절대수렴하고 걸은 길이의 합은 $2$입니다. $\mathbb{R}^2$는 바나흐 공간이므로 급수가 수렴하고, 좌표마다 더하면 합은 $(4/3, 2/3)$입니다. 그 노름은 $\sqrt{20}/3$으로 $2$보다 작습니다. 방향이 꺾이므로 (2)의 첫 부등식에서 등호가 성립하지 않습니다.
:::

:::counterexample[합이 공간 밖에 있는 급수]
$W$를 어떤 번호 뒤의 항이 모두 $0$인 실수열 전체의 벡터공간이라 하고 $\lVert w \rVert_W = \sup\{|w(k)| : k \in \mathbb{N}\}$으로 둡시다. $n$번째 항만 $2^{-n}$이고 나머지가 $0$인 수열을 $x_n$이라 하면 $\lVert x_n \rVert_W = 2^{-n}$이므로 $x_n$의 급수는 절대수렴합니다. 급수가 $w \in W$로 수렴한다고 합시다. $N \ge k$이면 $N$번째 부분합 $S_N$의 $k$번째 항은 $2^{-k}$이므로 $|w(k) - 2^{-k}| \le \lVert w - S_N \rVert_W$이고, 오른쪽이 $0$으로 수렴하므로 $w(k) = 2^{-k} \ne 0$입니다. 모든 $k$에서 그러하므로 $w \in W$와 어긋납니다. (1)에서 완비라는 가정을 뺄 수 없습니다.
:::

:::counterexample[부호를 번갈아 붙인 조화급수의 벡터]
$X$가 $0_X$가 아닌 벡터 $v$를 갖는 노름공간이라 하고 자연수 $n$에서 $x_n = (-1)^{n} n^{-1} v$로 둡시다. 실수 $(-1)^n n^{-1}$의 급수는 수렴하고, $x_n$의 부분합은 그 실수의 부분합을 $v$에 곱한 것이므로 $x_n$의 급수는 수렴합니다. 그러나 $\lVert x_n \rVert_X = n^{-1} \lVert v \rVert_X$의 급수는 조화급수의 양의 상수배이므로 발산하고, $x_n$의 급수는 절대수렴하지 않습니다.
:::

## 확인 질문

:::check[완비인 노름공간 $X$에서 모든 자연수 $n$에 대하여 $\lVert x_n \rVert_X \le n^{-2}$이면 $x_n$의 급수는 수렴하는가? $\lVert x_n \rVert_X \le n^{-1}$이기만 하면 어떤가?]
첫 경우에는 수렴합니다. $n^{-2}$의 급수가 수렴하므로 (3)에 의해 절대수렴하고 (1)을 쓰면 됩니다. 둘째 경우에는 수렴하지 않을 수 있습니다. $X \ne \{0_X\}$이면 단위벡터 $u$를 잡아 $x_n = n^{-1} u$로 두면 됩니다. $N$번째 부분합의 노름은 $1 + 1/2 + \cdots + 1/N$이고 유계가 아니므로 부분합 수열은 수렴하지 않습니다.
:::

:::check[(2)의 첫 부등식에서 등호가 성립하는 급수의 예를 들어라.]
한 방향으로만 걸으면 됩니다. $v \in X$와 $0$ 이상인 실수 $t_n$으로 $x_n = t_n v$이고 $t_n$의 급수가 $t$로 수렴하면, 합은 $tv$이고 그 노름은 $t \lVert v \rVert_X$입니다. 노름의 급수의 합도 $t \lVert v \rVert_X$입니다.
:::
