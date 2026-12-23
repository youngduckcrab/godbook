---
title: 상반평면에서의 코탄젠트 부분분수
title_en: Cotangent Partial Fractions on the Upper Half-Plane
aliases: [코탄젠트의 부분분수 전개, 코탄젠트 급수의 q-전개, partial fraction expansion of the cotangent, cotangent series, Mittag-Leffler expansion of the cotangent]
kind: theorem
field: complex-analysis
msc: ["33B10", "11F11"]
level: undergrad
proof: full
summary: "상반평면의 점 z 에서 1/z 와 2z/(z² − n²) 의 합이 −πi − 2πi(q + q² + q³ + ⋯), q = exp(2πiz) 와 같다는 정리이다. 허수축 위에서는 쌍곡코탄젠트의 부분분수 급수이고, 일치 정리로 상반평면 전체로 넓힌다. 아래 반평면에서의 식과, 정수가 아닌 모든 복소수에서 이 급수가 1/(z + n) 의 양쪽 합의 극한이라는 것도 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, archimedean-property, limit-of-sequence, sum-of-a-series, series-indexed-from-zero, comparison-test, linearity-of-series, p-series, definition-of-pi, exponential-function, partial-fractions-of-hyperbolic-cotangent, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, complex-finite-sum, convergence-of-complex-sequences, complex-series, absolute-convergence-of-complex-series, symmetric-finite-sum, periodization, complex-exponential-function, addition-law-of-complex-exponential, derivative-of-complex-exponential, complex-derivative, complex-derivative-rules, series-of-holomorphic-functions, limit-of-complex-function, zero-derivative-on-a-region, identity-theorem, upper-half-plane]
sources:
  - ref: rose-introduction-modular-forms
    loc: "Proposition 1 의 증명과 식 (1.1), p.4–5"
    checked: original
    note: "출처는 같은 함수 1/τ + Σ(1/(τ + n) + 1/(τ − n)) 을 두고 식 (1.1)로 πi(e^{2πiτ} + 1)/(e^{2πiτ} − 1) 과 같다고 적은 뒤, p.5 에서 이것을 −πi(1 + 2q + 2q² + ⋯) 로 편다. 이것이 (1)이다. 등식의 까닭은 '(by considering its poles and residues)' 라고만 적는다. 식 (1.1)의 가운데는 인쇄본에 'π arctan(πτ)' 로 되어 있는데, 오른쪽의 식은 π cot(πτ) 의 값이다. 이 항목의 증명은 극과 유수를 쓰지 않는다."
  - ref: stein-modular-forms
    loc: "2.1.2절 Fourier Expansions of Eisenstein Series, Proposition 2.7 의 증명, p.16"
    checked: original
    note: "출처는 π cot(πz) = 1/z + Σ(1/(z + m) + 1/(z − m)) 에서 시작하는 증명을 다른 책에 미루며 이 등식만 적는다. 이 항목은 복소 변수의 코탄젠트를 정의하지 않고 오른쪽을 q 의 급수로 적는다."
  - ref: mathlib4-fourier-gamma
    loc: "Mathlib/Analysis/SpecialFunctions/Trigonometric/Cotangent.lean:58–67 (pi_mul_cot_pi_q_exp), 197 (tendsto_logDeriv_euler_cot_sub), 229 (cot_series_rep)"
    checked: original
    note: "출처는 상반평면에서 π cot(πz) = πi − 2πi Σ_{n≥0} exp(2πiz)ⁿ 을 증명하고, 정수가 아닌 복소수에서 π cot(πz) 의 부분분수 급수를 증명한다. 둘을 이으면 (1)이다. 부분분수 급수를 출처는 사인의 무한곱의 로그 도함수로 얻고, 이 항목은 실수의 쌍곡코탄젠트와 일치 정리로 얻는다."
  - ref: cohen-introduction-modular-forms
    loc: "1.1절 Fourier Series, p.4"
    checked: original
    note: "출처는 예로 1/(e^{2πiz} − 1) 이 Im z > 0 이면 −Σ_{n≥0} e^{2πinz}, Im z < 0 이면 Σ_{n≤−1} e^{2πinz} 으로 서로 다르게 전개된다고 적는다. (1)과 (2)의 오른쪽이 두 반평면에서 다른 것과 같은 현상이다. 부분분수의 급수는 이 자리에서 다루지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]]의 것이다. 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 복소 지수함수 $\exp$는 [[complex-exponential-function]], 원주율 $\pi$는 [[definition-of-pi]]의 것이다. 급수의 합 $\sum_{n=1}^{\infty}$와 절대수렴은 [[complex-series]]와 [[absolute-convergence-of-complex-series]], 양쪽 합의 극한 $\lim_{N \to \infty} \sum_{n=-N}^{N}$은 [[periodization]]의 것이다.

