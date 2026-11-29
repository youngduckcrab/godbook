---
title: 아벨의 곱 정리
title_en: Abel's Theorem on the Cauchy Product
aliases: [코시 곱의 합에 관한 아벨의 정리, 수렴하는 코시 곱의 합, Abel's product theorem, Abel's theorem on Cauchy products]
kind: theorem
field: real-analysis
msc: ["40A05"]
level: undergrad
summary: 0부터 번호가 붙은 두 수열의 급수와 그 코시 곱의 급수가 모두 수렴하면, 코시 곱의 급수의 합은 두 급수의 합의 곱이다. 두 급수가 수렴하기만 하면 |t| < 1 에서 tⁿ 을 곱한 급수들 사이에 곱의 등식이 성립하고, 코시 곱에 tⁿ 을 곱한 급수의 합은 t 가 1 로 갈 때 두 합의 곱으로 수렴한다는 것도 진술한다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, interval, sequence, limit-of-sequence, basic-limits, tail-of-a-sequence, power-of-a-real-number, cluster-point, real-valued-function, limit-of-a-function, limit-laws-for-functions, series-indexed-from-zero, cauchy-product, mertens-theorem, cauchy-product-examples, power-series, power-series-comparison-lemma, abel-limit-theorem]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "4.5절 Power Series 의 연습문제 Exercise 4.5.32 (trench_real_analysis.tex:19912–19919)와 Exercise 4.5.31 (tex:19887–19911); 4.3절 Infinite Series of Constants 의 소절 Multiplication of Series, Example 4.3.27 앞 문단 (tex:16517–16528)과 Example 4.3.27 (tex:16529–16546), Theorem 4.3.29 (tex:16430–16436); 4.5절의 Theorem 4.5.11 과 그 증명 (tex:19180–19202); 4.3절 연습문제 Exercise 4.3.40 (tex:16927–16939)"
    checked: original
    note: "출처 Exercise 4.5.32(tex:19912–19919)는 Exercise 4.5.31 을 써서, Σ a_n, Σ b_n 과 그 코시 곱 Σ c_n 이 모두 수렴하면 (Σ a_n)(Σ b_n) = Σ c_n 임을 보이라고 한다. 이 항목의 (1)이 그 진술이다. 4.3절의 Example 4.3.27 앞 문단(tex:16517–16528)도 같은 사실을 이 연습문제를 가리키며 적고, 이어서 두 조건수렴 급수의 코시 곱이 발산할 수 있다는 예로 넘어간다. 출처의 '답 부록'(Answers to Selected Exercises)에서 4.5절의 답은 Exercise 4.5.2 부터 4.5.29 까지의 열두 개(tex:40010–40066)이고 4.5.31, 4.5.32 의 답은 없다(tex 전체에서 'exer:4.5.32' 를 찾으면 tex:16525, 19912 와 색인 tex:41072, 41923 뿐이다). 이 항목의 증명은 연습문제가 가리키는 대로 abel-limit-theorem 의 (2)(출처의 Exercise 4.5.31)를 쓰고, |t| < 1 에서의 곱의 등식을 power-series-comparison-lemma 의 (2)로 얻은 절대수렴과 mertens-theorem 의 (1)로 얻었다. 출처에서 메르텐스 정리에 해당하는 것은 Exercise 4.3.40(tex:16927–16939, 한쪽이 절대수렴하면 코시 곱이 AB 로 수렴)이고, Theorem 4.3.29(tex:16430–16436)는 두 급수가 모두 절대수렴하는 경우이다. (2)와 (3)은 이 증명의 두 단계를 진술에 올린 것이다. (2)의 곱의 등식은 출처 Theorem 4.5.11(tex:19180–19202, 두 멱급수의 곱은 계수의 코시 곱을 계수로 하는 멱급수이고, 증명은 두 급수의 절대수렴과 Theorem 4.3.29)과 같은 발상이다. 출처는 이 연습문제의 사실에 이름을 붙이지 않는다: tex 전체에서 'Abel' 은 4.3절의 Abel's Test(Corollary 4.3.21 과 그 둘레, tex:15890–15939), 4.5절의 Abel's Theorem 과 그것을 쓰는 예·연습문제(tex:19460–19903), 색인(tex:40995–40996)에만 나오고, 'product theorem' 은 나오지 않는다. '아벨의 곱 정리'라는 이름은 이 사이트가 붙였다. 예시 '$(-1)^n/\\sqrt{n+1}$의 코시 곱에 (3)을 쓰기'의 수열은 출처 Example 4.3.27(tex:16529–16546, a_n = b_n = (−1)^{n+1}/√(n + 1) 의 코시 곱은 항의 절댓값이 1 이상이어서 발산)과 부호만 다른 같은 대상이고, 그 발산은 이 사이트의 cauchy-product-examples 의 (2)에서 가져왔다."
  - ref: lebl-basic-analysis
    loc: "2.6.4절 Multiplication of series 의 Example 2.6.6 (p.106)"
    checked: original
    note: "출처 Example 2.6.6(p.106)은 두 급수가 조건수렴하기만 하면 코시 곱이 발산할 수 있다는 예로 Σ (−1)ⁿ/√(n + 1) 의 자기 자신과의 코시 곱을 든다. 예시 '$(-1)^n/\\sqrt{n+1}$의 코시 곱에 (3)을 쓰기'는 같은 대상이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 코시의 평균값 정리의 두 점 꼴을 진술에 올려 로피탈의 법칙이 그것만 쓰게 했고, 아벨의 두 정리는 부분합으로 바꾸어 더하기와 메르텐스 정리로 증명했다"
