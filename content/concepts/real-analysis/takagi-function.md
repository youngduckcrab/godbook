---
title: 타카기 함수
title_en: The Takagi Function
aliases: [다카기 함수, 블랑망제 함수, Takagi function, blancmange function]
kind: theorem
field: real-analysis
msc: ["26A27"]
level: undergrad
summary: "가장 가까운 정수까지의 거리를 절반씩 줄여 겹쳐 더한 타카기 함수가 연속이면서 어느 점에서도 미분가능하지 않다는 것을 증명하고, 이진 구간에서의 기울기와 두 점에서의 값의 차를 어림한다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, interval, archimedean-property, well-ordering-principle, bernoulli-inequality, power-of-a-real-number, floor-function, function-composition, finite-sum-of-reals, linearity-and-order-of-finite-sums, series-indexed-from-zero, sum-of-a-series, series-of-functions, weierstrass-m-test, termwise-continuity-and-integration, continuous-function, lipschitz-continuity, derivative, limit-of-a-function, natural-logarithm, real-power]
proof: full
sources:
  - ref: lagarias-takagi-function
    loc: "(1.1) (p.1), Theorem 3.2 (p.5–6), Theorem 3.3 (p.6), Theorem 4.1 (p.7), 5절 (p.9), Theorem 8.1 (p.15)"
    checked: original
    note: "출처는 이 함수를 τ 로 쓰고 구간 [0, 1] 에서 다룬다. 이 항목은 모든 실수에서 정한다. 출처의 Theorem 8.1 은 0 ≤ x ≤ x + h ≤ 1 에서 두 값의 차가 2h·log₂(1/h) 이하라고 적는데, 이 부등식은 h 가 1 에 가까우면 성립하지 않는다. x = 0, h = 0.9 이면 두 값의 차는 0.3667 이고 2h·log₂(1/h) 는 0.2736 이다. 이 항목의 (5)는 h·(log₂(1/h) + 2) 로 누른다. (3)은 Theorem 3.3 의 (1)과 (3)에, 예시 '가장 큰 값'은 이웃한 두 항씩 묶는 Theorem 3.2 의 증명에 해당한다. 예시 '0 의 오른쪽에서 커지는 기울기'의 값은 Theorem 8.1 바로 뒤에 있다. 반례 '2 의 거듭제곱 대신 4 의 거듭제곱으로 나누기'는 출처의 5절이 텐트 함수의 반복으로 적는 x(1 − x)의 식과 같은 종류이다."
  - ref: allaart-kawamura-takagi
    loc: "2.1절, Theorem 2.1 (p.8)"
    checked: original
    note: "(4)의 증명은 출처가 빌링슬리의 것으로 소개하는 증명과 같은 길을 따른다. 한 점을 사이에 둔 이진 구간의 기울기를 보는 것이다. 출처는 그 기울기를 부호의 합으로 쓰고, 이 항목은 이웃한 두 단계의 기울기가 꼭 1 만큼 다르다는 (3)을 쓴다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
바닥 $\lfloor t \rfloor$는 [[floor-function|바닥 함수]], $\sum_{k=0}^{\infty}$와 $\sum_{k=0}^{n-1}$은 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]], 연속함수와 미분가능은 [[continuous-function|연속함수]]와 [[derivative|미분계수와 도함수]], $\ln$은 [[natural-logarithm]]의 것이다. 양의 실수 $a$에 대하여 $\log_2 a = \dfrac{\ln a}{\ln 2}$로 쓴다.

**가장 가까운 정수까지의 거리.** 실수 $t$에 대하여 $s = t - \lfloor t \rfloor$로 두고 $\delta_{\mathbb{Z}}(t) = \min\{s, 1 - s\}$로 정한다.

