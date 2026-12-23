---
title: 야코비의 네 제곱수 정리
title_en: Jacobi's Four-Square Theorem
aliases: [네 제곱수의 합으로 쓰는 방법의 개수, "Jacobi four-square theorem", "number of representations as a sum of four squares"]
kind: theorem
field: number-theory
msc: ["11E25", "11F27"]
level: undergrad
summary: "자연수 n 을 정수 네 개의 제곱의 합으로 쓰는 방법의 수는 n 의 약수 가운데 4 의 배수가 아닌 것의 합의 8배이다. 세타 함수의 네제곱과 무게 2 의 아이젠슈타인 급수로 만든 함수가 같다는 등식의 계수를 견주어 얻는다. 특히 모든 자연수는 정수 네 개의 제곱의 합이다."
requires: [upper-half-plane, theta-function-on-upper-half-plane, theta-fourth-power-under-s, theta-at-the-cusp-one, weight-two-eisenstein-series, weight-two-function-for-four-squares, product-of-three-transforms, divisor-power-sums, divisor-functions, prime-number, even-and-odd, operations-on-q-expansions, complex-derivative-rules, complex-triangle-inequality, complex-exponential-function, complex-series]
proof: full
sources:
  - ref: cohen-introduction-modular-forms
    loc: "6.3절, Exercise 6.6 의 1, 2, pp.45–46; Remark 6.7, p.46"
    checked: original
    note: "출처는 r₄(n) = 8(σ₁(n) − 4σ₁(n/4)) 를 연습문제로 두고 M₂(Γ₀(4)) 의 차원 공식과 E₂ 의 푸리에 전개로 풀게 한다. 이어서 모든 정수가 네 제곱수의 합이라는 정리가 이 식에서 나온다는 것을 보이라고 한다. 이 항목은 차원 공식 대신 세 변환의 곱을 쓴다. 출처의 θ(τ) 는 𝚯(2τ) 이고 q 의 지수가 이 항목의 𝗋 의 지수에 해당한다. Remark 6.7 은 제곱수 k 개의 합으로 쓰는 방법의 수의 공식이 k = 1, 2, …, 8 과 10 에서 있다고 적는다."
  - ref: eastwood-moore-four-squares
    loc: "1절 (1), (2) 와 그 사이의 글, p.2; 10절의 끝과 각주, p.24"
    checked: original
    note: "출처는 라그랑주가 1770년에 모든 자연수가 네 제곱수의 합임을, 야코비가 1834년에 방법의 수의 공식을 보였다고 적는다. 출처가 증명하는 것은 홀수 거듭제곱만 모은 등식 (2)이고, 전체 공식이 (2)에서 초등적으로 나온다고 각주에 적는다. (5)의 가운데 식이 출처의 (2)이다. 출처의 증명은 세 점을 뺀 구면 위의 미분형식의 극과 영점을 견준다."
  - ref: mathlib4-modular-forms
    loc: "Nat.sum_four_squares, Mathlib/NumberTheory/SumFourSquares.lean:197–208"
    checked: original
    note: "(4)의 뒤 문장과 같은 진술을 0 이상인 정수에서 증명한다. 출처의 길은 다르다. 소수의 경우를 먼저 보이고, 네 제곱수의 합 둘의 곱이 다시 네 제곱수의 합이라는 항등식으로 넓힌다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 세타 함수 $\mathbf{\Theta}$와 제곱수 $s$개의 합으로 쓰는 방법의 개수 $r_s(n)$은 [[theta-function-on-upper-half-plane|상반평면의 세타 함수]], $\mathbf{E}_2$는 [[weight-two-eisenstein-series|무게 2 의 아이젠슈타인 급수]]의 것이다. 약수의 합 $\sigma_1(n)$은 [[divisor-power-sums|약수의 거듭제곱의 합]]과 [[divisor-functions|약수의 개수와 합]], $4$의 배수가 아닌 약수의 합은 [[weight-two-function-for-four-squares|네 제곱수를 세는 무게 2 의 함수]]의 것이다. $z \in \mathfrak{H}$에 대하여 $\mathsf{r} = \exp(\pi i z)$로 쓴다. $r_4(n)$은 $x_1^2 + x_2^2 + x_3^2 + x_4^2 = n$인 정수의 열 $(x_1, x_2, x_3, x_4)$의 개수이고, 순서나 부호가 다른 열은 다른 것으로 센다.

