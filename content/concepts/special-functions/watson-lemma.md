---
title: 왓슨 보조정리
title_en: Watson's Lemma
aliases: [왓슨의 보조정리, 라플라스형 적분의 점근 전개, Watson's lemma, Watson lemma]
kind: lemma
field: special-functions
msc: ["41A60", "44A10"]
level: undergrad
summary: "0 부근에서 φ(t) 를 t 의 거듭제곱의 합으로 어림할 수 있으면, x 가 커질 때 적분 ∫₀^∞ exp(−xt)φ(t)dt 의 점근 전개는 그 합을 항마다 적분한 것이다. 각 항 t^(λ−1) 은 Γ(λ)x^(−λ) 로 바뀌고, 0 에서 떨어진 곳의 φ 는 전개의 계수에 영향을 주지 않는다."
requires: [unbounded-interval-notation, complex-number, complex-field, modulus-of-complex-number, complex-finite-sum, real-power, exponential-function, gamma-function, improper-integral-of-complex-valued-function, continuous-map, asymptotic-expansion, complex-power-of-a-positive-real, laws-of-exponential-function, complex-gamma-function, derivatives-of-cosine-and-sine, limits-of-exponential-logarithm-and-powers]
proof: full
sources:
  - ref: temme-uniform-asymptotic
    loc: "2.1절 Watson's lemma for Laplace-type integrals, 식 (2.1), p.5, 식 (2.2), (2.3)과 그 뒤의 문장, p.6; Example 2.2, pp.6–7"
    checked: original
    note: "출처는 t^{λ−1}f(t)e^{−zt} 의 적분을 다루고, f 가 0 둘레의 원판과 부채꼴에서 해석적이며 지수함수로 눌린다고 가정하여 복소수 z 의 부채꼴에서 (2.2)를 적는다. 증명은 하지 않고, f 를 나머지가 있는 유한 전개로 바꾸면 된다고만 말한 뒤 다른 책을 가리킨다. 이 항목은 x 를 실수로 두는 대신 φ 의 해석성을 요구하지 않고 연속과 (가), (나)만 가정하며, 지수도 늘어나는 양수이면 된다. 증명은 나머지를 거듭제곱과 지수함수의 곱으로 눌러 감마함수의 적분으로 어림하는 것이다. 출처의 (2.2)는 φ(t) = t^{λ−1}f(t), λₙ = λ + n 이고 λ 가 양의 실수, z 가 양의 실수인 경우에 이 항목의 (3)이 된다. Example 2.2 는 변형 베셀 함수의 적분 표시에 이 보조정리를 쓴다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 예시의 수치와 매개변수 적분의 연속의 근거, 단원 글의 일반 문장을 고쳤다. 지휘자가 진술·증명을 읽고 수치 예를 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$(0, \infty)$는 [[unbounded-interval-notation|유계가 아닌 구간의 기호]], 복소수는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 복소수의 유한 합과 빈 합은 [[complex-finite-sum]]의 것이다. 양수의 실수 거듭제곱은 [[real-power]], 실수의 지수함수는 [[exponential-function]], 양의 실수에서의 $\Gamma$는 [[gamma-function|감마함수]]의 것이다. $(0, \infty)$ 위의 복소수값 함수의 이상적분 $\int_0^\infty$와 그 절대수렴은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]], 함수 $(0, \infty) \to \mathbb{C}$의 연속은 [[continuous-map|위상공간 사이의 연속함수]], 점근 전개는 [[asymptotic-expansion|점근 전개]]의 것이다.

$\varphi : (0, \infty) \to \mathbb{C}$를 연속함수라 하고, $T$를 양의 실수, $b$와 $C$를 $0$ 이상인 실수라 하자. $N$은 $0$ 이상인 정수이고 $0 < \lambda_0 < \lambda_1 < \cdots < \lambda_N$은 실수, $a_0, \dots, a_{N-1}$은 복소수이다($N = 0$이면 $a_n$은 없다). 다음 두 조건을 생각한다.

- (가) $0 < t \le T$인 모든 $t$에서
  $$
  \Bigl| \varphi(t) - \sum_{n=0}^{N-1} a_n t^{\lambda_n - 1} \Bigr| \le C\,t^{\lambda_N - 1}
  $$
  이다.
- (나) $t \ge T$인 모든 $t$에서 $|\varphi(t)| \le C \exp(bt)$이다.

다음이 성립한다.

1. (수렴) (가)와 (나)가 성립하면, $x > b$인 모든 실수 $x$에서 이상적분
   $$
   F(x) = \int_0^\infty \exp(-xt)\,\varphi(t)\,dt
   $$
   는 절대수렴한다.
2. (**어림**) (가)와 (나)가 성립하면 실수 $C'$이 있어 $x \ge b + 1$인 모든 실수 $x$에서
   $$
   \begin{aligned}
   &\Bigl| F(x) - \sum_{n=0}^{N-1} a_n \Gamma(\lambda_n)\, x^{-\lambda_n} \Bigr| \\
   &\quad \le C' x^{-\lambda_N}
   \end{aligned}
   $$
   이다. $C'$은 $T$, $b$, $C$, $N$과 수 $a_n$, $\lambda_n$으로 정해지고 $x$와 상관없다. $N = 0$이면 합은 빈 합이고, 결론은 $|F(x)| \le C' x^{-\lambda_0}$이다.
3. (**왓슨 보조정리**) $(\lambda_n)_{n \ge 0}$이 모든 $n$에서 $0 < \lambda_n < \lambda_{n+1}$이고 위로 유계가 아닌 실수열이고, $0$ 이상인 정수 $n$마다 복소수 $a_n$이 정해져 있다고 하자. 양의 실수 $T$와 $0$ 이상인 실수 $b$, $C$가 있어 (나)가 성립하고, $0$ 이상인 모든 정수 $N$에 대하여 $0$ 이상인 실수 $C_N$이 있어 $C$를 $C_N$으로 바꾼 (가)가 성립한다고 하자. 그러면 (1)의 $F : (b, \infty) \to \mathbb{C}$는
   $$
   \sum a_n \Gamma(\lambda_n)\, x^{-\lambda_n}
   $$
   을 점근 전개로 갖는다.
:::

:::english
$(0, \infty)$ is that of the entry on notation for unbounded intervals; complex numbers are those of the entry on complex numbers, the convention of writing a real number in place of a complex number is that of the entry on the field of complex numbers, moduli are those of the entry on the modulus, and finite sums of complex numbers and empty sums are those of the entry on finite sums of complex numbers. Real powers of positive numbers are those of the entry on real powers, the real exponential function is that of its own entry, and $\Gamma$ at positive real numbers is that of the entry on the gamma function. The improper integral $\int_0^\infty$ of a complex-valued function on $(0, \infty)$ and its absolute convergence are those of the entry on improper integrals of complex-valued functions, continuity of functions $(0, \infty) \to \mathbb{C}$ is that of the entry on continuous maps between topological spaces, and asymptotic expansions are those of their own entry.

Let $\varphi : (0, \infty) \to \mathbb{C}$ be continuous, let $T$ be a positive real number and let $b$ and $C$ be real numbers with $b \ge 0$ and $C \ge 0$. Let $N$ be an integer with $N \ge 0$, let $0 < \lambda_0 < \lambda_1 < \cdots < \lambda_N$ be real numbers and $a_0, \dots, a_{N-1}$ complex numbers (for $N = 0$ there are no $a_n$). Consider the following two conditions.

- (a) For all $t$ with $0 < t \le T$,
  $$
  \Bigl| \varphi(t) - \sum_{n=0}^{N-1} a_n t^{\lambda_n - 1} \Bigr| \le C\,t^{\lambda_N - 1}.
  $$
- (b) $|\varphi(t)| \le C \exp(bt)$ for all $t$ with $t \ge T$.

The following hold.

1. (Convergence) If (a) and (b) hold, then for every real $x$ with $x > b$ the improper integral
   $$
   F(x) = \int_0^\infty \exp(-xt)\,\varphi(t)\,dt
   $$
   converges absolutely.
2. (**Estimate**) If (a) and (b) hold, there is a real number $C'$ such that for every real $x$ with $x \ge b + 1$
   $$
   \begin{aligned}
   &\Bigl| F(x) - \sum_{n=0}^{N-1} a_n \Gamma(\lambda_n)\, x^{-\lambda_n} \Bigr| \\
   &\quad \le C' x^{-\lambda_N}.
   \end{aligned}
   $$
   $C'$ is determined by $T$, $b$, $C$, $N$ and the numbers $a_n$, $\lambda_n$, and does not depend on $x$. For $N = 0$ the sum is the empty sum and the conclusion is $|F(x)| \le C' x^{-\lambda_0}$.
3. (**Watson's lemma**) Let $(\lambda_n)_{n \ge 0}$ be a real sequence with $0 < \lambda_n < \lambda_{n+1}$ for every $n$ which is not bounded above, and let a complex number $a_n$ be given for each integer $n \ge 0$. Suppose that there are a positive real number $T$ and real numbers $b \ge 0$, $C \ge 0$ for which (b) holds, and that for every integer $N \ge 0$ there is a real number $C_N \ge 0$ for which (a) with $C$ replaced by $C_N$ holds. Then $F : (b, \infty) \to \mathbb{C}$ of (1) has
   $$
   \sum a_n \Gamma(\lambda_n)\, x^{-\lambda_n}
   $$
   as asymptotic expansion.
:::

## 직관

$x$가 크면 $\exp(-xt)$는 $t = 0$ 바로 곁에서만 크고 나머지에서는 거의 $0$입니다. 그래서 적분 값은 $0$ 부근의 $\varphi$가 정합니다. $0$ 부근에서 $\varphi$가 $t^{\lambda_0 - 1}$의 상수배에 가까우면, 그것만 남겨 적분한 $\int_0^\infty t^{\lambda_0 - 1}\exp(-xt)\,dt = \Gamma(\lambda_0)x^{-\lambda_0}$이 첫 어림값이 됩니다. 다음 항들도 똑같이 바뀝니다.

$t$의 지수가 클수록 $x$의 음의 지수도 커집니다. $0$에서 빨리 작아지는 함수일수록 적분도 빨리 작아진다는 뜻입니다.

(나)는 먼 곳의 $\varphi$가 $\exp(-xt)$를 이기지 못하게 하는 조건입니다. 이 조건만 지키면 $T$ 너머에서 $\varphi$의 값이 무엇이든 전개의 계수는 바뀌지 않습니다.

(3)의 급수는 수렴하지 않는 일이 흔합니다. $\varphi$의 멱급수의 계수에 $\Gamma(\lambda_n)$이 곱해지기 때문입니다.

## 증명

"이상적분 (n)"은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]], "감마 (n)"은 [[complex-gamma-function|복소 감마함수]]의 번호입니다.

