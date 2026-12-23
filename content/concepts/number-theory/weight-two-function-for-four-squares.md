---
title: 네 제곱수를 세는 무게 2 의 함수
title_en: The Weight-Two Function for Four Squares
aliases: [4E₂(2z) − E₂(z/2), 4 의 배수가 아닌 약수의 합, "sum of divisors not divisible by 4", "weight two Eisenstein series of level 4"]
kind: theorem
field: number-theory
msc: ["11F11", "11A25"]
level: undergrad
summary: "𝚽(z) = (4𝐄₂(2z) − 𝐄₂(z/2))/3 는 상수항이 1 이고 𝗋ⁿ 의 계수가 n 의 약수 가운데 4 의 배수가 아닌 것의 합의 8배인 함수이다. z 를 −1/z 로 바꾸면 −z² 배가 되고, 1 가까이로 옮겨 z² 으로 나누면 𝗋 의 홀수 거듭제곱만 남는다."
requires: [upper-half-plane, theta-function-on-upper-half-plane, weight-two-eisenstein-series, transformation-of-weight-two-eisenstein-series, divisor-power-sums, divisor-functions, divisor-pairs, sum-over-a-finite-set, linearity-and-order-of-finite-sums, divisibility, even-and-odd, q-expansion, operations-on-q-expansions, complex-derivative-rules, complex-field, modulus-of-complex-number, power-of-a-complex-number, complex-exponential-function, addition-law-of-complex-exponential, complex-series, absolute-convergence-of-complex-series]
proof: full
sources:
  - ref: cohen-introduction-modular-forms
    loc: "6.3절, p.45; Exercise 6.6 의 1, 2, pp.45–46"
    checked: original
    note: "출처는 NE₂(Nτ) − E₂(τ) 가 군 Γ₀(N) 의 무게 2 의 모듈러 형식임을 비정칙인 보정 E₂*(τ) = E₂(τ) − 3/(πℑ(τ)) 로 보인다. (3)과 (4)의 증명은 보정을 쓰지 않고 𝐄₂ 의 변환식에서 나오는 일차항이 서로 지워지는 것을 직접 셈한다. N = 4 이고 τ = z/2 이면 4E₂(4τ) − E₂(τ) 는 이 항목의 3𝚽(z) 이다. Exercise 6.6 의 1 은 2E₂(2τ) − E₂(τ) 와 4E₂(4τ) − E₂(τ) 가 M₂(Γ₀(4)) 의 기저임을 묻고, 2 의 식 σ₁(n) − 4σ₁(n/4) 은 (1)의 (i)의 오른쪽이다."
  - ref: eastwood-moore-four-squares
    loc: "p.24 의 각주; 10절 Corollary 3 과 그 증명, p.22; 10절 끝의 전개식, p.23; 1절 (2), p.2"
    checked: original
    note: "각주에는 네 제곱의 합으로 쓰는 방법의 수가 4 로 나누어떨어지지 않는 약수의 합의 8배라고 적혀 있다. (1)의 합이 그것이다. Corollary 3 은 L(τ) − L(τ + 1/2) 을 다룬다. 출처의 L 은 𝐄₂ 이고, p.23 의 전개식 L(τ) − L(τ + 1/2) = −48(q + 4q³ + 6q⁵ + ⋯) 은 (4)의 마지막 식의 급수에 상수를 곱한 것과 같은 꼴이다. p.2 의 θ⁴ 의 전개에서 q 부터 q⁸ 까지의 계수를 8 로 나눈 1, 3, 4, 3, 6, 12, 8, 3 은 예시 '전개의 처음 몇 항'의 수와 같다. 확인 질문 '(4)의 마지막 급수에 짝수 거듭제곱이 없다는 것을 (2)와 어떻게 견줄 수 있습니까?'의 급수도 p.23 의 전개식에 상수를 곱한 꼴이다."
  - ref: stein-modular-forms
    loc: "5.3절 Explicit Basis for the Eisenstein Subspace, Theorem 5.8, p.88"
    checked: original
    note: "t > 1 이면 E₂(q) − tE₂(qᵗ) 가 M₂(Γ₀(t)) 의 모듈러 형식이라고 적는다. 출처의 E₂ 는 q 의 계수가 1 이 되게 맞춘 것이어서 𝐄₂ 의 −1/24 배이다. t = 4 이고 q 를 𝗋 로 읽으면 이 항목의 𝚽 의 1/8 배이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 함수 $\mathbf{E}_2 : \mathfrak{H} \to \mathbb{C}$는 [[weight-two-eisenstein-series|무게 2 의 아이젠슈타인 급수]]의 것이다. 약수의 합 $\sigma_1(n)$은 [[divisor-power-sums|약수의 거듭제곱의 합]]과 [[divisor-functions|약수의 개수와 합]], 양의 약수 전체의 집합 $\operatorname{Div}(n)$은 [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]], 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 거듭제곱은 [[power-of-a-complex-number]], 지수함수 $\exp$는 [[complex-exponential-function]], 급수의 합과 절대수렴은 [[complex-series]]와 [[absolute-convergence-of-complex-series]]의 것이다. $z \in \mathfrak{H}$에 대하여 $\mathsf{r} = \exp(\pi i z)$로 쓴다. $0 < |\mathsf{r}| = \exp(-\pi \operatorname{Im} z) < 1$이다([[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 (1)).