다음이 성립한다. 아래에서 $z \in \mathfrak{H}$이다.

1. (세타 함수의 네제곱)
   $$
   \begin{aligned}
   &\mathbf{\Theta}(z)^4 \\
   &\quad = \frac{1}{3}\Bigl(4\,\mathbf{E}_2(2z) - \mathbf{E}_2\Bigl(\frac{z}{2}\Bigr)\Bigr)
   \end{aligned}
   $$
   이다.
2. (**야코비의 네 제곱수 정리**) 모든 자연수 $n$에서
   $$
   r_4(n) = 8\sum_{\substack{d \mid n \\ 4 \nmid d}} d
   $$
   이다. 곧 $r_4(n) = 8\bigl(\sigma_1(n) - 4\,\sigma_1(n/4)\bigr)$이다. $n/4$가 자연수가 아니면 $\sigma_1(n/4)$은 $0$으로 읽는다.
3. (홀수와 짝수) $m$이 홀수인 자연수이고 $s$가 자연수이면
   $$
   \begin{aligned}
   r_4(m) &= 8\,\sigma_1(m), \\
   r_4(2^s m) &= 24\,\sigma_1(m)
   \end{aligned}
   $$
   이다. 특히 $p$가 $2$가 아닌 소수이면 $r_4(p) = 8(p + 1)$이다.
4. (모든 자연수는 네 제곱수의 합) 모든 자연수 $n$에서 $r_4(n) \ge 8$이다. 특히 $n = x_1^2 + x_2^2 + x_3^2 + x_4^2$인 정수 $x_1$, $x_2$, $x_3$, $x_4$가 있다.
5. (홀수 거듭제곱)
   $$
   \begin{aligned}
   &\mathbf{\Theta}(z)^4 - \mathbf{\Theta}(z + 1)^4 \\
   &\quad = 16\sum_{k=0}^{\infty} \sigma_1(2k + 1)\,\mathsf{r}^{2k+1} \\
   &\quad = -z^{-2}\,\mathbf{\Theta}\Bigl(1 - \frac{1}{z}\Bigr)^4
   \end{aligned}
   $$
   이고, 이 급수는 절대수렴한다.
:::

:::english
The upper half-plane $\mathfrak{H}$, the theta function $\mathbf{\Theta}$, the number $r_s(n)$ of ways to write $n$ as a sum of $s$ squares, and $\mathbf{E}_2$ are as in their entries. The sum of divisors $\sigma_1(n)$ and the sum of the divisors not divisible by $4$ are as in their entries. For $z \in \mathfrak{H}$ write $\mathsf{r} = \exp(\pi i z)$. The number $r_4(n)$ counts the sequences $(x_1, x_2, x_3, x_4)$ of integers with $x_1^2 + x_2^2 + x_3^2 + x_4^2 = n$, and sequences that differ in order or in signs are counted as different.

The following hold, where $z \in \mathfrak{H}$.

(1) (The fourth power of the theta function) $\mathbf{\Theta}(z)^4 = \frac{1}{3}\bigl(4\,\mathbf{E}_2(2z) - \mathbf{E}_2(z/2)\bigr)$.

