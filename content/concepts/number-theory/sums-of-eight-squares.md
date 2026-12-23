---
title: 여덟 제곱수의 합
title_en: Sums of Eight Squares
aliases: [여덟 제곱수의 합으로 쓰는 방법의 개수, "sum of eight squares", "eight-square theorem"]
kind: theorem
field: number-theory
msc: ["11E25", "11F27"]
level: undergrad
summary: "자연수 n 을 정수 여덟 개의 제곱의 합으로 쓰는 방법의 수는 n 의 약수 d 의 세제곱에 (−1)ⁿ⁺ᵈ 을 붙여 더한 것의 16배이다. 세타 함수의 여덟제곱을 무게 4 의 아이젠슈타인 급수로 적어 얻는다. 네 제곱수의 공식과 견주면 약수의 합 사이의 등식이 나온다."
requires: [upper-half-plane, theta-function-on-upper-half-plane, theta-fourth-power-under-s, theta-at-the-cusp-one, q-expansion-of-eisenstein-series, modular-form, weight-two-function-for-four-squares, product-of-three-transforms, jacobi-four-square-theorem, divisor-power-sums, divisor-pairs, sum-over-a-finite-set, linearity-and-order-of-finite-sums, prime-number, even-and-odd, q-expansion, operations-on-q-expansions, complex-derivative-rules, complex-triangle-inequality, power-of-a-complex-number, complex-exponential-function, addition-law-of-complex-exponential]
proof: full
sources:
  - ref: cohen-introduction-modular-forms
    loc: "6.3절, Exercise 6.6 의 3 과 Remark 6.7, p.46"
    checked: original
    note: "출처는 r₈(n) = 16(σ₃(n) − 2σ₃(n/2) + 16σ₃(n/4)) 를 네 제곱수의 경우처럼 보이라는 연습문제로 둔다. 이 항목의 증명은 이 사이트가 썼다. 차원 공식 대신 세 변환의 곱을 쓴다. Remark 6.7 은 제곱수 k 개의 경우의 공식이 있는 k 로 1, 2, …, 8 과 10 을 든다. 확인 질문의 𝚯¹² 은 그 밖의 경우이다."
  - ref: eastwood-moore-four-squares
    loc: "9절 Theorem 6 과 (20), p.16"
    checked: original
    note: "출처의 G₄ 는 격자의 0 이 아닌 점 위의 합이고, Theorem 6 이 그 전개를, (20) 이 M(−1/τ) = τ⁴M(τ) 를 적는다. 출처의 M 은 이 항목의 𝐄₄ 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 세타 함수 $\mathbf{\Theta}$와 제곱수 $s$개의 합으로 쓰는 방법의 개수 $r_s(n)$은 [[theta-function-on-upper-half-plane|상반평면의 세타 함수]], $\mathbf{E}_4$는 [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 것이다. 약수의 세제곱의 합 $\sigma_3(n)$은 [[divisor-power-sums|약수의 거듭제곱의 합]], 약수 위의 합 $\sum_{d \mid n}$은 [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]], $4$의 배수가 아닌 약수의 합은 [[weight-two-function-for-four-squares|네 제곱수를 세는 무게 2 의 함수]]의 것이다. $n/2$나 $n/4$가 자연수가 아니면 $\sigma_3(n/2)$, $\sigma_3(n/4)$은 $0$으로 읽는다.

다음이 성립한다. 아래에서 $z \in \mathfrak{H}$이고 $n$은 자연수이다.

1. (세타 함수의 여덟제곱)
   $$
   \begin{aligned}
   15\,\mathbf{\Theta}(z)^8 &= \mathbf{E}_4\Bigl(\frac{z}{2}\Bigr) - 2\,\mathbf{E}_4(z) \\
   &\quad + 16\,\mathbf{E}_4(2z)
   \end{aligned}
   $$
   이다.
