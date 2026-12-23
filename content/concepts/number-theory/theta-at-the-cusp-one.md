---
title: 1 가까이에서의 세타 함수
title_en: The Theta Function near 1
aliases: [1 에서의 세타 함수의 네제곱, 세타 함수의 홀수 부분, "theta function near the cusp 1", "odd part of the theta function"]
kind: theorem
field: number-theory
msc: ["11F27"]
level: undergrad
summary: "𝚯(1 − 1/z)⁴ 은 𝚯(z/4) − 𝚯(z) 의 네제곱에 −z² 을 곱한 것이다. 이 차는 홀수의 제곱만 모은 급수이고, 그 네제곱은 𝗋 = exp(πiz) 를 인수로 가져 허수부가 어떤 양수 이상인 곳에서 |𝗋| 의 상수배로 눌린다."
requires: [theta-function-on-upper-half-plane, theta-transformation-formula, theta-function, upper-half-plane, absolutely-summable-complex-function, identity-theorem, complex-derivative-rules, complex-field, complex-exponential-function, addition-law-of-complex-exponential, exponential-function, power-of-a-complex-number, power-of-a-real-number, square-root-exists, complex-series, absolute-convergence-of-complex-series, even-and-odd]
proof: full
sources:
  - ref: eastwood-moore-four-squares
    loc: "6절 Automorphisms of the thrice-punctured sphere, (12), p.13; 8절 Theorem 4 와 그 증명, p.14; 8절 Corollary 2 의 증명, p.15; 10절의 끝, p.24; 1절 (2), p.2"
    checked: original
    note: "허수축의 등식을 네제곱해 상반평면으로 넓히는 방법은 Theorem 4 의 증명과 같다. 출처의 θ(τ) 는 𝚯(2τ) 이므로 이 항목의 1 은 출처의 τ = 1/2 에 해당한다. 출처는 Corollary 2 의 증명에서 1/2 가까이의 θ⁴ 을 허수축 위의 값과 견주어 다룬다. 이 항목은 견주는 대신 (1)과 (3)의 식을 쓴다. 출처 (2)의 θ(q)⁴ − θ(−q)⁴ = 16(q + 4q³ + 6q⁵ + 8q⁷ + 13q⁹ + ⋯) 에 나오는 계수는 예시 '네제곱의 처음 몇 항' 의 계수와 같다. 6절의 (12)는 τ 에 1/2 을 더하는 변환이 z 좌표의 1 과 ∞ 를 맞바꾼다고 적는다. 이 항목에서 1 을 더해 0 가까이의 식을 1 가까이로 옮기는 것과 같은 이동이다. p.24 는 θ(τ)⁴ − θ(τ + 1/2)⁴ 을 L(τ) − L(τ + 1/2) 의 상수배로 얻어 (2)를 마친다."
  - ref: cohen-introduction-modular-forms
    loc: "6.3절, p.45"
    checked: original
    note: "출처는 θ(−1/(4τ)) 의 변환식과 θ(τ + 1) = θ(τ) 에서 θ⁴ 이 군 Γ₀(4) 의 무게 2 의 형식이라는 것을 이끌어 낸다. 이 항목은 그 군을 쓰지 않고 1 가까이의 값을 식으로 구한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 세타 함수 $\mathbf{\Theta} : \mathfrak{H} \to \mathbb{C}$는 [[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 것이다. 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 거듭제곱은 [[power-of-a-complex-number]], 지수함수 $\exp$는 [[complex-exponential-function]]와 [[exponential-function]], 급수의 합과 절대수렴은 [[complex-series]]와 [[absolute-convergence-of-complex-series]]의 것이다. $z \in \mathfrak{H}$라 하고 $\mathsf{r} = \exp(\pi i z)$로 쓴다. 그러면 $1 - 1/z$와 $z/4$는 $\mathfrak{H}$의 점이고 $0 < |\mathsf{r}| < 1$이다. 다음이 성립한다.