(2) (**Jacobi's four-square theorem**) For every natural number $n$, $r_4(n) = 8\sum_{d \mid n,\ 4 \nmid d} d$. That is, $r_4(n) = 8\bigl(\sigma_1(n) - 4\,\sigma_1(n/4)\bigr)$. If $n/4$ is not a natural number, $\sigma_1(n/4)$ is read as $0$.

(3) (Odd and even numbers) If $m$ is an odd natural number and $s$ is a natural number, then $r_4(m) = 8\,\sigma_1(m)$ and $r_4(2^s m) = 24\,\sigma_1(m)$. In particular, $r_4(p) = 8(p + 1)$ for every prime $p$ other than $2$.

(4) (Every natural number is a sum of four squares) $r_4(n) \ge 8$ for every natural number $n$. In particular, there are integers $x_1$, $x_2$, $x_3$, $x_4$ with $n = x_1^2 + x_2^2 + x_3^2 + x_4^2$.

(5) (Odd powers) $\mathbf{\Theta}(z)^4 - \mathbf{\Theta}(z + 1)^4 = 16\sum_{k=0}^{\infty} \sigma_1(2k + 1)\,\mathsf{r}^{2k+1} = -z^{-2}\,\mathbf{\Theta}(1 - 1/z)^4$, and this series converges absolutely.
:::

## 직관

네 제곱수를 세는 개수를 계수로 하는 함수 $\mathbf{\Theta}^4$과, 약수의 합을 계수로 하는 함수 $\mathbf{\Phi}$가 있습니다. 둘은 같은 규칙을 지킵니다. $2$만큼 옮기면 그대로이고, $-1/z$를 넣으면 $-z^2$배가 됩니다. 상수항도 둘 다 $1$입니다.

두 함수의 차를 $f$라 하면 $f$는 허수부가 큰 곳에서 작습니다. $1$ 가까이로 옮겨 $z^2$으로 나눈 것도 작습니다. $\mathbf{\Theta}^4$과 $\mathbf{\Phi}$가 저마다 그곳에서 상수항을 잃기 때문입니다. 그런데 이 규칙을 지키는 무게 $2$의 함수가 이렇게 여러 곳에서 한꺼번에 작으려면 영함수여야 합니다. 이것이 [[product-of-three-transforms|세 변환의 곱]]이 하는 말입니다.

눈여겨볼 것은 계수를 거의 견주지 않았다는 점입니다. 견준 것은 상수항뿐이고, $r_4(1) = 8$조차 결과로 나옵니다. 규칙과 크기만으로 모든 $n$에서의 개수가 한꺼번에 정해집니다.

공식은 약수 $d = 1$이 늘 합에 들어 있다는 것도 말해 줍니다. $1$은 $4$의 배수가 아니므로 합은 $1$ 이상이고, 방법은 언제나 $8$가지 이상입니다. 모든 자연수가 네 제곱수의 합이라는 것이 이렇게 개수를 세는 공식에서 나옵니다.

## 증명

:::idea
$f = \mathbf{\Phi} - \mathbf{\Theta}^4$이 세 변환의 곱 보조정리의 가정을 $k = 2$, $\varepsilon = -1$로 만족함을 확인한다. 그러면 $f$는 영함수이고, 두 전개의 계수가 같다.
:::

:::hint
확인할 것은 정칙, 주기 $2$, $-1/z$에서의 부호, 세 크기입니다. 모두 $\mathbf{\Phi}$와 $\mathbf{\Theta}^4$에 대해 따로 알고 있는 것을 빼면 됩니다.
:::

:::hint
$|\mathbf{\Phi} - \mathbf{\Theta}^4| \le |\mathbf{\Phi} - 1| + |\mathbf{\Theta}^4 - 1|$입니다.
:::

:::proof
$\mathbf{\Phi} : \mathfrak{H} \to \mathbb{C}$를 [[weight-two-function-for-four-squares|네 제곱수를 세는 무게 2 의 함수]]의 함수라 하자. 곧 $\mathbf{\Phi}(z)$는 (1)의 오른쪽이다. 증명할 (1)은 $\mathbf{\Theta}^4 = \mathbf{\Phi}$이다.

**1의 증명.** $f = \mathbf{\Phi} - \mathbf{\Theta}^4$이라 하고, [[product-of-three-transforms|세 변환의 곱]]의 가정을 $k = 2$, $\varepsilon = -1$로 확인한다.

(정칙과 주기) $\mathbf{\Phi}$와 $\mathbf{\Theta}$는 정칙함수이고 둘 다 $z$를 $z + 2$로 바꾸어도 값이 그대로이다([[weight-two-function-for-four-squares|네 제곱수를 세는 무게 2 의 함수]]의 (2), [[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 (1), (3)). 따라서 $f$는 정칙함수이고([[complex-derivative-rules|복소 미분의 법칙]]의 (1), (2)) $f(z + 2) = f(z)$이다.

($-1/z$) [[weight-two-function-for-four-squares|네 제곱수를 세는 무게 2 의 함수]]의 (3)과 [[theta-fourth-power-under-s|세타 함수의 네제곱의 변환]]의 (1)에 의해
$$
\begin{aligned}
f(-1/z) &= -z^2\,\mathbf{\Phi}(z) + z^2\,\mathbf{\Theta}(z)^4 \\
&= -z^2 f(z)
\end{aligned}
$$
이다.

(크기) $c = 1$로 둔다. [[weight-two-function-for-four-squares|네 제곱수를 세는 무게 2 의 함수]]의 (5)가 주는 실수를 $C_1$, [[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 (7)에서 $s = 4$일 때의 실수를 $C_2$, [[theta-at-the-cusp-one|1 가까이에서의 세타 함수]]의 (4)의 실수를 $K$라 하자. $\operatorname{Im} z \ge 1$이면
$$
\begin{aligned}
|f(z)| &\le |\mathbf{\Phi}(z) - 1| \\
&\quad + |\mathbf{\Theta}(z)^4 - 1| \\
&\le (C_1 + C_2)\,|\mathsf{r}|, \\
|f(z + 1)| &\le |\mathbf{\Phi}(z + 1) - 1| \\
&\quad + |\mathbf{\Theta}(z + 1)^4 - 1| \\
&\le (C_1 + C_2)\,|\mathsf{r}|
\end{aligned}
$$
이고, [[theta-at-the-cusp-one|1 가까이에서의 세타 함수]]의 (4)를 $m = 1$로 쓰면
$$
\begin{aligned}
&\Bigl|z^{-2} f\Bigl(1 - \frac{1}{z}\Bigr)\Bigr| \\
&\quad \le \Bigl|z^{-2}\,\mathbf{\Phi}\Bigl(1 - \frac{1}{z}\Bigr)\Bigr| \\
&\qquad + \Bigl|z^{-2}\,\mathbf{\Theta}\Bigl(1 - \frac{1}{z}\Bigr)^4\Bigr| \\
&\quad \le (C_1 + K)\,|\mathsf{r}|
\end{aligned}
$$
이다. 삼각부등식은 [[complex-triangle-inequality]]의 것이다. 세 왼쪽은 [[product-of-three-transforms|세 변환의 곱]]의 $|f(z)|$, $|f_1(z)|$, $|f_2(z)|$이므로, $C_1 + C_2$와 $C_1 + K$ 가운데 작지 않은 것을 $C$로 두면 그 (3)의 가정이 성립한다. $k = 2$이므로 그 (4)에 의해 $f$는 영함수이다.

**2의 증명.** [[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 (6)과 [[weight-two-function-for-four-squares|네 제곱수를 세는 무게 2 의 함수]]의 (2)에 의해, (1)의 양변은
$$
\begin{aligned}
\mathbf{\Theta}(z)^4 &= \sum_{n=0}^{\infty} r_4(n)\,\mathsf{r}^n, \\
\mathbf{\Phi}(z) &= 1 + 8\sum_{n=1}^{\infty} \Bigl(\sum_{\substack{d \mid n \\ 4 \nmid d}} d\Bigr)\mathsf{r}^n
\end{aligned}
$$
이다. $\mathsf{r} = \exp(2\pi i z/2)$이고 $\mathbf{\Theta}^4$은 주기가 $2$인 정칙함수이므로, [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (7)의 (i)에서 $N = 2$로 두면 이런 계수의 열은 많아야 하나이다. 따라서 모든 자연수 $n$에서 두 계수가 같다. 둘째 식은 [[weight-two-function-for-four-squares|네 제곱수를 세는 무게 2 의 함수]]의 (1)의 (i)이다.

**3의 증명.** (2)에 [[weight-two-function-for-four-squares|네 제곱수를 세는 무게 2 의 함수]]의 (1)의 (ii)를 넣는다. $p$가 $2$가 아닌 [[prime-number|소수]]이면 $p$는 홀수이고 $\sigma_1(p) = 1 + p$이다([[divisor-functions|약수의 개수와 합]]의 (3)).

**4의 증명.** $4$의 배수가 아닌 약수의 합은 자연수이므로([[weight-two-function-for-four-squares|네 제곱수를 세는 무게 2 의 함수]]의 (1)의 (i)) $1$ 이상이다. (2)에 의해 $r_4(n) \ge 8$이다. $r_4(n) \ne 0$이므로 $x_1^2 + x_2^2 + x_3^2 + x_4^2 = n$인 정수의 열이 있다.

**5의 증명.** 가운데와 오른쪽이 같다는 것과 절대수렴은 $\mathbf{\Theta}^4 = \mathbf{\Phi}$를 [[weight-two-function-for-four-squares|네 제곱수를 세는 무게 2 의 함수]]의 (4)의 마지막 식에 넣은 것이다. 왼쪽은 [[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 (6)에 의해 $\bigl(1 - (-1)^n\bigr) r_4(n)\,\mathsf{r}^n$의 급수의 합이다([[complex-series|복소 급수]]). $n$이 짝수이면 항이 $0$이고, $n$이 홀수이면 (3)에 의해 $2 \cdot 8\,\sigma_1(n)\,\mathsf{r}^n$이다. $n = 2k + 1$로 적으면 가운데 식이다.
:::

## 예시와 반례

:::example[$n = 1$과 $n = 2$를 손으로 세기]
$1$을 네 제곱수의 합으로 쓰려면 한 자리가 $\pm 1$이고 나머지가 $0$이어야 합니다. 자리가 $4$가지, 부호가 $2$가지라 $r_4(1) = 8$입니다. $1$의 약수는 $1$뿐이니 공식도 $8 \cdot 1$입니다. $2$를 쓰려면 두 자리가 $\pm 1$이어야 하고, 두 자리를 고르는 방법이 $6$가지, 부호가 $4$가지라 $r_4(2) = 24$입니다. 공식은 $8(1 + 2) = 24$입니다.
:::

:::example[$n = 4$에서 약수 4 를 빼는 까닭]
$4 = (\pm 2)^2 + 0 + 0 + 0$이 $8$가지, $4 = (\pm 1)^2 + (\pm 1)^2 + (\pm 1)^2 + (\pm 1)^2$이 $16$가지이므로 $r_4(4) = 24$입니다. $4$의 약수는 $1$, $2$, $4$인데 $4$를 빼고 $8(1 + 2) = 24$입니다. $4$까지 더하면 $8 \cdot 7 = 56$이 되어 맞지 않습니다.
:::

:::counterexample[$n = 0$에 공식을 쓰기]
$0$을 네 제곱수의 합으로 쓰는 방법은 $0 + 0 + 0 + 0$ 하나이므로 $r_4(0) = 1$입니다. 이것은 $8$의 배수가 아닙니다. (2)는 자연수 $n$, 곧 $1$ 이상인 정수에서만 말합니다. 전개에서 $r_4(0)$은 상수항 $1$에 해당하고, 약수의 합과는 상관이 없습니다.
:::

## 확인 질문

:::check[$\mathbf{\Theta}^4$과 $\mathbf{\Phi}$의 상수항이 다르면 증명의 어디가 무너집니까?]
크기의 첫 부등식입니다. 상수항의 차가 $a \ne 0$이면 허수부가 커질 때 $f(z)$는 $a$에 가까워지므로 $|f(z)| \le C|\mathsf{r}|$일 수 없습니다. $\mathbf{\Phi}$를 정할 때 $3$으로 나누어 상수항을 $1$로 맞춘 것이 여기에 쓰입니다.
:::

:::check[$r_4(12)$는 얼마입니까?]
$12 = 2^2 \cdot 3$이므로 (3)에 의해 $24\,\sigma_1(3) = 24 \cdot 4 = 96$입니다. 약수로 세면 $12$의 약수 $1$, $2$, $3$, $4$, $6$, $12$에서 $4$와 $12$를 빼고 $8(1 + 2 + 3 + 6) = 96$입니다. $r_4(6)$도 $24\,\sigma_1(3) = 96$으로 같습니다.
:::
