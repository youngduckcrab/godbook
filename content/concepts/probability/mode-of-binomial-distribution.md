---
title: 이항분포의 최빈값
title_en: Mode of the Binomial Distribution
aliases: [이항분포의 가운데 항, 이항확률이 가장 큰 곳, 최빈값, mode of the binomial distribution, central term of the binomial distribution, most probable number of successes]
kind: theorem
field: probability
msc: ["60E05", "05A10"]
level: undergrad
summary: 이웃한 두 이항확률이 j q b(j) = (n − j + 1) p b(j − 1) 로 이어진다는 것에서, 0 < p < 1 이면 이항확률이 j ≤ (n + 1)p 까지 늘고 그 뒤로 줄어든다는 것을 보이고, 가장 큰 확률이 m = ⌊(n + 1)p⌋ 에서(그리고 (n + 1)p 가 정수이면 m − 1 에서도) 나온다는 것과 m = np + δ, −q < δ ≤ p 를 증명한다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, binomial-coefficient, binomial-distribution, floor-function]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "3.2절 Combinations, 연습문제 7, 8, 13 (p.114); 소절 Binomial Probabilities 의 b(3, p, j) 식 (p.97, prob.txt 줄 4996–5005)과 Figure 3.5 앞 문단 (p.99, 줄 5085–5092); 소절 Binomial Probabilities 의 Example 3.9 뒤 문단과 Table 3.8 (p.98–99); 소절 Hypothesis Testing 의 Example 3.11 (p.102); 5.1절 Important Distributions, 연습문제 23 (p.200); 5.2절 Important Densities, 연습문제 24 (p.222); 9.1절 Central Limit Theorem for Bernoulli Trials, 소절 Standardized Sums 앞 문단 (p.326)"
    checked: original
    note: "출처 3.2절 연습문제 7(p.114)은 j ≥ 1 에서 b(n, p, j) = (p/q)((n − j + 1)/j)·b(n, p, j − 1) 을 보이고, 이웃한 비를 보아 b(n, p, j) 를 가장 크게 하는 j 의 값을 구하라고 한다. 이 항목의 (1)은 그 등식을 q 로 나누지 않은 꼴(그래서 p = 0, 1 에서도 성립한다)이고, (2), (3)이 그 물음의 답이다. 연습문제 8(p.114)은 주사위를 30번 던질 때 6이 정확히 5번 나올 확률과 가장 나올 법한 횟수를 묻고, 예시 '주사위를 $30$번 던질 때 $6$이 나오는 횟수'가 뒤의 답을 (3)으로 구하며 앞의 확률 b_{30,1/6}(5) 도 계산한다. 연습문제 13(p.114)은 원소가 2n 개인 집합에서 원소가 n 개인 부분집합이 가장 많다는 것을 보이라고 하는데, 이것은 (3)의 (i)을 시행 2n 번, p = 1/2 에 쓴 것과 같은 결론이다((2n + 1)/2 가 정수가 아니어서 최빈값은 n 하나이다). 출처는 n = 100, p = 1/2 의 표 Table 3.8(p.99)을 보이고 앞면이 정확히 50번 나오는 것이 'the most likely outcome' 이라고 적는다(p.98). Example 3.11(p.102)은 p = .6 에서 'the most probable value np = .6n' 이라고 적는다. 이 항목의 (4)에 의해 최빈값은 np 와의 차가 1 보다 작은 정수이고, np 가 정수이면 np 이다. 5.1절 연습문제 23(p.200)은 포아송 분포에 대해 같은 물음(가장 가능성 높은 값과 그것이 둘이 되는 조건)을 이웃한 확률의 비로 풀라고 한다. 3.2절의 Figure 3.5 앞 문단(p.99)과 9.1절(p.326)은 이항분포의 그림에서 가장 큰 값이 np 근처에 나타나고 n 이 커지면 그 값이 작아진다고 적는다. 반례 '$np$에 가장 가까운 정수가 최빈값이 아닌 $n = 3$, $p = 4/5$'의 두 확률은 출처가 3.2절에서 나무 그림으로 적는 b(3, p, 2) = 3p²q, b(3, p, 3) = p³ 에 p = 4/5 를 넣은 것이다(p.97). 출처는 낱말 'mode' 를 5.2절 연습문제 24(p.222)에서 밀도함수를 가진 확률변수에 대해 정의한다."
  - ref: cerf-revisiting-de-moivre-laplace
    loc: "3절 de Moivre–Laplace theorem 의 첫 문단 (p.13, cerf.txt 줄 806–811), 식 (70)–(72) (p.13–14); 2.4절 The case of odd integers (p.9, 줄 502–504)"
    checked: original
    note: "출처 3절(p.13)은 Feller 의 책 VII.3절을 따른다고 밝히고, 이항분포 B(n, p) 의 가운데 항(central term)의 번호 m 을 m = np + δ, −q < δ ≤ p 인 유일한 정수로 정의한다. 이 항목의 (4)가 같은 범위를 보이고, (3)이 그 m 에서 확률이 가장 크다는 것을 증명한다(출처는 m 을 정의할 뿐 그 자리의 확률이 가장 크다는 것을 진술하지 않는다). 출처의 식 (70)–(72)는 이항계수 C(n, m + j) 를 C(n, m) 과 분수의 곱으로 적고 (p/q)^j 를 곱해 이웃한 비의 곱 π(j) 로 쓰는데, 이 항목의 (1)을 j 번 쓴 것과 같은 계산이다. 출처 p.9 는 시행 횟수가 2n + 1 인 대칭 이항분포를 다루며 가운데 항이 둘이라고 적는데(그 문장에는 'when n is even' 이라는 조건이 붙어 있다), 시행 횟수 2n + 1 과 p = 1/2 에서는 (2n + 2)/2 = n + 1 이 정수이므로 이 항목의 (3)의 (ii)에 의해 늘 n 과 n + 1 이 최빈값이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 최빈값 판정과 로그 어림의 상수를 수치로 확인"