**$4$의 배수가 아닌 약수의 합.** 자연수 $n$에 대하여
$$
\sum_{\substack{d \mid n \\ 4 \nmid d}} d
$$
는 유한집합 $\{d \in \operatorname{Div}(n) : 4 \nmid d\}$ 위에서 $d$를 더한 것이다. 곧 $n$의 양의 약수 가운데 $4$의 배수가 아닌 것을 모두 더한 수이다.

**함수 $\mathbf{\Phi}$.** $z \in \mathfrak{H}$이면 $2z$, $z/2 \in \mathfrak{H}$이다.
$$
\mathbf{\Phi}(z) = \frac{1}{3}\Bigl(4\,\mathbf{E}_2(2z) - \mathbf{E}_2\Bigl(\frac{z}{2}\Bigr)\Bigr)
$$
로 함수 $\mathbf{\Phi} : \mathfrak{H} \to \mathbb{C}$를 정한다. 굵은 글자 $\mathbf{\Phi}$는 이 항목과 이것을 인용하는 곳에서 쓰는 이름이다.

다음이 성립한다. 아래에서 $z \in \mathfrak{H}$이고 $n$은 자연수이다. $n/2$나 $n/4$가 자연수가 아니면 $\sigma_1(n/2)$, $\sigma_1(n/4)$은 $0$으로 읽는다.

1. ($4$의 배수가 아닌 약수의 합)
   - (i) 이 합은 자연수이고
     $$
     \sum_{\substack{d \mid n \\ 4 \nmid d}} d = \sigma_1(n) - 4\,\sigma_1\Bigl(\frac{n}{4}\Bigr)
     $$
     이다.
   - (ii) $n$이 홀수이면 이 합은 $\sigma_1(n)$이다. $n = 2^s m$이고 $s$가 자연수, $m$이 홀수인 자연수이면 이 합은 $3\sigma_1(m)$이다.
2. (전개) $\mathbf{\Phi}$는 정칙함수이고 $\mathbf{\Phi}(z + 2) = \mathbf{\Phi}(z)$이다. 또
   $$
   \begin{aligned}
   &\mathbf{\Phi}(z) = 1 \\
   &\quad + 8\sum_{n=1}^{\infty} \Bigl(\sum_{\substack{d \mid n \\ 4 \nmid d}} d\Bigr) \mathsf{r}^n, \\
   &\mathbf{\Phi}(z + 1) = 1 \\
   &\quad + 8\sum_{n=1}^{\infty} (-1)^n \Bigl(\sum_{\substack{d \mid n \\ 4 \nmid d}} d\Bigr) \mathsf{r}^n
   \end{aligned}
   $$
   이고 두 급수는 절대수렴한다.
