---
title: 바이어슈트라스 함수
title_en: The Weierstrass Function
aliases: [바이어슈트라스의 삼각급수, Weierstrass function, lacunary cosine series]
kind: theorem
field: real-analysis
msc: ["26A27", "26A16"]
level: undergrad
summary: "진동수가 거듭제곱으로 커지는 코사인을 겹쳐 더한 바이어슈트라스 함수가 횔더 부등식을 만족하는 연속함수임을 보이고, 작은 구간마다의 진동의 합을 아래에서 어림해 어떤 구간에서도 립시츠 연속이 아님을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, interval, archimedean-property, well-ordering-principle, power-of-a-real-number, finite-sum-of-reals, linearity-and-order-of-finite-sums, series-indexed-from-zero, sum-of-a-series, series-of-functions, weierstrass-m-test, termwise-continuity-and-integration, continuous-function, continuity-of-sum-and-product, lipschitz-continuity, extreme-value-theorem, supremum-of-function-values, natural-logarithm, real-power, limits-of-exponential-logarithm-and-powers, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, trigonometric-addition-formulas, derivatives-of-cosine-and-sine, derivative-rules, chain-rule, riemann-integral, continuous-implies-integrable, linearity-of-the-integral, monotonicity-of-the-integral, additivity-of-the-integral, fundamental-theorem-of-calculus-first-form]
proof: full
sources:
  - ref: david-weierstrass-box-dimension
    loc: "머리말의 어림 (p.2), Notation 1.2 (p.2), 1절의 정의와 Property 2.1, Proposition 1.1 (p.3)"
    checked: original
    note: "출처는 0 < λ < 1, λN_b > 1 이고 N_b 가 자연수일 때 이 함수를 정한다. 이 항목의 b 가 출처의 N_b 이다. (2)–(5)의 증명은 이 사이트의 도구로 썼다. (2)는 출처가 머리말에서 두 점의 값의 차를 |x₁ − x₂| 의 2 − D_W 제곱의 상수배로 위에서 누르는 어림에 해당한다. 이 항목의 α 가 2 − D_W 이다. 그래프가 자신의 작은 상들의 합집합이라는 Proposition 1.1 은 (1)의 둘째 식에서 m = 1 인 경우를 그래프로 적은 것이다."
  - ref: johnsen-nowhere-differentiability
    loc: "Theorem 1.1 (p.1), 그 증명 (p.4)"
    checked: original
    note: "출처는 1916년 하디의 정리, 곧 b ≥ a > 1 인 실수 a, b 에 대하여 a 의 거듭제곱으로 나눈 cos(b^j t) 의 합과 sin(b^j t) 의 합이 모두 미분가능한 점을 갖지 않는다는 것을 적고 증명한다. 출처의 증명은 푸리에 변환을 쓴다. 이 항목은 이 정리를 증명하지 않으며, (5)는 구간마다의 결론이다. 출처는 이 정리 바로 뒤에서 b ≥ a 라는 조건을 더 줄일 수 없다고 하고 도함수의 급수가 고르게 수렴하는 경우를 든다. 반례 '높이가 빨리 줄면 립시츠이다'가 그 경우이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\cos$과 $\pi$는 [[cosine-and-sine|코사인과 사인]]과 [[definition-of-pi|원주율]], 양수의 실수 거듭제곱은 [[real-power]], $\sum_{k=0}^{\infty}$는 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]], 구간 위에서의 함수의 진동은 [[supremum-of-function-values]]의 (4), 적분은 [[riemann-integral]]의 것이다.

$b \ge 2$는 정수이고 $\lambda$는 $\dfrac{1}{b} < \lambda < 1$인 실수이다.
$$
W(x) = \sum_{k=0}^{\infty} \lambda^k \cos(2\pi b^k x)
$$
로 정한 함수 $W : \mathbb{R} \to \mathbb{R}$를 $b$와 $\lambda$가 정하는 **바이어슈트라스 함수**(Weierstrass function)라 한다. 또
$$
\alpha = -\frac{\ln \lambda}{\ln b}
$$
로 둔다. $0 < \alpha < 1$이고 $b^{-\alpha} = \lambda$이다.