updated: 2026-12-17
---

:::statement
이항분포 $b_{n,p}$는 [[binomial-distribution|베르누이 분포와 이항분포]]의 것이고, 이항계수 $C(n, j)$는 [[binomial-coefficient|이항계수]]의 것이며 실수로 본다. 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다. 거듭제곱 $a^j$($a^0 = 1$)는 [[power-of-a-real-number]]의 것이다.

$n$을 자연수, $p$를 실수라 하고 $q = 1 - p$로 두자.

1. (이웃한 두 확률) $0 \le p \le 1$이면 $1 \le j \le n$인 모든 정수 $j$에서
   $$
   \begin{aligned}
   &j\,q\,b_{n,p}(j) \\
   &\quad = (n - j + 1)\,p\,b_{n,p}(j - 1)
   \end{aligned}
   $$
   이다.

아래 (2)–(4)에서는 $0 < p < 1$이다.

2. (늘어나는 곳과 줄어드는 곳) $0 \le j \le n$인 모든 정수 $j$에서 $0 < b_{n,p}(j)$이다. $1 \le j \le n$인 정수 $j$에서, $b_{n,p}(j - 1) \le b_{n,p}(j)$인 것은 정확히 $j \le (n + 1)p$일 때이고, $b_{n,p}(j - 1) = b_{n,p}(j)$인 것은 정확히 $j = (n + 1)p$일 때이다.
3. (가장 큰 확률) $m = \lfloor (n + 1)p \rfloor$로 두면 $0 \le m \le n$이고, $0 \le j \le n$인 모든 정수 $j$에서 $b_{n,p}(j) \le b_{n,p}(m)$이다. $b_{n,p}(j) = b_{n,p}(m)$인 정수 $j$($0 \le j \le n$)를 이항분포 $b_{n,p}$의 **최빈값**(mode)이라 한다. 최빈값은
   - (i) $(n + 1)p$가 정수가 아니면 $m$ 하나뿐이고,
   - (ii) $(n + 1)p$가 정수이면 $(n + 1)p = m$, $1 \le m$이고, 최빈값은 $m - 1$과 $m$ 둘이다.
4. (최빈값과 $np$) $\delta = m - np$로 두면 $-q < \delta \le p$이고, 따라서 $|m - np| < 1$이다. (3)의 (ii)의 경우에는 $\delta = p$이고 $m - 1 - np = -q$이다. 따라서 모든 최빈값 $j$에서 $|j - np| < 1$이다. 특히 $np$가 정수이면 $m = np$이고 $m$이 하나뿐인 최빈값이다.
:::