3. ($-1/z$에서의 값) $\mathbf{\Phi}(-1/z) = -z^2\,\mathbf{\Phi}(z)$이다.
4. ($1$ 가까이에서의 값)
   $$
   \begin{aligned}
   &\mathbf{E}_2\Bigl(z + \frac{1}{2}\Bigr) = -\mathbf{E}_2(z) \\
   &\qquad + 6\,\mathbf{E}_2(2z) - 4\,\mathbf{E}_2(4z), \\
   &3\,\mathbf{\Phi}(z + 1) = 8\,\mathbf{E}_2(2z) \\
   &\qquad - 6\,\mathbf{E}_2(z) + \mathbf{E}_2\Bigl(\frac{z}{2}\Bigr)
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   &3z^{-2}\,\mathbf{\Phi}\Bigl(1 - \frac{1}{z}\Bigr) \\
   &\quad = 2\,\mathbf{E}_2\Bigl(\frac{z}{2}\Bigr) - 6\,\mathbf{E}_2(z) \\
   &\qquad + 4\,\mathbf{E}_2(2z), \\
   &z^{-2}\,\mathbf{\Phi}\Bigl(1 - \frac{1}{z}\Bigr) \\
   &\quad = -16\sum_{k=0}^{\infty} \sigma_1(2k + 1)\,\mathsf{r}^{2k+1}
   \end{aligned}
   $$
   이다. 마지막 급수는 절대수렴한다.
5. (크기) $c$가 양의 실수이면 실수 $C$가 있어 $\operatorname{Im} z \ge c$인 모든 $z \in \mathfrak{H}$에서
   $$
   \begin{aligned}
   |\mathbf{\Phi}(z) - 1| &\le C\,|\mathsf{r}|, \\
   |\mathbf{\Phi}(z + 1) - 1| &\le C\,|\mathsf{r}|, \\
   \Bigl|z^{-2}\,\mathbf{\Phi}\Bigl(1 - \frac{1}{z}\Bigr)\Bigr| &\le C\,|\mathsf{r}|
   \end{aligned}
   $$
   이다.
:::

:::english
The upper half-plane $\mathfrak{H}$ and the function $\mathbf{E}_2 : \mathfrak{H} \to \mathbb{C}$ are as in their entries. The sum of divisors $\sigma_1(n)$, the set $\operatorname{Div}(n)$ of all positive divisors, and sums over finite sets are as in their entries. The operations of the field $\mathbb{C}$, the convention for writing real numbers in place of complex numbers, powers, the exponential function $\exp$, sums of series and absolute convergence are as in their entries. For $z \in \mathfrak{H}$ write $\mathsf{r} = \exp(\pi i z)$. Then $0 < |\mathsf{r}| = \exp(-\pi \operatorname{Im} z) < 1$.

**The sum of the divisors not divisible by $4$.** For a natural number $n$, $\sum_{d \mid n,\ 4 \nmid d} d$ is the sum of $d$ over the finite set $\{d \in \operatorname{Div}(n) : 4 \nmid d\}$. That is, it is the sum of all positive divisors of $n$ that are not multiples of $4$.

**The function $\mathbf{\Phi}$.** If $z \in \mathfrak{H}$, then $2z$, $z/2 \in \mathfrak{H}$. Define $\mathbf{\Phi} : \mathfrak{H} \to \mathbb{C}$ by $\mathbf{\Phi}(z) = \frac{1}{3}\bigl(4\,\mathbf{E}_2(2z) - \mathbf{E}_2(z/2)\bigr)$. The bold letter $\mathbf{\Phi}$ is a name used in this entry and where it is cited.

The following hold, where $z \in \mathfrak{H}$ and $n$ is a natural number. If $n/2$ or $n/4$ is not a natural number, $\sigma_1(n/2)$ or $\sigma_1(n/4)$ is read as $0$.

(1) (The sum of the divisors not divisible by $4$) (i) This sum is a natural number and equals $\sigma_1(n) - 4\,\sigma_1(n/4)$. (ii) If $n$ is odd, this sum is $\sigma_1(n)$. If $n = 2^s m$ with $s$ a natural number and $m$ an odd natural number, this sum is $3\sigma_1(m)$.

(2) (Expansion) $\mathbf{\Phi}$ is holomorphic and $\mathbf{\Phi}(z + 2) = \mathbf{\Phi}(z)$. Moreover $\mathbf{\Phi}(z) = 1 + 8\sum_{n=1}^{\infty} \bigl(\sum_{d \mid n,\ 4 \nmid d} d\bigr) \mathsf{r}^n$ and $\mathbf{\Phi}(z + 1) = 1 + 8\sum_{n=1}^{\infty} (-1)^n \bigl(\sum_{d \mid n,\ 4 \nmid d} d\bigr) \mathsf{r}^n$, and both series converge absolutely.