**타카기 함수.** 실수 $x$와 $0$ 이상인 정수 $n$에 대하여
$$
\begin{aligned}
\operatorname{tak}(x) &= \sum_{k=0}^{\infty} \frac{\delta_{\mathbb{Z}}(2^k x)}{2^k}, \\
\operatorname{tak}_n(x) &= \sum_{k=0}^{n-1} \frac{\delta_{\mathbb{Z}}(2^k x)}{2^k}
\end{aligned}
$$
로 정한다. $\operatorname{tak}_0$은 값이 $0$인 상수함수이다. 함수 $\operatorname{tak} : \mathbb{R} \to \mathbb{R}$를 **타카기 함수**(Takagi function)라 한다.

1. (톱니와 연속)
   - (i) $m$이 정수이면, $m \le t \le m + \frac{1}{2}$에서 $\delta_{\mathbb{Z}}(t) = t - m$이고 $m + \frac{1}{2} \le t \le m + 1$에서 $\delta_{\mathbb{Z}}(t) = m + 1 - t$이다. 모든 실수 $s$, $t$에서 $0 \le \delta_{\mathbb{Z}}(t) \le \frac{1}{2}$, $\delta_{\mathbb{Z}}(t + 1) = \delta_{\mathbb{Z}}(t) = \delta_{\mathbb{Z}}(-t)$이고 $|\delta_{\mathbb{Z}}(s) - \delta_{\mathbb{Z}}(t)| \le |s - t|$이다.
   - (ii) $\operatorname{tak}(x)$의 급수는 모든 실수 $x$에서 수렴하고, $\operatorname{tak}$은 연속함수이며 $0 \le \operatorname{tak}(x) \le 1$이다. $\operatorname{tak}(x + 1) = \operatorname{tak}(x) = \operatorname{tak}(-x)$이고, $x$가 정수이면 $\operatorname{tak}(x) = 0$이다.
2. (작은 복사본) $0$ 이상인 모든 정수 $n$과 모든 실수 $x$에서
   $$
   \operatorname{tak}(x) = \operatorname{tak}_n(x) + \frac{\operatorname{tak}(2^n x)}{2^n}
   $$
   이다. 특히 $0 \le x \le \frac{1}{2}$이면 $\operatorname{tak}(x) = x + \frac{1}{2}\operatorname{tak}(2x)$이다.
3. (이진 구간의 기울기) $n$이 $0$ 이상인 정수이고 $j$가 정수일 때
   $$
   \begin{aligned}
   c_{n,j} = 2^n \Bigl( &\operatorname{tak}\Bigl(\frac{j + 1}{2^n}\Bigr) \\
   &- \operatorname{tak}\Bigl(\frac{j}{2^n}\Bigr) \Bigr)
   \end{aligned}
   $$
   로 두자. $c_{n,j}$는 $|c_{n,j}| \le n$인 정수이고, $\frac{j}{2^n} \le x \le \frac{j + 1}{2^n}$이면
   $$
   \begin{aligned}
   \operatorname{tak}_n(x) &= \operatorname{tak}\Bigl(\frac{j}{2^n}\Bigr) \\
   &\qquad + c_{n,j} \Bigl(x - \frac{j}{2^n}\Bigr)
   \end{aligned}
   $$
   이다. 또 $c_{n+1,2j} = c_{n,j} + 1$이고 $c_{n+1,2j+1} = c_{n,j} - 1$이다.
4. (미분불가능) $\operatorname{tak}$은 어느 실수에서도 미분가능하지 않다.
5. (두 점의 차)
   - (i) 모든 실수 $x$, $y$와 $0$ 이상인 모든 정수 $n$에서 $|\operatorname{tak}(x) - \operatorname{tak}(y)| \le n|x - y| + 2^{-n}$이다.
   - (ii) $0 < h \le 1$이면 모든 실수 $x$에서
     $$
     \begin{aligned}
     &|\operatorname{tak}(x + h) - \operatorname{tak}(x)| \\
     &\qquad \le h\Bigl(\log_2 \frac{1}{h} + 2\Bigr)
     \end{aligned}
     $$
     이다.
:::

