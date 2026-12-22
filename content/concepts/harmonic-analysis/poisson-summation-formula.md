---
title: 푸아송 합 공식
title_en: Poisson Summation Formula
aliases: [푸아송 합산 공식, 푸아송의 합 공식, Poisson summation formula, Poisson summation]
kind: theorem
field: harmonic-analysis
msc: ["42A38", "11F27"]
level: undergrad
summary: "알맞게 감소하는 함수 f 의 정수에서의 푸리에 변환의 값이 양쪽으로 절대수렴하면, 모든 실수 x 에서 f(x+n) 을 정수 n 에 걸쳐 더한 것과 f 의 푸리에 변환의 n 에서의 값에 exp(2πinx) 를 곱해 더한 것이 같다. x = 0 이면 정수에서의 f 의 값의 합과 변환의 값의 합이 같다. 급감소함수에는 언제나 쓸 수 있다."
requires: [complex-number, complex-field, complex-exponential-function, definition-of-pi, function-of-moderate-decrease, rapidly-decreasing-function, fourier-transform, periodization, absolutely-convergent-trigonometric-series, uniqueness-of-fourier-coefficients, addition-law-of-complex-exponential, limit-laws-for-complex-sequences, fourier-transform-symmetries, fourier-transform-of-rapidly-decreasing-functions, fourier-transform-examples, fourier-transform-of-gaussian]
proof: full
sources:
  - ref: laugesen-harmonic-analysis
    loc: "23장 Periodization and Poisson summation, Theorem 23.5 와 그 증명 (pp.137–138); 14장 Fourier transforms: basic properties, Example 14.8 의 2번과 Table 14.1 (pp.81–82)"
    checked: original
    note: "출처는 ℝ^d 의 연속인 L¹ 함수 f 와 그 변환이 둘 다 C/(1 + |x|)^{d+ε} 꼴로 눌린다고 가정하고, 2πn 만큼 옮긴 값의 합에 (2π)^d 를 곱한 것이 모든 점에서 푸리에 급수와 같다고 진술한다. 이 항목은 d = 1 이고, 변환의 정규화가 달라 2π 가 붙지 않는다. f 쪽의 가정은 1/(1 + x²) 으로 누르는 것으로, 변환 쪽의 가정은 정수에서의 값이 양쪽으로 절대수렴한다는 것으로 적었다. 증명의 길(주기화의 푸리에 계수, 절대수렴하는 푸리에 급수, 계수의 유일성, 주기화의 연속)은 출처와 같다. 예시 '삼각형 모양 함수에서 양쪽이 모두 1 인 것'의 함수는 Example 14.8 의 2번의 함수이다."
  - ref: gelbart-miller-riemann-zeta
    loc: "2절 Riemann's Integral Representation (1859), 식 (2.1), (2.2)와 그 아래 문단 (p.5)"
    checked: original
    note: "(2)가 출처의 (2.1)이고 정규화도 같다. 출처는 증명을 적지 않고, 급감소함수(Schwartz functions)처럼 알맞은 조건을 만족하는 함수에서 성립한다고 적는다."
  - ref: limani-uncertainty-principle
    loc: "4.1절 The Fourier transform on the real line, Theorem 4.1 과 그 증명 (pp.76–77)"
    checked: original
    note: "출처는 급감소함수에 대해 x = 0 인 꼴을 진술하고 주기화로 증명한다. 증명 뒤에 더 약한 가정에서도 식을 알맞은 뜻으로 읽으면 성립한다고 적는다."
  - ref: loeffler-stoll-formalizing-zeta
    loc: "3.1절 Fourier analysis (pp.48–49)"
    checked: original
    note: "출처의 진술은 f 가 연속이고 절대적분가능하며 f 와 그 변환이 b > 1 인 |x|^{−b} 꼴로 눌릴 때의 (2)이다. 이어지는 Remark(p.49)는 두 함수 모두에 감소를 가정한다는 점을 말하고, 급감소함수의 변환이 급감소하므로 모든 급감소함수에서 공식이 성립한다고 적는다. (4)의 (iii)이 그것이다."
  - ref: mathlib4-fourier-gamma
    loc: "Real.tsum_eq_tsum_fourier (Mathlib/Analysis/Fourier/PoissonSummation.lean:100–104), Real.tsum_eq_tsum_fourier_of_rpow_decay_of_summable (PoissonSummation.lean:191–196), Real.tsum_eq_tsum_fourier_of_rpow_decay (PoissonSummation.lean:201–207), SchwartzMap.tsum_eq_tsum_fourier (PoissonSummation.lean:217–219)"
    checked: original
    note: "첫째 정리는 f 가 연속이고, 모든 콤팩트 집합에서 옮긴 함수의 최대 절댓값의 급수와 변환의 정수에서의 값의 급수가 수렴한다는 가정에서 (1)을 진술한다. 둘째 정리는 f 가 연속이고 b > 1 인 |x|^{−b} 꼴로 눌리며 변환의 정수에서의 값의 합이 수렴한다는 가정에서 (1)을 진술한다. 가정의 꼴이 이 항목과 같다. 셋째는 변환도 같은 꼴로 눌릴 때, 넷째는 급감소함수일 때이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 복소 지수함수 $\exp$는 [[complex-exponential-function]], 원주율 $\pi$는 [[definition-of-pi]]의 것이다. 알맞게 감소한다는 것과 그 상수는 [[function-of-moderate-decrease]], 급감소한다는 것은 [[rapidly-decreasing-function]], 푸리에 변환 $\mathsf{F}f$는 [[fourier-transform]]의 것이고, 정수로 번호가 붙은 복소수열이 양쪽으로 절대수렴한다는 것과 양쪽 합의 극한 $\lim_{N \to \infty} \sum_{n=-N}^{N}$은 [[periodization]]의 것이다.

