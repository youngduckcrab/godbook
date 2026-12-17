---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-17
---

:::exercise[ln(4/3) 와 ln(9/8) 로 좁히는 ln 2]
1. [[series-of-log-ratio|로그 몫의 급수]]의 (3)을 $k = 1/7$과 $k = 1/17$에 써서 $\ln(4/3)$과 $\ln(9/8)$을 각각 두 유리수 사이에 넣어라.
2. $\ln 2 = 2\ln(4/3) + \ln(9/8)$임을 보이고, 1에서 $0.69312 < \ln 2 < 0.69319$를 얻어라.
:::

:::solution
**1.** $k = 1/7$이면 $(1 + k)/(1 - k) = (8/7)/(6/7) = 4/3$, $1/(2k) = 7/2$, $k^2 = 1/49$이다. (3)의 두 끝은
$$
\frac{1/49}{146/49} = \frac{1}{146}, \qquad \frac{1/49}{144/49} = \frac{1}{144}
$$
이므로 $\frac{1}{146} < \frac{7}{2}\ln\frac{4}{3} - 1 < \frac{1}{144}$이다. 각 변에 $1$을 더하고 양수 $2/7$을 곱하면
$$
\begin{aligned}
\frac{21}{73} = \frac{2}{7}\cdot\frac{147}{146} &< \ln\frac{4}{3} \\
&< \frac{2}{7}\cdot\frac{145}{144} = \frac{145}{504}
\end{aligned}
$$
이다. $k = 1/17$이면 $(1 + k)/(1 - k) = (18/17)/(16/17) = 9/8$, $1/(2k) = 17/2$, $k^2 = 1/289$이고 두 끝은 $1/866$과 $1/864$이므로, 같은 계산으로
$$
\begin{aligned}
\frac{51}{433} = \frac{2}{17}\cdot\frac{867}{866} &< \ln\frac{9}{8} \\
&< \frac{2}{17}\cdot\frac{865}{864} = \frac{865}{7344}
\end{aligned}
$$
이다.

**2.** $(4/3)^2 \cdot (9/8) = (16/9)(9/8) = 2$이므로 [[laws-of-logarithm|로그의 성질]]의 (1)과 (3)에 의해 $\ln 2 = 2\ln(4/3) + \ln(9/8)$이다. 1의 부등식을 더하면
$$
\begin{aligned}
\ln 2 &> \frac{42}{73} + \frac{51}{433} = \frac{21909}{31609}, \\
\ln 2 &< \frac{145}{252} + \frac{865}{7344} = \frac{35635}{51408}
\end{aligned}
$$
이다. $0.69312 \cdot 31609 = 21908.83\ldots < 21909$이고 $0.69319 \cdot 51408 = 35635.51\ldots > 35635$이므로 $0.69312 < \ln 2 < 0.69319$이다. 두 끝의 차는 $88843/1624955472$로 $0.0001$보다 작다.
:::

:::exercise[지수에 1/2 을 더한 복리]
$n$이 자연수일 때 다음을 보여라.
$$
\begin{aligned}
&\Bigl(1 + \frac{1}{n}\Bigr)^n < e < \Bigl(1 + \frac{1}{n}\Bigr)^{n + 1/2} \\
&\qquad < e\,\exp\Bigl(\frac{1}{12n(n + 1)}\Bigr)
\end{aligned}
$$
또 가운데 위 끝 $(1 + 1/n)^{n+1/2}$이 [[limit-of-compound-interest|복리의 극한]]의 (4)의 위 끝 $(1 + 1/n)^{n+1}$보다 작음을 보여라.
:::

:::solution
첫째 부등식은 [[limit-of-compound-interest|복리의 극한]]의 (4)이다.