:::english
The binomial distribution $b_{n,p}$ is as in the entry on Bernoulli and binomial distributions, the binomial coefficient $C(n, j)$ is as in its entry and is regarded as a real number, and the floor $\lfloor x \rfloor$ is as in the entry on the floor function. Powers $a^j$ ($a^0 = 1$) are as in the entry on powers of a real number.

Let $n$ be a natural number and $p$ a real number, and put $q = 1 - p$.

1. (Two neighbouring probabilities) If $0 \le p \le 1$, then for every integer $j$ with $1 \le j \le n$,
   $$
   \begin{aligned}
   &j\,q\,b_{n,p}(j) \\
   &\quad = (n - j + 1)\,p\,b_{n,p}(j - 1).
   \end{aligned}
   $$

In (2)–(4) below, $0 < p < 1$.

2. (Where it increases and where it decreases) For every integer $j$ with $0 \le j \le n$, $0 < b_{n,p}(j)$. For an integer $j$ with $1 \le j \le n$, $b_{n,p}(j - 1) \le b_{n,p}(j)$ exactly when $j \le (n + 1)p$, and $b_{n,p}(j - 1) = b_{n,p}(j)$ exactly when $j = (n + 1)p$.
3. (The largest probability) Put $m = \lfloor (n + 1)p \rfloor$. Then $0 \le m \le n$, and $b_{n,p}(j) \le b_{n,p}(m)$ for every integer $j$ with $0 \le j \le n$. An integer $j$ ($0 \le j \le n$) with $b_{n,p}(j) = b_{n,p}(m)$ is called a **mode** of the binomial distribution $b_{n,p}$. The modes are
   - (i) $m$ alone, if $(n + 1)p$ is not an integer, and
   - (ii) the two numbers $m - 1$ and $m$, if $(n + 1)p$ is an integer; in that case $(n + 1)p = m$ and $1 \le m$.
4. (Modes and $np$) Put $\delta = m - np$. Then $-q < \delta \le p$, and hence $|m - np| < 1$. In case (ii) of (3), $\delta = p$ and $m - 1 - np = -q$. Hence $|j - np| < 1$ for every mode $j$. In particular, if $np$ is an integer, then $m = np$ and $m$ is the only mode.
:::

## 직관

이항확률을 $j = 0, 1, \dots, n$ 순서로 늘어놓으면, 한 칸 옮길 때마다 곱해지는 수가 (1)에서 나옵니다. $b_{n,p}(j)$는 $b_{n,p}(j - 1)$에 $(n - j + 1)p/(jq)$를 곱한 것입니다. $0 < p < 1$이면 이 곱하는 수는 $j$가 커질수록 작아지므로, 그것이 $1$ 이상인 동안은 확률이 줄지 않고, $1$ 아래로 내려간 뒤로는 줄기만 합니다. 곱하는 수가 $1$ 이상인 것은 $jq \le (n - j + 1)p$일 때이고, 양쪽에 $jp$를 더하면 $j \le (n + 1)p$가 됩니다. 그래서 꼭대기는 $(n + 1)p$ 이하인 가장 큰 정수 $m$입니다. $(n + 1)p < 1$이면 곱하는 수가 처음부터 $1$ 아래이고 꼭대기는 $m = 0$입니다.

곱하는 수가 정확히 $1$인 칸이 있으면 꼭대기가 두 칸에 걸칩니다. 이것은 $(n + 1)p$가 정수일 때이고, 공정한 동전을 홀수 번 던지는 경우가 그렇습니다. $5$번 던지면 앞면이 $2$번일 확률과 $3$번일 확률이 같고 둘 다 가장 큽니다.

꼭대기 $m$은 기댓값 $np$에서 $1$보다 덜 떨어져 있습니다. 다만 $np$에 가장 가까운 정수가 꼭대기라는 뜻은 아닙니다. $m$은 $np$에서 왼쪽으로는 $q$ 미만, 오른쪽으로는 $p$ 이하만큼 떨어질 수 있으므로, $p$가 $1/2$보다 크면 $np$보다 반 넘게 오른쪽에 있을 수 있습니다(아래 반례).

## 증명