1. (상반평면) $z \in \mathfrak{H}$이고 $q = \exp(2\pi i z)$라 하자. 그러면 $0 < |q| < 1$이고, 아래 두 급수는 절대수렴하며
   $$
   \begin{aligned}
   &\frac{1}{z} + \sum_{n=1}^{\infty} \frac{2z}{z^2 - n^2} \\
   &\quad = -\pi i - 2\pi i \sum_{d=1}^{\infty} q^d
   \end{aligned}
   $$
   이다.
2. (아래 반평면) $w$가 $\operatorname{Im} w < 0$인 복소수이면 아래 두 급수는 절대수렴하고
   $$
   \begin{aligned}
   &\frac{1}{w} + \sum_{n=1}^{\infty} \frac{2w}{w^2 - n^2} \\
   &\quad = \pi i + 2\pi i \sum_{d=1}^{\infty} \exp(-2\pi i d w)
   \end{aligned}
   $$
   이다.
3. (양쪽 합의 극한) $z$가 정수가 아닌 복소수, 곧 모든 정수 $n$에서 $z \ne \iota(n)$인 복소수이면, 항 $2z/(z^2 - n^2)$의 급수는 절대수렴하고
   $$
   \begin{aligned}
   &\frac{1}{z} + \sum_{n=1}^{\infty} \frac{2z}{z^2 - n^2} \\
   &\quad = \lim_{N \to \infty} \sum_{n=-N}^{N} \frac{1}{z + n}
   \end{aligned}
   $$
   이다.
:::

:::english
The upper half-plane $\mathfrak{H}$ is that of the entry on the upper half-plane. The operations of the field $\mathbb{C}$ and the convention of writing reals in place of complex numbers are those of the entry on the field of complex numbers, absolute values those of the entry on the modulus, the complex exponential function $\exp$ that of the entry on it, and $\pi$ that of the entry on the definition of pi. Sums of series $\sum_{n=1}^{\infty}$ and absolute convergence are those of the entries on complex series and their absolute convergence, and the limit of symmetric sums $\lim_{N \to \infty} \sum_{n=-N}^{N}$ is that of the entry on periodization.

1. (Upper half-plane) Let $z \in \mathfrak{H}$ and $q = \exp(2\pi i z)$. Then $0 < |q| < 1$, the two series below converge absolutely, and
   $$
   \begin{aligned}
   &\frac{1}{z} + \sum_{n=1}^{\infty} \frac{2z}{z^2 - n^2} \\
   &\quad = -\pi i - 2\pi i \sum_{d=1}^{\infty} q^d.
   \end{aligned}
   $$
2. (Lower half-plane) If $w$ is a complex number with $\operatorname{Im} w < 0$, the two series below converge absolutely and
   $$
   \begin{aligned}
   &\frac{1}{w} + \sum_{n=1}^{\infty} \frac{2w}{w^2 - n^2} \\
   &\quad = \pi i + 2\pi i \sum_{d=1}^{\infty} \exp(-2\pi i d w).
   \end{aligned}
   $$
3. (Limit of symmetric sums) If $z$ is a complex number that is not an integer, that is, $z \ne \iota(n)$ for every integer $n$, then the series of the terms $2z/(z^2 - n^2)$ converges absolutely and
   $$
   \begin{aligned}
   &\frac{1}{z} + \sum_{n=1}^{\infty} \frac{2z}{z^2 - n^2} \\
   &\quad = \lim_{N \to \infty} \sum_{n=-N}^{N} \frac{1}{z + n}.
   \end{aligned}
   $$
:::

## 직관

$\sum 1/(z + n)$처럼 모든 정수 $n$에 대해 더한 식은 $z$를 $z + 1$로 바꾸어도 그대로일 것 같습니다. 주기가 $1$인 함수라면 역시 주기가 $1$인 $q = \exp(2\pi i z)$로 나타낼 수 있기를 바랄 만합니다. 이 정리는 그 바람이 이루어지고, 게다가 계수가 모두 같다는 것을 말합니다.