:::idea
$\varphi$에서 거듭제곱의 합을 뺀 나머지를 모든 $t > 0$에서 $t^{\lambda_N - 1}\exp\bigl((b + \tfrac12)t\bigr)$의 상수배로 누릅니다. 그러면 적분을 나누지 않고 감마함수의 적분 하나로 어림할 수 있습니다.
:::

:::hint
$t \ge T$에서는 나머지에 $\exp(bt)$가 남습니다. $\exp(t/2)$를 여유로 더 곱해 두면 $t^{\lambda_N - 1}$이 작아지는 경우도 덮을 수 있습니다.
:::

:::proof
$\lambda > 0$이고 $y > 0$이면 감마 (6)을 $s = \lambda$로 쓰고 감마 (2)와 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (1)로 실수의 값으로 옮겨
$$
\int_0^\infty t^{\lambda - 1}\exp(-yt)\,dt = \Gamma(\lambda)\,y^{-\lambda}
$$
를 얻고, 이 이상적분은 절대수렴한다. 이 등식을 식 G라 부른다.

**1의 증명.** $x > b$라 하자. $b \ge 0$이므로 $x > 0$이다. $0 < t \le T$이면 (가)에 의해 $|\varphi(t)| \le \sum_{n=0}^{N-1}|a_n|t^{\lambda_n - 1} + C t^{\lambda_N - 1}$이고, $t \ge T$이면 (나)에 의해 $|\varphi(t)| \le C\exp(bt)$이다. 따라서 모든 $t > 0$에서
$$
\begin{aligned}
&|\exp(-xt)\varphi(t)| \\
&\quad \le \sum_{n=0}^{N-1} |a_n|\, t^{\lambda_n - 1}\exp(-xt) \\
&\qquad + C t^{\lambda_N - 1}\exp(-xt) \\
&\qquad + C\exp(-(x - b)t)
\end{aligned}
$$
이다. 오른쪽의 항은 모두 $0$ 이상이고, 식 G를 차례로 $(\lambda_n, x)$, $(\lambda_N, x)$, $(1, x - b)$에 쓰면 그 이상적분은 모두 수렴한다. 왼쪽의 함수는 연속이므로 이상적분 (1)의 (ii)에 의해 국소 적분가능하고, 이상적분 (5)와 (6)의 (i)에 의해 $F(x)$는 절대수렴한다.

