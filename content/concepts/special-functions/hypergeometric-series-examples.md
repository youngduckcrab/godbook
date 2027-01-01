---
title: 초기하급수로 쓰는 함수들
title_en: Functions Expressed by Hypergeometric Series
aliases: [로그와 아크탄젠트와 아크사인의 초기하급수, 제1종 완전 타원적분, 완전 타원적분의 급수, "complete elliptic integral of the first kind", "elementary functions as hypergeometric series"]
kind: proposition
field: special-functions
msc: ["33C05", "33E05"]
level: undergrad
summary: "로그, 아크탄젠트, 아크사인이 초기하급수의 특별한 경우임을 보인다. 뒤의 둘은 각을 탄젠트와 사인의 급수로 되찾는 식으로 적는다. 제1종 완전 타원적분 K(k) 는 (π/2)F(1/2, 1/2; 1; k²) 이고, k 가 1 로 갈 때 한없이 커진다."
requires: [complex-number, complex-field, principal-logarithm, complex-derivative-rules, zero-derivative-on-a-region, cosine-and-sine, definition-of-pi, derivatives-of-cosine-and-sine, trigonometric-addition-formulas, derivative-rules, chain-rule, derivative-and-monotonicity, real-power, rising-factorial, complex-gamma-function, other-forms-of-the-beta-integral, hypergeometric-series, hypergeometric-series-on-the-unit-circle, gauss-summation-theorem, uniform-convergence-and-complex-valued-integrals, absolute-convergence-of-complex-series, taylor-coefficients-of-complex-power-series]
proof: full
sources:
  - ref: petronilho-orthogonal-polynomials
    loc: "9장 2절 Hypergeometric series, Remark 9.4 의 (ii), (v), (vi), p.125; 9장 연습문제 4, p.138"
    checked: original
    note: "출처는 로그, 아크사인, 아크탄젠트의 식을 적고 증명을 연습문제 4 로 남긴다. (1), (3), (2)가 차례로 그것이다. 출처는 역함수의 기호로 적고, 이 항목은 각 θ 를 탄젠트나 사인의 값으로 나타내는 꼴로 적는다. (3)은 사인의 값이 1 이나 −1 인 끝점까지 포함한다. 출처에 (4)의 완전 타원적분은 나오지 않는다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 공식과 예시의 값을 25자리로 계산해 맞추고 경계에서 거짓이던 설명 문장 아홉을 고쳤다. 지휘자가 진술·증명의 계수 계산과 예시를 다시 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
복소수는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], $\operatorname{Log}$는 [[principal-logarithm|주 로그]]의 것이다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]], 원주율 $\pi$는 [[definition-of-pi|원주율]], 양수의 실수 거듭제곱은 [[real-power]]의 것이다. ${}_2F_1$은 [[hypergeometric-series|초기하급수]]의 것이고, 매개변수와 변수가 실수인 아래의 값은 모두 그 항목의 (7)이나 [[hypergeometric-series-on-the-unit-circle|수렴원 위의 초기하급수]]의 (2)에 의해 실수이다. 다음이 성립한다.

1. (**로그**) $|z| < 1$인 복소수 $z$에서
   $$
   -\operatorname{Log}(1 - z) = z\;{}_2F_1(1, 1; 2; z)
   $$
   이다.
2. (**탄젠트에서 각을 되찾기**) $|\theta| < \frac{\pi}{4}$인 실수 $\theta$에서 $x = \frac{\sin\theta}{\cos\theta}$로 두면 $|x| < 1$이고
   $$
   \theta = x\;{}_2F_1\Bigl(\frac{1}{2}, 1; \frac{3}{2}; -x^2\Bigr)
   $$
   이다.
3. (**사인에서 각을 되찾기**) $|\theta| \le \frac{\pi}{2}$인 실수 $\theta$에서 $y = \sin\theta$로 두면
   $$
   \theta = y\;{}_2F_1\Bigl(\frac{1}{2}, \frac{1}{2}; \frac{3}{2}; y^2\Bigr)
   $$
   이다. 특히 ${}_2F_1\bigl(\frac{1}{2}, \frac{1}{2}; \frac{3}{2}; 1\bigr) = \frac{\pi}{2}$이다.