:::english
The floor $\lfloor t \rfloor$ is that of the entry on the floor function, $\sum_{k=0}^{\infty}$ and $\sum_{k=0}^{n-1}$ are those of the entry on sums of sequences indexed from zero, continuous functions and differentiability are those of the entries on continuous functions and derivatives, and $\ln$ is the natural logarithm. For a positive real number $a$ write $\log_2 a = \dfrac{\ln a}{\ln 2}$.

**Distance to the nearest integer.** For a real number $t$ put $s = t - \lfloor t \rfloor$ and define $\delta_{\mathbb{Z}}(t) = \min\{s, 1 - s\}$.

**The Takagi function.** For a real number $x$ and an integer $n \ge 0$ define
$$
\begin{aligned}
\operatorname{tak}(x) &= \sum_{k=0}^{\infty} \frac{\delta_{\mathbb{Z}}(2^k x)}{2^k}, \\
\operatorname{tak}_n(x) &= \sum_{k=0}^{n-1} \frac{\delta_{\mathbb{Z}}(2^k x)}{2^k}.
\end{aligned}
$$
Here $\operatorname{tak}_0$ is the constant function with value $0$. The function $\operatorname{tak} : \mathbb{R} \to \mathbb{R}$ is called the **Takagi function**.

1. (The sawtooth and continuity)
   - (i) If $m$ is an integer, then $\delta_{\mathbb{Z}}(t) = t - m$ for $m \le t \le m + \frac{1}{2}$ and $\delta_{\mathbb{Z}}(t) = m + 1 - t$ for $m + \frac{1}{2} \le t \le m + 1$. For all real $s$, $t$ we have $0 \le \delta_{\mathbb{Z}}(t) \le \frac{1}{2}$, $\delta_{\mathbb{Z}}(t + 1) = \delta_{\mathbb{Z}}(t) = \delta_{\mathbb{Z}}(-t)$ and $|\delta_{\mathbb{Z}}(s) - \delta_{\mathbb{Z}}(t)| \le |s - t|$.
   - (ii) The series for $\operatorname{tak}(x)$ converges for every real $x$; $\operatorname{tak}$ is a continuous function and $0 \le \operatorname{tak}(x) \le 1$. Moreover $\operatorname{tak}(x + 1) = \operatorname{tak}(x) = \operatorname{tak}(-x)$, and $\operatorname{tak}(x) = 0$ if $x$ is an integer.
2. (Small copies) For every integer $n \ge 0$ and every real $x$,
   $$
   \operatorname{tak}(x) = \operatorname{tak}_n(x) + \frac{\operatorname{tak}(2^n x)}{2^n}.
   $$
   In particular $\operatorname{tak}(x) = x + \frac{1}{2}\operatorname{tak}(2x)$ for $0 \le x \le \frac{1}{2}$.
3. (Slopes on dyadic intervals) For an integer $n \ge 0$ and an integer $j$ put
   $$
   \begin{aligned}
   c_{n,j} = 2^n \Bigl( &\operatorname{tak}\Bigl(\frac{j + 1}{2^n}\Bigr) \\
   &- \operatorname{tak}\Bigl(\frac{j}{2^n}\Bigr) \Bigr).
   \end{aligned}
   $$
   Then $c_{n,j}$ is an integer with $|c_{n,j}| \le n$, and for $\frac{j}{2^n} \le x \le \frac{j + 1}{2^n}$
   $$
   \begin{aligned}
   \operatorname{tak}_n(x) &= \operatorname{tak}\Bigl(\frac{j}{2^n}\Bigr) \\
   &\qquad + c_{n,j} \Bigl(x - \frac{j}{2^n}\Bigr).
   \end{aligned}
   $$
   Moreover $c_{n+1,2j} = c_{n,j} + 1$ and $c_{n+1,2j+1} = c_{n,j} - 1$.