증명은 이미 아는 실수의 등식을 복소평면으로 옮기는 방식입니다. $z = it$를 넣으면 $z^2 - n^2 = -(t^2 + n^2)$이 되어, 왼쪽은 쌍곡코탄젠트의 부분분수 급수에 $-i$를 곱한 것입니다. 그러므로 허수축의 위쪽 반에서는 등식이 이미 참입니다. 상반평면에서 정칙인 두 함수가 허수축에서 같으면 전체에서 같다는 것이 일치 정리입니다.

상반평면이라는 가정이 꼭 필요한 곳은 $|q| < 1$입니다. 왼쪽은 정수가 아닌 모든 점에서 뜻이 있지만 오른쪽은 $\operatorname{Im} z > 0$일 때만 수렴합니다. 아래 반평면에서는 $\exp(-2\pi i z)$가 그 자리를 대신하고 부호가 바뀝니다. 왼쪽은 식 하나인데 오른쪽은 위와 아래에서 식이 다릅니다.

## 증명

:::idea
양쪽이 $\mathfrak{H}$ 위의 정칙함수임을 보인다. 허수축 위에서 두 값이 같으므로 일치 정리에 의해 $\mathfrak{H}$ 전체에서 같다. (2)는 $z$를 $-w$로 바꾼 것이고, (3)은 $n$번째 항과 $-n$번째 항을 짝지은 것이다.
:::

:::hint
$z^2 - n^2 = (z - n)(z + n)$이고 $|z - n|$과 $|z + n|$은 둘 다 $\operatorname{Im} z$ 이상입니다. $n$이 $|z|$에 비해 클 때는 더 좋은 어림이 있습니다.
:::

:::hint
$z = it$에서 $\exp(2\pi i z) = \exp(-2\pi t)$입니다. $\coth x$를 $\exp(-2nx)$의 급수로 적은 식과 견주어 보세요.
:::

:::proof
자연수 $n$에 대하여 $f_n(z) = 2z/(z^2 - n^2)$으로 쓴다.

**큰 번호의 어림.** $z$가 복소수이고 $R \ge |z|$이며 $n \ge 2R$이면 $|z| \le n/2$이고
$$
\begin{aligned}
|z^2 - n^2| &\ge n^2 - |z|^2 \\
&\ge n^2 - \frac{n^2}{4} = \frac{3n^2}{4}
\end{aligned}
$$
이므로([[complex-triangle-inequality|복소수의 삼각부등식]]의 (4)) $z^2 \ne n^2$이고 $|f_n(z)| \le 8R/(3n^2)$이다.

**1의 증명.** $a \in \mathfrak{H}$라 하고 $r = (\operatorname{Im} a)/2$, $R = |a| + r$로 둔다. [[upper-half-plane|상반평면]]의 (4)에 의해 $r > 0$, $B(a, r) \subseteq \mathfrak{H}$이고 $B(a, r)$의 모든 $z$에서 $r \le \operatorname{Im} z$, $|z| \le R$이다.

