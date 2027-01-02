---
title: 쿠란트 수가 1 보다 클 때의 불안정성
title_en: Instability of the Leapfrog Scheme for Courant Numbers Greater Than One
aliases: [도약법의 불안정성, 도약법의 발산, leapfrog instability, instability of the leapfrog scheme]
kind: proposition
field: numerical-analysis
msc: ["65M12"]
level: grad
summary: "쿠란트 수가 1 보다 크면 가장 잔 사인 벡터가 걸음마다 일정한 배로 커진다는 것을 식으로 보인다. 이계도함수까지 고르게 0 으로 가는 처음 모양에서도 수치해의 최댓값이 무한대로 가고, 가운데가 뾰족한 처음 모양에서도 그렇다."
requires: [leapfrog-scheme, absolute-value, cosine-and-sine, definition-of-pi, trigonometric-addition-formulas, derivatives-of-cosine-and-sine, hyperbolic-cosine-and-sine, exponential-function, natural-logarithm, limits-of-exponential-logarithm-and-powers, trigonometric-values-and-pi-estimates, inverse-cosine, vibrating-string, archimedean-property]
proof: full
sources:
  - ref: langtangen-linge-finite-difference-computing
    loc: "2.10.3절, p.190–191"
    checked: original
    note: "C > 1 이면 진동수가 복소수가 되어 진폭이 커지는 사인파가 있고, 반올림 오차 때문에 그런 성분이 섞인다고 설명한다. 이 항목은 양 끝이 0 인 격자에서 가장 잔 사인 벡터가 커지는 것을 실수의 쌍곡코사인으로 적는다. (2)와 (4)의 증명은 이 사이트에서 썼다."
  - ref: dionne-numerical-analysis
    loc: "Wave Equation 의 Algorithm 소절, finite_diff.tex:5142-5240"
    checked: original
    note: "고유벡터로 나누어 고윳값의 크기를 보는 안정성의 논법이다. α = r² > 1 일 때 가장 큰 번호의 고윳값이 커지는 쪽을 이 항목이 다룬다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c, \ell > 0$이고 $r > 1$을 고정한다. 정수 $N \ge 2$마다 $h = \tfrac{\ell}{N}$, $k = \tfrac{rh}{c} = \tfrac{r\ell}{cN}$로 두고 외력이 없는 [[leapfrog-scheme|도약법]]을 쓴다. $s^{N-1}$은 그 항목의 사인 벡터이고
$$
a_N = r\cos\frac{\pi}{2N}
$$
이다. $a_N$은 $N$에 따라 순증가하고 $r$로 수렴하므로 $N$이 충분히 크면 $a_N > 1$이다. 이때
$$
\chi_N = 2\ln\Bigl( a_N + \sqrt{a_N^2 - 1} \Bigr)
$$
로 둔다. $\chi_N > 0$이다. $T > 0$이고 $N$이 $k \le T$일 만큼 클 때 $t_J \le T$인 가장 큰 정수 $J$를 $J_N$이라 한다.

1. (**가장 잔 떨림이 커진다**) $a_N > 1$이고 $F = s^{N-1}$, $G = 0$이면 모든 $j \ge 0$에서
   $$
   U^j = (-1)^j\cosh(j\chi_N)\,s^{N-1}
   $$
   이다.
2. (**작은 처음 값에서도 커진다**) $f_N(x) = \tfrac{1}{N^3}\sin\tfrac{(N-1)\pi x}{\ell}$이고 처음 속도가 $0$이라 하자.
   - (i) 모든 $0 \le x \le \ell$에서 $|f_N(x)| \le \tfrac{1}{N^3}$, $|f_N'(x)| \le \tfrac{\pi}{\ell N^2}$, $|f_N''(x)| \le \tfrac{\pi^2}{\ell^2N}$이고, 줄의 해 $f_N(x)\cos\tfrac{(N-1)\pi ct}{\ell}$의 절댓값은 모든 $t \ge 0$에서 $\tfrac{1}{N^3}$ 이하이다.
   - (ii) $N \to \infty$일 때 도약법의 값은 $|U^{J_N}|_\infty \to \infty$이다.