1. (연속과 작은 복사본) 급수는 모든 실수 $x$에서 수렴하고, $W$는 연속함수이며 $|W(x)| \le \dfrac{1}{1 - \lambda}$이고 $W(x + 1) = W(x)$이다. $0$ 이상인 모든 정수 $m$에서
   $$
   \begin{aligned}
   W(x) &= \sum_{k=0}^{m-1} \lambda^k \cos(2\pi b^k x) \\
   &\qquad + \lambda^m W(b^m x)
   \end{aligned}
   $$
   이다.
2. (횔더 부등식) $C = \dfrac{2\pi b}{\lambda b - 1} + \dfrac{2}{1 - \lambda}$라 하면, 서로 다른 모든 실수 $x$, $y$에서
   $$
   |W(x) - W(y)| \le C|x - y|^{\alpha}
   $$
   이다.
3. (코사인과의 적분) $0$ 이상인 모든 정수 $k$에서
   $$
   \int_0^1 W(x)\cos(2\pi b^k x)\,dx = \frac{\lambda^k}{2}
   $$
   이다.
4. (진동의 합의 아래 어림) $k$가 $0$ 이상인 정수이고 $0 \le j \le b^k - 1$인 정수 $j$에 대하여 $\left[\frac{j}{b^k}, \frac{j + 1}{b^k}\right]$ 위에서의 $W$의 진동을 $\omega_j$라 하면
   $$
   \sum_{j=0}^{b^k - 1} \omega_j \ge (\lambda b)^k
   $$
   이다.
5. (어떤 구간에서도 더 매끄럽지 않다) $\alpha < \beta \le 1$이고 $K \ge 0$이며 $p < q$인 실수 $\beta$, $K$, $p$, $q$에 대하여
   $$
   |W(x) - W(y)| > K|x - y|^{\beta}
   $$
   인 서로 다른 $x, y \in [p, q]$가 있다. 특히($\beta = 1$) $W$를 $[p, q]$로 제한한 함수는 [[lipschitz-continuity|립시츠 연속]]이 아니다.
:::

:::english
$\cos$ and $\pi$ are those of the entries on cosine and sine and on pi, real powers of positive numbers are those of the entry on real powers, $\sum_{k=0}^{\infty}$ is that of the entry on sums of sequences indexed from zero, the oscillation of a function on an interval is that of (4) of the entry on suprema of function values, and integrals are Riemann integrals.

Let $b \ge 2$ be an integer and let $\lambda$ be a real number with $\dfrac{1}{b} < \lambda < 1$. The function $W : \mathbb{R} \to \mathbb{R}$ defined by
$$
W(x) = \sum_{k=0}^{\infty} \lambda^k \cos(2\pi b^k x)
$$
is called the **Weierstrass function** determined by $b$ and $\lambda$. Put
$$
\alpha = -\frac{\ln \lambda}{\ln b}.
$$
Then $0 < \alpha < 1$ and $b^{-\alpha} = \lambda$.

1. (Continuity and small copies) The series converges for every real $x$; $W$ is a continuous function, $|W(x)| \le \dfrac{1}{1 - \lambda}$ and $W(x + 1) = W(x)$. For every integer $m \ge 0$
   $$
   \begin{aligned}
   W(x) &= \sum_{k=0}^{m-1} \lambda^k \cos(2\pi b^k x) \\
   &\qquad + \lambda^m W(b^m x).
   \end{aligned}
   $$
2. (Hölder inequality) If $C = \dfrac{2\pi b}{\lambda b - 1} + \dfrac{2}{1 - \lambda}$, then for all distinct real $x$, $y$
   $$
   |W(x) - W(y)| \le C|x - y|^{\alpha}.
   $$
3. (Integrals against cosines) For every integer $k \ge 0$
   $$
   \int_0^1 W(x)\cos(2\pi b^k x)\,dx = \frac{\lambda^k}{2}.
   $$