:::idea
(1)은 이항계수의 흡수 등식과 대칭에서 나오는 $j\,C(n, j) = (n - j + 1)\,C(n, j - 1)$이다. (2)는 (1)의 양쪽을 양수 $b_{n,p}(j - 1)$로 견주는 것이고, (3)은 (2)를 $m$의 양쪽에서 거듭 쓴 것이다.
:::

:::proof
실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]의 것이다. 이항계수의 번호는 [[binomial-coefficient|이항계수]]의 것이고, 거듭제곱의 번호는 [[power-of-a-real-number]]의 것이다.

**(1)의 증명.** $1 \le j \le n$이므로 $n \ge 1$이다. 이항계수의 (4)를 $k = j$에 쓰면 $j\,C(n, j) = n\,C(n - 1, j - 1)$이다. 이항계수의 (3)에 의해 $C(n, j - 1) = C(n, n - j + 1)$이고, 이항계수의 (4)를 $k = n - j + 1$에 쓰면 $(n - j + 1)\,C(n, n - j + 1) = n\,C(n - 1, n - j)$이며, 이항계수의 (3)을 $n - 1$에 쓰면 $C(n - 1, n - j) = C(n - 1, j - 1)$이다. 따라서
$$
\begin{aligned}
&(n - j + 1)\,C(n, j - 1) \\
&\quad = n\,C(n - 1, j - 1) = j\,C(n, j)
\end{aligned}
$$
이다. $j - 1$과 $n - j$는 $0$ 이상인 정수이므로 거듭제곱의 (1)과 (2)의 (i)에 의해 $p\,p^{j-1} = p^j$이고 $q^{n-j}\,q = q^{n-j+1}$이다. 따라서
$$
\begin{aligned}
&j\,q\,b_{n,p}(j) \\
&\quad = j\,C(n, j)\,p^j\,q^{n-j+1}, \\
&(n - j + 1)\,p\,b_{n,p}(j - 1) \\
&\quad = (n - j + 1)\,C(n, j - 1) \\
&\qquad \cdot p^j\,q^{n-j+1}
\end{aligned}
$$
이고, 위의 등식에 의해 두 수는 같다.

**(2)의 증명.** $0 < p < 1$이므로 $0 < p$이고 $0 < q$이다. $0 \le j \le n$이면 이항계수의 (2)에 의해 $C(n, j)$는 자연수이므로 양수이고, 거듭제곱의 (6)의 (i)에 의해 $0 < p^j$, $0 < q^{n-j}$이다. 따라서 세 수의 곱 $b_{n,p}(j)$는 양수이다.

$1 \le j \le n$이라 하자. $jq$는 양수이므로 $b_{n,p}(j - 1) \le b_{n,p}(j)$인 것은 정확히 $jq\,b_{n,p}(j - 1) \le jq\,b_{n,p}(j)$일 때이고, (1)에 의해 오른쪽은 $(n - j + 1)\,p\,b_{n,p}(j - 1)$이다. $b_{n,p}(j - 1)$은 양수이므로 이것은 정확히 $jq \le (n - j + 1)p$일 때이다. $jq = j - jp$이고 $(n - j + 1)p = (n + 1)p - jp$이므로, 양쪽에 $jp$를 더하면 이것은 정확히 $j \le (n + 1)p$일 때이다. 같은 계산을 $=$로 하면 $b_{n,p}(j - 1) = b_{n,p}(j)$인 것은 정확히 $j = (n + 1)p$일 때이다.

**(3)의 증명.** $0 < p < 1$이고 $0 < n + 1$이므로 $0 < (n + 1)p < n + 1$이다. 바닥 함수의 (1)의 (i)을 정수 $0$에 쓰면 $0 \le (n + 1)p$에서 $0 \le m$이고, 바닥 함수의 (1)의 (ii)를 정수 $n + 1$에 쓰면 $(n + 1)p < n + 1$에서 $m < n + 1$, 곧 $m \le n$이다. 또 바닥 함수의 (1)에 의해
$$
m \le (n + 1)p < m + 1
$$
이다.