3. (한 걸음의 배율) $N \to \infty$일 때
   $$
   \exp(\chi_N) \to \bigl( r + \sqrt{r^2 - 1} \bigr)^2
   $$
   이고 오른쪽은 $1$보다 크다.
4. (**뾰족한 처음 모양**) $f(x) = \min\{x, \ell - x\}$이고 처음 속도가 $0$이라 하자. $N$이 짝수이고 $a_N > 1$이면 모든 $j \ge 0$에서
   $$
   |U^j|_\infty \ge \frac{h^2}{2\ell}\cosh(j\chi_N)
   $$
   이다. 따라서 $N$이 짝수이면서 $N \to \infty$일 때 $|U^{J_N}|_\infty \to \infty$이다. 한편 $f$의 홀인 $2\ell$-주기 연장 $\widetilde{f}$로 만든 $\tfrac{1}{2}(\widetilde{f}(x + ct) + \widetilde{f}(x - ct))$의 절댓값은 모든 $x$, $t$에서 $\tfrac{\ell}{2}$ 이하이다.
:::

:::english
Let $c, \ell > 0$ and fix $r > 1$. For each integer $N \ge 2$ put $h = \tfrac{\ell}{N}$, $k = \tfrac{rh}{c} = \tfrac{r\ell}{cN}$ and use the leapfrog scheme without external force. Let $s^{N-1}$ be the sine vector of that item and $a_N = r\cos\tfrac{\pi}{2N}$. Since $a_N$ is strictly increasing in $N$ and converges to $r$, we have $a_N > 1$ for all sufficiently large $N$. In that case put $\chi_N = 2\ln\bigl( a_N + \sqrt{a_N^2 - 1} \bigr) > 0$. Let $T > 0$, and for $N$ so large that $k \le T$ let $J_N$ be the largest integer $J$ with $t_J \le T$.

1. (**The finest oscillation grows**) If $a_N > 1$, $F = s^{N-1}$ and $G = 0$, then $U^j = (-1)^j\cosh(j\chi_N)\,s^{N-1}$ for all $j \ge 0$.
2. (**Growth from small data**) Let $f_N(x) = \tfrac{1}{N^3}\sin\tfrac{(N-1)\pi x}{\ell}$ and let the initial velocity be $0$.
   - (i) For all $0 \le x \le \ell$ we have $|f_N(x)| \le \tfrac{1}{N^3}$, $|f_N'(x)| \le \tfrac{\pi}{\ell N^2}$, $|f_N''(x)| \le \tfrac{\pi^2}{\ell^2N}$, and the solution $f_N(x)\cos\tfrac{(N-1)\pi ct}{\ell}$ for the string is at most $\tfrac{1}{N^3}$ in absolute value for all $t \ge 0$.
   - (ii) The values of the leapfrog scheme satisfy $|U^{J_N}|_\infty \to \infty$ as $N \to \infty$.
3. (The factor per step) As $N \to \infty$, $\exp(\chi_N) \to \bigl( r + \sqrt{r^2 - 1} \bigr)^2$, and the right side is greater than $1$.
4. (**An initial shape with a corner**) Let $f(x) = \min\{x, \ell - x\}$ and let the initial velocity be $0$. If $N$ is even and $a_N > 1$, then $|U^j|_\infty \ge \tfrac{h^2}{2\ell}\cosh(j\chi_N)$ for all $j \ge 0$. Hence $|U^{J_N}|_\infty \to \infty$ as $N \to \infty$ through even numbers. On the other hand, for the odd $2\ell$-periodic extension $\widetilde{f}$ of $f$ the expression $\tfrac{1}{2}(\widetilde{f}(x + ct) + \widetilde{f}(x - ct))$ is at most $\tfrac{\ell}{2}$ in absolute value for all $x$, $t$.
:::

## 직관