added: 2026-11-29
---

:::statement
0부터 번호가 붙은 수열, 그 급수의 수렴과 합 $\sum_{n=0}^{\infty}$는 [[series-indexed-from-zero]]의 것이고, 코시 곱과 부분합 $X_m$, $Y_m$은 [[cauchy-product]]의 것이며, 0부터 번호가 붙은 수열의 급수가 절대수렴한다는 것은 [[mertens-theorem]]의 진술의 뜻이다. 반열린구간 $[0, 1)$은 [[interval]], 수렴과 기호 $\lim_{t \to c}$는 [[limit-of-a-function]]의 것이다. $(x_n)_{n \ge 0}$, $(y_n)_{n \ge 0}$을 0부터 번호가 붙은 수열, $(z_n)_{n \ge 0}$을 그 코시 곱이라 하자.

1. (**아벨의 곱 정리**) $(x_n)_{n \ge 0}$의 급수, $(y_n)_{n \ge 0}$의 급수, 코시 곱 $(z_n)_{n \ge 0}$의 급수가 모두 수렴하면
   $$
   \sum_{n=0}^{\infty} z_n = \Bigl( \sum_{n=0}^{\infty} x_n \Bigr) \Bigl( \sum_{n=0}^{\infty} y_n \Bigr)
   $$
   이다.
2. ($t^n$을 곱한 급수) $(x_n)_{n \ge 0}$의 급수와 $(y_n)_{n \ge 0}$의 급수가 수렴한다고 하자. 그러면 $|t| < 1$인 모든 실수 $t$에서, $n$에서의 값이 $x_n t^n$, $y_n t^n$인 0부터 번호가 붙은 수열의 급수는 절대수렴하고, $n$에서의 값이 $z_n t^n$인 0부터 번호가 붙은 수열의 급수는 수렴하며
   $$
   \sum_{n=0}^{\infty} z_n t^n = \Bigl( \sum_{n=0}^{\infty} x_n t^n \Bigr) \Bigl( \sum_{n=0}^{\infty} y_n t^n \Bigr)
   $$
   이다.
3. ($1$에서의 극한) (2)와 같이 $(x_n)_{n \ge 0}$의 급수와 $(y_n)_{n \ge 0}$의 급수가 수렴한다고 하자. 그러면 (2)에 의해
   $$
   w(t) = \sum_{n=0}^{\infty} z_n t^n
   $$
   으로 정한 함수 $w : [0, 1) \to \mathbb{R}$가 있고, $1$은 $[0, 1)$의 집적점이며, $w$는 $1$에서 $\bigl( \sum_{n=0}^{\infty} x_n \bigr) \bigl( \sum_{n=0}^{\infty} y_n \bigr)$으로 수렴한다. 여기서 코시 곱의 급수가 수렴한다는 것은 가정하지 않는다.
:::

:::english
Sequences indexed from zero and convergence and sums $\sum_{n=0}^{\infty}$ of their series are as in the entry on sums of sequences indexed from zero, the Cauchy product and the partial sums $X_m$, $Y_m$ are as in the entry on the Cauchy product, and absolute convergence of the series of a sequence indexed from zero is in the sense of the statement of Mertens' theorem. The half-open interval $[0, 1)$ is as in the entry on intervals, and convergence and the notation $\lim_{t \to c}$ are as in the entry on limits of functions. Let $(x_n)_{n \ge 0}$ and $(y_n)_{n \ge 0}$ be sequences indexed from zero, and let $(z_n)_{n \ge 0}$ be their Cauchy product.