$f : \mathbb{R} \to \mathbb{C}$가 알맞게 감소하는 함수라 하자. (1)과 (2)에서는 다음을 가정한다.

- (가) $n$에서의 값이 $\mathsf{F}f(n)$인 정수로 번호가 붙은 복소수열은 양쪽으로 절대수렴한다.

1. (**푸아송 합 공식**, Poisson summation formula) 모든 실수 $x$에서, $n$에서의 값이 $f(x + n)$인 복소수열과 $\mathsf{F}f(n)\exp(2\pi i n x)$인 복소수열은 양쪽으로 절대수렴하고
   $$
   \begin{aligned}
   &\lim_{N \to \infty} \sum_{n=-N}^{N} f(x + n) \\
   &\ = \lim_{N \to \infty} \sum_{n=-N}^{N} \mathsf{F}f(n)\exp(2\pi i n x)
   \end{aligned}
   $$
   이다.
2. ($x = 0$인 꼴)
   $$
   \begin{aligned}
   &\lim_{N \to \infty} \sum_{n=-N}^{N} f(n) \\
   &\quad = \lim_{N \to \infty} \sum_{n=-N}^{N} \mathsf{F}f(n)
   \end{aligned}
   $$
   이다.
3. (간격이 $t$인 꼴) $t$가 양의 실수이고, (가) 대신 $n$에서의 값이 $\mathsf{F}f\bigl(\frac{n}{t}\bigr)$인 복소수열이 양쪽으로 절대수렴한다고 하자. 그러면 $n$에서의 값이 $f(tn)$인 복소수열도 양쪽으로 절대수렴하고
   $$
   \begin{aligned}
   &t \cdot \lim_{N \to \infty} \sum_{n=-N}^{N} f(tn) \\
   &\quad = \lim_{N \to \infty} \sum_{n=-N}^{N} \mathsf{F}f\Bigl(\frac{n}{t}\Bigr)
   \end{aligned}
   $$
   이다.
4. (가정이 성립하는 경우)
   - (i) $0$이 아닌 모든 정수 $n$에서 $|\mathsf{F}f(n)| \le C/n^2$인 실수 $C$가 있으면 (가)가 성립한다.
   - (ii) $\mathsf{F}f$가 알맞게 감소하면 (가)가 성립하고, 모든 양의 실수 $t$에서 (3)의 가정도 성립한다.
   - (iii) $f$가 급감소함수이면 (가)가 성립하고, 모든 양의 실수 $t$에서 (3)의 가정도 성립한다.
:::

:::english
Complex numbers, $i$, the operations of the field $\mathbb{C}$, the convention of writing real numbers in place of complex numbers, the complex exponential function $\exp$ and the number $\pi$ are those of their entries. Moderate decrease and its constant, rapid decrease and the Fourier transform $\mathsf{F}f$ are those of their entries, and absolute convergence on both sides of a sequence of complex numbers indexed by the integers and the limit $\lim_{N \to \infty} \sum_{n=-N}^{N}$ of two-sided sums are those of the entry on periodization.