도약법은 지금의 굽은 정도를 보고 구슬을 밀어냅니다. 이웃끼리 높이가 엇갈린 가장 잔 떨림에서는 굽은 정도가 가장 큽니다. 시각의 간격이 길면 제자리로 돌아오게 하려는 힘이 너무 오래 작용해 반대쪽으로 더 멀리 지나칩니다. 다음 걸음에서는 더 큰 힘을 받아 더 멀리 지나칩니다. 부호는 걸음마다 바뀌고 크기는 일정한 비율로 커집니다.

$r > 1$이고 격자가 충분히 잘면, 처음 값에 이 떨림이 아주 조금만 섞여 있어도 걸음 수가 늘면서 얼마든지 커집니다. 간격을 줄이면 사정이 더 나빠집니다. 같은 시각 $T$까지 가는 걸음 수가 늘어나고, 배율은 걸음마다 곱해지기 때문입니다. $N^3$으로 나눈 것이나 $h^2$을 곱한 것은 이런 지수적인 증가를 막지 못합니다.

[[cfl-condition-is-necessary|CFL 조건의 필요성]]은 $r > 1$이면 참된 해로 다가가지 못하는 처음 값이 있다고 말했습니다. 여기서는 어떻게 실패하는지까지 봅니다.

:::figure{name="leapfrog-instability" alt="양 끝이 0인 구간에서 격자점의 값들이 한 칸마다 위아래로 엇갈려 떨리고, 그 사이로 참된 모양인 꺾인 선이 지나간다."}
$\ell = c = 1$이고 (4)의 뾰족한 처음 모양 $f(x) = \min\{x, 1 - x\}$에서 시작한 도약법의 값 $U^J$입니다. $J$는 $t_J \le T$인 가장 큰 정수입니다. $r$이 $1$을 넘으면 이웃끼리 엇갈리는 떨림이 커지고, $N$을 늘리면 같은 시각에 더 커집니다. $r = 1$이면 격자점에서 달랑베르 식의 값과 같습니다.
:::

## 증명

:::idea
$s^{N-1}$을 처음 값으로 넣으면 도약법이 수의 점화식 $y^{j+1} + y^{j-1} = (2 - 4a_N^2)y^j$가 됩니다. $a_N > 1$이면 계수의 절댓값이 $2$보다 크므로 풀이가 쌍곡코사인입니다.
:::

:::hint
$\cosh\tfrac{\chi_N}{2} = a_N$이므로 $\cosh\chi_N = 2a_N^2 - 1$입니다.
:::

:::hint
(4)에서는 $U^j$와 $s^{N-1}$의 내적을 봅니다. $\delta^2F$는 가운데 한 곳에서만 $0$이 아닙니다.
:::

:::proof
$\sigma_{N-1} = \cos\tfrac{\pi}{2N}$이므로 도약법 항목의 (6)의 (i)에서 $r^2\delta^2s^{N-1} = -4a_N^2s^{N-1}$이다. 코사인은 $[0, \pi]$에서 순감소이고 $0$에서 연속이므로 $a_N$은 순증가하여 $r$로 간다.