**2의 증명.** $r(t) = \varphi(t) - \sum_{n=0}^{N-1} a_n t^{\lambda_n - 1}$로 두고
$$
\begin{aligned}
&C_1 = C\,(2 + T^{1 - \lambda_N}) \\
&\quad + \sum_{n=0}^{N-1} |a_n|\, T^{\lambda_n - \lambda_N}
\end{aligned}
$$
으로 둔다. 모든 $t > 0$에서
$$
|r(t)| \le C_1\, t^{\lambda_N - 1}\exp\bigl((b + \tfrac12)t\bigr)
$$
임을 보이자. 이 부등식을 식 R이라 부른다.

$0 < t \le T$이면 (가)에 의해 $|r(t)| \le C t^{\lambda_N - 1}$이고, $C \le C_1$이며 $\exp\bigl((b + \tfrac12)t\bigr) \ge 1$이므로 성립한다.

$t \ge T$라 하자. 먼저 $t^{1 - \lambda_N} \le (2 + T^{1 - \lambda_N})\exp(t/2)$이다. $1 - \lambda_N \le 0$이면 $t^{1 - \lambda_N} \le T^{1 - \lambda_N}$이기 때문이다. $0 < 1 - \lambda_N$이면 $\lambda_N > 0$이므로 $1 - \lambda_N < 1$이고, $t \le 1$일 때 $t^{1 - \lambda_N} \le 1$, $t \ge 1$일 때 $t^{1 - \lambda_N} \le t$이므로 $t^{1 - \lambda_N} \le 1 + t \le 2(1 + t/2) \le 2\exp(t/2)$이다([[real-power]]의 (6)과 [[laws-of-exponential-function]]의 (4)). 따라서
$$
\begin{aligned}
&C\exp(bt) \\
&\quad = C\,t^{1 - \lambda_N} \cdot t^{\lambda_N - 1}\exp(bt) \\
&\quad \le C\,(2 + T^{1 - \lambda_N})\, t^{\lambda_N - 1} \\
&\qquad \cdot \exp\bigl((b + \tfrac12)t\bigr)
\end{aligned}
$$
이다. 또 $n < N$이면 $\lambda_n - \lambda_N < 0$이므로 $t^{\lambda_n - 1} = t^{\lambda_n - \lambda_N}\, t^{\lambda_N - 1} \le T^{\lambda_n - \lambda_N}\, t^{\lambda_N - 1}$이다. $|r(t)| \le C\exp(bt) + \sum_{n=0}^{N-1}|a_n|t^{\lambda_n - 1}$이고 $\exp\bigl((b + \tfrac12)t\bigr) \ge 1$이므로 식 R이 성립한다.