4. (Nondifferentiability) $\operatorname{tak}$ is not differentiable at any real number.
5. (Differences of values)
   - (i) For all real $x$, $y$ and every integer $n \ge 0$, $|\operatorname{tak}(x) - \operatorname{tak}(y)| \le n|x - y| + 2^{-n}$.
   - (ii) If $0 < h \le 1$, then for every real $x$
     $$
     \begin{aligned}
     &|\operatorname{tak}(x + h) - \operatorname{tak}(x)| \\
     &\qquad \le h\Bigl(\log_2 \frac{1}{h} + 2\Bigr).
     \end{aligned}
     $$
:::

## 직관

$\delta_{\mathbb{Z}}$의 그래프는 높이 $\frac{1}{2}$인 이가 줄지어 선 톱니입니다. $\frac{1}{2}\delta_{\mathbb{Z}}(2x)$의 그래프는 이것을 가로와 세로 모두 절반으로 줄인 톱니이고, 다음 것은 또 절반입니다. 타카기 함수는 이렇게 작아지는 톱니를 모두 쌓아 올린 것입니다. 이의 높이가 절반씩 줄어드니 쌓은 높이는 유한하고 그래프는 끊어지지 않습니다.

기울기는 사정이 다릅니다. 가로와 세로를 같은 비율로 줄이면 기울기는 그대로 $1$이나 $-1$입니다. 톱니를 하나 더 쌓을 때마다 그래프의 조각의 기울기가 $1$ 커지거나 $1$ 작아지고, 그 변화의 크기는 아무리 가까이 들여다보아도 줄지 않습니다. 미분가능하다면 점점 짧은 구간에서 잰 기울기가 한 수에 다가가야 하므로 그런 점은 없습니다.

길이가 $2^{-n}$인 구간에서 잰 기울기가 많아야 $n$이라는 것도 같은 그림에서 읽힙니다. 기울기가 끝없이 커질 수는 있어도 아주 천천히 커지고, (5)의 로그가 그것을 말합니다. $\delta_{\mathbb{Z}}$는 [[cosine-inequality-for-shears|전단 사상과 코사인 부등식]]에서도 같은 기호로 쓰는 함수입니다.

## 증명

:::idea
톱니의 성질 (1)의 (i)을 먼저 확인합니다. 연속은 바이어슈트라스 판정법으로, 미분불가능은 한 점을 품은 이진 구간의 기울기가 단계마다 꼭 $1$씩 바뀐다는 것으로 얻습니다.
:::

:::hint
$k < n$이면 $x$가 $\left[\frac{j}{2^n}, \frac{j + 1}{2^n}\right]$을 움직일 때 $2^k x$는 $\frac{1}{2}$의 배수를 안쪽에 품을 수 있습니까?
:::

:::hint
$x$에서 미분계수 $D$가 있다고 합시다. $u \le x < v$이고 $v - u = 2^{-n}$이면, $n$이 클 때 $\operatorname{tak}(v) - \operatorname{tak}(u)$와 $D(v - u)$의 차는 $v - u$에 견주어 얼마나 작습니까?
:::

:::proof
**1의 (i)의 증명.** $m \le t < m + 1$이면 $\lfloor t \rfloor = m$이므로 $s = t - m$이고, $s \le \frac{1}{2}$이면 $\min\{s, 1 - s\} = s$, $s \ge \frac{1}{2}$이면 $\min\{s, 1 - s\} = 1 - s$이다. $t = m + 1$이면 $\delta_{\mathbb{Z}}(t) = 0 = m + 1 - t$이다. 이것이 첫째 문장이고, $0 \le \delta_{\mathbb{Z}}(t) \le \frac{1}{2}$도 나온다.