**(1).** $b = a_N + \sqrt{a_N^2 - 1}$이면 $b > 1$이고 $b^{-1} = a_N - \sqrt{a_N^2 - 1}$이므로 $\cosh\tfrac{\chi_N}{2} = \tfrac{1}{2}(b + b^{-1}) = a_N$이고 $\chi_N > 0$이다. [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (5)와 (2)에서 $\cosh(2x) = 2(\cosh x)^2 - 1$이므로 $\cosh\chi_N = 2a_N^2 - 1$이다. 또 (5)와 (1)에서
$$
\begin{aligned}
&\cosh((j + 1)\chi_N) + \cosh((j - 1)\chi_N) \\
&\quad = 2\cosh\chi_N\cosh(j\chi_N)
\end{aligned}
$$
이다. $y^j = (-1)^j\cosh(j\chi_N)$으로 두면 $y^0 = 1$이고 $y^1 = -\cosh\chi_N = 1 - 2a_N^2$이며 $y^{j+1} = (2 - 4a_N^2)y^j - y^{j-1}$이다. 이것은 $F = s^{N-1}$, $G = 0$일 때 도약법의 첫 걸음과 점화식의 계수이므로 귀납으로 $U^j = y^js^{N-1}$이다.

**(3).** $a_N \to r$이고 제곱근이 연속이므로 $\exp(\chi_N) = \bigl( a_N + \sqrt{a_N^2 - 1} \bigr)^2$은 $\bigl( r + \sqrt{r^2 - 1} \bigr)^2$으로 간다. $r > 1$이므로 이 수는 $1$보다 크다.

**(2).** (i)은 $\sin$과 $\cos$의 절댓값이 $1$ 이하이고 $N - 1 < N$이므로 나온다. 적은 함수는 양 끝에서 $0$이고 파동방정식을 만족하며 처음 속도가 $0$이므로 줄의 해이다.

(ii) $a_{N_0} > 1$인 $N_0 \ge 3$을 하나 잡고 $\kappa = \chi_{N_0} > 0$이라 하자. $N \ge N_0$이면 $a_N \ge a_{N_0}$이므로 $\chi_N \ge \kappa$이다. $(J_N + 1)k > T$이므로 $J_N > \tfrac{cT}{r\ell}N - 1$이다. 또 $|s^{N-1}_i| = \bigl| \sin\bigl( i\pi - \tfrac{i\pi}{N} \bigr) \bigr| = \sin\tfrac{i\pi}{N}$이고, 이웃한 $\tfrac{i\pi}{N}$의 간격 $\tfrac{\pi}{N}$이 $\tfrac{\pi}{3}$ 이하이므로 $\tfrac{\pi}{3} \le \tfrac{i\pi}{N} \le \tfrac{2\pi}{3}$인 $i$가 있다. 따라서 $|s^{N-1}|_\infty \ge \tfrac{\sqrt{3}}{2}$이다. 처음 값이 $N^{-3}s^{N-1}$이므로 (1)과 $\cosh x \ge \tfrac{1}{2}\exp(x)$에 의해
$$
\begin{aligned}
|U^{J_N}|_\infty &\ge \frac{\sqrt{3}}{4N^3}\exp(J_N\kappa) \\
&\ge \frac{\sqrt{3}\exp(-\kappa)}{4} \\
&\quad \cdot \frac{1}{N^3}\exp\Bigl( \frac{\kappa cT}{r\ell}N \Bigr)
\end{aligned}
$$
이고, [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 극한]]의 (6)에 의해 오른쪽은 무한대로 간다.

**(4).** $N = 2M$이라 하자. $F_i = \min\{ih, \ell - ih\}$이므로 $1 \le i \le N - 1$에서 $(\delta^2F)_i$는 $i = M$일 때 $-2h$이고 나머지는 $0$이다. $s^{N-1}_M = \sin\tfrac{(N-1)\pi}{2}$는 $N - 1$이 홀수이므로 $1$이거나 $-1$이다. 도약법 항목의 (5)의 (i)과 (6)의 (i)에 의해
$$
\begin{aligned}
&-4\bigl( \cos\tfrac{\pi}{2N} \bigr)^2\langle F, s^{N-1} \rangle_h \\
&\quad = \langle \delta^2F, s^{N-1} \rangle_h = -2h^2s^{N-1}_M
\end{aligned}
$$
이므로 $|\langle F, s^{N-1} \rangle_h| = \tfrac{h^2}{2}\bigl( \cos\tfrac{\pi}{2N} \bigr)^{-2} \ge \tfrac{h^2}{2}$이다. $z^j = \langle U^j, s^{N-1} \rangle_h$로 두면, 도약법의 식과 $s^{N-1}$의 내적에 $\langle \delta^2U^j, s^{N-1} \rangle_h = \langle U^j, \delta^2s^{N-1} \rangle_h$를 써서 $z^1 = (1 - 2a_N^2)z^0$, $z^{j+1} = (2 - 4a_N^2)z^j - z^{j-1}$을 얻는다. (1)의 증명에서 본 대로 $z^j = (-1)^j\cosh(j\chi_N)z^0$이다. 한편 $|s^{N-1}_i| \le 1$이므로 $|z^j| \le h(N - 1)|U^j|_\infty \le \ell|U^j|_\infty$이다. 둘을 합치면 적은 부등식이다.