1. ($1$ 가까이에서의 값)
   $$
   \begin{aligned}
   &\mathbf{\Theta}\Bigl(1 - \frac{1}{z}\Bigr)^4 \\
   &\quad = -z^2 \Bigl(\mathbf{\Theta}\Bigl(\frac{z}{4}\Bigr) - \mathbf{\Theta}(z)\Bigr)^4
   \end{aligned}
   $$
   이다.
2. (지수가 $4$의 배수인 경우) 모든 자연수 $m$에서
   $$
   \begin{aligned}
   &\mathbf{\Theta}\Bigl(1 - \frac{1}{z}\Bigr)^{4m} \\
   &\quad = (-1)^m z^{2m} \\
   &\qquad \cdot \Bigl(\mathbf{\Theta}\Bigl(\frac{z}{4}\Bigr) - \mathbf{\Theta}(z)\Bigr)^{4m}
   \end{aligned}
   $$
   이다.
3. (홀수의 제곱만 모은 급수) $k$에서의 항이 $\mathsf{r}^{k(k+1)}$인 $0$부터의 급수는 절대수렴한다. 그 합을 $\beta(z) = \sum_{k=0}^{\infty} \mathsf{r}^{k(k+1)}$이라 하면
   $$
   \begin{aligned}
   &\mathbf{\Theta}\Bigl(\frac{z}{4}\Bigr) - \mathbf{\Theta}(z) \\
   &\quad = 2\sum_{k=0}^{\infty} \exp\Bigl(\frac{\pi i (2k+1)^2 z}{4}\Bigr) \\
   &\quad = 2\exp\Bigl(\frac{\pi i z}{4}\Bigr)\,\beta(z), \\
   &\Bigl(\mathbf{\Theta}\Bigl(\frac{z}{4}\Bigr) - \mathbf{\Theta}(z)\Bigr)^4 = 16\,\mathsf{r}\,\beta(z)^4
   \end{aligned}
   $$
   이다.
4. (크기) $c$가 양의 실수이고 $\operatorname{Im} z \ge c$라 하자. $K = 16\,(1 - \exp(-2\pi c))^{-4}$으로 두면 모든 자연수 $m$에서
   $$
   \begin{aligned}
   &\Bigl|\mathbf{\Theta}\Bigl(\frac{z}{4}\Bigr) - \mathbf{\Theta}(z)\Bigr|^{4m} \\
   &\quad \le K^m\,|\mathsf{r}|^m \le K^m\,|\mathsf{r}|
   \end{aligned}
   $$
   이고, 따라서
   $$
   \Bigl|z^{-2m}\,\mathbf{\Theta}\Bigl(1 - \frac{1}{z}\Bigr)^{4m}\Bigr| \le K^m\,|\mathsf{r}|
   $$
   이다. $K$는 $c$만으로 정해지는 실수이다.
:::

:::english
The upper half-plane $\mathfrak{H}$ and the theta function $\mathbf{\Theta} : \mathfrak{H} \to \mathbb{C}$ on it are as in their entries. The operations of the field $\mathbb{C}$, the convention for writing real numbers in place of complex numbers, powers, the exponential function $\exp$, sums of series and absolute convergence are as in their entries. Let $z \in \mathfrak{H}$ and write $\mathsf{r} = \exp(\pi i z)$. Then $1 - 1/z$ and $z/4$ are points of $\mathfrak{H}$ and $0 < |\mathsf{r}| < 1$. The following hold.

(1) (Values near $1$) $\mathbf{\Theta}(1 - 1/z)^4 = -z^2\,\bigl(\mathbf{\Theta}(z/4) - \mathbf{\Theta}(z)\bigr)^4$.

(2) (Exponents divisible by $4$) For every natural number $m$, $\mathbf{\Theta}(1 - 1/z)^{4m} = (-1)^m z^{2m}\,\bigl(\mathbf{\Theta}(z/4) - \mathbf{\Theta}(z)\bigr)^{4m}$.