이제 $x \ge b + 1$이라 하고 $y = x - b - \tfrac12$로 두면 $y \ge \tfrac12 > 0$이다. 이상적분 (5)와 식 G에 의해
$$
\begin{aligned}
&F(x) - \sum_{n=0}^{N-1} a_n\Gamma(\lambda_n)x^{-\lambda_n} \\
&\quad = \int_0^\infty \exp(-xt)\,r(t)\,dt
\end{aligned}
$$
이고, 식 R과 이상적분 (6)의 (i)과 식 G에 의해 오른쪽의 절댓값은
$$
\begin{aligned}
&C_1 \int_0^\infty t^{\lambda_N - 1}\exp(-yt)\,dt \\
&\quad = C_1\Gamma(\lambda_N)\,y^{-\lambda_N}
\end{aligned}
$$
이하이다. $x \ge b + 1$이므로
$$
\begin{aligned}
\frac{y}{x} &= 1 - \frac{b + \frac12}{x} \\
&\ge 1 - \frac{b + \frac12}{b + 1} = \frac{1}{2b + 2}
\end{aligned}
$$
이다. 곧 $y \ge x/(2b + 2)$이고, $-\lambda_N < 0$이므로 $y^{-\lambda_N} \le (2b + 2)^{\lambda_N}x^{-\lambda_N}$이다. 따라서 $C' = C_1\Gamma(\lambda_N)(2b + 2)^{\lambda_N}$으로 충분하다.

**3의 증명.** $N = 0$의 (가)와 (나)에 (1)을 쓰면 $x > b$에서 $F(x)$가 정해진다($C$와 $C_0$ 가운데 큰 것을 (1)의 $C$로 쓴다). $N \ge 0$이면 $C$와 $C_N$ 가운데 큰 것을 $C$로 하여 (2)를 쓴다. 그러면 실수 $C'$이 있어 $x \ge b + 1$에서 $F(x)$와 $\sum_{n=0}^{N-1} a_n\Gamma(\lambda_n)x^{-\lambda_n}$의 차의 절댓값이 $C' x^{-\lambda_N}$ 이하이다. $N$이 아무 정수여도 그러하므로 [[asymptotic-expansion|점근 전개]]의 (2)에 의해 $F$는 $\sum a_n\Gamma(\lambda_n)x^{-\lambda_n}$을 점근 전개로 갖는다.
:::