$1 \le i \le m$인 정수 $i$에서는 $i \le m \le (n + 1)p$이므로 (2)에 의해 $b_{n,p}(i - 1) \le b_{n,p}(i)$이다. $m + 1 \le i \le n$인 정수 $i$에서는 $(n + 1)p < m + 1 \le i$이므로 (2)에 의해 $b_{n,p}(i - 1) \le b_{n,p}(i)$가 아니고, 곧 $b_{n,p}(i) < b_{n,p}(i - 1)$이다. 앞의 것을 $i = m, m - 1, \dots, j + 1$에 차례로 쓰면($m - j$에 대한 귀납) $0 \le j \le m$에서 $b_{n,p}(j) \le b_{n,p}(m)$이고, 뒤의 것을 $i = m + 1, \dots, j$에 차례로 쓰면($j - m$에 대한 귀납) $m < j \le n$에서 $b_{n,p}(j) < b_{n,p}(m)$이다. 따라서 $0 \le j \le n$인 모든 $j$에서 $b_{n,p}(j) \le b_{n,p}(m)$이고, $m$보다 큰 $j$는 최빈값이 아니다.

$j < m$인 최빈값 $j$가 있다고 하자. $b_{n,p}(j) \le b_{n,p}(j + 1) \le \cdots \le b_{n,p}(m)$의 양 끝이 같으므로 사이의 부등식이 모두 등식이고, 특히 $b_{n,p}(m - 1) = b_{n,p}(m)$이다. (2)에 의해 $m = (n + 1)p$이다. $j \le m - 2$였다면 $b_{n,p}(m - 2) = b_{n,p}(m - 1)$이기도 하여 (2)에 의해 $m - 1 = (n + 1)p = m$이 되므로 모순이다. 따라서 $j = m - 1$이고 $(n + 1)p = m$은 정수이다.

(i) $(n + 1)p$가 정수가 아니면 위의 단락에 의해 $j < m$인 최빈값이 없으므로 최빈값은 $m$ 하나뿐이다.

(ii) $(n + 1)p$가 정수이면 바닥 함수의 (3)에 의해 $\lfloor (n + 1)p \rfloor = (n + 1)p$, 곧 $m = (n + 1)p$이고, $0 < (n + 1)p$이므로 $1 \le m$이다. (2)를 $j = m$에 쓰면 $b_{n,p}(m - 1) = b_{n,p}(m)$이므로 $m - 1$도 최빈값이다. 위의 단락에 의해 $m - 1$보다 작은 최빈값은 없다.

**(4)의 증명.** $m \le (n + 1)p = np + p$이므로 $\delta = m - np \le p$이다. $(n + 1)p < m + 1$이므로 $np - q = np + p - 1 < m$이고, 곧 $-q < \delta$이다. $0 < p < 1$이므로 $-1 < -q$이고 $p < 1$이어서 $-1 < \delta < 1$, 곧 [[absolute-value]]의 (7)에 의해 $|m - np| < 1$이다. (3)의 (ii)의 경우에는 $m = (n + 1)p$이므로 $\delta = p$이고 $m - 1 - np = p - 1 = -q$이며, $|-q| = q < 1$이다. 따라서 (3)에 의해 모든 최빈값 $j$에서 $|j - np| < 1$이다. $np$가 정수이면 $m - np$는 절댓값이 $1$보다 작은 정수이므로 $0$이고, 곧 $m = np$이다. 이때 $m - 1 - np = -1$이고 이것의 절댓값은 $1$이므로, 방금 보인 것에 의해 $m - 1$은 최빈값이 아니고 $m$이 하나뿐인 최빈값이다.
:::

## 예시와 반례

:::example[공정한 동전을 $5$번 던질 때 앞면의 횟수]
$n = 5$, $p = 1/2$이면 $b_{5,1/2}(j) = C(5, j)/32$이고, $j = 0, 1, \dots, 5$에서 차례로
$$
\frac{1}{32},\ \frac{5}{32},\ \frac{10}{32},\ \frac{10}{32},\ \frac{5}{32},\ \frac{1}{32}
$$
입니다. $(n + 1)p = 3$은 정수이므로 (3)의 (ii)에 의해 $m = 3$이고 최빈값은 $2$와 $3$입니다. 표에서도 두 값이 $10/32$로 같고 가장 큽니다. $np = 5/2$이므로 $\delta = 3 - 5/2 = 1/2 = p$이고, $m - 1 - np = -1/2 = -q$입니다.
:::