[[floor-function|바닥 함수]]의 (2)에 의해 $t + 1 - \lfloor t + 1 \rfloor = t - \lfloor t \rfloor$이므로 $\delta_{\mathbb{Z}}(t + 1) = \delta_{\mathbb{Z}}(t)$이다. $m = \lfloor t \rfloor$라 하자. $m \le t \le m + \frac{1}{2}$이면 $-t$는 $\left[(-m - 1) + \frac{1}{2}, -m\right]$에 있으므로 첫째 문장에 의해 $\delta_{\mathbb{Z}}(-t) = -m + t = \delta_{\mathbb{Z}}(t)$이다. $m + \frac{1}{2} \le t \le m + 1$이면 $-t$는 $\left[-m - 1, (-m - 1) + \frac{1}{2}\right]$에 있으므로 $\delta_{\mathbb{Z}}(-t) = -t + m + 1 = \delta_{\mathbb{Z}}(t)$이다.

모든 정수 $k$에서 $\delta_{\mathbb{Z}}(t) \le |t - k|$이다. $k \le \lfloor t \rfloor$이면 $|t - k| \ge t - \lfloor t \rfloor = s$이고, $k \ge \lfloor t \rfloor + 1$이면 $|t - k| \ge 1 - s$이기 때문이다. 또 $k = \lfloor t \rfloor$나 $k = \lfloor t \rfloor + 1$에서 등호가 성립한다. $\delta_{\mathbb{Z}}(t) = |t - k|$인 정수 $k$를 잡으면
$$
\begin{aligned}
\delta_{\mathbb{Z}}(s) &\le |s - k| \le |s - t| + |t - k| \\
&= |s - t| + \delta_{\mathbb{Z}}(t)
\end{aligned}
$$
가 모든 실수 $s$에서 성립한다. $s$와 $t$를 바꾸어도 성립하므로 $|\delta_{\mathbb{Z}}(s) - \delta_{\mathbb{Z}}(t)| \le |s - t|$이다.

**1의 (ii)의 증명.** $f_k(x) = 2^{-k}\delta_{\mathbb{Z}}(2^k x)$로 두자. (i)에 의해 $|f_k(x) - f_k(y)| \le 2^{-k}|2^k x - 2^k y| = |x - y|$이므로 $f_k$는 [[lipschitz-continuity|립시츠 연속]]이고 연속함수이다. 또 $0 \le f_k(x) \le 2^{-k-1}$이고 $\sum_{k=0}^{\infty} 2^{-k-1} = 1$이다. [[weierstrass-m-test|바이어슈트라스 판정법]]의 (5)에 의해 급수는 모든 $x$에서 수렴하고 합은 $1$ 이하이며, $\mathbb{R}$ 위에서 고르게 수렴한다. 항이 모두 $0$ 이상이므로 합도 $0$ 이상이다. [[termwise-continuity-and-integration|항별 연속]]의 (2)와 (6)에 의해 $\operatorname{tak}$은 연속함수이다.

$2^k$은 정수이므로 $\delta_{\mathbb{Z}}(t + 1) = \delta_{\mathbb{Z}}(t)$를 거듭 쓰면 $\delta_{\mathbb{Z}}(2^k(x + 1)) = \delta_{\mathbb{Z}}(2^k x + 2^k) = \delta_{\mathbb{Z}}(2^k x)$이고, $\delta_{\mathbb{Z}}(-2^k x) = \delta_{\mathbb{Z}}(2^k x)$이다. 항마다 더하면 $\operatorname{tak}(x + 1) = \operatorname{tak}(x) = \operatorname{tak}(-x)$이다. $x$가 정수이면 $2^k x$도 정수이고 $\delta_{\mathbb{Z}}(2^k x) = 0$이므로 $\operatorname{tak}(x) = 0$이다.

**2의 증명.** $n = 0$이면 두 쪽이 같은 식이다. $n \ge 1$이면 앞의 $n$개 항을 떼고 나머지의 번호를 $k = n + i$로 옮겨
$$
\begin{aligned}
\operatorname{tak}(x) &= \operatorname{tak}_n(x) + \sum_{k=n}^{\infty} \frac{\delta_{\mathbb{Z}}(2^k x)}{2^k} \\
&= \operatorname{tak}_n(x) \\
&\quad + \frac{1}{2^n} \sum_{i=0}^{\infty} \frac{\delta_{\mathbb{Z}}(2^i \cdot 2^n x)}{2^i}
\end{aligned}
$$
를 얻는다([[series-indexed-from-zero]]의 (8)과 (9), [[sum-of-a-series]]의 (7)). 마지막 합은 $\operatorname{tak}(2^n x)$이다. $n = 1$이면 $\operatorname{tak}_1(x) = \delta_{\mathbb{Z}}(x)$이고, $0 \le x \le \frac{1}{2}$에서 이것은 $x$이다.