1. (**Abel's product theorem**) If the series of $(x_n)_{n \ge 0}$, the series of $(y_n)_{n \ge 0}$ and the series of the Cauchy product $(z_n)_{n \ge 0}$ all converge, then
   $$
   \sum_{n=0}^{\infty} z_n = \Bigl( \sum_{n=0}^{\infty} x_n \Bigr) \Bigl( \sum_{n=0}^{\infty} y_n \Bigr) .
   $$
2. (Series multiplied by $t^n$) Suppose the series of $(x_n)_{n \ge 0}$ and the series of $(y_n)_{n \ge 0}$ converge. Then for every real number $t$ with $|t| < 1$, the series of the sequences indexed from zero whose values at $n$ are $x_n t^n$ and $y_n t^n$ converge absolutely, the series of the sequence indexed from zero whose value at $n$ is $z_n t^n$ converges, and
   $$
   \sum_{n=0}^{\infty} z_n t^n = \Bigl( \sum_{n=0}^{\infty} x_n t^n \Bigr) \Bigl( \sum_{n=0}^{\infty} y_n t^n \Bigr) .
   $$
3. (Limit at $1$) Suppose, as in (2), that the series of $(x_n)_{n \ge 0}$ and the series of $(y_n)_{n \ge 0}$ converge. Then by (2) there is a function $w : [0, 1) \to \mathbb{R}$ defined by
   $$
   w(t) = \sum_{n=0}^{\infty} z_n t^n ,
   $$
   $1$ is a cluster point of $[0, 1)$, and $w$ converges to $\bigl( \sum_{n=0}^{\infty} x_n \bigr) \bigl( \sum_{n=0}^{\infty} y_n \bigr)$ at $1$. Here convergence of the series of the Cauchy product is not assumed.
:::

## 직관

[[mertens-theorem|메르텐스 정리]]는 두 급수가 수렴하고 그 가운데 하나가 절대수렴하면 코시 곱의 급수가 수렴하고 합이 두 합의 곱이라고 말합니다. 두 급수가 모두 조건수렴하면 코시 곱의 급수는 발산할 수 있습니다([[cauchy-product-examples|코시 곱의 예]]의 (2)). 이 정리는 그 사이를 채웁니다. 두 급수가 수렴할 때 코시 곱의 급수도 **수렴하기만 하면**, 그 합은 두 합의 곱 말고 다른 수일 수 없습니다. 수렴하는지는 이 정리가 말해 주지 않습니다.

증명의 생각은 "조금 줄였다가 되돌리기"입니다. $0 \le t < 1$인 $t$의 거듭제곱 $t^n$을 각 항에 곱하면 항이 등비수열처럼 빨리 작아져 두 급수가 절대수렴하고, 메르텐스 정리를 쓸 수 있습니다. 그것이 (2)의 등식입니다. 그다음 $t$를 $1$로 보내는데, 이때 $t^n$을 곱한 급수의 합이 원래 급수의 합으로 가는지를 [[abel-limit-theorem|아벨의 극한 정리]]가 보증합니다. 비유하자면 흐릿한 사진 두 장을 보정한 뒤 곱한 것이 보정을 걷어 낸 뒤에도 맞는지를 보는 일이고, "보정"이 $t^n$을 곱하는 것, "걷어 낸다"가 $t \to 1$입니다.

(3)은 코시 곱의 급수가 발산해도 성립합니다. 그때도 $t^n$을 곱한 코시 곱의 합은 $1$ 근처에서 두 합의 곱에 가까워집니다. (1)은 코시 곱의 급수가 수렴할 때, 아벨의 극한 정리가 그 극한을 코시 곱의 급수의 합과 같게 해 주는 경우입니다.

## 증명

:::idea
$|t| < 1$이면 $t^n$을 곱한 두 급수가 절대수렴하므로 메르텐스 정리와 코시 곱의 거듭제곱 규칙으로 (2)를 얻는다. 아벨의 극한 정리로 $t^n$을 곱한 두 급수의 합이 $t \to 1$에서 원래 합으로 가므로 곱의 극한으로 (3)을 얻는다. 코시 곱의 급수가 수렴하면 같은 정리로 $w$의 극한이 그 합이기도 하므로 극한의 유일성으로 (1)을 얻는다.
:::

:::hint
$(x_n)_{n \ge 0}$의 급수가 수렴한다는 것은 중심이 $0$이고 계수가 $(x_n)_{n \ge 0}$인 멱급수가 $1$에서 수렴한다는 것입니다.
:::

:::proof
**2의 증명.** $t$를 $|t| < 1$인 실수라 하자. 중심이 $0$이고 계수가 $(x_n)_{n \ge 0}$인 멱급수를 생각한다. [[power-of-a-real-number|실수의 거듭제곱]]의 (2)의 (iv)에 의해 $1$에서의 항은 $x_n (1 - 0)^n = x_n$이므로([[real-number-arithmetic]]의 (K4), (K9)) 이 멱급수는 $1$에서 수렴한다. $1 \ne 0$이고 $|t - 0| = |t| < 1 = |1 - 0|$이므로([[absolute-value]]의 (1)) [[power-series-comparison-lemma|멱급수의 비교 보조정리]]의 (2)에 의해 멱급수는 $t$에서 절대수렴한다. $t$에서의 항은 $x_n (t - 0)^n = x_n t^n$이므로((K4), (K9)), [[power-series]]의 정의에 의해 이것은 $n$에서의 값이 $|x_n t^n|$인 0부터 번호가 붙은 수열의 급수가 수렴한다는 것, 곧 $(x_n t^n)_{n \ge 0}$의 급수가 [[mertens-theorem]]의 뜻으로 절대수렴한다는 것이고, [[power-series]]의 (4)에 의해 $(x_n t^n)_{n \ge 0}$의 급수는 수렴한다. $(y_n)_{n \ge 0}$에 대해서도 같다.

[[mertens-theorem|메르텐스 정리]]의 (1)을 $(x_n t^n)_{n \ge 0}$과 $(y_n t^n)_{n \ge 0}$에 쓰면, 두 수열의 코시 곱의 급수가 수렴하고 그 합은 두 급수의 합의 곱이다. [[cauchy-product|코시 곱]]의 (4)에 의해 그 코시 곱은 $n$에서의 값이 $z_n t^n$인 수열이므로 (2)를 얻는다.

**3의 증명.** $0 \le t < 1$이면 [[absolute-value]]의 (1)에 의해 $|t| = t < 1$이므로, (2)에 의해 $(z_n t^n)_{n \ge 0}$의 급수가 수렴하고 $w$는 [[real-valued-function]]의 (1)의 뜻으로 식으로 정한 함수이다. $0 < 1$이므로([[order-properties-of-reals]]의 (5)의 (ii)) [[cluster-point|집적점]]의 (5)에 의해 $1$은 $[0, 1)$의 집적점이다.

$S = \sum_{n=0}^{\infty} x_n$, $T = \sum_{n=0}^{\infty} y_n$이라 하자. [[abel-limit-theorem|아벨의 극한 정리]]의 (2)를 $(x_n)_{n \ge 0}$에 쓰면 $u(t) = \sum_{n=0}^{\infty} x_n t^n$으로 정한 연속함수 $u : [0, 1] \to \mathbb{R}$가 있고 $u|_{[0, 1)}$은 $1$에서 $S$로 수렴한다. $(y_n)_{n \ge 0}$에 쓰면 같은 꼴의 $v : [0, 1] \to \mathbb{R}$가 있고 $v|_{[0, 1)}$은 $1$에서 $T$로 수렴한다. $0 \le t < 1$이면 (2)에 의해 $w(t) = u(t)\, v(t)$이므로, [[real-valued-function]]의 곱의 정의와 함수의 같음에 의해 $w$는 $[0, 1)$ 위의 실함수 $u|_{[0, 1)}$과 $v|_{[0, 1)}$의 곱이다. [[limit-laws-for-functions|함수의 극한의 사칙연산]]의 (5)에 의해 $w$는 $1$에서 $ST$로 수렴한다.

**1의 증명.** 코시 곱의 급수도 수렴한다고 하자. [[abel-limit-theorem]]의 (2)를 $(z_n)_{n \ge 0}$에 쓰면 $\bar w(t) = \sum_{n=0}^{\infty} z_n t^n$으로 정한 함수 $\bar w : [0, 1] \to \mathbb{R}$가 있고 $\bar w|_{[0, 1)}$은 $1$에서 $\sum_{n=0}^{\infty} z_n$으로 수렴한다. $[0, 1)$의 모든 점 $t$에서 $\bar w(t) = w(t)$이므로 $\bar w|_{[0, 1)} = w$이다. (3)에 의해 $w$는 $1$에서 $ST$로도 수렴하므로, [[limit-of-a-function|함수의 극한]]의 (3)에 의해 $\sum_{n=0}^{\infty} z_n = ST$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$(-1)^n/\sqrt{n+1}$의 코시 곱에 (3)을 쓰기]
$0$ 이상인 정수 $n$에서 $x_n = y_n = (-1)^n \bigl(\sqrt{n + 1}\bigr)^{-1}$이라 하고 $(z_n)_{n \ge 0}$을 그 코시 곱이라 합시다. [[cauchy-product-examples|코시 곱의 예]]의 (2)에 의해 $(x_n)_{n \ge 0}$의 급수는 수렴하고(합을 $S$라 합시다) 코시 곱의 급수는 발산합니다. 그래서 이 코시 곱에서는 (1)의 가정도, 두 급수가 모두 절대수렴하지 않으므로 메르텐스 정리의 가정도 성립하지 않습니다.