4. (A lower bound for the sum of oscillations) Let $k \ge 0$ be an integer, and for each integer $j$ with $0 \le j \le b^k - 1$ let $\omega_j$ be the oscillation of $W$ on $\left[\frac{j}{b^k}, \frac{j + 1}{b^k}\right]$. Then
   $$
   \sum_{j=0}^{b^k - 1} \omega_j \ge (\lambda b)^k.
   $$
5. (No better smoothness on any interval) For real numbers $\beta$, $K$, $p$, $q$ with $\alpha < \beta \le 1$, $K \ge 0$ and $p < q$ there are distinct $x, y \in [p, q]$ with
   $$
   |W(x) - W(y)| > K|x - y|^{\beta}.
   $$
   In particular ($\beta = 1$) the restriction of $W$ to $[p, q]$ is not Lipschitz continuous.
:::

## 직관

$k$번째 물결 $\lambda^k \cos(2\pi b^k x)$는 앞의 것보다 $b$배 촘촘하고 높이는 $\lambda$배입니다. 높이가 등비수열로 줄어드니 합은 연속입니다. 한편 물결의 가파른 정도는 높이와 촘촘함의 곱이라 $k$번째 물결에서 $(\lambda b)^k$에 비례하고, $\lambda b > 1$이면 이것이 끝없이 커집니다. 물결은 작아지는데 점점 가팔라지는 것입니다.

폭이 $b^{-n}$인 창으로 그래프를 볼 때, $n$번째보다 앞의 물결의 변화는 가파른 정도에 창의 폭을 곱한 것으로 눌리고, 나머지 물결의 변화는 $\lambda^n$ 이하인 높이로 눌립니다. 두 쪽 다 창 안의 변화가 $\lambda^n = (b^{-n})^{\alpha}$의 상수배를 넘지 않습니다. 이것이 (2)입니다.

거꾸로 변화가 정말 그만큼 큰지는 물결들이 서로 지울 수 있어 바로 보이지 않습니다. (3)은 $W$에 $k$번째 물결을 곱해 적분하면 그 물결의 높이만 남는다는 것이고, 창마다의 변화가 작으면 이 적분도 작아야 하므로 창마다의 변화를 모두 더한 것이 작을 수 없다는 것이 (4)입니다. 한 점에서의 변화가 아니라 모두 더한 것에 관한 말이라는 데 주의해야 합니다.

## 증명

:::idea
(2)는 $|x - y|$가 $b^{-n}$쯤일 때 합을 $n$번째에서 자릅니다. (4)는 (3)의 적분을 길이 $b^{-k}$인 구간으로 나누고, 구간마다 상수를 빼도 적분이 바뀌지 않는다는 것을 씁니다. (5)는 주기성으로 작은 구간의 일을 $[0, 1]$로 옮겨 (4)와 맞춥니다.
:::

:::hint
$|\cos u - \cos v|$는 $|u - v|$ 이하이고 $2$ 이하입니다. 앞쪽 항과 뒤쪽 항 가운데 어디에 어느 것을 쓰겠습니까?
:::

:::hint
길이가 $b^{-k}$인 구간에서 $\cos(2\pi b^k x)$의 적분은 $0$입니다. $W$ 대신 $W - c$를 넣을 때 $c$를 어떻게 고르면 $|W - c|$가 가장 작아집니까?
:::

:::hint
$[p, q]$ 안에 $\left[\frac{j}{b^m}, \frac{j + 1}{b^m}\right]$이 들도록 $m$을 잡으면, 그 구간에서 $W(b^m x)$는 $[0, 1]$에서의 $W$를 되풀이합니다.
:::

:::proof
$\frac{1}{b} < \lambda < 1$이므로 $-\ln b < \ln \lambda < 0$이고 $0 < \alpha < 1$이다. $b^{-\alpha} = \exp(-\alpha \ln b) = \exp(\ln \lambda) = \lambda$이다. $f_k(x) = \lambda^k \cos(2\pi b^k x)$로 쓴다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (3)에 의해
$$
|f_k(x) - f_k(y)| \le 2\pi(\lambda b)^k |x - y|
$$
이므로 $f_k$는 립시츠 연속이고 연속함수이다.