(3) (The value at $-1/z$) $\mathbf{\Phi}(-1/z) = -z^2\,\mathbf{\Phi}(z)$.

(4) (Values near $1$) $\mathbf{E}_2(z + \frac{1}{2}) = -\mathbf{E}_2(z) + 6\,\mathbf{E}_2(2z) - 4\,\mathbf{E}_2(4z)$ and $3\,\mathbf{\Phi}(z + 1) = 8\,\mathbf{E}_2(2z) - 6\,\mathbf{E}_2(z) + \mathbf{E}_2(z/2)$. Also $3z^{-2}\,\mathbf{\Phi}(1 - 1/z) = 2\,\mathbf{E}_2(z/2) - 6\,\mathbf{E}_2(z) + 4\,\mathbf{E}_2(2z)$ and $z^{-2}\,\mathbf{\Phi}(1 - 1/z) = -16\sum_{k=0}^{\infty} \sigma_1(2k + 1)\,\mathsf{r}^{2k+1}$. The last series converges absolutely.

(5) (Size) If $c$ is a positive real number, there is a real number $C$ such that for every $z \in \mathfrak{H}$ with $\operatorname{Im} z \ge c$, $|\mathbf{\Phi}(z) - 1| \le C\,|\mathsf{r}|$, $|\mathbf{\Phi}(z + 1) - 1| \le C\,|\mathsf{r}|$ and $|z^{-2}\,\mathbf{\Phi}(1 - 1/z)| \le C\,|\mathsf{r}|$.
:::

## 직관

네 제곱수를 세는 함수 $\mathbf{\Theta}^4$은 두 가지 규칙을 지킵니다. $z$를 $2$만큼 옮겨도 그대로이고, $-1/z$로 바꾸면 $-z^2$배가 됩니다. $\mathbf{\Theta}^4$의 계수를 알려면, 계수를 이미 아는 함수 가운데 같은 두 규칙을 지키는 것을 찾아 견주면 됩니다.

$\mathbf{E}_2$의 계수는 약수의 합이라 잘 알지만, $\mathbf{E}_2(-1/z)$에는 $z^2\mathbf{E}_2(z)$ 말고도 $z$의 상수배인 군더더기 항이 붙습니다. 그런데 $\mathbf{E}_2(2z)$와 $\mathbf{E}_2(z/2)$에 $-1/z$를 넣으면 $z^2$의 상수배가 붙은 채로 두 함수가 서로 자리를 바꾸고, 군더더기도 각각 $z$의 상수배입니다. 두 함수를 $4 : -1$로 섞으면 군더더기가 정확히 지워집니다. $3$으로 나눈 것은 상수항을 $1$로 맞추기 위해서입니다.

$1$ 가까이에서의 값도 알아야 합니다. $z$를 $1$만큼 옮기면 $\mathbf{E}_2(z/2)$가 반 칸 움직이는데, 반 칸 옮긴 $\mathbf{E}_2$는 옮기지 않은 세 함수로 적을 수 있습니다. 계수로 보면 $\sigma_1(2m) = 3\sigma_1(m) - 2\sigma_1(m/2)$라는 등식입니다. 여기에 다시 $-1/z$를 넣으면 (4)의 식이 되고, 상수항은 $2 - 6 + 4 = 0$으로 사라집니다.

## 증명

:::idea
$z = 2u$로 두면 $\mathbf{\Phi}$에 나오는 함수는 모두 $u$의 $q$-전개를 갖는다. 전개의 등식은 계수를 견주어, 변환식은 $\mathbf{E}_2$의 변환식을 세 점에 써서 얻는다.
:::

:::hint
$4$의 배수인 약수는 $4e$ 꼴이고, $4e \mid n$은 $e \mid n/4$와 같은 말입니다.
:::

:::hint
$-2/z = -1/(z/2)$이고 $-1/(2z)$는 $2z$를 바꾼 것입니다. $\mathbf{E}_2$의 변환식을 $z/2$, $z$, $2z$에 쓰세요.
:::

:::hint
$\mathbf{E}_2(z + \frac12)$의 $n$번째 계수는 $\mathbf{E}_2$의 것에 $(-1)^n$을 곱한 것입니다. $n$이 짝수일 때와 홀수일 때를 나누어 오른쪽과 견주세요.
:::