2. (여덟 제곱수의 합으로 쓰는 방법의 개수)
   $$
   \begin{aligned}
   r_8(n) &= 16\Bigl(\sigma_3(n) - 2\,\sigma_3\Bigl(\frac{n}{2}\Bigr) \\
   &\qquad + 16\,\sigma_3\Bigl(\frac{n}{4}\Bigr)\Bigr) \\
   &= 16\sum_{d \mid n} (-1)^{n+d} d^3
   \end{aligned}
   $$
   이다. 특히 $n$이 홀수이면 $r_8(n) = 16\,\sigma_3(n)$이고, $p$가 $2$가 아닌 소수이면 $r_8(p) = 16(p^3 + 1)$이다.
3. (네 제곱수의 공식과의 관계) 자연수 $n$에 대하여
   $$
   \begin{aligned}
   A(n) &= \sum_{\substack{d \mid n \\ 4 \nmid d}} d, \\
   B(n) &= \sum_{d \mid n} (-1)^{n+d} d^3
   \end{aligned}
   $$
   으로 쓰면
   $$
   \begin{aligned}
   &B(n) = A(n) \\
   &\quad + 4\sum_{k=1}^{n-1} A(k)\,A(n - k)
   \end{aligned}
   $$
   이다. $n = 1$이면 오른쪽의 합은 $0$이다.
:::

:::english
The upper half-plane $\mathfrak{H}$, the theta function $\mathbf{\Theta}$, the number $r_s(n)$ of ways to write $n$ as a sum of $s$ squares, and $\mathbf{E}_4$ are as in their entries. The sum of cubes of divisors $\sigma_3(n)$, sums $\sum_{d \mid n}$ over divisors, and the sum of the divisors not divisible by $4$ are as in their entries. If $n/2$ or $n/4$ is not a natural number, $\sigma_3(n/2)$ or $\sigma_3(n/4)$ is read as $0$.

The following hold, where $z \in \mathfrak{H}$ and $n$ is a natural number.

(1) (The eighth power of the theta function) $15\,\mathbf{\Theta}(z)^8 = \mathbf{E}_4(z/2) - 2\,\mathbf{E}_4(z) + 16\,\mathbf{E}_4(2z)$.

(2) (The number of ways to write a number as a sum of eight squares) $r_8(n) = 16\bigl(\sigma_3(n) - 2\,\sigma_3(n/2) + 16\,\sigma_3(n/4)\bigr) = 16\sum_{d \mid n} (-1)^{n+d} d^3$. In particular, $r_8(n) = 16\,\sigma_3(n)$ if $n$ is odd, and $r_8(p) = 16(p^3 + 1)$ for every prime $p$ other than $2$.

(3) (Relation with the formula for four squares) For a natural number $n$ write $A(n) = \sum_{d \mid n,\ 4 \nmid d} d$ and $B(n) = \sum_{d \mid n} (-1)^{n+d} d^3$. Then $B(n) = A(n) + 4\sum_{k=1}^{n-1} A(k)\,A(n - k)$. If $n = 1$, the sum on the right is $0$.
:::

## 직관

네 제곱수에서 쓴 길을 그대로 따라갑니다. $\mathbf{\Theta}^8$은 $2$만큼 옮겨도 그대로이고, $-1/z$를 넣으면 $z^4$배가 됩니다. 이번에는 부호가 붙지 않습니다. 무게가 $4$이므로 견줄 함수는 $\mathbf{E}_4$로 만듭니다. $\mathbf{E}_4$는 군더더기 없이 변환되는 모듈러 형식이라 $\mathbf{E}_2$보다 다루기 쉽습니다.

$\mathbf{E}_4(z/2)$, $\mathbf{E}_4(z)$, $\mathbf{E}_4(2z)$를 어떻게 섞을까요? $-1/z$를 넣으면 양 끝의 두 함수가 자리를 바꾸는데, 이때 $16$이 곱해지거나 나누어지므로 계수의 비는 $1 : 16$이어야 합니다. 가운데 $\mathbf{E}_4(z)$의 계수는 이 규칙만으로는 정해지지 않습니다. 그것을 정하는 것은 $1$ 가까이에서의 크기입니다. 그곳에서 상수항이 사라지게 하면 $-2$가 나오고, 전체를 $15$로 나누면 상수항이 $1$이 됩니다.