**1의 증명.** $|f_k(x)| \le \lambda^k$이고 $\sum_{k=0}^{\infty} \lambda^k = \frac{1}{1 - \lambda}$이다. [[weierstrass-m-test|바이어슈트라스 판정법]]의 (5)에 의해 급수는 모든 $x$에서 수렴하고 합의 절댓값은 $\frac{1}{1 - \lambda}$ 이하이며, $\mathbb{R}$ 위에서 고르게 수렴한다. [[termwise-continuity-and-integration|항별 연속과 적분]]의 (2)와 (6)에 의해 $W$는 연속함수이다. $b^k$이 정수이므로 $\cos(2\pi b^k(x + 1)) = \cos(2\pi b^k x)$이고([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)), 항마다 더하면 $W(x + 1) = W(x)$이다.

$m = 0$이면 마지막 식의 두 쪽은 같다. $m \ge 1$이면 앞의 $m$개 항을 떼고 나머지의 번호를 $k = m + i$로 옮긴다. $f_{m+i}(x) = \lambda^m \cdot \lambda^i \cos(2\pi b^i \cdot b^m x)$이므로 나머지의 합은 $\lambda^m W(b^m x)$이다([[series-indexed-from-zero]]의 (8)과 (9), [[sum-of-a-series]]의 (7)).

**2의 증명.** $h = |x - y| > 0$이라 하자. $h \ge 1$이면 (1)에 의해
$$
|W(x) - W(y)| \le \frac{2}{1 - \lambda} \le C h^{\alpha}
$$
이다. $h < 1$이라 하자. $b^{-n} \le h$인 자연수 $n$ 가운데 가장 작은 것을 $n$이라 하면 $b^{-n} \le h < b^{-n+1}$이다($n = 1$이면 오른쪽 부등식은 $h < 1$이다). 앞의 $n$개 항에서는 증명 첫머리의 부등식에 의해
$$
\begin{aligned}
&\sum_{k=0}^{n-1} |f_k(x) - f_k(y)| \\
&\quad \le 2\pi h \sum_{k=0}^{n-1} (\lambda b)^k = 2\pi h\,\frac{(\lambda b)^n - 1}{\lambda b - 1} \\
&\quad \le \frac{2\pi (\lambda b)^n b^{1-n}}{\lambda b - 1} = \frac{2\pi b}{\lambda b - 1}\,\lambda^n
\end{aligned}
$$
이다. 나머지는 (1)에 의해 $\lambda^n |W(b^n x) - W(b^n y)| \le \frac{2}{1 - \lambda}\lambda^n$이다. (1)의 마지막 식을 $m = n$으로 $x$와 $y$에 쓰고 빼면 $|W(x) - W(y)| \le C\lambda^n$이다. $\lambda^n = (b^{-n})^{\alpha} \le h^{\alpha}$이므로 결론을 얻는다.

**3의 증명.** $M$이 $0$이 아닌 정수이면 $\dfrac{\sin(2\pi Mx)}{2\pi M}$의 도함수가 $\cos(2\pi Mx)$이므로, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리]]의 (1)에 의해 $\int_0^1 \cos(2\pi Mx)\,dx = \dfrac{\sin(2\pi M) - \sin 0}{2\pi M} = 0$이다. $M = 0$이면 이 적분은 $1$이다. [[trigonometric-addition-formulas|덧셈정리]]의 (1)과 (2)를 더하면
$$
\begin{aligned}
\cos u \cos v = \tfrac{1}{2}\bigl(&\cos(u + v) \\
&+ \cos(u - v)\bigr)
\end{aligned}
$$
이다. $n$, $k$가 $0$ 이상인 정수일 때 $u = 2\pi b^n x$, $v = 2\pi b^k x$를 넣자. $b^n + b^k$은 $0$이 아니고, $b \ge 2$이므로 $b^n - b^k = 0$인 것은 $n = k$일 때뿐이다. 따라서
$$
\int_0^1 \cos(2\pi b^n x)\cos(2\pi b^k x)\,dx
$$
는 $n = k$이면 $\frac{1}{2}$이고 $n \ne k$이면 $0$이다.