(왼쪽) $z \in B(a, r)$이라 하자. $z - n$과 $z + n$의 허수부는 $\operatorname{Im} z$이므로 [[modulus-of-complex-number|복소수의 절댓값]]의 (6), (3)에 의해 $|z^2 - n^2| = |z - n|\,|z + n| \ge r^2$이다. $n < 2R$이면
$$
|f_n(z)| \le \frac{2R}{r^2} \le \frac{2R}{r^2} \cdot \frac{4R^2}{n^2} = \frac{8R^3}{r^2 n^2}
$$
이고 $n \ge 2R$이면 큰 번호의 어림을 쓴다. 따라서 $C = 8R/3 + 8R^3/r^2$으로 두면 모든 자연수 $n$에서 $|f_n(z)| \le C/n^2$이다. $C/n^2$의 급수는 수렴하고([[p-series]]의 (1), [[linearity-of-series]]의 (2)) $C$는 $B(a, r)$의 점 $z$에 따라 달라지지 않는다. $\mathfrak{H}$에서 $z^2 - n^2$은 $0$이 아니므로 $f_n$은 $\mathfrak{H}$ 위의 정칙함수이다([[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iii)과 (4)). 곧 $(f_n)$은 $\mathfrak{H}$에서 [[series-of-holomorphic-functions|정칙함수항 급수의 항별 미분]]의 원판마다 누르는 조건을 만족한다. 그 (1), (2)에 의해 $\mathfrak{H}$의 모든 $z$에서 $f_n(z)$의 급수는 절대수렴하고, $L(z) = 1/z + \sum_{n=1}^{\infty} f_n(z)$인 함수 $L : \mathfrak{H} \to \mathbb{C}$는 정칙함수이다.

(오른쪽) $z \in \mathfrak{H}$이면 $\operatorname{Re}(2\pi i z) = -2\pi \operatorname{Im} z < 0$이므로 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)에 의해 $0 < |q| = \exp(-2\pi \operatorname{Im} z) < 1$이다. [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (6)의 (i)에 의해 $q^d$의 급수는 절대수렴하고 $\sum_{d=1}^{\infty} q^d = \frac{1}{1 - q} - 1 = \frac{q}{1 - q}$이다. $z$에서의 값이 $\exp(2\pi i z)$인 함수는 정칙이고 값이 $1$이 아니므로, $M(z) = -\pi i - 2\pi i \cdot \frac{q}{1 - q}$인 함수 $M : \mathfrak{H} \to \mathbb{C}$는 정칙함수이다([[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (3), [[complex-derivative-rules|복소 미분의 법칙]]의 (1), (3)의 (iii)).

(허수축) $t$가 양의 실수이면 $it \in \mathfrak{H}$이고 $1/(it) = -i/t$, $f_n(it) = \frac{2it}{-t^2 - n^2} = -i \cdot \frac{2t}{t^2 + n^2}$이다. [[partial-fractions-of-hyperbolic-cotangent|쌍곡코탄젠트의 부분분수 급수]]의 (2)에 의해
$$
\begin{aligned}
L(it) &= -i\Bigl(\frac{1}{t} + \sum_{n=1}^{\infty} \frac{2t}{t^2 + n^2}\Bigr) \\
&= -\pi i \coth(\pi t)
\end{aligned}
$$
이고, 같은 항목의 (1)에 의해 이것은 $-\pi i - 2\pi i \sum_{n=1}^{\infty} \exp(-2\pi n t)$이다. $z = it$에서 $q = \exp(-2\pi t)$이고 $q^n = \exp(-2\pi n t)$이므로 $L(it) = M(it)$이다. 실수 항의 급수를 복소수로 읽는 것은 [[complex-series|복소 급수]]의 (3), 상수배는 그 (5)이다.

(일치) [[upper-half-plane|상반평면]]의 (1)에 의해 $\mathfrak{H}$는 영역이다. 점 $i \in \mathfrak{H}$는 집합 $\{it : t > 0\}$의 집적점이다. $\varepsilon > 0$마다 $t = 1 + \varepsilon/2$로 두면 $it \ne i$이고 $|it - i| = \varepsilon/2 < \varepsilon$이기 때문이다. 이 집합의 모든 점에서 $L$과 $M$의 값이 같으므로 [[identity-theorem|일치 정리]]의 (2)에 의해 $\mathfrak{H}$ 전체에서 $L = M$이다.

**2의 증명.** $z = -w$는 $\operatorname{Im} z = -\operatorname{Im} w > 0$이므로 $\mathfrak{H}$의 점이다. $1/w = -1/z$이고 $f_n(w) = -f_n(z)$이므로 왼쪽은 $-L(z)$이다. (1)에 의해 이것은 $\pi i + 2\pi i \sum_{d=1}^{\infty} \exp(2\pi i z)^d$이고, $\exp(2\pi i z)^d = \exp(-2\pi i d w)$이다([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (3)).

**3의 증명.** 모든 자연수 $n$에서 $z^2 - n^2 = (z - n)(z + n) \ne 0$이다. $K$를 $2|z|$ 이상인 자연수라 하면, $n \ge K$에서 $R = |z|$로 둔 큰 번호의 어림에 의해 $|f_n(z)| \le 8|z|/(3n^2)$이다. 따라서 $n \ge K$에서 정해진 항 $f_n(z)$의 급수는 절대수렴하고([[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (3)), 앞의 유한 개의 항을 더해도 절댓값의 급수의 수렴은 바뀌지 않으므로 $f_n(z)$의 급수는 절대수렴한다.

$\frac{1}{z + n} + \frac{1}{z - n} = \frac{2z}{z^2 - n^2}$이므로 [[symmetric-finite-sum|양쪽 유한 합]]의 정의에 의해 $0$ 이상인 모든 정수 $N$에서
$$
\sum_{n=-N}^{N} \frac{1}{z + n} = \frac{1}{z} + \sum_{n=1}^{N} f_n(z)
$$
이다. $N$을 키우면 오른쪽은 $\frac{1}{z} + \sum_{n=1}^{\infty} f_n(z)$로 수렴한다.
:::

## 예시와 반례

:::example[$z = \tfrac12 + it$]
$t$를 양의 실수, $e = \exp(-2\pi t)$라 합시다. $z = \frac12 + it$에서 $q = \exp(\pi i)\exp(-2\pi t) = -e$이므로 (1)의 오른쪽은
$$
-\pi i + 2\pi i \cdot \frac{e}{1 + e} = -\pi i \cdot \frac{1 - e}{1 + e}
$$
입니다. 왼쪽은 (3)의 양쪽 합으로 셉니다. $n \ge 0$과 $-n - 1$을 짝지으면 $z + n$과 $z - n - 1$은 $it$에 $n + \frac12$을 더하고 뺀 것이므로
$$
\begin{aligned}
&\frac{1}{z + n} + \frac{1}{z - n - 1} \\
&\quad = \frac{-2it}{t^2 + (n + \frac12)^2}
\end{aligned}
$$
입니다. $-N$부터 $N$까지의 합은 $0 \le n \le N - 1$에서의 이 짝들의 합에 $1/(z + N)$을 더한 것이고, 마지막 항은 $0$으로 갑니다. 그래서 실수의 등식
$$
\sum_{n=0}^{\infty} \frac{2t}{t^2 + (n + \frac12)^2} = \pi \cdot \frac{1 - e}{1 + e}
$$
가 나옵니다. $t = 1$이면 오른쪽은 약 $3.1299$입니다.
:::

:::counterexample[아래 반평면에서 (1)의 오른쪽]
$w = -i$이면 $\exp(2\pi i w) = \exp(2\pi) > 1$이므로 $\sum_{d=1}^{\infty} \exp(2\pi i w)^d$의 항은 $0$으로 가지 않고 급수는 발산합니다. 그러나 (1)의 왼쪽은 $w = -i$에서도 절대수렴하고 그 값은 (2)가 줍니다. (1)의 등식에서 $z \in \mathfrak{H}$라는 가정을 "정수가 아닌 복소수"로 넓힐 수 없습니다.
:::

## 확인 질문

:::check[$z \in \mathfrak{H}$일 때 (3)의 극한을 $n \ge 0$인 항의 급수와 $n < 0$인 항의 급수로 나누어 더할 수 있는가?]
없습니다. $n \ge 2|z|$인 자연수 $n$에서
$$
\begin{aligned}
\operatorname{Re} \frac{1}{z + n} &= \frac{\operatorname{Re} z + n}{|z + n|^2} \\
&\ge \frac{n/2}{(2n)^2} = \frac{1}{8n}
\end{aligned}
$$
이고 조화급수는 발산하므로, 항 $1/(z + n)$의 급수는 실수부부터 발산합니다. $n$과 $-n$을 짝지어야 큰 부분이 지워지고 $1/n^2$만 한 항이 남습니다.
:::

:::check[$z \in \mathfrak{H}$일 때 짝수만 더한 $\lim_{N \to \infty} \sum_{n=-N}^{N} \frac{1}{z + 2n}$은 무엇인가?]
$\frac{1}{z + 2n} = \frac12 \cdot \frac{1}{z/2 + n}$이고 $z/2 \in \mathfrak{H}$이므로 (3)과 (1)을 $z/2$에 쓰면
$$
-\frac{\pi i}{2} - \pi i \sum_{d=1}^{\infty} \exp(\pi i d z)
$$
입니다. $z$를 $z + 1$로 바꾸면 $\exp(\pi i d z)$에 $(-1)^d$이 곱해지므로 이 함수의 주기는 $1$이 아니라 $2$입니다.
:::