## 예시와 반례

:::example[$\cos t$의 라플라스형 적분]
$\varphi(t) = \cos t$라 합시다. [[derivatives-of-cosine-and-sine]]의 (4)의 (ii)에 의해 $\bigl|\cos t - 1 + \tfrac{t^2}{2}\bigr| \le \tfrac{t^4}{24}$이고 $|\cos t| \le 1$입니다. $N = 2$, $\lambda_0 = 1$, $\lambda_1 = 3$, $\lambda_2 = 5$, $T = 1$, $b = 0$, $C = 1$로 (2)를 쓰면, 어떤 상수 $C'$으로 $x \ge 1$에서

$$
\begin{aligned}
&\Bigl| \int_0^\infty \exp(-xt)\cos t\,dt \\
&\quad - \Bigl( \frac{1}{x} - \frac{1}{x^3} \Bigr) \Bigr| \le \frac{C'}{x^5}
\end{aligned}
$$

입니다($\Gamma(1) = 1$, $-\tfrac12\Gamma(3) = -1$). 이 적분의 정확한 값은 $\dfrac{x}{x^2 + 1}$이고, $\dfrac{x}{x^2 + 1} - \dfrac1x + \dfrac{1}{x^3} = \dfrac{1}{x^3(x^2 + 1)}$이므로 어림과 맞습니다.
:::

:::example[지수가 정수가 아닌 전개]
$\varphi(t) = \dfrac{t^{-1/2}}{1 + t}$라 합시다. $t > 0$에서 $|\varphi(t) - t^{-1/2} + t^{1/2}| = \dfrac{t^{3/2}}{1 + t} \le t^{3/2}$이고, $t \ge 1$이면 $|\varphi(t)| \le 1$입니다. $\lambda_0 = \tfrac12$, $\lambda_1 = \tfrac32$, $\lambda_2 = \tfrac52$로 (2)를 쓰고 $\Gamma(\tfrac12) = \sqrt{\pi}$, $\Gamma(\tfrac32) = \tfrac12\sqrt{\pi}$를 넣으면, $F(x)$와 $\sqrt{\pi}\,x^{-1/2} - \tfrac12\sqrt{\pi}\,x^{-3/2}$의 차는 $x \ge 1$에서 $x^{-5/2}$의 상수배 이하입니다. $x = 20$이면 $F(20) = 0.387088\ldots$이고 두 항의 합은 $0.386424\ldots$입니다.
:::

:::counterexample[먼 곳의 조건 (나)가 없는 $\exp(t^2)$]
$\varphi(t) = \exp(t^2)$은 $0$ 부근에서 $|\varphi(t) - 1| \le 2t^2$($0 < t \le 1$)을 만족하므로 (가)에 해당하는 조건은 문제가 없습니다. 그러나 $t \ge x$이면 $\exp(-xt)\exp(t^2) \ge 1$이므로, 어느 실수 $x$에서도 이상적분 $\int_0^\infty \exp(-xt)\exp(t^2)\,dt$는 수렴하지 않습니다.
:::

## 확인 질문

:::check[$\varphi(t) = \exp(-1/t)$이면 $F$의 점근 전개는 무엇인가?]
계수가 모두 $0$입니다. $\lambda_n = n + 1$로 둡시다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (7)에 의해 $t^{-N}\exp(-1/t)$는 $0$의 오른쪽에서 $0$으로 수렴하므로 $(0, 1]$에서 유계이고, 따라서 모든 $N$에서 $a_n = 0$인 (가)가 성립합니다. 그래도 $F(x)$는 양수인 함수의 적분이라 $0$이 아닙니다. $x$의 어떤 거듭제곱보다도 빨리 작아질 뿐입니다.
:::

:::check[(2)에서 $x \ge b + 1$을 $x > b$로 바꾸어도 같은 $C'$이 있는가?]
그렇지 않을 수 있습니다. $b = 1$이고 $\varphi(t) = \exp(t)$이면 $x > 1$에서 $F(x) = \dfrac{1}{x - 1}$입니다. $N = 0$, $\lambda_0 = 1$이면 (2)의 결론은 $\dfrac{1}{x - 1} \le \dfrac{C'}{x}$인데, $x$가 $1$에 가까워지면 왼쪽은 얼마든지 커지고 오른쪽은 $C'$ 이하입니다. $x \ge 2$에서는 $C' = 2$로 충분합니다.
:::