$k$를 고정하고 $g_n(x) = f_n(x)\cos(2\pi b^k x)$로 두면 $g_n$은 연속함수이고 $|g_n(x)| \le \lambda^n$이므로, (1)에서처럼 $(g_n)_{n \ge 0}$의 급수는 고르게 수렴하고 그 합은 $W(x)\cos(2\pi b^k x)$이다. [[termwise-continuity-and-integration|항별 연속과 적분]]의 (3)과 (6)에 의해 항마다 적분하면 $n = k$인 항 $\frac{\lambda^k}{2}$만 남는다.

**4의 증명.** $I_j = \left[\frac{j}{b^k}, \frac{j + 1}{b^k}\right]$로 두자. $W$는 $I_j$에서 최댓값 $M_j$와 최솟값 $m_j$를 갖고 $\omega_j = M_j - m_j$이다. $c_j = \frac{1}{2}(M_j + m_j)$로 두면 $I_j$에서 $|W(x) - c_j| \le \frac{1}{2}\omega_j$이다. (3)의 증명의 원시함수를 $M = b^k$으로 쓰면
$$
\begin{aligned}
&\int_{I_j} \cos(2\pi b^k x)\,dx \\
&\quad = \frac{\sin(2\pi(j + 1)) - \sin(2\pi j)}{2\pi b^k} = 0
\end{aligned}
$$
이다. 여기서 $\int_{I_j}$는 $I_j$의 왼쪽 끝에서 오른쪽 끝까지의 적분이다. 그러므로
$$
\begin{aligned}
&\Bigl|\int_{I_j} W(x)\cos(2\pi b^k x)\,dx\Bigr| \\
&\quad = \Bigl|\int_{I_j} (W(x) - c_j)\cos(2\pi b^k x)\,dx\Bigr| \\
&\quad \le \frac{\omega_j}{2} \cdot \frac{1}{b^k}
\end{aligned}
$$
이다([[monotonicity-of-the-integral|적분의 단조성]]의 (5)와 (3)). [[additivity-of-the-integral|적분의 구간에 대한 가법성]]의 (3)에 의해 $j$에 대해 더한 것이 $[0, 1]$에서의 적분이므로, (3)에서
$$
\frac{\lambda^k}{2} \le \frac{1}{2b^k} \sum_{j=0}^{b^k - 1} \omega_j
$$
이다. $2b^k$을 곱하면 된다.

**5의 증명.** 결론을 부정하자. 곧 $[p, q]$의 서로 다른 모든 $x$, $y$에서 $|W(x) - W(y)| \le K|x - y|^{\beta}$라 하자. $2b^{-m} \le q - p$인 $0$ 이상인 정수 $m$을 잡고, $\frac{j}{b^m} \ge p$인 정수 $j$ 가운데 가장 작은 것을 $j$라 하면 $\frac{j}{b^m} < p + b^{-m}$이므로 $\left[\frac{j}{b^m}, \frac{j + 1}{b^m}\right] \subseteq [p, q]$이다.

$P(x) = \sum_{k=0}^{m-1} f_k(x)$로 두면 $A = 2\pi \sum_{k=0}^{m-1} (\lambda b)^k$에 대하여 $|P(x) - P(y)| \le A|x - y|$이다. $s$, $t$가 $[0, 1]$의 서로 다른 점이면 $x = \frac{j + s}{b^m}$, $y = \frac{j + t}{b^m}$은 $[p, q]$의 점이고, 주기성에 의해 $W(b^m x) = W(j + s) = W(s)$, $W(b^m y) = W(t)$이다. (1)의 마지막 식에서
$$
\begin{aligned}
&\lambda^m |W(s) - W(t)| \\
&\quad \le |W(x) - W(y)| \\
&\qquad + |P(x) - P(y)| \\
&\quad \le K|x - y|^{\beta} + A|x - y| \\
&\quad \le (K + A)|s - t|^{\beta}
\end{aligned}
$$
이다. 마지막 부등식은 $|x - y| \le |s - t| \le 1$이고 $\beta \le 1$이라 $|x - y| \le |x - y|^{\beta} \le |s - t|^{\beta}$이기 때문이다. $K' = (K + A)\lambda^{-m}$로 두면 $[0, 1]$의 서로 다른 모든 $s$, $t$에서 $|W(s) - W(t)| \le K'|s - t|^{\beta}$이다.