4. (**제1종 완전 타원적분**) $0 \le k < 1$인 실수 $k$에 대하여
   $$
   K(k) = \int_0^{\pi/2} \frac{d\theta}{\sqrt{1 - k^2(\sin\theta)^2}}
   $$
   를 **제1종 완전 타원적분**(complete elliptic integral of the first kind)이라 하고 $k$를 그 모듈러스라 한다.
   - (i)
     $$
     K(k) = \frac{\pi}{2}\;{}_2F_1\Bigl(\frac{1}{2}, \frac{1}{2}; 1; k^2\Bigr)
     $$
     이다.
   - (ii) $K$는 $[0, 1)$에서 순증가하고 위로 유계가 아니다. 곧 모든 실수 $B$에 대하여 $0 \le k_0 < 1$인 실수 $k_0$이 있어 $k_0 \le k < 1$이면 $K(k) > B$이다.
:::

:::english
Complex numbers are those of the entry on complex numbers, the convention for writing real numbers in the place of complex numbers that of the entry on the field of complex numbers, and $\operatorname{Log}$ that of the entry on the principal logarithm. Cosine and sine are those of the entry on cosine and sine, $\pi$ that of the entry on the number pi, and real powers of positive numbers those of the entry on real powers. ${}_2F_1$ is that of the entry on the hypergeometric series, and the values below with real parameters and real variable are all real by (7) of that entry or (2) of the entry on the hypergeometric series on the circle of convergence. The following hold.

1. (Logarithm) For complex numbers $z$ with $|z| < 1$
   $$
   -\operatorname{Log}(1 - z) = z\;{}_2F_1(1, 1; 2; z) .
   $$
2. (Recovering an angle from its tangent) For real $\theta$ with $|\theta| < \frac{\pi}{4}$, if $x = \frac{\sin\theta}{\cos\theta}$, then $|x| < 1$ and
   $$
   \theta = x\;{}_2F_1\Bigl(\frac{1}{2}, 1; \frac{3}{2}; -x^2\Bigr) .
   $$
3. (Recovering an angle from its sine) For real $\theta$ with $|\theta| \le \frac{\pi}{2}$, if $y = \sin\theta$, then
   $$
   \theta = y\;{}_2F_1\Bigl(\frac{1}{2}, \frac{1}{2}; \frac{3}{2}; y^2\Bigr) .
   $$
   In particular ${}_2F_1\bigl(\frac{1}{2}, \frac{1}{2}; \frac{3}{2}; 1\bigr) = \frac{\pi}{2}$.
4. (Complete elliptic integral of the first kind) For a real number $k$ with $0 \le k < 1$,
   $$
   K(k) = \int_0^{\pi/2} \frac{d\theta}{\sqrt{1 - k^2(\sin\theta)^2}}
   $$
   is called the **complete elliptic integral of the first kind**, and $k$ its modulus.
   - (i)
     $$
     K(k) = \frac{\pi}{2}\;{}_2F_1\Bigl(\frac{1}{2}, \frac{1}{2}; 1; k^2\Bigr) .
     $$
   - (ii) $K$ is strictly increasing on $[0, 1)$ and is not bounded above. That is, for every real number $B$ there is a real number $k_0$ with $0 \le k_0 < 1$ such that $K(k) > B$ whenever $k_0 \le k < 1$.
:::

## 직관

로그, 아크탄젠트, 아크사인은 모두 도함수가 이항급수로 펴지는 함수입니다. 도함수 $\frac{1}{1 - z}$, $\frac{1}{1 + x^2}$, $\frac{1}{\sqrt{1 - y^2}}$을 펴고 한 항씩 적분하면 계수에 $\frac{1}{n + 1}$이나 $\frac{1}{2n + 1}$이 붙습니다. 이 분수는 올림 계승의 몫
$$
\begin{aligned}
\frac{1}{n + 1} &= \frac{1^{\overline{n}}}{2^{\overline{n}}}, \\
\frac{1}{2n + 1} &= \frac{(1/2)^{\overline{n}}}{(3/2)^{\overline{n}}}
\end{aligned}
$$
이므로 결과는 초기하급수입니다.

(2)와 (3)은 역함수의 이름을 쓰지 않고 적었습니다. $|x| < 1$일 때 (2)의 $\theta$는 [[integrals-of-real-rational-functions|아크탄젠트]] $\arctan x$이고, (3)의 $\theta$는 [[real-elementary-function|아크사인]] $\arcsin y$입니다. 그래서 책에는, ${}_2F_1$의 첨자를 빼고 $F$로 쓰면, $\arctan x = x\,F(\frac{1}{2}, 1; \frac{3}{2}; -x^2)$, $\arcsin y = y\,F(\frac{1}{2}, \frac{1}{2}; \frac{3}{2}; y^2)$으로 적혀 있습니다. 아래의 확인 질문에서도 첨자를 빼고 씁니다.

