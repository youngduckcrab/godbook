---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-guide-complex-analysis
    loc: "4.4절 Exercise 4.4.5, p. 108 — 문제 '$\\operatorname{ann}(1; 1, 2)$ 위의 $1/(z(z - 3))$의 로랑 전개'와 같은 발상(출처는 1/((z − 1)(z − 2)) 를 ann(0; 0, 1), ann(0; 1, 2), ann(0; 2, ∞) 에서 로랑 급수로 전개하게 한다)"
  - ref: beck-first-course-complex-analysis
    loc: "8장 연습문제, source/exercises-chap8.ptx:565–581 — 문제 '$\\operatorname{ann}(1; 1, 2)$ 위의 $1/(z(z - 3))$의 로랑 전개'와 같은 발상(출처는 3/((1 − z)(z + 2)) 의 중심 0 인 로랑 급수를 |z| < 1, 1 < |z| < 2, 2 < |z| 의 세 영역에서 구하게 하고 부분분수를 쓰라는 힌트를 준다)"
  - ref: lebl-guide-complex-analysis
    loc: "7.3절 Exercise 7.3.5, p. 186 — 문제 '켤레 대칭인 함수의 로랑 계수'와 같은 주제(출처는 실수 위에서 실숫값을 갖는 정함수에 대해 허수축 위의 값의 조건에서 f(z) = ±f(−z) 를 보이게 한다)"
  - ref: lebl-guide-complex-analysis
    loc: "4.4절 Exercise 4.4.9, p. 108 — 문제 '원 위에서만 수렴하는 로랑 급수'와 같은 주제(출처는 로랑 급수가 중심에서 거리가 다른 두 점에서 수렴하면 그 사이의 원환 영역의 콤팩트 부분집합에서 고르게 절대수렴함을 보이게 한다)"
added: 2026-12-08
---

:::exercise[$\operatorname{ann}(1; 1, 2)$ 위의 $1/(z(z - 3))$의 로랑 전개]
$U = \operatorname{ann}(1; 1, 2)$ 위에서 $z$에서의 값이 $\dfrac{1}{z(z - 3)}$인 함수 $f$를 생각한다.

1. $U$가 $0$과 $3$을 원소로 갖지 않음을 보이고, $U$의 모든 점에서 $f(z) = \frac13\bigl(\frac{1}{z - 3} - \frac{1}{z}\bigr)$임을 보여라.
2. $f$의 $U$ 위의 로랑 계수 $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$을 구하라.
3. $\int_{\gamma_{1,3/2}} f$를 구하라.
4. $f$는 $U$ 위에서 복소 원시함수를 갖지 않지만, $z$에서의 값이 $f(z) + \dfrac{1}{3(z - 1)}$인 함수 $U \to \mathbb{C}$는 갖는다는 것을 보여라.
:::

:::solution
실수는 [[complex-field|복소수체]]의 (3)의 약속대로 복소수 자리에 쓰고, $u = z - 1$로 둔다. $z \in U$이면 $1 < |u| < 2$이다.

**(1)** $|0 - 1| = 1$이고 $|3 - 1| = 2$이므로([[modulus-of-complex-number|복소수의 절댓값]]의 (5)) $0$과 $3$은 $U$의 원소가 아니다. 따라서 $U$의 점에서 $z \ne 0$, $z - 3 \ne 0$이고, 오른쪽을 통분하면 $\frac13 \cdot \frac{z - (z - 3)}{z(z - 3)} = \frac{1}{z(z - 3)}$이다.