**3의 증명.** $I = \left[\frac{j}{2^n}, \frac{j + 1}{2^n}\right]$로 두자. $0 \le k < n$인 정수 $k$에 대하여, $x$가 $I$의 점이면 $2^{k+1}x$는 $\left[\frac{j}{q}, \frac{j + 1}{q}\right]$의 점이다. 여기서 $q = 2^{n-k-1}$은 자연수이다. $m = \left\lfloor \frac{j}{q} \right\rfloor$이면 $qm \le j < q(m + 1)$이고 세 수가 정수이므로 $j + 1 \le q(m + 1)$이다. 따라서 $m \le 2^{k+1}x \le m + 1$, 곧
$$
\frac{m}{2} \le 2^k x \le \frac{m + 1}{2}
$$
이다. (1)의 (i)에 의해 이 구간에서 $\delta_{\mathbb{Z}}$는 기울기가 $1$($m$이 짝수일 때)이나 $-1$($m$이 홀수일 때)인 일차함수이다. 그러므로 $I$에서 $2^{-k}\delta_{\mathbb{Z}}(2^k x)$는 기울기가 $1$이나 $-1$인 일차함수이다.

$n$개를 더하면 정수 $c$가 있어 $|c| \le n$이고, $I$의 모든 점 $x$에서 $\operatorname{tak}_n(x) = \operatorname{tak}_n\bigl(\frac{j}{2^n}\bigr) + c\bigl(x - \frac{j}{2^n}\bigr)$이다($n = 0$이면 $c = 0$이다). $i$가 정수이면 (2)와 (1)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{tak}\Bigl(\frac{i}{2^n}\Bigr) &= \operatorname{tak}_n\Bigl(\frac{i}{2^n}\Bigr) + \frac{\operatorname{tak}(i)}{2^n} \\
&= \operatorname{tak}_n\Bigl(\frac{i}{2^n}\Bigr)
\end{aligned}
$$
이다. $x = \frac{j + 1}{2^n}$을 넣고 $i = j$, $i = j + 1$로 쓰면 $c = c_{n,j}$이고, 처음 두 주장을 얻는다.

$\operatorname{tak}_{n+1}(x) = \operatorname{tak}_n(x) + 2^{-n}\delta_{\mathbb{Z}}(2^n x)$이다. $x$가 $I$의 왼쪽 절반 $\left[\frac{2j}{2^{n+1}}, \frac{2j + 1}{2^{n+1}}\right]$에 있으면 $j \le 2^n x \le j + \frac{1}{2}$이므로 더한 항의 기울기는 $1$이고, 오른쪽 절반에 있으면 $-1$이다. 따라서 $\operatorname{tak}_{n+1}$의 기울기는 왼쪽 절반에서 $c_{n,j} + 1$, 오른쪽 절반에서 $c_{n,j} - 1$이다. 앞 문단을 $n + 1$에 쓰면 이 두 수가 $c_{n+1,2j}$와 $c_{n+1,2j+1}$이다.

**4의 증명.** $x$가 실수이고 $\operatorname{tak}$이 $x$에서 미분가능하며 미분계수가 $D$라고 하자. 미분계수의 정의를 양수 $\frac{1}{4}$에 쓰면, 양수 $\eta$가 있어 $|y - x| < \eta$인 모든 실수 $y$에서
$$
\begin{aligned}
&|\operatorname{tak}(y) - \operatorname{tak}(x) - D(y - x)| \\
&\qquad \le \tfrac{1}{4}|y - x|
\end{aligned}
$$
이다($y = x$이면 두 쪽이 $0$이다).