$K(k)$는 사정이 다릅니다. 피적분함수를 이항급수로 펴서 $\theta$에 대해 적분하면 사인의 거듭제곱의 적분이 계수에 한 번 더 들어와 $\frac{(1/2)^{\overline{n}}}{n!}$이 제곱이 됩니다. $k$가 $1$로 가면 $\theta = \frac{\pi}{2}$ 근처에서 분모가 $0$에 가까워져 적분이 커지고, 급수 쪽에서는 $c = a + b$인 경우가 되어 계수가 $\frac{1}{n}$의 상수배처럼 작아지므로 합이 커집니다.

## 증명

:::idea
(1)–(3)은 양변의 도함수를 비교한다. (2)와 (3)에서는 오른쪽을 $x$나 $y$의 함수로 보고 미분한 뒤 $x = \frac{\sin\theta}{\cos\theta}$, $y = \sin\theta$를 합성하면 도함수가 $1$이 된다. (4)는 이항급수를 넣고 항별로 적분한다.
:::

:::hint
$A_n = \frac{(1/2)^{\overline{n}}}{(3/2)^{\overline{n}}}\,u_n = \frac{u_n}{2n + 1}$이고 $G(x) = x\,\varphi(x^2)$, $\varphi(s) = \sum A_n s^n$이면 $G'(x) = \sum u_n x^{2n}$이다.
:::

:::hint
$\int_0^{\pi/2} (\sin\theta)^{2n}\,d\theta$를 올림 계승으로 나타낸다.
:::

:::proof
먼저 [[rising-factorial|올림 계승]]의 (1)에서 $a\,(a + 1)^{\overline{n}} = a^{\overline{n}}\,(a + n)$이므로
$$
\frac{1^{\overline{n}}}{2^{\overline{n}}} = \frac{1}{n + 1}, \quad \frac{(1/2)^{\overline{n}}}{(3/2)^{\overline{n}}} = \frac{1}{2n + 1}
$$
이다.