그래도 (2)와 (3)은 씁니다. $0 \le t < 1$이면 $(z_n t^n)_{n \ge 0}$의 급수는 수렴하고 그 합은 $\bigl(\sum_{n=0}^{\infty} x_n t^n\bigr)^2$이며, 이 합을 $w(t)$라 하면 $w$는 $1$에서 $S^2$으로 수렴합니다. 코시 곱의 급수 자신은 합을 갖지 않지만, $t^n$을 곱한 합은 $1$ 근처에서 $S^2$에 가까워집니다.
:::

:::counterexample[모든 항이 $1$인 수열과의 코시 곱]
[[cauchy-product-examples]]의 (3)의 두 수열, 곧 $x_0 = 1$, $x_1 = -1$, $n \ge 2$에서 $x_n = 0$인 $(x_n)_{n \ge 0}$과 모든 항이 $1$인 $(y_n)_{n \ge 0}$을 봅시다. $(x_n)_{n \ge 0}$의 부분합 $X_m$은 $X_0 = 1$이고 $m \ge 1$에서 $1 + (-1) = 0$이므로, [[tail-of-a-sequence|수열의 꼬리]]의 (1)과 [[basic-limits|기본적인 극한]]의 (1)에 의해 $(x_n)_{n \ge 0}$의 급수는 수렴하고 합은 $0$이며, 코시 곱의 급수는 수렴하고 합은 $1$입니다. 그러나 $(y_n)_{n \ge 0}$의 급수는 발산합니다.