:::example[주사위를 $30$번 던질 때 $6$이 나오는 횟수]
$n = 30$, $p = 1/6$이면 $(n + 1)p = 31/6$이고 정수가 아니므로 (3)의 (i)에 의해 최빈값은 $m = \lfloor 31/6 \rfloor = 5$ 하나입니다. 이 경우 $np = 5$가 정수이므로 (4)로도 $m = 5$를 바로 얻습니다. 값을 계산하면
$$
\begin{aligned}
b_{30,1/6}(4) &= 0.18471\ldots, \\
b_{30,1/6}(5) &= 0.19210\ldots, \\
b_{30,1/6}(6) &= 0.16009\ldots
\end{aligned}
$$
입니다. 가장 큰 값도 $0.2$에 못 미칩니다. 가장 나올 법한 횟수라도 그 횟수가 나올 확률은 작습니다.
:::

:::example[가장 큰 확률이 $j = 0$에서 나오는 $n = 5$, $p = 1/10$]
$(n + 1)p = 3/5$이므로 $m = 0$입니다. (2)에 의해 $j \ge 1$이면 $j > 3/5$이어서 $b_{5,1/10}(j) < b_{5,1/10}(j - 1)$이고, 확률은 처음부터 줄기만 합니다. 실제로 $b_{5,1/10}(0) = 0.59049$, $b_{5,1/10}(1) = 0.32805$, $b_{5,1/10}(2) = 0.0729$입니다. $np = 1/2$이고 $\delta = -1/2$은 $-q = -9/10$보다 큽니다.
:::

:::counterexample[$np$에 가장 가까운 정수가 최빈값이 아닌 $n = 3$, $p = 4/5$]
$np = 12/5 = 2.4$에 가장 가까운 정수는 $2$입니다. 그런데 $(n + 1)p = 16/5$이므로 $m = 3$이고, (3)의 (i)에 의해 최빈값은 $3$ 하나입니다. 실제로
$$
b_{3,4/5}(2) = \frac{48}{125}, \qquad b_{3,4/5}(3) = \frac{64}{125}
$$
입니다. $\delta = 3 - 12/5 = 3/5$는 $p = 4/5$ 이하이지만 $1/2$보다 큽니다. (4)가 보장하는 것은 $|m - np| < 1$까지이고, "$np$를 반올림한 정수가 최빈값"은 이 예에서 틀립니다.
:::

## 역사와 맥락

Grinstead 와 Snell 은 공정한 동전을 $100$번 던질 때의 표를 보이며 앞면이 정확히 $50$번 나오는 것이 가장 가능성 높은 결과이지만 그 확률이 $0.08$ 정도에 그친다고 적고, 이웃한 확률의 비를 보아 가장 큰 확률을 찾는 일을 연습문제로 남깁니다(3.2절). Cerf 는 Feller 의 책을 따라 이항분포의 가운데 항의 번호를 $m = np + \delta$, $-q < \delta \le p$인 정수로 정하고, 드무아브르–라플라스 정리의 계산을 그 항에서 시작합니다.

## 확인 질문

:::check[$n = 99$, $p = 1/4$에서 최빈값은 무엇인가?]
$(n + 1)p = 25$는 정수이므로 (3)의 (ii)에 의해 최빈값은 $24$와 $25$ 둘이고 $b_{99,1/4}(24) = b_{99,1/4}(25)$입니다. $np = 24.75$이므로 $|24 - np| = 3/4 = q$, $|25 - np| = 1/4 = p$로 둘 다 $1$보다 작습니다.
:::

:::check[(1)의 등식에서 양쪽을 $q$로 나눈 꼴은 언제 쓸 수 있는가?]
$q \ne 0$, 곧 $p \ne 1$일 때입니다. $p = 1$이면 (1)의 왼쪽은 $0$이고, 오른쪽도 $1 \le j \le n$에서 $j - 1 \le n - 1$이어서 $b_{n,1}(j - 1) = 0$이므로 $0$입니다. 등식은 성립하지만 $b_{n,1}(j)$를 $b_{n,1}(j - 1)$로 나타내는 데는 쓸 수 없습니다. 실제로 $b_{n,1}(n) = 1$인데 $b_{n,1}(n - 1) = 0$입니다.
:::