Let $f : \mathbb{R} \to \mathbb{C}$ be a function of moderate decrease. In (1) and (2) we assume the following.

- (A) The sequence indexed by the integers with value $\mathsf{F}f(n)$ at $n$ converges absolutely on both sides.

1. (**Poisson summation formula**) For every real $x$, the sequences with values $f(x + n)$ and $\mathsf{F}f(n)\exp(2\pi i n x)$ at $n$ converge absolutely on both sides, and
   $$
   \begin{aligned}
   &\lim_{N \to \infty} \sum_{n=-N}^{N} f(x + n) \\
   &\ = \lim_{N \to \infty} \sum_{n=-N}^{N} \mathsf{F}f(n)\exp(2\pi i n x).
   \end{aligned}
   $$
2. (The form with $x = 0$)
   $$
   \begin{aligned}
   &\lim_{N \to \infty} \sum_{n=-N}^{N} f(n) \\
   &\quad = \lim_{N \to \infty} \sum_{n=-N}^{N} \mathsf{F}f(n).
   \end{aligned}
   $$
3. (The form with spacing $t$) Let $t$ be a positive real number, and instead of (A) assume that the sequence with value $\mathsf{F}f\bigl(\frac{n}{t}\bigr)$ at $n$ converges absolutely on both sides. Then the sequence with value $f(tn)$ at $n$ also converges absolutely on both sides, and
   $$
   \begin{aligned}
   &t \cdot \lim_{N \to \infty} \sum_{n=-N}^{N} f(tn) \\
   &\quad = \lim_{N \to \infty} \sum_{n=-N}^{N} \mathsf{F}f\Bigl(\frac{n}{t}\Bigr).
   \end{aligned}
   $$
4. (When the assumptions hold)
   - (i) If there is a real number $C$ with $|\mathsf{F}f(n)| \le C/n^2$ for every nonzero integer $n$, then (A) holds.
   - (ii) If $\mathsf{F}f$ is of moderate decrease, then (A) holds, and the assumption of (3) holds for every positive real $t$.
   - (iii) If $f$ is rapidly decreasing, then (A) holds, and the assumption of (3) holds for every positive real $t$.
:::

## 직관

$f$를 정수만큼 옮겨 모두 더한 [[periodization]] $F$는 두 가지로 볼 수 있습니다. 정의대로 보면 $f(x + n)$들의 합입니다. 한편 $F$는 연속인 주기함수이므로 푸리에 급수가 있고, 그 $n$번째 계수는 $\mathsf{F}f(n)$입니다. 푸리에 급수가 $F$ 자신으로 수렴한다면 $F(x)$는 $\mathsf{F}f(n)\exp(2\pi i n x)$들의 합이기도 합니다. 같은 함수를 두 방법으로 적은 것이 푸아송 합 공식입니다.

$f$가 넓게 퍼져 있으면 왼쪽 합에는 크기가 비슷한 항이 많고, 좁게 몰려 있으면 $0$ 근처의 항 몇 개가 거의 전부입니다. 푸리에 변환은 넓은 함수를 좁은 함수로 바꾸므로 두 합의 사정은 서로 반대입니다. (3)에서 $t$가 작으면 왼쪽에는 촘촘한 점에서의 값이 많이 들어가지만, 오른쪽에서는 $n = 0$인 항 $\mathsf{F}f(0)$ 말고는 $0$에서 먼 점 $\frac{n}{t}$에서의 값만 남습니다. 한쪽에서 천천히 줄어드는 합을 다른 쪽에서 빨리 줄어드는 합으로 바꾸어 계산할 수 있는 것이 이 공식의 쓸모입니다.

왼쪽의 수렴은 $f$가 알맞게 감소한다는 것에서 나오지만 오른쪽은 그렇지 않습니다. [[fourier-transform-examples]]의 (4)의 함수처럼 $f$가 알맞게 감소해도 $\mathsf{F}f$는 알맞게 감소하지 않을 수 있습니다. 가정 (가)는 $F$의 푸리에 급수가 절대수렴하고 따라서 $F$로 수렴한다는 것을 얻는 데 쓰입니다. 푸리에 급수의 계수가 $F$의 것이라는 사실만으로는 급수가 $F(x)$로 수렴한다고 할 수 없으므로 이 가정을 따로 둡니다.

## 증명