**(2)** $z \in U$라 하자. $z - 3 = u - 2$이고 $|u/2| < 1$이므로, [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (6)의 (i)을 $u/2$와 $a = -\frac12$로 쓰면
$$
\begin{aligned}
\frac{1}{z - 3} &= -\frac12 \cdot \frac{1}{1 - u/2} \\
&= \sum_{k=0}^{\infty} \Bigl(-\frac{1}{2^{k+1}}\Bigr) u^k
\end{aligned}
$$
이다(거듭제곱은 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)으로 $(u/2)^k = u^k/2^k$). 또 $z = 1 + u = u(1 + u^{-1})$이고 $|-u^{-1}| = |u|^{-1} < 1$이므로, 같은 (6)의 (i)을 $-u^{-1}$과 $a = u^{-1}$로 쓰면
$$
\frac{1}{z} = \frac{u^{-1}}{1 - (-u^{-1})} = \sum_{n=0}^{\infty} u^{-1}(-u^{-1})^n
$$
이다. 복소수의 거듭제곱의 (3)의 (ii)에 의해 $u^{-1}(-u^{-1})^n = (-1)^n u^{-(n+1)}$이므로, [[complex-series|복소 급수]]의 (1)로 번호를 $k = n + 1$로 다시 붙이면 $\frac1z = \sum_{k=1}^{\infty} (-1)^{k-1} u^{-k}$이다. (1)과 복소 급수의 (5)에 의해
$$
\begin{aligned}
f(z) &= \sum_{k=0}^{\infty} \Bigl(-\frac{1}{3 \cdot 2^{k+1}}\Bigr)(z - 1)^k \\
&\quad + \sum_{k=1}^{\infty} \frac{(-1)^k}{3}(z - 1)^{-k}
\end{aligned}
$$
이고 두 급수는 수렴한다. 곧 중심이 $1$이고 계수가 $c_k = -\frac{1}{3 \cdot 2^{k+1}}$($k \ge 0$), $d_k = \frac{(-1)^k}{3}$($k \ge 1$)인 로랑 급수가 $U$ 위에서 $f$로 수렴한다. $f$는 정칙함수이므로([[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iii), (4)의 (iii)), [[laurent-expansion|로랑 전개]]의 (2)의 "거꾸로" 문장에 의해 이 수들이 $f$의 $U$ 위의 로랑 계수이다.

**(3)** $1 < \frac32 < 2$이므로 [[convergence-of-laurent-series|로랑 급수의 수렴]]의 (4)의 (ii)에 의해 $\int_{\gamma_{1,3/2}} f = 2\pi i\, d_1 = -\frac{2\pi i}{3}$이다. (검산: $|0 - 1| < \frac32 < |3 - 1|$이므로 [[integrals-over-circles|원 위의 적분]]의 (3), (4)와 (1)의 식에서 $\frac13(0 - 2\pi i)$가 나온다.)

**(4)** $d_1 = -\frac13 \ne 0$이므로 [[termwise-differentiation-of-laurent-series|로랑 급수의 항별 미분]]의 (5)에 의해 $f$는 $U$ 위에서 복소 원시함수를 갖지 않는다. $z$에서의 값이 $\frac{1}{3(z - 1)}$인 함수 $U \to \mathbb{C}$를 $q$라 하면, 모든 $c'_k$가 $0$이고 $d'_1 = \frac13$, $k \ge 2$에서 $d'_k = 0$인 로랑 급수는 $U$ 위에서 $q$로 수렴한다(멱급수 부분과 $k \ge 2$의 항이 모두 $0$이므로 복소 급수의 (3), (4)). 로랑 전개의 (2)에 의해 이것이 $q$의 로랑 계수이다. $f + q$의 로랑 계수는, [[laurent-series|로랑 급수]]의 (3)에 의해 계수를 더한 로랑 급수가 $U$ 위에서 $f + q$로 수렴하므로 로랑 전개의 (2)에 의해 $(c_k)$, $(d_k + d'_k)$이다. 그 $d_1 + d'_1 = 0$이므로 항별 미분의 (5)에 의해 $f + q$는 $U$ 위에서 복소 원시함수를 갖는다.
:::

:::exercise[$1/(z - 1)$을 미분해 얻는 로랑 전개]
$U = \operatorname{ann}(0; 1, 3)$으로 둔다.

1. $z$에서의 값이 $\dfrac{1}{z - 1}$인 함수 $U \to \mathbb{C}$의 $U$ 위의 로랑 계수를 구하라.
2. 항별 미분으로 $\dfrac{1}{(z - 1)^2}$과 $\dfrac{1}{(z - 1)^3}$의 함수 $U \to \mathbb{C}$의 $U$ 위의 로랑 계수를 구하라.
3. (2)의 결과를 $z = 2$에 써서
   $$
   \begin{gathered}
   \sum_{k=2}^{\infty} \frac{k - 1}{2^k} = 1, \\
   \sum_{k=3}^{\infty} \frac{(k - 1)(k - 2)}{2^{k+1}} = 1
   \end{gathered}
   $$
   임을 보여라.