[[bernoulli-inequality|베르누이 부등식]]에 의해 $2^n \ge 1 + n$이므로 $2^{-n} < \eta$인 자연수 $n$이 있다. $j = \lfloor 2^n x \rfloor$, $u = \frac{j}{2^n}$, $v = \frac{j + 1}{2^n}$로 두면 $u \le x < v$이고 $v - u = 2^{-n} < \eta$이다. 위의 부등식을 $y = v$와 $y = u$에 쓰고 빼면
$$
\begin{aligned}
&|\operatorname{tak}(v) - \operatorname{tak}(u) - D(v - u)| \\
&\qquad \le \tfrac{1}{4}(v - x) + \tfrac{1}{4}(x - u) \\
&\qquad = \tfrac{1}{4}(v - u)
\end{aligned}
$$
이고, $v - u$로 나누면 $|c_{n,j} - D| \le \frac{1}{4}$이다.

$n + 1$에도 같은 것을 쓰면 $j' = \lfloor 2^{n+1}x \rfloor$에 대하여 $|c_{n+1,j'} - D| \le \frac{1}{4}$이다. $2j \le 2^{n+1}x < 2j + 2$이므로 $j'$은 $2j$이거나 $2j + 1$이고, (3)에 의해 $|c_{n+1,j'} - c_{n,j}| = 1$이다. 그런데 $|c_{n+1,j'} - c_{n,j}| \le \frac{1}{4} + \frac{1}{4} < 1$이므로 모순이다.

**5의 증명.** (i) $\operatorname{tak}_n(x) - \operatorname{tak}_n(y)$는 (1)의 (ii)의 증명의 $f_0, \dots, f_{n-1}$의 차의 합이고 각 차의 절댓값은 $|x - y|$ 이하이므로, $|\operatorname{tak}_n(x) - \operatorname{tak}_n(y)| \le n|x - y|$이다. $\operatorname{tak}$의 값은 모두 $[0, 1]$에 있으므로 $|\operatorname{tak}(2^n x) - \operatorname{tak}(2^n y)| \le 1$이다. (2)를 $x$와 $y$에 쓰고 빼면 된다.

(ii) $2^{-n} \le h$인 $0$ 이상인 정수 $n$ 가운데 가장 작은 것을 $n$이라 하자. $n \ge 1$이면 $h < 2^{-(n-1)}$이므로 $n - 1 < \log_2 \frac{1}{h}$이고, $n = 0$이면 $h \le 1$에서 $n - 1 < 0 \le \log_2 \frac{1}{h}$이다. (i)에 의해
$$
\begin{aligned}
&|\operatorname{tak}(x + h) - \operatorname{tak}(x)| \\
&\qquad \le nh + 2^{-n} \le (n + 1)h \\
&\qquad < \Bigl(\log_2 \frac{1}{h} + 2\Bigr)h
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[가장 큰 값]
$\operatorname{tak}$의 최댓값은 $\frac{2}{3}$입니다. $0 \le t \le \frac{1}{4}$이면 $\delta_{\mathbb{Z}}(t) + \frac{1}{2}\delta_{\mathbb{Z}}(2t) = 2t \le \frac{1}{2}$이고, $\frac{1}{4} \le t \le \frac{1}{2}$이면 $\delta_{\mathbb{Z}}(t) + \frac{1}{2}\delta_{\mathbb{Z}}(2t) = t + \frac{1}{2}(1 - 2t) = \frac{1}{2}$입니다. $\delta_{\mathbb{Z}}(t + 1) = \delta_{\mathbb{Z}}(t) = \delta_{\mathbb{Z}}(-t)$이므로 모든 실수 $t$에서 이 합은 $\frac{1}{2}$ 이하입니다.

$\operatorname{tak}(x)$의 항을 둘씩 묶으면 $i$번째 묶음은 $t = 4^i x$에서의 이 합을 $4^i$으로 나눈 것이라, $\operatorname{tak}(x) \le \frac{1}{2}\left(1 + \frac{1}{4} + \frac{1}{16} + \cdots\right) = \frac{2}{3}$입니다. $x = \frac{1}{3}$이면 $2^k x$에서 가장 가까운 정수까지의 거리가 언제나 $\frac{1}{3}$이므로 $\operatorname{tak}\bigl(\frac{1}{3}\bigr) = \frac{1}{3} \cdot 2 = \frac{2}{3}$입니다.
:::

:::example[0 의 오른쪽에서 커지는 기울기]
$c_{0,0} = 0$이고 $c_{n+1,0} = c_{n,0} + 1$이므로 $c_{n,0} = n$, 곧 $\operatorname{tak}(2^{-n}) = n2^{-n}$입니다. $0$과 $2^{-n}$ 사이에서 잰 기울기는 $n$이고 한없이 커집니다. 그래서 $\operatorname{tak}$은 립시츠 연속이 아닙니다. $h = 2^{-n}$일 때 (5)의 (ii)의 오른쪽은 $(n + 2)2^{-n}$이라 실제의 차 $n2^{-n}$과 $2 \cdot 2^{-n}$만큼만 다릅니다.
:::

:::counterexample[2 의 거듭제곱 대신 4 의 거듭제곱으로 나누기]
톱니를 더 빨리 낮추면 결론이 달라집니다. $0 \le x \le 1$에서
$$
\sum_{k=0}^{\infty} \frac{\delta_{\mathbb{Z}}(2^k x)}{4^k} = 2x(1 - x)
$$
입니다. $[0, 1]$에서 $2x(1 - x)$이고 $g(x + 1) = g(x)$인 함수 $g$를 생각합시다. $0 \le x \le \frac{1}{2}$이면 $x + \frac{1}{4}g(2x) = x + x(1 - 2x) = 2x(1 - x)$이고, $\frac{1}{2} \le x \le 1$에서는 $x$를 $1 - x$로 바꾸면 됩니다. 그래서 모든 실수에서 $g(x) = \delta_{\mathbb{Z}}(x) + \frac{1}{4}g(2x)$입니다. 이것을 $n$번 쓰면 남는 항은 $4^{-n}g(2^n x)$이고 $0$으로 갑니다.

꺾인 함수를 무한히 많이 더했는데 합은 $(0, 1)$의 모든 점에서 미분가능한 이차함수입니다. 꺾인 점이 많다는 것만으로는 미분불가능이 나오지 않고, (3)처럼 기울기의 변화가 줄지 않는다는 것이 필요합니다.
:::

## 확인 질문

:::check[$\operatorname{tak}\bigl(\frac{3}{8}\bigr)$은 얼마인가?]
$\frac{5}{8}$입니다. $2^3 \cdot \frac{3}{8}$은 정수이므로 $k \ge 3$인 항은 모두 $0$입니다. 남은 세 항은 $\delta_{\mathbb{Z}}\bigl(\frac{3}{8}\bigr) = \frac{3}{8}$, $\frac{1}{2}\delta_{\mathbb{Z}}\bigl(\frac{3}{4}\bigr) = \frac{1}{8}$, $\frac{1}{4}\delta_{\mathbb{Z}}\bigl(\frac{3}{2}\bigr) = \frac{1}{8}$입니다.
:::

:::check[(4)의 증명은 $x$가 $\frac{j}{2^n}$ 꼴의 수일 때도 통하는가?]
통합니다. 이때는 어떤 단계부터 $u = x$가 되어 $y = u$에서의 부등식이 $0 \le 0$이 될 뿐이고, $v > x$이므로 뺀 부등식은 그대로 성립합니다. $x$의 양쪽에 점이 하나씩 있어야 하는 것이 아니라 $u \le x \le v$이면 충분합니다.
:::