이제 $k$가 $0$ 이상인 정수이면 (4)의 $\omega_j$는 모두 $K' b^{-k\beta}$ 이하이므로, (4)에 의해
$$
(\lambda b)^k \le b^k \cdot K' b^{-k\beta}
$$
이다. $\lambda = b^{-\alpha}$이므로 이것은 $b^{k(\beta - \alpha)} \le K'$이라는 말이다. $\beta - \alpha > 0$이라 왼쪽은 $k$가 커지면 한없이 커지므로([[limits-of-exponential-logarithm-and-powers|지수함수의 극한]]의 (1)) 모순이다.

$\beta = 1$이면 어떤 $K \ge 0$도 $[p, q]$에서 $W$의 립시츠 상수가 아니라는 뜻이다.
:::

## 예시와 반례

:::example[두 값]
$b = 2$, $\lambda = \frac{2}{3}$이면 $W(0) = \sum_{k=0}^{\infty} \left(\frac{2}{3}\right)^k = 3$입니다. $x = \frac{1}{2}$에서는 첫 항이 $\cos \pi = -1$이고 $k \ge 1$이면 $2^k \cdot \frac{1}{2}$이 정수라 나머지 항의 코사인은 $1$입니다. 그래서 $W\bigl(\frac{1}{2}\bigr) = -1 + 2 = 1$입니다. $[0, 1]$에서의 진동은 $2$ 이상이고, (4)가 $k = 0$에서 말하는 $1$보다 큽니다. 이때 $\alpha = \dfrac{\ln(3/2)}{\ln 2}$는 약 $0.585$입니다.
:::

:::counterexample[높이가 빨리 줄면 립시츠이다]
$0 < \lambda < \frac{1}{b}$이면 같은 급수의 합은 립시츠 연속입니다. 증명 첫머리의 부등식을 모든 항에서 더하면 립시츠 상수가 $2\pi \sum_{k=0}^{\infty} (\lambda b)^k = \dfrac{2\pi}{1 - \lambda b}$이기 때문입니다. $b = 2$, $\lambda = \frac{1}{3}$이면 이 상수는 $6\pi$입니다. (4)의 부등식은 이때도 성립하지만 $(\lambda b)^k$이 $0$으로 가므로 아무것도 막지 않습니다. 가정 $\lambda b > 1$은 (5)에 꼭 필요합니다.
:::

:::counterexample[구간에서의 결론을 점에서의 결론으로 읽기]
어떤 구간에서 립시츠 연속이 아니라고 해서 그 구간에 미분가능하지 않은 점이 있는 것은 아닙니다. $f(0) = 0$이고 $x \ne 0$에서 $f(x) = x^2 \sin(1/x^2)$인 함수는 모든 점에서 미분가능하지만, $0$ 가까이에서 도함수가 유계가 아니어서 $[0, 1]$에서 립시츠 연속이 아닙니다. (5)는 구간마다의 말이고, $W$가 한 점에서 미분가능한지는 (5)만으로 정해지지 않습니다.
:::

## 확인 질문

:::check[$W$가 어떤 구간 $[p, q]$에서 미분가능하고 도함수가 연속일 수 있는가?]
없습니다. $[p, q]$에서 연속인 도함수는 유계이므로 평균값 정리에 의해 $W$가 그 구간에서 립시츠 연속이 되는데, (5)에 어긋납니다.
:::

:::check[(4)의 증명에서 $c_j$를 $0$으로 두면 무엇을 잃는가?]
$|W(x)|$를 $\frac{1}{2}\omega_j$로 누를 수 없습니다. $W$의 값이 큰 구간에서는 진동이 작아도 $|W|$가 크기 때문입니다. 코사인의 적분이 구간마다 $0$이라 상수를 빼도 적분이 바뀌지 않는다는 것이 진동을 끌어들입니다.
:::