:::

:::solution
**(1)** $z \in U$이면 $|z^{-1}| < 1$이고 $z - 1 = z(1 - z^{-1})$이므로, [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (6)의 (i)을 $z^{-1}$과 $a = z^{-1}$로 쓰면
$$
\frac{1}{z - 1} = \sum_{n=0}^{\infty} z^{-1}(z^{-1})^n = \sum_{k=1}^{\infty} z^{-k}
$$
이다(가운데의 항은 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (ii)로 $z^{-(n+1)}$이고, 번호는 [[complex-series|복소 급수]]의 (1)로 $k = n + 1$로 다시 붙였다). 멱급수 부분의 계수를 모두 $0$으로 두면 복소 급수의 (3)에 의해 그 합은 $0$이므로, 중심이 $0$이고 계수가 $c_k = 0$($k \ge 0$), $d_k = 1$($k \ge 1$)인 로랑 급수가 $U$ 위에서 이 함수로 수렴한다. 이 함수는 정칙함수이므로([[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iii)) [[laurent-expansion|로랑 전개]]의 (2)의 "거꾸로" 문장에 의해 이것이 로랑 계수이다.

**(2)** (1)의 함수를 $f$라 하자. 복소 미분의 법칙의 (3)의 (iv)에 의해 $U$의 모든 점에서 $f'(z) = -\frac{1}{(z - 1)^2}$이다. [[termwise-differentiation-of-laurent-series|로랑 급수의 항별 미분]]의 (1)에 의해 $f'$의 로랑 계수는 $c'_k = (k + 1) \cdot 0 = 0$, $d'_1 = 0$, $k \ge 2$에서 $d'_k = -(k - 1) d_{k-1} = -(k - 1)$이다. $\frac{1}{(z - 1)^2}$의 함수는 $-f'$이므로, 로랑 급수의 수렴의 선형성([[laurent-series|로랑 급수]]의 (3))과 로랑 전개의 (2)에 의해 그 로랑 계수는 모든 $c_k$가 $0$, $d_1 = 0$, $k \ge 2$에서 $d_k = k - 1$이다.

$g = -f'$, 곧 $g(z) = (z - 1)^{-2}$라 하자. 복소 미분의 법칙의 (4)의 (ii)와 (5)에 의해 $g'(z) = -2(z - 1)^{-3}$이다. 항별 미분의 (1)을 $g$에 쓰면 $g'$의 로랑 계수는 모든 $c_k$가 $0$, $d_1 = 0$, $d_2 = -1 \cdot (g\text{의 } d_1) = 0$, $k \ge 3$에서 $-(k - 1)(k - 2)$이다. $\frac{1}{(z - 1)^3} = -\frac12 g'(z)$이므로 위와 같이 그 로랑 계수는 모든 $c_k$가 $0$, $d_1 = d_2 = 0$, $k \ge 3$에서 $d_k = \frac{(k - 1)(k - 2)}{2}$이다.

**(3)** $2 \in U$이다. 로랑 전개의 (2)에 의해 $U$의 점에서 두 함수는 그 로랑 전개의 합과 같고, 멱급수 부분은 모든 항이 $0$이며 음의 거듭제곱 부분에서 $0$인 항은 복소 급수의 (4)로 떼어 낼 수 있다. $z = 2$이면 $\frac{1}{(2 - 1)^2} = 1$이고 $\frac{1}{(2 - 1)^3} = 1$이므로
$$
\begin{gathered}
1 = \sum_{k=2}^{\infty} \frac{k - 1}{2^k}, \\
1 = \sum_{k=3}^{\infty} \frac{(k - 1)(k - 2)}{2 \cdot 2^k}
\end{gathered}
$$
이다($2^{-k} = 1/2^k$는 복소수의 거듭제곱의 (3)의 (ii)). 오른쪽은 실수인 복소수의 급수이므로 복소 급수의 (3)에 의해 실수 항의 급수로 읽어도 같다.
:::

:::exercise[$f(1/z) = f(z)$인 함수의 로랑 계수]
$R$을 $1 < R$인 실수, $U = \operatorname{ann}(0; R^{-1}, R)$이라 하자.

1. $z \in U$이면 $z^{-1} \in U$임을 보여라.
2. $f : U \to \mathbb{C}$가 정칙함수이고 $U$의 모든 점에서 $f(z^{-1}) = f(z)$이면, $f$의 $U$ 위의 로랑 계수는 모든 자연수 $k$에서 $d_k = c_k$를 만족함을 보여라.
3. $U_0 = \operatorname{ann}(0; \frac12, 2)$ 위에서 $z$에서의 값이 $\dfrac{z}{(z - 2)(2z - 1)}$인 함수 $f$가 (2)의 조건을 만족함을 보이고, 그 로랑 계수와 $\int_{\gamma_{0,1}} f$를 구하라.
:::

:::solution
**(1)** [[modulus-of-complex-number|복소수의 절댓값]]의 (4)에 의해 $|z^{-1}| = |z|^{-1}$이고, $R^{-1} < |z| < R$이면 $R^{-1} < |z|^{-1} < R$이다.

**(2)** 로랑 계수를 $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$이라 하고 $w \in U$라 하자. (1)에 의해 $w^{-1} \in U$이다. [[laurent-expansion|로랑 전개]]의 (2)를 $w^{-1}$에 쓰면 두 급수 $\sum_{k \ge 0} c_k (w^{-1})^k$와 $\sum_{k \ge 1} d_k (w^{-1})^{-k}$가 수렴하고 그 합의 합이 $f(w^{-1})$이다. [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (ii)에 의해 $(w^{-1})^k = w^{-k}$, $(w^{-1})^{-k} = w^k$이다. 이제 $c'_0 = c_0$, 자연수 $k$에서 $c'_k = d_k$, $d'_k = c_k$로 두자. $\sum_{k \ge 0} c'_k w^k$는 [[complex-series|복소 급수]]의 (4)에 의해 $c_0 + \sum_{k \ge 1} d_k w^k$로 수렴하고, $\sum_{k \ge 1} d'_k w^{-k} = \sum_{k \ge 1} c_k w^{-k}$는 같은 (4)에 의해 수렴하며 $\sum_{k \ge 0} c_k w^{-k} - c_0$과 같다. 따라서 중심이 $0$이고 계수가 $(c'_k)$, $(d'_k)$인 로랑 급수는 $w$에서 수렴하고 그 합은
$$
\begin{aligned}
&\sum_{k=0}^{\infty} c_k w^{-k} + \sum_{k=1}^{\infty} d_k w^k \\
&\quad = f(w^{-1}) = f(w)
\end{aligned}
$$
이다. $w$는 $U$의 아무 점이므로 이 로랑 급수는 $U$ 위에서 $f$로 수렴하고, 로랑 전개의 (2)의 "거꾸로" 문장에 의해 $c'_k = c_k$, $d'_k = d_k$이다. 특히 자연수 $k$에서 $c'_k$의 정의와 $c'_k = c_k$에 의해 $d_k = c'_k = c_k$이다.

**(3)** $2 \notin U_0$, $\frac12 \notin U_0$이므로 $f$는 정의되고 [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iii), (4)의 (iii)에 의해 정칙함수이다. $z \in U_0$이면
$$
\begin{aligned}
f(z^{-1}) &= \frac{z^{-1}}{(z^{-1} - 2)(2z^{-1} - 1)} \\
&= \frac{z^{-1} \cdot z^2}{(1 - 2z)(2 - z)} \\
&= \frac{z}{(2z - 1)(z - 2)} = f(z)
\end{aligned}
$$
이다(분자와 분모에 $z^2$을 곱했다). 

부분분수로 $f(z) = \frac23 \cdot \frac{1}{z - 2} - \frac13 \cdot \frac{1}{2z - 1}$이다(오른쪽을 통분하면 분자가 $\frac23(2z - 1) - \frac13(z - 2) = z$이다). $|z/2| < 1$이므로 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (6)의 (i)에 의해 $\frac{1}{z - 2} = -\frac12 \cdot \frac{1}{1 - z/2} = \sum_{k \ge 0} \bigl(-\frac{1}{2^{k+1}}\bigr) z^k$이고, $|(2z)^{-1}| < 1$이므로 같은 식으로 $\frac{1}{2z - 1} = \frac{(2z)^{-1}}{1 - (2z)^{-1}} = \sum_{k \ge 1} \frac{1}{2^k} z^{-k}$이다(번호는 복소 급수의 (1)로 다시 붙였다). 복소 급수의 (5)에 의해 중심이 $0$이고 계수가 $c_k = -\frac{1}{3 \cdot 2^k}$($k \ge 0$), $d_k = -\frac{1}{3 \cdot 2^k}$($k \ge 1$)인 로랑 급수가 $U_0$ 위에서 $f$로 수렴하고, 로랑 전개의 (2)에 의해 이것이 로랑 계수이다. 자연수 $k$에서 $d_k = c_k$이므로 (2)와 맞는다. $\frac12 < 1 < 2$이므로 [[convergence-of-laurent-series|로랑 급수의 수렴]]의 (4)의 (ii)에 의해 $\int_{\gamma_{0,1}} f = 2\pi i\, d_1 = 2\pi i \cdot \bigl(-\frac16\bigr) = -\frac{\pi i}{3}$이다.
:::

:::exercise[켤레 대칭인 함수의 로랑 계수]
$R_1$, $R_2$를 $0 \le R_1 < R_2$인 실수, $U = \operatorname{ann}(0; R_1, R_2)$, $f : U \to \mathbb{C}$를 정칙함수라 하고, $f$의 $U$ 위의 로랑 계수를 $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$이라 하자.

1. $U$의 모든 점에서 $f(\overline{z}) = \overline{f(z)}$이면 모든 $c_k$와 $d_k$가 실수인 복소수임을 보여라.
2. 거꾸로 모든 $c_k$와 $d_k$가 실수인 복소수이면 $U$의 모든 점에서 $f(\overline{z}) = \overline{f(z)}$임을 보여라.
:::

:::solution
$|\overline{z}| = |z|$([[modulus-of-complex-number|복소수의 절댓값]]의 (2))이므로 $z \in U$이면 $\overline{z} \in U$이다. $w \in U$와 정수 $k$에 대하여 [[complex-conjugate|켤레복소수]]의 (2)와 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (4)에 의해 $\overline{c\, w^k} = \overline{c}\,(\overline{w})^k$이다(음의 $k$에서는 $w \ne 0$이므로 그 (4)의 둘째 문장).

**(1)** $w \in U$라 하자. [[laurent-expansion|로랑 전개]]의 (2)를 $\overline{w} \in U$에 쓰면 $\sum_{k \ge 0} c_k (\overline{w})^k$와 $\sum_{k \ge 1} d_k (\overline{w})^{-k}$가 수렴하고 그 합의 합이 $f(\overline{w})$이다. [[complex-series|복소 급수]]의 (6)에 의해 항마다 켤레를 취한 급수 $\sum_{k \ge 0} \overline{c_k}\, w^k$와 $\sum_{k \ge 1} \overline{d_k}\, w^{-k}$도 수렴하고, 켤레복소수의 (2)에 의해 그 합의 합은 $\overline{f(\overline{w})}$이다. 가정을 $\overline{w}$에 쓰고 켤레복소수의 (1)의 $\overline{\overline{w}} = w$를 쓰면 $f(w) = f\bigl(\overline{\overline{w}}\bigr) = \overline{f(\overline{w})}$이다. 따라서 중심이 $0$이고 계수가 $(\overline{c_k})_{k \ge 0}$, $(\overline{d_k})_{k \ge 1}$인 로랑 급수는 $U$ 위에서 $f$로 수렴하고, 로랑 전개의 (2)의 "거꾸로" 문장에 의해 모든 $k$에서 $\overline{c_k} = c_k$, $\overline{d_k} = d_k$이다. 켤레복소수의 (4)에 의해 $c_k$, $d_k$는 실수인 복소수이다.

**(2)** 켤레복소수의 (4)에 의해 $\overline{c_k} = c_k$, $\overline{d_k} = d_k$이다. $w \in U$이면 로랑 전개의 (2)에 의해 $f(w) = \sum_{k \ge 0} c_k w^k + \sum_{k \ge 1} d_k w^{-k}$이고, 복소 급수의 (6)과 켤레복소수의 (2)에 의해
$$
\begin{aligned}
\overline{f(w)} &= \sum_{k=0}^{\infty} c_k (\overline{w})^k \\
&\quad + \sum_{k=1}^{\infty} d_k (\overline{w})^{-k}
\end{aligned}
$$
이다. 오른쪽은 로랑 전개의 (2)를 $\overline{w} \in U$에 쓴 $f(\overline{w})$이다.
:::

:::exercise[$|f(z)| \le |z| + |z|^{-1}$인 $\mathbb{C} - \{0\}$ 위의 정칙함수]
$f : \mathbb{C} - \{0\} \to \mathbb{C}$가 정칙함수이고 $0$이 아닌 모든 $z$에서 $|f(z)| \le |z| + |z|^{-1}$이라 하자. $f$의 $0$에서의 로랑 계수를 $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$이라 한다.

1. $k \ge 2$이면 $c_k = 0$이고 $d_k = 0$임을 보여라. 따라서 $0$이 아닌 모든 $z$에서 $f(z) = c_0 + c_1 z + d_1 z^{-1}$이다.
2. $|c_0| \le 2$, $|c_1| \le 1$, $|d_1| \le 1$임을 보여라.
:::

:::solution
$G = \mathbb{C}$는 열린집합이고 $0 \in G$이며 모든 양의 실수 $R$에서 $B(0, R) \subseteq G$이다. [[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]]의 (1)에 의해 모든 양의 실수 $R$에서 $c_k$, $d_k$는 $f|_{U_R}$의 $U_R = \operatorname{ann}(0; 0, R)$ 위의 로랑 계수이다. $0 < r$이면 $R = r + 1$로 두고, $\gamma_{0,r}$의 상의 점에서 $|f(z)| \le r + r^{-1}$이므로 [[laurent-expansion|로랑 전개]]의 (3)을 $M = r + r^{-1}$로 쓰면 모든 양의 실수 $r$에서
$$
\begin{aligned}
|c_k|\,r^k &\le r + r^{-1} \quad (k \ge 0), \\
|d_k| &\le (r + r^{-1})\,r^k \quad (k \ge 1)
\end{aligned}
$$
이다.

**(1)** $k \ge 2$라 하자. $1 \le r$이면 $r^{-1} \le r$이므로 $|c_k|\,r^k \le 2r$이고, $r^k \ge r^2$이므로 $|c_k| \le 2r/r^k \le 2r/r^2 \le 2/r$이다. $c_k \ne 0$이라 하고 $r = 1 + 2/|c_k|$로 두면 $r \ge 1$이고 $r > 2/|c_k|$이므로 $2/r < |c_k|$가 되어 모순이다. 따라서 $c_k = 0$이다. $0 < r \le 1$이면 $r \le r^{-1}$이므로 $|d_k| \le 2r^k/r \le 2r^2/r = 2r$이다($r^k \le r^2$). $d_k \ne 0$이라 하고 $r = |d_k|/(4 + |d_k|)$로 두면 $0 < r < 1$이고 $2r = \frac{2}{4 + |d_k|}|d_k| < |d_k|$이어서 모순이다. 따라서 $d_k = 0$이다.

구멍 뚫린 원판 위의 로랑 전개의 (2)에 의해 $0$이 아닌 모든 $z$에서(그런 $z$에 $R = |z| + 1$로 두면 $z \in U_R$) $f(z)$는 로랑 전개의 합이다. $k \ge 2$의 항이 모두 $0$이므로 [[complex-series|복소 급수]]의 (3), (4)에 의해 두 부분의 합은 $c_0 + c_1 z$와 $d_1 z^{-1}$이다.

**(2)** 위의 부등식을 $k = 0$, $r = 1$에 쓰면 $|c_0| \le 2$이다. $k = 1$이면 모든 양의 $r$에서 $|c_1| \le 1 + 1/r^2$이다. $|c_1| > 1$이라 하고 $\delta = |c_1| - 1$, $r = 1 + 1/\delta$로 두면 $r > 1$이고 $r > 1/\delta$이므로 $1/r^2 \le 1/r < \delta$이어서 $|c_1| \le 1 + 1/r^2 < |c_1|$, 모순이다. 또 모든 양의 $r$에서 $|d_1| \le 1 + r^2$이다. $|d_1| > 1$이라 하고 $\delta = |d_1| - 1$, $r = \delta/(1 + \delta)$로 두면 $0 < r < 1$이므로 $r^2 \le r < \delta$이어서 $|d_1| \le 1 + r^2 < |d_1|$, 모순이다.
:::

:::exercise[원 위에서만 수렴하는 로랑 급수]
중심이 $0$이고 계수가 $c_0 = 0$, 자연수 $k$에서 $c_k = d_k = \frac{1}{k^2}$인 로랑 급수를 생각한다.

1. $|z| = 1$인 모든 $z$에서 이 로랑 급수가 수렴함을 보여라.
2. $0 < |z|$, $|z| \ne 1$인 모든 $z$에서 이 로랑 급수가 발산함을 보여라.
3. $0 \le R_1 < R_2$인 어떤 실수 $R_1$, $R_2$에서도 이 로랑 급수는 $\operatorname{ann}(0; R_1, R_2)$의 모든 점에서 수렴하지는 않음을 보여라.
:::

:::solution
[[complex-series|복소 급수]]의 (4)에 의해 멱급수 부분은 $k \ge 1$의 항 $\frac{1}{k^2} z^k$의 급수가 수렴할 때 정확히 수렴한다.

**(1)** $|z| = 1$이면 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (4)에 의해 자연수 $k$에서 $|\frac{1}{k^2} z^k| = \frac{1}{k^2}$이고 $|\frac{1}{k^2} z^{-k}| = \frac{1}{k^2}$이다. [[comparison-test|비교 판정법]]의 (6)에 의해 $\frac{1}{k^2}$의 급수는 수렴하므로, [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (3)에 의해 두 부분은 모두 $z$에서 절대수렴한다. 따라서 로랑 급수는 $z$에서 수렴한다.

**(2)** 먼저 $1 < s$인 실수 $s$와 복소수 $v$가 $|v| = s$이면 $\frac{1}{k^2} v^k$($k \ge 1$)의 급수가 발산함을 보이자. $t_k = \frac{1}{k^2} v^k$로 두면 $t_k \ne 0$이고
$$
\begin{aligned}
\frac{|t_{k+1}|}{|t_k|} &= s\Bigl(\frac{k}{k + 1}\Bigr)^2 \\
&= s\Bigl(1 - \frac{1}{k + 1}\Bigr)^2 \\
&\ge s\Bigl(1 - \frac{2}{k + 1}\Bigr)
\end{aligned}
$$
이다(마지막은 $(1 - x)^2 = 1 - 2x + x^2 \ge 1 - 2x$). [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $\frac{2s}{s - 1} < M$인 자연수 $M$이 있다. $k \ge M$이면 $\frac{2}{k + 1} < \frac{s - 1}{s}$이므로 $s\bigl(1 - \frac{2}{k + 1}\bigr) > s - (s - 1) = 1$이고, 따라서 $|t_{k+1}| \ge |t_k|$이다. 복소 급수의 절대수렴의 (4)의 (ii)에 의해 $(t_k)$의 급수는 발산한다.

$1 < |z|$이면 $v = z$, $s = |z|$로 두어 멱급수 부분이 발산한다. $0 < |z| < 1$이면 $v = z^{-1}$, $s = |z|^{-1} > 1$로 두면 $\frac{1}{k^2} z^{-k} = \frac{1}{k^2} v^k$이므로 음의 거듭제곱 부분이 발산한다. 어느 경우에도 로랑 급수는 $z$에서 발산한다.

**(3)** $s_1 = (2R_1 + R_2)/3$, $s_2 = (R_1 + 2R_2)/3$으로 두면 $R_1 < s_1 < s_2 < R_2$이므로 둘 가운데 적어도 하나는 $1$이 아니다. 그것을 $s$라 하면 $0 < s$이고 $z = s$는 $\operatorname{ann}(0; R_1, R_2)$의 원소이며 $|z| = s \ne 1$이므로 (2)에 의해 그 점에서 로랑 급수는 발산한다. 이 로랑 급수가 수렴하는 점의 집합은 원 $\{z : |z| = 1\}$이고, 그 안에는 원환 영역이 들어 있지 않다.
:::