$1 + 1/n$은 양수이므로 [[real-power|양수의 실수 거듭제곱]]의 정의에 의해 $(1 + 1/n)^{n+1/2} = \exp\bigl((n + \tfrac{1}{2})\ln(1 + 1/n)\bigr)$이다. [[stirling-sequence|스털링 수열]]의 (2)와 (3)에 의해
$$
\begin{aligned}
0 &< \Bigl(n + \frac{1}{2}\Bigr)\ln\Bigl(1 + \frac{1}{n}\Bigr) - 1 \\
&< \frac{1}{12n} - \frac{1}{12(n + 1)} = \frac{1}{12n(n + 1)}
\end{aligned}
$$
이다(왼쪽의 $0 <$은 (3)의 "왼쪽 끝은 양수"와 (3)의 첫 부등식에서 나온다). 각 변에 $1$을 더하고 [[exponential-function|지수함수]]의 (2)(순증가)를 쓰면
$$
\begin{aligned}
\exp(1) &< \Bigl(1 + \frac{1}{n}\Bigr)^{n + 1/2} \\
&< \exp\Bigl(1 + \frac{1}{12n(n + 1)}\Bigr)
\end{aligned}
$$
이다. 양수의 실수 거듭제곱의 정의에서 $e = \exp(1)$이고, [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해 오른쪽 끝은 $e\,\exp\bigl(1/(12n(n + 1))\bigr)$이다.

마지막 주장: $1 < 1 + 1/n$이므로 양수의 실수 거듭제곱의 (6)의 (i)에 의해 $y$에서의 값이 $(1 + 1/n)^y$인 함수 $\mathbb{R} \to \mathbb{R}$는 순증가이고, $n + 1/2 < n + 1$이므로 $(1 + 1/n)^{n+1/2} < (1 + 1/n)^{n+1}$이다. 오른쪽은 같은 항목의 (1)에 의해 정수 지수의 거듭제곱과 같은 수이다.
:::

:::exercise[계승의 n제곱근의 크기]
$n$번째 항이 $(n!)^{1/n}/n$인 수열이 $1/e$로 수렴함을 보여라. 여기서 $(n!)^{1/n}$은 양수 $n!$의 실수 거듭제곱이다.
:::

:::solution
[[logarithm-of-factorial-asymptotics|계승의 로그의 스털링 어림]]의 (1)의 양변을 $n$으로 나누고 $\ln n$을 빼면
$$
\begin{aligned}
\frac{1}{n}\ln n! - \ln n &= -1 + \frac{\ln n}{2n} \\
&\qquad + \frac{\ln\sqrt{2\pi} + \theta_n}{n}
\end{aligned}
$$
이다.

*$(\ln n)/n$은 $0$으로 수렴한다.* [[natural-logarithm|자연로그]]의 (6)을 $x = \sqrt{n}$에 쓰면 $\ln\sqrt{n} \le \sqrt{n} - 1 < \sqrt{n}$이고, [[laws-of-logarithm|로그의 성질]]의 (4)에 의해 $\ln\sqrt{n} = \frac{1}{2}\ln n$이다. 또 $1 \le n$이므로 자연로그의 (1)과 (3)에 의해 $0 \le \ln n$이다. 따라서
$$
0 \le \frac{\ln n}{n} < \frac{2\sqrt{n}}{n} = 2\sqrt{\frac{1}{n}}
$$
이다(마지막 등식은 [[square-root-exists|제곱근의 존재]]의 (2)에서 $\sqrt{n}\sqrt{1/n} = 1$이기 때문이다). [[basic-limits|기본 극한]]의 (2), [[limit-of-absolute-value-and-square-root|절댓값과 제곱근의 극한]]의 (2), [[limit-of-sum-and-product|극한의 사칙연산]]의 (5)에 의해 오른쪽은 $0$으로 수렴하므로, [[squeeze-lemma|조임 정리]]의 (1)에 의해 $(\ln n)/n$은 $0$으로 수렴한다.

계승의 로그의 스털링 어림의 (3)에 의해 $\theta_n$은 $0$으로 수렴하고 $1/n$도 그렇다. 극한의 사칙연산의 (1), (3), (5)에 의해 위 식의 오른쪽은 $-1 + 0 + 0 = -1$로 수렴한다.

*지수로 옮기기.* [[real-power|양수의 실수 거듭제곱]]의 정의에 의해 $(n!)^{1/n} = \exp\bigl(\frac{1}{n}\ln n!\bigr)$이고, [[exponential-function|지수함수]]의 (1)에 의해 $n = \exp(\ln n)$이므로 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (2)에 의해
$$
\frac{(n!)^{1/n}}{n} = \exp\Bigl(\frac{1}{n}\ln n! - \ln n\Bigr)
$$
이다. 지수함수의 (2)에 의해 $\exp$는 $-1$에서 연속이므로 [[sequences-and-continuity|수열로 본 극한과 연속]]의 (2)에 의해 이 수열은 $\exp(-1)$로 수렴하고, 덧셈 법칙의 (2)에 의해 $\exp(-1) = \exp(1)^{-1} = 1/e$이다.
:::

:::exercise[C(3n, n) 의 스털링 어림]
자연수 $n$에 대하여
$$
\begin{aligned}
&\exp\Bigl(-\frac{1}{8n}\Bigr) \\
&\qquad < \frac{2\sqrt{\pi n}}{\sqrt{3}}\Bigl(\frac{4}{27}\Bigr)^n C(3n, n) < 1
\end{aligned}
$$
임을 보이고, $n$번째 항이 $\sqrt{n}\,(4/27)^n\,C(3n, n)$인 수열이 $\sqrt{3}/(2\sqrt{\pi})$로 수렴함을 보여라.
:::

:::solution
$n \ge 1$이면 $3n \ge 2$이고 $1 \le n \le 3n - 1$이므로 [[binomial-coefficient|이항계수]]의 (6)에 의해 $n!\,(2n)!\,C(3n, n) = (3n)!$이다.

[[stirling-formula|스털링 공식]]의 (1)을 $n$, $2n$, $3n$에 쓰고, [[stirling-sequence|스털링 수열]]의 (1)의 $(m/e)^m = m^m\exp(-m)$을 쓰면
$$
\begin{aligned}
(3n)! &= \sqrt{6\pi n}\,(3n)^{3n} \\
&\qquad \cdot \exp(-3n + \theta_{3n}), \\
n!\,(2n)! &= \sqrt{2\pi n}\,\sqrt{4\pi n}\;n^n (2n)^{2n} \\
&\qquad \cdot \exp(-3n + \theta_n + \theta_{2n})
\end{aligned}
$$
이다([[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)). [[power-of-a-real-number|실수의 거듭제곱]]의 (2)에 의해 $(3n)^{3n} = 27^n n^{3n}$, $n^n(2n)^{2n} = 4^n n^{3n}$이고, [[square-root-exists|제곱근의 존재]]의 (2)에 의해
$$
\frac{\sqrt{6\pi n}}{\sqrt{2\pi n}\,\sqrt{4\pi n}} = \frac{\sqrt{3}}{2\sqrt{\pi n}}
$$
이다. 나누고 덧셈 법칙의 (2)를 쓰면 $D_n = \theta_{3n} - \theta_n - \theta_{2n}$에 대하여
$$
\frac{2\sqrt{\pi n}}{\sqrt{3}}\Bigl(\frac{4}{27}\Bigr)^n C(3n, n) = \exp(D_n)
$$
이다.

*어림.* 스털링 공식의 (1)에 의해 $\theta_{3n} < 1/(36n)$, $\theta_n > 1/(12n + 1)$, $\theta_{2n} > 0$이다. $n \ge 1$이면 $12n + 1 < 36n$이므로 $1/(12n + 1) > 1/(36n)$이고, 따라서 $D_n < 1/(36n) - 1/(12n + 1) < 0$이다. 또 $\theta_{3n} > 0$, $\theta_n < 1/(12n)$, $\theta_{2n} < 1/(24n)$이므로
$$
D_n > -\frac{1}{12n} - \frac{1}{24n} = -\frac{1}{8n}
$$
이다. [[exponential-function|지수함수]]의 (1), (2)에 의해 $\exp(-1/(8n)) < \exp(D_n) < \exp(0) = 1$이다.

*극한.* $-1/(8n)$은 $0$으로 수렴하고([[basic-limits|기본 극한]]의 (2), [[limit-of-sum-and-product|극한의 사칙연산]]의 (5)) $\exp$는 $0$에서 연속이므로, [[sequences-and-continuity|수열로 본 극한과 연속]]의 (2)에 의해 $\exp(-1/(8n))$은 $1$로 수렴한다. [[squeeze-lemma|조임 정리]]의 (1)에 의해 $\exp(D_n)$은 $1$로 수렴하고, 극한의 사칙연산의 (5)에 의해
$$
\sqrt{n}\Bigl(\frac{4}{27}\Bigr)^n C(3n, n) = \frac{\sqrt{3}}{2\sqrt{\pi}}\exp(D_n)
$$
은 $\sqrt{3}/(2\sqrt{\pi})$로 수렴한다. 예컨대 $n = 1$이면 가운데 수는 $\frac{2\sqrt{\pi}}{\sqrt{3}}\cdot\frac{4}{27}\cdot 3 = \frac{8\sqrt{\pi}}{9\sqrt{3}} \approx 0.9096$이고 $\exp(-1/8) \approx 0.8825$이다.
:::

:::exercise[√(2π(n + 1)) 로 바꾼 근사식]
1. 모든 자연수 $n$에서 $n! < \sqrt{2\pi(n + 1)}\,(n/e)^n$임을 보여라.
2. 그런데도 두 수의 비 $\sqrt{2\pi(n + 1)}\,(n/e)^n / n!$은 $1$로 수렴함을 보여라. 이것은 [[stirling-formula|스털링 공식]]의 (4)와 같은 꼴의 극한만으로는 근사식의 제곱근 안의 $n$을 하나로 정할 수 없다는 것을 보여 준다.
:::

:::solution
**1.** [[stirling-formula|스털링 공식]]의 (2)에 의해 $n! < \sqrt{2\pi n}\,(n/e)^n\exp\bigl(1/(12n)\bigr)$이다. 그러므로
$$
\exp\Bigl(\frac{1}{12n}\Bigr) \le \sqrt{\frac{n + 1}{n}}
$$
임을 보이면 된다. 양변이 양수이므로 [[square-root-exists|제곱근의 존재]]의 (2)와 [[order-properties-of-reals|실수의 순서의 성질]]의 (7)에 의해 이것은 제곱한 부등식 $\exp\bigl(1/(6n)\bigr) \le (n + 1)/n$과 같다([[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해 $\exp(1/(12n))^2 = \exp(1/(6n))$이다). $x = 1/(6n) < 1$이므로 덧셈 법칙의 (4)에 의해
$$
\exp\Bigl(\frac{1}{6n}\Bigr) \le \Bigl(1 - \frac{1}{6n}\Bigr)^{-1} = \frac{6n}{6n - 1}
$$
이다. 그리고 $(n + 1)(6n - 1) - 6n \cdot n = 5n - 1 > 0$이므로 $\frac{6n}{6n - 1} < \frac{n + 1}{n}$이다. 따라서
$$
\begin{aligned}
n! &< \sqrt{2\pi n}\,\sqrt{\frac{n + 1}{n}}\,\Bigl(\frac{n}{e}\Bigr)^n \\
&= \sqrt{2\pi(n + 1)}\,\Bigl(\frac{n}{e}\Bigr)^n
\end{aligned}
$$
이다. 예컨대 $n = 1$이면 오른쪽은 $\sqrt{4\pi}/e \approx 1.304$로 $1! = 1$보다 크다.

**2.** 제곱근의 존재의 (2)에 의해
$$
\begin{aligned}
&\frac{\sqrt{2\pi(n + 1)}\,(n/e)^n}{n!} \\
&\qquad = \sqrt{1 + \frac{1}{n}} \cdot \frac{\sqrt{2\pi n}\,(n/e)^n}{n!}
\end{aligned}
$$
이다. [[basic-limits|기본 극한]]의 (2), [[limit-of-sum-and-product|극한의 사칙연산]]의 (5), [[limit-of-absolute-value-and-square-root|절댓값과 제곱근의 극한]]의 (2)에 의해 첫째 인수는 $\sqrt{1} = 1$로 수렴하고, 스털링 공식의 (4)에 의해 둘째 인수도 $1$로 수렴하므로, 극한의 사칙연산의 (3)에 의해 비는 $1$로 수렴한다.

1에 의해 이 근사식은 모든 $n$에서 $n!$보다 크고, 스털링 공식의 (2)에 의해 $\sqrt{2\pi n}\,(n/e)^n$은 모든 $n$에서 $n!$보다 작다. 그런데 두 식 모두 $n!$과의 비가 $1$로 수렴한다. 비의 극한은 근사식이 어느 쪽에서 얼마나 가까운지를 말하지 않으며, 그것을 말하는 것은 스털링 공식의 (2)와 (3) 같은 어림이다.
:::