(3) (The series over squares of odd numbers) The series from $0$ whose term at $k$ is $\mathsf{r}^{k(k+1)}$ converges absolutely. If its sum is written $\beta(z) = \sum_{k=0}^{\infty} \mathsf{r}^{k(k+1)}$, then $\mathbf{\Theta}(z/4) - \mathbf{\Theta}(z) = 2\sum_{k=0}^{\infty} \exp\bigl(\pi i (2k+1)^2 z/4\bigr) = 2\exp(\pi i z/4)\,\beta(z)$ and $\bigl(\mathbf{\Theta}(z/4) - \mathbf{\Theta}(z)\bigr)^4 = 16\,\mathsf{r}\,\beta(z)^4$.

(4) (Size) Let $c$ be a positive real number and $\operatorname{Im} z \ge c$. Put $K = 16\,(1 - \exp(-2\pi c))^{-4}$. Then for every natural number $m$, $\bigl|\mathbf{\Theta}(z/4) - \mathbf{\Theta}(z)\bigr|^{4m} \le K^m\,|\mathsf{r}|^m \le K^m\,|\mathsf{r}|$, and therefore $\bigl|z^{-2m}\,\mathbf{\Theta}(1 - 1/z)^{4m}\bigr| \le K^m\,|\mathsf{r}|$. The real number $K$ is determined by $c$ alone.
:::

## 직관

$z = it$에서 $t$가 크면 $1 - 1/z = 1 + i/t$는 실수 $1$ 바로 위에 있는 점입니다. (1)은 $1$ 가까이에서 $\mathbf{\Theta}^4$이 어떤 값을 갖는지를, 허수부가 큰 점 $z$에서의 값으로 바꾸어 말해 줍니다.

그 까닭은 두 단계입니다. 먼저 $1$만큼 옮긴 값은 $\mathbf{\Theta}(w + 1) = 2\mathbf{\Theta}(4w) - \mathbf{\Theta}(w)$로 $0$ 가까이의 두 값이 됩니다. 그다음 두 값에 각각 $\mathsf{T}(1/t) = \sqrt{t}\,\mathsf{T}(t)$를 쓰면 허수부가 큰 두 점 $z/4$와 $z$에서의 값이 됩니다.

허수부가 큰 곳에서 $\mathbf{\Theta}(z/4)$와 $\mathbf{\Theta}(z)$는 둘 다 $1$에 가깝습니다. (1)에는 그 차가 나오므로 $1$이 지워지고 작은 항만 남습니다. $\mathbf{\Theta}(z/4)$에서 짝수 $n$의 항을 모으면 바로 $\mathbf{\Theta}(z)$이므로, 남는 것은 홀수 $n$의 항입니다. 가장 큰 것은 $n = \pm 1$의 $\exp(\pi i z/4)$이고, 네제곱하면 $\mathsf{r}$이 하나 나옵니다. 네제곱을 $\mathsf{r}$의 급수로 펼치면 상수항이 $0$이라는 말입니다.

## 증명

:::idea
허수축에서 옮기기의 식과 실변수의 변환식을 이어 쓰고, 네제곱한 뒤 일치 정리로 넓힌다. 크기의 어림은 홀수의 제곱이 $4k(k+1) + 1$이라는 데서 나온다.
:::

:::hint
$w = -1/z$로 두고 $\mathbf{\Theta}(w + 1) = 2\mathbf{\Theta}(4w) - \mathbf{\Theta}(w)$에 $z = it$를 넣으세요.
:::

:::hint
$\mathsf{T}(4/t) = \mathsf{T}\bigl(1/(t/4)\bigr)$에 변환식을 쓰면 $\sqrt{t/4}$이 나옵니다.
:::