(1)의 결론을 쓸 수 없을 뿐 아니라, $(y_n)_{n \ge 0}$의 급수에 어떤 실수 $T$를 "합"으로 붙이더라도 $0 \cdot T = 0 \ne 1$이므로([[real-number-arithmetic]]의 (K9), (K4)) 등식이 맞을 수 없습니다. 그래서 (1)에서 $(y_n)_{n \ge 0}$의 급수가 수렴한다는 가정은 뺄 수 없습니다.
:::

## 확인 질문

:::check[$(x_n)_{n \ge 0}$과 $(y_n)_{n \ge 0}$이 같은 수열이고 (1)의 세 급수가 모두 수렴하면 코시 곱의 급수의 합은 음수일 수 있는가?]
없습니다. (1)에 의해 합은 $S = \sum_{n=0}^{\infty} x_n$에 대해 $S \cdot S$이고, [[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (iii)에 의해 $0 \le S S$입니다.
:::

:::check[$x_0 = x_1 = 1$이고 $n \ge 2$에서 $x_n = 0$인 수열과 그 자신의 코시 곱에서 $z_0 + z_1$은 $X_1 Y_1$과 같은가?]
같지 않습니다. [[cauchy-product]]의 정의에 의해 $z_0 = 1$, $z_1 = 1 + 1 = 2$, $z_2 = 0 + 1 + 0 = 1$이고 $n \ge 3$에서 $z_n = 0$입니다(모든 곱 $x_i x_{n-i}$에서 $i$나 $n - i$가 $2$ 이상). 그래서 $z_0 + z_1 = 3$이지만 $X_1 Y_1 = 2 \cdot 2 = 4$입니다. 정리가 말하는 것은 합끼리의 등식입니다. 실제로 코시 곱의 부분합은 $m \ge 2$에서 모두 $1 + 2 + 1 = 4$이고 $(x_n)_{n \ge 0}$의 부분합은 $m \ge 1$에서 모두 $2$이므로, [[tail-of-a-sequence]]의 (1)과 [[basic-limits]]의 (1)에 의해 $\sum_{n=0}^{\infty} z_n = 4 = 2 \cdot 2$입니다. 부분합끼리의 등식은 말하지 않습니다.
:::