:::idea
주기화를 $2\pi$-주기함수로 옮긴 $G$와, 계수가 $\mathsf{F}f(n)$인 절대수렴하는 삼각급수의 합 $g$를 견준다. 둘은 연속이고 푸리에 계수가 모두 같으므로 같은 함수이다.
:::

:::hint
(3)은 $f(tx)$라는 새 함수에 (2)를 쓴 것입니다. 이 함수의 푸리에 변환을 먼저 적어 봅니다.
:::

:::proof
**(1).** $F$를 $f$의 주기화, $G(x) = F\bigl(\frac{x}{2\pi}\bigr)$라 하자. [[periodization]]의 (2)에 의해 $f(x + n)$은 양쪽으로 절대수렴하고 그 양쪽 합의 극한은 $F(x)$이다. 그 항목의 (5)에 의해 $G$는 연속인 $2\pi$-주기함수이고 모든 정수 $n$에서 $\hat{G}(n) = \mathsf{F}f(n)$이다.

$c_n = \mathsf{F}f(n)$으로 두자. (가)는 $k$번째 항이 $|c_k| + |c_{-k}|$인 실수열의 급수가 수렴한다는 것이므로, [[absolutely-convergent-trigonometric-series]]의 (1), (3), (4)에 의해 모든 실수 $y$에서
$$
g(y) = \lim_{N \to \infty} \sum_{n=-N}^{N} c_n\exp(iny)
$$
인 연속인 $2\pi$-주기함수 $g$가 있고 모든 정수 $n$에서 $\hat{g}(n) = c_n$이다. $G$와 $g$는 연속이고 푸리에 계수가 모두 같으므로 [[uniqueness-of-fourier-coefficients]]의 (1)에 의해 $G = g$이다. 따라서 모든 실수 $x$에서
$$
\begin{aligned}
&F(x) = G(2\pi x) = g(2\pi x) \\
&\ = \lim_{N \to \infty} \sum_{n=-N}^{N} \mathsf{F}f(n)\exp(2\pi i n x)
\end{aligned}
$$
이다. [[addition-law-of-complex-exponential]]의 (5)에 의해 $|\exp(2\pi i n x)| = 1$이므로 오른쪽의 복소수열도 (가)에 의해 양쪽으로 절대수렴한다.

**(2).** (1)에서 $x = 0$으로 두면 $\exp(0) = 1$이므로 나온다.

**(3).** $g(x) = f(tx)$로 두자. [[function-of-moderate-decrease]]의 (3)의 (iii)에 의해 $g$는 알맞게 감소하고, [[fourier-transform-symmetries|옮기기·크기 바꾸기와 푸리에 변환]]의 (3)에 의해 $\mathsf{F}g(\xi) = \frac{1}{t}\,\mathsf{F}f\bigl(\frac{\xi}{t}\bigr)$이다. 가정에 의해 $\mathsf{F}g(n)$은 양쪽으로 절대수렴하므로 $g$에 (1)과 (2)를 쓸 수 있고, $f(tn) = g(n)$은 양쪽으로 절대수렴하며
$$
\begin{aligned}
&\lim_{N \to \infty} \sum_{n=-N}^{N} f(tn) \\
&\quad = \lim_{N \to \infty} \sum_{n=-N}^{N} \frac{1}{t}\,\mathsf{F}f\Bigl(\frac{n}{t}\Bigr)
\end{aligned}
$$
이다. [[limit-laws-for-complex-sequences]]의 (7)에 의해 양쪽에 $t$를 곱하면 결론이 나온다.

**(4).** (i) [[periodization]]의 (1)의 (ii)이다.

(ii) $\mathsf{F}f$가 상수 $B$로 알맞게 감소하고 $t > 0$이라 하자. $n \ne 0$이면
$$
\Bigl|\mathsf{F}f\Bigl(\frac{n}{t}\Bigr)\Bigr| \le \frac{B}{1 + n^2/t^2} \le \frac{t^2 B}{n^2}
$$
이므로 [[periodization]]의 (1)의 (ii)에 의해 (3)의 가정이 성립한다. $t = 1$이면 이것이 (가)이다.

(iii) [[rapidly-decreasing-function]]의 (1)의 (ii)에 의해 $f$는 알맞게 감소하고, [[fourier-transform-of-rapidly-decreasing-functions]]의 (3)에 의해 $\mathsf{F}f$도 알맞게 감소한다. (ii)를 쓴다.
:::