(2)의 둘째 식에서 $(-1)^{n+d}$은 $n$과 $d$의 홀짝이 같으면 더하고 다르면 빼라는 표시입니다. $n$이 홀수이면 약수도 모두 홀수라 늘 더합니다. $n$이 짝수이면 홀수인 약수의 세제곱을 뺍니다.

## 증명

:::idea
오른쪽을 $15$로 나눈 함수와 $\mathbf{\Theta}^8$의 차가 세 변환의 곱 보조정리의 가정을 $k = 4$, $\varepsilon = 1$로 만족함을 확인한다.
:::

:::hint
$\mathbf{E}_4(z + \frac12) = -\mathbf{E}_4(z) + 18\,\mathbf{E}_4(2z) - 16\,\mathbf{E}_4(4z)$를 먼저 계수로 확인하세요. $\sigma_3(2m) = 9\sigma_3(m) - 8\sigma_3(m/2)$를 씁니다.
:::

:::hint
$1$ 가까이로 옮긴 함수는 $\mathbf{E}_4(z) - \mathbf{E}_4(2z)$의 상수배가 됩니다.
:::

:::proof
$z \in \mathfrak{H}$에 대하여 $\mathsf{r} = \exp(\pi i z)$라 하고
$$
\begin{aligned}
\Psi(z) = \frac{1}{15}\Bigl(&\mathbf{E}_4\Bigl(\frac{z}{2}\Bigr) - 2\,\mathbf{E}_4(z) \\
&+ 16\,\mathbf{E}_4(2z)\Bigr)
\end{aligned}
$$
로 함수 $\Psi : \mathfrak{H} \to \mathbb{C}$를 정한다. 이 증명 안에서만 쓰는 이름이다. $\mathbf{E}_4 \in \mathbf{M}_4$이고([[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 (3)) 그 상수항은 $1$, $n \ge 1$에서의 계수는 $240\sigma_3(n)$이다(그 (5)). [[modular-form|모듈러 형식과 첨점 형식]]의 (M2)에 의해 모든 $w \in \mathfrak{H}$에서 $\mathbf{E}_4(w + 1) = \mathbf{E}_4(w)$이고 $\mathbf{E}_4(-1/w) = w^4\,\mathbf{E}_4(w)$이다.

(전개) $u = z/2$로 두면 $\exp(2\pi i u) = \mathsf{r}$이고 $\Psi(z)$는 $\mathbf{E}_4(u)$, $\mathbf{E}_4(2u)$, $\mathbf{E}_4(4u)$로 적힌다. $u$에서의 값이 $\Psi(2u)$인 함수는 [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (3)과 (1)의 (ii)에 의해 $q$-전개를 갖고, 상수항은 $\frac{1 - 2 + 16}{15} = 1$이다. $\frac{240}{15} = 16$이므로 $n \ge 1$에서의 계수는
$$
\begin{aligned}
b_n = 16\Bigl(&\sigma_3(n) - 2\,\sigma_3\Bigl(\frac{n}{2}\Bigr) \\
&+ 16\,\sigma_3\Bigl(\frac{n}{4}\Bigr)\Bigr)
\end{aligned}
$$
이다. 곧 $\Psi(z) = 1 + \sum_{n=1}^{\infty} b_n\mathsf{r}^n$이다. $\Psi$는 정칙함수이고 $\Psi(z + 2) = \Psi(z)$이다.

($-1/z$) 위의 변환식을 $w = z/2$, $z$, $2z$에 쓰면
$$
\begin{aligned}
\mathbf{E}_4\Bigl(-\frac{2}{z}\Bigr) &= \frac{z^4}{16}\,\mathbf{E}_4\Bigl(\frac{z}{2}\Bigr), \\
\mathbf{E}_4\Bigl(-\frac{1}{z}\Bigr) &= z^4\,\mathbf{E}_4(z), \\
\mathbf{E}_4\Bigl(-\frac{1}{2z}\Bigr) &= 16z^4\,\mathbf{E}_4(2z)
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&15\,\Psi\Bigl(-\frac{1}{z}\Bigr) \\
&\quad = \mathbf{E}_4\Bigl(-\frac{1}{2z}\Bigr) - 2\,\mathbf{E}_4\Bigl(-\frac{1}{z}\Bigr) \\
&\qquad + 16\,\mathbf{E}_4\Bigl(-\frac{2}{z}\Bigr) \\
&\quad = 15z^4\,\Psi(z)
\end{aligned}
$$
이다.

(반 칸 옮기기) 모든 $w \in \mathfrak{H}$에서
$$
\begin{aligned}
&\mathbf{E}_4\Bigl(w + \frac{1}{2}\Bigr) = -\mathbf{E}_4(w) \\
&\qquad + 18\,\mathbf{E}_4(2w) - 16\,\mathbf{E}_4(4w)
\end{aligned}
$$
이다. 양변은 $w$의 함수로서 $q$-전개를 갖는다([[q-expansion|주기함수의 q-전개]]의 (5), [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (3), (1)의 (ii)). 상수항은 양쪽 모두 $1$이다. $n \ge 1$에서 왼쪽의 계수는 $240(-1)^n\sigma_3(n)$이고 오른쪽의 계수는 $240\bigl(-\sigma_3(n) + 18\sigma_3(n/2) - 16\sigma_3(n/4)\bigr)$이다. $n$이 홀수이면 둘 다 $-240\sigma_3(n)$이다. $n = 2m$이면 [[divisor-power-sums|약수의 거듭제곱의 합]]의 (4)에서 $18\sigma_3(m) - 16\sigma_3(m/2) = 2\sigma_3(2m)$이므로 둘 다 $240\sigma_3(2m)$이다.

($1$ 가까이) 이 등식을 $w = z/2$에 쓰고 $\mathbf{E}_4$의 주기가 $1$임을 쓰면
$$
\begin{aligned}
&15\,\Psi(z + 1) \\
&\quad = \mathbf{E}_4\Bigl(\frac{z}{2} + \frac{1}{2}\Bigr) - 2\,\mathbf{E}_4(z) \\
&\qquad + 16\,\mathbf{E}_4(2z) \\
&\quad = 16\,\mathbf{E}_4(z) - \mathbf{E}_4\Bigl(\frac{z}{2}\Bigr)
\end{aligned}
$$
이다. $z$의 자리에 $-1/z$를 넣고 위의 $\mathbf{E}_4(-\frac1z)$과 $\mathbf{E}_4(-\frac{1}{2z})$의 식을 쓰면
$$
\begin{aligned}
&15z^{-4}\,\Psi\Bigl(1 - \frac{1}{z}\Bigr) \\
&\quad = 16\,\mathbf{E}_4(z) - 16\,\mathbf{E}_4(2z)
\end{aligned}
$$
이다.

(크기) $u$에서의 값이 $\Psi(2u)$, $\Psi(2u + 1)$, $(2u)^{-4}\,\Psi\bigl(1 - \frac{1}{2u}\bigr)$인 세 함수는 위의 식들에 의해 $\mathbf{E}_4(u)$, $\mathbf{E}_4(2u)$, $\mathbf{E}_4(4u)$를 상수배해 더한 것이므로 $q$-전개를 갖고, 상수항은 차례로 $1$, $\frac{16 - 1}{15} = 1$, $0$이다. $\operatorname{Im} z \ge 1$이고 $u = z/2$이면 $\operatorname{Im} u \ge \frac12$이고 $\exp(-2\pi \operatorname{Im} u) = |\mathsf{r}|$이다. 그러므로 [[q-expansion|주기함수의 q-전개]]의 (6)의 (ii)에 의해 실수 $C_1$이 있어 $\operatorname{Im} z \ge 1$인 모든 $z$에서 $|\Psi(z) - 1|$, $|\Psi(z + 1) - 1|$, $\bigl|z^{-4}\,\Psi(1 - \frac1z)\bigr|$이 모두 $C_1|\mathsf{r}|$ 이하이다.

**1의 증명.** $f = \Psi - \mathbf{\Theta}^8$이라 하고 [[product-of-three-transforms|세 변환의 곱]]의 가정을 $k = 4$, $\varepsilon = 1$로 확인한다. $\Psi$와 $\mathbf{\Theta}$는 정칙함수이고 주기가 $2$이므로 $f$도 그렇다([[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 (1), (3), [[complex-derivative-rules|복소 미분의 법칙]]의 (1), (2)). [[theta-fourth-power-under-s|세타 함수의 네제곱의 변환]]의 (2)에 의해 $\mathbf{\Theta}(-1/z)^8 = z^4\,\mathbf{\Theta}(z)^8$이므로 $f(-1/z) = z^4 f(z)$이다. $\operatorname{Im} z \ge 1$에서 [[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 (7)을 $s = 8$로, [[theta-at-the-cusp-one|1 가까이에서의 세타 함수]]의 (4)를 $m = 2$로 쓰면, 실수 $C_2$와 $K$가 있어
$$
\begin{aligned}
|\mathbf{\Theta}(z)^8 - 1| &\le C_2\,|\mathsf{r}|, \\
|\mathbf{\Theta}(z + 1)^8 - 1| &\le C_2\,|\mathsf{r}|, \\
\Bigl|z^{-4}\,\mathbf{\Theta}\Bigl(1 - \frac{1}{z}\Bigr)^8\Bigr| &\le K^2\,|\mathsf{r}|
\end{aligned}
$$
이다. [[complex-triangle-inequality|삼각부등식]]에 의해 $|f(z)|$와 $|f(z + 1)|$은 $(C_1 + C_2)|\mathsf{r}|$ 이하이고 $\bigl|z^{-4} f(1 - \frac1z)\bigr|$은 $(C_1 + K^2)|\mathsf{r}|$ 이하이다. 따라서 [[product-of-three-transforms|세 변환의 곱]]의 (3)의 가정이 성립하고, $k = 4$이므로 그 (4)에 의해 $f$는 영함수이다. 곧 $\mathbf{\Theta}^8 = \Psi$이다.

**2의 증명.** (첫째 식) $\mathbf{\Theta}(z)^8 = \sum_{n=0}^{\infty} r_8(n)\,\mathsf{r}^n$이고([[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 (6)) $\Psi(z) = 1 + \sum_{n=1}^{\infty} b_n\mathsf{r}^n$이다. [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (7)의 (i)에서 $N = 2$로 두면 계수의 열은 많아야 하나이므로 $r_8(n) = b_n$이다.

(둘째 식) $n$이 홀수이면 $n$의 약수 $d$는 모두 홀수이고 $(-1)^{n+d} = 1$이므로 합은 $\sigma_3(n)$이다. 이때 $\sigma_3(n/2)$와 $\sigma_3(n/4)$은 $0$으로 읽으므로 두 식이 같다. $n = 2m$이라 하자. $(-1)^{n+d}$은 $d$가 짝수이면 $1$, 홀수이면 $-1$이다. 짝수인 약수는 $m$의 약수 $e$로 $d = 2e$라 적은 것이고, 그 세제곱의 합은 $8\sigma_3(m)$이다. 그러므로
$$
\begin{aligned}
&\sum_{d \mid n} (-1)^{n+d} d^3 \\
&\quad = 8\sigma_3(m) - \bigl(\sigma_3(n) - 8\sigma_3(m)\bigr) \\
&\quad = 16\sigma_3(m) - \sigma_3(n)
\end{aligned}
$$
이다([[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]). [[divisor-power-sums|약수의 거듭제곱의 합]]의 (4)의 등식 $\sigma_3(n) = 9\sigma_3(m) - 8\sigma_3(m/2)$를 두 배 해 옮기면 $16\sigma_3(m/2) = 18\sigma_3(m) - 2\sigma_3(n)$이다. 따라서
$$
\begin{aligned}
&\sigma_3(n) - 2\sigma_3(m) + 16\sigma_3(m/2) \\
&\quad = 16\sigma_3(m) - \sigma_3(n)
\end{aligned}
$$
이고, 두 식이 같다. $p$가 $2$가 아닌 [[prime-number|소수]]이면 $\sigma_3(p) = 1 + p^3$이다([[divisor-power-sums|약수의 거듭제곱의 합]]의 (3)).

**3의 증명.** $\mathbf{\Theta}(z)^8 = \mathbf{\Theta}(z)^4 \cdot \mathbf{\Theta}(z)^4$이다. $u$에서의 값이 $\mathbf{\Theta}(2u)^4$인 함수는 $q$-전개를 갖고 그 $n$번째 계수는 $r_4(n)$이므로([[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 (6), [[q-expansion|주기함수의 q-전개]]의 (5)), [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (1)의 (ii)에 의해
$$
r_8(n) = \sum_{k=0}^{n} r_4(k)\,r_4(n - k)
$$
이다. $r_4(0) = 1$이고 $k \ge 1$에서 $r_4(k) = 8A(k)$이므로([[jacobi-four-square-theorem|야코비의 네 제곱수 정리]]의 (2)) 오른쪽은 $k = 0$과 $k = n$의 항에서 $16A(n)$, 나머지에서 $64\sum_{k=1}^{n-1} A(k)A(n - k)$를 준다. (2)에 의해 왼쪽은 $16B(n)$이다. 양변을 $16$으로 나눈다.
:::

## 예시와 반례

:::example[처음 몇 값]
(2)로 셈하면 $r_8(1) = 16$, $r_8(2) = 16(8 - 1) = 112$, $r_8(3) = 16 \cdot 28 = 448$, $r_8(4) = 16(64 + 8 - 1) = 1136$, $r_8(5) = 16 \cdot 126 = 2016$입니다. $n = 2$를 손으로 세면, $\pm 1$이 놓일 두 자리를 고르는 방법이 $28$가지, 부호가 $4$가지라 $112$입니다.
:::

:::example[(3)을 $n = 4$에서 확인하기]
$A(1)$, $A(2)$, $A(3)$, $A(4)$는 $1$, $3$, $4$, $3$입니다. 오른쪽은
$$
\begin{aligned}
&3 + 4(1 \cdot 4 + 3 \cdot 3 + 4 \cdot 1) \\
&\quad = 3 + 68 = 71
\end{aligned}
$$
이고, 왼쪽은 $B(4) = 64 + 8 - 1 = 71$입니다. 약수의 합과 약수의 세제곱의 합 사이의 이 등식은 여덟 제곱을 넷씩 둘로 나누어 센 것입니다.
:::

:::counterexample[약수의 세제곱의 합만으로 쓰기]
홀수 $n$에서 맞는 식 $r_8(n) = 16\,\sigma_3(n)$을 짝수에도 쓰면 틀립니다. $n = 2$이면 $16\,\sigma_3(2) = 16 \cdot 9 = 144$인데 실제 개수는 $112$입니다. 짝수 $n$에서는 홀수인 약수 $1$의 세제곱을 더하지 않고 빼야 하므로 $2 \cdot 16 = 32$만큼 차이가 납니다.
:::

## 확인 질문

:::check[같은 방법으로 $\mathbf{\Theta}^{12}$의 계수도 얻을 수 있습니까?]
이 증명을 그대로 쓸 수는 없습니다. $\mathbf{\Theta}^{12}$의 무게는 $6$이고, [[product-of-three-transforms|세 변환의 곱]]의 (4)는 무게가 $0$, $2$, $4$일 때만 말합니다. 그 항목의 반례에는 무게 $6$에서 크기 가정을 모두 만족하면서 영함수가 아닌 함수가 있습니다. 그런 함수가 있으므로, 아이젠슈타인 급수로 만든 함수와 $\mathbf{\Theta}^{12}$의 상수항들이 맞아도 두 함수가 같다고 할 수 없습니다.
:::

:::check[$r_8(8)$은 $r_8(4)$보다 큽니까? $r_4$에서는 어땠습니까?]
$r_8(8) = 16(512 + 64 + 8 - 1) = 9328$로 $r_8(4) = 1136$보다 큽니다. $r_4$에서는 $r_4(4) = r_4(8) = 24$였습니다. 네 제곱수의 공식은 $4$의 배수인 약수를 버리지만, 여덟 제곱수의 공식에는 가장 큰 약수 $n$의 세제곱이 짝수 $n$에서도 남아 있기 때문입니다.
:::