**1의 증명.** $F(z) = {}_2F_1(1, 1; 2; z)$의 $n$번째 계수는 $\frac{1}{n + 1}$이다. $f(z) = z F(z)$는 $B(0, 1)$에서 정칙이고, [[taylor-coefficients-of-complex-power-series|복소 멱급수의 계수와 도함수]]의 (3)에 의해 항별로 미분하면
$$
\begin{aligned}
f'(z) &= F(z) + zF'(z) \\
&= \sum_{n=0}^{\infty} \frac{1 + n}{n + 1}\,z^n = \frac{1}{1 - z}
\end{aligned}
$$
이다([[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (6)의 (i)). [[principal-logarithm|주 로그]]의 (2)와 [[complex-derivative-rules|복소 미분의 법칙]]의 (5)에 의해 $-\operatorname{Log}(1 - z)$의 도함수도 $\frac{1}{1 - z}$이다. 두 함수는 $0$에서 값이 $0$이므로 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (4)에 의해 같다.

**2단계: 도함수의 계산.** 실수열 $(u_n)_{n \ge 0}$이 있어 $\varphi(s) = \sum_{n=0}^{\infty} \frac{u_n}{2n + 1}\,s^n$이 $(-1, 1)$에서 미분가능하고 항별로 미분된다고 하자. $\epsilon$이 $1$이나 $-1$이고 $|x| < 1$일 때 $G(x) = x\,\varphi(\epsilon x^2)$으로 두면, [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4)와 [[chain-rule|연쇄 법칙]]에 의해
$$
\begin{aligned}
G'(x) &= \varphi(\epsilon x^2) + 2\epsilon x^2\,\varphi'(\epsilon x^2) \\
&= \sum_{n=0}^{\infty} \frac{1 + 2n}{2n + 1}\,u_n\,(\epsilon x^2)^n \\
&= \sum_{n=0}^{\infty} u_n\,(\epsilon x^2)^n
\end{aligned}
$$
이다. 매개변수가 실수인 초기하급수는 [[hypergeometric-series|초기하급수]]의 (7)과 복소 멱급수의 계수와 도함수의 (3)에 의해 이 가정을 만족한다.

**2의 증명.** $|\theta| < \frac{\pi}{4}$이면 [[definition-of-pi|원주율]]의 (2)의 (iii)에 의해 $\cos\theta > 0$이고 $\cos(2\theta) > 0$이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $(\sin\theta)^2 < (\cos\theta)^2$이므로 $|x| < 1$이다. $u_n = \frac{1^{\overline{n}}}{n!} = 1$, $\epsilon = -1$로 2단계를 쓰면 $G(x) = x\,{}_2F_1(\frac{1}{2}, 1; \frac{3}{2}; -x^2)$의 도함수는 $\sum_{n=0}^{\infty} (-x^2)^n = \frac{1}{1 + x^2}$이다. $X(\theta) = \frac{\sin\theta}{\cos\theta}$로 두면 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)과 미분의 선형성과 곱·몫의 법칙의 (5)에 의해
$$
\begin{aligned}
X'(\theta) &= \frac{(\cos\theta)^2 + (\sin\theta)^2}{(\cos\theta)^2} \\
&= 1 + X(\theta)^2
\end{aligned}
$$
이므로 $\bigl(-\frac{\pi}{4}, \frac{\pi}{4}\bigr)$에서 $G \circ X$의 도함수는 $1$이다. $G(X(0)) = 0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (2)에 의해 $G(X(\theta)) = \theta$이다.

**3의 증명.** $|\theta| < \frac{\pi}{2}$라 하자. 원주율의 (2)의 (iii)에 의해 $\cos\theta > 0$이고, [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $(\sin\theta)^2 = 1 - (\cos\theta)^2 < 1$이다. $u_n = \frac{(1/2)^{\overline{n}}}{n!}$, $\epsilon = 1$로 2단계를 쓰면 $G(y) = y\,{}_2F_1(\frac{1}{2}, \frac{1}{2}; \frac{3}{2}; y^2)$의 도함수는 $\sum_{n=0}^{\infty} u_n y^{2n}$이고, 초기하급수의 (6)에 의해 이것은 $(1 - y^2)^{-1/2}$이다. $\sqrt{1 - (\sin\theta)^2} = \cos\theta$이므로 $G(\sin\theta)$의 $\theta$에 대한 도함수는 $\frac{\cos\theta}{\cos\theta} = 1$이고, $\theta = 0$에서의 값이 $0$이므로 $G(\sin\theta) = \theta$이다.

$\theta = \frac{\pi}{2}$이면 원주율의 (3)의 (ii)에 의해 $\sin\theta = 1$이다. $\frac{3}{2} - \frac{1}{2} - \frac{1}{2} > 0$이므로 [[gauss-summation-theorem|가우스의 합 공식]]의 (1)과 $\Gamma(\frac{1}{2}) = \sqrt{\pi}$, $\Gamma(\frac{3}{2}) = \frac{\sqrt{\pi}}{2}$([[complex-gamma-function|복소 감마함수]]의 (2), (4))에 의해
$$
\begin{aligned}
&{}_2F_1\Bigl(\frac{1}{2}, \frac{1}{2}; \frac{3}{2}; 1\Bigr) \\
&\quad = \frac{\Gamma(\frac{3}{2})\,\Gamma(\frac{1}{2})}{\Gamma(1)\,\Gamma(1)} = \frac{\pi}{2}
\end{aligned}
$$
이다. $\theta = -\frac{\pi}{2}$이면 양변의 부호가 함께 바뀐다.

**4의 (i)의 증명.** $0 \le k^2(\sin\theta)^2 \le k^2 < 1$이므로 피적분함수는 $\bigl[0, \frac{\pi}{2}\bigr]$에서 연속이고, 초기하급수의 (6)에 의해
$$
\begin{aligned}
&\bigl(1 - k^2(\sin\theta)^2\bigr)^{-1/2} \\
&\quad = \sum_{n=0}^{\infty} \frac{(1/2)^{\overline{n}}}{n!}\,k^{2n}(\sin\theta)^{2n}
\end{aligned}
$$
이다. $n$번째 항의 절댓값은 $\frac{(1/2)^{\overline{n}}}{n!}\,k^{2n}$ 이하이고 이 수들의 급수는 $(1 - k^2)^{-1/2}$으로 수렴하므로, [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 (3)의 (iv)와 (5)에 의해 항별로 적분할 수 있다. [[other-forms-of-the-beta-integral|베타 적분의 다른 꼴]]의 (4)와 올림 계승의 (2)에 의해
$$
\begin{aligned}
&\int_0^{\pi/2} (\sin\theta)^{2n}\,d\theta \\
&\quad = \frac{\sqrt{\pi}}{2} \cdot \frac{\Gamma(n + \frac{1}{2})}{\Gamma(n + 1)} \\
&\quad = \frac{\pi}{2} \cdot \frac{(1/2)^{\overline{n}}}{n!}
\end{aligned}
$$
이므로
$$
K(k) = \frac{\pi}{2}\sum_{n=0}^{\infty} \frac{(1/2)^{\overline{n}}\,(1/2)^{\overline{n}}}{1^{\overline{n}}\,n!}\,k^{2n}
$$
이다.

**4의 (ii)의 증명.** $1 \le \frac{1}{2} + \frac{1}{2}$이므로 [[hypergeometric-series-on-the-unit-circle|수렴원 위의 초기하급수]]의 (3)을 쓸 수 있다. $k$가 $[0, 1)$에서 커지면 $k^2$도 커지므로 $K$는 순증가한다. $B$에 대하여 그 항목이 주는 수를 $x_0$이라 하면(합이 $\frac{2|B|}{\pi}$보다 크게) $k_0 = \sqrt{x_0}$이 원하는 수이다.
:::

## 예시와 반례

:::example[$\frac{\pi}{6}$의 급수]
$\sin\frac{\pi}{6} = \frac{1}{2}$이므로 (3)에 의해
$$
\begin{aligned}
\frac{\pi}{6} &= \frac{1}{2}\sum_{n=0}^{\infty} \frac{(1/2)^{\overline{n}}}{n!\,(2n + 1)\,4^n} \\
&= \frac{1}{2}\Bigl(1 + \frac{1}{24} + \frac{3}{640} + \cdots\Bigr)
\end{aligned}
$$
입니다. 적은 세 항만으로 $\pi$의 어림값 $3\bigl(1 + \frac{1}{24} + \frac{3}{640}\bigr) = 3.139\cdots$를 얻습니다.
:::

:::example[$k$가 작을 때의 $K(k)$]
(4)의 급수의 처음 세 항은
$$
K(k) = \frac{\pi}{2}\Bigl(1 + \frac{k^2}{4} + \frac{9k^4}{64} + \cdots\Bigr)
$$
입니다. $K(0) = \frac{\pi}{2}$는 피적분함수가 $1$인 경우입니다.
:::

:::counterexample[각의 범위를 벗어나면 다른 각이 나올 수 있다]
$\theta = \frac{5\pi}{6}$이면 $\sin\theta = \frac{1}{2}$이므로 (3)의 오른쪽은 $\frac{\pi}{6}$입니다. 급수는 $\sin\theta$의 값만 보므로 사인이 같은 여러 각 가운데 $-\frac{\pi}{2}$와 $\frac{\pi}{2}$ 사이의 것을 줍니다.
:::

## 확인 질문

:::check[타원의 둘레]
$0 \le k < 1$일 때 $E(k) = \int_0^{\pi/2} \sqrt{1 - k^2(\sin\theta)^2}\,d\theta$를 초기하급수로 나타내십시오. 또 $\alpha > 0$일 때 곡선 $\bigl(\alpha\sin\theta, \alpha\sqrt{1 - k^2}\cos\theta\bigr)$가 지나는 타원의 둘레는 얼마입니까?

**답.** (4)의 (i)의 증명에서 이항급수의 매개변수 $\frac{1}{2}$을 $-\frac{1}{2}$로 바꾸면 됩니다.
$$
E(k) = \frac{\pi}{2}\,F\Bigl(-\frac{1}{2}, \frac{1}{2}; 1; k^2\Bigr)
$$
입니다. 곡선의 속력의 제곱은 $\alpha^2(\cos\theta)^2 + \alpha^2(1 - k^2)(\sin\theta)^2 = \alpha^2\bigl(1 - k^2(\sin\theta)^2\bigr)$이고 $0 \le \theta \le \frac{\pi}{2}$는 타원의 사분의 일이므로 둘레는 $4\alpha E(k)$입니다. $k = 0$이면 $2\pi\alpha$, 곧 원의 둘레입니다.
:::

:::check[$\ln 3$을 초기하급수로]
$\ln\frac{1 + x}{1 - x}$를 $|x| < 1$에서 초기하급수 하나로 나타내고 $\ln 3$을 급수로 쓰십시오.

**답.** (1)을 $x$와 $-x$에 쓰고 빼면 짝수 거듭제곱이 지워져 $2\sum_{n=0}^{\infty} \frac{x^{2n+1}}{2n + 1} = 2x\,F\bigl(\frac{1}{2}, 1; \frac{3}{2}; x^2\bigr)$입니다. $x = \frac{1}{2}$이면 $\ln 3 = F\bigl(\frac{1}{2}, 1; \frac{3}{2}; \frac{1}{4}\bigr) = \sum_{n=0}^{\infty} \frac{1}{(2n + 1)\,4^n}$입니다.
:::