## 예시와 반례

:::example[삼각형 모양 함수에서 양쪽이 모두 1 인 것]
$|x| \le 1$에서 $1 - |x|$이고 그 밖에서 $0$인 함수 $f$에서는 $f(0) = 1$이고 $0$이 아닌 정수에서 값이 $0$이므로 (2)의 왼쪽은 $1$입니다. 주기화가 값이 $1$인 상수함수라서 [[periodization]]의 (4)에 의해 $\mathsf{F}f(0) = 1$이고 $0$이 아닌 정수 $n$에서 $\mathsf{F}f(n) = 0$이므로 오른쪽도 $1$입니다.
:::

:::example[변환이 알맞게 감소하지 않아도 공식을 쓸 수 있는 함수]
[[fourier-transform-examples]]의 (4)의 함수 $f$에서 $\mathsf{F}f(n) = \sum_{k=1}^{\infty} 2^{-k}\exp(-\pi(n - 4^k)^2)$은 $0$ 이상이고, $\mathsf{F}f$는 알맞게 감소하지 않습니다. 그래도 (가)는 성립합니다. 정수 $j$에 걸친 $\exp(-\pi j^2)$의 양쪽 합의 극한을 $E$라 하면, 정수 $m$만큼 옮긴 유한 합 $\sum_{n=-N}^{N}\exp(-\pi(n - m)^2)$은 서로 다른 정수 $j$에서의 양수 $\exp(-\pi j^2)$을 더한 것이므로 $E$ 이하입니다. 그래서 모든 $N$에서 $\sum_{n=-N}^{N}\mathsf{F}f(n) \le \sum_{k=1}^{\infty} 2^{-k}E = E$이고, 항이 $0$ 이상이므로 양쪽으로 절대수렴합니다. (ii)의 조건은 (가)가 성립하기 위해 꼭 필요한 조건이 아닙니다.
:::

:::counterexample[양쪽 합의 항끼리는 같지 않다]
$f(x) = \exp(-4\pi x^2)$이면 [[fourier-transform-of-gaussian]]의 (1)에 의해 $\mathsf{F}f(\xi) = \frac{1}{2}\exp\bigl(-\frac{\pi\xi^2}{4}\bigr)$입니다. $n = 0$인 항은 왼쪽이 $1$, 오른쪽이 $\frac{1}{2}$로 다릅니다. 같은 것은 모두 더한 값입니다. 왼쪽은 $1 + 2\exp(-4\pi) + \cdots$로 약 $1.000007$이고, 오른쪽은 $\frac{1}{2} + \exp\bigl(-\frac{\pi}{4}\bigr) + \exp(-\pi) + \cdots$로 $0.5 + 0.455938 + 0.043214 + 0.000851 + \cdots$입니다.
:::

## 확인 질문

:::check[f(x) 대신 f(x + a) 에 (2)를 쓰면 무엇이 나오는가?]
$a$가 실수일 때 [[fourier-transform-symmetries|옮기기·크기 바꾸기와 푸리에 변환]]의 (1)에 의해 $f(x + a)$의 변환은 $\exp(2\pi i a\xi)\,\mathsf{F}f(\xi)$이고, 절댓값이 $|\mathsf{F}f(\xi)|$와 같으므로 (가)도 그대로 성립합니다. (2)를 쓰면 왼쪽은 $f(n + a)$의 합, 오른쪽은 $\mathsf{F}f(n)\exp(2\pi i n a)$의 합이 되어 (1)에서 $x = a$로 둔 식이 나옵니다.
:::

:::check[(3)에서 t 를 0 에 가깝게 하면 왼쪽은 무엇에 가까워지는가?]
$\mathsf{F}f$가 상수 $B$로 알맞게 감소한다고 합시다. $n \ne 0$인 항은 절댓값이 $t^2 B/n^2$ 이하이므로 다 더해도 절댓값이 $2t^2 B\sum_{n=1}^{\infty}\frac{1}{n^2}$ 이하이고, $t$가 $0$에 가까워지면 오른쪽은 $\mathsf{F}f(0) = \int_{-\infty}^{\infty} f(x)\,dx$에 가까워집니다. 왼쪽은 간격이 $t$인 점에서의 값에 폭 $t$를 곱해 더한 것이므로 적분의 어림이고, 두 값의 차이는 $t^2$의 상수배로 눌립니다.
:::