:::proof
[[upper-half-plane|상반평면]]의 (3)에 의해 $z \in \mathfrak{H}$이면 $-1/z$, $1 - 1/z$, $z/4$는 $\mathfrak{H}$의 점이다. $0 < |\mathsf{r}| < 1$은 [[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 (1)이다.

**1의 증명.** $L(z) = \mathbf{\Theta}(1 - 1/z)^4$, $R(z) = -z^2\bigl(\mathbf{\Theta}(z/4) - \mathbf{\Theta}(z)\bigr)^4$으로 함수 $L$, $R : \mathfrak{H} \to \mathbb{C}$를 정한다. $\mathbf{\Theta}$는 정칙함수이고([[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 (1)) $z$에서의 값이 $1 - 1/z$, $z/4$인 함수 $\mathfrak{H} \to \mathfrak{H}$도 정칙이므로 $L$과 $R$은 정칙함수이다([[complex-derivative-rules|복소 미분의 법칙]]의 (1), (2), (3)의 (iii), (4)의 (i), (5)).

(허수축) $t$를 양의 실수라 하고 $z = it$라 하자. $w = -1/z = i/t$이고 $4w = 4i/t$이다. [[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 (4)와 (2)에 의해
$$
\begin{aligned}
\mathbf{\Theta}\Bigl(1 - \frac{1}{z}\Bigr) &= 2\,\mathbf{\Theta}(4w) - \mathbf{\Theta}(w) \\
&= 2\,\mathsf{T}\Bigl(\frac{4}{t}\Bigr) - \mathsf{T}\Bigl(\frac{1}{t}\Bigr)
\end{aligned}
$$
이다. 여기서 $\mathsf{T}$는 [[theta-function|세타 함수]]의 것이다. [[theta-transformation-formula|세타 함수의 변환식]]의 (1)을 양의 실수 $t/4$와 $t$에 쓴다. $\sqrt{t/4} = \sqrt{t}/2$이므로([[square-root-exists|제곱근의 존재]]의 2)
$$
\begin{aligned}
\mathsf{T}\Bigl(\frac{4}{t}\Bigr) &= \frac{\sqrt{t}}{2}\,\mathsf{T}\Bigl(\frac{t}{4}\Bigr), \\
\mathsf{T}\Bigl(\frac{1}{t}\Bigr) &= \sqrt{t}\,\mathsf{T}(t)
\end{aligned}
$$
이다. 이것을 넣으면
$$
\begin{aligned}
&\mathbf{\Theta}\Bigl(1 - \frac{1}{z}\Bigr) \\
&\quad = \sqrt{t}\,\Bigl(\mathsf{T}\Bigl(\frac{t}{4}\Bigr) - \mathsf{T}(t)\Bigr) \\
&\quad = \sqrt{t}\,\Bigl(\mathbf{\Theta}\Bigl(\frac{z}{4}\Bigr) - \mathbf{\Theta}(z)\Bigr)
\end{aligned}
$$
이다. 마지막 등식은 $z/4 = i(t/4)$와 [[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 (2)이다. 양변을 네제곱하면 $(\sqrt{t})^4 = t^2$이고([[power-of-a-real-number|실수의 거듭제곱]]의 (2)) $z^2 = -t^2$이므로 $L(it) = R(it)$이다.

(일치) [[upper-half-plane|상반평면]]의 (1)에 의해 $\mathfrak{H}$는 영역이다. 점 $i \in \mathfrak{H}$는 집합 $\{it : t > 0\}$의 집적점이다. $\varepsilon > 0$마다 $t = 1 + \varepsilon/2$로 두면 $it \ne i$이고 $|it - i| = \varepsilon/2 < \varepsilon$이기 때문이다. 이 집합의 모든 점에서 $L$과 $R$의 값이 같으므로 [[identity-theorem|일치 정리]]의 (2)에 의해 $\mathfrak{H}$ 전체에서 $L = R$이다.

**2의 증명.** (1)의 양변을 $m$제곱한다. $(-z^2)^m = (-1)^m z^{2m}$이다([[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (i)).

**3의 증명.** $k \ge 0$이면 $k(k + 1) \ge 2k$이다. $k = 0$이면 양쪽이 $0$이고 $k \ge 1$이면 $k + 1 \ge 2$이기 때문이다. $0 < |\mathsf{r}| < 1$이므로 $|\mathsf{r}^{k(k+1)}| \le (|\mathsf{r}|^2)^k$이고, 오른쪽의 급수는 수렴한다. 따라서 $\beta(z)$의 급수는 절대수렴한다([[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (3), (6)의 (i)).

$n$에서의 값이 $u(n) = \exp(\pi i n^2 z/4)$인 함수는 [[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 (1)을 점 $z/4$에 쓰면 $\mathbb{Z}$ 위에서 절대합가능하고 합이 $\mathbf{\Theta}(z/4)$이다. 짝수 전체의 집합을 $E$, 홀수 전체의 집합을 $O$라 하면([[even-and-odd|짝수와 홀수]]) [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (5)의 (i)에 의해 $\mathbf{\Theta}(z/4)$는 $E$ 위의 합과 $O$ 위의 합을 더한 것이다. $m$을 $2m$으로 보내는 전단사 $\mathbb{Z} \to E$로 옮기면 $u(2m) = \exp(\pi i m^2 z)$이므로, 그 (4)에 의해 $E$ 위의 합은 $\mathbf{\Theta}(z)$이다. 따라서
$$
\mathbf{\Theta}\Bigl(\frac{z}{4}\Bigr) - \mathbf{\Theta}(z) = \sum_{n \in O} u(n)
$$
이다. $O$는 양의 홀수의 집합과 음의 홀수의 집합으로 나뉜다. $k$를 $2k + 1$로 보내는 함수와 $k$를 $-(2k + 1)$로 보내는 함수는 $\mathbb{Z}_{\ge 0} = \{k \in \mathbb{Z} : 0 \le k\}$에서 두 집합으로의 전단사이고, $u(-n) = u(n)$이다. 그러므로 같은 항목의 (5)의 (i), (4), (7)의 (iii)에 의해 오른쪽은 $2\sum_{k=0}^{\infty} u(2k + 1)$이다. $\frac{(2k+1)^2}{4} = k(k + 1) + \frac14$이므로 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)과 (3)에 의해
$$
u(2k + 1) = \exp\Bigl(\frac{\pi i z}{4}\Bigr)\,\mathsf{r}^{k(k+1)}
$$
이다. $k$에 따라 달라지지 않는 인수를 밖으로 내면([[complex-series|복소 급수]]의 (5)) 첫 두 등식이다. 네제곱하면 $\exp(\pi i z/4)^4 = \mathsf{r}$이므로 마지막 등식이다.

**4의 증명.** $\rho = \exp(-\pi c)$라 하면 $|\mathsf{r}| = \exp(-\pi \operatorname{Im} z) \le \rho < 1$이다. (3)의 증명의 어림과 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (3), (6)의 (i)에 의해
$$
\begin{aligned}
|\beta(z)| &\le \sum_{k=0}^{\infty} (|\mathsf{r}|^2)^k = \frac{1}{1 - |\mathsf{r}|^2} \\
&\le \frac{1}{1 - \rho^2}
\end{aligned}
$$
이고 $\rho^2 = \exp(-2\pi c)$이다. (3)의 마지막 등식에서
$$
\begin{aligned}
&\Bigl|\mathbf{\Theta}\Bigl(\frac{z}{4}\Bigr) - \mathbf{\Theta}(z)\Bigr|^4 \\
&\quad = 16\,|\mathsf{r}|\,|\beta(z)|^4 \le K\,|\mathsf{r}|
\end{aligned}
$$
이다. 양변을 $m$제곱하고, $m \ge 1$이고 $0 < |\mathsf{r}| < 1$이므로 $|\mathsf{r}|^m \le |\mathsf{r}|$임을 쓴다. (2)의 양변에 $z^{-2m}$을 곱하면 $z^{-2m}\,\mathbf{\Theta}(1 - 1/z)^{4m}$의 절댓값은 $\bigl|\mathbf{\Theta}(z/4) - \mathbf{\Theta}(z)\bigr|^{4m}$과 같으므로 마지막 부등식이 나온다.
:::

## 예시와 반례

:::example[네제곱의 처음 몇 항]
$\beta(z) = 1 + \mathsf{r}^2 + \mathsf{r}^6 + \mathsf{r}^{12} + \cdots$이므로 (3)의 마지막 식을 펼치면
$$
\begin{aligned}
&\Bigl(\mathbf{\Theta}\Bigl(\frac{z}{4}\Bigr) - \mathbf{\Theta}(z)\Bigr)^4 \\
&\quad = 16\bigl(\mathsf{r} + 4\mathsf{r}^3 + 6\mathsf{r}^5 \\
&\qquad + 8\mathsf{r}^7 + 13\mathsf{r}^9 + \cdots\bigr)
\end{aligned}
$$
입니다. 상수항이 없고 $\mathsf{r}$의 홀수 거듭제곱만 나옵니다. $\beta(z)$에 나오는 지수 $k(k + 1)$이 모두 짝수이기 때문입니다.
:::

:::example[$z = 4i$에서의 값]
$z = 4i$이면 $1 - 1/z = 1 + i/4$이고 $-z^2 = 16$입니다. (1)은
$$
\begin{aligned}
&\mathbf{\Theta}\Bigl(1 + \frac{i}{4}\Bigr)^4 \\
&\quad = 16\,\bigl(\mathsf{T}(1) - \mathsf{T}(4)\bigr)^4
\end{aligned}
$$
입니다. $\mathsf{T}(1) - \mathsf{T}(4)$는 약 $0.0864278$이므로 $\mathbf{\Theta}(1 + i/4)$의 절댓값은 그 두 배인 약 $0.1728557$입니다.
:::

:::counterexample[0 가까이와 1 가까이가 같다고 보기]
$0$과 $1$은 모두 실수이므로 두 점 가까이에서 $\mathbf{\Theta}$가 비슷하게 움직일 것 같습니다. $0$ 바로 위의 점에서는 $\mathbf{\Theta}(i/100) = \mathsf{T}(1/100)$이 $10$보다 큽니다. 그러나 (1)에 $z = 100i$를 넣으면 $\mathbf{\Theta}(1 + i/100)$의 절댓값은 $10\,(\mathsf{T}(25) - \mathsf{T}(100))$이고, 약 $1.6 \times 10^{-33}$입니다. 한쪽에서는 항이 모두 양수라 쌓이고, 다른 쪽에서는 부호 $(-1)^n$ 때문에 거의 다 지워집니다.
:::

## 확인 질문

:::check[(3)의 급수에서 왜 짝수 $n$의 항이 보이지 않습니까?]
$\mathbf{\Theta}(z/4)$의 항 $\exp(\pi i n^2 z/4)$에서 $n = 2m$인 것을 모으면 $\exp(\pi i m^2 z)$의 합, 곧 $\mathbf{\Theta}(z)$입니다. 왼쪽에서 $\mathbf{\Theta}(z)$를 뺐으므로 홀수 $n$의 항만 남습니다. $n = 0$의 항 $1$도 이때 지워집니다.
:::

:::check[세제곱에도 (4)와 같은 꼴의 어림이 있습니까?]
$\bigl|\mathbf{\Theta}(z/4) - \mathbf{\Theta}(z)\bigr|^3 \le K'|\mathsf{r}|$이 $\operatorname{Im} z \ge c$에서 늘 성립하는 상수 $K'$은 없습니다. (3)에 의해 $z = it$에서 왼쪽은 $8\,|\mathsf{r}|^{3/4}\beta(it)^3$이고 $\beta(it) > 1$이므로 $8\,|\mathsf{r}|^{3/4}$보다 큽니다. 이것을 $|\mathsf{r}|$로 나누면 $8\,|\mathsf{r}|^{-1/4} = 8\exp(\pi t/4)$이고, $t$를 키우면 얼마든지 커집니다. 네제곱에서 비로소 $\mathsf{r}$이 온전히 하나 나옵니다.
:::