$J_N$을 넣으면 (2)의 (ii)와 같이 $|U^{J_N}|_\infty \ge \tfrac{\ell}{4N^2}\exp(J_N\kappa) \to \infty$이다. 끝으로 $0 \le f \le \tfrac{\ell}{2}$이므로 $|\widetilde{f}| \le \tfrac{\ell}{2}$이고, 두 값의 평균도 그렇다.
:::

## 예시와 반례

:::example[뾰족한 처음 모양의 계산]
$\ell = c = 1$, $f(x) = \min\{x, 1 - x\}$, $g = 0$일 때 $t = 1.25$에서의 $|U^J|_\infty$입니다.

| $N$ | $r = 0.5$ | $r = 1$ | $r = 1.25$ |
|---|---|---|---|
| $20$ | $0.2623$ | $0.25$ | $1.3 \times 10^{9}$ |
| $40$ | $0.2584$ | $0.25$ | $5.2 \times 10^{20}$ |
| $80$ | $0.2554$ | $0.25$ | $2.2 \times 10^{44}$ |
| $160$ | $0.2539$ | $0.25$ | $1.2 \times 10^{92}$ |

$r = 1.25$이면 $N$을 두 배로 할 때마다 자릿수가 약 두 배가 됩니다. 걸음 수가 $N$이고 걸음마다의 배율이 $4$에 가깝기 때문입니다.
:::

:::example[한 걸음의 배율]
(3)의 오른쪽은 $r = 1.25$이면 $(1.25 + 0.75)^2 = 4$, $r = 1.05$이면 약 $1.877$, $r = 1.01$이면 약 $1.327$입니다. $r$이 $1$을 조금만 넘어도 $100$걸음 뒤에는 $1.327^{100}$, 곧 $10^{12}$배 정도로 커집니다.
:::

:::counterexample[정확히 계산하면 커지지 않는 처음 모양]
$r > 1$이어도 모든 처음 값에서 커지는 것은 아닙니다. $F = s^1$, $G = 0$이고 $r\sin\tfrac{\pi}{2N} < 1$이면 $\cos\theta = 1 - 2r^2\bigl( \sin\tfrac{\pi}{2N} \bigr)^2$인 실수 $\theta$가 있고 $U^j = \cos(j\theta)s^1$이므로 절댓값이 $1$을 넘지 않습니다. 그러나 컴퓨터로 계산하면 반올림 때문에 $s^{N-1}$의 성분이 섞입니다. $\ell = c = 1$, $r = 1.25$, $t = 1.25$일 때 배정밀도로 계산한 최댓값은 $N = 20$이면 $0.71$로 참값과 비슷하지만 $N = 40$이면 $10^6$ 정도, $N = 80$이면 $10^{30}$ 정도입니다. 이 큰 값은 계산하는 프로그램에 따라 달라집니다.
:::

## 확인 질문

:::check[$r = 1$이면 (1)의 식은 어떻게 되는가?]
$a_N = \cos\tfrac{\pi}{2N} < 1$이므로 $\chi_N$이 정해지지 않습니다. 이때 $s^{N-1}$의 계수는 $y^1 = 1 - 2a_N^2 = -\cos\tfrac{\pi}{N}$에서 시작해 $(-1)^j\cos\tfrac{j\pi}{N}$가 되고 절댓값이 $1$을 넘지 않습니다.
:::

:::check[$r > 1$이지만 $a_N \le 1$인 $N$이 있는가? 그때 (1)은 모순인가?]
있습니다. $r = 1.25$, $N = 2$이면 $a_2 = \tfrac{1.25}{\sqrt{2}} \approx 0.88$입니다. (1)은 $a_N > 1$을 가정하므로 모순이 아닙니다. 격자가 성기면 $r$이 $1$을 조금 넘어도 커지는 성분이 없을 수 있지만, $r > 1$을 고정하고 $N$을 키우면 언젠가 $a_N > 1$이 됩니다.
:::