:::proof
[[upper-half-plane|상반평면]]의 (3)에 의해 $z \in \mathfrak{H}$이면 $2z$, $z/2$, $z + 1$, $-1/z$, $1 - 1/z$는 모두 $\mathfrak{H}$의 점이다.

**1의 증명.** (i) $n$의 양의 약수를 $4$의 배수가 아닌 것과 $4$의 배수인 것으로 나눈다. $4$의 배수인 약수가 있으면 $4 \mid n$이다. 따라서 $n/4$가 자연수가 아니면 $4$의 배수인 약수는 없고, 합은 $\sigma_1(n) = \sigma_1(n) - 4 \cdot 0$이다. $n/4$가 자연수라 하자. $e$를 $4e$로 보내는 함수는 $\operatorname{Div}(n/4)$에서 $\{d \in \operatorname{Div}(n) : 4 \mid d\}$로의 전단사이다. $4e \cdot b = n$인 것과 $e \cdot b = n/4$인 것이 같은 말이기 때문이다. 그러므로 $4$의 배수인 약수의 합은 $4\sigma_1(n/4)$이다([[sum-over-a-finite-set|유한집합 위의 합]], [[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]). $1$은 $4$의 배수가 아닌 약수이므로 왼쪽의 합은 자연수를 하나 이상 더한 것이고, 자연수이다.

(ii) $n$이 홀수이면 $n/4$는 자연수가 아니므로 (i)에서 합은 $\sigma_1(n)$이다. $n = 2^s m$이고 $s \ge 1$, $m$이 홀수라 하자. $\sigma_1$은 곱셈적이고 $\gcd(2^j, m) = 1$이므로 $0$ 이상인 모든 정수 $j$에서 $\sigma_1(2^j m) = \sigma_1(2^j)\,\sigma_1(m) = (2^{j+1} - 1)\,\sigma_1(m)$이다([[divisor-functions|약수의 개수와 합]]의 (2), (3)). $s = 1$이면 $n = 2m$은 $4$의 배수가 아니므로 (i)의 합은 $\sigma_1(2m) = 3\sigma_1(m)$이다. $s \ge 2$이면 $n/4 = 2^{s-2} m$이고
$$
\begin{aligned}
&\sigma_1(n) - 4\sigma_1(n/4) \\
&\quad = \bigl((2^{s+1} - 1) \\
&\qquad - 4(2^{s-1} - 1)\bigr)\sigma_1(m) \\
&\quad = 3\sigma_1(m)
\end{aligned}
$$
이다.

**2의 증명.** $\mathbf{E}_2$는 정칙함수이므로([[weight-two-eisenstein-series|무게 2 의 아이젠슈타인 급수]]의 (1)) $\mathbf{\Phi}$도 정칙함수이다([[complex-derivative-rules|복소 미분의 법칙]]의 (1), (5)). $u \in \mathfrak{H}$에 대하여
$$
\begin{aligned}
g(u) &= \mathbf{\Phi}(2u) \\
&= \frac{1}{3}\bigl(4\,\mathbf{E}_2(4u) - \mathbf{E}_2(u)\bigr)
\end{aligned}
$$
로 함수 $g : \mathfrak{H} \to \mathbb{C}$를 정한다. $\mathbf{E}_2$는 $q$-전개를 갖고 그 상수항은 $1$, $n \ge 1$에서의 계수는 $-24\sigma_1(n)$이다. 그러므로 [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (3)과 (1)의 (ii)에 의해 $g$는 $q$-전개를 갖고, 상수항은 $\frac{4 - 1}{3} = 1$이며 $n \ge 1$에서의 계수는
$$
\begin{aligned}
&\frac{1}{3}\Bigl(-96\,\sigma_1\Bigl(\frac{n}{4}\Bigr) + 24\,\sigma_1(n)\Bigr) \\
&\quad = 8\Bigl(\sigma_1(n) - 4\,\sigma_1\Bigl(\frac{n}{4}\Bigr)\Bigr)
\end{aligned}
$$
이다. (1)의 (i)에 의해 이것은 $4$의 배수가 아닌 약수의 합의 $8$배이다. $z \in \mathfrak{H}$에 대하여 $u = z/2$로 두면 $\mathbf{\Phi}(z) = g(u)$이고 $\exp(2\pi i u) = \mathsf{r}$이므로 첫째 등식이 나온다. $g(u + 1) = g(u)$이므로 $\mathbf{\Phi}(z + 2) = \mathbf{\Phi}(z)$이다. 첫째 등식을 점 $z + 1$에 쓴다. $\exp(\pi i(z + 1)) = -\mathsf{r}$이므로([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]) $\mathsf{r}^n$의 자리에 $(-1)^n\mathsf{r}^n$이 오고, 둘째 등식이 나온다. $q$-전개는 절대수렴하므로([[q-expansion|주기함수의 q-전개]]의 (4)) 두 급수는 절대수렴한다.

**3의 증명.** [[transformation-of-weight-two-eisenstein-series|E₂ 의 변환식]]의 (1)을 세 점 $z/2$, $z$, $2z$에 쓰면 다음과 같다.
$$
\begin{aligned}
\mathbf{E}_2\Bigl(-\frac{2}{z}\Bigr) &= \frac{z^2}{4}\,\mathbf{E}_2\Bigl(\frac{z}{2}\Bigr) + \frac{6z}{2\pi i}, \\
\mathbf{E}_2\Bigl(-\frac{1}{z}\Bigr) &= z^2\,\mathbf{E}_2(z) + \frac{12z}{2\pi i}, \\
\mathbf{E}_2\Bigl(-\frac{1}{2z}\Bigr) &= 4z^2\,\mathbf{E}_2(2z) + \frac{24z}{2\pi i}
\end{aligned}
$$
$\mathbf{\Phi}$의 정의에 $-1/z$를 넣고 첫째 식과 셋째 식을 쓴다.
$$
\begin{aligned}
&3\,\mathbf{\Phi}\Bigl(-\frac{1}{z}\Bigr) \\
&\quad = 4\,\mathbf{E}_2\Bigl(-\frac{2}{z}\Bigr) - \mathbf{E}_2\Bigl(-\frac{1}{2z}\Bigr) \\
&\quad = z^2\,\mathbf{E}_2\Bigl(\frac{z}{2}\Bigr) - 4z^2\,\mathbf{E}_2(2z) \\
&\qquad + \frac{(24 - 24)z}{2\pi i} \\
&\quad = -3z^2\,\mathbf{\Phi}(z)
\end{aligned}
$$

**4의 증명.** (첫째 등식) 양변은 $z$의 함수로서 $q$-전개를 갖는다. 왼쪽은 $\exp\bigl(2\pi i(z + \tfrac12)\bigr) = -\exp(2\pi i z)$이므로 [[q-expansion|주기함수의 q-전개]]의 (5)에 의해 $q$-전개를 갖고, 상수항은 $1$, $n \ge 1$에서의 계수는 $-24(-1)^n\sigma_1(n)$이다. 오른쪽은 [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (3)과 (1)의 (ii)에 의해 상수항이 $-1 + 6 - 4 = 1$이고 $n \ge 1$에서의 계수가
$$
\begin{aligned}
-24\Bigl(&-\sigma_1(n) + 6\,\sigma_1\Bigl(\frac{n}{2}\Bigr) \\
&- 4\,\sigma_1\Bigl(\frac{n}{4}\Bigr)\Bigr)
\end{aligned}
$$
이다. $n$이 홀수이면 괄호 안은 $-\sigma_1(n)$이다. $n = 2m$이면 [[divisor-power-sums|약수의 거듭제곱의 합]]의 (4)에서 $6\sigma_1(m) - 4\sigma_1(m/2) = 2\sigma_1(2m)$이므로 괄호 안은 $\sigma_1(2m)$이다. 두 경우 모두 $(-1)^n\sigma_1(n)$이므로 양변의 계수가 같고, 두 함수는 같다.

(둘째 등식) 첫째 등식을 점 $z/2$에 쓰면 $\mathbf{E}_2(\frac{z}{2} + \frac12) = -\mathbf{E}_2(\frac{z}{2}) + 6\,\mathbf{E}_2(z) - 4\,\mathbf{E}_2(2z)$이다. $\mathbf{E}_2(2z + 2) = \mathbf{E}_2(2z)$이므로
$$
\begin{aligned}
&3\,\mathbf{\Phi}(z + 1) \\
&\quad = 4\,\mathbf{E}_2(2z + 2) - \mathbf{E}_2\Bigl(\frac{z}{2} + \frac{1}{2}\Bigr) \\
&\quad = 8\,\mathbf{E}_2(2z) - 6\,\mathbf{E}_2(z) + \mathbf{E}_2\Bigl(\frac{z}{2}\Bigr)
\end{aligned}
$$
이다.

(셋째 등식) 둘째 등식에서 $z$의 자리에 $-1/z$를 넣고 (3)의 증명의 세 식을 쓴다.
$$
\begin{aligned}
&3\,\mathbf{\Phi}\Bigl(1 - \frac{1}{z}\Bigr) \\
&\quad = 8\,\mathbf{E}_2\Bigl(-\frac{2}{z}\Bigr) - 6\,\mathbf{E}_2\Bigl(-\frac{1}{z}\Bigr) \\
&\qquad + \mathbf{E}_2\Bigl(-\frac{1}{2z}\Bigr) \\
&\quad = 2z^2\,\mathbf{E}_2\Bigl(\frac{z}{2}\Bigr) - 6z^2\,\mathbf{E}_2(z) \\
&\qquad + 4z^2\,\mathbf{E}_2(2z) \\
&\qquad + \frac{(48 - 72 + 24)z}{2\pi i}
\end{aligned}
$$
마지막 항은 $0$이다. 양변에 $z^{-2}$을 곱하면 셋째 등식이다.

(넷째 등식) $u \in \mathfrak{H}$에 대하여 $z = 2u$로 두고 $h(u) = z^{-2}\,\mathbf{\Phi}(1 - 1/z)$로 함수 $h : \mathfrak{H} \to \mathbb{C}$를 정한다. 셋째 등식에 의해
$$
\begin{aligned}
h(u) = \frac{1}{3}\bigl(&2\,\mathbf{E}_2(u) - 6\,\mathbf{E}_2(2u) \\
&+ 4\,\mathbf{E}_2(4u)\bigr)
\end{aligned}
$$
이므로 $h$는 $q$-전개를 갖고, 상수항은 $\frac{2 - 6 + 4}{3} = 0$이며 $n \ge 1$에서의 계수는
$$
\begin{aligned}
-16\Bigl(&\sigma_1(n) - 3\,\sigma_1\Bigl(\frac{n}{2}\Bigr) \\
&+ 2\,\sigma_1\Bigl(\frac{n}{4}\Bigr)\Bigr)
\end{aligned}
$$
이다. $n$이 홀수이면 이것은 $-16\sigma_1(n)$이고, $n = 2m$이면 [[divisor-power-sums|약수의 거듭제곱의 합]]의 (4)에 의해 $0$이다. $\exp(2\pi i u) = \mathsf{r}$이므로 $h(u)$는 홀수 $n$에서의 항 $-16\sigma_1(n)\mathsf{r}^n$만 남은 급수의 합이다. 짝수 번째 항이 $0$인 급수에서 $0$인 항을 빼도 부분합의 값은 바뀌지 않으므로 $n = 2k + 1$로 적은 식이 나오고, 절대수렴도 그대로이다.

**5의 증명.** $\operatorname{Im} z \ge c$이고 $u = z/2$이면 $\operatorname{Im} u \ge c/2$이고 $\exp(-2\pi \operatorname{Im} u) = |\mathsf{r}|$이다. 위의 $g$와 $h$, 그리고 $u$에서의 값이 $\mathbf{\Phi}(2u + 1)$인 함수 $g_1$은 $q$-전개를 갖고 상수항은 차례로 $1$, $0$, $1$이다. $g_1$이 $q$-전개를 갖는다는 것은 (2)의 둘째 등식과 [[q-expansion|주기함수의 q-전개]]의 (5)에서 나온다. 그 (6)의 (ii)를 양의 실수 $c/2$와 세 함수에 쓰면, 함수마다 실수가 하나씩 있어 $|g(u) - 1|$, $|g_1(u) - 1|$, $|h(u)|$가 각각 그 실수와 $\exp(-2\pi \operatorname{Im} u) = |\mathsf{r}|$의 곱 이하이다. $C$를 세 실수 가운데 가장 큰 것으로 두면 된다.
:::

## 예시와 반례

:::example[전개의 처음 몇 항]
$n = 1$부터 $8$까지 $4$의 배수가 아닌 약수의 합은 $1$, $3$, $4$, $3$, $6$, $12$, $8$, $3$입니다. 예를 들어 $n = 8$의 약수 $1$, $2$, $4$, $8$에서 $1$과 $2$만 남습니다. 그러므로
$$
\begin{aligned}
&\mathbf{\Phi}(z) \\
&\quad = 1 + 8\mathsf{r} + 24\mathsf{r}^2 + 32\mathsf{r}^3 \\
&\qquad + 24\mathsf{r}^4 + 48\mathsf{r}^5 + 96\mathsf{r}^6 \\
&\qquad + 64\mathsf{r}^7 + 24\mathsf{r}^8 + \cdots
\end{aligned}
$$
입니다.
:::

:::example[$z = i$에서의 값]
(3)에 $z = i$를 넣으면 $-1/i = i$이고 $-i^2 = 1$이므로 아무 정보도 나오지 않습니다. 정의로 셈하면 $\mathbf{\Phi}(i) = \frac13\bigl(4\,\mathbf{E}_2(2i) - \mathbf{E}_2(i/2)\bigr)$입니다. 한편 $\mathbf{E}_2$의 변환식을 $2i$에 쓰면 $\mathbf{E}_2(i/2) = -4\,\mathbf{E}_2(2i) + \frac{12}{\pi}$이므로
$$
\mathbf{\Phi}(i) = \frac{8}{3}\,\mathbf{E}_2(2i) - \frac{4}{\pi}
$$
입니다. $\mathbf{E}_2(2i)$는 약 $0.9999163$이고 $\mathbf{\Phi}(i)$는 약 $1.3932039$입니다.
:::

:::counterexample[계수 4 를 2 로 바꾼 함수]
$z$에서의 값이 $2\,\mathbf{E}_2(2z) - \mathbf{E}_2(z/2)$인 함수를 $\mathbf{\Phi}$ 대신 쓸 수 있을까요? $-1/z$를 넣으면
$$
\begin{aligned}
&2\,\mathbf{E}_2\Bigl(-\frac{2}{z}\Bigr) - \mathbf{E}_2\Bigl(-\frac{1}{2z}\Bigr) \\
&\quad = \frac{z^2}{2}\,\mathbf{E}_2\Bigl(\frac{z}{2}\Bigr) - 4z^2\,\mathbf{E}_2(2z) \\
&\qquad - \frac{12z}{2\pi i}
\end{aligned}
$$
입니다. 일차항이 남습니다. $z^2$이 곱해진 부분도 처음 함수의 상수배가 아닙니다. (3)에서는 계수의 비 $4 : -1$ 덕분에 두 가지가 함께 맞았습니다.
:::

## 확인 질문

:::check[(4)의 마지막 급수에 짝수 거듭제곱이 없다는 것을 (2)와 어떻게 견줄 수 있습니까?]
(2)의 두 급수를 빼면 짝수 $n$의 항이 지워지고
$$
\begin{aligned}
&\mathbf{\Phi}(z) - \mathbf{\Phi}(z + 1) \\
&\quad = 16\sum_{k=0}^{\infty} \sigma_1(2k + 1)\,\mathsf{r}^{2k+1}
\end{aligned}
$$
입니다. 홀수 $n$에서는 $4$의 배수인 약수가 없어 합이 $\sigma_1(n)$이기 때문입니다. 오른쪽은 (4)의 마지막 급수의 부호를 바꾼 것이므로 $\mathbf{\Phi}(z) - \mathbf{\Phi}(z + 1) = -z^{-2}\,\mathbf{\Phi}(1 - 1/z)$입니다.
:::

:::check[$\mathbf{\Phi}(z + 1) = \mathbf{\Phi}(z)$가 모든 $z$에서 성립합니까?]
아닙니다. 위의 차 $\mathbf{\Phi}(z) - \mathbf{\Phi}(z + 1)$은 $z = it$에서 모든 항이 양수인 급수의 합이므로 $0$보다 큽니다. $\mathbf{\Phi}$의 주기는 $2$이고, $1$만큼 옮기면 $\mathsf{r}$의 홀수 거듭제곱의 부호가 바뀝니다. 그래서 $\mathbf{\Phi}$는 무게 $2$인 모듈러 형식이 아닙니다.
:::
