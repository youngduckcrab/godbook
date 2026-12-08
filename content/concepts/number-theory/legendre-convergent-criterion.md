---
title: 르장드르의 수렴분수 판정
title_en: Legendre's Criterion for Convergents
aliases: [르장드르 판정, 르장드르 판정법, 르장드르 정리, Legendre's theorem on continued fractions, Legendre criterion]
kind: theorem
field: number-theory
msc: ["11A55", "11J70"]
level: undergrad
summary: 무리수 x, 정수 p, 자연수 q 가 |x − p/q| < 1/(2q²) 을 만족하면 p/q 는 x 의 어떤 수렴분수 cₙ 과 같고, gcd(p, q) = 1 이면 p = pₙ, q = qₙ 이다. 이만큼 가까운 분수는 둘째 종류의 최선 유리 근사라는 것을 보이고 최선 근사가 수렴분수라는 정리를 쓴다. 역은 성립하지 않고, 상수 1/2 을 1 로 바꿀 수 없다.
requires: [prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, power-of-a-real-number, square-root-exists, rational-and-irrational-numbers, rational-numbers-field, divisibility, greatest-common-divisor, coprime-divides-product, integer-cancellation, floor-function, finite-continued-fraction, continued-fraction-convergents, convergent-determinant-identity, infinite-continued-fraction, continued-fraction-tail, continued-fraction-algorithm, expansion-converges-to-number, rational-iff-terminating-expansion, uniqueness-of-continued-fraction-expansion, continued-fraction-examples, convergent-error-bounds, best-approximation-of-the-second-kind, convergents-are-best-approximations]
proof: full
sources:
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 渐近分数的判定 소절, continued-fraction.md:919–971; Pell 方程, Pell 方程 소절의 정리와 증명, pell-equation.md:246–258"
    checked: original
    note: "923–930행의 정리(Legendre)는 실수 x 와 분수 p/q 가 |x − p/q| < 1/(2q²) 을 만족하면 p/q 가 x 의 수렴분수라고 진술하며, 이 항목의 진술과 같은 결론이다. 출처의 증명(932–971행)은 p/q 의 두 유한 연분수 표현 가운데 끝 번호의 홀짝이 맞는 것을 골라 x = (ωp_n + p_{n−1})/(ωq_n + q_{n−1}) 인 ω 를 정하고 ω > 1 을 보인 뒤 ω 의 전개를 이어 붙인다. 이 항목은 이 길 대신 p/q 가 둘째 종류의 최선 근사임을 보이고 최선 근사가 수렴분수라는 정리로 끝낸다. 921행은 이 판정이 '절대적인 근사의 정도' 로 수렴분수를 판단한다고 적는다. pell-equation.md 의 246–258행은 x² − Dy² = N, |N| < √D 인 양의 정수해에서, N > 0 이면 |x/y − √D| < 1/(2y²) 을 얻어 이 판정으로 x/y 가 √D 의 수렴분수라고 결론하고 N < 0 이면 y/x 와 1/√D 에 같은 논법을 쓴 뒤 역수로 옮기며, 예 '$x^2 - 2y^2 = \\pm 1$의 해와 $\\sqrt{2}$의 수렴분수' 는 같은 발상을 D = 2, N = ±1 에 쓴 것이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 절댓값은 [[absolute-value|절댓값]]의 것, 무리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것, $\gcd$는 [[greatest-common-divisor|최대공약수]]의 것이다. 무리수 $x$의 $p_k$, $q_k$와 $x$의 $k$번째 수렴분수 $c_k$는 [[convergent-error-bounds|수렴분수의 오차 어림]]의 것이다.

$x$를 무리수, $p$를 정수, $q$를 자연수라 하고
$$
\Bigl|x - \frac{p}{q}\Bigr| < \frac{1}{2q^2}
$$
이라 하자. 그러면 $\dfrac{p}{q} = c_n$인 $0$ 이상인 정수 $n$이 있다. 또 $\gcd(p, q) = 1$이면 $p = p_n$이고 $q = q_n$이다.
:::

:::english
Let $x$ be an irrational number, $p$ an integer and $q$ a positive integer with
$$
\Bigl|x - \frac{p}{q}\Bigr| < \frac{1}{2q^2}.
$$
Then $p/q = c_n$ for some integer $n \ge 0$, where $c_n$ is the $n$th convergent of $x$. If moreover $\gcd(p, q) = 1$, then $p = p_n$ and $q = q_n$.
:::

## 직관

분모가 $q$인 분수는 수직선에 $\dfrac{1}{q}$ 간격으로 놓여 있으니, 무리수 $x$와 자연수 $q$에는 $\Bigl|x - \dfrac{p}{q}\Bigr| < \dfrac{1}{2q}$인 정수 $p$가 꼭 하나 있습니다. [[floor-function|바닥 함수]]의 (1)에 의해 $qx$는 $\lfloor qx \rfloor$와 $\lfloor qx \rfloor + 1$ 사이에 있고, $qx$는 무리수여서 그 한가운데의 유리수가 아니므로 둘 가운데 가까운 쪽 $p$가 $|qx - p| < \dfrac{1}{2}$을 만족합니다. 그런 정수가 $p \ne p'$ 둘이면 $|p - p'| \le |qx - p| + |qx - p'| < 1$이어서 $0$이 아닌 정수의 절댓값이 $1$보다 작아집니다. 르장드르 판정은 그보다 훨씬 가까운 $\dfrac{1}{2q^2}$을 요구합니다. 이렇게 가까운 분수 $\dfrac{p}{q}$를 이기는 경쟁자 $\dfrac{p'}{q'}$($q' \le q$)가 있다고 해 봅시다. 그러면 $\dfrac{p'}{q'}$도 $x$에 꽤 가까워야 하고, 두 분수는 $x$를 사이에 두고 $\dfrac{1}{qq'}$보다 가까워집니다. 그런데 서로 다른 두 분수의 차 $\dfrac{p'q - pq'}{qq'}$은 분자가 $0$이 아닌 정수이므로 $\dfrac{1}{qq'}$ 이상 떨어져 있어야 합니다. 이 모순 때문에 $\dfrac{p}{q}$는 둘째 종류의 최선 유리 근사이고, 앞 항목에 의해 최선 근사는 수렴분수입니다.

판정에 쓰이는 정보는 "$x$와 얼마나 가까운가" 하나뿐입니다. $x$의 연분수를 계산하지 않고도, 어떤 분수가 충분히 가깝다는 것만으로 그것이 수렴분수임을 알 수 있습니다. $x_0^2 - dy_0^2 = \pm 1$인 자연수 $x_0$, $y_0$의 분수 $\dfrac{x_0}{y_0}$이 $\sqrt{d}$의 수렴분수라는 것이 이 판정의 대표적인 쓰임입니다(아래 예는 $d = 2$).

## 증명

:::idea
$\dfrac{p}{q}$를 기약분수 꼴 $\dfrac{a}{b}$로 줄여도 부등식은 유지된다. $\dfrac{a}{b}$를 이기는 $\dfrac{p'}{q'}$($q' \le b$)가 있으면 삼각부등식으로 $\Bigl|\dfrac{p'}{q'} - \dfrac{a}{b}\Bigr| < \dfrac{1}{bq'}$인데, 서로 다른 두 분수의 차는 $\dfrac{1}{bq'}$ 이상이다. 따라서 $\dfrac{a}{b}$는 최선 근사이고, [[convergents-are-best-approximations|수렴분수와 최선 근사]]의 (4)로 끝난다.
:::

:::hint
$|q'x - p'| \le |bx - a|$이면 $\Bigl|x - \dfrac{p'}{q'}\Bigr| \le \dfrac{b}{q'}\Bigl|x - \dfrac{a}{b}\Bigr| < \dfrac{1}{2bq'}$입니다. $q' \le b$이므로 $\dfrac{1}{2b^2} \le \dfrac{1}{2bq'}$입니다.
:::

:::proof
정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 것이고, 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. 실수의 순서의 성질의 번호는 "순서 (4)의 (i)"처럼, 절댓값의 번호는 "절댓값 (1)"처럼 짚는다. 순서 (10)에 의해 정수 사이의 부등식은 실수의 부등식으로 써도 된다.

**기약분수 꼴로 줄이기.** $q \ne 0$이므로 $\dfrac{p}{q}$는 유리수이고, [[rational-numbers-field|유리수체]]의 (2)의 (ii)에 의해 $\dfrac{p}{q} = \dfrac{a}{b}$, $b \ge 1$, $\gcd(a, b) = 1$인 정수 $a$, $b$가 있다. 유리수체의 (2)의 (i)에 의해 $pb = qa$이므로 $b \mid qa$이다([[divisibility|나누어떨어짐]]). 최대공약수의 (ii)에 의해 $\gcd(b, a) = 1$이므로 [[coprime-divides-product|서로소인 수와 곱의 약수]]에 의해 $b \mid q$이고, $q = bt$인 정수 $t$를 잡으면 $q \ge 1$, $b \ge 1$에서 (Z2), (Z5), (Z1)에 의해 $t \ge 1$이며 (Z3)에 의해 $b \le q$이다. 순서 (11)의 (i)에 의해 $0 < b^2 \le q^2$이고, 순서 (6)의 (ii)에 의해(등호이면 그대로) $\dfrac{1}{2q^2} \le \dfrac{1}{2b^2}$이다. 따라서
$$
\Bigl|x - \frac{a}{b}\Bigr| = \Bigl|x - \frac{p}{q}\Bigr| < \frac{1}{2b^2}
$$
이다(순서 (1)의 (v)).

**$\dfrac{a}{b}$는 최선 근사이다.** $1 \le q' \le b$이고 $\dfrac{p'}{q'} \ne \dfrac{a}{b}$인 정수 $p'$, $q'$를 잡고, $|q'x - p'| \le |bx - a|$라 가정하자. $b$, $q'$이 양수이므로 절댓값 (4), (9), (1)에 의해 $\Bigl|x - \dfrac{p'}{q'}\Bigr| = |q'x - p'|\,q'^{-1}$이고 $|bx - a| = b\,\Bigl|x - \dfrac{a}{b}\Bigr|$이다. 따라서 순서 (4)의 (iii)과 (i)에 의해
$$
\begin{aligned}
\Bigl|x - \frac{p'}{q'}\Bigr| &\le \frac{b}{q'}\Bigl|x - \frac{a}{b}\Bigr| \\
&< \frac{b}{q'} \cdot \frac{1}{2b^2} = \frac{1}{2bq'}
\end{aligned}
$$
이다. 또 $q' \le b$이므로 위와 같은 방법으로 $\dfrac{1}{2b^2} \le \dfrac{1}{2bq'}$이다. [[triangle-inequality|삼각부등식]]의 (4)와 절댓값 (3)에 의해
$$
\begin{aligned}
\Bigl|\frac{p'}{q'} - \frac{a}{b}\Bigr| &\le \Bigl|x - \frac{p'}{q'}\Bigr| + \Bigl|x - \frac{a}{b}\Bigr| \\
&< \frac{1}{2bq'} + \frac{1}{2bq'} = \frac{1}{bq'}
\end{aligned}
$$
이다(순서 (2)의 (iv)). 한편 $\dfrac{p'}{q'} - \dfrac{a}{b} = \dfrac{p'b - aq'}{bq'}$이고, $p'b - aq'$은 정수이며, 유리수체의 (2)의 (i)에 의해 $p'b - aq' \ne 0$이다. $0$이 아닌 정수의 절댓값은 (Z1)에 의해 $1$ 이상이므로, 절댓값 (4), (9), (1)과 순서 (4)의 (iii)에 의해
$$
\Bigl|\frac{p'}{q'} - \frac{a}{b}\Bigr| = \frac{|p'b - aq'|}{bq'} \ge \frac{1}{bq'}
$$
이다. 두 부등식은 순서 (1)의 (i)에 의해 함께 성립하지 않으므로 가정이 틀렸다. 곧 $|bx - a| < |q'x - p'|$이다(순서 (1)의 (iii)). $\gcd(a, b) = 1$이고 $b$는 자연수이므로, [[best-approximation-of-the-second-kind|둘째 종류의 최선 유리 근사]]의 정의에 의해 $\dfrac{a}{b}$는 $x$의 최선 근사이다.

**결론.** [[convergents-are-best-approximations|수렴분수와 최선 근사]]의 (4)에 의해 $a = p_n$, $b = q_n$인 $0$ 이상인 정수 $n$이 있고, $\dfrac{p}{q} = \dfrac{a}{b} = \dfrac{p_n}{q_n} = c_n$이다. $\gcd(p, q) = 1$이면 $\dfrac{p}{q}$와 $\dfrac{p_n}{q_n}$은 같은 수의 기약분수 꼴이므로([[convergent-determinant-identity|행렬식 항등식]]의 (4)의 (i), (6)) 유리수체의 (2)의 (iii)에 의해 $p = p_n$, $q = q_n$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$x^2 - 2y^2 = \pm 1$의 해와 $\sqrt{2}$의 수렴분수]
자연수 $x_0$, $y_0$이 $x_0^2 - 2y_0^2 = 1$이나 $x_0^2 - 2y_0^2 = -1$을 만족한다고 합시다. $\sqrt{2}$는 무리수이고([[square-root-exists|제곱근의 존재]]의 (3))
$$
\begin{aligned}
\Bigl|\frac{x_0}{y_0} - \sqrt{2}\Bigr| &= \frac{|x_0^2 - 2y_0^2|}{y_0^2 \bigl(\frac{x_0}{y_0} + \sqrt{2}\bigr)} \\
&= \frac{1}{y_0^2 \bigl(\frac{x_0}{y_0} + \sqrt{2}\bigr)}
\end{aligned}
$$
입니다. $x_0^2 \ge 2y_0^2 - 1 \ge y_0^2$이므로 $x_0 \ge y_0$, 곧 $\dfrac{x_0}{y_0} \ge 1$이고 $\sqrt{2} > 1$이므로 괄호는 $2$보다 큽니다. 따라서 $\Bigl|\sqrt{2} - \dfrac{x_0}{y_0}\Bigr| < \dfrac{1}{2y_0^2}$이고, 판정에 의해 $\dfrac{x_0}{y_0}$은 $\sqrt{2}$의 수렴분수입니다. $x_0$과 $y_0$의 공약수는 $x_0^2 - 2y_0^2 = \pm 1$을 나누므로 $\gcd(x_0, y_0) = 1$이고, $x_0 = p_n$, $y_0 = q_n$입니다.

예를 들어 $99^2 - 2 \cdot 70^2 = 9801 - 9800 = 1$이므로 $\tfrac{99}{70}$은 $\sqrt{2}$의 수렴분수입니다. 실제로 [[continued-fraction-examples|연분수의 예]]의 (3)의 $c_3 = \tfrac{17}{12}$, $c_4 = \tfrac{41}{29}$은 기약분수이므로 [[convergent-determinant-identity|행렬식 항등식]]의 (4)의 (i)에 의해 $p_3 = 17$, $q_3 = 12$, $p_4 = 41$, $q_4 = 29$이고, 점화식으로 $p_5 = 2 \cdot 41 + 17 = 99$, $q_5 = 2 \cdot 29 + 12 = 70$입니다.
:::

:::counterexample[황금비의 $0$번째 수렴분수에서 역]
판정의 역, 곧 "수렴분수는 $\Bigl|x - \dfrac{p}{q}\Bigr| < \dfrac{1}{2q^2}$을 만족한다"는 거짓입니다. 황금비 $\alpha = \tfrac{1 + \sqrt{5}}{2}$의 $0$번째 수렴분수는 $c_0 = \tfrac{1}{1}$인데([[continued-fraction-examples|연분수의 예]]의 (2)와 [[uniqueness-of-continued-fraction-expansion|연분수 전개의 유일성]]의 (2)), $\sqrt{5} > 2$이므로 $\alpha - 1 = \tfrac{\sqrt{5} - 1}{2} > \tfrac{1}{2} = \tfrac{1}{2 \cdot 1^2}$입니다.
:::

:::counterexample[$\sqrt{2}$와 $\tfrac{4}{3}$에서 상수 $1$]
판정의 $\dfrac{1}{2q^2}$을 $\dfrac{1}{q^2}$로 바꾸면 결론이 거짓이 됩니다. $\tfrac{16}{9} < 2$이므로 $\sqrt{2} > \tfrac{4}{3}$이고
$$
\sqrt{2} - \frac{4}{3} = \frac{2 - \frac{16}{9}}{\sqrt{2} + \frac{4}{3}} = \frac{2}{9\bigl(\sqrt{2} + \frac{4}{3}\bigr)}
$$
입니다. $2 < \sqrt{2} + \tfrac{4}{3} < 4$이므로 이 값은 $\tfrac{1}{18}$과 $\tfrac{1}{9}$ 사이에 엄격하게 있고, 특히 $\Bigl|\sqrt{2} - \tfrac{4}{3}\Bigr| < \tfrac{1}{3^2}$입니다. 그러나 $\tfrac{4}{3}$은 $\sqrt{2}$의 수렴분수가 아닙니다. 기약분수 $\tfrac{4}{3}$이 $c_n$이면 그 분모 $3$이 $q_n$이어야 하는데, $\sqrt{2}$의 $q_k$는 $1, 2, 5, 12, \dots$로 [[convergent-determinant-identity|행렬식 항등식]]의 (5)의 (ii)에 의해 커지기만 하므로 $3$이 되지 않습니다.
:::

## 확인 질문

:::check[같은 분모 $q$의 서로 다른 두 분수가 둘 다 판정의 부등식을 만족할 수 있는가?]
없습니다. $\tfrac{p}{q}$와 $\tfrac{p'}{q}$($p \ne p'$)가 둘 다 만족하면 삼각부등식으로 $\Bigl|\tfrac{p}{q} - \tfrac{p'}{q}\Bigr| < \tfrac{1}{2q^2} + \tfrac{1}{2q^2} = \tfrac{1}{q^2}$인데, 왼쪽은 $\tfrac{|p - p'|}{q} \ge \tfrac{1}{q} \ge \tfrac{1}{q^2}$입니다. 판정이 분모마다 많아야 하나의 분수만 가리키는 것과 맞습니다.
:::

:::check[$\sqrt{7}$의 수렴분수 $2$, $3$, $\tfrac{5}{2}$, $\tfrac{8}{3}$ 가운데 판정의 부등식을 만족하는 것은?]
$3$과 $\tfrac{8}{3}$입니다. $\tfrac{25}{4} < 7$에서 $\sqrt{7} > \tfrac{5}{2}$이므로 $|\sqrt{7} - 2| > \tfrac{1}{2}$이고 $|\sqrt{7} - 3| < \tfrac{1}{2}$입니다. $\left(\tfrac{21}{8}\right)^2 = \tfrac{441}{64} < 7$에서 $\sqrt{7} - \tfrac{5}{2} > \tfrac{1}{8} = \tfrac{1}{2 \cdot 2^2}$입니다. $\left(\tfrac{47}{18}\right)^2 = \tfrac{2209}{324} < 7 < \tfrac{64}{9}$에서 $\tfrac{47}{18} < \sqrt{7} < \tfrac{8}{3}$이므로 $\Bigl|\sqrt{7} - \tfrac{8}{3}\Bigr| < \tfrac{1}{18} = \tfrac{1}{2 \cdot 3^2}$입니다. 수렴분수 가운데에도 판정의 부등식을 만족하지 않는 것이 있습니다.
:::
